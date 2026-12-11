
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import axios from 'axios';
import '../App.css';

function BlogDetails() {
    const { id } = useParams();
    const [blog, setBlog] = useState(null);

    useEffect(() => {
        axios.get('http://localhost:3000/api/blogs')
            .then(response => {
                const selectedBlog = response.data.blogs.find(
                    item => String(item.id) === id
                );
                setBlog(selectedBlog);
            })
            .catch(error => console.log(error));
    }, [id]);

    if (!blog) {
        return <p>Loading blog...</p>;
    }

    return (
        <div className="blog-details">
            <Link to="/">← Back to Home</Link>

            <h1>{blog.title}</h1>

            {blog.image && (
                <img
                    src={`http://localhost:3000/uploads/${blog.image}`}
                    alt={blog.title}
                />
            )}

            <p className="blog-date">
                Published: {new Date(blog.publish_date).toLocaleDateString()}
            </p>

            <p className="blog-description">{blog.description}</p>

<div className="blog-full-content">
    {blog.content || 'Full article content is not available yet.'}
</div>                                                                                                                                                                                                                                                                                                                  
        </div>
    );
}

export default BlogDetails;
