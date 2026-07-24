export interface Category {
  id: string;
  userId: string;
  name: string;
  color: string;
  icon?: string;
  created: string;
  updated: string;
}

export interface CategoryCreate {
  name: string;
  color: string;
  icon?: string;
}

export interface CategoryUpdate {
  name?: string;
  color?: string;
  icon?: string;
}
