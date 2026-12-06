import { Component } from 'react';
import type { ReactNode } from 'react';
import type { NodeMount } from './portal-dom';

type Props = { mount: NodeMount; children: ReactNode };
/** A broken owner icon must not unmount the host app or disable other features. */
export class NodeBoundary extends Component<
  Props,
  { failed: boolean; node: ReactNode }
> {
  state = { failed: false, node: this.props.children };
  private warned = false;
  static getDerivedStateFromError() {
    return { failed: true };
  }
  static getDerivedStateFromProps(props: Props, state: { node: ReactNode }) {
    return props.children === state.node
      ? null
      : { node: props.children, failed: false };
  }
  componentDidCatch() {
    if (!this.warned)
      console.warn('a11ylens: custom React content failed; using the default.');
    this.warned = true;
  }
  componentDidMount() {
    this.props.mount.fallback.hidden =
      !this.state.failed &&
      this.props.children !== undefined &&
      this.props.children !== null &&
      this.props.children !== false &&
      this.props.children !== '';
  }
  componentDidUpdate() {
    this.props.mount.fallback.hidden =
      !this.state.failed &&
      this.props.children !== undefined &&
      this.props.children !== null &&
      this.props.children !== false &&
      this.props.children !== '';
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}
