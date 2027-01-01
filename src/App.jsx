
import React from 'react';
import {
  Users,
  BriefcaseBusiness,
  ShoppingBag,
  Handshake,
  Search,
  MapPin,
  ArrowRight,
  Menu
} from 'lucide-react';

export default function App() {
  const features = [
    {
      icon: BriefcaseBusiness,
      title: 'Find Opportunities',
      description: 'Discover jobs, business opportunities and new possibilities.'
    },
    {
      icon: ShoppingBag,
      title: 'Buy & Sell',
      description: 'Connect buyers and sellers within your community.'
    },
    {
      icon: Handshake,
      title: 'Find Services',
      description: 'Discover trusted services and people ready to help.'
    },
    {
      icon: Users,
      title: 'Build Community',
      description: 'Meet people, share ideas and strengthen connections.'
    }
  ];

  return (
    <main>
      <header className="navbar">
        <a className="brand" href="#">
          <span className="brand-mark">C.</span>
          <span>COMMON <b>NEIGHBORS</b></span>
        </a>
        <nav>
          <a href="#home">Home</a>
          <a href="#explore">Explore</a>
          <a href="#about">About</a>
        </nav>
        <div className="nav-actions">
          <button className="login">Log in</button>
          <button className="signup">Join Community</button>
        </div>
        <Menu className="menu-icon" />
      </header>

      <section className="hero" id="home">
        <div className="hero-content">
          <span className="eyebrow">WELCOME TO COMMON NEIGHBORS</span>
          <h1>Closer Communities.<br />
            <span>Greater Possibilities.</span>
          </h1>
          <p>
            A place where people, businesses and opportunities
            come together. Discover connections that help
            communities grow across Liberia.
          </p>
          <div className="hero-actions">
            <button className="primary">
              Get Started <ArrowRight size={18} />
            </button>
            <button className="secondary">Explore Community</button>
          </div>
          <div className="location">
            <MapPin size={17} /> Connecting communities across Liberia
          </div>
        </div>
        <div className="hero-art">
          <div className="art-circle">
            <Users size={110} strokeWidth={1} />
            <span>TOGETHER</span>
          </div>
        </div>
      </section>

      <section className="features" id="explore">
        <div className="section-heading">
          <span className="eyebrow">WHAT YOU CAN DO</span>
          <h2>Everything starts with connection.</h2>
          <p>Explore opportunities and connections in one place.</p>
        </div>

        <div className="feature-grid">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <article className="feature-card" key={index}>
                <div className="feature-icon">
                  <Icon size={25} />
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
                <ArrowRight size={19} className="feature-arrow" />
              </article>
            );
          })}
        </div>
      </section>

      <section className="community" id="about">
        <span className="eyebrow">ONE COMMUNITY</span>
        <h2>Better things happen when we connect.</h2>
        <p>Common Neighbors. Common Opportunities. A stronger Liberia.</p>
        <button className="primary">Become a Member <ArrowRight size={18} /></button>
      </section>

      <footer>
        <a className="brand" href="#">
          <span className="brand-mark">C.</span>
          <span>COMMON <b>NEIGHBORS</b></span>
        </a>
        <p>Bringing people and opportunities together.</p>
        <span>© 2027 Common Neighbors. All rights reserved.</span>
      </footer>
    </main>
  );
}
