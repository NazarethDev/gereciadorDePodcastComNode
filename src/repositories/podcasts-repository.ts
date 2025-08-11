import fs from "fs"
//file system -> pacote padrão do node que lê e escreve arquivos de sistema
import path from "path"
import { PodcastModel } from "../models/podcast-model";
//lida com os caminhos dos arquivos na aplicação


//dirname= variável do node que sempre é capaz de captar o path da pasta source do meu projeto
const pathData = path.join(__dirname, "../repositories/podcast.json");

export const repositoryPodcast = async (podcastName?: string): Promise<PodcastModel[]> => {
    const language="utf-8"
    const rawData = fs.readFileSync(pathData, language)
    let jsonFile = JSON.parse(rawData)

    if (podcastName) {
        jsonFile = jsonFile.filter((p: PodcastModel) => p.podcastName === podcastName)
    }

    return jsonFile;
};