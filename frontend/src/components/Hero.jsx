export default function Hero() {
  return (
    <div className="hero-container">

      <div className="hero-banner">

        {/* BANNER IMAGE */}
        <img
          src="/images/1000478538.png"
          alt=""
        />

        {/* OVERLAY */}
        <div className="hero-overlay">

          {/* LEFT DESCRIPTION BOX */}
          <div className="hero-info-box">

            <h2>Create Freely</h2>

            <p>
              Build aesthetic collages,
              remove backgrounds,
              apply creative filters,
              and explore your imagination
              beautifully with Pixmora.
            </p>

          </div>

          {/* CENTER TITLE */}
          <div className="hero-title">

            <h1>Pixmora</h1>

           <p>collage maker</p>

          </div>

        </div>

        {/* RIGHT SIDE IMAGES */}
        <div className="feature-gallery">

          {/* TOP TWO */}
          <div className="top-gallery">

            <div className="gallery-item">
              <img
                src="/images/1000478543.png"
                alt=""
              />

              <div className="gallery-text">
                
              </div>
            </div>

            <div className="gallery-item">
              <img
                src="/images/1000478542.jpg"
                alt=""
              />

              <div className="gallery-text">
                
              </div>
            </div>

          </div>

          {/* BOTTOM ONE */}
          <div className="bottom-gallery">

            <div className="gallery-item bottom-item">
              <img
                src="/images/scenary.png"
                alt=""
              />

              <div className="gallery-text">
                
              </div>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}