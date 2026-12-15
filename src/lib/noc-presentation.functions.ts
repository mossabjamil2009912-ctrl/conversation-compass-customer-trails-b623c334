import { createServerFn } from "@tanstack/react-start";
import { nocPresentationPatchSchema } from "./noc-presentation";
export const getNocPresentation = createServerFn({ method: "GET" }).handler(async () => {
  const { readNocPresentation } = await import("./noc-presentation.server");
  return readNocPresentation();
});
/** The owner explicitly allows public edits to these non-private appearance settings only. */
export const saveNocPresentation = createServerFn({ method: "POST" })
  .inputValidator((input) => nocPresentationPatchSchema.parse(input))
  .handler(async ({ data }) => {
    const { writeNocPresentation } = await import("./noc-presentation.server");
    return writeNocPresentation(data);
  });
