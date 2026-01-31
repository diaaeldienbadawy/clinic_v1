import { AxiosClientRepository} from "../../../MyLib/Structure/Handlers/AxiosClient";
import { branch } from "../../Models/branch";
import { certificate } from "../../Models/certificate";

export class CertificateClient extends AxiosClientRepository<certificate>{
    protected endPoint: string = 'certificate';
}