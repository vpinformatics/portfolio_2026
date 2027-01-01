import { readJson, route } from '../../../../../lib/seo-tracker/api';
import { updateDay } from '../../../../../lib/seo-tracker/store';

export const dynamic = 'force-dynamic';

export const PATCH = route(async (request, { params }) => updateDay(Number(params.day), await readJson(request)));
