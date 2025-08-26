import { RestaurantDashboard } from "@/components/restaurant-dashboard"
import { AuthWrapper } from "@/components/auth-wrapper"

export default function HomePage() {
  return (
    <AuthWrapper requiredRole="restaurant">
      <RestaurantDashboard />
    </AuthWrapper>
  )
}
