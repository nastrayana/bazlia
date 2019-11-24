import axios, { AxiosInstance } from 'axios';

const authtok='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJkYXRhIjp7InBlcm1pc3Npb25zIjpbImludmVudG9yeS5zb3VyY2Uub3duLmFkZCIsImludmVudG9yeS5zb3VyY2Uub3duLmVkaXQiLCJpbnZlbnRvcnkuc291cmNlLm93bi5leHBvcnQiLCJpbnZlbnRvcnkuc291cmNlLm93bi52aWV3Il0sImZpcnN0TmFtZSI6ImR1bW15IiwibGFzdE5hbWUiOiJzdHVwaWQiLCJtb2JpbGUiOiI5ODkxMDAwMDAwMDIiLCJ1c2VySWQiOjEwMDAwMDIsInVzZXJUeXBlIjpbImN1c3RvbWVyIiwic2VsbGVyIl0sImp0aSI6IjQ2MmI3NDNhZWNjZGMwMjY3ODdmZWQ2NWJkYzdhOTQwNmM0YzY2NjkifSwiZXhwIjoxNTc0MDEyMDExLCJpYXQiOjE1NzQwMDkwMTEsImlzcyI6ImZhemEuaW8iLCJqdGkiOiI0NjJiNzQzYWVjY2RjMDI2Nzg3ZmVkNjViZGM3YTk0MDZjNGM2NjY5IiwibmJmIjoxNTc0MDA5MDExfQ.IaczKsBV7b9fHg4Kdlaj3kpjbRjfUd3WfdMwBb4dbeU';

const api: AxiosInstance = axios.create({
  // baseURL: 'http://staging.faza.io/api/back-office/',
  // baseURL: 'http://localhost:8000/api/back-office/',
  baseURL: 'http://localhost:9099/api/back-office/',
  // baseURL: 'http://172.16.51.64:8000/api/back-office/',
  // baseURL: 'http://192.168.1.89:8000/api/back-office/',
  headers: {
    'Content-Type': 'application/json',
    accept: 'application/json',
    Authorization: 'Bearer ${authtok}',
    // 'Access-Control-Allow-Origin': '*',
    // "Access-Control-Allow-Methods": "GET, POST, PATCH, PUT, DELETE, OPTIONS",
    // "Access-Control-Allow-Headers": "Origin, Content-Type, X-Auth-Token"
  },
});
api.defaults.headers['Authorization'] = `Bearer ${authtok}`;

// api.defaults.headers['Authorization'] = `Bearer `;
// axios.defaults.headers.post['Content-Type'] ='application/x-www-form-urlencoded';
axios.defaults.headers.common['accept'] = 'application/json';
// axios.defaults.withCredentials = false
export default api;
