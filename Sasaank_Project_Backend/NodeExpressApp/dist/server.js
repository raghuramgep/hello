"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const config_1 = require("./config");
const cors_1 = __importDefault(require("cors")); // Import the cors middleware
const types_1 = require("./types");
const container_1 = require("./container");
const app = (0, express_1.default)();
app.use(express_1.default.json());
const corsOptions = {
    origin: config_1.config.AngularAppURL,
    methods: 'GET,POST,PUT,DELETE,OPTIONS',
    allowedHeaders: 'Content-Type,Authorization'
};
app.use((0, cors_1.default)(corsOptions));
async function startServer() {
    // Initialize the repository
    const animeRepo = container_1.container.get(types_1.TYPES.animeRepo);
    await animeRepo.init();
    const animeController = container_1.container.get(types_1.TYPES.animeController);
    app.get("/", (req, res) => res.send("Welcome to the Anime API!"));
    app.get("/genres", (req, res) => animeController.getAllGenres(req, res));
    app.get("/animes", (req, res) => animeController.getAllAnimes(req, res));
    app.get("/anime/:id", (req, res) => animeController.getAnime(req, res));
    app.get("/animes/:genre", (req, res) => animeController.getAnimeByGenre(req, res));
    app.post("/anime", (req, res) => animeController.addAnime(req, res));
    app.put("/anime/:id", (req, res) => animeController.updateAnime(req, res));
    app.delete("/anime/:id", (req, res) => animeController.deleteAnime(req, res));
    app.listen(config_1.config.Port, () => console.log(`Express Server listening on port ${config_1.config.Port}`));
}
startServer().catch(console.error);
