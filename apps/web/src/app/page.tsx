'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import SelectWeekDay from '@/components/SelectWeekDay'

export default function Home() {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()

    console.log({
      title: title,
      description: description
    })
  }

  return (
    <div className="flex h-screen w-screen items-center justify-center">
      <form
        className="flex w-96 flex-col gap-4"
        onSubmit={handleSubmit}
        >
        <h1>Create workout</h1>
        <Input
          type="text"
          placeholder="workout title"
          value={title}
          onChange={(e) => setTitle(e.target.value)} required
        />
        <Input
          type="text"
          placeholder="description (optional)"
          value={title}
          onChange={(e) => setDescription(e.target.value)}
        />
        <div><SelectWeekDay/></div>
        <Button type="submit" className="cursor-pointer">
          create
        </Button>
      </form>
    </div>
  )
}