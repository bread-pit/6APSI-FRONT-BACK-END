import axios from "axios";

export default axios.create({
  baseURL: "http://192.168.173.129:5000", // your backend server
});