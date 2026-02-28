function Blog() {
    return (
        <div className="container py-5">
            <h3 className="pb-4 mb-4 fst-italic border-bottom">From the Firehose</h3>

            <div className="row g-4">
                {/* Featured Post */}
                <div className="col-md-4">
                    <article className="blog-post p-3 border rounded h-100">
                        <p className="blog-post-meta text-primary fw-bold">World</p>
                        <h2 className="blog-post-title mb-1 fs-5">Featured post</h2>
                        <p className="text-body-secondary small mb-2">Nov 12</p>
                        <svg
                            className="bd-placeholder-img w-100 mb-3"
                            height="120"
                            xmlns="http://www.w3.org/2000/svg"
                            role="img"
                            aria-label="Placeholder: Thumbnail"
                            preserveAspectRatio="xMidYMid slice"
                            focusable="false"
                        >
                            <title>Placeholder</title>
                            <rect width="100%" height="100%" fill="#55595c" />
                            <text x="50%" y="50%" fill="#eceeef" dy=".3em">Thumbnail</text>
                        </svg>
                        <p>
                            This is a wider card with supporting text below as a natural lead-in to additional content.
                        </p>
                        <a href="#" className="text-primary text-decoration-none">
                            Continue reading »
                        </a>
                    </article>
                </div>

                {/* Second Post */}
                <div className="col-md-4">
                    <article className="blog-post p-3 border rounded h-100">
                        <p className="blog-post-meta text-primary fw-bold">Design</p>
                        <h2 className="blog-post-title mb-1 fs-5">Post title</h2>
                        <p className="text-body-secondary small mb-2">Nov 11</p>
                        <svg
                            className="bd-placeholder-img w-100 mb-3"
                            height="120"
                            xmlns="http://www.w3.org/2000/svg"
                            role="img"
                            aria-label="Placeholder: Thumbnail"
                            preserveAspectRatio="xMidYMid slice"
                            focusable="false"
                        >
                            <title>Placeholder</title>
                            <rect width="100%" height="100%" fill="#55595c" />
                            <text x="50%" y="50%" fill="#eceeef" dy=".3em">Thumbnail</text>
                        </svg>
                        <p>
                            This is a wider card with supporting text below as a natural lead-in to additional content.
                        </p>
                        <a href="#" className="text-primary text-decoration-none">
                            Continue reading »
                        </a>
                    </article>
                </div>

                {/* Third Post */}
                <div className="col-md-4">
                    <article className="blog-post p-3 border rounded h-100">
                        <p className="blog-post-meta text-primary fw-bold">Technology</p>
                        <h2 className="blog-post-title mb-1 fs-5">Another post</h2>
                        <p className="text-body-secondary small mb-2">Nov 10</p>
                        <svg
                            className="bd-placeholder-img w-100 mb-3"
                            height="120"
                            xmlns="http://www.w3.org/2000/svg"
                            role="img"
                            aria-label="Placeholder: Thumbnail"
                            preserveAspectRatio="xMidYMid slice"
                            focusable="false"
                        >
                            <title>Placeholder</title>
                            <rect width="100%" height="100%" fill="#55595c" />
                            <text x="50%" y="50%" fill="#eceeef" dy=".3em">Thumbnail</text>
                        </svg>
                        <p>
                            This is a wider card with supporting text below as a natural lead-in to additional content.
                        </p>
                        <a href="#" className="text-primary text-decoration-none">
                            Continue reading »
                        </a>
                    </article>
                </div>
            </div>
        </div>
    );
}

export default Blog;
