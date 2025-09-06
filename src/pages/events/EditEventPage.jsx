import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { eventsData } from '../../data/_events';
import Input from '../../components/ui/Input';
import RichTextEditor from '../../components/ui/RichTextEditor';

const EditEventPage = () => {
  const navigate = useNavigate();
  const { eventId } = useParams();
  const eventToEdit = eventsData.find(e => e.id == eventId);

  const { register, handleSubmit, control, formState: { errors } } = useForm({
    defaultValues: eventToEdit
  });

  const onSubmit = (data) => {
    console.log("Updated Event Data:", data);
    alert("Event updated successfully! Check the console.");
    navigate('/events');
  };

  if (!eventToEdit) {
    return <div className="text-center p-8"><h1>Event not found!</h1></div>;
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Edit Event</h1>
          <p className="mt-1 text-gray-500">Update the details for this event.</p>
        </div>
        <div className="flex gap-4 mt-4 sm:mt-0">
          <Link to="/events" className="px-4 py-2 border rounded-md text-sm font-medium hover:bg-gray-50">Cancel</Link>
          <button type="submit" className="px-4 py-2 bg-teal-600 text-white rounded-md text-sm font-medium hover:bg-teal-700">Save Changes</button>
        </div>
      </div>
      {/* Form layout is exactly the same as Add page */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <Input label="Event Title" name="title" register={register} errors={errors} validation={{ required: "Title is required" }} />
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
            <Controller name="description" control={control} render={({ field }) => <RichTextEditor {...field} />} />
          </div>
        </div>
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h3 className="text-lg font-semibold mb-4">Event Details</h3>
            <div className="space-y-4">
              <Input label="Date" name="date" type="date" register={register} errors={errors} validation={{ required: "Date is required" }} />
              <Input label="Duration" name="duration" register={register} errors={errors} />
              <Input label="Venue" name="venue" register={register} errors={errors} validation={{ required: "Venue is required" }} />
              <div>
                <label className="block text-sm font-medium text-gray-700">Event Type</label>
                <select {...register("type")} className="mt-1 block w-full border border-gray-300 rounded-md py-2 px-3"><option>Meetup</option><option>Webinar</option><option>Workshop</option><option>Festival</option><option>Competition</option><option>Ceremony</option></select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Status</label>
                <select {...register("status")} className="mt-1 block w-full border border-gray-300 rounded-md py-2 px-3"><option>Pending</option><option>Approved</option><option>Rejected</option><option>Past</option></select>
              </div>
            </div>
          </div>
        </div>
      </div>
    </form>
  );
};

export default EditEventPage;