// src/components/shared/EditGalleryModal.jsx
import React from 'react';
import { useForm, useFieldArray, Controller } from 'react-hook-form';
import { Dialog, Transition } from '@headlessui/react';
import { Fragment } from 'react';
import Input from '../ui/Input';

const EditGalleryModal = ({ isOpen, onClose, onSave, gallery }) => {
    const { register, control, handleSubmit, formState: { errors } } = useForm({
        defaultValues: gallery || { title: '', description: '', year: new Date().getFullYear(), eventType: '', images: [{ original: '', thumbnail: '' }] }
    });
    
    // Image fields ko dynamically manage karne ke liye
    const { fields, append, remove } = useFieldArray({
        control,
        name: "images"
    });

    return (
        <Transition appear show={isOpen} as={Fragment}>
            <Dialog as="div" className="relative z-10" onClose={onClose}>
                <div className="fixed inset-0 bg-black bg-opacity-30" />
                <div className="fixed inset-0 overflow-y-auto"><div className="flex min-h-full items-center justify-center p-4">
                    <Dialog.Panel className="w-full max-w-2xl p-6 bg-white rounded-2xl shadow-xl">
                        <Dialog.Title className="text-xl font-bold text-gray-900">{gallery?.id ? 'Edit Gallery' : 'Add New Gallery'}</Dialog.Title>
                        <form onSubmit={handleSubmit(onSave)} className="mt-4 space-y-4">
                            <Input label="Title" name="title" register={register} errors={errors} validation={{ required: "Title is required" }} />
                            <div>
                                <label className="text-sm">Description</label>
                                <textarea {...register("description")} rows="3" className="mt-1 w-full border border-gray-300 rounded-md px-3 py-2"></textarea>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <Input label="Year" name="year" type="number" register={register} errors={errors} validation={{ required: "Year is required" }} />
                                <Input label="Event Type" name="eventType" register={register} errors={errors} validation={{ required: "Event type is required" }} />
                            </div>
                            <hr/>
                            <h4 className="font-semibold">Images</h4>
                            <div className="space-y-3 max-h-60 overflow-y-auto pr-2">
                            {fields.map((item, index) => (
                                <div key={item.id} className="flex items-end gap-2">
                                    <div className="flex-grow grid grid-cols-2 gap-2">
                                        <Input label={`Image ${index + 1} URL`} name={`images.${index}.original`} register={register} errors={errors} placeholder="Full image URL" />
                                        <Input label={`Thumbnail ${index + 1} URL`} name={`images.${index}.thumbnail`} register={register} errors={errors} placeholder="Thumbnail URL" />
                                    </div>
                                    <button type="button" onClick={() => remove(index)} className="px-3 py-2 bg-red-100 text-red-600 rounded-md text-sm">Remove</button>
                                </div>
                            ))}
                            </div>
                            <button type="button" onClick={() => append({ original: '', thumbnail: '' })} className="px-4 py-2 bg-blue-100 text-blue-700 rounded-md text-sm">Add Image Field</button>
                            <div className="mt-6 flex justify-end gap-4">
                                <button type="button" onClick={onClose} className="px-4 py-2 border rounded-md text-sm">Cancel</button>
                                <button type="submit" className="px-4 py-2 bg-teal-600 text-white rounded-md text-sm">Save Gallery</button>
                            </div>
                        </form>
                    </Dialog.Panel>
                </div></div>
            </Dialog>
        </Transition>
    );
};
export default EditGalleryModal;