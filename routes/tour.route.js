const express = require('express');
const router = express.Router();
const{
    createTour,
    getAllTours,
    updateTour,
    deleteTour,
} = require('../controllers/tour.controller');

router.post('/tours',createTour);
router.get('/tours',getAllTours);
router.put('/tours/:id',updateTour);
router.delete('/tours/:id',deleteTour);

module.exports = router;









