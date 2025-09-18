import React, { useState } from 'react';
import './App.css';
import SearchBar from './components/SearchBar';
import ResultsList from './components/ResultsList';
import { BsSearch } from 'react-icons/bs';

function App() {
  const [patents, setPatents] = useState([]);

  const [isLoading, setIsLoading] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const RESULTS_PER_PAGE = 8;

  const handleSearch = (searchTerm) => {
    if (!searchTerm) {
      setPatents([]);
      return;
    }

    setIsLoading(true);
    setCurrentPage(1);
    
    fetch(`http://localhost:8080/api/search?q=${searchTerm}`)
      .then(response => response.json())
      .then(data => {
        setPatents(data);
      })
      .catch(error => {
        console.error('Error fetching data:', error);
      })
      .finally(() => {

        setIsLoading(false);
      });
  };

  const indexOfLastResult = currentPage * RESULTS_PER_PAGE;
  const indexOfFirstResult = indexOfLastResult - RESULTS_PER_PAGE;
  const currentResults = patents.slice(indexOfFirstResult, indexOfLastResult);

  const totalPages = Math.ceil(patents.length / RESULTS_PER_PAGE);

  const nextPage = () => setCurrentPage(prev => Math.min(prev + 1, totalPages));
  const prevPage = () => setCurrentPage(prev => Math.max(prev - 1, 1));


  return (
    <div className="App">
      <header className="app-header">
        <div className="search-container">
          <div className="search-header">
            <BsSearch className="search-header-icon" />
            <h1>Patent Explorer</h1>
          </div>
          <SearchBar onSearch={handleSearch} />
        </div>
      </header>

      <main className="results-area">
        {/* --- NEW CONDITIONAL RENDERING --- */}
        {isLoading ? (
          <div className="loading-message">Loading...</div>
        ) : (
          <ResultsList patents={currentResults} />
        )}

        {/* --- NEW PAGINATION CONTROLS --- */}
        {/* Only show pagination if there are results to show */}
        {patents.length > 0 && !isLoading && (
          <div className="pagination">
            <button onClick={prevPage} disabled={currentPage === 1}>
              Previous
            </button>
            <span>Page {currentPage} of {totalPages}</span>
            <button onClick={nextPage} disabled={currentPage === totalPages}>
              Next
            </button>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;