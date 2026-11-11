const names = ["Diego", "Rose", "Theodoro"];

export default function Home() {
  return (
    <main>
      <ul className="names-list">
        {names.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
    </main>
  );
}
