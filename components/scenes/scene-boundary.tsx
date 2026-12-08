'use client';

import { Component } from 'react';
import type { ReactNode } from 'react';

export class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: Error) {
    if (process.env.NODE_ENV !== 'production') console.error('SceneBoundary caught:', error);
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}
