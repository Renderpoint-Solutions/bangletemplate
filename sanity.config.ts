import { defineConfig } from "sanity"
import { structureTool } from "sanity/structure"
import { dataset, projectId } from "./src/sanity/env"
import { schemaTypes } from "./src/sanity/schemaTypes"

export default defineConfig({
  basePath: "/studio",
  projectId: projectId || "placeholder",
  dataset,
  title: "Valayal Aura CMS",
  plugins: [structureTool()],
  schema: {
    types: schemaTypes,
  },
})