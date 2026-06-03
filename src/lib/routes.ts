import type { Space } from "@/lib/domain";

export function getSpaceSlug(space: Pick<Space, "name">) {
  return space.name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function getSpacePath(space: Pick<Space, "name">) {
  return `/${getSpaceSlug(space)}`;
}
