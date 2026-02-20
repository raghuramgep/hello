"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.container = void 0;
require("reflect-metadata");
const inversify_1 = require("inversify");
const animeRepo_1 = require("./repository/animeRepo");
const animeService_1 = require("./services/animeService");
const animeController_1 = require("./controller/animeController");
const types_1 = require("./types");
const container = new inversify_1.Container({ defaultScope: "Singleton" });
exports.container = container;
// Bind interfaces to implementations
container.bind(types_1.TYPES.animeRepo).to(animeRepo_1.AnimeRepo);
container.bind(types_1.TYPES.animeService).to(animeService_1.AnimeService);
container.bind(types_1.TYPES.animeController).to(animeController_1.AnimeController);
