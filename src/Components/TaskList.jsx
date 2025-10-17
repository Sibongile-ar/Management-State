import React from 'react';

export default function TaskList({ tasks }) {
  return (
    <ul>
      {tasks && tasks.length > 0 ? (
        tasks.map((task, index) => <li key={index}>{task.text}</li>)
      ) : (
        <li>No tasks yet</li>
      )}
    </ul>
  );
}
