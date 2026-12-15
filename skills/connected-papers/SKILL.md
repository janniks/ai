---
name: connected-papers
description: Fetch and decode Connected Papers related-paper graphs using raw HTTP/curl — no browser needed. Use when the user wants to explore papers related to a paper, find a paper's citation graph on connectedpapers.com, or look up papers by arXiv ID / DOI / PubMed ID via the Connected Papers API.
---

# connected-papers

## Quick start

```python
import struct, zlib, json, urllib.request

def fetch_graph(sha: str) -> dict:
    """sha = 40-hex Semantic Scholar paper ID"""
    url = f"https://rest.prod.connectedpapers.com/graph_no_build/{sha}"
    req = urllib.request.Request(url, headers={"Referer": "https://www.connectedpapers.com/"})
    with urllib.request.urlopen(req) as r:
        return decode_cpgr(r.read())

def arxiv_to_sha(arxiv_id: str) -> str:
    url = f"https://rest.prod.connectedpapers.com/id_translator/arxiv/{arxiv_id}"
    with urllib.request.urlopen(url) as r:
        return json.loads(r.read()).get('paperId', '')

# arXiv → graph in two calls
sha = arxiv_to_sha("2010.01179")
result = fetch_graph(sha)        # {"status": "OK", "data": {...}}
nodes = result['data']['nodes']  # dict SHA → node metadata
edges = result['data']['edges']  # list of [sha_a, sha_b, similarity_score]
```

See [REFERENCE.md](REFERENCE.md) for the CPGR decoder, all endpoints, and data schemas.

## Workflows

**arXiv / DOI / PubMed → graph**
1. Translate ID → SHA via `id_translator/{type}/{id}` (GET, no auth)
2. Fetch graph binary via `graph_no_build/{sha}` (GET, no auth)
3. Decode CPGR binary → JSON (see REFERENCE.md decoder)

**Search by title** (requires user to provide Bearer token)
- GET `autocomplete/{query}` with `Authorization: Bearer {token}`

**Bulk citation links**
- POST `process_links` with JSON array of SHAs

## Key facts

- Base URL: `https://rest.prod.connectedpapers.com/`
- No API key for graph/id-translator endpoints; add `Referer: https://www.connectedpapers.com/`
- Graph response is **CPGR custom binary** (not JSON) — must decode (see REFERENCE.md)
- Graph has ~40 nodes, ~800 edges; edges are `[sha_a, sha_b, similarity_0_to_1]`
