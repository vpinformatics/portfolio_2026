import { route, signIn, signOut } from '../../../../lib/seo-tracker/api';

export const dynamic = 'force-dynamic';

export const POST = route(signIn, { open: true });
export const DELETE = route(signOut, { open: true });
