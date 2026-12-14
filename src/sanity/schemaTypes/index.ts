import { type SchemaTypeDefinition } from "sanity"
import { productType } from "./product"
import { categoryType } from "./category"
import { siteSettingsType } from "./siteSettings"

export const schemaTypes: SchemaTypeDefinition[] = [
  productType,
  categoryType,
  siteSettingsType,
]
