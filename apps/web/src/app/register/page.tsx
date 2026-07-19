"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function Register(){
    return <div className="flex flex-col w-screen h-screen justify-center items-center">
        <form>
            <Input type="email" required placeholder="email@example.com"/>
            <Input type="password" required/>
            <Button>create account</Button>
        </form>
    </div>
}
