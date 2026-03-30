import {
  createPostRequest,
  deletePostRequest,
  getPosts,
  updatePostRequest,
} from '../../api/postsApi.js'
import {
  CREATE_POST_FAILURE,
  CREATE_POST_REQUEST,
  CREATE_POST_SUCCESS,
  DELETE_POST_FAILURE,
  DELETE_POST_REQUEST,
  DELETE_POST_SUCCESS,
  FETCH_POSTS_FAILURE,
  FETCH_POSTS_REQUEST,
  FETCH_POSTS_SUCCESS,
  UPDATE_POST_FAILURE,
  UPDATE_POST_REQUEST,
  UPDATE_POST_SUCCESS,
} from '../actionTypes.js'

const FETCH_LIMIT = 12

function getErrorMessage(error, fallbackMessage) {
  if (error instanceof Error && error.message) {
    return error.message
  }

  return fallbackMessage
}

export function fetchPosts() {
  return async (dispatch) => {
    dispatch({ type: FETCH_POSTS_REQUEST })

    try {
      const response = await getPosts()
      const items = response.slice(0, FETCH_LIMIT)

      dispatch({
        type: FETCH_POSTS_SUCCESS,
        payload: items,
      })
    } catch (error) {
      dispatch({
        type: FETCH_POSTS_FAILURE,
        payload: getErrorMessage(error, 'Unable to load posts.'),
      })
    }
  }
}

export function createPost(payload) {
  return async (dispatch, getState) => {
    dispatch({ type: CREATE_POST_REQUEST })

    try {
      const response = await createPostRequest(payload)
      const existingIds = getState().posts.items.map((item) => Number(item.id) || 0)
      const nextId = Math.max(1000, ...existingIds) + 1

      dispatch({
        type: CREATE_POST_SUCCESS,
        payload: {
          ...payload,
          ...response,
          id: nextId,
        },
      })
    } catch (error) {
      dispatch({
        type: CREATE_POST_FAILURE,
        payload: getErrorMessage(error, 'Unable to create the post.'),
      })
      throw error
    }
  }
}

export function updatePost(postId, payload) {
  return async (dispatch) => {
    dispatch({
      type: UPDATE_POST_REQUEST,
      meta: { postId },
    })

    try {
      const response = await updatePostRequest(postId, payload)

      dispatch({
        type: UPDATE_POST_SUCCESS,
        payload: {
          ...payload,
          ...response,
          id: postId,
        },
      })
    } catch (error) {
      dispatch({
        type: UPDATE_POST_FAILURE,
        payload: getErrorMessage(error, 'Unable to update the post.'),
      })
      throw error
    }
  }
}

export function deletePost(postId) {
  return async (dispatch) => {
    dispatch({
      type: DELETE_POST_REQUEST,
      meta: { postId },
    })

    try {
      await deletePostRequest(postId)

      dispatch({
        type: DELETE_POST_SUCCESS,
        payload: postId,
      })
    } catch (error) {
      dispatch({
        type: DELETE_POST_FAILURE,
        payload: getErrorMessage(error, 'Unable to delete the post.'),
        meta: { postId },
      })
    }
  }
}
