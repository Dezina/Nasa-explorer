import React, { useEffect, useState } from "react";
import { getEPIC } from "../services/api";
import "./EPIC.css";
import Loader from "./Loader";

const EPIC = () => {

  const [data, setData] = useState([]);
  const [index, setIndex] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    getEPIC()
      .then(res => {
        setData(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));

  }, []);

  // auto slideshow
  useEffect(() => {

    if (!data.length) return;

    const interval = setInterval(() => {
      setIndex(prev => (prev + 1) % data.length);
    }, 4000);

    return () => clearInterval(interval);

  }, [data]);

  if (loading) return <Loader/>
  if (!data.length) return <p>No data</p>;

  const current = data[index];

  return (

    <div className={`epic-card ${fullscreen ? "fullscreen" : ""}`}>

      <div className="epic-top">

        <h2>🌍 NASA Earth Live</h2>

        <p>
          {new Date(current.date).toLocaleDateString("en-GB")}
        </p>

        <button
          className="zoom-btn"
          onClick={() => setFullscreen(!fullscreen)}
        >
          {fullscreen ? "Exit" : "Fullscreen"}
        </button>

      </div>

      {/* Slider */}
      <div className="slider">

        <img
          src={current.image}
          alt="earth"
          className="epic-image"
        />

      </div>

      <div className="epic-info">

        <p>
          🌐 Lat: {current.centroid_coordinates.lat} |
          Lon: {current.centroid_coordinates.lon}
        </p>

        <p className="caption">
          {current.caption}
        </p>

      </div>

    </div>

  );
};

export default EPIC;