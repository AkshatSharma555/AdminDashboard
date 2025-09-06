import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import Input from '../../components/ui/Input';
import RichTextEditor from '../../components/ui/RichTextEditor';

const AddEventPage = () => {
  const navigate = useNavigate();
  const { register, handleSubmit, control, formState: { errors } } = useForm({
    defaultValues: {
      title: '',
      description: '',
      status: 'Pending',
      type: 'Meetup',
    }
  });

  const onSubmit = (data) => {
    console.log("New Event Data:", { ...data, id: Date.now() });
    alert("New event created! Check the console.");
    navigate('/events');
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Create New Event</h1>
          <p className="mt-1 text-gray-500">Fill in the details to create a new event.</p>
        </div>
        <div className="flex gap-4 mt-4 sm:mt-0">
          <Link to="/events" className="px-4 py-2 border rounded-md text-sm font-medium hover:bg-gray-50">Cancel</Link>
          <button type="submit" className="px-4 py-2 bg-teal-600 text-white rounded-md text-sm font-medium hover:bg-teal-700">Create Event</button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <Input label="Event Title" name="title" register={register} errors={errors} validation={{ required: "Title is required" }} />
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
            <Controller name="description" control={control} render={({ field }) => <RichTextEditor {...field} />} />
          </div>
        </div>

        {/* Right Column */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h3 className="text-lg font-semibold mb-4">Event Details</h3>
            <div className="space-y-4">
              <Input label="Date" name="date" type="date" register={register} errors={errors} validation={{ required: "Date is required" }} />
              <Input label="Duration" name="duration" register={register} errors={errors} placeholder="e.g., 3 hrs, 2 days" />
              <Input label="Venue" name="venue" register={register} errors={errors} placeholder="e.g., Campus Auditorium or Online" validation={{ required: "Venue is required" }} />
              <div>
                <label className="block text-sm font-medium text-gray-700">Event Type</label>
                <select {...register("type")} className="mt-1 block w-full border border-gray-300 rounded-md py-2 px-3">
                  <option>Meetup</option>
                  <option>Webinar</option>
                  <option>Workshop</option>
                  <option>Festival</option>
                  <option>Competition</option>
                  <option>Ceremony</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Status</label>
                <select {...register("status")} className="mt-1 block w-full border border-gray-300 rounded-md py-2 px-3">
                  <option>Pending</option>
                  <option>Approved</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
};

export default AddEventPage;