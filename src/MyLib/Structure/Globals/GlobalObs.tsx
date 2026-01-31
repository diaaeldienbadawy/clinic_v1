
import { CustomerServiceVM } from "../../../Structure/ViewModels/Utilities/CustomerServiceVM";
import { PopupVM } from "../../Components/Popup";


export class Globals {
    public static deviceControl:boolean= true
    public static popup:PopupVM = new PopupVM()
    public static customerService = new CustomerServiceVM()
}
