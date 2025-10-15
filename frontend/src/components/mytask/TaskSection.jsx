
//
const TaskCard = ({ task, onCardClick, isActive }) => {
  return (
    <div
      className={`
        task-box
        ${isActive ? 'active-box' : ''}
      `}
      onClick={() => onCardClick(task.id)}
    >
      <h3 className="font-bold">{task.title}</h3>
    </div>
  );
};

const TaskSection = () => {

}

export {TaskCard}