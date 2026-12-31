"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Field,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"

export default function LoginForm() {

const router = useRouter();
  const [username, setUsername] = useState("Admin");
  const [password, setPassword] = useState("123");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault(); 
    router.push("/Home");
  };

  return (
    <div className="fixed inset-0 flex min-h-screen w-full items-center justify-center bg-gradient-to-br from-[#17153B] via-[#2E2A72] to-[#3E3C90] p-6 md:p-10">
      <Card className="w-full max-w-4xl">
        <CardContent className="grid p-0 md:grid-cols-2">
          <form className="p-6 md:p-8" onSubmit={handleLogin}>
            <FieldGroup>
              <div className="flex flex-col items-center gap-2 text-center">
                <h1 className="text-2xl font-bold">Welcome</h1>
                <p className="text-balance text-muted-foreground">
                  Login to your DPW Djen Djen account
                </p>
              </div>
              <Field>
                <FieldLabel htmlFor="username">Username</FieldLabel>
                <Input
                  id="username"
                  type="text"
                  placeholder="Username"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </Field>
              <Field>
                <div className="flex items-center">
                  <FieldLabel htmlFor="password">Password</FieldLabel>
                </div>
                <Input
                  id="password"
                  type="password"
                  placeholder="Password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </Field>
              <Field>
                <Button type="submit"> Login </Button>
              </Field>
            </FieldGroup>
          </form>
          <div className="relative hidden bg-muted md:block">
            <img
              src="/dp-world-logo.png" alt="DP World Logo"   
              className="absolute inset-0 h-fit w-full object-cover"    
              />
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
