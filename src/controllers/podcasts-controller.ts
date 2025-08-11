import { IncomingMessage, request, ServerResponse } from "http"
import { serviceListEpisode } from "../services/list-epidodes-service"
import { serviceFilterEpisodes} from "../services/filter-episodes-service"
import { ContentType } from "../utils/content-type";
import { PodcastTransferModel } from "../models/podcast-transfer-model";

export const getListEpisodes = async (req: IncomingMessage, res: ServerResponse) => {

    const content: PodcastTransferModel = await serviceListEpisode();

    res.writeHead(content.statusCode, {'content-type': ContentType.JSON});
    res.end(JSON.stringify(content.body));
};

export const getFilterEpisode = async (req: IncomingMessage, res: ServerResponse) =>{
    
    const content: PodcastTransferModel = await serviceFilterEpisodes(req.url);

    res.writeHead(content.statusCode, {'content-type': ContentType.JSON});
    res.end(JSON.stringify(content.body))

};