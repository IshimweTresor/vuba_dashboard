import { DriverDashboard } from "@/components/driver-dashboard"
import { AuthWrapper } from "@/components/auth-wrapper"

export default function DriverPage() {
  return (
    <AuthWrapper requiredRole="driver">
      <DriverDashboard />
    </AuthWrapper>
  )
}
