import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";

export const Single = () => {
  const [character, setCharacter] = useState(null);
  const [loading, setLoading] = useState(true);
  const { theId } = useParams();

  useEffect(() => {
    const fetchCharacter = async () => {
      try {
        const response = await fetch(
          `https://www.swapi.tech/api/people/${theId}`
        );
        const data = await response.json();
        setCharacter(data.result.properties);
        setLoading(false);
      } catch (error) {
        setLoading(false);
      }
    };

    fetchCharacter();
  }, [theId]);

  if (loading) {
    return (
      <div className="container text-center mt-5">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="container text-center mt-5">
      <h1 className="display-4">{character.name}</h1>
      <hr className="my-4" />

      <div className="row justify-content-center mb-4">
        <div className="col-md-8">
          <img
            src="https://placehold.co/800x600"
            alt={character.name}
            className="img-fluid rounded"
            style={{ maxWidth: "100%", height: "auto" }}
          />
          <p className="mt-3 text-muted">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris.
          </p>
        </div>
      </div>

      <div className="row justify-content-center">
        <div className="col-md-10">
          {/* <div className="card"> */}
            <div className="card-body">
              <div className="row mb-5">
                <div className="col">
                  <div className="text-center">
                    <strong>Height:</strong>
                    <br />
                    {character.height} cm
                  </div>
                </div>
                <div className="col">
                  <div className="text-center">
                    <strong>Mass:</strong>
                    <br />
                    {character.mass} kg
                  </div>
                </div>
                <div className="col">
                  <div className="text-center">
                    <strong>Hair Color:</strong>
                    <br />
                    {character.hair_color}
                  </div>
                </div>
                <div className="col">
                  <div className="text-center">
                    <strong>Skin Color:</strong>
                    <br />
                    {character.skin_color}
                  </div>
                </div>
                <div className="col">
                  <div className="text-center">
                    <strong>Eye Color:</strong>
                    <br />
                    {character.eye_color}
                  </div>
                </div>
                <div className="col">
                  <div className="text-center">
                    <strong>Birth Year:</strong>
                    <br />
                    {character.birth_year}
                  </div>
                </div>
                <div className="col">
                  <div className="text-center">
                    <strong>Gender:</strong>
                    <br />
                    {character.gender}
                  </div>
                </div>
              </div>
            </div>
          {/* </div> */}
        </div>
      </div>
    </div>
  );
};
