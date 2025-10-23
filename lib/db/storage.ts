import * as FileSystem from 'expo-file-system/legacy';

export async function ensureDir(dir: string): Promise<void> {
  const info = await FileSystem.getInfoAsync(dir);
  if (!info.exists) {
    await FileSystem.makeDirectoryAsync(dir, { intermediates: true });
  }
}

export async function moveToPermanent(imageUri: string, brand?: string): Promise<string> {
  const date = new Date();
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  const baseDir = FileSystem.documentDirectory + 'captures/';
  const brandDir = baseDir + (brand ? `${sanitizeName(brand)}/` : 'unknown/') + `${y}${m}${d}/`;
  await ensureDir(brandDir);
  const fileName = `${Date.now()}.jpg`;
  const dest = brandDir + fileName;
  await FileSystem.moveAsync({ from: imageUri, to: dest });
  return dest;
}

export async function deletePermanent(uri: string): Promise<void> {
  try {
    const info = await FileSystem.getInfoAsync(uri);
    if (info.exists) {
      await FileSystem.deleteAsync(uri, { idempotent: true });
    }
  } catch {}
}

export async function moveToTrash(originalUri: string): Promise<string> {
  const fileName = originalUri.split('/').pop() || `${Date.now()}.jpg`;
  const trashDir = (FileSystem.documentDirectory as string) + 'trash/';
  await ensureDir(trashDir);
  const trashUri = trashDir + fileName;
  try {
    await FileSystem.moveAsync({ from: originalUri, to: trashUri });
  } catch (e) {
    // 만약 move 실패 시, 복사 후 원본 삭제 시도
    try {
      await FileSystem.copyAsync({ from: originalUri, to: trashUri });
      await FileSystem.deleteAsync(originalUri, { idempotent: true });
    } catch {}
  }
  return trashUri;
}

export async function restoreFromTrash(trashUri: string, originalUri: string): Promise<string> {
  const destDir = originalUri.slice(0, originalUri.lastIndexOf('/') + 1);
  await ensureDir(destDir);
  await FileSystem.moveAsync({ from: trashUri, to: originalUri });
  return originalUri;
}

function sanitizeName(input: string): string {
  return input.replace(/[^a-zA-Z0-9가-힣_\-\s]/g, '').trim().replace(/\s+/g, '_');
}



