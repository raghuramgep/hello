"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AnimeService = void 0;
const inversify_1 = require("inversify");
const types_1 = require("../types");
let AnimeService = class AnimeService {
    constructor(animeRepo) {
        this.animeRepo = animeRepo;
    }
    async getAllAnimes() {
        return await this.animeRepo.getAllAnimes();
    }
    async getAnime(id) {
        return await this.animeRepo.getAnime(id);
    }
    async addAnime(anime) {
        return await this.animeRepo.addAnime(anime);
    }
    async updateAnime(id, anime) {
        return await this.animeRepo.updateAnime(id, anime);
    }
    async deleteAnime(id) {
        return await this.animeRepo.deleteAnime(id);
    }
    async getAllGenres() {
        return await this.animeRepo.getAllGenres();
    }
    async getAnimeByGenre(genre) {
        return await this.animeRepo.getAnimeByGenre(genre);
    }
};
exports.AnimeService = AnimeService;
exports.AnimeService = AnimeService = __decorate([
    (0, inversify_1.injectable)() // Mark the class as injectable for dependency injection
    ,
    __param(0, (0, inversify_1.inject)(types_1.TYPES.animeRepo)),
    __metadata("design:paramtypes", [Object])
], AnimeService);
