import {axiosInstance} from "./index";

// Register a User

export const RegisterUser = async (value) => {
    try {
        const response = await axiosInstance.post("/api/users/register", value);
        return response.data;
    } catch (error) {
        console.error(error);
    }
}

//login user

export const LoginUser = async (values)=>{
    try {
        const response = await axiosInstance.post("/api/users/login", values);
        return response.data;
    } catch (error) {
        console.log(error);
    }
}