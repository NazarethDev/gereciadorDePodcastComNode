import * as http from "http";
import { getFilterEpisode, getListEpisodes } from "./controllers/podcasts-controller"
import { Routs } from "./routs/routs";
import { httpMethod } from "./utils/http-methods";


export const app = async (req: http.IncomingMessage, res: http.ServerResponse) => {
    //string query
    const [baseUrl, queryString] = req.url?.split("?") ?? [0]

    //listar podcast
    if (req.method === httpMethod.GET && baseUrl === Routs.LIST) {
        await getListEpisodes(req, res);
    }
    //filtrar podcast
    if (req.method === httpMethod.GET && baseUrl === Routs.EPISODE) {
        await getFilterEpisode(req, res);
    }

}

