import Layout from "@/components/Layout";
import CategoryCard from "@/components/CategoryCard";
import SummaryCard from "@/components/SummaryCard";
import { useState, useEffect } from "react";
import { getDashboardSummary } from "@/lib/firebase";

const categories = [
  {
    icon: "👥",
    title: "Workforce and Staff Structure",
    description: "Manage organizational hierarchy and staff details",
    href: "/workforce",
  },
  {
    icon: "📋",
    title: "Recruitment and Integration",
    description: "Hiring and onboarding processes",
    href: "/recruitment",
  },
  {
    icon: "📅",
    title: "Attendance & Absenteeism",
    description: "Track attendance and leave management",
    href: "/attendance",
  },
  {
    icon: "⏱️",
    title: "Hours and Performance",
    description: "Work hours and performance metrics",
    href: "/performance",
  },
  {
    icon: "📊",
    title: "Turnover and Mobility",
    description: "Employee transfers and turnover analysis",
    href: "/turnover",
  },
  {
    icon: "⚠️",
    title: "Incidents / Discipline",
    description: "Incident reports and disciplinary actions",
    href: "/incidents",
  },
  {
    icon: "🚪",
    title: "Follow-up on Departures or Exits",
    description: "Employee exit and departure management",
    href: "/departures",
  },
  {
    icon: "🌍",
    title: "Sector Workforce Tracking",
    description: "Workforce analytics by sector",
    href: "/sector",
  },
];

interface DashboardSummary {
  totalWorkers: number;
  totalFarms: number;
  workersEntering: number;
  workersLeaving: number;
}

export default function Index() {
  const [summary, setSummary] = useState<DashboardSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    const fetchSummary = async () => {
      try {
        setLoading(true);
        const data = await getDashboardSummary();

        if (isMounted) {
          setSummary({
            totalWorkers: data.totalWorkers,
            totalFarms: data.totalFarms,
            workersEntering: data.workersEntering,
            workersLeaving: data.workersLeaving,
          });
        }
      } catch (err) {
        if (isMounted) {
          console.error("Error fetching dashboard summary:", err);
          setError("Failed to load dashboard data");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchSummary();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <Layout>
      <div className="space-y-8 sm:space-y-12">
        {/* Introduction Section */}
        <div className="text-center space-y-2 sm:space-y-4">
          <h2 className="text-3xl sm:text-4xl font-bold text-primary">
            Welcome to HR Dashboard
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto">
            Manage all aspects of your human resources in one centralized
            platform. Select a category below to get started.
          </p>
        </div>

        {/* Summary Cards */}
        {error && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
            {error}
          </div>
        )}

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-24 bg-muted rounded-lg animate-pulse" />
            ))}
          </div>
        ) : summary ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            <SummaryCard
              icon="👥"
              title="Total Workers"
              value={summary.totalWorkers}
              color="blue"
            />
            <SummaryCard
              icon="🌾"
              title="Total Farms"
              value={summary.totalFarms}
              color="green"
            />
            <SummaryCard
              icon="📥"
              title="Workers Entering"
              value={summary.workersEntering}
              subtitle="Last 30 days"
              color="green"
            />
            <SummaryCard
              icon="📤"
              title="Workers Leaving"
              value={summary.workersLeaving}
              subtitle="Last 30 days"
              color="orange"
            />
          </div>
        ) : null}

        {/* Categories Grid */}
        <div>
          <h3 className="text-xl sm:text-2xl font-semibold text-primary mb-4 sm:mb-6">
            HR Categories
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
            {categories.map((category) => (
              <CategoryCard
                key={category.title}
                icon={category.icon}
                title={category.title}
                description={category.description}
                href={category.href}
              />
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}
