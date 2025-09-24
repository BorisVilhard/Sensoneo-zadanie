import type { MetricsCardProps } from 'src/types';
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle,
} from '../../../components/card';

const MetricsCard = ({
	title,
	description,
	value,
	icon: Icon,
}: MetricsCardProps) => {
	return (
		<Card>
			<CardHeader className='flex flex-row items-center justify-between pb-2'>
				<CardTitle>{title}</CardTitle>
				<Icon className='size-4 text-muted-foreground' />
			</CardHeader>
			<CardContent>
				<div className='text-2xl font-bold'>{value}</div>
				<CardDescription>{description}</CardDescription>
			</CardContent>
		</Card>
	);
};

export default MetricsCard;
