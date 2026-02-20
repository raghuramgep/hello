import { AnimeService } from "../services/animeService";
import { Request, Response } from "express";
import { dto } from "../dto";
import { inject, injectable } from "inversify";
import { TYPES } from "../types";

@injectable() // Mark the class as injectable for dependency injection
export class AnimeController {
    private animeService: AnimeService;

    // @inject - Inject the AnimeService dependency into the controller
    constructor(@inject(TYPES.animeService) animeService: AnimeService) {
        this.animeService = animeService;
    }

    async getAllAnimes(req: Request, res: Response): Promise<void> {
        let _dto = new dto();
        try {
            const animes = await this.animeService.getAllAnimes();  
            _dto.data = animes;
            _dto.success = true;
            res.status(200).json(_dto);
        } catch (error: any) {
            _dto.message = error.message;
            _dto.success = false;
            res.status(500).json(_dto);
        }
    }

    async getAnime(req: Request, res: Response): Promise<void> {
        let _dto = new dto();
        try {
            const _anime = await this.animeService.getAnime(req.params.id.toString());
            if (_anime) {
                _dto.data = _anime;
                _dto.success = true;
                res.status(200).json(_dto);
            } else {
                _dto.message = "Anime not found";
                _dto.success = false;
                res.status(404).json(_dto);
            }
        } catch (error: any) {
            _dto.message = error.message;
            _dto.success = false;
            res.status(500).json(_dto);
        }
    }

    async getAllGenres(req: Request, res: Response): Promise<void> {
        let _dto = new dto();
        try {
            const genres = await this.animeService.getAllGenres();
            _dto.data = genres;
            _dto.success = true;
            res.status(200).json(_dto);
        } catch (error: any) {
            _dto.message = error.message;
            _dto.success = false;
            res.status(500).json(_dto);
        }
    }

    async getAnimeByGenre(req: Request, res: Response): Promise<void> {
        let _dto = new dto();
        try {
            const genre = req.params.genre.toString();
            const animes = await this.animeService.getAnimeByGenre(genre);
            _dto.data = animes;
            _dto.success = true;
            res.status(200).json(_dto);
        } catch (error: any) {
            _dto.message = error.message;
            _dto.success = false;
            res.status(500).json(_dto);
        }
    }

    async addAnime(req: Request, res: Response): Promise<void> {
        let _dto = new dto();
        try {
            const anime = await this.animeService.addAnime(req.body);
            _dto.data = anime;
            _dto.success = true;
            res.status(201).json(_dto);
        } catch (error: any) {
            _dto.message = error.message;
            _dto.success = false;
            res.status(500).json(_dto);
        }
    }

    async updateAnime(req: Request, res: Response): Promise<void> {
        let _dto = new dto();
        try {
            const anime = await this.animeService.updateAnime(req.params.id.toString(), req.body);
            if (anime) {
                _dto.data = anime;
                _dto.success = true;
                res.status(200).json(_dto);
            } else {
                _dto.message = "Anime not found";
                _dto.success = false;
                res.status(404).json(_dto);
            }
        } catch (error: any) {
            _dto.message = error.message;
            _dto.success = false;
            res.status(500).json(_dto);
        }
    }

    async deleteAnime(req: Request, res: Response): Promise<void> {
        let _dto = new dto();
        try {
            const success = await this.animeService.deleteAnime(req.params.id.toString());
            if (success) {
                _dto.message = "Anime deleted successfully";
                _dto.success = true;
                res.status(200).json(_dto);
            } else {
                _dto.message = "Anime not found";
                _dto.success = false;
                res.status(404).json(_dto);
            }
        } catch (error: any) {
            _dto.message = error.message;
            _dto.success = false;
            res.status(500).json(_dto);
        }
    }
}