// Global types for the app
export type Nullable<T> = T | null;
export type ID = string | number;

export interface Post {
	userId: number;
	id: number;
	title: string;
	body: string;
}
