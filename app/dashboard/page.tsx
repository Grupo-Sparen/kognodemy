import { DashboardHeader } from "@/components/dashboard-header"
import { CourseProgress } from "@/components/course-progress"
import { RecentActivity } from "@/components/recent-activity"
import { UpcomingClasses } from "@/components/upcoming-classes"
import { Achievements } from "@/components/achievements"

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <DashboardHeader />
      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <CourseProgress />
            <RecentActivity />
          </div>
          <div className="space-y-8">
            <UpcomingClasses />
            <Achievements />
          </div>
        </div>
      </div>
    </div>
  )
}
