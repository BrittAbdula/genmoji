import { makerPage } from '@/components/library/maker-page';

export const runtime = 'edge';

const { generateMetadata, Page } = makerPage('genmoji');
export { generateMetadata };
export default Page;
