import { Component, type ReactNode } from 'react'

interface Props {
  fallback: ReactNode
  children: ReactNode
}

/** Isola falhas (ex.: contexto WebGL perdido) para não derrubar a página inteira. */
export class ErrorBoundary extends Component<Props, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() {
    return { failed: true }
  }
  componentDidCatch(error: unknown) {
    console.error('[ErrorBoundary]', error)
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}
