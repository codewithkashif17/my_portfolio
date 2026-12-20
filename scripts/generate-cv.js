import React from "react";
import { renderToFile } from "@react-pdf/renderer";
import path from "node:path";
import { fileURLToPath } from "node:url";

import ResumeDocument from "../src/features/resume/ResumeDocument.js";

const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
const outputPath = path.resolve(scriptDirectory, "../public/my_cv.pdf");

await renderToFile(React.createElement(ResumeDocument), outputPath);
console.log(`Generated CV PDF: ${outputPath}`);
