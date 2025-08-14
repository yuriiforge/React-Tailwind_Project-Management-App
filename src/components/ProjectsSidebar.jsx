import CustomButton from './CustomButton';

const ProjectsSidebar = ({
  onStartAddProject,
  projects,
  onSelectProject,
  selectedProjectId,
}) => {
  return (
    <aside className="w-1/3 px-8 py-16 bg-stone-900 text-stone-50 md:w-72 rounded-r-xl">
      <h2 className="mb-8 font-bold uppercase md:text-xl text-stone-200">
        Your Projects
      </h2>
      <div>
        <CustomButton onClick={onStartAddProject}>+ Add Project</CustomButton>
      </div>
      <ul className="mt-8">
        {projects.map((proj) => {
          let cssClasses =
            'w-full text-left px-2 py-1 rounded-sm my-1 hover:text-stone-400 hover:bg-stone-800 transition-colors';

          if (proj.id === selectedProjectId) {
            cssClasses += ' bg-stone-800 text-stone-200';
          } else {
            cssClasses += ' text-stone-400';
          }

          return (
            <li key={proj.id}>
              <button
                className={cssClasses}
                onClick={() => onSelectProject(proj.id)}
              >
                {proj.title}
              </button>
            </li>
          );
        })}
      </ul>
    </aside>
  );
};

export default ProjectsSidebar;
