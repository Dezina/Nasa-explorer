import React, { useEffect, useState } from "react";
import { getAPOD } from "../services/api";
import "./APODCard.css";
import Loader from "./Loader";

const APODCard = () => {

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    getAPOD()
      .then(res => {

        setData(res.data);
        setLoading(false);

      })
      .catch(() => {

        setLoading(false);

      });

  }, []);

  if (loading || !data)
    return <Loader/>

  return (

    <div className="apod-card">

      <h2>
        🌠 Astronomy Picture of the Day
      </h2>

      <h3 className="apod-title">
        {data?.title}
      </h3>

      {/* handle image/video */}
      {data?.media_type === "image" ? (
        <img
          src={data.url}
          alt={data.title}
          className="apod-image"
        />
      ) : (
        <iframe
          src={data.url}
          title={data.title}
          className="apod-image"
          allowFullScreen
        />
      )}

      <p className="apod-text">
        {data?.explanation
          ? data.explanation.substring(0, 150) + "..."
          : "No description available"}
      </p>

    </div>
  );

};

export default APODCard;