import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '../../../components/select';
import { Label } from '../../../components/label';

interface Props {
	filter: 'all' | 'active' | 'inactive';
	itemsPerPage: number;
	onFilterChange: (value: string) => void;
	onItemsPerPageChange: (value: string) => void;
}
function Filters({
	filter,
	itemsPerPage,
	onFilterChange,
	onItemsPerPageChange,
}: Props) {
	return (
		<div className='mt-4 flex items-center gap-4'>
			<Label>Filter by status:</Label>
			<Select value={filter} onValueChange={onFilterChange}>
				<SelectTrigger className='w-32'>
					<SelectValue />
				</SelectTrigger>
				<SelectContent>
					<SelectItem value='all'>All</SelectItem>
					<SelectItem value='active'>Active</SelectItem>
					<SelectItem value='inactive'>Inactive</SelectItem>
				</SelectContent>
			</Select>

			<Label>Items per page:</Label>
			<Select
				value={itemsPerPage.toString()}
				onValueChange={onItemsPerPageChange}
			>
				<SelectTrigger className='w-20'>
					<SelectValue />
				</SelectTrigger>
				<SelectContent>
					<SelectItem value='10'>10</SelectItem>
					<SelectItem value='20'>20</SelectItem>
					<SelectItem value='50'>50</SelectItem>
					<SelectItem value='100'>100</SelectItem>
				</SelectContent>
			</Select>
		</div>
	);
}

export default Filters;
