import "./App.css";
import Button from "./components/Button";
import heroImg from "./assets/prism.png";

function App() {
    return (
        <>
            <div className="top-half">
                <div className="content">
                    <h1>Well crafted abstract images</h1>
                    <p>
                        High quality abstract images for your projects,
                        wallpaper and presentations.
                    </p>
                </div>
                <div className="btn-grp">
                    <Button type="secondary">Learn more</Button>
                    <Button type="primary">See pricing</Button>
                </div>
            </div>
            <img src={heroImg} alt="Hero image" />
        </>
    );
}

export default App;
