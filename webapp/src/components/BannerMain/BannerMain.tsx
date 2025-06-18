import React from 'react';
import './BannerMain.scss';

const BannerMain: React.FC = () => {
  return (
    <section className="banner-main">
      <div className="banner-main__content">
        <h1 className="banner-main__title">Interview GPT</h1>
        <p className="banner-main__subtitle">Genera resultados a partir de informacion cualitativa.</p>
        <div className="banner-main__buttons">
          <button className="btn btn--primary">Sign in</button>
        </div>
      </div>
      <div className="banner-main__image">
        <img src="/path-to-your-image.png" alt="Microsoft Forms Preview" />
      </div>
    </section>
  );
};

export default BannerMain;
