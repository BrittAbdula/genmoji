import { groupDetail } from '@/components/library/group-pages';

export const runtime = 'edge';

const { generateMetadata, Page } = groupDetail('category');
export { generateMetadata };
export default Page;
