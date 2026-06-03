import Header from "../components/Header";

export default function HomePage() {
  return (
    <>
      <Header />
      <div className="home-page">
        <div className="banner">
          <div className="container">
            <h1 className="logo-font">conduit</h1>
            <p>A place to share your knowledge.</p>
          </div>
        </div>
        <div className="container page">
          <div className="article-preview">Articles will load here.</div>
        </div>
      </div>
    </>
  );
}
