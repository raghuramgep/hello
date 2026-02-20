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
Object.defineProperty(exports, "__esModule", { value: true });
exports.AnimeRepo = exports.Anime = void 0;
const mongodb_1 = require("mongodb");
const config_1 = require("../config");
const inversify_1 = require("inversify");
class Anime {
    constructor() {
        this.title = "";
        this.genre = [];
        this.episodes = 0;
        this.rating = 0;
        this.ongoing = false;
        this.releaseDate = new Date();
        this.studio = { name: "", country: "" };
    }
}
exports.Anime = Anime;
/* ===== Repository Implementation ===== */
let AnimeRepo = class AnimeRepo {
    constructor() {
        this.client = new mongodb_1.MongoClient(config_1.config.MongodbCstr);
    }
    async init() {
        await this.client.connect();
        this.db = this.client.db(config_1.config.Mongodb);
        this.collection = this.db.collection(config_1.config.MongodbCollection);
    }
    async getAllAnimes() {
        return this.collection.find().toArray();
    }
    async getAnime(id) {
        if (!mongodb_1.ObjectId.isValid(id))
            return null;
        return this.collection.findOne({ _id: new mongodb_1.ObjectId(id) });
    }
    async addAnime(anime) {
        const { _id, ...animeData } = anime;
        const result = await this.collection.insertOne(animeData);
        return { ...animeData, _id: result.insertedId };
    }
    async updateAnime(id, anime) {
        if (!mongodb_1.ObjectId.isValid(id))
            return null;
        const _id = new mongodb_1.ObjectId(id);
        const { _id: _, ...updateData } = anime;
        const result = await this.collection.updateOne({ _id }, { $set: updateData });
        if (result.matchedCount === 0)
            return null;
        return this.collection.findOne({ _id });
    }
    async deleteAnime(id) {
        if (!mongodb_1.ObjectId.isValid(id))
            return false;
        const result = await this.collection.deleteOne({ _id: new mongodb_1.ObjectId(id) });
        return result.deletedCount === 1;
    }
    async getAllGenres() {
        return this.collection.distinct("genre");
    }
    async getAnimeByGenre(genre) {
        const filter = { genre: { $in: [genre] } };
        return this.collection.find(filter).toArray();
    }
};
exports.AnimeRepo = AnimeRepo;
exports.AnimeRepo = AnimeRepo = __decorate([
    (0, inversify_1.injectable)() // Mark the class as injectable for dependency injection
    ,
    __metadata("design:paramtypes", [])
], AnimeRepo);
