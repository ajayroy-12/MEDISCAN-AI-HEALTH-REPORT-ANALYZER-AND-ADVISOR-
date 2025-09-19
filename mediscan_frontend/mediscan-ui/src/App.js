import { useEffect, useState } from "react";

function App() {
  const [status, setStatus] = useState(null);

  useEffect(() => {
    fetch("http://localhost:8000/health")
      .then(res => res.json())
      .then(data => setStatus(data.alive ? "Backend is Alive ✅" : "Backend Down ❌"))
      .catch(() => setStatus("Error connecting ❌"));
  }, []);

  return (
    <div>
      <h1>MediScan Frontend</h1>
      <p>{status}</p>
    </div>
  );
}

export default App;