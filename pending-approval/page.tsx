import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle, Clock, Mail, Phone } from "lucide-react"
import Link from "next/link"

export default function PendingApprovalPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-emerald-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md text-center">
        <CardHeader>
          <div className="mx-auto w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mb-4">
            <Clock className="w-8 h-8 text-yellow-600" />
          </div>
          <CardTitle className="text-2xl font-bold text-gray-900">Application Submitted!</CardTitle>
          <CardDescription>Your restaurant registration is under review</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <div className="flex items-center space-x-3 text-left">
              <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
              <span className="text-sm">Application received and logged</span>
            </div>
            <div className="flex items-center space-x-3 text-left">
              <Clock className="w-5 h-5 text-yellow-500 flex-shrink-0" />
              <span className="text-sm">Document verification in progress</span>
            </div>
            <div className="flex items-center space-x-3 text-left">
              <Clock className="w-5 h-5 text-gray-400 flex-shrink-0" />
              <span className="text-sm text-gray-500">Final approval pending</span>
            </div>
          </div>

          <div className="bg-blue-50 p-4 rounded-lg">
            <h3 className="font-semibold text-blue-900 mb-2">What happens next?</h3>
            <ul className="text-sm text-blue-800 space-y-1 text-left">
              <li>• Our team will review your application within 24-48 hours</li>
              <li>• We may contact you for additional information</li>
              <li>• Once approved, you'll receive login credentials</li>
              <li>• You can then start adding your menu and taking orders</li>
            </ul>
          </div>

          <div className="space-y-3">
            <p className="text-sm text-gray-600">Need help or have questions?</p>
            <div className="flex justify-center space-x-4">
              <Button variant="outline" size="sm">
                <Mail className="w-4 h-4 mr-2" />
                Email Support
              </Button>
              <Button variant="outline" size="sm">
                <Phone className="w-4 h-4 mr-2" />
                Call Us
              </Button>
            </div>
          </div>

          <Link href="/login">
            <Button variant="ghost" className="w-full">
              Back to Login
            </Button>
          </Link>
        </CardContent>
      </Card>
    </div>
  )
}
