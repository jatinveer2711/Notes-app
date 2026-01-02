import express from 'express';
import {createNote,getNotes,updateNote,deleteNote} from '../controller/notes.controller.js';
import { verifyToken } from '../middleware/middleware.js';

const router = express.Router();
router.post('/create',verifyToken,createNote)
router.get('/get',verifyToken,getNotes)
router.put('/update/:id',verifyToken,updateNote)
router.delete('/delete/:id',verifyToken,deleteNote)

export default router