#if DEBUG
import SwiftUI
#if canImport(UIKit)
import UIKit
#endif

// Dev-only floating half/full tweak sheet with grouped knobs and study cards.
// Leaves the live app visible and interactive behind the medium detent.

public struct LabsSheet: View {
    @Bindable var store: TweakStore
    let initialCluster: String

    @State private var activeCluster: String
    @State private var filter: VoteFilter = .all
    @State private var variants: [LabVariant]
    @State private var nextNumber = 4
    @State private var confirmResetAll = false

    enum VoteFilter: String, CaseIterable { case all = "All", starred = "Starred", unrated = "Unrated" }

    public init(store: TweakStore = .shared, initialCluster: String = "card") {
        self.store = store
        self.initialCluster = initialCluster
        _activeCluster = State(initialValue: initialCluster)
        _variants = State(initialValue: [
            LabVariant(id: "v01", name: "01 baseline", cluster: "card", values: ["card.radius": 12, "card.padding": 16]),
            LabVariant(id: "v02", name: "02 crisp", cluster: "card", values: ["card.radius": 4, "card.padding": 12]),
            LabVariant(id: "v03", name: "03 soft", cluster: "card", values: ["card.radius": 22, "card.padding": 20]),
        ])
    }

    private var clusters: [String] {
        let all = Array(Set(store.knobs.map(\.cluster))).sorted()
        return [initialCluster] + all.filter { $0 != initialCluster }
    }

    private var visibleVariants: [LabVariant] {
        variants.filter { variant in
            guard variant.cluster == activeCluster else { return false }
            switch filter {
            case .all: return true
            case .starred: return store.votes[variant.id] == .star
            case .unrated: return store.votes[variant.id] == nil
            }
        }
    }

    public var body: some View {
        NavigationStack {
            List {
                if clusters.count > 1 {
                    Picker("Cluster", selection: $activeCluster) {
                        ForEach(clusters, id: \.self) { Text($0.capitalized).tag($0) }
                    }
                    .pickerStyle(.segmented)
                }

                Section("Knobs") {
                    ForEach(store.knobs.filter { $0.cluster == activeCluster }) { knob in
                        HStack {
                            VStack(alignment: .leading) {
                                Text(knob.label).font(.caption)
                                Slider(
                                    value: Binding(
                                        get: { store.value(for: knob.id) },
                                        set: { store.set(knob.id, to: $0) }
                                    ),
                                    in: knob.range,
                                    step: knob.step
                                )
                            }
                            Text(String(format: "%.0f", store.value(for: knob.id)))
                                .font(.caption.monospacedDigit())
                                .frame(width: 28, alignment: .trailing)
                            Button { store.reset(knob: knob.id) } label: {
                                Image(systemName: "arrow.counterclockwise")
                            }
                            .buttonStyle(.borderless)
                        }
                    }
                }

                Section {
                    Picker("Filter", selection: $filter) {
                        ForEach(VoteFilter.allCases, id: \.self) { Text($0.rawValue).tag($0) }
                    }
                    .pickerStyle(.segmented)

                    ForEach(visibleVariants) { variant in
                        let vote = store.votes[variant.id]
                        HStack {
                            VStack(alignment: .leading, spacing: 2) {
                                Text(variant.name).font(.footnote.monospaced())
                                Text("r:\(Int(variant.values["card.radius"] ?? 12)) p:\(Int(variant.values["card.padding"] ?? 16))")
                                    .font(.caption2).foregroundStyle(.secondary)
                            }
                            Spacer()
                            Button { store.toggleVote(.star, for: variant.id) } label: {
                                Image(systemName: vote == .star ? "star.fill" : "star")
                            }.buttonStyle(.borderless)
                            Button { store.toggleVote(.down, for: variant.id) } label: {
                                Image(systemName: vote == .down ? "hand.thumbsdown.fill" : "hand.thumbsdown")
                            }.buttonStyle(.borderless)
                        }
                        .contentShape(Rectangle())
                        .opacity(vote == .down ? 0.4 : 1)
                        .onTapGesture { store.apply(variant) }
                    }
                } header: {
                    HStack {
                        Text("Studies")
                        Spacer()
                        Button("Remix") { addRemix() }.font(.caption)
                    }
                }
            }
            .navigationTitle("Labs")
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItemGroup(placement: .topBarTrailing) {
                    Button("Copy Diff") { copyDiff() }
                    Menu("Reset") {
                        Button("Reset \(activeCluster.capitalized)") { store.reset(cluster: activeCluster) }
                        Button("Reset All", role: .destructive) { confirmResetAll = true }
                    }
                }
            }
            .confirmationDialog("Reset all lab overrides?", isPresented: $confirmResetAll) {
                Button("Reset All", role: .destructive) { store.resetAll() }
            }
        }
        .presentationDetents([.medium, .large])
        .presentationBackgroundInteraction(.enabled(upThrough: .medium))
    }

    private func addRemix() {
        let label = String(format: "%02d remix", nextNumber)
        let id = String(format: "v%02d", nextNumber)
        nextNumber += 1
        variants.append(LabVariant(id: id, name: label, cluster: activeCluster, values: store.remix(cluster: activeCluster, from: variants)))
    }

    private func copyDiff() {
        let json = store.exportDiffJSON(variants: variants)
        #if canImport(UIKit)
        UIPasteboard.general.string = json
        #endif
    }
}
#endif
