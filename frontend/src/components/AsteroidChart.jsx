import React, { useEffect, useState } from "react";
import { getAsteroids } from "../services/api";
import "./AsteroidChart.css";
import Loader from "./Loader";

const AsteroidChart = () => {

  const [asteroids, setAsteroids] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    getAsteroids()
      .then(res => {

        const objects =
          Object.values(res.data.near_earth_objects).flat();

        setAsteroids(objects);
        setLoading(false);

      })
      .catch(() => setLoading(false));

  }, []);

  if (loading) return <Loader/>

  const hazardous = asteroids.filter(
    a => a.is_potentially_hazardous_asteroid
  );

  const safe = asteroids.length - hazardous.length;

  const hazardPercent =
    Math.round((hazardous.length / asteroids.length) * 100);

  return (

    <div className="asteroid-card">

      <h2>☄ Asteroid Analysis</h2>

      {/* AI summary */}
      <div className="ai-summary">

        <p>
          AI Insight:{" "}
          <strong>
            {hazardPercent > 30
              ? "Elevated asteroid activity detected ⚠"
              : "Space conditions are stable ✅"}
          </strong>
        </p>

      </div>

      {/* Visual bar */}
      <div className="chart">

        <div
          className="bar danger-bar"
          style={{ width: `${hazardPercent}%` }}
        >
          Hazard {hazardPercent}%
        </div>

        <div
          className="bar safe-bar"
          style={{ width: `${100 - hazardPercent}%` }}
        >
          Safe {100 - hazardPercent}%
        </div>

      </div>

      {/* Data analysis */}
      <div className="stats">

        <div>
          <h3>{asteroids.length}</h3>
          <p>Total</p>
        </div>

        <div className="danger">
          <h3>{hazardous.length}</h3>
          <p>Hazardous</p>
        </div>

        <div className="safe">
          <h3>{safe}</h3>
          <p>Safe</p>
        </div>

      </div>

      {/* List of asteriods */}
      <div className="asteroid-list">

        {asteroids.slice(0, 5).map(a => (

          <div key={a.id} className="asteroid-item">

            <h4>{a.name}</h4>

            <p>
              Size:{" "}
              {Math.round(
                a.estimated_diameter.meters.estimated_diameter_max
              )} m
            </p>

            <p
              className={
                a.is_potentially_hazardous_asteroid
                  ? "danger"
                  : "safe"
              }
            >
              {a.is_potentially_hazardous_asteroid
                ? "⚠ Risk"
                : "Safe"}
            </p>

          </div>

        ))}

      </div>

    </div>

  );
};

export default AsteroidChart;