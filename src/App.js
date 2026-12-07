import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Nav from "./components/Nav";
import Home from "./pages/Home";
import MovieDetails from "./pages/MovieDetails";
import Footer from "./components/Footer";

function App() {
  const [searchQuery, setSearchQuery] = useState("Lord of the Rings");

  function handleSearch(query) {
    setSearchQuery(query);
  }

  return (
    <BrowserRouter>
      <div className="App">
        <Nav onSearch={handleSearch} />

        <Routes>
          <Route
            path="/"
            element={<Home searchQuery={searchQuery} />}
          />

          <Route
            path="/movie/:imdbID"
            element={<MovieDetails />}
          />
        </Routes>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;