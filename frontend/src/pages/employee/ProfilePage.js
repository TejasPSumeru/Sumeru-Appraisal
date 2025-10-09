import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './ProfilePage.css';

const ProfilePage = () => {
  const navigate = useNavigate();
  const [profileData, setProfileData] = useState({
    // Personal Information
    name: 'ABC',
    dateOfBirth: '',
    gender: '',
    bloodGroup: '',
    phoneNumber: '',
    personalEmail: 'abc@company.com',
    address: '',
    emergencyContact: '',
    profileImage: '',
    
    // Work Information
    employeeId: 'EMP001',
    hireDate: '',
    department: 'IT',
    position: 'Junior Web Developer',
    workLocation: '',
    managerId: '',
    employmentType: '',
    probationMonths: '',
    
    // Identity & Statutory
    pan: '',
    aadhaar: '',
    uan: '',
    passportNumber: '',
    passportExpiry: '',
    highestQualification: '',
    
    // Bank Details
    bankAccount: '',
    bankName: '',
    ifsc: '',
    
    // System Access
    systemRole: 'Employee',
    active: true,
    
    // Legacy fields for compatibility
    email: 'abc@company.com',
    phone: '',
    joiningDate: '',
    dateOfBirth: '',
    
    // Education details (additional)
    degree: '',
    university: '',
    graduationYear: '',
    cgpa: '',
    additionalEducation: ''
  });

  // Define fields that employees cannot edit (HR-only fields)
  const hrOnlyFields = [
    'employeeId', 'hireDate', 'department', 'position', 'workLocation', 
    'managerId', 'employmentType', 'probationMonths', 'systemRole', 
    'active', 'personalEmail', 'pan', 'aadhaar', 'uan', 'bankAccount', 
    'bankName', 'ifsc'
  ];

  const [isEditing, setIsEditing] = useState(false);

  // Helper function to check if a field is editable by employee
  const isFieldEditable = (fieldName) => {
    return !hrOnlyFields.includes(fieldName);
  };

  // Helper function to get field restriction message
  const getFieldRestrictionMessage = (fieldName) => {
    const restrictionMessages = {
      'employeeId': 'Employee ID is managed by HR',
      'hireDate': 'Hire date is managed by HR',
      'department': 'Department assignment is managed by HR',
      'position': 'Position is managed by HR',
      'workLocation': 'Work location is managed by HR',
      'managerId': 'Manager assignment is managed by HR',
      'employmentType': 'Employment type is managed by HR',
      'probationMonths': 'Probation period is managed by HR',
      'systemRole': 'System role is managed by HR',
      'active': 'Account status is managed by HR',
      'personalEmail': 'Email is managed by HR',
      'pan': 'PAN details are managed by HR',
      'aadhaar': 'Aadhaar details are managed by HR',
      'uan': 'UAN is managed by HR',
      'bankAccount': 'Bank account details are managed by HR',
      'bankName': 'Bank details are managed by HR',
      'ifsc': 'Bank details are managed by HR'
    };
    return restrictionMessages[fieldName] || 'This field is managed by HR';
  };

  // Load profile data from localStorage on component mount
  useEffect(() => {
    const savedProfile = localStorage.getItem('employeeProfile');
    if (savedProfile) {
      setProfileData(JSON.parse(savedProfile));
    }
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProfileData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setProfileData(prev => ({
          ...prev,
          profileImage: event.target.result
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    // Save profile data to localStorage
    localStorage.setItem('employeeProfile', JSON.stringify(profileData));
    setIsEditing(false);
    alert('Profile updated successfully!');
  };

  const handleCancel = () => {
    // Reload original data
    const savedProfile = localStorage.getItem('employeeProfile');
    if (savedProfile) {
      setProfileData(JSON.parse(savedProfile));
    }
    setIsEditing(false);
  };

  const handleBack = () => {
    // Prefer real browser back navigation
    const fromAppraisal = localStorage.getItem('fromAppraisal');
    if (fromAppraisal) {
      localStorage.removeItem('fromAppraisal');
    }

    if (window.history && window.history.length > 2) {
      navigate(-1);
      return;
    }

    // Fallbacks if no history
    if (fromAppraisal === 'true') {
      navigate('/employee/dashboard/appraisal');
    } else {
      navigate('/employee/dashboard');
    }
  };

  return (
    <div className="profile-page">
      <div className="profile-header">
        <button className="back-btn" onClick={handleBack}>
          ← Back
        </button>
        <h1>Employee Profile</h1>
        <div className="profile-actions">
          {!isEditing ? (
            <button className="edit-btn" onClick={() => setIsEditing(true)}>
              Edit Profile
            </button>
          ) : (
            <div className="edit-actions">
              <button className="save-btn" onClick={handleSave}>
                Save Changes
              </button>
              <button className="cancel-btn" onClick={handleCancel}>
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="profile-content">
        {isEditing && (
          <div className="edit-notice">
            <div className="notice-icon">ℹ️</div>
            <div className="notice-content">
              <strong>Note:</strong> Some fields are managed by HR and cannot be edited. 
              Contact your HR department if you need to update restricted information.
            </div>
          </div>
        )}
        
        <div className="profile-section">
          <h2>Profile Image</h2>
          <div className="image-upload-section">
            <div className="current-image">
              {profileData.profileImage ? (
                <img 
                  src={profileData.profileImage} 
                  alt="Profile" 
                  className="profile-image"
                />
              ) : (
                <div className="image-placeholder">
                  <span>No Image</span>
                </div>
              )}
            </div>
            <div className="image-upload-controls">
              <input
                type="file"
                id="profileImage"
                accept="image/*"
                onChange={handleImageUpload}
                disabled={!isEditing}
                style={{ display: 'none' }}
              />
              <label 
                htmlFor="profileImage" 
                className={`upload-btn ${!isEditing ? 'disabled' : ''}`}
              >
                {profileData.profileImage ? 'Change Image' : 'Upload Image'}
              </label>
              {profileData.profileImage && isEditing && (
                <button 
                  className="remove-image-btn"
                  onClick={() => setProfileData(prev => ({ ...prev, profileImage: '' }))}
                >
                  Remove Image
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="profile-section">
          <h2>Personal Information</h2>
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="employeeId">Employee ID</label>
              <input
                type="text"
                id="employeeId"
                name="employeeId"
                value={profileData.employeeId}
                onChange={handleInputChange}
                disabled={true}
                className="readonly-field"
                title={getFieldRestrictionMessage('employeeId')}
              />
            </div>

            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={profileData.name}
                onChange={handleInputChange}
                disabled={!isEditing}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="personalEmail">Email</label>
              <input
                type="email"
                id="personalEmail"
                name="personalEmail"
                value={profileData.personalEmail}
                disabled={true}
                className="readonly-field"
                title={getFieldRestrictionMessage('personalEmail')}
              />
            </div>

            <div className="form-group">
              <label htmlFor="phoneNumber">Phone Number</label>
              <input
                type="tel"
                id="phoneNumber"
                name="phoneNumber"
                value={profileData.phoneNumber}
                onChange={handleInputChange}
                disabled={!isEditing}
                placeholder="Enter phone number"
              />
            </div>

            <div className="form-group">
              <label htmlFor="dateOfBirth">Date of Birth</label>
              <input
                type="date"
                id="dateOfBirth"
                name="dateOfBirth"
                value={profileData.dateOfBirth}
                onChange={handleInputChange}
                disabled={!isEditing}
              />
            </div>

            <div className="form-group">
              <label htmlFor="bloodGroup">Blood Group</label>
              <select
                id="bloodGroup"
                name="bloodGroup"
                value={profileData.bloodGroup}
                onChange={handleInputChange}
                disabled={!isEditing}
              >
                <option value="">Select Blood Group</option>
                <option value="A+">A+</option>
                <option value="A-">A-</option>
                <option value="B+">B+</option>
                <option value="B-">B-</option>
                <option value="AB+">AB+</option>
                <option value="AB-">AB-</option>
                <option value="O+">O+</option>
                <option value="O-">O-</option>
              </select>
            </div>
          </div>
        </div>

        <div className="profile-section">
          <h2>Work Information</h2>
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="department">Department</label>
              <input
                type="text"
                id="department"
                name="department"
                value={profileData.department}
                onChange={handleInputChange}
                disabled={true}
                className="readonly-field"
                title={getFieldRestrictionMessage('department')}
              />
            </div>

            <div className="form-group">
              <label htmlFor="position">Position</label>
              <input
                type="text"
                id="position"
                name="position"
                value={profileData.position}
                onChange={handleInputChange}
                disabled={true}
                className="readonly-field"
                title={getFieldRestrictionMessage('position')}
              />
            </div>

            <div className="form-group">
              <label htmlFor="hireDate">Hire Date</label>
              <input
                type="date"
                id="hireDate"
                name="hireDate"
                value={profileData.hireDate}
                onChange={handleInputChange}
                disabled={true}
                className="readonly-field"
                title={getFieldRestrictionMessage('hireDate')}
              />
            </div>

            <div className="form-group">
              <label htmlFor="workLocation">Work Location</label>
              <input
                type="text"
                id="workLocation"
                name="workLocation"
                value={profileData.workLocation}
                onChange={handleInputChange}
                disabled={true}
                className="readonly-field"
                title={getFieldRestrictionMessage('workLocation')}
              />
            </div>

            <div className="form-group">
              <label htmlFor="employmentType">Employment Type</label>
              <input
                type="text"
                id="employmentType"
                name="employmentType"
                value={profileData.employmentType}
                onChange={handleInputChange}
                disabled={true}
                className="readonly-field"
                title={getFieldRestrictionMessage('employmentType')}
              />
            </div>

            <div className="form-group">
              <label htmlFor="probationMonths">Probation Period (Months)</label>
              <input
                type="number"
                id="probationMonths"
                name="probationMonths"
                value={profileData.probationMonths}
                onChange={handleInputChange}
                disabled={true}
                className="readonly-field"
                title={getFieldRestrictionMessage('probationMonths')}
              />
            </div>
          </div>
        </div>

        <div className="profile-section hr-managed-section">
          <h2>HR-Managed Information <span className="section-badge">View Only</span></h2>
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="pan">PAN Number</label>
              <input
                type="text"
                id="pan"
                name="pan"
                value={profileData.pan}
                onChange={handleInputChange}
                disabled={true}
                className="readonly-field"
                title={getFieldRestrictionMessage('pan')}
                placeholder="Not provided"
              />
            </div>

            <div className="form-group">
              <label htmlFor="aadhaar">Aadhaar Number</label>
              <input
                type="text"
                id="aadhaar"
                name="aadhaar"
                value={profileData.aadhaar}
                onChange={handleInputChange}
                disabled={true}
                className="readonly-field"
                title={getFieldRestrictionMessage('aadhaar')}
                placeholder="Not provided"
              />
            </div>

            <div className="form-group">
              <label htmlFor="uan">UAN Number</label>
              <input
                type="text"
                id="uan"
                name="uan"
                value={profileData.uan}
                onChange={handleInputChange}
                disabled={true}
                className="readonly-field"
                title={getFieldRestrictionMessage('uan')}
                placeholder="Not provided"
              />
            </div>

            <div className="form-group">
              <label htmlFor="passportNumber">Passport Number</label>
              <input
                type="text"
                id="passportNumber"
                name="passportNumber"
                value={profileData.passportNumber}
                onChange={handleInputChange}
                disabled={!isEditing}
                placeholder="Enter passport number"
              />
            </div>

            <div className="form-group">
              <label htmlFor="passportExpiry">Passport Expiry Date</label>
              <input
                type="date"
                id="passportExpiry"
                name="passportExpiry"
                value={profileData.passportExpiry}
                onChange={handleInputChange}
                disabled={!isEditing}
              />
            </div>

            <div className="form-group">
              <label htmlFor="bankAccount">Bank Account Number</label>
              <input
                type="text"
                id="bankAccount"
                name="bankAccount"
                value={profileData.bankAccount}
                onChange={handleInputChange}
                disabled={true}
                className="readonly-field"
                title={getFieldRestrictionMessage('bankAccount')}
                placeholder="Not provided"
              />
            </div>

            <div className="form-group">
              <label htmlFor="bankName">Bank Name</label>
              <input
                type="text"
                id="bankName"
                name="bankName"
                value={profileData.bankName}
                onChange={handleInputChange}
                disabled={true}
                className="readonly-field"
                title={getFieldRestrictionMessage('bankName')}
                placeholder="Not provided"
              />
            </div>

            <div className="form-group">
              <label htmlFor="ifsc">IFSC Code</label>
              <input
                type="text"
                id="ifsc"
                name="ifsc"
                value={profileData.ifsc}
                onChange={handleInputChange}
                disabled={true}
                className="readonly-field"
                title={getFieldRestrictionMessage('ifsc')}
                placeholder="Not provided"
              />
            </div>
          </div>
        </div>

        <div className="profile-section">
          <h2>Contact Information</h2>
          <div className="form-grid">
            <div className="form-group full-width">
              <label htmlFor="address">Address</label>
              <textarea
                id="address"
                name="address"
                value={profileData.address}
                onChange={handleInputChange}
                disabled={!isEditing}
                placeholder="Enter your address"
                rows="3"
              />
            </div>

            <div className="form-group">
              <label htmlFor="emergencyContact">Emergency Contact</label>
              <input
                type="tel"
                id="emergencyContact"
                name="emergencyContact"
                value={profileData.emergencyContact}
                onChange={handleInputChange}
                disabled={!isEditing}
                placeholder="Emergency contact number"
              />
            </div>
          </div>
        </div>

        <div className="profile-section">
          <h2>Education Details</h2>
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="highestQualification">Highest Qualification</label>
              <select
                id="highestQualification"
                name="highestQualification"
                value={profileData.highestQualification}
                onChange={handleInputChange}
                disabled={!isEditing}
              >
                <option value="">Select Qualification</option>
                <option value="high-school">High School</option>
                <option value="diploma">Diploma</option>
                <option value="bachelor">Bachelor's Degree</option>
                <option value="master">Master's Degree</option>
                <option value="phd">PhD</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="degree">Degree/Field of Study</label>
              <input
                type="text"
                id="degree"
                name="degree"
                value={profileData.degree}
                onChange={handleInputChange}
                disabled={!isEditing}
                placeholder="e.g., Computer Science, Engineering"
              />
            </div>

            <div className="form-group">
              <label htmlFor="university">University/Institution</label>
              <input
                type="text"
                id="university"
                name="university"
                value={profileData.university}
                onChange={handleInputChange}
                disabled={!isEditing}
                placeholder="University or Institution name"
              />
            </div>

            <div className="form-group">
              <label htmlFor="graduationYear">Graduation Year</label>
              <input
                type="number"
                id="graduationYear"
                name="graduationYear"
                value={profileData.graduationYear}
                onChange={handleInputChange}
                disabled={!isEditing}
                placeholder="e.g., 2020"
                min="1950"
                max="2030"
              />
            </div>

            <div className="form-group">
              <label htmlFor="cgpa">CGPA/GPA</label>
              <input
                type="text"
                id="cgpa"
                name="cgpa"
                value={profileData.cgpa}
                onChange={handleInputChange}
                disabled={!isEditing}
                placeholder="e.g., 3.5/4.0 or 8.5/10"
              />
            </div>

            <div className="form-group full-width">
              <label htmlFor="additionalEducation">Additional Education/Certifications</label>
              <textarea
                id="additionalEducation"
                name="additionalEducation"
                value={profileData.additionalEducation}
                onChange={handleInputChange}
                disabled={!isEditing}
                placeholder="List any additional certifications, courses, or training"
                rows="3"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
