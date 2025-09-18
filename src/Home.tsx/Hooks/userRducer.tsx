import { createAsyncThunk } from "@reduxjs/toolkit"
import axios from "axios"

export const fetchUsers = createAsyncThunk(
  'user/fetchUsers',
  async () => {
    const response = await axios.get('https://jsonplaceholder.typicode.com/users')
    return response.data  
  }
)
export const fetchProducts = createAsyncThunk(
  'user/fetchProducts',  
  async () => {
    const response = await axios.get('https://fakestoreapi.com/products')
    return response.data  
  }
)