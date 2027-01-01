import { readJson, route } from '../../../lib/seo-tracker/api';
import { load, replacePlan, updatePlan } from '../../../lib/seo-tracker/store';

export const dynamic = 'force-dynamic';

export const GET = route(() => load());
export const PATCH = route(async (request) => updatePlan(await readJson(request)));
export const PUT = route(async (request) => replacePlan(await readJson(request, 500_000)));
