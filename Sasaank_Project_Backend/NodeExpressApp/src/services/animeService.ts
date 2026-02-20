import { inject, injectable } from 'inversify';
import { Anime, IAnimeRepo } from '../repository/animeRepo';
import { TYPES } from '../types';

export interface IAnimeService {
    getAllAnimes(): Promise<Anime[]>;
    getAnime(id: string): Promise<Anime | null>;
    addAnime(anime: Anime): Promise<Anime>;
    updateAnime(id: string, anime: Partial<Anime>): Promise<Anime | null>;
    deleteAnime(id: string): Promise<boolean>;
    getAllGenres(): Promise<string[]>;
    getAnimeByGenre(genre: string): Promise<Anime[]>;
}

@injectable() // Mark the class as injectable for dependency injection
export class AnimeService implements IAnimeService {
    private animeRepo: IAnimeRepo; // talks to the repository and performs business logic if needed

    constructor(@inject(TYPES.animeRepo) animeRepo: IAnimeRepo) {
        this.animeRepo = animeRepo;
    }

    async getAllAnimes(): Promise<Anime[]> {
        return await this.animeRepo.getAllAnimes();
    }

    async getAnime(id: string): Promise<Anime | null> {
        return await this.animeRepo.getAnime(id);
    }

    async addAnime(anime: Anime): Promise<Anime> {
        return await this.animeRepo.addAnime(anime);
    }

    async updateAnime(id: string, anime: Partial<Anime>): Promise<Anime | null> {
        return await this.animeRepo.updateAnime(id, anime);
    }

    async deleteAnime(id: string): Promise<boolean> {
        return await this.animeRepo.deleteAnime(id);
    }

    async getAllGenres(): Promise<string[]> {
        return await this.animeRepo.getAllGenres();
    }

    async getAnimeByGenre(genre: string): Promise<Anime[]> {
        return await this.animeRepo.getAnimeByGenre(genre);
    }
}