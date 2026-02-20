
import "reflect-metadata";
import { Container } from "inversify";

import { AnimeRepo, IAnimeRepo } from "./repository/animeRepo";
import { AnimeService, IAnimeService } from "./services/animeService";
import { AnimeController } from "./controller/animeController";
import { TYPES } from "./types";

const container = new Container({ defaultScope:"Singleton" });

// Bind interfaces to implementations
container.bind<IAnimeRepo>(TYPES.animeRepo).to(AnimeRepo);
container.bind<IAnimeService>(TYPES.animeService).to(AnimeService);
container.bind<AnimeController>(TYPES.animeController).to(AnimeController);

export { container };