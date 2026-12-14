import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Trash2 } from 'lucide-react';
import { useAuth } from '../hooks/useAuth.js';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import { updateProfile, changePassword, deleteAccount } from '../services/userService.js';
import Input from '../components/ui/Input.jsx';
import Button from '../components/ui/Button.jsx';
import Modal from '../components/ui/Modal.jsx';

const SettingsPage = () => {
  useDocumentTitle('Settings');
  const { user, updateUserInContext, logout } = useAuth();
  const navigate = useNavigate();

  const [profileForm, setProfileForm] = useState({
    name: user?.name || '',
    targetRole: user?.targetRole || '',
  });
  const [isSavingProfile, setIsSavingProfile] = useState(false);

  const [passwordForm, setPasswordForm] = useState({ currentPassword: '', newPassword: '' });
  const [isSavingPassword, setIsSavingPassword] = useState(false);

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setIsSavingProfile(true);
    try {
      const updated = await updateProfile(profileForm);
      updateUserInContext(updated);
      toast.success('Profile updated');
    } catch (error) {
      toast.error(error.message || 'Failed to update profile');
    } finally {
      setIsSavingProfile(false);
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    if (passwordForm.newPassword.length < 8) {
      toast.error('New password must be at least 8 characters');
      return;
    }
    setIsSavingPassword(true);
    try {
      await changePassword(passwordForm);
      setPasswordForm({ currentPassword: '', newPassword: '' });
      toast.success('Password changed');
    } catch (error) {
      toast.error(error.message || 'Failed to change password');
    } finally {
      setIsSavingPassword(false);
    }
  };

  const handleDeleteAccount = async () => {
    setIsDeleting(true);
    try {
      await deleteAccount();
      toast.success('Account deleted');
      await logout();
      navigate('/');
    } catch (error) {
      toast.error(error.message || 'Failed to delete account');
      setIsDeleting(false);
    }
  };

  return (
    <div className="max-w-2xl space-y-8">
      <div>
        <h1 className="font-display font-semibold text-2xl text-ink-50 mb-1">Settings</h1>
        <p className="text-sm text-ink-400">Manage your profile, password, and account.</p>
      </div>

      <form onSubmit={handleProfileSubmit} className="glass-card p-6 space-y-5">
        <h2 className="font-display font-semibold text-ink-50">Profile</h2>
        <Input
          id="name"
          label="Full name"
          value={profileForm.name}
          onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
        />
        <Input
          id="targetRole"
          label="Target role"
          placeholder="e.g. Backend Developer"
          value={profileForm.targetRole}
          onChange={(e) => setProfileForm({ ...profileForm, targetRole: e.target.value })}
        />
        <Button type="submit" variant="primary" isLoading={isSavingProfile}>
          Save changes
        </Button>
      </form>

      <form onSubmit={handlePasswordSubmit} className="glass-card p-6 space-y-5">
        <h2 className="font-display font-semibold text-ink-50">Change password</h2>
        <Input
          id="currentPassword"
          label="Current password"
          type="password"
          value={passwordForm.currentPassword}
          onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
        />
        <Input
          id="newPassword"
          label="New password"
          type="password"
          value={passwordForm.newPassword}
          onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
        />
        <Button type="submit" variant="primary" isLoading={isSavingPassword}>
          Update password
        </Button>
      </form>

      <div className="glass-card p-6 border-rose-400/20">
        <h2 className="font-display font-semibold text-ink-50 mb-2">Danger zone</h2>
        <p className="text-sm text-ink-400 mb-5">
          Deleting your account permanently removes your resume, interview history, and reports. This cannot be undone.
        </p>
        <Button variant="danger" onClick={() => setShowDeleteModal(true)}>
          <Trash2 className="w-4 h-4" />
          Delete account
        </Button>
      </div>

      <Modal isOpen={showDeleteModal} onClose={() => setShowDeleteModal(false)} title="Delete your account?">
        <p className="text-sm text-ink-400 mb-6">
          This will permanently delete your account, resume, and all interview history. This action cannot be undone.
        </p>
        <div className="flex gap-3">
          <Button variant="danger" onClick={handleDeleteAccount} isLoading={isDeleting} className="flex-1">
            Yes, delete everything
          </Button>
          <Button variant="secondary" onClick={() => setShowDeleteModal(false)} className="flex-1">
            Cancel
          </Button>
        </div>
      </Modal>
    </div>
  );
};

export default SettingsPage;
