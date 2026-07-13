export interface Character {
  id?: string | null;
  name?: string | null;
  status?: string | null;
  species?: string | null;
  type?: string | null;
  gender?: string | null;
  location?: { name?: string | null } | null;
  origin?: { name?: string | null } | null;
  image?: string | null;
  episode?: ({ name?: string | null } | null)[];
}
