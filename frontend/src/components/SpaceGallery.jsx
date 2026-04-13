import React, { useState, useEffect } from "react";
import { searchGallery, getVideoAsset } from "../services/api";
import "./SpaceGallery.css";
import Loader from "./Loader";
const topics = [
    "mars",
    "moon",
    "earth",
    "nebula",
    "saturn",
    "astronaut",
    "galaxy",
    "black hole",
    "rocket"
];

const SpaceGallery = () => {
    const [query, setQuery] =
        useState("galaxy");

    const [mediaType, setMediaType] =
        useState("image");

    const [items, setItems] =
        useState([]);

    const [loading, setLoading] =
        useState(false);

    const [selected, setSelected] =
        useState(null);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const res = await searchGallery(query, mediaType);
                setItems(res.data.collection.items);
            } catch (err) {
                console.log(err);
            }
            setLoading(false);
        };

        fetchData();
    }, [query, mediaType]);

    const openVideo =
        async (id) => {
            try {
                const res = await getVideoAsset(id);
                const files = res.data.collection.items;
                const mp4 = files.find(file => file.href.endsWith(".mp4"));
                setSelected(mp4?.href);
            } catch (err) {
                console.log(err);
            }
        };

    return (
        <div className="gallery">
            <h2 className="space-heading">Space Gallery 🖼🎬</h2>
            <div className="controls">
                <select
                    value={query}
                    onChange={e => setQuery(e.target.value)
                    }
                    className="searchSelect"
                >
                    {
                        topics.map(topic => (
                            <option key={topic}>
                                {topic}
                            </option>))
                    }
                </select>
                {/* type */}
                <select
                    value={mediaType}
                    onChange={e => setMediaType(e.target.value)}
                    className="mediaSelect"
                >
                    <option value="image">🖼 Images</option>
                    <option value="video">🎬 Videos</option>
                </select>
            </div>
            {
                loading && <Loader />
            }
            <div className="grid">
                {
                    items.slice(0, 12).map(item => {
                        const data = item.data[0];
                        const thumb = item.links?.[0]?.href;
                        if (!thumb) return null;
                        if (mediaType === "video") {
                            return (
                                <div key={data.nasa_id}
                                    className="videoCard"
                                    onClick={() => openVideo(data.nasa_id)}>
                                    <img src={thumb}
                                        alt={data.title} />
                                    <p>{data.title}</p>
                                </div>
                            );
                        }
                        return (
                            <img
                                key={data.nasa_id}
                                src={thumb}
                                alt={data.title}
                                title={data.title}
                                onClick={() => setSelected(thumb)}
                            />
                        );
                    })
                }
            </div>
            {
                selected && (
                    <div className="modal"
                        onClick={() => setSelected(null)}
                    >
                        {
                            mediaType === "image" ?
                                <img src={selected} alt="preview" /> :
                                <video controls
                                    autoPlay
                                    className="videoPlayer">
                                    <source src={selected}
                                        type="video/mp4"
                                    />
                                </video>
                        }
                    </div>
                )
            }
        </div>
    );

};


export default SpaceGallery;