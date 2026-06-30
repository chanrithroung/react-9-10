export default function Header() {
    return(
        <header className="w-[70vw] mx-auto bg-blue-50">
            <figure>
                <img className="w-24 rounded-full" src="https://i.pinimg.com/736x/38/0c/f0/380cf05ee100a065c81a88bc7595990d.jpg" alt="" />
            </figure>

            <nav>
                <ul>
                    <li><a href="">Home</a></li>
                    <li><a href="">Products</a></li>
                    <li><a href="">Prodmotoin</a></li>
                    <a href="">About Us</a>
                    <a href="">Contact Us</a>
                </ul>
            </nav>
            
        </header>
    )
}