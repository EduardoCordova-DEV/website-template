import { Button } from '@/components/ui/button'

export const Main = () => {
  return (
    <div className="flex flex-col items-center justify-center p-4">
      <h1>Welcome to Vite + React! 🚀</h1>
      <p className="text-center">
        This is a template for a React project using Vite as the build tool. You
        can start editing the code in <code>src/main.tsx</code> and see the
        changes in real-time.
      </p>
      <br />
      <h2>TailwindCSS, ShadCN UI and Lucide React Icons 🎨</h2>
      <br />
      <Button>Click me!</Button>
    </div>
  )
}
