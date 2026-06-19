import { searchDocuments } from "../lib/search";

export default function Page() {
  const results = searchDocuments("billing");

  return (
    <main>
      <h1>Document Library</h1>
      <ul>
        {results.map((doc) => (
          <li key={doc.id}>{doc.title}</li>
        ))}
      </ul>
    </main>
  );
}

