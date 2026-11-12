import { Component } from 'react'
import { hasWebGL } from '../utils/device.js'

// Melindungi aplikasi dari error WebGL: jika WebGL tidak ada / crash, tampilkan fallback.
export default class CanvasGuard extends Component {
  constructor(props) {
    super(props)
    this.state = { failed: false }
  }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error) {
    console.warn('[3D dinonaktifkan]', error?.message)
  }

  render() {
    if (this.state.failed || !hasWebGL()) return this.props.fallback ?? null
    return this.props.children
  }
}
