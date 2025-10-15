import { useState, useEffect } from "react";
import { Form, Button, Input } from 'antd'; 
import { format } from 'date-fns';

const { TextArea } = Input;

const TaskComment = ({ task, onUpdateComments }) => {
  //
  if (!task) return <div>Select a task to view comments</div>;
  
  // Remove local comments state, directly use task.comments from parent component
  const [commentForm] = Form.useForm();

  // Only need to reset form (no need to sync comments since we use task.comments directly)
  useEffect(() => {
    commentForm.resetFields();
  }, [task, commentForm]);

  const onCommentFormSubmit = (values) => {
    const newCommentContent = values.comment?.trim();
    if (!newCommentContent) return;
    
    const newComment = {
      id: Date.now(),
      author: "user", 
      date: format(new Date(), 'MM/dd/yyyy'), 
      content: newCommentContent,
    };
    
    // Calculate new comment list based directly on parent component's original data
    const updatedComments = [newComment, ...(task.comments || [])];
    
    // Only notify parent component to update via callback (no local state in child)
    onUpdateComments?.(task.id, updatedComments);
    
    commentForm.resetFields();
  };

  return (
    <div className="space-y-2 overflow-hidden">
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
      {/* Directly use task.comments from parent component */}
      {(task.comments || []).map((comment) => (
        <div key={comment.id || `comment-${comment.author}-${comment.date}-${comment.content.substring(0, 10)}`}>
          <p>{comment.author} - {comment.date}</p>
          <p>{comment.content}</p>
          <hr />
        </div>
      ))}
    </div>
  );
};

export default TaskComment;
