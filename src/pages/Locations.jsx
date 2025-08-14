import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";

export const Locations = () => {
  const [planets, setPlanets] = useState([]);
  const [loading, setLoading] = useState(true);
  const { store, dispatch } = useGlobalReducer();

  useEffect(() => {
    const fetchPlanets = async () => {
      try {
        const response = await fetch("https://www.swapi.tech/api/planets");
        const data = await response.json();

        // Fetch detailed info for each planet (reduced to 6 for faster loading)
        const planetDetails = await Promise.all(
          data.results.slice(0, 6).map(async (planet, index) => {
            const detailResponse = await fetch(planet.url);
            const detailData = await detailResponse.json();
            return {
              ...detailData.result.properties,
              id: index + 1, // Add ID for routing
            };
          })
        );

        setPlanets(planetDetails);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching planets:", error);
        setLoading(false);
      }
    };

    fetchPlanets();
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
    <div className="mt-5">
      <div
        className="my-5"
        style={{ paddingLeft: "8rem", paddingRight: "8rem" }}
      >
        <h2>Planets</h2>
        <div
          className="d-flex overflow-x-auto"
          style={{ paddingBottom: "10px", gap: "1rem" }}
        >
          {planets.map((planet, index) => (
            <div
              key={index}
              className="card flex-shrink-0"
              style={{ width: "18rem" }}
            >
              <img
                src="https://placehold.co/400x200"
                className="card-img-top"
                alt={planet.name}
                style={{ height: "200px", objectFit: "cover" }}
              />
              <div className="card-body">
                <h5 className="card-title">{planet.name}</h5>
                <p className="card-text">
                  <strong>Population:</strong> {planet.population}
                  <br />
                  <strong>Terrain:</strong> {planet.terrain}
                </p>
                <div className="d-flex justify-content-between align-items-center">
                  <Link to={`/planet/${planet.id}`} className="btn btn-primary">
                    Learn More
                  </Link>
                  <button
                    className="btn btn-outline-warning"
                    onClick={() =>
                      dispatch({
                        type: "add_favorite",
                        payload: {
                          name: planet.name,
                          type: "planet",
                          id: planet.id,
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
    </div>
  );
};
