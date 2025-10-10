const DetailItem = ({ label, value }) => (
  <div>
    <p className="font-bold">{label}: </p>
    <p>{value}</p>
  </div>
);

//
const TaskDetail = ({ task }) => {
  //
  if (!task) return <div>Select a task to view details</div>;
  //
  const { priority, status, dateAdded, deadline, participants } = task.details;
  const detailItems = [
    { label: 'Description', value: task.description },
    { label: 'Priority', value: priority },
    { label: 'Status', value: status },
    { label: 'Date added', value: dateAdded },
    { label: 'Deadline', value: deadline },
    { label: 'Participants', value: participants },
  ];
  //
  return (
    <div className="space-y-1">
      {detailItems.map((item, index) => (
        <DetailItem 
          key={index} 
          label={item.label} 
          value={item.value} 
        />
      ))}
      {/* <button className="bg-green-600 text-white px-4 py-2 rounded mr-2 mt-2">
        Become a participant
      </button>
      <button className="bg-red-600 text-white px-4 py-2 rounded mt-2">
        Close task
      </button> */}
    </div>
  );
};

export default TaskDetail