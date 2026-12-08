import { execFile, spawn } from "node:child_process";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { promisify } from "node:util";
import { z } from "zod";

const ENV_FILE_PATH = ".env.local";
// ZennApiKeySchema is the schema of ZENN_API_KEY.
// It trims the surrounding whitespace and rejects an empty value, the same as zenn-cli does.
const ZennApiKeySchema = z.string().trim().min(1);
const CLIPBOARD_IMAGE_MIME_TYPE = "image/png";
const UPLOADED_FILE_NAME = "clipboard.png";

const execFileAsync = promisify(execFile);

function fail(message) {
  console.error(`error: ${message}`);
  process.exit(1);
}

function loadApiKey() {
  try {
    process.loadEnvFile(ENV_FILE_PATH);
  } catch {
    fail(`${ENV_FILE_PATH} を読み込めませんでした`);
  }
  const result = ZennApiKeySchema.safeParse(process.env.ZENN_API_KEY);
  if (!result.success) {
    fail(
      `${ENV_FILE_PATH} の ZENN_API_KEY が不正です\n${z.prettifyError(result.error)}`,
    );
  }
  return result.data;
}

async function readImageFromClipboard() {
  try {
    const { stdout } = await execFileAsync(
      "wl-paste",
      ["--no-newline", "--type", CLIPBOARD_IMAGE_MIME_TYPE],
      { encoding: "buffer", maxBuffer: 64 * 1024 * 1024 },
    );
    if (stdout.length === 0) throw new Error("empty");
    return stdout;
  } catch {
    fail(`クリップボードに ${CLIPBOARD_IMAGE_MIME_TYPE} の画像がありません`);
  }
}

// uploadImage runs `zenn file upload` and returns the URL printed on the last line of stdout.
// The warnings on stderr are passed through to the terminal.
function uploadImage(filePath, apiKey) {
  return new Promise((resolve, reject) => {
    const child = spawn(
      "pnpm",
      [
        "zenn",
        "file",
        "upload",
        filePath,
        "--type",
        "image",
        "--confirm-public",
      ],
      {
        stdio: ["ignore", "pipe", "inherit"],
        env: { ...process.env, ZENN_API_KEY: apiKey },
      },
    );
    let stdout = "";
    child.stdout.on("data", (chunk) => {
      stdout += chunk;
      process.stdout.write(chunk);
    });
    child.on("error", reject);
    child.on("close", (code) => {
      if (code !== 0)
        return reject(new Error(`zenn が終了コード ${code} で失敗しました`));
      const lastLine = stdout.trim().split("\n").at(-1);
      if (!/^https?:\/\//.test(lastLine ?? "")) {
        return reject(new Error("zenn の出力からURLを取得できませんでした"));
      }
      resolve(lastLine);
    });
  });
}

async function writeTextToClipboard(text) {
  await new Promise((resolve, reject) => {
    const child = spawn("wl-copy", [], {
      stdio: ["pipe", "ignore", "inherit"],
    });
    child.on("error", reject);
    child.on("close", (code) =>
      code === 0
        ? resolve()
        : reject(new Error(`wl-copy が終了コード ${code} で失敗しました`)),
    );
    child.stdin.end(text);
  });
}

const apiKey = loadApiKey();
const image = await readImageFromClipboard();
const workDir = await mkdtemp(join(tmpdir(), "zenn-upload-"));
try {
  const filePath = join(workDir, UPLOADED_FILE_NAME);
  await writeFile(filePath, image);
  const url = await uploadImage(filePath, apiKey);
  await writeTextToClipboard(url);
  console.log("URLをクリップボードにコピーしました");
} catch (err) {
  console.error(`error: ${err.message}`);
  process.exitCode = 1;
} finally {
  await rm(workDir, { recursive: true, force: true });
}
