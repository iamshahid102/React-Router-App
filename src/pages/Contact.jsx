
function Contact() {
    return (
        <>
            {/* Contact Section */}
            <section class="contact-section">
                <div class="container contact-container">
                    {/* Contact Info */}
                    <div class="contact-info">
                        <h2>Get in Touch 📩</h2>
                        <p>We’d love to hear from you! Fill out the form or contact us using the details below.</p>
                        <ul>
                            <li><strong>📍 Address:</strong> Karachi, Pakistan</li>
                            <li><strong>📞 Phone:</strong> +92 300 1234567</li>
                            <li><strong>📧 Email:</strong> support@shopeasy.com</li>
                        </ul>
                    </div>

                    {/* Contact Form */}
                    <div class="contact-form">
                        <form>
                            <input type="text" placeholder="Your Name" required/>
                            <input type="email" placeholder="Your Email" required/>
                            <textarea placeholder="Your Message" rows="5" required></textarea>
                            <button class="btn">Send Message</button>
                        </form>
                    </div>
                </div>
            </section>
        </>
    );
}
export default Contact;
