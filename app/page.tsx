import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-between p-24">
      <h1 className="text-4xl font-bold">Welcome to DODL!</h1>
      <p className="mt-4 text-lg text-gray-600">
        This is the home page of your Next.js application.
      </p>
      <Button className="mt-6">Get Started</Button>
    </div>
  );
}
