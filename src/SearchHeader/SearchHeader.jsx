import { useState } from "react";
import "./SearchHeader.css";

function SearchHeader({ search }) {
  const [term, setTerm] = useState("");

  const handleFormSubmit = (e) => {
    e.preventDefault(); // səhifənin yenilənməsinin qarşısını alır
    search(term);       // inputdakı dəyəri göndərir
  };

  return (
    <div className="main">
      <form onSubmit={handleFormSubmit} className="form">
        <label>Ne axtarirsiz?</label>
        <input
          type="text"
          placeholder="bura yazin"
          value={term}
          onChange={(e) => setTerm(e.target.value)}
        />
      </form>
    </div>
  );
}

export default SearchHeader;
