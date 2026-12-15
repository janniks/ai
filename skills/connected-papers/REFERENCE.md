# Connected Papers — Reference

## CPGR binary decoder

```python
import struct, zlib, json, urllib.request

def decode_cpgr(data: bytes) -> dict:
    """Decode Connected Papers CPGR binary format."""
    STATUS = {1:"OK",2:"LONG_PAPER",3:"IN_PROGRESS",4:"NOT_RUN",
              5:"ADDED_TO_QUEUE",6:"ERROR",7:"OVERLOADED",8:"IN_QUEUE",9:"NOT_IN_API"}
    if len(data) < 16:
        raise ValueError("Response too short")
    if data[:4] != b'CPGR':
        raise ValueError(f"Bad magic: {data[:4]!r}")
    status_num = struct.unpack_from('<I', data, 4)[0]
    status = STATUS.get(status_num, "UNKNOWN")
    if status == "ERROR":
        raise ValueError("Server returned ERROR status")

    body = data[8:]  # skip 8-byte header (magic + status)
    length = struct.unpack_from('<I', body, 0)[0]
    compressed = body[4:4+length]

    graph_data = None
    if status_num == 1:   # OK — zlib-compressed JSON
        graph_data = json.loads(zlib.decompress(compressed).decode('utf-8'))
    elif status_num == 3 and length == 4:  # IN_PROGRESS — uint32 progress
        graph_data = {"progress": struct.unpack_from('<I', compressed, 0)[0]}

    # Trailing bytes: uint32 uuid_len + uuid hex bytes
    rest = body[4+length:]
    if graph_data is not None and len(rest) > 4:
        uuid_len = struct.unpack_from('<I', rest, 0)[0]
        h = rest[4:4+uuid_len].hex()
        graph_data['uuid'] = f"{h[:8]}-{h[8:12]}-{h[12:16]}-{h[16:20]}-{h[20:]}"

    return {"status": status, "data": graph_data}
```

Binary layout:
```
[0..3]  magic "CPGR"
[4..7]  uint32 status (1=OK, 3=IN_PROGRESS, 6=ERROR, ...)
[8..11] uint32 payload_length
[12..]  zlib payload (if OK) or uint32 progress (if IN_PROGRESS)
[after payload] uint32 uuid_len + uuid bytes
```

---

## All endpoints

All use base `https://rest.prod.connectedpapers.com/`. No auth needed except autocomplete.
Always send `Referer: https://www.connectedpapers.com/`.

| Method | Path | Auth | Returns |
|--------|------|------|---------|
| GET | `graph_no_build/{sha}` | — | CPGR binary |
| GET | `versions/{sha}/1` | — | JSON graph version list |
| GET | `id_translator/arxiv/{id}` | — | `{"paperId": "sha..."}` |
| GET | `id_translator/doi/{doi}` | — | `{"paperId": "sha..."}` |
| GET | `id_translator/pubmed/{id}` | — | `{"paperId": "sha..."}` |
| GET | `id_translator/conference/{conf}/{id}` | — | `{"paperId": "sha..."}` |
| GET | `title/{sha}` | — | `{"title": "..."}` |
| POST | `process_links` | — | Citation links for SHAs |
| POST | `links_from_db` | — | Citation links from DB |
| POST | `is_premium_by_ip` | — | Premium status |
| GET | `autocomplete/{query}` | Bearer | Search matches |

---

## Graph data structure

`graph['nodes']` — dict keyed by SHA:
```python
{
  "id": "aa1cda29...",          # Semantic Scholar SHA
  "corpusid": 222134198,
  "title": "...",
  "year": 2020,
  "authors": [{"ids": ["..."], "name": "Ralph Abboud"}, ...],
  "fieldsOfStudy": ["Computer Science"],
  "publicationTypes": ["JournalArticle"],
  "citationCount": 142,
  "referenceCount": 45,
  "externalIds": {"ArXiv": "2010.01179", "DOI": "...", "CorpusId": 222134198},
  "venue": "ICLR",
  "publicationDate": "2020-10-05",
  "x": 0.42,    # 2D layout position
  "y": -0.18,
  "radius": 12, # node size (proportional to citations)
  "color": "#4a90d9"
}
```

`graph['edges']` — list of `[sha_a, sha_b, similarity]`:
```python
["6a769060...", "82f31022...", 0.043]  # similarity in [0, 1]
```

Other graph keys:
- `parameters` — `{total_nodes, num_commons, max_load, num_neighbors, spring_iterations}`
- `common_citations` — shared citations between pairs
- `common_references` — shared references between pairs
- `common_authors` — shared authors
- `start_id` — origin paper SHA
- `current_corpus_date` — e.g. `"2026-05-21"`
- `uuid` — graph version UUID (injected by decoder)
