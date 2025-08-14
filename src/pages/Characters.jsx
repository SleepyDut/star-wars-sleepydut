import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Locations } from "./Locations";
import useGlobalReducer from "../hooks/useGlobalReducer";

export const Characters = () => {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(true);
  const { store, dispatch } = useGlobalReducer();

  useEffect(() => {
    const fetchCharacters = async () => {
      try {
        const response = await fetch("https://www.swapi.tech/api/people");
        const data = await response.json();

        // Fetch detailed info for each character (reduced to 6 for faster loading)
        const characterDetails = await Promise.all(
          data.results.slice(0, 6).map(async (character, index) => {
            const detailResponse = await fetch(character.url);
            const detailData = await detailResponse.json();
            return {
              ...detailData.result.properties,
              id: index + 1, // Add ID for routing
            };
          })
        );

        setCharacters(characterDetails);
        setLoading(false);
      } catch (error) {
        setLoading(false);
      }
    };

    fetchCharacters();
  }, []);

  if (loading) {
    return (
      <div className="text-center mt-5">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="text-center mt-5">
      <div
        className="my-5"
        style={{ paddingLeft: "8rem", paddingRight: "8rem" }}
      >
        <h2>Characters</h2>
        <div
          className="d-flex overflow-x-auto"
          style={{ paddingBottom: "10px", gap: "1rem" }}
        >
          {characters.map((character, index) => (
            <div
              key={index}
              className="card flex-shrink-0"
              style={{ width: "18rem" }}
            >
              <img
                src="https://placehold.co/400x200"
                className="card-img-top"
                alt={character.name}
                style={{ height: "200px", objectFit: "cover" }}
              />
              <div className="card-body">
                <h5 className="card-title">{character.name}</h5>
                <p className="card-text">
                  <strong>Gender:</strong> {character.gender}
                  <br />
                  <strong>Hair Color:</strong> {character.hair_color}
                  <br />
                  <strong>Eye Color:</strong> {character.eye_color}
                </p>
                <div className="d-flex justify-content-between align-items-center">
                  <Link
                    to={`/single/${character.id}`}
                    className="btn btn-primary"
                  >
                    Learn More
                  </Link>
                  <button
                    className="btn btn-outline-warning"
                    onClick={() =>
                      dispatch({
                        type: "add_favorite",
                        payload: {
                          name: character.name,
                          type: "character",
                          id: character.id,
                        },
                      })
                    }
                  >
                    ⭐
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Locations />
    </div>
  );
};
