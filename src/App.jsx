import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [country, setCountry] = useState([]);
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);

  const [selectedCountry, setSelectedCountry] = useState("");
  const [selectedState, setSelectedState] = useState("");
  const [selectedCity, setSelectedCity] = useState("");

  // Fetch countries
  useEffect(() => {
    const fetchCountry = async () => {
      const data = await (await fetch('https://crio-location-selector.onrender.com/countries')).json();
      setCountry(data);
    }
    fetchCountry();
  }, []);

  // Fetch states 
  useEffect(() => {
    if (selectedCountry) {
      const fetchStates = async () => {
        const data = await (
          await fetch(`https://crio-location-selector.onrender.com/country=${selectedCountry}/states`)
        ).json();
        setStates(data);
        setCities([]);
        setSelectedState("");
        setSelectedCity("");
      };
      fetchStates();
    }
  }, [selectedCountry]);

  // Fetch cities 
  useEffect(() => {
    if (selectedCountry && selectedState) {
      const fetchCities = async () => {
        const data = await (
          await fetch(`https://crio-location-selector.onrender.com/country=${selectedCountry}/state=${selectedState}/cities`)
        ).json();
        setCities(data);
        setSelectedCity("");
      };
      fetchCities();
    }
  }, [selectedCountry, selectedState]);

  return (
    <>
      <h1>Select Location</h1>

      {/* Country  */}
      <select
        id="country"
        value={selectedCountry}
        onChange={(e) => setSelectedCountry(e.target.value)}
      >
        <option value="" disabled>Select Country</option>
        {country.map((c, index) => (
          <option key={index} value={c}>{c}</option>
        ))}
      </select>

      {/* State */}
      <select
        id="state"
        value={selectedState}
        onChange={(e) => setSelectedState(e.target.value)}
        disabled={!selectedCountry}
      >
        <option value="" disabled>Select State</option>
        {states.map((s, index) => (
          <option key={index} value={s}>{s}</option>
        ))}
      </select>

      {/* City  */}
      <select
        id="city"
        value={selectedCity}
        onChange={(e) => setSelectedCity(e.target.value)}
        disabled={!selectedState}
      >
        <option value="" disabled>Select City</option>
        {cities.map((city, index) => (
          <option key={index} value={city}>{city}</option>
        ))}
      </select>

      {/* Display selected location */}
      {selectedCity && selectedState && selectedCountry && (
        <p>
          You selected {selectedCity}, {selectedState}, {selectedCountry}
        </p>
      )}
    </>
  )
}

export default App
