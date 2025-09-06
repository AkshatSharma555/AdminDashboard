import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { forumThreadsData } from '../../data/_forumThreads';
import { forumRepliesData } from '../../data/_forumReplies';
import ReplyCard from '../../components/shared/forum/ReplyCard';
import Badge from '../../components/ui/Badge';
import Breadcrumb from '../../components/ui/Breadcrumb'; // <-- Change 1: Breadcrumb import kiya

const ThreadDetailsPage = () => {
  const { threadId } = useParams();
  const [thread, setThread] = useState(null);
  const [replies, setReplies] = useState([]);
  const [newReply, setNewReply] = useState('');

  useEffect(() => {
    const currentThread = forumThreadsData.find(t => t.id == threadId);
    if (currentThread) {
      setThread(currentThread);
      setReplies(forumRepliesData[threadId] || []);
    }
  }, [threadId]);

  const handleDeleteReply = (replyId) => {
    if (window.confirm('Are you sure you want to delete this reply?')) {
        setReplies(currentReplies => currentReplies.filter(r => r.id !== replyId));
        console.log(`Deleted reply with ID: ${replyId}`);
    }
  };

  const handlePostReply = () => {
    if (newReply.trim() === '') return;
    const replyObject = {
        id: Date.now(),
        author: 'Admin',
        date: new Date().toISOString(),
        content: newReply,
    };
    setReplies(currentReplies => [...currentReplies, replyObject]);
    setNewReply('');
  };

  if (!thread) {
    return <div className="p-8 text-center"><h1>Thread not found!</h1></div>;
  }
  
  // Change 2: Breadcrumbs ke liye dynamic data banaya
  const breadcrumbs = [
      { name: 'Forum Dashboard', path: '/forum' },
      { name: 'Manage Threads', path: '/forum/threads' },
      { name: thread.title }, // Current page ka path nahi hota
  ];

  return (
    <div>
      {/* Change 3: Back button ko Breadcrumb component se replace kiya */}
      <div className="mb-6">
        <Breadcrumb crumbs={breadcrumbs} />
      </div>
      
      <div className="bg-white p-6 rounded-lg shadow-md mb-8">
        <div className="flex justify-between items-start">
            <h1 className="text-3xl font-bold text-gray-800">{thread.title}</h1>
            {thread.isLocked && <Badge color="gray">Locked</Badge>}
        </div>
        <p className="text-sm text-gray-500 mt-2">
          Posted by <span className="font-semibold">{thread.author}</span> on {new Date(thread.date).toLocaleDateString()}
        </p>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold text-gray-800 border-b pb-4">{replies.length} Replies</h2>
        <div>
            {replies.map(reply => (
                <ReplyCard key={reply.id} reply={reply} onDelete={handleDeleteReply} />
            ))}
        </div>
      </div>
      
      <div className="bg-white p-6 rounded-lg shadow-md mt-8">
        <h3 className="text-lg font-semibold text-gray-800">Post a Reply (as Admin)</h3>
        <textarea
            value={newReply}
            onChange={(e) => setNewReply(e.target.value)}
            rows="4"
            className="mt-2 w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-teal-500"
            placeholder="Type your reply here..."
        ></textarea>
        <div className="flex justify-end mt-4">
            <button onClick={handlePostReply} className="px-6 py-2 bg-teal-600 text-white rounded-md font-semibold hover:bg-teal-700">
                Post Reply
            </button>
        </div>
      </div>
    </div>
  );
};

export default ThreadDetailsPage;