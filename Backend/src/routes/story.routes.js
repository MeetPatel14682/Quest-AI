import { createStory, getAllStories, addprompt, addresponse, addowner,getcomplete } from '../controllers/story.controller.js';
import express, { Router } from 'express';
const router=Router();
import {verifyJWT} from '../middleware/auth.middleware.js';

//All routes are protected
router.use(verifyJWT);
router.post('/create', createStory);
router.get('/all', getAllStories);
router.post('/addprompt/:story_name', addprompt);
router.post('/addresponse/:story_name', addresponse);
router.post('/addowner/:story_name', addowner);
router.post('/complete/:story_name', getcomplete);
// router.post('/uncomplete/:story_name', getuncomplete);




export default router;