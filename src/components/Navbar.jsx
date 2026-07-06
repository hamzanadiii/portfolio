
function Navbar() {
    return(
        <nav className="flex justify-between items-center py-3 px-6 bg-mist-900 shadow-lg">
            <div className="py-3 ml-2 font-bold">
                <a className="text-2xl" href="#">H<span className="text-purple-500">.</span ></a>
            </div>
            <div>
                <ul className="flex gap-6 px-6">
                    <li><a className="hover:underline hover:text-purple-600" href="#about">About Me</a></li>
                    <li><a className="hover:underline hover:text-purple-600" href="#skills">Skills</a></li>
                    <li><a className="hover:underline hover:text-purple-600" href="#projects">Projects</a></li>
                </ul>
            </div>
            <div>
                <a className="bg-purple-600 rounded-md px-3 py-2 hover:bg-purple-800 shadow-lg" href="#contact">Contact Me</a>
            </div>
        </nav>
    );
}

export default Navbar;