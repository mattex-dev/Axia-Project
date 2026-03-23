const Post = require('../models/Post');

// Create Post
exports.createPost = async (req, res) => {
    try {
        const { title, content } = req.body;

        const post = await Post.create({
            title,
            content,
            author: req.user._id
        });

        res.status(201).json(post);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Get All Posts
exports.getPosts = async (req, res) => {
    try {
        const posts = await Post.find().populate('author', 'name');
        res.json(posts);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Get Single Post
exports.getPostById = async (req, res) => {
    try {
        const post = await Post.findById(req.params.id).populate('author', 'name');

        if (!post) return res.status(404).json({ msg: 'Post not found' });

        res.json(post);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Update Post
exports.updatePost = async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);

        if (!post) return res.status(404).json({ msg: 'Post not found' });

        // Only owner or admin
        if (post.author.toString() !== req.user._id.toString() && !req.user.isAdmin) {
            return res.status(403).json({ msg: 'Not authorized' });
        }

        const updated = await Post.findByIdAndUpdate(req.params.id, req.body, { new: true });

        res.json(updated);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Delete Post
exports.deletePost = async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);

        if (!post) return res.status(404).json({ msg: 'Post not found' });

        if (post.author.toString() !== req.user._id.toString() && !req.user.isAdmin) {
            return res.status(403).json({ msg: 'Not authorized' });
        }

        await post.deleteOne();

        res.json({ msg: 'Post deleted' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};