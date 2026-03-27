import React, { useEffect, useState } from "react";

const API_KEY = "f3ddbe106e206fcb3a527cf76095b373";

export default function MovieExplorer() {
  const [movies, setMovies] = useState([]);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState("");

  useEffect(() => {
    fetchMovies();
  }, [page, query]);

  const fetchMovies = async () => {
    let url = "";

    if (query) {
      url = `https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${query}&page=${page}`;
    } else {
      url = `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&page=${page}`;
    }

    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error("Error fetching data");

      const data = await response.json();
      setMovies(data.results);
    } catch (error) {
      console.error(error);
    }
  };

  // Sorting logic
  const getSortedMovies = () => {
    let sorted = [...movies];

    if (sort === "release_date asc") {
      sorted.sort((a, b) => new Date(a.release_date) - new Date(b.release_date));
    } else if (sort === "release_date desc") {
      sorted.sort((a, b) => new Date(b.release_date) - new Date(a.release_date));
    } else if (sort === "vote_average asc") {
      sorted.sort((a, b) => a.vote_average - b.vote_average);
    } else if (sort === "vote_average desc") {
      sorted.sort((a, b) => b.vote_average - a.vote_average);
    }

    return sorted;
  };

  return (
    <div style={styles.wrap}>
      <h1>Movie Explorer:</h1>

      <input
        type="text"
        placeholder="Search movies..."
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setPage(1);
        }}
        style={styles.search}
      />

      <select
        value={sort}
        onChange={(e) => setSort(e.target.value)}
        style={styles.select}
      >
        <option value="">Sort By</option>
        <option value="release_date asc">Release Date Asc</option>
        <option value="release_date desc">Release Date Desc</option>
        <option value="vote_average asc">Rating Asc</option>
        <option value="vote_average desc">Rating Desc</option>
      </select>

      <div style={styles.grid}>
        {getSortedMovies().map((movie) => {
          const imgURL = movie.poster_path
            ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
            : "";

          return (
            <div key={movie.id} style={styles.card}>
              <h3>{movie.title}</h3>
              {imgURL && <img src={imgURL} alt={movie.title} style={styles.img} />}
              <p>Release: {movie.release_date}</p>
              <p>Rating: {movie.vote_average}</p>
            </div>
          );
        })}
      </div>

      <div style={styles.pagination}>
        <button onClick={() => page > 1 && setPage(page - 1)}>
          Previous
        </button>

        <span>{page}</span>

        <button onClick={() => setPage(page + 1)}>
          Next
        </button>
      </div>
    </div>
  );
}

const styles = {
  wrap: {
    textAlign: "center",
    backgroundColor: "#111",
    color: "wheat",
    minHeight: "100vh",
    padding: "20px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "15px",
  },
  card: {
    backgroundColor: "#346",
    padding: "15px",
    borderRadius: "4px",
  },
  img: {
    width: "100%",
  },
  pagination: {
    marginTop: "20px",
  },
  select: {
    margin: "10px",
    padding: "10px",
    borderRadius: "10px",
  },
  search: {
    margin: "10px",
    padding: "8px",
    borderRadius: "10px",
  },
};