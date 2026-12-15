import Foundation
import Observation

// Typed knob store for SwiftUI labs. In Release builds, all lookups return
// shipped defaults directly and persistence/voting is compiled out.

public enum LabVote: String, Codable, Sendable { case star, down }

public struct NumberKnob: Identifiable, Sendable {
    public let id: String          // Code key, e.g. "card.radius"
    public let cluster: String     // Surface or component group, e.g. "card"
    public let label: String
    public let defaultValue: Double
    public let range: ClosedRange<Double>
    public let step: Double
    public let isVisual: Bool      // False for behavior knobs excluded from remixing

    public init(
        _ id: String, cluster: String, label: String,
        default defaultValue: Double, in range: ClosedRange<Double>,
        step: Double = 1, isVisual: Bool = true
    ) {
        self.id = id; self.cluster = cluster; self.label = label
        self.defaultValue = defaultValue; self.range = range
        self.step = step; self.isVisual = isVisual
    }
}

public struct LabVariant: Identifiable, Codable, Sendable {
    public let id: String          // Stable id, e.g. "v01"
    public let name: String        // Visible, copyable label, e.g. "01 baseline"
    public let cluster: String
    public let values: [String: Double]
}

@Observable
public final class TweakStore {
    public static let shared = TweakStore()

    public let knobs: [NumberKnob] = [
        .init("card.radius", cluster: "card", label: "Corner Radius", default: 12, in: 0...28),
        .init("card.padding", cluster: "card", label: "Padding", default: 16, in: 8...28),
        .init("card.haptics", cluster: "card", label: "Haptics (0/1)", default: 1, in: 0...1, step: 1, isVisual: false),
    ]

    #if DEBUG
    private let defaults: UserDefaults
    private let overridesKey = "lab.overrides.v1"
    private let votesKey = "lab.votes.v1"

    public private(set) var overrides: [String: Double] = [:]
    public private(set) var votes: [String: LabVote] = [:]

    public init(defaults: UserDefaults = .standard) {
        self.defaults = defaults
        self.overrides = (defaults.dictionary(forKey: overridesKey) as? [String: Double]) ?? [:]
        if let data = defaults.data(forKey: votesKey),
           let decoded = try? JSONDecoder().decode([String: LabVote].self, from: data) {
            self.votes = decoded
        }
    }

    public func value(for id: String) -> Double {
        overrides[id] ?? knobs.first(where: { $0.id == id })?.defaultValue ?? 0
    }

    public func set(_ id: String, to value: Double) {
        if let knob = knobs.first(where: { $0.id == id }), abs(value - knob.defaultValue) < 1e-9 {
            overrides.removeValue(forKey: id)
        } else {
            overrides[id] = value
        }
        defaults.set(overrides, forKey: overridesKey)
    }

    public func apply(_ variant: LabVariant) {
        for (id, value) in variant.values { set(id, to: value) }
    }

    /// Reset one knob, one cluster, or all clusters while keeping votes intact.
    public func reset(knob id: String) { overrides.removeValue(forKey: id); defaults.set(overrides, forKey: overridesKey) }
    public func reset(cluster: String) {
        for knob in knobs where knob.cluster == cluster { overrides.removeValue(forKey: knob.id) }
        defaults.set(overrides, forKey: overridesKey)
    }
    public func resetAll() { overrides.removeAll(); defaults.set(overrides, forKey: overridesKey) }

    public func toggleVote(_ vote: LabVote, for variantID: String) {
        votes[variantID] = (votes[variantID] == vote) ? nil : vote
        if let data = try? JSONEncoder().encode(votes) { defaults.set(data, forKey: votesKey) }
    }

    /// Sample visual knobs near starred variants and away from downvoted ones.
    public func remix(cluster: String, from variants: [LabVariant]) -> [String: Double] {
        let starred = variants.filter { $0.cluster == cluster && votes[$0.id] == .star }
        let downed = variants.filter { $0.cluster == cluster && votes[$0.id] == .down }
        var result: [String: Double] = [:]
        for knob in knobs where knob.cluster == cluster && knob.isVisual {
            let span = knob.range.upperBound - knob.range.lowerBound
            let anchor = starred.randomElement()?.values[knob.id]
            var pick = Double.random(in: knob.range)
            for _ in 0..<8 {
                let raw = anchor.map { $0 + Double.random(in: -0.2...0.2) * span } ?? Double.random(in: knob.range)
                let clamped = min(knob.range.upperBound, max(knob.range.lowerBound, (raw / knob.step).rounded() * knob.step))
                pick = clamped
                if downed.allSatisfy({ abs(($0.values[knob.id] ?? knob.defaultValue) - clamped) > span * 0.12 }) { break }
            }
            result[knob.id] = pick
        }
        return result
    }

    /// Export only non-default knob overrides and starred variant ids as JSON.
    public func exportDiffJSON(variants: [LabVariant]) -> String {
        struct Payload: Encodable { let overrides: [String: Double]; let starred: [String] }
        let starredNames = variants.filter { votes[$0.id] == .star }.map(\.name)
        let encoder = JSONEncoder()
        encoder.outputFormatting = [.prettyPrinted, .sortedKeys]
        guard let data = try? encoder.encode(Payload(overrides: overrides, starred: starredNames)),
              let text = String(data: data, encoding: .utf8) else { return "{}" }
        return text
    }
    #else
    public init() {}
    public func value(for id: String) -> Double {
        knobs.first(where: { $0.id == id })?.defaultValue ?? 0
    }
    #endif
}
