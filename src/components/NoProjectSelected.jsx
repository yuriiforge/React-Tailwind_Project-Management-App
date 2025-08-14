import noProjectImage from '../assets/no-projects.png';
import CustomButton from './CustomButton';

const NoProjectSelected = ({ onStartAddProject }) => {
  return (
    <div className="mt-2 text-center w-2/3">
      <img
        src={noProjectImage}
        alt="An empty tasks list"
        className="w-16 h-16 object-contain mx-auto"
      />
      <h2 className="text-xl font-bold text-stone-500 my-4">
        No Project Selected
      </h2>
      <p className="text-stone-400 mb-4">
        Select a project or get started with a new one
      </p>
      <p className="mt-8">
        <CustomButton onClick={onStartAddProject}>+ Add Project</CustomButton>
      </p>
    </div>
  );
};

export default NoProjectSelected;
