import type { IShortService } from "@/application/interfaces/IShortService";
import { ShortService } from "@/application/services/ShortService";
import { ShortRepository } from "@/infrastructure/repositories/ShortRepository";

export class Injection {
    private static instance: Injection;

    private _shortRepository: ShortRepository;
    private _shortService: IShortService;

    private constructor(){
        this._shortRepository = new ShortRepository();
        this._shortService = new ShortService(this._shortRepository);
    }

    public static getInstance(): Injection {
        if (!Injection.instance) {
            Injection.instance = new Injection();
        }
        return Injection.instance;
    }

    // public get shortRepository(): ShortRepository {
    //     return this._shortRepository;
    // }

    public get shortService(): IShortService {
        return this._shortService;
    }


}