import { notFound } from "next/navigation";
import { getExpense } from "@/lib/expenses";
import ExpensesForm from "@/components/ExpenseForm";

export default async function EditExpensePage({ params }) {
  const { id } = await params;
  const expense = await getExpense(id)

  if(!expense) {
    notFound();
  }

  return (
    <main>
      <h1>Edit expense</h1>
      <ExpensesForm expense={expense} />
    </main>
  )
}