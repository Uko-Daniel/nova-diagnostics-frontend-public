// src/components/BlogPage.js
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { fetchBlogs } from '../services/api';

// Helper function to strip HTML tags from a string
const stripHtml = (html) => {
  const tmp = document.createElement("DIV");
  tmp.innerHTML = html;
  return tmp.textContent || tmp.innerText || "";
};

const BlogPage = () => {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    const loadBlogs = async () => {
      try {
        const blogData = await fetchBlogs();
        setBlogs(blogData);
      } catch (error) {
        console.error('Error fetching blogs:', error);
      }
    };

    loadBlogs();
  }, []);

  return (
    <section className="py-12 bg-white min-h-screen">
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-[#212B36]">Blog</h1>
          <p className="mt-4 text-lg text-gray-700 max-w-2xl mx-auto">
            Discover the latest health tips, updates, and insights from our experts.
          </p>
        </div>

        {/* Blog List */}
        {blogs.length === 0 ? (
          <p className="text-center text-gray-600">No blogs available.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {blogs.map((blog) => (
              <div
                key={blog.id}
                className="rounded-xl bg-[#F3F3Fe] overflow-hidden"
              >
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2 text-[#212B36]">
                    {blog.title}
                  </h3>
                  <p className="text-gray-700 mb-4">
                    {stripHtml(blog.content).substring(0, 100)}...
                  </p>
                  <Link to={`/blogdetails/${blog.id}`}>
                    <button className="text-blue-600 hover:text-blue-800 font-semibold">
                      Read More
                    </button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default BlogPage;
