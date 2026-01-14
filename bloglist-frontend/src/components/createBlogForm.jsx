import { useState  } from 'react'
import blogService from '../services/blogs'



const CreateBlogForm = ({ user, setBlogs, setSuccessMessage, setErrorMessage, blogs, noteFormRef }) => {
    const [title, setTitle] = useState('')
      const [author, setAuthor] = useState('')
      const [url, setUrl] = useState('')

      
  
const handleCreateBlog = async event => {
    
    event.preventDefault()
    
    try {
      if(user){
      noteFormRef.current.toggleVisibility()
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
        setSuccessMessage(null)
      }, 5000)
    }
  }
  

return(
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
}

export default CreateBlogForm