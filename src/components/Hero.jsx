
function Hero() {
    return(
        <section className="grid grid-cols-2 items-center min-h-screen px-6">
            <div>
                <div>
                    <p className="text-sm">Data Science & AI Student <span className="text-purple-600">• FullStack Developer</span></p>
                    <h1 className="text-5xl font-bold leading-tight">Hi, I'm <span className="text-purple-600">Hamza</span>. I build <span className="text-purple-600">clean</span> web experiences.</h1>
                    <p className="text-sm leading-relaxed">I'm learning software engineering by building real projects. I like turning messy ideas into simple, useful products. </p>
                </div>
                <div className="flex gap-6 mt-6">
                    <button className="cursor-pointer bg-purple-600 rounded-md px-3 py-2 hover:bg-purple-800">Let's Talk</button>
                    <button className="cursor-pointer border-2 border-black hover:bg-purple-200 hover:text-black px-3 py-2 rounded-md">View My Work</button>
                </div>
            </div>
            <div className="flex justify-center">
                <img src="" alt="Portrait of Hamza"></img>
            </div>
        </section>
    );
}

export default Hero;