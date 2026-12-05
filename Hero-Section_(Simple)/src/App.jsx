import "./App.css";
import heroImg from "./assets/prism.png";

function App() {
    return (
        <>
            <h1>Well crafted abstract images</h1>
            <p>
                High quality abstract images for your projects, wallpaper and
                presentations.
            </p>
            <div className="btn-grp">
                <button className="primary">See pricing</button>
                <button className="secondary">Learn more</button>
            </div>
            <img src={heroImg} alt="Hero image" />
        </>
    );
}

export default App;
