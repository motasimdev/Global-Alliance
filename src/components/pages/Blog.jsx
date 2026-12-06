import React from 'react'
import BlogBanner from '../layouts/blog/BlogBanner'
import BlogCards from '../layouts/blog/BlogCards'
import SEO from '../layouts/SEO'

const Blog = () => {
  return (
    <>
     <SEO
      title="Education Blogs & Study Abroad Guides | Global Alliance"
      description="Read the latest articles and guides from Global Alliance on studying abroad, international universities, admission requirements, scholarships, student visas and global education opportunities."
    />
    <BlogBanner/>
    <BlogCards/>
    </>
  )
}

export default Blog