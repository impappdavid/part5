import { useState } from 'react'

const Blog = ({ blog, handleLike, handleRemove }) => {
  const [visible, setVisible] = useState(false)

  const blogStyle = {
    paddingTop: 10,
    paddingLeft: 2,
    border: 'solid',
    borderWidth: 1,
    marginBottom: 5
  }

  const toggleVisibility = () => {
    setVisible(!visible)
  }

  return (
    <div style={blogStyle} className="blog">
      {!visible ? (
        <div>
          {blog.title} {blog.author}
          <button onClick={toggleVisibility}>view</button>
        </div>
      ) : (
        <div>
          <p>
            {blog.title} <button onClick={toggleVisibility}>hide</button>
          </p>
          <p>{blog.url}</p>
          <p>
            likes {blog.likes} 
            <button onClick={() => handleLike(blog)}>like</button>
          </p>
          <p>{blog.author}</p>
          
            <button 
              style={{ backgroundColor: 'lightblue' }} 
              onClick={() => handleRemove(blog)}
            >
              remove
            </button>
          
        </div>
      )}
    </div>
  )
}

export default Blog