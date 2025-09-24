import {
	Pagination,
	PaginationContent,
	PaginationEllipsis,
	PaginationItem,
	PaginationLink,
	PaginationNext,
	PaginationPrevious,
} from '../../../components/pagination';

interface PaginationData {
	currentPage: number;
	totalPages: number;
	totalItems: number;
	itemsPerPage: number;
	hasNextPage: boolean;
	hasPreviousPage: boolean;
}

interface ProductsPaginationProps {
	pagination: PaginationData;
	onPageChange: (page: number) => void;
}
function ProductsPagination({
	pagination,
	onPageChange,
}: ProductsPaginationProps) {
	return (
		<Pagination className='mt-4'>
			<PaginationContent>
				<PaginationItem>
					<PaginationPrevious
						className={
							!pagination.hasPreviousPage
								? 'pointer-events-none opacity-50'
								: ''
						}
						onClick={() =>
							pagination.hasPreviousPage &&
							onPageChange(pagination.currentPage - 1)
						}
					/>
				</PaginationItem>

				{pagination.currentPage > 2 && (
					<PaginationItem>
						<PaginationLink onClick={() => onPageChange(1)}>1</PaginationLink>
					</PaginationItem>
				)}

				{pagination.currentPage > 3 && <PaginationEllipsis />}

				{pagination.currentPage > 1 && (
					<PaginationItem>
						<PaginationLink
							onClick={() => onPageChange(pagination.currentPage - 1)}
						>
							{pagination.currentPage - 1}
						</PaginationLink>
					</PaginationItem>
				)}

				<PaginationItem>
					<PaginationLink isActive>{pagination.currentPage}</PaginationLink>
				</PaginationItem>

				{pagination.currentPage < pagination.totalPages && (
					<PaginationItem>
						<PaginationLink
							onClick={() => onPageChange(pagination.currentPage + 1)}
						>
							{pagination.currentPage + 1}
						</PaginationLink>
					</PaginationItem>
				)}

				{pagination.currentPage < pagination.totalPages - 2 && (
					<PaginationEllipsis />
				)}

				{pagination.currentPage < pagination.totalPages - 1 && (
					<PaginationItem>
						<PaginationLink onClick={() => onPageChange(pagination.totalPages)}>
							{pagination.totalPages}
						</PaginationLink>
					</PaginationItem>
				)}

				<PaginationItem>
					<PaginationNext
						className={
							!pagination.hasNextPage ? 'pointer-events-none opacity-50' : ''
						}
						onClick={() =>
							pagination.hasNextPage && onPageChange(pagination.currentPage + 1)
						}
					/>
				</PaginationItem>
			</PaginationContent>
		</Pagination>
	);
}

export default ProductsPagination;
