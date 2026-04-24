const Note = require('../models/note.model');

exports.createNote = async (req, res, next) => {
  try {
    const { title, content, category, isPinned } = req.body;
    if (!title || !content) {
      return res.status(400).json({
        success: false,
        message: "Title and content are required",
        data: null
      });
    }

    const newNote = await Note.create({ title, content, category, isPinned });
    
    res.status(201).json({
      success: true,
      message: "Note created successfully",
      data: newNote
    });
  } catch (error) {
    next(error);
  }
};
exports.createBulkNotes = async (req, res, next) => {
  try {
    const { notes } = req.body;
    if (!notes || !Array.isArray(notes) || notes.length === 0) {
      return res.status(400).json({
        success: false,
        message: "notes array is required and cannot be empty",
        data: null
      });
    }

    await Note.insertMany(notes);

    res.status(201).json({
      success: true,
      message: `${notes.length} notes created successfully`,
      data: []
    });
  } catch (error) {
    next(error);
  }
};
exports.getAllNotes = async (req, res, next) => {
  try {
    const notes = await Note.find();
    
    res.status(200).json({
      success: true,
      message: "Notes fetched successfully",
      count: notes.length,
      data: notes
    });
  } catch (error) {
    next(error);
  }
};
exports.getNoteById = async (req, res, next) => { res.status(501).send(); };
exports.replaceNote = async (req, res, next) => { res.status(501).send(); };
exports.updateNote = async (req, res, next) => { res.status(501).send(); };
exports.deleteNote = async (req, res, next) => { res.status(501).send(); };
exports.deleteBulkNotes = async (req, res, next) => { res.status(501).send(); };
exports.getNotesByCategory = async (req, res, next) => { res.status(501).send(); };
exports.getNotesByStatus = async (req, res, next) => { res.status(501).send(); };
exports.getNoteSummary = async (req, res, next) => { res.status(501).send(); };
exports.filterNotes = async (req, res, next) => { res.status(501).send(); };
exports.getPinnedNotes = async (req, res, next) => { res.status(501).send(); };
exports.filterByCategory = async (req, res, next) => { res.status(501).send(); };
exports.filterByDateRange = async (req, res, next) => { res.status(501).send(); };
exports.paginateNotes = async (req, res, next) => { res.status(501).send(); };
exports.paginateByCategory = async (req, res, next) => { res.status(501).send(); };
exports.sortNotes = async (req, res, next) => { res.status(501).send(); };
exports.sortPinnedNotes = async (req, res, next) => { res.status(501).send(); };
