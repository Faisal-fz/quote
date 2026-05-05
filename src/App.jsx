import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [value, setValue] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch("https://api.freeapi.app/api/v1/public/quotes");
      const data = await res.json();
      setValue(data.data.data);
    };

    fetchData();
  }, []);

  return (
    <div className="container">
      <h1 className="title">Quote App</h1>
      <p className="subtitle">Explore beautiful quotes ✨</p>

      <div className="card-container">
        {value.map((item) => (
          <div className="card" key={item._id}>
            <p className="quote">“{item.content}”</p>

            <div className="card-footer">
              <h3 className="author">— {item.author}</h3>
              <p className="date">{item.dateAdded}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;