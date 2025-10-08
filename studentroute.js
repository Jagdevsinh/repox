const express= require('express');
const router= express.Router();
const studentController= require('./studentcontroller');

router.get('/index',studentController.index);
router.get('/show/:id',studentController.show);
router.post('/create',studentController.store);
router.put('/update/:id',studentController.update);
router.delete('/delete/:id',studentController.destroy);

module.exports= router;