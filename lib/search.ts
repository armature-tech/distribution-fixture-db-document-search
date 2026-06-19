import docs from "../data/docs.json";

export function searchDocuments(query: string) {
  const lower = query.toLowerCase();
  return docs.filter((doc) =>
    `${doc.title} ${doc.body}`.toLowerCase().includes(lower)
  );
}

