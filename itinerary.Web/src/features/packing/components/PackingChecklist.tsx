import { Backpack, Plus, Trash2 } from 'lucide-react'
import type { SyntheticEvent } from 'react'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { EmptyState } from '@/components/ui/EmptyState'
import { Field, Input, Select } from '@/components/ui/Field'
import { Progress } from '@/components/ui/Progress'
import { cn } from '@/lib/cn'
import { groups, packingStore, type Group } from '../data'

export function PackingChecklist({ tripId }: { tripId: string }) {
  const [items, setItems] = packingStore.useStore(tripId)
  const packed = items.filter((item) => item.packed).length

  function addItem(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)

    setItems((current) => [
      ...current,
      {
        id: crypto.randomUUID(),
        name: String(data.get('name')),
        group: String(data.get('group')) as Group,
        packed: false,
      },
    ])
    form.reset()
  }

  return (
    <div className="grid gap-6">
      <Card className="grid gap-5 p-6">
        <div className="grid gap-2">
          <p className="font-display font-semibold">
            {packed} of {items.length} packed
          </p>
          <Progress value={packed} max={items.length} label="Packing progress" />
        </div>
        <form onSubmit={addItem} className="grid items-end gap-4 sm:grid-cols-[2fr_1fr_auto]">
          <Field label="Item">
            <Input name="name" required placeholder="Rain jacket" />
          </Field>
          <Field label="Group">
            <Select name="group">
              {groups.map((group) => (
                <option key={group}>{group}</option>
              ))}
            </Select>
          </Field>
          <Button type="submit">
            <Plus className="size-4" aria-hidden />
            Add item
          </Button>
        </form>
      </Card>

      {items.length === 0 ? (
        <EmptyState icon={Backpack} title="Your list is empty">
          Add the first thing you don't want to forget.
        </EmptyState>
      ) : (
        <div className="grid items-start gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {groups.map((group) => {
            const inGroup = items.filter((item) => item.group === group)
            if (inGroup.length === 0) return null

            return (
              <Card key={group} className="p-4">
                <h2 className="mb-2 px-2 text-base">{group}</h2>
                <ul>
                  {inGroup.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-center gap-1 rounded-control hover:bg-tint"
                    >
                      <label className="flex min-h-11 flex-1 cursor-pointer items-center gap-3 px-2">
                        <input
                          type="checkbox"
                          className="size-5 accent-primary"
                          checked={item.packed}
                          onChange={() =>
                            setItems((current) =>
                              current.map((other) =>
                                other.id === item.id ? { ...other, packed: !other.packed } : other,
                              ),
                            )
                          }
                        />
                        <span className={cn(item.packed && 'text-muted line-through')}>
                          {item.name}
                        </span>
                      </label>
                      <Button
                        variant="danger"
                        size="icon"
                        aria-label={`Remove ${item.name}`}
                        onClick={() =>
                          setItems((current) => current.filter((other) => other.id !== item.id))
                        }
                      >
                        <Trash2 className="size-4" />
                      </Button>
                    </li>
                  ))}
                </ul>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}
