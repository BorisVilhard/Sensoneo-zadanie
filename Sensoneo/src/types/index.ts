import type { LucideIcon } from 'lucide-react';

export interface ProductProps {
	id: number;
	companyId: number;
	registeredById: number;
	name: string;
	volume: number;
	deposit: number;
	packaging: string;
	registeredAt: string;
	active: boolean;
}

export interface MetricsCardProps {
	title: string;
	value: number;
	description: string;
	icon: LucideIcon;
}

export interface CompanyProps {
	id: number;
	name: string;
	registeredAt: string;
}

export interface UserProps {
	id: number;
	companyId: number;
	firstName: string;
	lastName: string;
	email: string;
	createdAt: string;
}

export interface PaginationDataProps {
	currentPage: number;
	totalPages: number;
	totalItems: number;
	itemsPerPage: number;
	hasNextPage: boolean;
	hasPreviousPage: boolean;
}

export interface ProductsResponse {
	success: boolean;
	data: ProductProps[];
	pagination: PaginationDataProps;
}

export interface ApiResponse<T> {
	success: boolean;
	data: T[];
	total: number;
}
