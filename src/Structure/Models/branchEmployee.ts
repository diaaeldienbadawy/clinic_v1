import { branch } from "./branch";
import { period } from "./period";
import { UserProfile } from "./User";

export interface branchEmployee{
    id?:string,
    branch_id?:string,
    employee_id?:string,
    periods?:period[],
    employee?:UserProfile
    branch?:branch
}