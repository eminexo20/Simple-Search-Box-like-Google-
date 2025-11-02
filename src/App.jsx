import { useState } from 'react';
import axios from 'axios';
import './App.css';
import SearchHeader from './SearchHeader/SearchHeader';

function App() {
  const [images, setImages] = useState([]);

  const searchImage = async (term) => {
    try {
      const response = await axios.get('https://api.unsplash.com/search/photos', {
        headers: {
          Authorization: 'Client-ID f732Nza1jdSa0KZHo4xdGz-lSBqXH44XjJSfVuPHj_8'
        },
        params: {
          query: term,
          per_page: 29
        }
      });

      setImages(response.data.results);
    } catch (error) {
      console.error("Şəkil axtarışı zamanı xəta baş verdi:", error);
    }
  };

  const handleSubmit = (term) => {
    if (term.trim() === "") return;
    searchImage(term);
  };

  return (
    <div className="App">
      <SearchHeader search={handleSubmit} />
      <div className="image-list">
        {images.map((image) => (
          <img key={image.id} src={image.urls.small} alt={image.alt_description || "Unsplash şəkli"} />
        ))}
      </div>
    </div>
  );
}

export default App;
