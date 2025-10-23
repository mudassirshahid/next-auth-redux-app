import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'

export interface User {
  id: number
  name: string
  email: string
}

interface AuthState {
  isAuthenticated: boolean
  user: User | null
  token: string | null
  loading: boolean
  error: string | null
}

const initialState: AuthState = {
  isAuthenticated: false,
  user: null,
  token: null,
  loading: false,
  error: null,
}

// Async thunk to fetch user data (e.g. from /api/user)
export const fetchUser = createAsyncThunk<
  { user: User; token: string },
  void,
  { rejectValue: string }
>('auth/fetchUser', async (_, thunkAPI) => {
  try {
    const res = await fetch('/api/user')

    if (!res.ok) {
      return thunkAPI.rejectWithValue('Failed to fetch user')
    }

    const data = await res.json()

    return {
      user: data.user,
      token: data.token,
    }
  } catch (error) {
    return thunkAPI.rejectWithValue('An error occurred while fetching user')
  }
})

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login: (state, action: PayloadAction<{ user: User; token: string }>) => {
      state.isAuthenticated = true
      state.user = action.payload.user
      state.token = action.payload.token
      state.error = null
    },
    logout: (state) => {
      state.isAuthenticated = false
      state.user = null
      state.token = null
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUser.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchUser.fulfilled, (state, action) => {
        state.loading = false
        state.isAuthenticated = true
        state.user = action.payload.user
        state.token = action.payload.token
      })
      .addCase(fetchUser.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload ?? 'Failed to fetch user'
      })
  },
})

export const { login, logout } = authSlice.actions
export default authSlice.reducer
