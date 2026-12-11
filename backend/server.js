const express = require('express');
const cors = require('cors');
const db = require('./db');
const multer = require('multer');
const path = require('path');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static('uploads'));

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        const uniqueName = Date.now() + path.extname(file.originalname);
        cb(null, uniqueName);
    }
});

const upload = multer({
    storage: storage,
    limits: {
        fileSize: 5 * 1024 * 1024
    },
    fileFilter: (req, file, cb) => {
        const allowedTypes = /jpeg|jpg|png|webp/;
        const ext = path.extname(file.originalname).toLowerCase();
        const mime = file.mimetype;

        if (allowedTypes.test(ext) && ['image/jpeg', 'image/png', 'image/webp'].includes(mime)) {
            cb(null, true);
        } else {
            cb(new Error('Only JPG, PNG and WEBP images are allowed'));
        }
    }
});

// Homepage
app.get('/', (req, res) => {
    res.send('Blog Management Backend is running!');
});


// GET all blogs
app.get('/api/blogs', (req, res) => {
    const sql = 'SELECT * FROM blogs ORDER BY created_at DESC';

    db.query(sql, (err, results) => {
        if (err) {
            console.error(err);
            return res.status(500).json({
                message: 'Failed to fetch blogs'
            });
        }

        res.status(200).json({
            success: true,
            count: results.length,
            blogs: results
        });
    });
});


// POST - Create a new blog

app.post('/api/blogs', upload.single('image'), (req, res) => {
    const { title, description, content, publish_date } = req.body;
    const image = req.file ? req.file.filename : null;

    if (!title || !description || !publish_date) {
        return res.status(400).json({
            success: false,
            message: 'Title, description and publish date are required'
        });
    }

    const sql = `
        INSERT INTO blogs (title, description, content, image, publish_date)
        VALUES (?, ?, ?, ?, ?)
    `;

    db.query(sql, [title, description, content || '', image, publish_date], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).json({
                success: false,
                message: 'Failed to create blog'
            });
        }

        res.status(201).json({
            success: true,
            message: 'Blog created successfully',
            blogId: result.insertId
        });
    });
});


// PUT - Update an existing blog

app.put('/api/blogs/:id', upload.single('image'), (req, res) => {
    const { title, description, content, publish_date } = req.body;
    const image = req.file ? req.file.filename : req.body.image || null;
    const { id } = req.params;

    const sql = `
        UPDATE blogs
        SET title = ?, description = ?, content = ?, image = ?, publish_date = ?
        WHERE id = ?
    `;

    db.query(
        sql,
        [title, description, content || '', image, publish_date, id],
        (err, result) => {
            if (err) {
                console.error(err);
                return res.status(500).json({
                    success: false,
                    message: 'Failed to update blog'
                });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    success: false,
                    message: 'Blog not found'
                });
            }

            res.status(200).json({
                success: true,
                message: 'Blog updated successfully'
            });
        }
    );
});

// DELETE - Remove a blog
app.delete('/api/blogs/:id', (req, res) => {
    const { id } = req.params;

    const sql = 'DELETE FROM blogs WHERE id = ?';

    db.query(sql, [id], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).json({
                success: false,
                message: 'Failed to delete blog'
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: 'Blog not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Blog deleted successfully'
        });
    });
});

// Error handling for image uploads
app.use((err, req, res, next) => {
    if (err instanceof multer.MulterError) {
        return res.status(400).json({
            success: false,
            message: 'Image upload error: ' + err.message
        });
    }

    if (err) {
        return res.status(400).json({
            success: false,
            message: err.message
        });
    }

    next();
});

// Start server
app.listen(3000, () => {
    console.log('server running on port 3000');
});
