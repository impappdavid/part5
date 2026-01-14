import {useState} from 'react'

const Blog = ({ blog }) => {
  const [visible, setVisible] = useState(false)

  

  const hideWhenVisible = { display: visible ? 'none' : '' }
  const showWhenVisible = { display: visible ? '' : 'none' }

  const toggleVisibility = () => {
    setVisible(!visible)
  }

  return(
    <div>
      <div style={hideWhenVisible} className='blog'>
        {blog.title} {blog.author}
        <button onClick={toggleVisibility}>show</button>
      </div>
      <div style={showWhenVisible} className='blog'>
        <p>
        {blog.title} 
        <button onClick={toggleVisibility}>hide</button>
        </p>
        {blog.url}
        <p>
        {blog.likes}
        <button>likes</button>
        </p>
        {blog.author}
        
      </div>
    </div>
   )
}

export default Blog