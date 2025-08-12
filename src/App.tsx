import "./App.css";
import TopicsList from "./components/organisms/TopicsList";

function App() {
  return (
    <div className="bg-black flex flex-1 min-h-[100vh] max-w-[100vw] justify-center items-center flex-col p-10">
      <TopicsList />
    </div>
  );
}

export default App;
