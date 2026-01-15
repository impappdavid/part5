import { render, screen } from '@testing-library/react'
import Blog from './Blog'
import { test, expect } from 'vitest';

test('renders content', () => {
  const blog = {
    title: 'Component testing is done with react-testing-library',
    author: 'Full Stack Open Student',
    url: 'https://fullstackopen.com/',
    likes: 20
  }

  render(<Blog blog={blog} />)

  const element = screen.queryByRole('blog')
  expect(element).toBeDefined()
})