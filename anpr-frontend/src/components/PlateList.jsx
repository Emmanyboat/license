import { useState, useEffect } from 'react';
import axios from 'axios';

function PlateList({ refresh }) {
    const [plates, setPlates] = useState([]);

    useEffect(() => {
        const fetchPlates = async () => {
            try {
                const response = await axios.get('http://localhost:3001/api/plates');
                setPlates(response.data);
            } catch (err) {
                console.error('Error fetching plates:', err);
            }
        };
        fetchPlates();
    }, [refresh]);

    return (
        <div>
            <h2>Recognized Plates</h2>
            <ul>
                {plates.map((plate) => (
                    <li key={plate.id}>
                        {plate.plate_number} - {new Date(plate.timestamp).toLocaleString()}
                        <br />
                        <img src={plate.image_url} alt="Plate" width="100" />
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default PlateList;