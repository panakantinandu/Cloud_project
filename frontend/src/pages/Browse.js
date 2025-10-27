import React, { useEffect, useState } from "react";
import axios from "axios";

function Browse() {
  const [foods, setFoods] = useState([]);

  useEffect(() => {
    axios.get("https://community-food-backend.onrender.com/api/foods")
      .then(res => setFoods(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h2>Available Food</h2>
      {foods.map(f => (
        <div key={f._id} style={{ border: "1px solid #ccc", margin: "10px", padding: "10px" }}>
          <h3>{f.title}</h3>
          <p>{f.description}</p>
          <p><b>Location:</b> {f.location}</p>
        </div>
      ))}
    </div>
  );
}

export default Browse;
