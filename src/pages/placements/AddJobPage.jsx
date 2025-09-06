import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import Input from '../../components/ui/Input';
import RichTextEditor from '../../components/ui/RichTextEditor';

const AddJobPage = () => {
  const navigate = useNavigate();
  const { register, handleSubmit, control, formState: { errors } } = useForm({
    defaultValues: {
      title: '',
      company: '',
      location: '',
      description: '',
      status: 'Active',
      type: 'Full-time',
      salary: '',
      experienceLevel: '0-2 Years',
    }
  });

  const onSubmit = (data) => {
    console.log("New Job Data:", { ...data, id: Date.now() }); // new ID generate ki
    alert("New job posted successfully! Check the console.");
    navigate('/placements/manage');
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Post a New Job</h1>
          <p className="mt-1 text-gray-500">Fill in the details for the new job opening.</p>
        </div>
        <div className="flex gap-4 mt-4 sm:mt-0">
          <Link to="/placements/manage" className="px-4 py-2 border rounded-md text-sm font-medium hover:bg-gray-50">Cancel</Link>
          <button type="submit" className="px-4 py-2 bg-teal-600 text-white rounded-md text-sm font-medium hover:bg-teal-700">Post Job</button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <Input label="Job Title" name="title" register={register} errors={errors} validation={{ required: "Job title is required" }} />
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <label className="block text-sm font-medium text-gray-700 mb-2">Job Description</label>
            <Controller name="description" control={control} render={({ field }) => <RichTextEditor {...field} />} />
          </div>
        </div>

        {/* Right Column */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <h3 className="text-lg font-semibold mb-4">Job Attributes</h3>
            <div className="space-y-4">
              <Input label="Company Name" name="company" register={register} errors={errors} validation={{ required: "Company is required" }} />
              <Input label="Location" name="location" register={register} errors={errors} validation={{ required: "Location is required" }} />
              <div>
                <label className="block text-sm font-medium text-gray-700">Status</label>
                <select {...register("status")} className="mt-1 block w-full border border-gray-300 rounded-md py-2 px-3">
                  <option>Active</option>
                  <option>Closed</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Job Type</label>
                <select {...register("type")} className="mt-1 block w-full border border-gray-300 rounded-md py-2 px-3">
                  <option>Full-time</option>
                  <option>Internship</option>
                </select>
              </div>
              <Input label="Salary / CTC" name="salary" register={register} errors={errors} />
              <Input label="Experience Level" name="experienceLevel" register={register} errors={errors} />
              <Input label="Application Deadline" name="applicationDeadline" type="date" register={register} errors={errors} />
            </div>
          </div>
        </div>
      </div>
    </form>
  );
};

export default AddJobPage;