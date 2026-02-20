import express from "express";
import { config } from "./config";
import cors from 'cors'; // Import the cors middleware

import { AnimeController } from "./controller/animeController";
import { TYPES } from "./types";
import { container } from "./container";
import { IAnimeRepo } from "./repository/animeRepo";

const app= express();
app.use(express.json());

const corsOptions = {
  origin: config.AngularAppURL,
  methods: 'GET,POST,PUT,DELETE,OPTIONS',
  allowedHeaders: 'Content-Type,Authorization'
};

app.use(cors(corsOptions));

async function startServer() {
  // Initialize the repository
  const animeRepo = container.get<IAnimeRepo>(TYPES.animeRepo);
  await (animeRepo as any).init();

  const animeController = container.get<AnimeController>(TYPES.animeController);

  app.get("/", (req, res) => res.send("Welcome to the Anime API!"));
  app.get("/genres", (req, res) => animeController.getAllGenres(req, res));
  app.get("/animes", (req, res) => animeController.getAllAnimes(req, res));
  app.get("/anime/:id", (req, res) => animeController.getAnime(req, res));
  app.get("/animes/:genre", (req, res) => animeController.getAnimeByGenre(req, res));
  app.post("/anime", (req, res) => animeController.addAnime(req, res));
  app.put("/anime/:id", (req, res) => animeController.updateAnime(req, res));
  app.delete("/anime/:id", (req, res) => animeController.deleteAnime(req, res));

  app.listen(config.Port,()=> console.log(`Express Server listening on port ${config.Port}`));
}

startServer().catch(console.error);
