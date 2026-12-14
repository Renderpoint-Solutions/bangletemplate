import createImageUrlBuilder from "@sanity/image-url"
import { dataset, projectId } from "../env"

const builder =
  projectId && dataset
    ? createImageUrlBuilder({ projectId, dataset })
    : null

type ImageSource = Parameters<
  ReturnType<typeof createImageUrlBuilder>["image"]
>[0]

export function urlForImage(source: ImageSource): string {
  if (!builder) return ""
  return builder.image(source).auto("format").url()
}
