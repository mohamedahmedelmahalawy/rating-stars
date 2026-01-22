import "./App.css";
import Rating from "./components/rating/Rating";

function App() {
  return (
    <main className="min-h-screen flex items-center">
      <div className="w-full">
        <Rating title="How do you feel about our survice?" />
      </div>
    </main>
  );
}

export default App;
