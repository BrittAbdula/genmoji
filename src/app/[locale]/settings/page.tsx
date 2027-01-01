import { movedPage } from '@/components/moved/page';

export const runtime = 'edge';

const { generateMetadata, Page } = movedPage('/settings');
export { generateMetadata };
export default Page;
