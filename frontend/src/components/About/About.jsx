
import './About.css';

function About() {

    return (
        <div className="about-page">

            <div className="about-hero">
                <h1>About Spendly</h1>
                <p>Smart way to manage money</p>
            </div>

            <div className="about-content">

                <section className="about-intro">
                    <h2>Who We Are</h2>
                    <p>
                        Spendly is a simple and user-friendly expense tracking
                        application that helps users manage their daily income
                        and expenses. It allows users to keep track of their
                        spending and understand their financial activities.
                    </p>
                </section>

                <section className="about-intro">
                    <h2>Our Purpose</h2>
                    <p>
                        Our purpose is to make money management easier.
                        Spendly helps users record transactions, check their
                        financial summaries and maintain better control over
                        their spending habits.
                    </p>
                </section>

                <h2 className="features-heading">Our Features</h2>

                <div className="about-features">

                    <div className="about-card">
                        <h3>Track Expenses</h3>
                        <p>Record and manage your daily expenses easily.</p>
                    </div>

                    <div className="about-card">
                        <h3>Manage Income</h3>
                        <p>Keep all your income records in one place.</p>
                    </div>

                    <div className="about-card">
                        <h3>View Dashboard</h3>
                        <p>Check your income, expenses and balance summary.</p>
                    </div>

                    <div className="about-card">
                        <h3>Transaction History</h3>
                        <p>View your previous transactions whenever needed.</p>
                    </div>

                </div>

            </div>

        </div>
    );
}

export default About;

