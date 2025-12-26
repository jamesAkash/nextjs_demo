import Hello from "../components/hello";

const Home = () => {
  console.log("Page home -> Server");
  return (
    <div className="text-2xl">
      {" "}
      Welcome to next js
      <Hello />
    </div>
  );
};

export default Home;
