import { Surah, SurahDetail } from './types';

const BASE_URL = 'https://equran.id/api/v2';

export async function getSurahs(): Promise<Surah[]> {
  const response = await fetch(`${BASE_URL}/surat`);
  if (!response.ok) throw new Error('Failed to fetch Surahs');
  const json = await response.json();
  return json.data;
}

export async function getSurahDetail(nomor: number): Promise<SurahDetail> {
  const response = await fetch(`${BASE_URL}/surat/${nomor}`);
  if (!response.ok) throw new Error('Failed to fetch Surah Detail');
  const json = await response.json();
  return json.data;
}
