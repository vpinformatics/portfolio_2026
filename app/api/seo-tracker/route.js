import { readJson, route } from '../../../lib/seo-tracker/api';
import { load, updatePlan } from '../../../lib/seo-tracker/store';

export const dynamic = 'force-dynamic';

export const GET = route(() => load());
export const PATCH = route(async (request) => updatePlan(await readJson(request)));
