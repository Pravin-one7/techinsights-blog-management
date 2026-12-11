
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './App.css';

function App() {
    const [blogs, setBlogs] = useState([]);
    const [message, setMessage] = useState('');

    const fetchBlogs = () => {
        axios.get('http://localhost:3000/api/blogs')
            .then(res => setBlogs(res.data.blogs))
            .catch(() => setMessage('Unable to load blogs'));
    };

    useEffect(() => {
        fetchBlogs();
    }, []);

    const blogsWithImages = blogs.filter(blog => blog.image).length;

    const handleSubmit = async (e) => {
        e.preventDefault();

        const formData = new FormData(e.target);

        try {
            await axios.post('http://localhost:3000/api/blogs', formData);
            setMessage('Blog published successfully!');
            e.target.reset();
            fetchBlogs();
        } catch (error) {
            setMessage(error.response?.data?.message || 'Failed to publish blog');
        }
    };

    const deleteBlog = async (id) => {
        if (!window.confirm('Are you sure you want to delete this blog?')) return;

        try {
            await axios.delete(`http://localhost:3000/api/blogs/${id}`);
            setMessage('Blog deleted successfully!');
            fetchBlogs();
        } catch {
            setMessage('Failed to delete blog');
        }
    };


const editBlog = async (blog) => {
    const title = window.prompt('Enter new title:', blog.title);
    if (title === null) return;

    const description = window.prompt(
        'Enter new description:',
        blog.description
    );
    if (description === null) return;

    const content = window.prompt(
        'Enter full article content:',
        blog.content || ''
    );
    if (content === null) return;

    try {
        await axios.put(`http://localhost:3000/api/blogs/${blog.id}`, {
            title,
            description,
            content,
            publish_date: blog.publish_date.slice(0, 10),
            image: blog.image
        });

        setMessage('Blog updated successfully!');
        fetchBlogs();
    } catch (error) {
        setMessage(error.response?.data?.message || 'Failed to update blog');
    }
};


    return (
        <div className="dashboard">
            <Link to="/" className="back-home-btn">
                ← Back to Home
            </Link>
            <h1>TechInsights Admin Dashboard</h1>
            <p>Manage your content, publish articles and keep your readers informed.</p>

            <section className="dashboard-stats">
                <div className="stat-card">
                    <h3>Total Published Blogs</h3>
                    <p>{blogs.length}</p>
                </div>

                <div className="stat-card">
                    <h3>Blogs With Images</h3>
                    <p>{blogsWithImages}</p>
                </div>
            </section>

            <section className="form-card">
                <h2>Create New Blog</h2>

                <form onSubmit={handleSubmit}>
                    <input name="title" placeholder="Blog title" required />

                    <textarea
                        name="description"
                        placeholder="Blog description"
                        required
                    />
                    <label>Full Article Content</label>
<textarea
    name="content"
    placeholder="Write your complete blog article here..."
    rows="12"
    required
/>

                    <label>Publish Date</label>
                    <input type="date" name="publish_date" required />

                    <label>Upload Image</label>
                    <input
                        type="file"
                        name="image"
                        accept="image/png,image/jpeg,image/webp"
                    />

                    <button type="submit">Publish Blog</button>
                </form>

                {message && <p>{message}</p>}
            </section>

            <h2>Published Blogs ({blogs.length})</h2>

            <div className="blog-list">
                {blogs.map(blog => (
                    <article className="blog-card" key={blog.id}>
                        <h2>{blog.title}</h2>
                        <p>{blog.description}</p>

                        <p>
                            Publish Date:{' '}
                            {new Date(blog.publish_date).toLocaleDateString()}
                        </p>

                        {blog.image && (
                            <img
                                src={`http://localhost:3000/uploads/${blog.image}`}
                                alt={blog.title}
                            />
                        )}

                       
<div className="blog-actions">
    <button
        className="edit-btn"
        onClick={() => editBlog(blog)}
    >
        <span>✏️</span> Edit
    </button>

    <button
        className="delete-btn"
        onClick={() => deleteBlog(blog.id)}
    >
        <span>🗑️</span> Delete
    </button>
</div>

                    </article>
                ))}
            </div>
        </div>
    );
}

export default App;
