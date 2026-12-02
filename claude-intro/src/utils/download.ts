// 실습 파일 내려받기: claude.ai 아티팩트에서는 downloads 기능으로, 일반 웹(GitHub Pages)에서는 링크로 받는다.
type DownloadsApi = { save(req: { filename: string; data: Blob }): Promise<{ status: string }> };
type ClaudeWin = { claude?: { use?: (name: string) => Promise<unknown> } };

let downloadsPromise: Promise<DownloadsApi | null> | null = null;
function getDownloads(): Promise<DownloadsApi | null> {
  const c = (window as unknown as ClaudeWin).claude;
  if (!c?.use) return Promise.resolve(null);
  downloadsPromise ||= (c.use('downloads') as Promise<DownloadsApi | null>).catch(() => null);
  return downloadsPromise;
}
if (typeof window !== 'undefined') void getDownloads(); // 미리 준비해 두면 클릭 즉시 저장 창이 뜬다

export const isArtifact = import.meta.env.VITE_TARGET === 'artifact';

export function resolveFileUrl(path: string): string {
  return path.startsWith('http') ? path : `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;
}

// 아티팩트에는 zip을 올릴 수 없어, 키트 원본 파일(files/kit)을 받아 브라우저에서 zip으로 묶는다
type ZipLib = new () => { file(name: string, data: Blob): void; generateAsync(o: { type: 'blob' }): Promise<Blob> };
async function buildZip(zipName: string): Promise<Blob> {
  const JSZip = (window as unknown as { JSZip?: ZipLib }).JSZip;
  const kits = await (await fetch(`${import.meta.env.BASE_URL}files/kits.json`)).json();
  const entries: { src: string; name: string }[] | undefined = kits[zipName];
  if (!JSZip || !entries) return (await fetch(resolveFileUrl(`/files/${zipName}`))).blob();
  const zip = new JSZip();
  for (const e of entries) {
    zip.file(e.name, await (await fetch(`${import.meta.env.BASE_URL}${encodeURI(e.src)}`)).blob());
  }
  return zip.generateAsync({ type: 'blob' });
}

export async function downloadFile(path: string, filename: string): Promise<void> {
  const url = resolveFileUrl(path);
  const downloads = await getDownloads();
  if (downloads) {
    try {
      const blob = filename.endsWith('.zip') ? await buildZip(filename) : await (await fetch(url)).blob();
      await downloads.save({ filename, data: blob });
    } catch (e) {
      const code = (e as { code?: string })?.code;
      if (code && code !== 'declined') console.warn('[download]', code);
    }
    return;
  }
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
