import { ViewTransition, type ReactNode } from "react"

// Each page enters and leaves with a blur-and-rise transition.
// It lives in the page (not the layout) so enter and exit actually fire.
export function Page({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      <div>{children}</div>
    </ViewTransition>
  )
}
