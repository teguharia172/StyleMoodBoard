import { Router } from 'express';
import MoodboardController from '../controllers/moodboardController';

const router = Router();
const moodboardController = new MoodboardController();

export function setRoutes(app) {
    app.use('/api/moodboard', router);
    router.post('/generate', moodboardController.generateMoodboard.bind(moodboardController));
    router.get('/recommendations', moodboardController.getRecommendations.bind(moodboardController));
}