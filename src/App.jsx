import { useState } from 'react';

import NoProjectSelected from './components/NoProjectSelected';
import ProjectsSidebar from './components/ProjectsSidebar';
import NewProject from './components/NewProject';

function App() {
  const [projectsState, setProjectsState] = useState({
    selectedProject: undefined,
    projects: [],
  });

  const handleStartAddProject = () => {
    setProjectsState((prevProjectsState) => {
      return {
        ...prevProjectsState,
        selectedProject: null,
      };
    });
  };

  const handleAddProject = (projectData) => {
    setProjectsState((prevProjectsState) => {
      const newProject = {
        id: Math.random(),
        ...projectData,
      };
      return {
        ...prevProjectsState,
        selectedProject: undefined,
        projects: [...prevProjectsState.projects, newProject],
      };
    });
  };

  const handleCancelAddPropject = () => {
    setProjectsState((prevProjectsState) => {
      return {
        ...prevProjectsState,
        selectedProject: undefined,
      };
    });
  };

  return (
    <main className="h-screen my-8 flex gap-8">
      <ProjectsSidebar
        onStartAddProject={handleStartAddProject}
        projects={projectsState.projects}
      />
      {projectsState.selectedProject === null ? (
        <NewProject
          onAdd={handleAddProject}
          onCancel={handleCancelAddPropject}
        />
      ) : (
        <NoProjectSelected onStartAddProject={handleStartAddProject} />
      )}
    </main>
  );
}

export default App;
