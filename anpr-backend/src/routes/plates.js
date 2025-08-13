const express = require('express');
const multer = require('multer');
const supabase = require('../services/supabase');
const { recognizePlate } = require('../services/ocr');
const router = express.Router();
const upload = multer({ dest: 'uploads/' });

router.post('/upload', upload.single('image'), async (req, res) => {
    try {
        const { path } = req.file;
        const { plateNumber } = req.body; // Accept plate number from request

        // Use provided plate number or recognize it
        const finalPlateNumber = plateNumber || (await recognizePlate(path));

        // Upload image to Supabase Storage
        const fileName = `${Date.now()}_${req.file.originalname}`;
        const { data, error } = await supabase.storage
            .from('plate-images')
            .upload(fileName, req.file);

        if (error) throw new Error('Storage upload failed');

        const imageUrl = `${process.env.SUPABASE_URL}/storage/v1/object/public/plate-images/${fileName}`;

        // Save to Supabase
        const { data: plateData, error: dbError } = await supabase
            .from('plates')
            .insert([{ plate_number: finalPlateNumber, image_url: imageUrl }]);

        if (dbError) throw new Error('Database error');

        res.json({ plateNumber: finalPlateNumber, imageUrl });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

router.get('/', async (req, res) => {
    try {
        const { data, error } = await supabase.from('plates').select('*');
        if (error) throw new Error('Database error');
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;