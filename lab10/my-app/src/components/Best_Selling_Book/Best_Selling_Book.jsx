import './Best_Selling_Book.css';

function Best_Selling_Book(){
    return(
        <section className='best_selling'>
            <div className='container best_selling'>
                <div>
                    <div className='best_selling_h'>Over 4000 Amazon Reviews</div>
                    <div className='best_selling_t'>
                        Best <br/>
                        selling <br/>
                        book
                    </div>
                    <div className='best_selling_text'>Our bookstore is a welcoming place for readers, writers, and curious minds.</div>
                    <button className='button_view_more'>View more</button>
                </div>

                <img className='best_selling_img' src='/images/two-new-books-wrappers-4.jpg' />
            </div>
        </section>
    )
}

export default Best_Selling_Book