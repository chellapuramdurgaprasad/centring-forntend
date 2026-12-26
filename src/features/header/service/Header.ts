import { axiosClient } from "../../../api/axiosClient";
import { API_ENDPOINTS } from "../../../api/enpoints";

export const logout = async () => {
    try{
        return await axiosClient.post(API_ENDPOINTS.LOGOUT, {});
    }catch(e){
        throw e;
    }
}