import "../styles/Loader.css";

//Loader function when our api is fetching data we are using loading feature so user can wait 
export default function Loader() {
  return (
    <div className="loader-container">
      <div className="cake-loader">
        <div className="layer"></div>
        <div className="layer"></div>
        <div className="layer"></div>
      </div>
      <p className="loading-text">Loading sweet data...</p>
    </div>
  );
}