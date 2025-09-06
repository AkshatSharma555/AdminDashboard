import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import Input from '../../components/ui/Input';
import RichTextEditor from '../../components/ui/RichTextEditor';

const AddNewsPage = () => {
  const navigate = useNavigate();
  const { register, handleSubmit, control, formState: { errors } } = useForm({
    defaultValues: {
      title: '',
      content: '',
      category: 'Campus News',
      status: 'Draft',
    }
  });

  const onSubmit = (data) => {
    console.log("News Article Data (with Tiptap):", data);
    alert("New article submitted! Check the console.");
    navigate('/news');
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Add New Article</h1>
          <p className="mt-1 text-gray-500">Create and publish a new article for the alumni.</p>
        </div>
        <div className="flex gap-4 mt-4 sm:mt-0">
          <Link to="/news" className="px-4 py-2 border rounded-md text-sm font-medium hover:bg-gray-50">Cancel</Link>
          <button type="submit" className="px-4 py-2 bg-teal-600 text-white rounded-md text-sm font-medium hover:bg-teal-700">Publish Article</button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column (Main Content) */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <Input label="Article Title" name="title" register={register} errors={errors} placeholder="Enter a catchy title" validation={{ required: "Title is required" }} />
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm">
            {/* YEH LINE THEEK KAR DI GAYI HAI */}
            <label className="block text-sm font-medium text-gray-700 mb-2">Content</label>
            <Controller
              name="content"
              control={control}
              rules={{ required: 'Content is required' }}
              render={({ field }) => <RichTextEditor {...field} />}
            />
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
            <div>
              <label className="block text-sm font-medium text-gray-700">Featured Image</label>
              <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
                <div className="space-y-1 text-center">
                  <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true"><path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path></svg>
                  <p className="text-sm text-gray-600">Click to upload</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
};

export default AddNewsPage;