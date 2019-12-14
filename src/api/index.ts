import axios, { AxiosInstance, AxiosRequestConfig } from "axios";
import Cookies from "js-cookie";
import jwtDecode from "jwt-decode";
import get from "lodash/get";

export function getAccessToken() {
  const userCredentials = Cookies.get("userCredentials");
  if (
    typeof userCredentials == "undefined" ||
    userCredentials === "undefined" ||
    !userCredentials
  ) {
    return null;
  }
  let accessToken = get(JSON.parse(userCredentials), "accessToken");

  return accessToken;
}

export function getDecodedUser(): any {
  let token = getAccessToken();
  if (!token) return;
  return jwtDecode(token);
}

export function isAuthenticated(): boolean {
  const user = getDecodedUser();
  if (!user) return false;
  console.log(user.exp);
  console.log(Math.floor(Date.now() / 1000));
  if (user.exp < Date.now() / 1000) {
    console.log("Expired!");
    return false;
  }
  const userId = get(user, "data.userId");
  return Boolean(userId);
}

export function logout(): void {
  Cookies.remove("userCredentials");
  Cookies.remove("userIdentifier");
}

export const ApiHeader = function(): AxiosRequestConfig {
  let config: AxiosRequestConfig = {};

  config.baseURL = process.env.REACT_APP_API_SERVER;
  config.headers = [];
  config.headers["Content-Type"] = "application/json";
  config.headers["accept"] = "application/json";

  // (!Cookies.get('userCredentials') && !Cookies.get('userIdentifier') && !Cookies.get('guestIdentifier'))
  return config;
};

const api: AxiosInstance = axios.create(ApiHeader());

// api.defaults = {...ApiHeader()}

// baseURL: 'http://staging.faza.io/api/back-office/',
// baseURL: 'http://localhost:8000/api/back-office/',
// baseURL: process.env.REACT_APP_API_SERVER,
// baseURL: 'http://172.16.51.64:8000/api/back-office/',
// baseURL: 'http://192.168.1.89:8000/api/back-office/',
// headers: {
//   'Content-Type': 'application/json',
//   accept: 'application/json',
// Authorization: 'Bearer ${authtok}',
// 'Access-Control-Allow-Origin': '*',
// "Access-Control-Allow-Methods": "GET, POST, PATCH, PUT, DELETE, OPTIONS",
// "Access-Control-Allow-Headers": "Origin, Content-Type, X-Auth-Token"
// },
// });
if (isAuthenticated()) {
  let accessToken = getAccessToken();
  console.log(accessToken);
  api.defaults.headers["Authorization"] = `Bearer ${accessToken}`;
}
// api.defaults.headers['Authorization'] = `Bearer ${authtok}`;

// api.defaults.headers['Authorization'] = `Bearer `;
// axios.defaults.headers.post['Content-Type'] ='application/x-www-form-urlencoded';
// axios.defaults.headers.common['accept'] = 'application/json';
// axios.defaults.withCredentials = false

export default api;
