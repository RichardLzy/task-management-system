import { useState, useEffect } from "react";
import { Form, Button, Input } from 'antd'; 
import { format } from 'date-fns';

const { TextArea } = Input;

// Accept onUpdateComments callback as a prop
const TaskComment = ({ task, onUpdateComments }) => {
  if (!task) return <div>Select a task to view comments</div>;
  
  // Initialize comments state
  const [comments, setComments] = useState(task.comments);
  const [commentForm] = Form.useForm();

  // Key: Reset comments when task changes
  useEffect(() => {
    setComments(task.comments);
    commentForm.resetFields();
  }, [task, commentForm]);

  const onCommentFormSubmit = (values) => {
    const newCommentContent = values.comment;
    if (!newCommentContent.trim()) return;
    
    // Generate new comment (add id for uniqueness)
    const newComment = {
      id: Date.now(), // Add unique id to avoid using index as key
      author: "user", 
      date: format(new Date(), 'MM/dd/yyyy'), 
      content: newCommentContent,
    };
    
    // 1. Update local comments list
    const updatedComments = [newComment, ...comments];
    setComments(updatedComments);
    
    // 2. Key: Update original task data in parent component via callback
    onUpdateComments(task.id, updatedComments);
    
    // Reset form
    commentForm.resetFields();
  };

  return (
    <div className="space-y-2">
      <Form
        form={commentForm}
        onFinish={onCommentFormSubmit}
      >
        <Form.Item name="comment">
          <TextArea 
            placeholder="Enter your comment here."
            rows={3}
          />
        </Form.Item>
        <Form.Item className="text-right">
          <Button type="primary" htmlType="submit">Post Comment</Button>
        </Form.Item>
      </Form>
      
      <h3 className="font-bold">Comments: </h3>
      {/* Use comment.id as key to avoid index-related issues */}
      {comments.map((comment) => (
        <div key={comment.id || Date.now() + comment.content}>
          <p>{comment.author} - {comment.date}</p>
          <p>{comment.content}</p>
          <hr></hr>
        </div>
      ))}
    </div>
  );
};

export default TaskComment;
    