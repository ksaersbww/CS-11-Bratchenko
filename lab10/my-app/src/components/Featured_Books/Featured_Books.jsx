import './Featured_Books.css';

function Featured_Books() {
    return (
        <section className='featured'>
            <div className='container featured'>
                <div>
                    <div className='featured_t'>
                        Featured Books for <br />
                        Thoughtful Living
                    </div>
                    <div className='featured_text'>
                        Discover a carefully selected collection of inspiring books about personal growth, creativity, nature, and the quiet moments that shape everyday life. Each title combines thoughtful writing with elegant botanical design, making these books meaningful reads and beautiful additions to any home library.
                    </div>
                    <div className='featured_book_name'>The Quiet Season</div>
                    <div className='featured_author'>By Maya Ellison</div>
                </div>

                <img className='featured_img' src='/images/book-7.png' />
            </div>
        </section>
    );
}

export default Featured_Books