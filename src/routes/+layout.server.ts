import { PUBLIC_API_URL } from '$app/env/public';
import type { Country } from '#lib/interfaces.ts';

export async function load({ fetch }) {
  let url = PUBLIC_API_URL;

  const response = await fetch(`${url}/all`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json'
    }
  });

  if (response.ok) {
    const data: Country[] = await response.json();
    return {
      countries: data
    };
  }

  return { countries: [] };
}
