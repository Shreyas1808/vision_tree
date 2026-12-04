import fs from "fs";
import path from "path";

const ACCEPTED_EXTENSIONS = [".png", ".svg", ".webp", ".jpg", ".jpeg"];
const PREFERRED_NAMES = [
  "official-logo",
  "vision-tree-logo",
  "sangameshwara-logo",
  "logo",
];

/**
 * Resolves the official school logo asset from `public/images/logo/` without modifying it.
 * Returns null if no logo file has been placed in that directory yet.
 */
export function getOfficialLogoPath(): string | null {
  try {
    const logoDir = path.join(process.cwd(), "public", "images", "logo");
    if (!fs.existsSync(logoDir)) {
      return null;
    }

    const files = fs.readdirSync(logoDir).filter((file) => {
      const ext = path.extname(file).toLowerCase();
      return ACCEPTED_EXTENSIONS.includes(ext);
    });

    if (files.length === 0) {
      return null;
    }

    for (const preferred of PREFERRED_NAMES) {
      const match = files.find(
        (file) => path.basename(file, path.extname(file)).toLowerCase() === preferred
      );
      if (match) {
        return `/images/logo/${match}`;
      }
    }

    return `/images/logo/${files[0]}`;
  } catch {
    return null;
  }
}
