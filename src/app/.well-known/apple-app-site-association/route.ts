export const runtime = 'edge';

/**
 * Tells iPhones that have C'mere to open invitations in the app.
 * Not with ?app: that is how the app itself sends people here.
 */
export function GET() {
  return Response.json({
    applinks: {
      details: [
        {
          appIDs: ['CQY556A27U.com.datatraces.cmere'],
          components: [
            { '/': '*', '?': { app: '?*' }, exclude: true },
            { '/': '/duo/?*' },
            { '/': '/??/duo/?*' },
            { '/': '/wall/?*' },
            { '/': '/??/wall/?*' },
          ],
        },
      ],
    },
  });
}
