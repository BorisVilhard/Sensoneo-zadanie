import { Controller, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

import {
	Card,
	CardContent,
	CardHeader,
	CardTitle,
} from '../../../components/card';
import { Separator } from '../../../components/separator';
import { Label } from '../../../components/label';
import { Input } from '../../../components/input';
import { Button } from '../../../components/button';
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '../../../components/select';
import type { CompanyProps, ProductProps, UserProps } from 'src/types';
import type { UseMutationResult } from '@tanstack/react-query';

const productSchema = z.object({
	name: z.string().min(1, 'Name is required'),
	packaging: z.string().min(1, 'Packaging is required'),
	deposit: z
		.string()
		.min(1, 'Deposit is required')
		.transform(Number)
		.pipe(z.number().gt(0, 'Deposit must be positive')),
	volume: z
		.string()
		.min(1, 'Volume is required')
		.transform(Number)
		.pipe(z.number().gt(0, 'Volume must be positive')),
	companyId: z
		.string()
		.min(1, 'Company is required')
		.transform(Number)
		.pipe(z.number().min(1, 'Company is required')),
	registeredById: z
		.string()
		.min(1, 'Registered by is required')
		.transform(Number)
		.pipe(z.number().min(1, 'Registered by is required')),
});

export type ProductFormData = z.infer<typeof productSchema>;
type ProductFormInput = z.input<typeof productSchema>;

interface ProductFormProps {
	companyList: CompanyProps[];
	userList: UserProps[];
	onCancel: () => void;
	mutation: UseMutationResult<unknown, Error, ProductFormData>;
}
function ProductForm({
	companyList,
	userList,
	onCancel,
	mutation,
}: ProductFormProps) {
	const {
		control,
		register,
		handleSubmit,
		formState: { errors },
		reset,
	} = useForm<ProductFormInput, ProductProps, ProductFormData>({
		resolver: zodResolver(productSchema),
		defaultValues: {
			name: '',
			packaging: '',
			deposit: '',
			volume: '',
			companyId: '',
			registeredById: '',
		},
	});

	const onSubmit = (data: ProductFormData) => {
		mutation.mutate(data, {
			onSuccess: () => {
				reset();
			},
		});
	};

	return (
		<Card className='mt-4 gap-4'>
			<CardHeader>
				<CardTitle>Add New Product</CardTitle>
				<Separator />
			</CardHeader>
			<CardContent>
				<form
					onSubmit={handleSubmit(onSubmit)}
					className='grid grid-cols-1 gap-4 sm:grid-cols-2'
				>
					<div>
						<Label htmlFor='name'>Name</Label>
						<Input id='name' {...register('name')} />
						{errors.name && (
							<p className='mt-1 text-sm text-destructive'>
								{errors.name.message}
							</p>
						)}
					</div>
					<div>
						<Label htmlFor='packaging'>Packaging</Label>
						<Input id='packaging' {...register('packaging')} />
						{errors.packaging && (
							<p className='mt-1 text-sm text-destructive'>
								{errors.packaging.message}
							</p>
						)}
					</div>
					<div>
						<Label htmlFor='deposit'>Deposit</Label>
						<Input
							id='deposit'
							type='number'
							{...register('deposit', { valueAsNumber: false })}
						/>
						{errors.deposit && (
							<p className='mt-1 text-sm text-destructive'>
								{errors.deposit.message}
							</p>
						)}
					</div>
					<div>
						<Label htmlFor='volume'>Volume (ml)</Label>
						<Input
							id='volume'
							type='number'
							{...register('volume', { valueAsNumber: false })}
						/>
						{errors.volume && (
							<p className='mt-1 text-sm text-destructive'>
								{errors.volume.message}
							</p>
						)}
					</div>
					<div>
						<Label>Company</Label>
						<Controller
							name='companyId'
							control={control}
							render={({ field }) => (
								<Select value={field.value} onValueChange={field.onChange}>
									<SelectTrigger>
										<SelectValue placeholder='Select company' />
									</SelectTrigger>
									<SelectContent>
										{companyList.map((company) => (
											<SelectItem
												key={company.id}
												value={company.id.toString()}
											>
												{company.name}
											</SelectItem>
										))}
									</SelectContent>
								</Select>
							)}
						/>
						{errors.companyId && (
							<p className='mt-1 text-sm text-destructive'>
								{errors.companyId.message}
							</p>
						)}
					</div>
					<div>
						<Label>Registered By</Label>
						<Controller
							name='registeredById'
							control={control}
							render={({ field }) => (
								<Select value={field.value} onValueChange={field.onChange}>
									<SelectTrigger>
										<SelectValue placeholder='Select user' />
									</SelectTrigger>
									<SelectContent>
										{userList.map((user) => (
											<SelectItem key={user.id} value={user.id.toString()}>
												{user.firstName} {user.lastName}
											</SelectItem>
										))}
									</SelectContent>
								</Select>
							)}
						/>
						{errors.registeredById && (
							<p className='mt-1 text-sm text-destructive'>
								{errors.registeredById.message}
							</p>
						)}
					</div>
					<div className='col-span-1 flex justify-end gap-2 sm:col-span-2'>
						<Button variant='outline' type='button' onClick={onCancel}>
							Cancel
						</Button>
						<Button type='submit' disabled={mutation.isPending}>
							{mutation.isPending ? 'Creating...' : 'Create'}
						</Button>
					</div>
				</form>
				{mutation.error && (
					<p className='mt-2 text-sm text-destructive'>
						{(mutation.error as Error).message}
					</p>
				)}
			</CardContent>
		</Card>
	);
}

export default ProductForm;
