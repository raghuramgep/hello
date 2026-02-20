import { Collection, Db, Filter, MongoClient, ObjectId } from "mongodb";
import { config } from "../config";
import { inject, injectable } from "inversify";

/* ===== Models ===== */

export interface Studio {
    name: string;
    country: string;
}

export class Anime {
    _id?: ObjectId;
    title = "";
    genre: string[] = [];
    episodes = 0;
    rating = 0;
    ongoing = false;
    releaseDate = new Date();
    studio: Studio = { name: "", country: "" };
}

/* ===== Repository Interface ===== */

export interface IAnimeRepo {
    getAllAnimes(): Promise<Anime[]>;
    getAnime(id: string): Promise<Anime | null>;
    addAnime(anime: Anime): Promise<Anime>;
    updateAnime(id: string, anime: Partial<Anime>): Promise<Anime | null>;
    deleteAnime(id: string): Promise<boolean>;
    getAllGenres(): Promise<string[]>;
    getAnimeByGenre(genre: string): Promise<Anime[]>;
}

/* ===== Repository Implementation ===== */
@injectable() // Mark the class as injectable for dependency injection
export class AnimeRepo implements IAnimeRepo {
    private client: MongoClient;
    private db!: Db;
    private collection!: Collection<Anime>;

    constructor() {
        this.client = new MongoClient(config.MongodbCstr);
    }

    async init(): Promise<void> {
        await this.client.connect();
        this.db = this.client.db(config.Mongodb);
        this.collection = this.db.collection<Anime>(config.MongodbCollection);
    }

    async getAllAnimes(): Promise<Anime[]> {
        return this.collection.find().toArray();
    }

    async getAnime(id: string): Promise<Anime | null> {
        if (!ObjectId.isValid(id)) return null;
        return this.collection.findOne({ _id: new ObjectId(id) });
    }

    async addAnime(anime: Anime): Promise<Anime> {
        const { _id, ...animeData } = anime;
        const result = await this.collection.insertOne(animeData as Anime);
        return { ...animeData, _id: result.insertedId };
    }

    async updateAnime(id: string, anime: Partial<Anime>): Promise<Anime | null> {
        if (!ObjectId.isValid(id)) return null;

        const _id = new ObjectId(id);
        const { _id: _, ...updateData } = anime;

        const result = await this.collection.updateOne(
            { _id },
            { $set: updateData }
        );

        if (result.matchedCount === 0) return null;

        return this.collection.findOne({ _id });
    }

    async deleteAnime(id: string): Promise<boolean> {
        if (!ObjectId.isValid(id)) return false;
        const result = await this.collection.deleteOne({ _id: new ObjectId(id) });
        return result.deletedCount === 1;
    }

    async getAllGenres(): Promise<string[]> {
        return this.collection.distinct("genre");
    }

    async getAnimeByGenre(genre: string): Promise<Anime[]> {
        const filter: Filter<Anime> = { genre: { $in: [genre] } };
        return this.collection.find(filter).toArray();
    }
}