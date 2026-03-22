// src/components/RelatedPosts.js
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { fetchBlogs } from "../services/api";

// Helper function to strip HTML tags
const stripHtml = (html) => {
  const tmp = document.createElement("DIV");
  tmp.innerHTML = html;
  return tmp.textContent || tmp.innerText || "";
};

const RelatedPosts = ({ category, currentBlogId }) => {
  const [relatedPosts, setRelatedPosts] = useState([]);

  useEffect(() => {
    if (!category) return;
    const loadRelatedPosts = async () => {
      try {
        const blogs = await fetchBlogs();
        // Filter blogs by category and exclude the current blog
        const filtered = blogs.filter(
          (blog) => blog.category === category && blog.id !== currentBlogId
        );
        setRelatedPosts(filtered);
      } catch (error) {
        console.error("Error fetching related posts:", error);
      }
    };

    loadRelatedPosts();
  }, [category, currentBlogId]);

  if (relatedPosts.length === 0) return null;

  return (
    <div className="mt-12">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">
        More posts about {category}
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {relatedPosts.map((post) => (
          <Link key={post.id} to={`/blogdetails/${post.id}`}>
            <div className="rounded-xl bg-[#F3F3Fe] overflow-hidden hover:shadow-lg transition-shadow duration-300">
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-40 object-cover"
              />
              <div className="p-6">
                <h3 className="text-lg font-semibold text-[#212B36]">
                  {post.title}
                </h3>
                <p className="text-sm text-gray-600">
                  {stripHtml(post.content).substring(0, 80)}...
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default RelatedPosts;
