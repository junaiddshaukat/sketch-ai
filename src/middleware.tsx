import { convexAuthNextjsMiddleware, createRouteMatcher, nextjsMiddlewareRedirect } from "@convex-dev/auth/nextjs/server";
import { isBypassRoutes, isProtectedRoutes, isPublicRoutes } from "./lib/permissions";

const PublicMatcher = createRouteMatcher(isPublicRoutes);
const BypassMatcher = createRouteMatcher(isBypassRoutes);
const isProtectedMatcher = createRouteMatcher(isProtectedRoutes);

export default convexAuthNextjsMiddleware(async (request, { convexAuth }) => {
    if (BypassMatcher(request)) return
    const authenticated = await convexAuth.isAuthenticated()
    if (PublicMatcher(request) && authenticated) {
        return nextjsMiddlewareRedirect(request, "/dashboard");
    }
    if (isProtectedMatcher(request) && !authenticated) {
        return nextjsMiddlewareRedirect(request, "/auth/sign-in");
    }
    return
},
    {
        cookieConfig: { maxAge: 60 * 60 * 24 * 30 }
    }  
);

export const config = {
    // The following matcher runs middleware on all routes
    // except static assets.
    matcher: ["/((?!.*\\..*|_next).*)", "/", "/(api|trpc)(.*)"],
};