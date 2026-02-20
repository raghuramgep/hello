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
exports.AnimeController = void 0;
const animeService_1 = require("../services/animeService");
const dto_1 = require("../dto");
const inversify_1 = require("inversify");
const types_1 = require("../types");
let AnimeController = class AnimeController {
    // @inject - Inject the AnimeService dependency into the controller
    constructor(animeService) {
        this.animeService = animeService;
    }
    async getAllAnimes(req, res) {
        let _dto = new dto_1.dto();
        try {
            const animes = await this.animeService.getAllAnimes();
            _dto.data = animes;
            _dto.success = true;
            res.status(200).json(_dto);
        }
        catch (error) {
            _dto.message = error.message;
            _dto.success = false;
            res.status(500).json(_dto);
        }
    }
    async getAnime(req, res) {
        let _dto = new dto_1.dto();
        try {
            const _anime = await this.animeService.getAnime(req.params.id.toString());
            if (_anime) {
                _dto.data = _anime;
                _dto.success = true;
                res.status(200).json(_dto);
            }
            else {
                _dto.message = "Anime not found";
                _dto.success = false;
                res.status(404).json(_dto);
            }
        }
        catch (error) {
            _dto.message = error.message;
            _dto.success = false;
            res.status(500).json(_dto);
        }
    }
    async getAllGenres(req, res) {
        let _dto = new dto_1.dto();
        try {
            const genres = await this.animeService.getAllGenres();
            _dto.data = genres;
            _dto.success = true;
            res.status(200).json(_dto);
        }
        catch (error) {
            _dto.message = error.message;
            _dto.success = false;
            res.status(500).json(_dto);
        }
    }
    async getAnimeByGenre(req, res) {
        let _dto = new dto_1.dto();
        try {
            const genre = req.params.genre.toString();
            const animes = await this.animeService.getAnimeByGenre(genre);
            _dto.data = animes;
            _dto.success = true;
            res.status(200).json(_dto);
        }
        catch (error) {
            _dto.message = error.message;
            _dto.success = false;
            res.status(500).json(_dto);
        }
    }
    async addAnime(req, res) {
        let _dto = new dto_1.dto();
        try {
            const anime = await this.animeService.addAnime(req.body);
            _dto.data = anime;
            _dto.success = true;
            res.status(201).json(_dto);
        }
        catch (error) {
            _dto.message = error.message;
            _dto.success = false;
            res.status(500).json(_dto);
        }
    }
    async updateAnime(req, res) {
        let _dto = new dto_1.dto();
        try {
            const anime = await this.animeService.updateAnime(req.params.id.toString(), req.body);
            if (anime) {
                _dto.data = anime;
                _dto.success = true;
                res.status(200).json(_dto);
            }
            else {
                _dto.message = "Anime not found";
                _dto.success = false;
                res.status(404).json(_dto);
            }
        }
        catch (error) {
            _dto.message = error.message;
            _dto.success = false;
            res.status(500).json(_dto);
        }
    }
    async deleteAnime(req, res) {
        let _dto = new dto_1.dto();
        try {
            const success = await this.animeService.deleteAnime(req.params.id.toString());
            if (success) {
                _dto.message = "Anime deleted successfully";
                _dto.success = true;
                res.status(200).json(_dto);
            }
            else {
                _dto.message = "Anime not found";
                _dto.success = false;
                res.status(404).json(_dto);
            }
        }
        catch (error) {
            _dto.message = error.message;
            _dto.success = false;
            res.status(500).json(_dto);
        }
    }
};
exports.AnimeController = AnimeController;
exports.AnimeController = AnimeController = __decorate([
    (0, inversify_1.injectable)() // Mark the class as injectable for dependency injection
    ,
    __param(0, (0, inversify_1.inject)(types_1.TYPES.animeService)),
    __metadata("design:paramtypes", [animeService_1.AnimeService])
], AnimeController);
