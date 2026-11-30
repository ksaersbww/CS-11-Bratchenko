import './Footer.css';

function Footer() {
    return (
        <footer className='footer'>
            <div className='container'>
                <img className='footer_logo' src='/images/logo.png' />

                <div className='footer_columns'>
                    <div>
                        <div className='footer_h'>Address</div>
                        <div className='footer_details'>
                            <div>Leaf & Letter Books</div>
                            <div>148 Willow Street</div>
                            <div>Portland, OR 97205</div>
                        </div>
                    </div>

                    <div>
                        <div className='footer_h'>Opening Hours</div>
                        <div className='footer_details'>
                            <div>Monday–Friday: 9:00 AM–7:00 PM</div>
                            <div>Saturday: 10:00 AM–6:00 PM</div>
                            <div>Sunday: 11:00 AM–5:00 PM</div>
                        </div>
                    </div>

                    <div>
                        <div className='footer_h'>Contact</div>
                        <div className='footer_details'>
                            <div>Phone: +1 503 555 0148</div>
                            <div>Email: hello@leafandletterbooks.com</div>
                        </div>
                    </div>

                    <div>
                        <div className='footer_h'>Send Us a Message</div>
                        <div className='footer_details'>
                            Looking for a particular title, planning a book-club order, or interested in an upcoming event?
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer