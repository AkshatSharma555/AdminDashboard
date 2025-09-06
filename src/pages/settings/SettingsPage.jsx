import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import Input from '../../components/ui/Input';
import ToggleSwitch from '../../components/ui/ToggleSwitch';

// --- Profile Settings Tab ---
const ProfileSettings = () => {
    const { register, handleSubmit, formState: { errors } } = useForm({
        defaultValues: { name: 'Admin User', email: 'admin@example.com' }
    });
    const onSubmit = (data) => alert(JSON.stringify(data));

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <div className="space-y-4">
                <Input label="Full Name" name="name" register={register} errors={errors} validation={{ required: "Name is required" }} />
                <Input label="Email Address" name="email" register={register} errors={errors} readOnly className="bg-gray-100" />
            </div>
            <div className="mt-6">
                <button type="submit" className="px-4 py-2 bg-teal-600 text-white rounded-md">Save Changes</button>
            </div>
        </form>
    );
};

// --- Security Settings Tab ---
const SecuritySettings = () => {
    const { register, handleSubmit, formState: { errors }, watch } = useForm();
    const onSubmit = (data) => alert("Password changed successfully!");
    const newPassword = watch("newPassword", "");

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <div className="space-y-4 max-w-md">
                <Input label="Current Password" name="currentPassword" type="password" register={register} errors={errors} validation={{ required: "Current password is required" }} />
                <Input label="New Password" name="newPassword" type="password" register={register} errors={errors} validation={{ required: "New password is required", minLength: { value: 8, message: "Password must be at least 8 characters" } }} />
                <Input label="Confirm New Password" name="confirmPassword" type="password" register={register} errors={errors} validation={{ required: "Please confirm your password", validate: value => value === newPassword || "Passwords do not match" }} />
            </div>
            <div className="mt-6">
                <button type="submit" className="px-4 py-2 bg-teal-600 text-white rounded-md">Update Password</button>
            </div>
        </form>
    );
};

// --- Portal Settings Tab ---
const PortalSettings = () => {
    const [registrationsEnabled, setRegistrationsEnabled] = useState(true);
    const [approvalRequired, setApprovalRequired] = useState(true);
    const [forumEnabled, setForumEnabled] = useState(true);

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center p-4 border rounded-md">
                <div>
                    <h4 className="font-semibold">Enable New Alumni Registrations</h4>
                    <p className="text-sm text-gray-500">Allow new users to register on the alumni portal.</p>
                </div>
                <ToggleSwitch enabled={registrationsEnabled} setEnabled={setRegistrationsEnabled} />
            </div>
            <div className="flex justify-between items-center p-4 border rounded-md">
                <div>
                    <h4 className="font-semibold">Require Admin Approval for New Members</h4>
                    <p className="text-sm text-gray-500">If enabled, new registrations will go to the approval queue.</p>
                </div>
                <ToggleSwitch enabled={approvalRequired} setEnabled={setApprovalRequired} />
            </div>
            <div className="flex justify-between items-center p-4 border rounded-md">
                <div>
                    <h4 className="font-semibold">Enable Forum</h4>
                    <p className="text-sm text-gray-500">Turn the entire community discussion forum on or off.</p>
                </div>
                <ToggleSwitch enabled={forumEnabled} setEnabled={setForumEnabled} />
            </div>
             <div className="mt-6">
                <button className="px-4 py-2 bg-teal-600 text-white rounded-md">Save Portal Settings</button>
            </div>
        </div>
    );
};


const SettingsPage = () => {
    const [activeTab, setActiveTab] = useState('profile');

    const tabs = [
        { id: 'profile', label: 'Profile' },
        { id: 'security', label: 'Security' },
        { id: 'portal', label: 'Portal Settings' },
    ];
    
    const tabStyle = "px-4 py-2 text-sm font-medium rounded-md transition-colors";
    const activeTabStyle = "bg-teal-100 text-teal-700";
    const inactiveTabStyle = "text-gray-600 hover:bg-gray-100";

    return (
        <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-6">Settings</h1>
            
            <div className="flex flex-col md:flex-row gap-8">
                {/* Left Side: Tabs */}
                <div className="flex md:flex-col gap-2">
                    {tabs.map(tab => (
                        <button 
                            key={tab.id} 
                            onClick={() => setActiveTab(tab.id)}
                            className={`${tabStyle} ${activeTab === tab.id ? activeTabStyle : inactiveTabStyle}`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* Right Side: Content */}
                <div className="flex-grow bg-white p-6 rounded-lg shadow-sm border">
                    {activeTab === 'profile' && <ProfileSettings />}
                    {activeTab === 'security' && <SecuritySettings />}
                    {activeTab === 'portal' && <PortalSettings />}
                </div>
            </div>
        </div>
    );
};

export default SettingsPage;