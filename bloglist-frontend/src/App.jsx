import { useState, useEffect } from 'react'
import Blog from './components/Blog'
import blogService from './services/blogs'
import loginService from './services/login'
import './index.css'

const App = () => {
  const [blogs, setBlogs] = useState([])
  const [errorMessage, setErrorMessage] = useState(null)
  const [successMessage, setSuccessMessage] = useState(null)
  const [username, setUsername] = useState('') 
  const [password, setPassword] = useState('') 
  const [user, setUser] = useState(null)
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [url, setUrl] = useState('')

  useEffect(()  =>  {
    if(user){
    blogService.getAll().then(blogs =>
      setBlogs( blogs )
    )  
    }
  }, [user])

  useEffect(() => {
    const loggedUserJSON = window.localStorage.getItem('loggedBlogappUser')
    if (loggedUserJSON) {
      const user = JSON.parse(loggedUserJSON)
      setUser(user)
      blogService.setToken(user.token)
    }
  }, [])

  const SuccessNotification = ({ message }) => {
    if (message === null) {
        return null
    }
    return (
        <div className="success">
            {message}
        </div>
    )
}

const ErrorNotification = ({ errorMessage }) => {
    if (errorMessage === null) {
        return null
    }
    return (
        <div className="error">
            {errorMessage}
        </div>
    )
}

  const handleLogin = async event => {
    event.preventDefault()
    
    try {
      const user = await loginService.login({ username, password })

      window.localStorage.setItem(
        'loggedBlogappUser', JSON.stringify(user)
      )

      setUser(user)
      blogService.setToken(user.token)
      setUsername('')
      setPassword('')
    } catch {
      setErrorMessage('wrong username or password')
      setTimeout(() => {
        setErrorMessage(null)
      }, 5000)
    }
  }

  const handleCreateBlog = async event => {
    event.preventDefault()
    
    try {
      if(user){
      const returnedBlog = await blogService.create({ title, author, url })
      blogService.setToken(user.token)
      setTitle('')
      setAuthor('')
      setUrl('')
      setBlogs(blogs.concat(returnedBlog))
      setSuccessMessage(`a new blog ${title} by ${author}`)
      }
      
      
    } catch {
      setErrorMessage('wrong credentials')
      setTimeout(() => {
        setErrorMessage(null)
      }, 5000)
    }
  }

  const loginForm = () => (
    <>
    <h2>log in to application</h2>
    <form onSubmit={handleLogin}>
      <div>
        <label>
          username
          <input
            type="text"
            value={username}
            onChange={({ target }) => setUsername(target.value)}
          />
        </label>
      </div>
      <div>
        <label>
          password
          <input
            type="password"
            value={password}
            onChange={({ target }) => setPassword(target.value)}
          />
        </label>
      </div>
      <button type="submit">login</button>
    </form>
    </>
  )

  const addNewBlogForm = () => (
    <>
    <h2>create new</h2>
    <form onSubmit={handleCreateBlog}>
      <div>
        <label>
          title
          <input
            type="text"
            value={title}
            onChange={({ target }) => setTitle(target.value)}
          />
        </label>
      </div>
      <div>
        <label>
          author
          <input
            type="text"
            value={author}
            onChange={({ target }) => setAuthor(target.value)}
          />
        </label>
      </div>
      <div>
        <label>
          url
          <input
            type="text"
            value={url}
            onChange={({ target }) => setUrl(target.value)}
          />
        </label>
      </div>
      <button type="submit">create</button>
    </form>
    </>
    )

  const showBlogs = () => {

    const handleLogout = () => {
      window.localStorage.removeItem('loggedBlogappUser')
      setUser(null)
    }

    return(
    <>
    
    <h2>blogs</h2>
    <div>
    <p>{user.name} logged in</p>
    <button onClick={handleLogout}>logout</button>
    </div>
    {addNewBlogForm()}
      {blogs.map(blog =>
        <Blog key={blog.id} blog={blog} />
      )}
      </>
      )
  }
  

  return (
    <div>
      {errorMessage && <ErrorNotification errorMessage={errorMessage} />}
      {successMessage && <SuccessNotification message={successMessage} />}
      {!user && loginForm()}
      {user && (
      <div>
        
        {showBlogs()}
      </div>
    )}
      
    </div>
  )
}

export default App