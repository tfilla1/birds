


// axios.js
// import { ref, onMounted, onUnmounted } from 'vue'
import axios from 'axios'
// by convention, composable function names start with "use"
export function useAxios() {
  // state encapsulated and managed by the composable
  return axios.create({
    baseURL: import.meta.env.VITE_API_URL
  })
}