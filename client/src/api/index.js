import axios from 'axios'

const setToken = (token) => {
  axios.defaults.headers.common.Authorization = `Bearer ${token}`
  return axios
}

export default setToken

<!-- Updated: 2024-03-08T18:15:00.312077 -->
