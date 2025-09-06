import React, { useState } from 'react';
import ContentBlock from '../../components/shared/ContentBlock';
import { PencilIcon, CheckIcon, XMarkIcon } from '@heroicons/react/24/outline';

// Dummy content jo pehli baar page par dikhega
const initialContent = {
  vision: "To create a vibrant and engaged global community of alumni, fostering lifelong connections and supporting the continued excellence of our institution.",
  mission: "Our mission is to connect alumni to the university and to each other, to provide valued services to members, and to support the university's mission of teaching, research, and service. We encourage alumni to stay connected, get involved, and give back.",
  directorMessage: "Dear Alumni,\n\nIt is with immense pride that I welcome you to our digital home. You are the torchbearers of our institution's legacy, and your achievements are a source of constant inspiration for our current students. \n\nThis portal is a bridge to reconnect you with your alma mater and with friends who shared in your journey. We look forward to your active participation. \n\nWarm regards,\nDr. Anjali Sharma\nDirector"
};

const VisionPage = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [content, setContent] = useState(initialContent);
  const [originalContent, setOriginalContent] = useState(initialContent); // Cancel ke liye

  const handleEdit = () => {
    setOriginalContent(content); // Edit shuru karne se pehle current state save kar lo
    setIsEditing(true);
  };

  const handleSave = () => {
    console.log("Saving new content:", content);
    // Yahan API call jaayegi backend mein data save karne ke liye
    setIsEditing(false);
    // originalContent ko bhi update kar do taaki agli baar cancel sahi se kaam kare
    setOriginalContent(content); 
    alert("Content saved successfully!");
  };

  const handleCancel = () => {
    setContent(originalContent); // Purana content wapas daal do
    setIsEditing(false);
  };

  const handleContentChange = (e) => {
    const { name, value } = e.target;
    setContent(prevContent => ({
      ...prevContent,
      [name]: value,
    }));
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Our Vision & Mission</h1>
        <div>
          {isEditing ? (
            <div className="flex gap-4">
              <button onClick={handleSave} className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700">
                <CheckIcon className="w-5 h-5" />
                <span>Save Changes</span>
              </button>
              <button onClick={handleCancel} className="flex items-center gap-2 px-4 py-2 bg-gray-500 text-white rounded-md hover:bg-gray-600">
                <XMarkIcon className="w-5 h-5" />
                <span>Cancel</span>
              </button>
            </div>
          ) : (
            <button onClick={handleEdit} className="flex items-center gap-2 px-4 py-2 bg-teal-600 text-white rounded-md hover:bg-teal-700">
              <PencilIcon className="w-5 h-5" />
              <span>Edit Content</span>
            </button>
          )}
        </div>
      </div>

      <div className="space-y-6">
        <ContentBlock 
          title="Our Vision"
          name="vision"
          content={content.vision}
          isEditing={isEditing}
          onChange={handleContentChange}
        />
        <ContentBlock
          title="Our Mission"
          name="mission"
          content={content.mission}
          isEditing={isEditing}
          onChange={handleContentChange}
        />
        <ContentBlock
          title="Message from the Director"
          name="directorMessage"
          content={content.directorMessage}
          isEditing={isEditing}
          onChange={handleContentChange}
        />
      </div>
    </div>
  );
};

export default VisionPage;