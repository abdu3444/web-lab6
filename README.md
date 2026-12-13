# Lab 6 – Post Dashboard (useEffect + useReducer)

**Student:** Abdurrahman Gözen – 230408029
**Course:** CMP309 Web Programming

## How to run
```
npm install
npm run dev
```
Open the address printed by Vite (usually http://localhost:5173). The posts are loaded from
https://jsonplaceholder.typicode.com/posts, so an internet connection is needed.

## File organization
```
web-lab6/
├─ src/
│  ├─ api/
│  │  └─ postsApi.js        fetchPosts(signal): fetch + response.ok check + JSON (no React here)
│  ├─ components/
│  │  ├─ Post.jsx           Shows one post (title, body); no state, no effects
│  │  ├─ PostList.jsx       Receives posts as props and renders them with .map() (key = post.id)
│  │  └─ FilterForm.jsx     Controlled input for the title filter
│  ├─ reducer/
│  │  └─ postsReducer.js    initialState and the pure reducer (FETCH_START / FETCH_SUCCESS / FETCH_ERROR)
│  ├─ App.jsx               useReducer for async state, useEffect to fetch on mount, filter state
│  ├─ main.jsx
│  └─ index.css
├─ index.html
└─ package.json
```

## How it works
- **Async state with a reducer:** `App` uses `useReducer(postsReducer, initialState)`. Before the
  request it dispatches `FETCH_START`, then `FETCH_SUCCESS` with the posts or `FETCH_ERROR` with
  the message. The reducer is pure and always returns a new object.
- **Side effect:** the request runs in `useEffect` with an empty dependency array, so it runs once
  on mount, never during render.
- **Cleanup:** an `AbortController` is created in the effect and `controller.abort()` is returned
  as the cleanup function. If the component unmounts, the request is cancelled and the
  `AbortError` is ignored, so no state update happens after unmount. (In development, React
  StrictMode runs the effect twice; the first request is aborted by the cleanup.)
- **Three UI states:** "Loading posts...", a readable error message, and "No posts found." when
  the list is empty.
- **Derived state:** only the source `posts` and the `filter` text are stored. The filtered list
  is calculated during render, it is never stored in state and no effect is used for it.

## Challenges
- Understanding why the effect ran twice in development (StrictMode) and why the cleanup is
  important for that.
- `fetch` does not reject for HTTP errors like 404 or 500, so I had to check `response.ok`
  myself and throw an error.
- Deciding what belongs in state: at first I wanted to store the filtered posts, but it is
  simpler and safer to calculate them from `posts` and `filter`.
