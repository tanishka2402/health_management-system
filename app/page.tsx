import { redirect } from "next/navigation"

export default function HomePage() {
  // Redirect to login selection page
  redirect("/auth")
}
