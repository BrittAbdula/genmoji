import { groupIndex } from '@/components/library/group-pages';

export const runtime = 'edge';

const { generateMetadata, Page } = groupIndex('model');
export { generateMetadata };
export default Page;
