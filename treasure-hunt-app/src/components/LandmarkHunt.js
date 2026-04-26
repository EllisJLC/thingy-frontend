import React, { useEffect, useState } from 'react';
import api from '../services/api';

const dummyLandmarks = [
  {
    _id: '1',
    name: 'Statue of Liberty',
    description: 'A colossal neoclassical sculpture on Liberty Island in New York Harbor.'
  },
  {
    _id: '2',
    name: 'Eiffel Tower',
    description: 'A wrought-iron lattice tower on the Champ de Mars in Paris, France.'
  },
  {
    _id: '3',
    name: 'Great Wall of China',
    description: 'A series of fortifications made of stone, brick, tamped earth, wood, and other materials.'
  }
];

const LandmarkHunt = () => {
  const [landmarks, setLandmarks] = useState([]);
  const [selectedLandmark, setSelectedLandmark] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Dummy data for frontend testing
    setLandmarks(dummyLandmarks);
    setLoading(false);
    // Uncomment below to use real API
    // api.get('/activities')
    //   .then(res => {
    //     setLandmarks(res.data);
    //     setLoading(false);
    //   })
    //   .catch(() => setLoading(false));
  }, []);

  const handleSelect = (landmark) => {
    setSelectedLandmark(landmark);
  };

  const handleMarkFound = (id) => {
    alert('Marked as found! (dummy)');
    // Uncomment below to use real API
    // api.post(`/activities/${id}/found`).then(() => {
    //   alert('Marked as found!');
    // });
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div style={{ display: 'flex', gap: 32 }}>
      <div>
        <h2>Landmarks</h2>
        <ul>
          {landmarks.map(l => (
            <li key={l._id}>
              <button onClick={() => handleSelect(l)}>{l.name}</button>
            </li>
          ))}
        </ul>
      </div>
      <div>
        {selectedLandmark ? (
          <div>
            <h3>{selectedLandmark.name}</h3>
            <p>{selectedLandmark.description}</p>
            <button onClick={() => handleMarkFound(selectedLandmark._id)}>Mark as Found</button>
          </div>
        ) : (
          <div>Select a landmark to see details</div>
        )}
      </div>
    </div>
  );
};

export default LandmarkHunt;
