import { File, Paths } from 'expo-file-system';

export async function persistAvatar(uri) {
  const source = new File(uri);
  const extension = source.extension || '.jpg';
  const target = new File(Paths.document, `avatar-${Date.now()}${extension}`);
  await source.copy(target);
  return target.uri;
}
