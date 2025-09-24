import { useMemo, useState } from 'react';
import { Milk, Plus } from 'lucide-react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { PageHeader } from '../../components/page-header';

import { Button } from '../../components/button';
import type {
	ApiResponse,
	CompanyProps,
	ProductsResponse,
	UserProps,
} from 'src/types';
import ProductForm, { type ProductFormData } from './features/ProductForm';
import ProductsPagination from './features/ProductsPagination';
import Filters from './features/Filters';
import ProductsTable from './features/ProductTable';

const fetchProducts = async (
	currentPage: number,
	itemsPerPage: number,
	filter: 'all' | 'active' | 'inactive',
	sortBy: 'name' | 'registeredAt' | null,
	sortDir: 'asc' | 'desc'
): Promise<ProductsResponse> => {
	const params = new URLSearchParams({
		page: currentPage.toString(),
		itemsPerPage: itemsPerPage.toString(),
	});

	if (filter !== 'all') {
		params.append('active', (filter === 'active').toString());
	}

	if (sortBy) {
		params.append('sortField', sortBy);
		params.append('sortOrder', sortDir);
	}

	const res = await fetch(
		`${import.meta.env.VITE_BACKEND_URL}/api/products?${params.toString()}`
	);
	const response = await res.json();

	if (!response.success) {
		throw new Error(response.error || 'Failed to fetch products');
	}

	return response;
};

const fetchCompanies = async (): Promise<ApiResponse<CompanyProps>> => {
	const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/companies`);
	const response = await res.json();

	if (!response.success) {
		throw new Error(response.error || 'Failed to fetch companies');
	}

	return response;
};

const fetchUsers = async (): Promise<ApiResponse<UserProps>> => {
	const res = await fetch(`${import.meta.env.VITE_BACKEND_URL}/api/users`);
	const response = await res.json();

	if (!response.success) {
		throw new Error(response.error || 'Failed to fetch users');
	}

	return response;
};

export function ProductsPage() {
	const queryClient = useQueryClient();

	const [currentPage, setCurrentPage] = useState(1);
	const [itemsPerPage, setItemsPerPage] = useState(20);
	const [filter, setFilter] = useState<'all' | 'active' | 'inactive'>('all');
	const [sortBy, setSortBy] = useState<'name' | 'registeredAt' | null>(null);
	const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');
	const [showAddForm, setShowAddForm] = useState(false);

	const {
		data: productsResponse,
		isLoading,
		error,
	} = useQuery({
		queryKey: ['products', currentPage, itemsPerPage, filter, sortBy, sortDir],
		queryFn: () =>
			fetchProducts(currentPage, itemsPerPage, filter, sortBy, sortDir),
	});

	const { data: companiesResponse } = useQuery({
		queryKey: ['companies'],
		queryFn: fetchCompanies,
	});

	const { data: usersResponse } = useQuery({
		queryKey: ['users'],
		queryFn: fetchUsers,
	});

	const companyList = useMemo(
		() => companiesResponse?.data ?? [],
		[companiesResponse]
	);

	const userList = useMemo(() => usersResponse?.data ?? [], [usersResponse]);

	const companiesMap = useMemo(
		() =>
			companyList.reduce((map: Record<number, string>, company) => {
				map[company.id] = company.name;
				return map;
			}, {}),
		[companyList]
	);

	const usersMap = useMemo(
		() =>
			userList.reduce((map: Record<number, string>, user) => {
				map[user.id] = `${user.firstName} ${user.lastName}`;
				return map;
			}, {}),
		[userList]
	);

	const products = productsResponse?.data ?? [];
	const pagination = productsResponse?.pagination ?? {
		currentPage: 1,
		totalPages: 1,
		totalItems: 0,
		itemsPerPage: 20,
		hasNextPage: false,
		hasPreviousPage: false,
	};

	const mutation = useMutation({
		mutationFn: async (newProduct: ProductFormData) => {
			const res = await fetch(
				`${import.meta.env.VITE_BACKEND_URL}/api/products`,
				{
					method: 'POST',
					headers: { 'Content-Type': 'application/json' },
					body: JSON.stringify(newProduct),
				}
			);
			const response = await res.json();

			if (!response.success) {
				throw new Error(response.error || 'Failed to create product');
			}

			return response.data;
		},
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ['products'] });
			setShowAddForm(false);
		},
	});

	const handleFilterChange = (value: string) => {
		setFilter(value as 'all' | 'active' | 'inactive');
		setCurrentPage(1);
	};

	const handleItemsPerPageChange = (value: string) => {
		setItemsPerPage(parseInt(value, 10));
		setCurrentPage(1);
	};

	const handleSort = (column: 'name' | 'registeredAt') => {
		if (sortBy !== column) {
			setSortBy(column);
			setSortDir('asc');
		} else if (sortDir === 'asc') {
			setSortDir('desc');
		} else {
			setSortBy(null);
			setSortDir('asc');
		}
	};

	const handlePageChange = (page: number) => {
		setCurrentPage(page);
	};

	return (
		<div>
			<PageHeader
				title='Registered products'
				description='View and manage your registered products.'
				icon={<Milk size={28} />}
			/>

			<div className='mt-6 flex items-center justify-between'>
				<h2 className='text-lg font-medium'>Products</h2>
				<Button onClick={() => setShowAddForm(true)}>
					<Plus className='mr-2 size-4' /> Add product
				</Button>
			</div>

			{showAddForm && (
				<ProductForm
					companyList={companyList}
					userList={userList}
					onCancel={() => setShowAddForm(false)}
					mutation={mutation}
				/>
			)}

			<Filters
				filter={filter}
				itemsPerPage={itemsPerPage}
				onFilterChange={handleFilterChange}
				onItemsPerPageChange={handleItemsPerPageChange}
			/>

			{error ? (
				<p className='mt-4 text-sm text-destructive'>
					{(error as Error).message}
				</p>
			) : isLoading ? (
				<p className='mt-4 text-sm text-muted-foreground'>
					Loading products...
				</p>
			) : (
				<ProductsTable
					products={products}
					companiesMap={companiesMap}
					usersMap={usersMap}
					sortBy={sortBy}
					sortDir={sortDir}
					onSort={handleSort}
				/>
			)}

			{!isLoading && !error && pagination.totalPages > 0 && (
				<ProductsPagination
					pagination={pagination}
					onPageChange={handlePageChange}
				/>
			)}
		</div>
	);
}
