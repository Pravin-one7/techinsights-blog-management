
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import axios from 'axios';
import '../App.css';

function Home() {
    const [blogs, setBlogs] = useState([]);

    useEffect(() => {
        axios.get('http://localhost:3000/api/blogs')
            .then(response => setBlogs(response.data.blogs))
            .catch(error => console.log('Unable to load blogs:', error));
    }, []);

    return (
        <div className="home-page">
            <nav className="navbar">
                <h2>TechInsights</h2>

                <div>
                    <Link to="/">Home</Link>
                    <Link to="/admin">Admin Dashboard</Link>
                </div>
            </nav>

            <section className="hero">
                <p className="hero-label">EXPLORE THE WORLD OF TECHNOLOGY</p>
                <h1>Ideas, Innovation & Technology</h1>

                <p>
                    Discover articles about programming, web development,
                    artificial intelligence and modern technology.
                </p>

                <a href="#latest-blogs" className="hero-button">
                    Explore Articles
                </a>
            </section>

            <section className="latest-blogs" id="latest-blogs">
                <h2>Welcome to TechInsights</h2>
                <p>Stay informed. Learn new skills. Explore technology.</p>

                <div className="public-blog-list">
                    {blogs.length === 0 ? (
                        <p>No blog posts published yet.</p>
                    ) : (
                        blogs.map(blog => (
                            <article className="public-blog-card" key={blog.id}>
                                {blog.image && (
                                    <img
                                        src={`http://localhost:3000/uploads/${blog.image}`}
                                        alt={blog.title}
                                    />
                                )}

                                <h3>{blog.title}</h3>
                                <p>{blog.description}</p>

                                <Link to={`/blog/${blog.id}`} className="read-more">
                                 Read More →
                                </Link>

                                <small>
                                    Published: {new Date(blog.publish_date).toLocaleDateString()}
                                </small>
                            </article>
                        ))
                    )}
                </div>
            </section>

            <footer>
                © 2026 TechInsights. All rights reserved.
            </footer>
        </div>
    );
}

export default Home;
