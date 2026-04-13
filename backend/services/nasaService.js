const axios = require("axios");

const API_KEY = process.env.NASA_API_KEY;

exports.getAPOD = async () => {
  const res = await axios.get(`https://api.nasa.gov/planetary/apod?api_key=${API_KEY}`);
  return res.data;
};

exports.getMarsPhotos = async (date) => {
  const res = await axios.get(`https://api.nasa.gov/mars-photos/api/v1/rovers/curiosity/photos`,
    {
      params: {
        earth_date: date,
        api_key: API_KEY
      }
    }
  );
  return res.data;
};

exports.getAsteroids = async () => {
  const res = await axios.get(`https://api.nasa.gov/neo/rest/v1/feed?api_key=${API_KEY}`);
  return res.data;
};

exports.searchLibrary = async (
  query,
  mediaType
) => {
  const res = await axios.get(
    `https://images-api.nasa.gov/search?q=${query}&media_type=${mediaType}`
  );

  return res.data;

};

exports.getVideoAsset = async (nasaId) => {

  const res = await axios.get(`https://images-api.nasa.gov/asset/${nasaId}`);

  return res.data;

};


exports.getEPIC = async () => {
  try {
    const response = await axios.get(
      "https://api.nasa.gov/EPIC/api/natural",
      {
        params: {
          api_key: process.env.NASA_API_KEY
        }
      }
    );

    const data = response.data;

    //Convert image name → full image URL
    const formatted = data.map(item => {
      const date = item.date.split(" ")[0]; // "2026-04-09"
      const [year, month, day] = date.split("-");

      return {
        ...item,
        image: `https://epic.gsfc.nasa.gov/archive/natural/${year}/${month}/${day}/png/${item.image}.png`
      };

    });

    return formatted;

  } catch (error) {

    console.log(
      "EPIC ERROR:",
      error.response?.data || error.message
    );
    return [];
  }

};
