import React from 'react';
import { useForm } from 'react-hook-form';
import { Link, useParams, useNavigate } from 'react-router-dom';
import Input from '../../components/ui/Input';
import { alumniData } from '../../data/_alumni'; // Dummy data import

const EditAlumniPage = () => {
  const { alumnusId } = useParams(); // URL se ID nikalne ke liye
  const navigate = useNavigate(); // Form submit ke baad wapas jaane ke liye

  // Dummy data se us particular alumnus ko dhoondhna
  // Note: '==' use kiya hai kyunki URL se ID string mein aati hai
  const alumnusToEdit = alumniData.find(a => a.id == alumnusId);

  const { register, handleSubmit, formState: { errors } } = useForm({
    // Yeh sabse important part hai - form ko default values dena
    defaultValues: alumnusToEdit 
  });

  const onSubmit = (data) => {
    console.log("Updated Data:", data);
    alert("Alumnus data updated! Check the console.");
    navigate('/alumni'); // Wapas alumni list page par bhej do
  };

  // Agar galat ID se page khule toh message dikhao
  if (!alumnusToEdit) {
    return <div className="text-center p-8">Alumnus not found!</div>;
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Edit Alumnus Details</h1>
      
      {/* Form bilkul 'Add' jaisa hi hai */}
      <form onSubmit={handleSubmit(onSubmit)} className="bg-white p-8 rounded-lg shadow-md">
         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Input 
            label="Name"
            name="name"
            register={register}
            errors={errors}
            validation={{ required: "Name is required" }}
          />
          <Input 
            label="Graduation Year"
            name="graduationYear"
            type="number"
            register={register}
            errors={errors}
            validation={{ required: "Graduation year is required" }}
          />
           <Input 
            label="Department"
            name="department"
            register={register}
            errors={errors}
            validation={{ required: "Department is required" }}
          />
          <Input 
            label="Current Job"
            name="currentJob"
            register={register}
            errors={errors}
          />
        </div>
        <div className="flex justify-end gap-4 mt-8">
          <Link to="/alumni" className="px-6 py-2 border rounded-md text-sm hover:bg-gray-50">
            Cancel
          </Link>
          <button type="submit" className="px-6 py-2 bg-teal-600 text-white rounded-md text-sm hover:bg-teal-700">
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditAlumniPage;