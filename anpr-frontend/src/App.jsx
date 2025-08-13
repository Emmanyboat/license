import { useState } from 'react';
import PlateUploader from './components/PlateUploader';
import PlateList from './components/PlateList';
import './App.css';

function App() {
    const [refresh, setRefresh] = useState(false);

    return (
        <div className="App">
            <h1>ANPR System</h1>
            <PlateUploader onUpload={() => setRefresh(!refresh)} />
            <PlateList refresh={refresh} />
        </div>
    );
}

export default App;