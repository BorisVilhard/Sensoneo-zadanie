import { useMemo, useState } from 'react';
import { Building, Clock, Milk, Users, Plus } from 'lucide-react';

import { PageHeader } from '../../components/page-header';
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from '../../components/card';
import type { MetricsCardProps, ProductProps } from '../../types/index';
import { Button } from '../../components/button';
import { formatDate } from '../../lib/utils';
import MetricsCard from './features/MetricsCard';
import { Separator } from '../../components/separator';

export function HomePage() {
	const [activeProducts, setActiveProducts] = useState<number>(0);
	const [pendingProducts, setPendingProducts] = useState<number>(0);
	const [companies, setCompanies] = useState<number>(0);
	const [users, setUsers] = useState<number>(0);
	const [recentProducts, setRecentProducts] = useState<ProductProps[]>([]);
	const [isLoading, setIsLoading] = useState<boolean>(true);
	const [error, setError] = useState<string | null>(null);

	useMemo(() => {
		fetch(`${import.meta.env.VITE_BACKEND_URL}/api/products?itemsPerPage=1000`)
			.then((res) => res.json())
			.then((response) => {
				if (!response.success) {
					throw new Error(response.error);
				}
				const data: ProductProps[] = response.data;
				const active = data.filter((p) => p.active).length;
				const pending = data.filter((p) => !p.active).length;
				setActiveProducts(active);
				setPendingProducts(pending);
				const sortedActive = data
					.filter((p) => p.active)
					.sort(
						(a, b) =>
							new Date(b.registeredAt).getTime() -
							new Date(a.registeredAt).getTime()
					)
					.slice(0, 5);
				setRecentProducts(sortedActive);
			})
			.catch((error) => {
				setError(error.message);
			})
			.finally(() => setIsLoading(false));

		fetch(`${import.meta.env.VITE_BACKEND_URL}/api/companies`)
			.then((res) => res.json())
			.then((response) => {
				if (!response.success) {
					throw new Error(response.error);
				}
				setCompanies(response.total);
			})
			.catch((error) => console.error(error));

		fetch(`${import.meta.env.VITE_BACKEND_URL}/api/users`)
			.then((res) => res.json())
			.then((response) => {
				if (!response.success) {
					throw new Error(response.error);
				}
				setUsers(response.total);
			})
			.catch((error) => console.error(error));
	}, []);

	const metricsData: MetricsCardProps[] = [
		{
			title: 'Active products',
			value: activeProducts,
			description: 'Active products in system',
			icon: Milk,
		},
		{
			title: 'Pending products',
			value: pendingProducts,
			description: 'Products waiting for approval',
			icon: Clock,
		},
		{
			title: 'Companies',
			value: companies,
			description: 'Registered companies',
			icon: Building,
		},
		{
			title: 'Users',
			value: users,
			description: 'Registered users',
			icon: Users,
		},
	];

	return (
		<div>
			<PageHeader
				title='Deposit management dashboard'
				description='Welcome to your deposit management system. Monitor and manage your products, companies, and users.'
			/>

			<div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4'>
				{metricsData.map((metric) => (
					<MetricsCard key={metric.title} {...metric} />
				))}
			</div>

			<Card className='mt-8 gap-4'>
				<CardHeader>
					<CardTitle className='text-lg'>Quick actions</CardTitle>
					<Separator />
				</CardHeader>
				<CardContent className='flex flex-col gap-2 sm:flex-row'>
					<Button variant='outline' className='w-full sm:w-auto'>
						<Plus /> View all products
					</Button>
					<Button className='w-full sm:w-auto'>
						<Plus /> Add new product
					</Button>
				</CardContent>
			</Card>

			<Card className='mt-8 gap-4'>
				<CardHeader>
					<CardTitle className='text-lg'>Recent products</CardTitle>
					<Separator />
				</CardHeader>
				<CardContent className='flex flex-col'>
					{error ? (
						<p className='text-sm text-destructive'>{error}</p>
					) : isLoading ? (
						<CardDescription>Loading recent products...</CardDescription>
					) : recentProducts.length > 0 ? (
						recentProducts.map((product) => (
							<div
								key={product.id}
								className='flex items-center justify-between py-4'
							>
								<div>
									<CardTitle>{product.name}</CardTitle>
									<CardDescription>
										{product.volume}ml + ${product.deposit.toFixed(2)} deposit -{' '}
										{product.packaging}
									</CardDescription>
								</div>
								<CardDescription>
									{formatDate(product.registeredAt)}
								</CardDescription>
							</div>
						))
					) : (
						<CardDescription>No recent products</CardDescription>
					)}
				</CardContent>
			</Card>
		</div>
	);
}
