import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api/nasa"
});

export const getAPOD = () => API.get("/apod");

export const getAsteroids = () => API.get("/asteroids");

export const searchGallery = (query, mediaType)=>API.get( `/gallery?q=${query}&media_type=${mediaType}`);

export const getVideoAsset = (id) => API.get(`/video?nasa_id=${id}`);

export const getEPIC = () => API.get("/epic");