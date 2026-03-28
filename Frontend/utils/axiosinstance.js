import axios from "axios";
const axiosInstance = axios.create({
    baseURL: "http://localhost:5000/api",
   timeout:3000,
   withCredentials:true
})


axiosInstance.interceptors.request.use(
    (config)=>{
const jwttoken = sessionStorage.getItem("jwtToken")
if(jwttoken){
config.headers.authorization = `Bearer ${jwttoken}`
}
return config
    }

)


axiosInstance.interceptors.response.use((response)=>{
    return response

})
export default axiosInstance