export const isBypassRoutes = [
    "/api/polar/webhook",
    "/convex(.*)",
    "/api/auth(.*)",
    "/api/inngest(.*)",
];

export const isPublicRoutes= [
    "/auth(.*)","/"
]

export const isProtectedRoutes= [
    "/dashboard(.*)",
]