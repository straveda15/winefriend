import { JournalSectionView } from "@/components/sections/JournalSectionView";
import { getPostsResult } from "@/lib/content";

export async function JournalSection({ preview = false }: { preview?: boolean }) {
  const result = await getPostsResult();
  return <JournalSectionView articles={result.articles} error={result.error} preview={preview} />;
}
