import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import {
  createPostRequest,
  deletePostRequest,
  getPosts,
  updatePostRequest,
} from '../../src/api/postsApi.js'

const FETCH_LIMIT = 12

const initialState = {
  items: [],
  loading: false,
  submitting: false,
  deletingIds: [],
  error: '',
  lastAction: '',
  lastUpdated: '',
}

function getErrorMessage(error, fallbackMessage) {
  if (error instanceof Error && error.message) {
    return error.message
  }

  return fallbackMessage
}

export const fetchPostsAsync = createAsyncThunk(
  'posts/fetchPosts',
  async (_, { rejectWithValue }) => {
    try {
      const response = await getPosts()
      return response.slice(0, FETCH_LIMIT)
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, 'Unable to load posts.'))
    }
  },
)

export const createPostAsync = createAsyncThunk(
  'posts/createPost',
  async (payload, { getState, rejectWithValue }) => {
    try {
      const response = await createPostRequest(payload)
      const existingIds = getState().posts.items.map((item) => Number(item.id) || 0)
      const nextId = Math.max(1000, ...existingIds) + 1

      return {
        ...payload,
        ...response,
        id: nextId,
      }
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, 'Unable to create the post.'))
    }
  },
)

export const updatePostAsync = createAsyncThunk(
  'posts/updatePost',
  async ({ postId, payload }, { rejectWithValue }) => {
    try {
      const response = await updatePostRequest(postId, payload)

      return {
        ...payload,
        ...response,
        id: postId,
      }
    } catch (error) {
      return rejectWithValue(getErrorMessage(error, 'Unable to update the post.'))
    }
  },
)

export const deletePostAsync = createAsyncThunk(
  'posts/deletePost',
  async (postId, { rejectWithValue }) => {
    try {
      await deletePostRequest(postId)
      return postId
    } catch (error) {
      return rejectWithValue({
        message: getErrorMessage(error, 'Unable to delete the post.'),
        postId,
      })
    }
  },
)

const postsSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPostsAsync.pending, (state) => {
        state.loading = true
        state.error = ''
      })
      .addCase(fetchPostsAsync.fulfilled, (state, action) => {
        state.loading = false
        state.items = action.payload
        state.lastAction = 'Posts loaded successfully'
        state.lastUpdated = new Date().toISOString()
      })
      .addCase(fetchPostsAsync.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(createPostAsync.pending, (state) => {
        state.submitting = true
        state.error = ''
      })
      .addCase(createPostAsync.fulfilled, (state, action) => {
        state.submitting = false
        state.items.unshift(action.payload)
        state.lastAction = 'Post created successfully'
        state.lastUpdated = new Date().toISOString()
      })
      .addCase(createPostAsync.rejected, (state, action) => {
        state.submitting = false
        state.error = action.payload
      })
      .addCase(updatePostAsync.pending, (state) => {
        state.submitting = true
        state.error = ''
      })
      .addCase(updatePostAsync.fulfilled, (state, action) => {
        state.submitting = false
        state.items = state.items.map((item) =>
          item.id === action.payload.id ? { ...item, ...action.payload } : item,
        )
        state.lastAction = 'Post updated successfully'
        state.lastUpdated = new Date().toISOString()
      })
      .addCase(updatePostAsync.rejected, (state, action) => {
        state.submitting = false
        state.error = action.payload
      })
      .addCase(deletePostAsync.pending, (state, action) => {
        state.deletingIds.push(action.meta.arg)
        state.error = ''
      })
      .addCase(deletePostAsync.fulfilled, (state, action) => {
        state.deletingIds = state.deletingIds.filter((id) => id !== action.payload)
        state.items = state.items.filter((item) => item.id !== action.payload)
        state.lastAction = 'Post deleted successfully'
        state.lastUpdated = new Date().toISOString()
      })
      .addCase(deletePostAsync.rejected, (state, action) => {
        const failedPostId = action.payload?.postId ?? action.meta.arg
        state.deletingIds = state.deletingIds.filter((id) => id !== failedPostId)
        state.error = action.payload?.message ?? 'Unable to delete the post.'
      })
  },
})

export const selectPostsState = (state) => state.posts

export default postsSlice.reducer
