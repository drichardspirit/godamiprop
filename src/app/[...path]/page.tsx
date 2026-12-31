import Website from "@/components/website";
import { projects } from "@/data/projects";
import { notFound } from "next/navigation";
type Props = { params: Promise<{ path: string[] }> };
export function generateStaticParams() {
  return [
    "buy",
    "rent",
    "land",
    "projects",
    "about",
    "inspection",
    ...projects.map((p) => "projects/" + p.slug),
  ].map((route) => ({ path: route.split("/") }));
}
export const dynamicParams = false;
export async function generateMetadata({ params }: Props) {
  const { path } = await params;
  return {
    title:
      projects.find((p) => p.slug === path[1])?.name ??
      (path[0] === "inspection"
        ? "Schedule inspection"
        : path[0][0].toUpperCase() + path[0].slice(1)),
  };
}
export default async function Page({ params }: Props) {
  const route = (await params).path.join("/");
  if (!generateStaticParams().some((p) => p.path.join("/") === route))
    notFound();
  return <Website route={route} />;
}
