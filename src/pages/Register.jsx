import React, { useState } from 'react';
import { FaUser, FaBuilding, FaTools, FaLaptopCode, FaEnvelope, FaLock, FaIdCard, FaPhoneAlt, FaUpload, FaCamera, FaFileAlt, FaFileUpload, FaTrash } from 'react-icons/fa';
import { Link } from 'react-router';

const RegistrationForm = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    role: 'field-staff'
  });
  
  const [profilePhoto, setProfilePhoto] = useState(null);
  const [documents, setDocuments] = useState([]);
  const [photoPreview, setPhotoPreview] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfilePhoto(file);
      const reader = new FileReader();
      reader.onload = () => {
        setPhotoPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const removePhoto = () => {
    setProfilePhoto(null);
    setPhotoPreview(null);
  };

  const handleDocumentsChange = (e) => {
    const files = Array.from(e.target.files);
    setDocuments(prevDocs => [...prevDocs, ...files]);
  };

  const removeDocument = (index) => {
    setDocuments(prevDocs => prevDocs.filter((_, i) => i !== index));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const formDataToSubmit = new FormData();
    
    // Append form fields
    Object.keys(formData).forEach(key => {
      formDataToSubmit.append(key, formData[key]);
    });
    
    // Append photo
    if (profilePhoto) {
      formDataToSubmit.append('profilePhoto', profilePhoto);
    }
    
    // Append documents
    documents.forEach((doc, index) => {
      formDataToSubmit.append(`document_${index}`, doc);
    });
    
    console.log('Form submitted with files');
    // Here you would typically send formDataToSubmit to your backend
  };

  return (
    <div className="min-h-screen bg-red-600 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-4xl overflow-hidden">
        <div className="p-5 sm:p-8">
          <h2 className="text-3xl font-bold text-center text-red-600 mb-6">Registration Form</h2>
          
          <form onSubmit={handleSubmit}>
            <div className="mb-8">
              <h3 className="text-xl font-semibold text-red-600 mb-4">Select Your Role</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <RoleOption 
                  icon={<FaUser className="text-2xl" />} 
                  label="Field Staff" 
                  description="Work directly with customers"
                  value="field-staff"
                  checked={formData.role === 'field-staff'}
                  onChange={handleChange}
                />
                <RoleOption 
                  icon={<FaBuilding className="text-2xl" />} 
                  label="Office Staff" 
                  description="Help operations run smoothly"
                  value="office-staff"
                  checked={formData.role === 'office-staff'}
                  onChange={handleChange}
                />
                <RoleOption 
                  icon={<FaTools className="text-2xl" />} 
                  label="Mechanic" 
                  description="Join our skilled mechanics team"
                  value="mechanic"
                  checked={formData.role === 'mechanic'}
                  onChange={handleChange}
                />
                <RoleOption 
                  icon={<FaLaptopCode className="text-2xl" />} 
                  label="Technical Staff" 
                  description="Solve complex challenges"
                  value="technical-staff"
                  checked={formData.role === 'technical-staff'}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="mb-6">
              <h3 className="text-xl font-semibold text-red-600 mb-4">Personal Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                    <FaUser className="text-red-500" />
                  </div>
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-red-500 focus:border-red-500 block w-full pl-10 p-2.5"
                    placeholder="Full Name"
                    required
                  />
                </div>
                
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                    <FaEnvelope className="text-red-500" />
                  </div>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-red-500 focus:border-red-500 block w-full pl-10 p-2.5"
                    placeholder="Email Address"
                    required
                  />
                </div>
                
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                    <FaPhoneAlt className="text-red-500" />
                  </div>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-red-500 focus:border-red-500 block w-full pl-10 p-2.5"
                    placeholder="Phone Number"
                    required
                  />
                </div>
                
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                    <FaIdCard className="text-red-500" />
                  </div>
                  <input
                    type="text"
                    name="idNumber"
                    className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-red-500 focus:border-red-500 block w-full pl-10 p-2.5"
                    placeholder="ID Number (Optional)"
                  />
                </div>
                
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                    <FaLock className="text-red-500" />
                  </div>
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-red-500 focus:border-red-500 block w-full pl-10 p-2.5"
                    placeholder="Password"
                    required
                  />
                </div>
                
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                    <FaLock className="text-red-500" />
                  </div>
                  <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-red-500 focus:border-red-500 block w-full pl-10 p-2.5"
                    placeholder="Confirm Password"
                    required
                  />
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <h3 className="text-xl font-semibold text-red-600 mb-4">Profile Photo</h3>
                <div className="flex flex-col gap-4">
                  <div className="relative bg-gray-50 border border-gray-300 rounded-lg p-4">
                    <div className="flex items-center gap-4">
                      {/* Preview area */}
                      <div className="w-24 h-24 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden border-2 border-red-300">
                        {photoPreview ? (
                          <img src={photoPreview} alt="Profile Preview" className="h-full w-full object-cover" />
                        ) : (
                          <FaCamera className="text-3xl text-gray-400" />
                        )}
                      </div>
                      
                      {/* Upload controls */}
                      <div className="flex-1">
                        <div className="font-medium text-gray-700 mb-2">Profile Photo</div>
                        {profilePhoto ? (
                          <div className="flex items-center justify-between">
                            <div className="text-sm text-gray-600 truncate max-w-xs">{profilePhoto.name}</div>
                            <button 
                              type="button" 
                              onClick={removePhoto}
                              className="text-red-500 hover:text-red-700 ml-2"
                            >
                              <FaTrash />
                            </button>
                          </div>
                        ) : (
                          <div className="text-sm text-gray-500 mb-2">No file selected</div>
                        )}
                        
                        <label className="inline-flex items-center px-4 py-2 bg-red-600 text-white text-sm font-medium rounded-lg cursor-pointer hover:bg-red-700 transition-colors mt-2">
                          <FaUpload className="mr-2" />
                          Browse Files
                          <input 
                            type="file" 
                            className="hidden" 
                            accept="image/png, image/jpeg, image/jpg"
                            onChange={handlePhotoChange}
                          />
                        </label>
                      </div>
                    </div>
                    <div className="text-xs text-gray-500 mt-3">
                      Supported formats: PNG, JPG or JPEG (Max. 2MB)
                    </div>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="text-xl font-semibold text-red-600 mb-4">Documents</h3>
                <div className="bg-gray-50 border border-gray-300 rounded-lg p-4">
                  <div className="mb-3">
                    <div className="font-medium text-gray-700 mb-2">Upload Documents</div>
                    <div className="text-sm text-gray-500 mb-3">
                      Please upload required documents (resume, certificates, etc.)
                    </div>
                    
                    <label className="flex items-center justify-center w-full h-24 border-2 border-red-300 border-dashed rounded-lg cursor-pointer bg-red-50 hover:bg-red-100">
                      <div className="flex flex-col items-center justify-center py-2 px-4">
                        <FaFileUpload className="w-6 h-6 mb-1 text-red-500" />
                        <p className="text-sm text-center text-gray-700">
                          <span className="font-semibold">Click to upload</span> or drag and drop
                        </p>
                        <p className="text-xs text-gray-500">PDF, DOC, DOCX (Max. 5MB each)</p>
                      </div>
                      <input 
                        type="file" 
                        className="hidden" 
                        accept=".pdf,.doc,.docx"
                        multiple
                        onChange={handleDocumentsChange}
                      />
                    </label>
                  </div>
                  
                  {documents.length > 0 && (
                    <div className="mt-4">
                      <div className="font-medium text-gray-700 mb-2">Uploaded Files</div>
                      <ul className="space-y-2 max-h-40 overflow-y-auto">
                        {documents.map((doc, index) => (
                          <li key={index} className="flex items-center justify-between bg-white p-2 rounded-lg border border-gray-200">
                            <div className="flex items-center overflow-hidden">
                              <FaFileAlt className="text-red-500 mr-2 flex-shrink-0" />
                              <span className="text-sm truncate">{doc.name}</span>
                            </div>
                            <button 
                              type="button" 
                              onClick={() => removeDocument(index)}
                              className="text-red-500 hover:text-red-700 flex-shrink-0 ml-2"
                            >
                              <FaTrash />
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </div>
            
            <div className="flex justify-center mt-8">
              <button
                type="submit"
                className="text-white bg-red-600 hover:bg-red-700 focus:ring-4 focus:ring-red-300 font-medium rounded-lg text-lg px-8 py-3 text-center transition-all duration-300 transform hover:scale-105"
              >
                Register Now
              </button>
            </div>
            
            <div className="text-center mt-4 text-gray-600">
              Already have an account? <Link to={'/auth'} className="text-red-600 hover:underline">Login here</Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

const RoleOption = ({ icon, label, description, value, checked, onChange }) => {
  return (
    <label className={`border-2 rounded-lg p-4 cursor-pointer transition-all duration-300 flex flex-col items-center text-center h-full ${checked ? 'border-red-600 bg-red-50' : 'border-gray-200 hover:border-red-300'}`}>
      <input
        type="radio"
        name="role"
        value={value}
        checked={checked}
        onChange={onChange}
        className="hidden"
      />
      <div className={`text-3xl mb-2 ${checked ? 'text-red-600' : 'text-gray-500'}`}>
        {icon}
      </div>
      <div className={`font-semibold text-lg mb-1 ${checked ? 'text-red-600' : 'text-gray-700'}`}>{label}</div>
      <div className="text-sm text-gray-500">{description}</div>
    </label>
  );
};

export default RegistrationForm;