import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { jobsData } from '../../data/_jobs';
import Input from '../../components/ui/Input';
import RichTextEditor from '../../components/ui/RichTextEditor';

const EditJobPage = () => {
  const navigate = useNavigate();
  const { jobId } = useParams();
  const jobToEdit = jobsData.find(j => j.id == jobId);

  const { register, handleSubmit, control, formState: { errors } } = useForm({
    defaultValues: jobToEdit, // Form ko data se pre-fill kiya
  });

  const onSubmit = (data) => {
    console.log("Updated Job Data:", data);
    alert("Job updated successfully! Check the console.");
    navigate('/placements/manage');
  };

  if (!jobToEdit) {
    return <div className="text-center p-8"><h1>Job not found!</h1></div>;
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Edit Job Posting</h1>
          <p className="mt-1 text-gray-500">Update the details for this job opening.</p>
        </div>
        <div className="flex gap-4 mt-4 sm:mt-0">
          <Link to="/placements/manage" className="px-4 py-2 border rounded-md text-sm font-medium hover:bg-gray-50">Cancel</Link>
          <button type="submit" className="px-4 py-2 bg-teal-600 text-white rounded-md text-sm font-medium hover:bg-teal-700">Save Changes</button>
        </div>
      </div>

      {/* Form layout is exactly the same */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <Input label="Job Title" name="title" register={register} errors={errors} validation={{ required: "Job title is required" }} />
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <label className="block text-sm font-medium text-gray-700 mb-2">Job Description</label>
            <Controller name="description" control={control} render={({ field }) => <RichTextEditor {...field} />} />
          </div>
        </div>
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

export default EditJobPage;