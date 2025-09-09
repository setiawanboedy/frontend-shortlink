import type { IShortService } from "@/application/interfaces/IShortService";
import type { ShortState } from "../state/ShortState";
import type { Shorter } from "@/domain/entities/Shorter";
import { ResultFormatter, type ErrorResult, type SuccessResult } from "@/utils/ResultFormatter";
import type { CreateShorterRequest } from "@/application/dto/ShorterRequest";

export class ShortActions {
    constructor(
        private state: ShortState,
        private appShort: IShortService,
    ){}

    async getAllShortLinks(): Promise<SuccessResult<Shorter[]> | ErrorResult> {
        this.state.isLoadingShorts.value = true;
        this.state.shortError.value = null;
        try {
            const shorts = await this.appShort.getAllShortlinks();
            this.state.shorts.value = shorts;
            return ResultFormatter.success(shorts, "Get short links success");
        } catch (error) {
            return ResultFormatter.error(error, "Failed get short links");
        }finally{
            this.state.isLoadingShorts.value = false;
        }
    }

    async createShortLink(form: CreateShorterRequest): Promise<SuccessResult<Shorter> | ErrorResult>{
        this.state.isCreating.value = true;
        this.state.createError.value = null;
        try {
            const short = await this.appShort.create(form);
            this.state.short.value = short;
            return ResultFormatter.success(short, "Create short link success");
        } catch (error) {
            return ResultFormatter.error(error, "Failed create short link")

        }finally{
            this.state.isCreating.value = false;
        }
    }
}