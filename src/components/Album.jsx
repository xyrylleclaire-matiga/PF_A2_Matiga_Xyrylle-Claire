function Album() {
  const cards = [
    { id: 1, text: "This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.", time: "9 mins" },
    { id: 2, text: "This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.", time: "9 mins" },
    { id: 3, text: "This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.", time: "9 mins" },
  ];

  return (
    <div className="album py-5 bg-body-tertiary">
      <div className="container">
        <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-3">
          {cards.map((card) => (
            <div className="col" key={card.id}>
              <div className="card shadow-sm">
                <svg
                  aria-label="Placeholder: Thumbnail"
                  className="bd-placeholder-img card-img-top"
                  height="225"
                  preserveAspectRatio="xMidYMid slice"
                  role="img"
                  width="100%"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <title>Placeholder</title>
                  <rect width="100%" height="100%" fill="#55595c"></rect>
                  <text x="50%" y="50%" fill="#eceeef" dy=".3em">
                    Thumbnail
                  </text>
                </svg>
                <div className="card-body">
                  <p className="card-text">{card.text}</p>
                  <div className="d-flex justify-content-between align-items-center">
                    <div className="btn-group">
                      <button type="button" className="btn btn-sm btn-outline-secondary">
                        View
                      </button>
                      <button type="button" className="btn btn-sm btn-outline-secondary">
                        Edit
                      </button>
                    </div>
                    <small className="text-body-secondary">{card.time}</small>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Album;
