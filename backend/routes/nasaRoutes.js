const express = require("express");
const router = express.Router();

const nasaController = require("../controllers/nasaController");

router.get("/apod", nasaController.fetchAPOD);

router.get("/asteroids", nasaController.fetchAsteroids);

router.get("/gallery", nasaController.searchGallery);

router.get("/video", nasaController.getVideo);

router.get("/epic", nasaController.getEPICImages);

module.exports = router;