import { Link } from "react-router-dom";
import { Code2, GraduationCap, Presentation, ArrowRight } from "lucide-react";

const JoinPage = () => {
  return (
    <div className="min-h-[calc(100vh-56px)] bg-gradient-to-b from-[#f5f4ff] to-white">

      {/* Main Content */}
      <div className="mx-auto flex max-w-4xl flex-col items-center px-5 pb-16 pt-12">

        {/* Logo */}
        <div className="mb-6 flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-gradient-to-br from-violet-500 to-indigo-600 text-white">
            <Code2 size={16} />
          </div>

          <span className="text-sm font-bold text-slate-900">
            CodzSkill <span className="text-violet-600">Labs</span>
          </span>
        </div>

        {/* Heading */}
        <h1 className="text-center text-2xl font-extrabold text-slate-900">
          Join CodzSkill Labs
        </h1>

        <p className="mt-2 text-center text-xs text-slate-600">
          Create your account and start your learning or training journey.
        </p>

        {/* Registration Cards */}
        <div className="mt-9 grid w-full max-w-2xl grid-cols-1 gap-5 sm:grid-cols-2">

          {/* Learner Card */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-violet-100 text-violet-600">
              <GraduationCap size={27} />
            </div>

            <h2 className="mt-4 text-center text-sm font-bold text-slate-900">
              I'm a Learner
            </h2>

            <p className="mt-2 min-h-8 text-center text-[11px] leading-4 text-slate-600">
              Learn new skills, join live classes, work on projects and get
              certified.
            </p>

            <Link
              to="/register"
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-violet-600 to-indigo-600 py-2.5 text-[11px] font-semibold text-white shadow-md transition hover:opacity-90"
            >
              Register as Learner
              <ArrowRight size={13} />
            </Link>
          </div>

          {/* Trainer Card */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
              <Presentation size={27} />
            </div>

            <h2 className="mt-4 text-center text-sm font-bold text-slate-900">
              I'm a Trainer
            </h2>

            <p className="mt-2 min-h-8 text-center text-[11px] leading-4 text-slate-600">
              Teach, create courses, run cohorts and grow your earnings.
            </p>

            <Link
              to="/trainer-apply"
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg border border-slate-300 py-2.5 text-[11px] font-semibold text-slate-900 transition hover:border-violet-500 hover:bg-violet-50"
            >
              Register as Trainer
              <ArrowRight size={13} />
            </Link>
          </div>

        </div>

        {/* Login Link */}
        <p className="mt-6 text-center text-[11px] text-slate-600">
          Already have an account?{" "}
          <Link to="/login" className="font-semibold text-violet-600 hover:underline">
            Sign in here
          </Link>
        </p>

      </div>
    </div>
  );
};

export default JoinPage;