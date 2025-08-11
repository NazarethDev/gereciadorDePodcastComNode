import { PodcastTransferModel } from "../models/podcast-transfer-model";
import { repositoryPodcast } from "../repositories/podcasts-repository"
import { StatusCode } from "../utils/status-code";

export const serviceListEpisode = async (): Promise<PodcastTransferModel> => {

    const data = await repositoryPodcast();

    //define a interface de retorno
    let responseFormat: PodcastTransferModel = {
        statusCode: data.length !== 0 ? StatusCode.Ok : StatusCode.NoContent,
        body: data,
    };

    return responseFormat
}