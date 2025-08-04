
"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { signInWithEmail, signUpWithEmail } from "./actions";

const authSchema = z.object({
  email: z.string().email({ message: "Please enter a valid email address." }),
  password: z
    .string()
    .min(6, { message: "Password must be at least 6 characters long." }),
});

type UserAuthFormValues = z.infer<typeof authSchema>;

export function AuthForm() {
  const router = useRouter();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = React.useState(false);
  const [isSignUp, setIsSignUp] = React.useState(false);
  
  // To prevent hydration mismatch, we ensure the component is mounted on the client
  // before rendering content that depends on client-side state.
  const [isClient, setIsClient] = React.useState(false);
  React.useEffect(() => {
    setIsClient(true);
  }, []);


  const form = useForm<UserAuthFormValues>({
    resolver: zodResolver(authSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: UserAuthFormValues) => {
    setIsLoading(true);

    const { email, password } = data;
    let result;

    if (isSignUp) {
      result = await signUpWithEmail({ email, password });
    } else {
      result = await signInWithEmail({ email, password });
    }

    setIsLoading(false);

    if (result.success) {
      toast({
        title: isSignUp ? "Account Created" : "Signed In",
        description: isSignUp
          ? "Welcome to AstroWarriors!"
          : "Welcome back!",
      });
      router.push("/");
    } else {
      toast({
        variant: "destructive",
        title: "Authentication Error",
        description: result.error,
      });
    }
  };

  return (
    <div className="grid gap-6">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <div className="grid gap-4">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="sr-only">Email</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="name@example.com"
                      type="email"
                      autoCapitalize="none"
                      autoComplete="email"
                      autoCorrect="off"
                      disabled={isLoading}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="sr-only">Password</FormLabel>
                  <FormControl>
                    <Input
                      type="password"
                      placeholder="password"
                      disabled={isLoading}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button disabled={isLoading || !isClient} className="bg-primary hover:bg-primary/90">
              {isLoading && (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              )}
              {isClient && (isSignUp ? "Sign Up" : "Sign In")}
            </Button>
          </div>
        </form>
      </Form>
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
           {isClient && (
            <span className="bg-background px-2 text-muted-foreground">
              {isSignUp ? "Already have an account?" : "Don't have an account?"}
            </span>
           )}
        </div>
      </div>
      <Button
        variant="outline"
        onClick={() => setIsSignUp(!isSignUp)}
        disabled={isLoading || !isClient}
      >
        {isClient && (isSignUp ? "Sign In" : "Sign Up")}
      </Button>
    </div>
  );
}
