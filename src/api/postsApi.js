const API_BASE_URL = 'https://jsonplaceholder.typicode.com/posts'

async function request(url, options = {}) {
  const response = await fetch(url, {
    headers: {
      'Content-Type': 'application/json; charset=UTF-8',
      ...options.headers,
    },
    ...options,
  })

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}.`)
  }

  if (response.status === 204) {
    return null
  }

  return response.json()
}

export function getPosts() {
  return request(API_BASE_URL)
}

export function createPostRequest(payload) {
  return request(API_BASE_URL, {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function updatePostRequest(postId, payload) {
  return request(`${API_BASE_URL}/${postId}`, {
    method: 'PUT',
    body: JSON.stringify(payload),
  })
}

export function deletePostRequest(postId) {
  return request(`${API_BASE_URL}/${postId}`, {
    method: 'DELETE',
  })
}
