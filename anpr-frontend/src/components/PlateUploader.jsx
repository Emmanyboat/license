import { useState } from 'react';
import axios from 'axios';

function PlateUploader({ onUpload }) {
    const [file, setFile] = useState(null);
    const [result, setResult] = useState(null);
    const [error, setError] = useState(null);

    const handleUpload = async () => {
        if (!file) return;
        const formData = new FormData();
        formData.append('image', file);

        try {
            const response = await axios.post('http://localhost:3001/api/plates/upload', formData);
            setResult(response.data);
            setError(null);
            onUpload();
        } catch (err) {
            setError(err.message);
            setResult(null);
        }
    };

    return (
        <div>
            <input type="file" accept="image/*" onChange={(e) => setFile(e.target.files[0])} />
            <button onClick={handleUpload}>Upload</button>
            {result && (
                <div>
                    <p>Plate Number: {result.plateNumber}</p>
                    <img src={result.imageUrl} alt="Uploaded Plate" width="200" />
                </div>
            )}
            {error && <p style={{ color: 'red' }}>Error: {error}</p>}
        </div>
    );
}

export default PlateUploader;