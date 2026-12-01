import { createFileRoute } from "@tanstack/react-router";
import { homeSEO } from "@/lib/seo";
import { Index } from "./index";

export const Route = createFileRoute("/ar")({
  head: () => homeSEO("ar"),
  component: Index,
});
