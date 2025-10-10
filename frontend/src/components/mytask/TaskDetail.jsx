const DetailItem = ({ label, value }) => (
  <div>
    <p className="font-bold">{label}: </p>
    <p>{value}</p>
  </div>
);

const TaskDetail = ({ task }) => {
  const { priority, status, dateAdded, deadline, participants } = task?.details || {};
  
  const detailItems = [
    { id: 'description', label: 'Description', value: task?.description },
    { id: 'priority', label: 'Priority', value: priority },
    { id: 'status', label: 'Status', value: status },
    { id: 'dateAdded', label: 'Date added', value: dateAdded },
    { id: 'deadline', label: 'Deadline', value: deadline },
    { id: 'participants', label: 'Participants', value: participants },
  ];

  return (
    <div className="space-y-1 overflow-hidden">
      {detailItems.map((item) => (
        <DetailItem 
          key={item.id}  // 使用唯一id作为key，而非索引
          label={item.label} 
          value={item.value} 
        />
      ))}
    </div>
  );
};

export default TaskDetail;
