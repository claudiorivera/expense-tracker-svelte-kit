import { type Actions, fail } from "@sveltejs/kit";
import { superValidate } from "sveltekit-superforms";
import { zod4 } from "sveltekit-superforms/adapters";
import {
	addTransactionFormSchema,
	TransactionType,
} from "#lib/add-transaction-form-schema.js";
import { TransactionModel } from "#lib/models/transaction.js";
import { dbConnect } from "#lib/mongoose-connect.js";
import type { PageServerLoad } from "./$types";

const form = await superValidate(zod4(addTransactionFormSchema));
export type AddTransactionForm = typeof form;

export const load: PageServerLoad = async () => {
	await dbConnect();

	const transactionDocs = await TransactionModel.find().lean();

	const transactions = transactionDocs.map((transaction: any) => ({
		...transaction,
		_id: transaction._id.toString(),
	}));

	return {
		transactions,
		form,
	};
};

export const actions: Actions = {
	create: async (event) => {
		const form = await superValidate(event, zod4(addTransactionFormSchema));

		if (!form.valid) {
			return fail(400, {
				form,
			});
		}

		await dbConnect();

		const transaction = new TransactionModel({
			...form.data,
			amount:
				form.data.transactionType === TransactionType.Expense
					? -form.data.amount
					: form.data.amount,
		});

		await transaction.save();

		return {
			form,
		};
	},
	delete: async ({ request }) => {
		const data = await request.formData();
		const id = data.get("id");

		if (id) {
			await dbConnect();

			await TransactionModel.findOneAndDelete({
				_id: id.toString(),
			});

			return {
				success: true,
			};
		}
	},
};
