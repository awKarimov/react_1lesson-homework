import sedanCar from "./assets/sedanCar.svg";
import suvCar from "./assets/suvCar.svg";
import luxuryCar from "./assets/luxuryCar.svg";

export default function App() {
  return (
    <div className="container">
      <div className="sedanContainer">
        <img className="sedanImg" src={sedanCar} alt="" />
        <h1>SEDANS</h1>
        <p>
          Choose a sedan for its affordability and excellent fuel economy. Ideal
          for cruising in the city or on your next road trip.
        </p>
        <button className="stButton">Learn More</button>
      </div>
      <div className="suvContainer">
        <img className="suvImg" src={suvCar} alt="" />
        <h1>SUVS</h1>
        <p>
          Take an SUV for its spacious interior, power, and versatility. Perfect
          for your next family vacation and off-road adventures.
        </p>
        <button className="ndButton">Learn More</button>
      </div>
      <div className="luxuryContainer">
        <img className="luxuryImg" src={luxuryCar} alt="" />
        <h1>LUXURY</h1>
        <p>
          Cruise in the best car brands without the bloated prices. Enjoy the
          enhanced comfort of a luxury rental and arrive in style.
        </p>
        <button className="rdButton">Learn More</button>
      </div>
    </div>
  );
}
