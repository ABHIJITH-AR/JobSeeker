import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  ShieldCheck,
  UserRound,
} from 'lucide-react';
import Logo from '../components/Logo';
import { Field, Input } from '../components/FormField';
import useLocations from '../hooks/useLocations';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { getErrorMessage } from '../services/api';
import { dashboardPath } from '../utils/format';

const initialForm = {
  name: '',
  email: '',
  phone: '',
  password: '',
  confirmPassword: '',
  companyName: '',
  companyEmail: '',
  contactNumber: '',
  website: '',
  state: '',
  district: '',
  city: '',
};

export default function Register() {
  const { user, register } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const { states, districtsFor, citiesFor, loading: locationsLoading } = useLocations();

  // /access വഴി വരുമ്പോൾ role മുൻകൂട്ടി സെറ്റ് ആയിരിക്കും, അത് മാറ്റാൻ പറ്റില്ല
  const presetRole = searchParams.get('role');
  const lockedRole = presetRole === 'jobseeker' || presetRole === 'employer' ? presetRole : null;

  const [role, setRole] = useState(lockedRole || 'jobseeker');
  const [form, setForm] = useState(initialForm);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (user) return <Navigate to={dashboardPath(user.role)} replace />;
  // Admin അക്കൗണ്ട് ഓൺലൈനിൽ ഉണ്ടാക്കാൻ പറ്റില്ല
  if (presetRole === 'admin') return <Navigate to="/login?role=admin" replace />;

  const update = (key, value) => {
    setForm((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: '' }));
    setFormError('');
  };

  const switchRole = (nextRole) => {
    setRole(nextRole);
    setErrors({});
    setFormError('');
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim() || form.name.trim().length < 2) next.name = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = 'Please enter a valid email address.';
    if (!/^[6-9]\d{9}$/.test(form.phone.trim())) next.phone = 'Enter a valid 10 digit Indian mobile number.';
    if (role === 'employer' && !form.companyName.trim()) next.companyName = 'Company name is required.';
    if (form.website.trim() && !/^https?:\/\/.+/i.test(form.website.trim())) next.website = 'Website must start with http:// or https://';
    if (form.password.length < 8) next.password = 'Password must be at least 8 characters.';
    else if (!/^(?=.*[A-Za-z])(?=.*\d)/.test(form.password)) next.password = 'Use at least one letter and one number.';
    if (form.confirmPassword !== form.password) next.confirmPassword = 'Passwords do not match.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    setFormError('');
    try {
      const payload = {
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        password: form.password,
