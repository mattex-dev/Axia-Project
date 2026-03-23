const Comment = require('../models/Comment');

// Add Comment
exports.addComment = async (req, res) => {
    try {
        const { text } = req.body;

        const comment = await Comment.create({
            post: req.params.postId,
            user: req.user._id,
            text
        });

        res.status(201).json(comment);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Get Comments for a Post
exports.getComments = async (req, res) => {
    try {
        const comments = await Comment.find({ post: req.params.postId })
            .populate('user', 'name');

        res.json(comments);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Delete Comment
exports.deleteComment = async (req, res) => {
    try {
        const comment = await Comment.findById(req.params.id);

        if (!comment) return res.status(404).json({ msg: 'Comment not found' });

        if (comment.user.toString() !== req.user._id.toString() && !req.user.isAdmin) {
            return res.status(403).json({ msg: 'Not authorized' });
        }

        await comment.deleteOne();

        res.json({ msg: 'Comment deleted' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};