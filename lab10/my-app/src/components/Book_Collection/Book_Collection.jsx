import './Book_Collection.css'
function Book_Collection(){
    return(
        <section className='collection'>
            <div className='container'>
                <div className='collection_h'>Book Collection</div>
                <div className='collection_t'>My Books</div>
             <div className='books_grid'>
                    <div className='book_card'>
                        <img className='book_img' src='/images/book-1.png' />
                        <div className='book_name'>Quiet Bloom</div>
                        <div className='book_price'>
                            <span className='old_price'>$50.00</span>
                            <span className='new_price'>$24.00</span>
                        </div>
                        <button className='button_add_to_cart'>Add to cart</button>
                    </div>

                    <div className='book_card'>
                        <img className='book_img' src='/images/book-2.png' />
                        <div className='book_name'>Sea of Light</div>
                        <div className='book_price'>
                            <span className='old_price'>$30.00</span>
                            <span className='new_price'>$17.00</span>
                        </div>
                        <button className='button_add_to_cart'>Add to cart</button>
                    </div>

                    <div className='book_card'>
                        <img className='book_img' src='/images/book-3.png' />
                        <div className='book_name'>Golden Silence</div>
                        <div className='book_price'>
                            <span className='old_price'>$23.00</span>
                            <span className='new_price'>$12.00</span>
                        </div>
                        <button className='button_add_to_cart'>Add to cart</button>
                    </div>

                    <div className='book_card'>
                        <img className='book_img' src='/images/book-4.png' />
                        <div className='book_name'>House of Ferns</div>
                        <div className='book_price'>
                            <span className='old_price'>$25.00</span>
                            <span className='new_price'>$19.00</span>
                        </div>
                        <button className='button_add_to_cart'>Add to cart</button>
                    </div>

                    <div className='book_card'>
                        <img className='book_img' src='/images/book-5.png' />
                        <div className='book_name'>Soft Horizon</div>
                        <div className='book_price'>
                            <span className='old_price'>$25.00</span>
                            <span className='new_price'>$20.00</span>
                        </div>
                        <button className='button_add_to_cart'>Add to cart</button>
                    </div>

                    <div className='book_card'>
                        <img className='book_img' src='/images/book-6.png' />
                        <div className='book_name'>Morning Glass</div>
                        <div className='book_price'>
                            <span className='old_price'>$10.00</span>
                            <span className='new_price'>$7.00</span>
                        </div>
                        <button className='button_add_to_cart'>Add to cart</button>
                    </div>
                </div>   
            </div>
        </section>
    )
}
export default Book_Collection