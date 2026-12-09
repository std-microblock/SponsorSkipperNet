export function createZipArchive(
  sourceDir: string,
  outputPath: string
): { outputPath: string; bytes: number; fileCount: number };

export function createFirefoxSourceArchive(
  extensionRoot: string,
  outputPath: string,
  version?: string
): { outputPath: string; bytes: number; fileCount: number };
