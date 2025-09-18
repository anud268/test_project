import { createSlice  } from '@reduxjs/toolkit'
import type {  UserState } from '../Types/type'
import type { RootState } from '../../store'
import { fetchProducts, fetchUsers } from './userRducer'

// Define the user type


// Slice state type = array of users
const initialState: UserState = {
  users: [],
  product:[],
  loading: false,
  error: null,
}



export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {},
   extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false
        state.users = action.payload
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message || 'Something went wrong'
      })
      
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false
        state.product = action.payload
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message || 'Something went wrong'
      })
  }
})


// Selector example
export const selectUsers = (state: RootState) => state.user

export default userSlice.reducer
