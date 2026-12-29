import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { schemaTypes } from "./src/sanity/schemaTypes";
import { structure } from "./src/sanity/structure";
import { sanityDataset, sanityProjectId } from "./src/sanity/env";

export default defineConfig({
  name: "tehzib-fitness-hub",
  title: "Tehzib Fitness Hub CMS",
  basePath: "/studio",
  projectId: sanityProjectId || "placeholder",
  dataset: sanityDataset,
  plugins: [structureTool({ structure })],
  schema: {
    types: schemaTypes,
  },
});
