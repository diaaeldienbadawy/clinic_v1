import { AxiosClientRepository} from "../../../MyLib/Structure/Handlers/AxiosClient";
import { fqa } from "../../Models/fqa";
import { period } from "../../Models/period";

export class FQAClient extends AxiosClientRepository<fqa>{
    protected endPoint: string = 'fqa';
}