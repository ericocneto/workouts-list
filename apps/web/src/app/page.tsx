'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import SelectWeekDay from '@/components/SelectWeekDay'
import Navbar from '@/components/Navbar'

export default function Home() {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    
    const data = {title, description}

    const respnse = await fetch("http://localhost:3333/workouts", {
      method: "POST",
      body: JSON.stringify(data)
    })


    console.log({
      title: title,
      description: description
    })
  }

  return (
    <div className='w-screen h-screen flex flex-col justify-baseline'>
      <Navbar/>
    <div className="flex h-full w-full items-center justify-center">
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
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <div><SelectWeekDay/></div>
        <Button type="submit" className="cursor-pointer">
          create
        </Button>
      </form>
    </div>
    </div>
  )
}