import axios from 'axios';

const API = axios.create({
  baseURL: 'http://127.0.0.1:8000/api/v1/', 
  withCredentials: true, 
});


// const API = axios.create({
//   baseURL: 'http://web:8000/api/v1/', 
//   withCredentials: true,
// });


export const login = (username, password) => {
  return API.post('login/', { username, password });
};

export const fetchQuestions = () => {
  return API.get('questions/');
};

export const voteChoice = (choiceId) => {
  return API.post(`choices/${choiceId}/vote/`);
};


export default API;