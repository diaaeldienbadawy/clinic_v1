import { AxiosClientRepository} from "../../../MyLib/Structure/Handlers/AxiosClient";
import { Artical } from "../../Models/Articale";
import { heroSection } from "../../Models/heroSection";

export class heroSectionClient extends AxiosClientRepository<heroSection>{
    protected endPoint: string = 'hero';
}