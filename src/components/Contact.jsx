
import React from "react";
import "./Contact.css";

function Contact() {
    return (
        <div className="contact">

            <section className="contact-header">
                <p>GET IN TOUCH</p>
                <h1>We'd Love to Hear From You</h1>
                <span>Have a question or just want to say hello?</span>
            </section>

            <section className="contact-container">

                <div className="contact-info">

                    <p className="contact-subtitle">CONTACT DETAILS</p>
                    <h2>Let's Talk About Something Sweet.</h2>

                    <p>
                        Have questions about our bakery or need
                        help with an order? Feel free to reach out.
                        We'd be happy to hear from you!
                    </p>

                    <div className="info-item">
                        <h3>Email</h3>
                        <p>hello@sweetcrumbs.com</p>
                    </div>

                    <div className="info-item">
                        <h3>Phone</h3>
                        <p>+91 98765 43210</p>
                    </div>

                    <div className="info-item">
                        <h3>Address</h3>
                        <p>Hyderabad, Telangana, India</p>
                    </div>

                    <div className="info-item">
                        <h3>Opening Hours</h3>
                        <p>Monday - Saturday: 9 AM - 8 PM</p>
                        <p>Sunday: 10 AM - 6 PM</p>
                    </div>

                </div>

            </section>

            <section className="contact-bottom">
                <h2>Sweet Moments Start Here.</h2>
                <p>Thank you for choosing Sweet Crumbs!</p>
            </section>

        </div>
    );
}

export default Contact;
