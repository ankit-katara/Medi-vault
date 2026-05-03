import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";


const isPrivateRoute = createRouteMatcher([
  '/book-appointment(.*)',
  '/profile(.*)',
  '/upload-prescription(.*)',
  '/api/patient-records(.*)',
  '/onboarding(.*)',
  '/doctor/profile(.*)',
  '/doctor/patient-records(.*)',
  '/doctor/verify(.*)',
  '/api/onboarding(.*)',
  '/api/doctors/me(.*)',
  '/api/doctors/patient-records(.*)',
  '/api/patients/me(.*)',
])


export default clerkMiddleware(async (auth, request) => {
  if (isPrivateRoute(request)) {
    await auth.protect();
  }
})


export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    // Always run for API routes
    '/(api|trpc)(.*)',
  ],
};