import React from 'react';
import './Clone2WatchIt.css';

import poster1 from './assets/barbie.jpg';
import poster2 from './assets/hidden-figures.jpg';
import poster3 from './assets/hook.jpg';
import poster4 from './assets/la-la-land.jpg';
import poster5 from './assets/palm-springs.jpg';
import poster6 from './assets/who-framed-roger-rabbit.jpg';

const movies = [
  { id: 1, title: 'Barbie', description: 'Step into the dazzling world of Barbie as she embarks on an unexpected journey from her perfect doll life to the real world. Filled with humor, heart, and empowering messages, this vibrant adventure redefines what it means to dream big!', poster: poster1 },
  { id: 2, title: 'Hidden Figures', description: 'Three unsung heroes of NASAs space race take the spotlight in this inspiring true story. Battling discrimination and defying the odds, these brilliant African-American women prove that intelligence, perseverance, and unity can change history and break barriers.', poster: poster2 },
  { id: 3, title: 'Hook', description: 'Rediscover Neverland in this thrilling twist on Peter Pan! Robin Williams stars as a grown-up Peter, who must rediscover his inner child to rescue his kids from the clutches of Captain Hook. Adventure, magic, and nostalgia blend in this timeless family classic.', poster: poster3 },
  { id: 4, title: 'La La Land', description: 'Love, dreams, and the magic of LA take center stage in this musical masterpiece. Watch as two starry-eyed artists navigate passion and ambition in a world where every moment feels like a cinematic spectacle!', poster: poster4 },
  { id: 5, title: 'Palm Springs', description: 'A never-ending wedding day turns into an unforgettable time-loop romance! Stuck in the same day, two strangers find love, chaos, and meaning in the most unexpected ways.', poster: poster5 },
  { id: 6, title: 'Who Framed Roger Rabbit', description: 'In a world where cartoons and humans coexist, a detective must solve a zany, high-stakes mystery. Packed with wild humor, groundbreaking animation, and noir twists, this unique film will pull you into a world where anything is possible!', poster: poster6 },
];

export default function Clone2WatchIt() {
  return (
    <div className="main-container">
      <header className="header">
        <h1 className="logo">watch.it</h1>
        <nav className="nav">
          <a href="#action" className="nav-link">Action</a>
          <a href="#comedy" className="nav-link">Comedy</a>
          <a href="#romance" className="nav-link">Romance</a>
          <a href="#drama" className="nav-link">Drama</a>
          <button className="btn nav-search">Search</button>
        </nav>
      </header>

      <section className="hero">
        <img src={movies[0].poster} alt={movies[0].title} className="hero-poster" />
        <div className="hero-copy">
          <h2 className="hero-title">{movies[0].title}</h2>
          <p>{movies[0].description}</p>
          <button className="btn">Watch Now</button>
        </div>
      </section>

      <section>
        <div className="movie-grid">
          {movies.map((movie) => (
            <div key={movie.id} className="movie-card">
              <img src={movie.poster} alt={movie.title} className="movie-poster" />
              <div className="movie-copy">
                <h3 className="movie-title">{movie.title}</h3>
                <p>{movie.description}</p>
              </div>
              <button className="btn movie-card-button">
                <span className="compact-button-label">Play</span>
                <span className="desktop-button-label">Watch Now</span>
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
