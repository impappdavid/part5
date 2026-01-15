import { render, screen } from '@testing-library/react'
import Blog from './Blog'
import { test, expect, vi } from 'vitest';
import userEvent from '@testing-library/user-event'

test('renders content', () => {
  const blog = {
    title: 'Component testing is done with react-testing-library',
    author: 'Full Stack Open Student',
    url: 'https://fullstackopen.com/',
    likes: 20
  }

  render(<Blog blog={blog} />)

  const element = screen.queryByRole('blog')
  const authorElement = screen.getByText('Full Stack Open Student', { exact: false })
  expect(element).toBeDefined()
  expect(authorElement).toBeDefined()

  const urlElement = screen.queryByText('https://fullstackopen.com/')
  const likesElement = screen.queryByText('likes 20')

  expect(urlElement).toBeNull()
  expect(likesElement).toBeNull()
})

test('renders all content and its visible', async () => {
  const blog = {
    title: 'Testing user interactions',
    author: 'Full Stack Developer',
    url: 'https://test.com',
    likes: 10,
    user: { name: 'Admin' }
  }
  
  const { container } = render(<Blog blog={blog} />)

  const user = userEvent.setup()

  const button = screen.getByText('view')
  await user.click(button)

  const detailsDiv = container.querySelector('.blog-details')
  expect(detailsDiv).not.toBeNull()

  expect(screen.getByText('https://test.com')).toBeDefined()
  expect(screen.getByText('likes 10', { exact: false })).toBeDefined()
})

test('clicking the like button twice calls event handler twice', async () => {
  const blog = {
    title: 'Testing user interactions',
    author: 'Full Stack Developer',
    url: 'https://test.com',
    likes: 10,
    user: { name: 'Admin' }
  }
  
  const mockHandler = vi.fn()
  const user = userEvent.setup()

  render(<Blog blog={blog} handleLike={mockHandler} />)

  const viewButton = screen.getByText('view')
  await user.click(viewButton)

  const likeButton = screen.getByText('like') 
  await user.click(likeButton)
  await user.click(likeButton)

  expect(mockHandler.mock.calls).toHaveLength(2)
})