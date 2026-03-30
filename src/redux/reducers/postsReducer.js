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

const initialState = {
  items: [],
  loading: false,
  submitting: false,
  deletingIds: [],
  error: '',
  lastAction: '',
  lastUpdated: '',
}

function postsReducer(state = initialState, action) {
  switch (action.type) {
    case FETCH_POSTS_REQUEST:
      return {
        ...state,
        loading: true,
        error: '',
      }

    case FETCH_POSTS_SUCCESS:
      return {
        ...state,
        loading: false,
        items: action.payload,
        lastAction: 'Posts loaded successfully',
        lastUpdated: new Date().toISOString(),
      }

    case FETCH_POSTS_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      }

    case CREATE_POST_REQUEST:
    case UPDATE_POST_REQUEST:
      return {
        ...state,
        submitting: true,
        error: '',
      }

    case CREATE_POST_SUCCESS:
      return {
        ...state,
        submitting: false,
        items: [action.payload, ...state.items],
        lastAction: 'Post created successfully',
        lastUpdated: new Date().toISOString(),
      }

    case UPDATE_POST_SUCCESS:
      return {
        ...state,
        submitting: false,
        items: state.items.map((item) =>
          item.id === action.payload.id ? { ...item, ...action.payload } : item,
        ),
        lastAction: 'Post updated successfully',
        lastUpdated: new Date().toISOString(),
      }

    case CREATE_POST_FAILURE:
    case UPDATE_POST_FAILURE:
      return {
        ...state,
        submitting: false,
        error: action.payload,
      }

    case DELETE_POST_REQUEST:
      return {
        ...state,
        deletingIds: [...state.deletingIds, action.meta.postId],
        error: '',
      }

    case DELETE_POST_SUCCESS:
      return {
        ...state,
        deletingIds: state.deletingIds.filter((id) => id !== action.payload),
        items: state.items.filter((item) => item.id !== action.payload),
        lastAction: 'Post deleted successfully',
        lastUpdated: new Date().toISOString(),
      }

    case DELETE_POST_FAILURE:
      return {
        ...state,
        deletingIds: state.deletingIds.filter((id) => id !== action.meta.postId),
        error: action.payload,
      }

    default:
      return state
  }
}

export default postsReducer
