const names = ["REGINA", "BERNARDO", "DIEGO", "ALLAN", "AMANDA"];

export default function Home() {
  return (
    <main>
      <ul>
        {names.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
    </main>
  );
}
