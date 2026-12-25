import "./App.css";
import heroImg from "./assets/Hero image.png";
import checkFill from "./assets/check-fill.svg";

function App() {
    return (
        <main>
            <div className="content">
                <h1>Premium abstract images</h1>
                <div>
                    <div className="list-item">
                        <img src={checkFill} alt="filled check" />
                        <p>Minimum 5K image resolution</p>
                    </div>
                    <div className="list-item">
                        <img src={checkFill} alt="filled check" />
                        <p>Various format variants available</p>
                    </div>
                    <div className="list-item">
                        <img src={checkFill} alt="filled check" />
                        <p>Retina display support</p>
                    </div>
                </div>
                <div className="cta-btn-grp">
                    <button className="secondary">Learn more</button>
                    <button className="primary">See pricing</button>
                </div>
            </div>
            <img src={heroImg} alt="Hero image" />
        </main>
    );
}

export default App;
