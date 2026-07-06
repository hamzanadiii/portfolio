

function ProjectCard({title, description, stack, image, links}) {
    return (
        <div>
            <div>
                {/* pic of the project and when you click go to github project*/}
                <a href={links}>
                    <img src={image} alt={title}></img>
                </a>
            </div>
            <div>
                {/* title and description */}
                <h3>{title}</h3>
                <p>{description}</p>
            </div>
            <div>
                {/* stack icons*/}
                {stack}
            </div>
        </div>
    );
}

export default ProjectCard;