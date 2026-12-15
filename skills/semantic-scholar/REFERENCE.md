# Semantic Scholar — Reference

## All endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/paper/search?query=...` | Full-text search |
| GET | `/paper/{id}` | Single paper |
| POST | `/paper/batch` | Up to 500 papers |
| GET | `/paper/{id}/citations` | Papers citing this paper |
| GET | `/paper/{id}/references` | Papers this paper cites |
| GET | `/paper/{id}/authors` | Authors of a paper |
| GET | `/author/search?query=...` | Author search |
| GET | `/author/{id}` | Single author |
| GET | `/author/{id}/papers` | Author's papers |

## Common `fields=` values

**Paper fields:**
```
paperId, title, abstract, year, venue, publicationDate,
authors, citationCount, referenceCount, influentialCitationCount,
openAccessPdf, externalIds, fieldsOfStudy, publicationTypes,
tldr, embedding
```

**Author fields (in paper.authors):**
```
authorId, name, affiliations, paperCount, citationCount, hIndex
```

**Citation/reference entry fields:**
```
paperId, title, year, citationCount, isInfluential, contexts
```

## Response shapes

### Search
```json
{
  "total": 1215206,
  "offset": 0,
  "next": 10,
  "data": [{ "paperId": "...", "title": "...", ... }]
}
```

### Single paper
```json
{
  "paperId": "597bd2e4...",
  "title": "Open Graph Benchmark...",
  "abstract": "...",
  "year": 2020,
  "venue": "NeurIPS",
  "citationCount": 2841,
  "openAccessPdf": { "url": "https://arxiv.org/pdf/2005.00687", "status": "GREEN" },
  "externalIds": { "ArXiv": "2005.00687", "DOI": "...", "CorpusId": 218487740 },
  "authors": [{ "authorId": "...", "name": "Weihua Hu" }],
  "fieldsOfStudy": ["Computer Science"],
  "tldr": { "text": "OGB is a collection of realistic, large-scale datasets..." }
}
```

### Batch
```json
[{ "paperId": "...", ... }, { "paperId": "...", ... }]
```
Array in same order as input `ids`. Null for unresolved IDs.

### Citations entry
```json
{
  "citingPaper": {
    "paperId": "...",
    "title": "...",
    "year": 2023,
    "citationCount": 12,
    "isInfluential": true,
    "contexts": ["...sentence where they cite this paper..."]
  }
}
```

## Rate limits

| | Req/sec | Req/day |
|---|---|---|
| No key | ~1 | ~5,000 |
| Free key | 1 | 10,000 |
| Partner key | higher | negotiated |

Set key: `-H "x-api-key: $S2_API_KEY"` or env var pattern:
```bash
S2_API_KEY=your_key_here
curl -s -H "x-api-key: $S2_API_KEY" "https://api.semanticscholar.org/graph/v1/paper/..."
```

Free key: https://www.semanticscholar.org/product/api#api-key-form

## Paper ID formats

```
597bd2e45427563cdf025e53a3239006aa364cfc   # bare SHA (from Connected Papers)
arXiv:2005.00687                             # arXiv
DOI:10.18653/v1/2020.acl-main.463           # DOI
PMID:12345678                               # PubMed
URL:https://arxiv.org/abs/2005.00687        # URL
```
