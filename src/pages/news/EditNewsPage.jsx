import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { newsData } from '../../data/_news'; // Dummy data import
import Input from '../../components/ui/Input';
import RichTextEditor from '../../components/ui/RichTextEditor';

const EditNewsPage = () => {
  const navigate = useNavigate();
  const { newsId } = useParams(); // URL se article ki ID nikalne ke liye

  // Dummy data se us particular article ko dhoondhna
  const articleToEdit = newsData.find(article => article.id == newsId);

  const { register, handleSubmit, control, formState: { errors } } = useForm({
    // Sabse important: form ko article ke data se pre-fill karna
    defaultValues: articleToEdit
  });

  const onSubmit = (data) => {
    console.log("Updated News Article Data:", data);
    alert("Article updated successfully! Check the console.");
    navigate('/news'); // Form submit hone ke baad wapas news list par bhej do
  };

  // Agar URL mein galat ID ho toh
  if (!articleToEdit) {
    return (
      <div className="text-center p-8">
        <h1 className="text-2xl font-bold">Article Not Found!</h1>
        <Link to="/news" className="text-teal-600 hover:underline mt-4 inline-block">Go back to News List</Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Edit Article</h1>
          <p className="mt-1 text-gray-500">Update the details of the article.</p>
        </div>
        <div className="flex gap-4 mt-4 sm:mt-0">
          <Link to="/news" className="px-4 py-2 border rounded-md text-sm font-medium hover:bg-gray-50">Cancel</Link>
          <button type="submit" className="px-4 py-2 bg-teal-600 text-white rounded-md text-sm font-medium hover:bg-teal-700">
            Save Changes
          </button>
        </div>
      </div>

      {/* Responsive Two-Column Layout (same as Add page) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column (Main Content) */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <Input label="Article Title" name="title" register={register} errors={errors} validation={{ required: "Title is required" }} />
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <label className="block text-sm font-medium text-gray-700 mb-2">Content</label>
            <Controller name="content" control={control} rules={{ required: 'Content is required' }} render={({ field }) => <RichTextEditor {...field} />} />
            {errors.content && <p className="mt-1 text-xs text-red-600">{errors.content.message}</p>}
          </div>
        </div>

        {/* Right Column (Metadata & Publishing) */}
        <div className="lg:col-span-1">
          <div className="bg-white p-6 rounded-lg shadow-sm space-y-6">
            <div>
              <label htmlFor="status" className="block text-sm font-medium text-gray-700">Status</label>
              <select {...register("status")} id="status" className="mt-1 block w-full border border-gray-300 rounded-md py-2 px-3">
                <option>Draft</option>
                <option>Published</option>
              </select>
            </div>
            <div>
              <label htmlFor="category" className="block text-sm font-medium text-gray-700">Category</label>
              <select {...register("category")} id="category" className="mt-1 block w-full border border-gray-300 rounded-md py-2 px-3">
                <option>Campus News</option>
                <option>Alumni Achievements</option>
                <option>Events</option>
              </select>
            </div>
            {/* Featured Image placeholder can be improved later */}
          </div>
        </div>
      </div>
    </form>
  );
};

export default EditNewsPage;