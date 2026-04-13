import React, { useState } from "react";

import APODCard from "./components/APODCard";
import AsteroidChart from "./components/AsteroidChart";
import SpaceGallery from "./components/SpaceGallery";
import EPIC from "./components/EPIC";

import "./App.css";

function App() {

  const [activeTab, setActiveTab] =
    useState("apod");


  const renderContent = () => {

    switch (activeTab) {

      case "apod":
        return <APODCard />;

      case "asteroids":
        return <AsteroidChart />;

      case "gallery":
        return <SpaceGallery />;

      case "epic":
        return <EPIC />

      default:
        return null;

    }

  };


  return (

    <div className="app">


      <header className="header">

        <div className="hero">

          <h1 className="title">
            NASA explorer
          </h1>

        </div>

        <div className="menu">
        </div>


        {/* menu */}

        <nav className="menu">

          <button
            onClick={() =>
              setActiveTab("apod")
            }
            className={
              activeTab === "apod"
                ? "active"
                : ""
            }
          >
            🛰 Picture of the day
          </button>


          <button
            onClick={() =>
              setActiveTab("asteroids")
            }
            className={
              activeTab === "asteroids"
                ? "active"
                : ""
            }
          >
            ☄ Asteroids
          </button>


          <button
            onClick={() =>
              setActiveTab("gallery")
            }
            className={
              activeTab === "gallery"
                ? "active"
                : ""
            }
          >
            🖼 Gallery
          </button>


          <button
            onClick={() =>
              setActiveTab("epic")
            }
            className={
              activeTab === "epic"
                ? "active"
                : ""
            }
          >
            Live earth view
          </button>


        </nav>


      </header>



      <main className="content">

        {renderContent()}

      </main>


    </div>

  );

}

export default App;