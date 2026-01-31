import { AxiosClientRepository} from "../../../MyLib/Structure/Handlers/AxiosClient";
import { booking } from "../../Models/booking";

export class bookingClient extends AxiosClientRepository<booking>{
    protected endPoint: string = 'booking';
}