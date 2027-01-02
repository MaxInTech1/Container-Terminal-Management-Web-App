"use client";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input"
import { useState } from "react";
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import Image from "next/image";




export default function LoginForm() {

  const router = useRouter();
  const [username, setUsername] = useState("Admin");
  const [password, setPassword] = useState("123");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/Home");
  };
  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center gap-6 bg-linear-to-b from-[#171c47] to-[#27277a] p-6">
      <Image
        src="/dp-world-logo-dark.png"
        width={160}
        height={48}
        alt="DP World Logo"
        className="w-40 h-auto mx-auto block" />
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-xl align-items-center justify-center text-center font-semibold">
            Sign in to DP World Djen Djen
          </CardTitle>
          <CardDescription className="text-center">
            Use your yard operator credentials to continue.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="grid gap-4">
            <FieldGroup>
              <Field>
                <FieldLabel className="text-sm font-medium">
                  Username
                </FieldLabel>
                <Input
                  id="username"
                  type="text"
                  placeholder="Username"
                  required
                  onChange={(e) => setUsername(e.target.value)}
                  value={username}
                  className=" h-10 gap-5"
                />
              </Field>
              <Field>
                <div className="flex items-center">
                  <FieldLabel className="text-sm font-medium">Password</FieldLabel>
                  <a
                    href="#"
                    className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                  >
                  </a>
                </div>
                <Input
                  id="password"
                  type="password"
                  required
                  onChange={(e) => setPassword(e.target.value)}
                  value={password}
                  className=" h-10 gap-5"
                />
              </Field>
              <Field>
                <Button type="submit" className="hover:bg-green-600 cursor-pointer h-10 gap-5 text-sm font-medium">
                  Login
                </Button>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}

