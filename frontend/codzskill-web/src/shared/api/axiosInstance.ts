import axios from "axios"
import { toast } from "react-toastify"

export const BASE_URL="http://localhost:5170/api/"

export const apiClient=axios.create({
  baseURL:BASE_URL,
  withCredentials:true
})

export const authToken="CodzSkillLabs_Auth_Token"

apiClient.interceptors.request.use(async config=>{
    const token= localStorage.getItem(authToken)
        if(token){
            config.headers['Authorization'] = `Bearer ${token}`;
        }
    return config;
}, (error) => {
   
  return Promise.reject(error);
}
)


apiClient.interceptors.response.use(
  function (response) {
    return response;
  },

  function (error) {
    const data = error.response?.data;

    const showError = async () => {
      let errorData = data;

      if (data instanceof Blob) {
        const text = await data.text();

        try {
          errorData = JSON.parse(text);
        } catch {
          errorData = {};
        }
      }

      const message =
        errorData?.problemDetails?.title ||
        errorData?.message ||
        "Something went wrong.";

      const status = error.response?.status;

      if (status === 400) {
        toast.error("Bad Request: " + message);
      } else if (status === 401) {
        toast.error("Unauthorized: " + message);
        window.location.href = "/login";
      } else if (status === 403) {
        toast.error("Forbidden: " + message);
      } else if (status === 404) {
        toast.error("Not Found: " + message);
      } else if (status === 429) {
        toast.error(message);
      } else if (status >= 400 && status < 500) {
        toast.error("Client Error: " + message);
      } else if (status >= 500) {
        toast.error("Server Error: " + message);
      }
    };

    return showError().then(() => Promise.reject(error));
  }
);
