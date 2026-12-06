import { Link } from 'react-router-dom';
import Header from '../Header/header.jsx';
import Footer from '../Footer/Footer.jsx';
import './Home.css';

function Home() {
  return (
    <>
      <Header />

      <main>

        <section className="hero">
          <div className="hero-content">

            <span className="hero-tag">
              ✦ Smart way to manage money
            </span>

            <h1>
              Take Control of Your
              <span> Money with Spendly</span>
            </h1>

            <p>
              Track your daily expenses, manage your budget
              and understand where your money goes.
              Make smarter financial decisions with Spendly.
            </p>

            <div className="hero-buttons">
              <Link to="/signup" className="main-btn">
                Get Started →
              </Link>

              <Link to="/about" className="second-btn">
                Learn More
              </Link>
            </div>

            <div className="hero-points">
              <span>✓ Easy to Use</span>
              <span>✓ Track Expenses</span>
              <span>✓ Manage Budget</span>
            </div>

          </div>

          <div className="hero-image">
            <div className="image-circle">
              <div className="money-card">
                <div className="money-icon">₹</div>
                <h3>Smart Money Management</h3>
                <p>Plan better. Spend smarter.</p>
              </div>

              <div className="small-card card-one">
                <span>💰</span>
                <p>Save More</p>
              </div>

              <div className="small-card card-two">
                <span>📊</span>
                <p>Track Expenses</p>
              </div>

              <div className="small-card card-three">
                <span>✓</span>
                <p>Stay Organized</p>
              </div>
            </div>
          </div>
        </section>

        <section className="features section" id="features">
          <div className="section-heading">
            <span>OUR FEATURES</span>
            <h2>Everything You Need to Manage Money</h2>
            <p>
              Simple tools to help you stay organized
              and manage your daily finances.
            </p>
          </div>

          <div className="feature-list">

            <div className="feature-card">
              <div className="feature-icon">💳</div>
              <h3>Expense Tracking</h3>
              <p>
                Record your daily expenses and keep
                track of where your money goes.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">🎯</div>
              <h3>Budget Management</h3>
              <p>
                Set your monthly budget and manage
                your spending accordingly.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">🧾</div>
              <h3>Transaction History</h3>
              <p>
                View your previous transactions
                and keep all records organized.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">📈</div>
              <h3>Expense Reports</h3>
              <p>
                Understand your spending habits
                through clear expense reports.
              </p>
            </div>

          </div>
        </section>

        <section className="why-section section">
          <div className="why-content">

            <span className="small-heading">WHY SPENDLY?</span>

            <h2>Make Your Money Management Simple</h2>

            <p>
              Managing money should not be complicated.
              Spendly brings your expenses and budget
              together in one simple place.
            </p>

            <div className="why-points">
              <div>
                <span>✓</span>
                <p>Easy and user-friendly interface</p>
              </div>

              <div>
                <span>✓</span>
                <p>Organized expense records</p>
              </div>

              <div>
                <span>✓</span>
                <p>Better control over your budget</p>
              </div>

              <div>
                <span>✓</span>
                <p>Understand your spending habits</p>
              </div>
            </div>

          </div>

          <div className="why-image">
            <div className="why-box">
              <div className="why-symbol">₹</div>
              <h3>Your Money, Your Control</h3>
              <p>Small steps today, better savings tomorrow.</p>
              <div className="why-line"></div>
              <div className="why-line short"></div>
            </div>
          </div>
        </section>

        <section className="how-section section" id="how-it-works">

          <div className="section-heading">
            <span>HOW IT WORKS</span>
            <h2>Start Managing Money in 3 Easy Steps</h2>
            <p>
              Getting started with Spendly is quick and simple.
            </p>
          </div>

          <div className="steps">

            <div className="step-card">
              <div className="step-number">01</div>
              <div className="step-icon">👤</div>
              <h3>Create Your Account</h3>
              <p>
                Sign up and create your personal Spendly account.
              </p>
            </div>

            <div className="step-card">
              <div className="step-number">02</div>
              <div className="step-icon">📝</div>
              <h3>Add Your Expenses</h3>
              <p>
                Enter your income and daily expenses easily.
              </p>
            </div>

            <div className="step-card">
              <div className="step-number">03</div>
              <div className="step-icon">📊</div>
              <h3>Track Your Spending</h3>
              <p>
                Check your records and understand your spending.
              </p>
            </div>

          </div>
        </section>
        <section className="cta-section">
          <div className="cta-content">
            <h2>Ready to Take Control of Your Money?</h2>

            <p>
              Start your journey towards smarter
              expense management with Spendly.
            </p>

            <Link to="/signup" className="cta-btn">
              Get Started Today →
            </Link>
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}

export default Home;