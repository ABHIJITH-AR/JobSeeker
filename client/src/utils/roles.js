export const ROLE_OPTIONS = {
  jobseeker: {
    label: 'Job Seeker',
    description: 'Find private and government jobs across India.',
    canRegister: true,
  },
  employer: {
    label: 'Employer',
    description: 'Post jobs and review applicants for your company.',
    canRegister: true,
  },
  admin: {
    label: 'Admin',
    description: 'Manage users, employers, jobs and approvals.',
    canRegister: false,
  },
};
