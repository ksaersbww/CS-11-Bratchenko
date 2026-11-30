import './Hold_Still.css';

function Hold_Still() {
    return (
        <section className='hold_still'>
            <div className='container hold_still'>
                <img className='hold_still_img' src='/images/book-8.png' />

                <div>
                    <div className='hold_still_t'>Hold Still</div>
                    <div className='hold_still_author'>By Jonah Reeves</div>
                    <div className='hold_still_text'>
                        Through short essays and personal observations, Hold Still invites readers to pause, breathe, and become more present. This thoughtful collection is ideal for anyone looking for calm, clarity, and a more intentional approach to daily life.
                    </div>
                    <div className='hold_still_info'><b>Genre:</b> Essays & Reflections</div>
                    <div className='hold_still_info'><b>Price:</b> $26.00</div>
                </div>
            </div>
        </section>
    );
}

export default Hold_Still