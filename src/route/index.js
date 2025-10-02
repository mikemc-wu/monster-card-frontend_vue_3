import { createRouter, createWebHistory } from "vue-router";

export const routes = [
	{
		path: "/",
		component: () => import("@/page/Home.vue"),
		meta: { title: "Home" }
	},
	{
		path: "/about",
		component: () => import("@/page/About.vue"),
		meta: { title: "About" }
	},
	{
		path: "/search",
		component: () => import("@/page/Search.vue"),
		meta: { title: "Search" }
	},
	{
		path: "/screener",
		component: () => import("@/page/Screener.vue"),
		meta: { title: "Screener" }
	},
	{
		path: "/:notFound(.*)",
		redirect: "/"
	},
];

const router = createRouter({
	history: createWebHistory(),
	routes
});

export default router;