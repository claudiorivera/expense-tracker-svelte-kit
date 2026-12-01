<script lang="ts">
import { formatCurrency } from "#lib/format-currency.js";
import type { Transaction } from "#lib/types.js";

const { transactions }: { transactions: Array<Transaction> } = $props();

const totalIncome = $derived(
	transactions
		.filter((transaction) => transaction.amount > 0)
		.reduce((acc, curr) => acc + curr.amount, 0),
);

const totalExpenses = $derived(
	transactions
		.filter((transaction) => transaction.amount <= 0)
		.reduce((acc, curr) => acc + curr.amount, 0),
);
</script>

<div class="m-1 rounded bg-white p-1 shadow-sm">
	<div class="flex justify-between">
		<div class="grow border-r text-center">
			<div>INCOME</div>
			<div class="text-green-500">{formatCurrency(totalIncome)}</div>
		</div>
		<div class="grow text-center">
			<div>EXPENSES</div>
			<div class="text-red-500">{formatCurrency(totalExpenses)}</div>
		</div>
	</div>
</div>
