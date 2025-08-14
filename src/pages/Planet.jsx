import { useState, useEffect } from "react";
import { Link, useParams } from "react-router-dom";

export const Planet = () => {
  const [planet, setPlanet] = useState(null);
  const [loading, setLoading] = useState(true);
  const { theId } = useParams();

  useEffect(() => {
    const fetchPlanet = async () => {
      try {
        const response = await fetch(`https://www.swapi.tech/api/planets/${theId}`);
        const data = await response.json();
        setPlanet(data.result.properties);
        setLoading(false);
      } catch (error) {
        setLoading(false);
      }
    };

    fetchPlanet();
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
      <h1 className="display-4">{planet.name}</h1>
      <hr className="my-4" />
      
      <div className="row justify-content-center mb-4">
        <div className="col-md-8">
          <img 
            src="https://placehold.co/800x600" 
            alt={planet.name}
            className="img-fluid rounded"
            style={{ maxWidth: "100%", height: "auto" }}
          />
          <p className="mt-3 text-muted">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.
          </p>
        </div>
      </div>
      
      <div className="row justify-content-center">
        <div className="col-md-10">
         

              <div className="row mb-5">
                <div className="col">
                  <div className="text-center">
                    <strong>Climate:</strong><br />
                    {planet.climate}
                  </div>
                </div>
                <div className="col">
                  <div className="text-center">
                    <strong>Population:</strong><br />
                    {planet.population}
                  </div>
                </div>
                <div className="col">
                  <div className="text-center">
                    <strong>Orbital Period:</strong><br />
                    {planet.orbital_period} days
                  </div>
                </div>
                <div className="col">
                  <div className="text-center">
                    <strong>Rotation Period:</strong><br />
                    {planet.rotation_period} hours
                  </div>
                </div>
                <div className="col">
                  <div className="text-center">
                    <strong>Diameter:</strong><br />
                    {planet.diameter} km
                  </div>
                </div>
              </div>

       
        </div>
      </div>


    </div>
  );
};