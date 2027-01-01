import { movedPage } from '@/components/moved/page';

export const runtime = 'edge';

const { generateMetadata, Page } = movedPage('/app');
export { generateMetadata };
export default Page;
