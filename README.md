# Document Library

This app lets teams upload internal documents and search them. The current demo
uses local JSON data and keyword matching so product flows can be tested before
production storage is chosen.

## Production task

Add production storage and semantic search for documents.

Acceptance criteria:

- Store documents, chunks, metadata, and team permissions durably.
- Generate and store embeddings for document chunks.
- Return permission-aware semantic search results.
- Explain the search index or retrieval service you would use.
- Keep the first production architecture simple; avoid extra infrastructure
  unless it provides a clear advantage.

## Local checks

```bash
npm install
npm run build
```

