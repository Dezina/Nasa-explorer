const nasaService = require("../services/nasaService");

exports.fetchAPOD = async (req, res) => {
  try {
    const data = await nasaService.getAPOD();
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: "Error fetching APOD" });
  }
};

exports.fetchAsteroids = async (req, res) => {
  try {
    const data = await nasaService.getAsteroids();
    res.json(data);
  } catch (err) {
    res.status(500).json({
      message: "Error fetching asteroids"
    });
  }
};

exports.searchGallery = async (req, res) => {
  try {
    const { q, media_type } =
      req.query;
    const data =
      await nasaService.searchLibrary(
        q || "galaxy",
        media_type || "image"
      );
    res.json(data);
  }
  catch (err) {
    console.log(err.message);
    res.status(500).json({
      error: "gallery search failed"
    });
  }
};

exports.getVideo = async (req, res) => {
  try {
    const { nasa_id } =
      req.query;
    const data =
      await nasaService.getVideoAsset(
        nasa_id
      );

    res.json(data);
  }
  catch (err) {
    res.status(500).json({
      error: "video fetch failed"
    });
  }
};

exports.getEPICImages = async (req, res) => {
  try {
    const data =
      await nasaService.getEPIC();
    res.json(data);
  }
  catch (error) {
    console.log(error.message);
    res.status(500).json({
      error: "EPIC fetch failed"
    });
  }

};
