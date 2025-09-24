import { ArrowDown, ArrowUp } from 'lucide-react';

import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from '../../../components/table';
import type { ProductProps } from '../../../types/index';
import { formatDate } from '../../../lib/utils';

interface ProductsTableProps {
	products: ProductProps[];
	companiesMap: Record<number, string>;
	usersMap: Record<number, string>;
	sortBy: 'name' | 'registeredAt' | null;
	sortDir: 'asc' | 'desc';
	onSort: (column: 'name' | 'registeredAt') => void;
}
function ProductsTable({
	products,
	companiesMap,
	usersMap,
	sortBy,
	sortDir,
	onSort,
}: ProductsTableProps) {
	const SortIcon = ({ column }: { column: 'name' | 'registeredAt' }) => {
		if (sortBy !== column) return null;
		return sortDir === 'asc' ? (
			<ArrowUp className='ml-1 inline size-3' />
		) : (
			<ArrowDown className='ml-1 inline size-3' />
		);
	};

	return (
		<Table className='mt-4'>
			<TableHeader>
				<TableRow>
					<TableHead>ID</TableHead>
					<TableHead className='cursor-pointer' onClick={() => onSort('name')}>
						Name <SortIcon column='name' />
					</TableHead>
					<TableHead>Packaging</TableHead>
					<TableHead>Deposit</TableHead>
					<TableHead>Volume</TableHead>
					<TableHead>Company</TableHead>
					<TableHead>Registered By</TableHead>
					<TableHead
						className='cursor-pointer'
						onClick={() => onSort('registeredAt')}
					>
						Registered At <SortIcon column='registeredAt' />
					</TableHead>
					<TableHead>Status</TableHead>
				</TableRow>
			</TableHeader>
			<TableBody>
				{products.length > 0 ? (
					products.map((product) => (
						<TableRow key={product.id}>
							<TableCell>{product.id}</TableCell>
							<TableCell>{product.name}</TableCell>
							<TableCell className='capitalize'>{product.packaging}</TableCell>
							<TableCell>${product.deposit.toFixed(2)}</TableCell>
							<TableCell>{product.volume} ml</TableCell>
							<TableCell>
								{companiesMap[product.companyId] ?? `ID: ${product.companyId}`}
							</TableCell>
							<TableCell>
								{usersMap[product.registeredById] ??
									`ID: ${product.registeredById}`}
							</TableCell>
							<TableCell>{formatDate(product.registeredAt)}</TableCell>
							<TableCell>{product.active ? 'Active' : 'Inactive'}</TableCell>
						</TableRow>
					))
				) : (
					<TableRow>
						<TableCell colSpan={9} className='text-center'>
							No products found
						</TableCell>
					</TableRow>
				)}
			</TableBody>
		</Table>
	);
}

export default ProductsTable;
