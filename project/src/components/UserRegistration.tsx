import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface ArtInterest {
  id: string;
  label: string;
}

const artInterests: ArtInterest[] = [
  { id: 'digital-art', label: 'Digital Art' },
  { id: 'traditional-art', label: 'Traditional Art' },
  { id: 'photography', label: 'Photography' },
  { id: 'sculpture', label: 'Sculpture' },
  { id: 'painting', label: 'Painting' },
  { id: 'illustration', label: 'Illustration' },
  { id: 'animation', label: 'Animation' },
  { id: 'graphic-design', label: 'Graphic Design' },
  { id: 'concept-art', label: 'Concept Art' },
  { id: 'street-art', label: 'Street Art' }
];

const UserRegistration: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    bio: '',
    artLevel: 'beginner',
    interests: [] as string[],
    portfolio: '',
    preferredMedium: '',
    notifications: true,
    profilePicture: null as File | null,
    profilePicturePreview: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleInterestChange = (interestId: string) => {
    setFormData(prev => {
      const interests = prev.interests.includes(interestId)
        ? prev.interests.filter(id => id !== interestId)
        : [...prev.interests, interestId];
      return { ...prev, interests };
    });
  };

  const handleProfilePictureChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData(prev => ({
        ...prev,
        profilePicture: file,
        profilePicturePreview: URL.createObjectURL(file)
      }));
    }
  };

  const handleSocialLogin = (provider: string) => {
    // In a real app, implement OAuth flow
    console.log(`Logging in with ${provider}`);
    navigate('/');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically send the data to your backend
    console.log('Form submitted:', formData);
    // Redirect to home page
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-indigo-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-lg p-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900">Join Our Creative Community</h2>
          <p className="mt-2 text-gray-600">Share your artistic journey with fellow creators</p>
        </div>

        {/* Social Login Buttons */}
        <div className="space-y-3 mb-8">
          <button
            type="button"
            onClick={() => handleSocialLogin('google')}
            className="w-full flex justify-center items-center gap-3 px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500"
          >
            <img src="https://www.google.com/favicon.ico" alt="Google" className="w-5 h-5" />
            Continue with Google
          </button>
          <button
            type="button"
            onClick={() => handleSocialLogin('facebook')}
            className="w-full flex justify-center items-center gap-3 px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500"
          >
            <img src="https://www.facebook.com/favicon.ico" alt="Facebook" className="w-5 h-5" />
            Continue with Facebook
          </button>
        </div>

        <div className="relative mb-8">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-300"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-2 bg-white text-gray-500">Or continue with email</span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Profile Picture */}
          <div className="flex flex-col items-center">
            <div className="relative">
              <div className="w-32 h-32 rounded-full overflow-hidden bg-gray-100">
                {formData.profilePicturePreview ? (
                  <img 
                    src={formData.profilePicturePreview} 
                    alt="Profile Preview" 
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-400">
                    {/* <User size={48} /> */}
                  </div>
                )}
              </div>
              <label 
                htmlFor="profilePicture"
                className="absolute bottom-0 right-0 bg-purple-600 rounded-full p-2 cursor-pointer hover:bg-purple-700"
              >
                {/* <Pen className="w-4 h-4 text-white" /> */}
              </label>
              <input
                type="file"
                id="profilePicture"
                accept="image/*"
                onChange={handleProfilePictureChange}
                className="hidden"
              />
            </div>
            <p className="mt-2 text-sm text-gray-500">Add a profile picture</p>
          </div>

          {/* Basic Information */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <label htmlFor="firstName" className="block text-sm font-medium text-gray-700">First Name</label>
              <input
                type="text"
                name="firstName"
                id="firstName"
                required
                value={formData.firstName}
                onChange={handleInputChange}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-purple-500 focus:ring-purple-500"
              />
            </div>
            <div>
              <label htmlFor="lastName" className="block text-sm font-medium text-gray-700">Last Name</label>
              <input
                type="text"
                name="lastName"
                id="lastName"
                required
                value={formData.lastName}
                onChange={handleInputChange}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-purple-500 focus:ring-purple-500"
              />
            </div>
          </div>

          {/* Email & Password */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
            <input
              type="email"
              name="email"
              id="email"
              required
              value={formData.email}
              onChange={handleInputChange}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-purple-500 focus:ring-purple-500"
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
            <input
              type="password"
              name="password"
              id="password"
              required
              value={formData.password}
              onChange={handleInputChange}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-purple-500 focus:ring-purple-500"
            />
          </div>

          {/* Artist Bio */}
          <div>
            <label htmlFor="bio" className="block text-sm font-medium text-gray-700">Artist Bio</label>
            <textarea
              name="bio"
              id="bio"
              rows={3}
              value={formData.bio}
              onChange={handleInputChange}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-purple-500 focus:ring-purple-500"
              placeholder="Tell us about your artistic journey..."
            />
          </div>

          {/* Art Level */}
          <div>
            <label htmlFor="artLevel" className="block text-sm font-medium text-gray-700">Art Experience Level</label>
            <select
              name="artLevel"
              id="artLevel"
              value={formData.artLevel}
              onChange={handleInputChange}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-purple-500 focus:ring-purple-500"
            >
              <option value="beginner">Beginner</option>
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
              <option value="professional">Professional</option>
            </select>
          </div>

          {/* Art Interests */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Art Interests</label>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {artInterests.map(interest => (
                <div key={interest.id} className="flex items-center">
                  <input
                    type="checkbox"
                    id={interest.id}
                    checked={formData.interests.includes(interest.id)}
                    onChange={() => handleInterestChange(interest.id)}
                    className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
                  />
                  <label htmlFor={interest.id} className="ml-2 text-sm text-gray-700">
                    {interest.label}
                  </label>
                </div>
              ))}
            </div>
          </div>

          {/* Portfolio URL */}
          <div>
            <label htmlFor="portfolio" className="block text-sm font-medium text-gray-700">Portfolio URL (Optional)</label>
            <input
              type="url"
              name="portfolio"
              id="portfolio"
              value={formData.portfolio}
              onChange={handleInputChange}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-purple-500 focus:ring-purple-500"
              placeholder="https://your-portfolio.com"
            />
          </div>

          {/* Preferred Medium */}
          <div>
            <label htmlFor="preferredMedium" className="block text-sm font-medium text-gray-700">Preferred Medium</label>
            <input
              type="text"
              name="preferredMedium"
              id="preferredMedium"
              value={formData.preferredMedium}
              onChange={handleInputChange}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-purple-500 focus:ring-purple-500"
              placeholder="e.g., Watercolor, Digital, Oil paints"
            />
          </div>

          {/* Notification Preferences */}
          <div className="flex items-center">
            <input
              type="checkbox"
              name="notifications"
              id="notifications"
              checked={formData.notifications}
              onChange={(e) => setFormData(prev => ({ ...prev, notifications: e.target.checked }))}
              className="h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"
            />
            <label htmlFor="notifications" className="ml-2 text-sm text-gray-700">
              Receive notifications about new features, events, and community updates
            </label>
          </div>

          {/* Submit Button */}
          <div>
            <button
              type="submit"
              className="w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-purple-600 hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500"
            >
              Create Account
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UserRegistration;
