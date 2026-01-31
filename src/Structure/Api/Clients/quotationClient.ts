import { AxiosClientRepository} from "../../../MyLib/Structure/Handlers/AxiosClient";
import { quotation } from "../../Models/quotation";
import { Role } from "../../Models/Role";
import { service } from "../../Models/service";


export class quotationClient extends AxiosClientRepository<quotation>{
    protected endPoint: string = 'quotation';
}