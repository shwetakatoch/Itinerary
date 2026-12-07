import {
  BedDouble,
  Receipt,
  Shapes,
  Ticket,
  TrainFront,
  Trash2,
  TriangleAlert,
  Utensils,
} from 'lucide-react'
import type { SyntheticEvent } from 'react'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { EmptyState } from '@/components/ui/EmptyState'
import { Field, Input, Select } from '@/components/ui/Field'
import { Progress } from '@/components/ui/Progress'
import { formatMoney } from '@/lib/format'
import { budgetStore, categories, type Category } from '../data'

const icons = {
  Stay: BedDouble,
  Transport: TrainFront,
  Food: Utensils,
  Activities: Ticket,
  Other: Shapes,
}

export function BudgetOverview({ tripId }: { tripId: string }) {
  const [{ limit, expenses }, setBudget] = budgetStore.useStore(tripId)
  const spent = expenses.reduce((sum, expense) => sum + expense.amount, 0)
  const over = limit > 0 && spent > limit

  const byCategory = categories
    .map((category) => ({
      category,
      total: expenses
        .filter((expense) => expense.category === category)
        .reduce((sum, expense) => sum + expense.amount, 0),
    }))
    .filter((row) => row.total > 0)
    .toSorted((a, b) => b.total - a.total)
  const largest = byCategory[0]?.total ?? 0

  function addExpense(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)

    setBudget((current) => ({
      ...current,
      expenses: [
        ...current.expenses,
        {
          id: crypto.randomUUID(),
          title: String(data.get('title')),
          category: String(data.get('category')) as Category,
          amount: Number(data.get('amount')),
        },
      ],
    }))
    form.reset()
  }

  return (
    <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
      <div className="grid gap-6">
        <Card className="grid gap-4 p-6">
          <div>
            <p className="text-sm text-muted">Spent so far</p>
            <p className="font-display text-4xl font-semibold">{formatMoney(spent)}</p>
          </div>
          {limit > 0 && (
            <>
              <Progress
                value={spent}
                max={limit}
                label="Budget used"
                tone={over ? 'danger' : 'primary'}
              />
              {over ? (
                <p className="flex items-center gap-2 text-sm font-medium text-danger">
                  <TriangleAlert className="size-4" aria-hidden />
                  {formatMoney(spent - limit)} over budget
                </p>
              ) : (
                <p className="text-sm text-muted">
                  {formatMoney(limit - spent)} left of {formatMoney(limit)}
                </p>
              )}
            </>
          )}
          <Field label="Trip budget (₹)">
            <Input
              type="number"
              min={0}
              value={limit || ''}
              placeholder="Set a limit"
              onChange={(event) => {
                const value = Math.max(Number(event.target.value), 0)
                setBudget((current) => ({ ...current, limit: value }))
              }}
            />
          </Field>
        </Card>

        {byCategory.length > 0 && (
          <Card className="p-6">
            <h2 className="mb-4 text-lg">By category</h2>
            <ul className="grid gap-4">
              {byCategory.map(({ category, total }) => (
                <li key={category}>
                  <div className="mb-1.5 flex justify-between text-sm">
                    <span>{category}</span>
                    <span className="font-medium tabular-nums">{formatMoney(total)}</span>
                  </div>
                  <div className="h-2.5">
                    <div
                      className="h-full rounded-r bg-primary"
                      style={{ width: `${(total / largest) * 100}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </Card>
        )}
      </div>

      <div className="grid gap-6">
        <Card className="p-6">
          <h2 className="mb-4 text-lg">Add an expense</h2>
          <form onSubmit={addExpense} className="grid items-end gap-4 sm:grid-cols-2">
            <Field label="What for">
              <Input name="title" required placeholder="Light and sound show" />
            </Field>
            <Field label="Amount (₹)">
              <Input name="amount" type="number" min={1} step="any" required />
            </Field>
            <Field label="Category">
              <Select name="category">
                {categories.map((category) => (
                  <option key={category}>{category}</option>
                ))}
              </Select>
            </Field>
            <Button type="submit">Add expense</Button>
          </form>
        </Card>

        {expenses.length === 0 ? (
          <EmptyState icon={Receipt} title="No expenses yet">
            Add one to see where the money goes.
          </EmptyState>
        ) : (
          <Card>
            <ul aria-label="Expenses" className="divide-y divide-line">
              {expenses.map((expense) => {
                const Icon = icons[expense.category]
                return (
                  <li key={expense.id} className="flex items-center gap-3 px-4 py-3">
                    <span className="grid size-10 shrink-0 place-items-center rounded-control bg-tint text-primary">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-medium">{expense.title}</p>
                      <p className="text-sm text-muted">{expense.category}</p>
                    </div>
                    <span className="font-medium tabular-nums">{formatMoney(expense.amount)}</span>
                    <Button
                      variant="danger"
                      size="icon"
                      aria-label={`Remove ${expense.title}`}
                      onClick={() =>
                        setBudget((current) => ({
                          ...current,
                          expenses: current.expenses.filter((item) => item.id !== expense.id),
                        }))
                      }
                    >
                      <Trash2 className="size-4" />
                    </Button>
                  </li>
                )
              })}
            </ul>
          </Card>
        )}
      </div>
    </div>
  )
}
