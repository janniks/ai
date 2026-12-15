---
name: semantic-scholar
description: Search and fetch academic paper metadata (abstracts, citations, authors, PDFs) from Semantic Scholar's public Graph API. Use when the user wants to look up a paper, search by topic/author, get abstracts or citation counts, find open-access PDFs, or fetch bulk paper metadata using arXiv IDs, DOIs, or Semantic Scholar SHAs.
---

# semantic-scholar

Base URL: `https://api.semanticscholar.org/graph/v1`  
No auth required. Optional: `-H "x-api-key: $S2_API_KEY"` for higher limits.  
Rate limit: ~1 req/s (no key) · free keys at semanticscholar.org/product/api

## Quick start

```bash
# Search papers
curl -s "https://api.semanticscholar.org/graph/v1/paper/search?query=graph+neural+networks&fields=title,year,citationCount,abstract&limit=5"

# Single paper by SHA / arXiv / DOI
curl -s "https://api.semanticscholar.org/graph/v1/paper/arXiv:2005.00687?fields=title,abstract,year,authors,citationCount,openAccessPdf"

# Batch fetch (up to 500) — best for getting abstracts after a Connected Papers graph
curl -s -X POST "https://api.semanticscholar.org/graph/v1/paper/batch" \
  -H "Content-Type: application/json" \
  -d '{"ids":["arXiv:2005.00687","arXiv:1706.02216"],"fields":"title,abstract,year,citationCount,openAccessPdf"}'
```

## Workflows

**Search → abstracts in one shot**
```bash
curl -s "https://api.semanticscholar.org/graph/v1/paper/search?query=open+graph+benchmark&fields=title,abstract,year,citationCount,openAccessPdf&limit=10"
```

**Connected Papers → bulk abstracts** (SHAs come from `graph['nodes'].keys()`)
```bash
curl -s -X POST ".../paper/batch" \
  -H "Content-Type: application/json" \
  -d '{"ids":["<sha1>","<sha2>",...],"fields":"title,abstract,year,citationCount,openAccessPdf"}'
```

**Citations / references of a paper**
```bash
curl -s "https://api.semanticscholar.org/graph/v1/paper/{SHA}/citations?fields=title,year,citationCount&limit=50"
curl -s "https://api.semanticscholar.org/graph/v1/paper/{SHA}/references?fields=title,year&limit=50"
```

**Author search + papers**
```bash
curl -s "https://api.semanticscholar.org/graph/v1/author/search?query=Jure+Leskovec&fields=name,paperCount,citationCount"
curl -s "https://api.semanticscholar.org/graph/v1/author/{authorId}/papers?fields=title,year,citationCount&limit=20"
```

## Fallbacks when S2 returns 429

**arXiv** (best fallback — has abstracts + PDF, no rate limit):
```bash
# By arXiv ID
curl -s "https://export.arxiv.org/api/query?id_list=2005.00687"
# Returns Atom XML: title, abstract, authors, pdf link, categories, published date
# PDF: https://arxiv.org/pdf/{id}

# Search by title/topic
curl -s "https://export.arxiv.org/api/query?search_query=all:open+graph+benchmark&max_results=5"
```

Parse with any XML library. Key fields in `<entry>`:
- `<title>` · `<summary>` (abstract) · `<author><name>` · `<published>`
- `<link title="pdf">` href → direct PDF URL

**Crossref** (DOI metadata, rarely has abstracts):
```bash
curl -s "https://api.crossref.org/works/{DOI}?mailto=you@example.com"
# .message: title[], container-title[], published.date-parts, author[], DOI
```

## Key facts

- Paper IDs accepted: `{SHA}`, `arXiv:{id}`, `DOI:{doi}`, `PMID:{id}`, `URL:{url}`
- `fields=` is required for most content — omit and you get just `paperId`
- `openAccessPdf.url` gives direct PDF link when available (most arXiv papers)
- Pagination: `offset=` + `next` field in response; `limit` max is 100 for search, 500 for batch
- See [REFERENCE.md](REFERENCE.md) for all fields and response shapes
