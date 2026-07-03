import { Show, SignInButton, SignUpButton, UserButton } from '@clerk/react'
import './App.css'

export function App() {
  return (
  <div>
    <h1>Chat App</h1>
    <header>
        <Show when="signed-out">
          <SignInButton mode="modal"/>
          <SignUpButton mode="modal"/>
        </Show>
        <Show when="signed-in">
          <UserButton />
        </Show>
      </header>
  </div>
  )
}


