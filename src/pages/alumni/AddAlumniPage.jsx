import React from 'react';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import Input from '../../components/ui/Input'; // Hamara reusable input

const AddAlumniPage = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = (data) => {
    // Abhi ke liye, hum data ko console par log karenge
    // Jab backend hoga, tab yahan API call jaayegi
    console.log("Form Data Submitted:", data);
    alert("New Alumnus data submitted! Check the console.");
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Add Distinguished Alumnus</h1>
      
      <form onSubmit={handleSubmit(onSubmit)} className="bg-white p-8 rounded-lg shadow-md">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Form Fields */}
          <Input 
            label="Name"
            name="name"
            register={register}
            errors={errors}
            placeholder="Enter the full name"
            validation={{ required: "Name is required" }}
          />
          <Input 
            label="Graduation Year"
            name="graduationYear"
            type="number"
            register={register}
            errors={errors}
            placeholder="Enter a graduation year"
            validation={{ required: "Graduation year is required" }}
          />
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700">About</label>
            <textarea 
                {...register("about")}
                rows="3"
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500 sm:text-sm"
                placeholder="Enter a brief bio"
            ></textarea>
          </div>
           <Input 
            label="Department"
            name="department"
            register={register}
            errors={errors}
            placeholder="e.g., Computer Science"
            validation={{ required: "Department is required" }}
          />
          <Input 
            label="Current Job"
            name="currentJob"
            register={register}
            errors={errors}
            placeholder="Enter company name & position"
          />
           <div className="md:col-span-2">
             <label className="block text-sm font-medium text-gray-700">Achievements</label>
            <textarea 
                {...register("achievements")}
                rows="3"
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-teal-500 focus:border-teal-500 sm:text-sm"
                placeholder="Enter an award / achievement"
            ></textarea>
          </div>
           {/* Photo Upload */}
          <div className="md:col-span-2">
             <label className="block text-sm font-medium text-gray-700">Upload a photo</label>
             <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
                <div className="space-y-1 text-center">
                    <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true"><path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"></path></svg>
                    <p className="text-sm text-gray-600">Click or drag and drop to upload</p>
                </div>
             </div>
          </div>
        </div>

        {/* Form Actions */}
        <div className="flex justify-end gap-4 mt-8">
          <Link to="/alumni" className="px-6 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50">
            Cancel
          </Link>
          <button type="submit" className="px-6 py-2 bg-teal-600 text-white rounded-md text-sm font-medium hover:bg-teal-700">
            Submit
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddAlumniPage;