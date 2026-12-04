import { Link, Navigate, useParams } from 'react-router-dom';
import { Building2, ShieldCheck, UserRound } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { dashboardPath } from '../utils/format';

export const ROLE_OPTIONS = {
  jobseeker: {
    label: 'Job Seeker',
    description: 'Find private and government jobs across India.',
    icon: UserRound,
    canRegister: true,
  },
  employer: {
    label: 'Employer',
    description: 'Post jobs and review applicants for your company.',
    icon: Building2,
    canRegister: true,
  },
  admin: {
    label: 'Admin',
    description: 'Manage users, employers, jobs and approvals.',
    icon: ShieldCheck,
    canRegister: false,
  },
};

export default function Access() {
  const { role } = useParams();
  const { user } = useAuth();

  if (user) return <Navigate to={dashboardPath(user.role)} replace />;

  // /access → മൂന്ന് role കാർഡുകൾ
  if (!role) {
    return (
      <section className="container-page py-16">
        <h1 className="text-center text-3xl font-extrabold text-ink">Choose your account type</h1>
        <div className="mx-auto mt-10 grid max-w-4xl gap-5 md:grid-cols-3">
          {Object.entries(ROLE_OPTIONS).map(([key, info]) => {
            const Icon = info.icon;
            return (
              <Link
                key={key}
                to={`/access/${key}`}
                className="rounded-xl border border-line bg-white p-6 shadow-card transition hover:shadow-cardHover"
              >
                <Icon className="h-8 w-8 text-brand" />
                <h2 className="mt-4 text-lg font-bold text-ink">{info.label}</h2>
                <p className="mt-1 text-sm text-muted">{info.description}</p>
              </Link>
            );
          })}
        </div>
      </section>
    );
  }

  // /access/:role → Login / പുതിയ അക്കൗണ്ട്
  const info = ROLE_OPTIONS[role];
  if (!info) return <Navigate to="/access" replace />;
  const Icon = info.icon;

  return (
    <section className="container-page flex min-h-[calc(100vh-4rem)] items-center justify-center py-16">
      <div className="w-full max-w-sm rounded-xl border border-line bg-white p-8 text-center shadow-card">
        <Icon className="mx-auto h-10 w-10 text-brand" />
        <h1 className="mt-4 text-2xl font-bold text-ink">{info.label}</h1>
        <p className="mt-1 text-sm text-muted">{info.description}</p>

        <div className="mt-8 space-y-3">
          <Link to={`/login?role=${role}`} className="btn-primary w-full">
            Login
          </Link>
          {info.canRegister && (
            <Link to={`/register?role=${role}`} className="btn-outline w-full">
              പുതിയ അക്കൗണ്ട് ഉണ്ടാക്കുക
            </Link>
          )}
        </div>

        {!info.canRegister && (
          <p className="mt-6 text-xs text-muted">
            Admin അക്കൗണ്ട് ഓൺലൈനിൽ ഉണ്ടാക്കാൻ പറ്റില്ല. ഇത് സിസ്റ്റം അഡ്മിൻ മാത്രമാണ് സൃഷ്ടിക്കുന്നത്.
          </p>
        )}
      </div>
    </section>
  );
}
