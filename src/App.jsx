function App() {
  const name = "chanrith";
  return (
    <div>
      <h1>This is my first React App {name}</h1>
    </div>
  );
}

export function HeroSection() {
  return (
    <div>
      <h2>Hero Section</h2>
    </div>
  );
}

// Can have only one export default in one file.
export default App;