import { useState } from "react";

function App() {
  const [doctor, setDoctor] = useState("");
  const [notes, setNotes] = useState("");
  const [data, setData] = useState([]);
  const [message, setMessage] = useState(""); // ✅ yaha hona chahiye

  // Submit
  const submitData = async () => {
    await fetch("http://127.0.0.1:8000/log", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ doctor_name: doctor, notes: notes }),
    });

    alert("Saved!");
  };

  // Fetch all
  const fetchData = async () => {
    const res = await fetch("http://127.0.0.1:8000/all");
    const result = await res.json();
    setData(result);
  };

  // AI Suggest
  const getSuggestion = async () => {
    const res = await fetch("http://127.0.0.1:8000/suggest");
    const data = await res.json();
    alert(data.suggestion);
  };

  // Chat send
  const sendMessage = async () => {
    await fetch("http://127.0.0.1:8000/log", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        doctor_name: "Chat Doctor",
        notes: message,
      }),
    });

    alert("Chat Interaction Saved!");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>AI CRM - Log Interaction</h2>

      <input
        placeholder="Doctor Name"
        onChange={(e) => setDoctor(e.target.value)}
      />
      <br /><br />

      <textarea
        placeholder="Interaction Notes"
        onChange={(e) => setNotes(e.target.value)}
      />
      <br /><br />

      <button onClick={submitData}>Submit</button>
      <button onClick={fetchData}>Show All</button>
      <button onClick={getSuggestion}>AI Suggest</button>

      <ul>
        {data.map((item, index) => (
          <li key={index}>
            {item.doctor_name} - {item.notes}
          </li>
        ))}
      </ul>

      <h3>Chat Interface (AI)</h3>

      <input
        placeholder="Type interaction..."
        onChange={(e) => setMessage(e.target.value)}
      />

      <button onClick={sendMessage}>Send</button>
    </div>
  );
}

export default App;