import { createTranslator, parseLocale } from '$lib/i18n/locale';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ parent }) => {
	const { locale } = await parent();
	const i18n = createTranslator(parseLocale(locale));
	return { title: i18n.t('navGames'), description: i18n.t('gamesPageDescription') };
};
