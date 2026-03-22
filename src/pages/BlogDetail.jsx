// src/components/BlogDetail.js
import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { fetchBlogById } from "../services/api";
import RelatedPosts from "../components/RelatedPosts";
import facebook from "../assets/facebook-svgrepo-com.svg";
import instagram from "../assets/instagram-svgrepo-com.svg";


const BlogDetail = () => {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadBlog = async () => {
      try {
        const data = await fetchBlogById(id);
        setBlog(data);
      } catch (error) {
        console.error("Error fetching blog:", error);
      } finally {
        setLoading(false);
      }
    };

    loadBlog();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Blog not found.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/*import linkedin from "../assets/linkedin-rounded-svgrepo-com.svg";
import x from "../assets/x-icon.svg";*/}
      {/* Top bar with go back arrow */}
      <div className="container relative m-0">
        <Link to="/blog">
          <button className="flex items-center text-[#242775] hover:text-blue-800">
            <svg
              className="w-24 h-24 px-2 mr-0"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              viewBox="0 0 20 76"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M15 18l-6-6 6-6" />
            </svg>
            <span className="ml-0">Go Back</span>
          </button>
        </Link>
      </div>

      <div className="container mx-auto px-4 pb-12">
        {/* Title and Meta */}
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#212B36] mb-2">
          {blog.title}
        </h1>
        <div className="text-gray-500 text-sm mb-6">
          {new Date(blog.publishedAt).toLocaleDateString()}
          {blog.author && ` | ${blog.author}`}
        </div>

        {/* Main Layout */}
        <div className="flex flex-col md:flex-row gap-8">
          {/* Main Content */}
          <div className="md:w-2/3">
            <img
              src={blog.image}
              alt={blog.title}
              className="w-full h-auto rounded-xl mb-6 object-cover"
            />
            <div
              className="prose max-w-none leading-7 text-gray-800"
              dangerouslySetInnerHTML={{ __html: blog.content }}
            />
          </div>

          {/* Sidebar */}
          <div className="md:w-1/3 space-y-6">
            <div className="bg-gray-50 rounded-xl p-6 shadow-sm">
              <h2 className="text-lg font-semibold mb-4">Follow us</h2>
              <div className="flex gap-8 px-6">
                <a
                  href="https://www.facebook.com/profile.php?id=61571729680133"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                >
                  <img src={facebook} alt="Facebook" className="h-12" />
                </a>
                <a
                  href="https://instagram.com/novadiagnosticsilorin?igsh=Mthkcmh1NHBiMXdtZQ=="
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                >
                  <img src={instagram} alt="Instagram" className="h-12" />
                </a>
                {/*<a
                  href="https://linkedin.com/your-profile"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                >
                  <img src={linkedin} alt="LinkedIn" className="h-12 py-2 px-2" />
                </a>
                <a
                  href="https://x.com/404"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Twitter"
                >
                  <img src={x} alt="Twitter" className="h-12 py-1 px-2" />
                </a>*/}
              </div>
            </div>
          </div>
        </div>

        {/* Related Posts Section */}
        <RelatedPosts category={blog.category} currentBlogId={blog.id} />
      </div>
    </div>
  );
};

export default BlogDetail;
