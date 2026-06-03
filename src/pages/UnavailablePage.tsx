import Header from "../components/Header";

interface UnavailablePageProps {
  title: string;
}

export default function UnavailablePage({ title }: UnavailablePageProps) {
  return (
    <>
      <Header />
      <div className="editor-page">
        <div className="container page">
          <div className="row">
            <div className="col-md-10 offset-md-1 col-xs-12">
              <h1>{title}</h1>
              <p>This assignment does not include this screen.</p>
            </div>
          </div>
        </div>
      </div>

      <footer>
        <div className="container">
          <a href="/#" className="logo-font">
            conduit
          </a>
          <span className="attribution">
            An interactive learning project from <a href="https://thinkster.io">Thinkster</a>. Code &amp; design
            licensed under MIT.
          </span>
        </div>
      </footer>
    </>
  );
}
