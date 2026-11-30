import './Header.css';
function Header(){
    return (
    <header className='header'>
        <div className='container header'>
            <img className='logo' src='/images/logo.png' />
            
            <nav className='nav'>
                <span className='menu'> Home </span>
                <span>ABOUT</span>
                <span>CONTACT</span>
                <span>PAGE 1 </span>
                <span>PAGE 2 </span>
                <span>STORE</span>
            </nav>
        
        <div className='cart'>
            <img className='cart_img' src='/images/shopping-cart.png' />   
        </div>
        </div>
    </header>

    );
}
export default Header