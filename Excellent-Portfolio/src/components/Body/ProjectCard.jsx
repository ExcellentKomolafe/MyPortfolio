function ProjectCard({imgURL, des, desTitle, Link}) {
  return(
    <div id="projects" className="w-fit lg:w-1/2  mx-auto py-2">
        <img src={imgURL} alt="project image" className="w-9/10 mx-auto rounded-t-xl"/>
        <div className=" mx-auto rounded-b-2xl py-4 font-sans pl-2 w-9/10 shadow-2xl">
          <h2 className="text-2xl my-2">{desTitle}</h2>
          <p className="des">{des}</p>
          <button className="my-2 bg-slate-800 text-white p-2 rounded-xl">{Link}</button>
        </div>
    </div>
  );
};

export default ProjectCard;