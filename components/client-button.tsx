"use client"

import {useSyncExternalStore, type ComponentProps} from "react"

const subscribe = () => () => {}
const ready = () => true
const waiting = () => false

export function useHydrated() {
  return useSyncExternalStore(subscribe, ready, waiting)
}

// A natív űrlap ne indítson GET navigációt, amíg a React eseménykezelői nem élnek.
export function ClientButton(props: ComponentProps<"button">) {
  const active = useHydrated()
  return <button {...props} disabled={!active || props.disabled} />
}
