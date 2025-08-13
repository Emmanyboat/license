const sharp = require('sharp');

async function recognizePlate(imagePath) {
    try {
        // Preprocess image
        const processedImage = await sharp(imagePath)
            .grayscale()
            .normalize()
            .toBuffer();

        const { data: { text } } = await Tesseract.recognize(processedImage, 'eng', {
            logger: (m) => console.log(m),
        });
        const plateNumber = text.replace(/[^a-zA-Z0-9]/g, '').trim();
        return plateNumber;
    } catch (error) {
        console.error('OCR Error:', error);
        throw new Error('Failed to process image');
    }
}