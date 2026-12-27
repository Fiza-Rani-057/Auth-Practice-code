
import { useAuth } from "../Context/AuthContext.jsx";
import api from "../Service/api";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const { user, setUser } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await api.post("/auth/logout");

      setUser(null);
      navigate("/login");

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-[#080d18] px-4 py-10 text-white">

      {/* Navbar */}
      <nav className="mx-auto flex max-w-5xl items-center justify-between border-b border-white/10 pb-6">

        <h2 className="text-2xl font-bold tracking-wide">
          <span className="text-blue-500">Auth</span> System
        </h2>

        <button
          onClick={handleLogout}
          className="rounded-xl border border-red-500/20 bg-red-500/10 px-5 py-2.5 text-sm font-semibold text-red-400 transition hover:bg-red-500 hover:text-white"
        >
          Logout ↗
        </button>

      </nav>

      {/* Main Content */}
      <main className="mx-auto mt-16 max-w-5xl">

        <div className="mb-10">
          <p className="mb-3 text-sm font-medium uppercase tracking-[3px] text-blue-400">
            Dashboard
          </p>

          <h1 className="text-4xl font-bold sm:text-5xl">
            Welcome back,{" "}
            <span className="text-blue-400">
              {user?.name || "User"}
            </span>
          </h1>

          <p className="mt-3 text-gray-400">
            You are successfully logged in to your account.
          </p>
        </div>

        {/* Profile Card */}
        <div className="grid gap-6 md:grid-cols-2">

          <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-8 shadow-xl shadow-blue-950/20">

            <div className="mb-6 flex items-center gap-4">

              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-500/15 text-2xl font-bold text-blue-400">
                {user?.name?.charAt(0)?.toUpperCase() || "U"}
              </div>

              <div>
                <h2 className="text-xl font-bold">
                  {user?.name || "User"}
                </h2>

                <p className="text-sm text-gray-400">
                  Account Profile
                </p>
              </div>

            </div>

            <div className="space-y-4 border-t border-white/10 pt-6">

              <div>
                <p className="mb-1 text-xs uppercase tracking-wider text-gray-500">
                  Full Name
                </p>
                <p className="font-medium text-gray-200">
                  {user?.name || "Not available"}
                </p>
              </div>

              <div>
                <p className="mb-1 text-xs uppercase tracking-wider text-gray-500">
                  Email Address
                </p>
                <p className="break-all font-medium text-gray-200">
                  {user?.email || "Not available"}
                </p>
              </div>

            </div>

          </div>

          {/* Account Status */}
          <div className="flex flex-col justify-between rounded-3xl border border-white/10 bg-white/[0.04] p-8 shadow-xl shadow-blue-950/20">

            <div>
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-green-500/10 text-2xl text-green-400">
                ✓
              </div>

              <h2 className="text-xl font-bold">
                Account Status
              </h2>

              <p className="mt-2 text-sm leading-6 text-gray-400">
                Your account session is active. You can securely access your dashboard.
              </p>
            </div>

            <div className="mt-8 flex items-center gap-3 rounded-xl border border-green-500/20 bg-green-500/10 p-4">

              <span className="h-2.5 w-2.5 rounded-full bg-green-400"></span>

              <span className="text-sm font-semibold text-green-400">
                Logged In
              </span>

            </div>

          </div>

        </div>

      </main>

    </div>
  );
}

export default Dashboard;
