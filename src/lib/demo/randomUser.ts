/**
 * Random User API Integration
 * Fetches random user profiles for demo registrations
 *
 * @see https://randomuser.me/documentation
 */

export interface RandomUserProfile {
  gender: 'male' | 'female';
  name: { title: string; first: string; last: string };
  email: string;
  phone: string;
  cell: string;
  picture: { large: string; medium: string; thumbnail: string };
  location: {
    street: { number: number; name: string };
    city: string;
    state: string;
    country: string;
    postcode: string;
  };
  dob: { date: string; age: number };
  login: { uuid: string; username: string };
}

/**
 * Fetch a random user profile from randomuser.me API
 * Used for demo signup flow to generate unique user identities
 *
 * @returns Random user profile with full demographic and contact data
 */
export async function fetchRandomUser(): Promise<RandomUserProfile> {
  const response = await fetch(
    'https://randomuser.me/api/?nat=us&inc=gender,name,email,phone,cell,picture,location,dob,login'
  );

  if (!response.ok) {
    throw new Error('Failed to fetch random user');
  }

  const data = await response.json();
  return data.results[0];
}
