import { renderHook } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { useIframeAutoHeight } from './useIframeAutoHeight';

describe('useIframeAutoHeight', () => {
  const originalParent = window.parent;
  let mockPostMessage: ReturnType<typeof vi.fn>;
  let resizeObserverCallback: ((entries: any[]) => void) | null = null;
  let mockDisconnect: ReturnType<typeof vi.fn>;
  let mockObserve: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    mockPostMessage = vi.fn();
    mockDisconnect = vi.fn();
    mockObserve = vi.fn();

    // Mock ResizeObserver
    resizeObserverCallback = null;
    (global as any).ResizeObserver = vi.fn().mockImplementation((cb) => {
      resizeObserverCallback = cb;
      return {
        observe: mockObserve,
        disconnect: mockDisconnect,
        unobserve: vi.fn(),
      };
    });
  });

  afterEach(() => {
    Object.defineProperty(window, 'parent', {
      value: originalParent,
      writable: true,
      configurable: true,
    });
    vi.restoreAllMocks();
  });

  it('does not send postMessage when not in an iframe (window.parent === window)', () => {
    Object.defineProperty(window, 'parent', {
      value: window,
      writable: true,
      configurable: true,
    });

    renderHook(() => useIframeAutoHeight());

    expect(mockPostMessage).not.toHaveBeenCalled();
  });

  it('sends postMessage when embedded in an iframe (window.parent !== window)', () => {
    const mockParent = { postMessage: mockPostMessage };
    Object.defineProperty(window, 'parent', {
      value: mockParent,
      writable: true,
      configurable: true,
    });

    renderHook(() => useIframeAutoHeight());

    expect(mockPostMessage).toHaveBeenCalledWith(
      {
        type: 'AVAILLOGIC_DEMO_RESIZE',
        height: expect.any(Number),
      },
      '*'
    );
  });

  it('sends height on window resize event', () => {
    const mockParent = { postMessage: mockPostMessage };
    Object.defineProperty(window, 'parent', {
      value: mockParent,
      writable: true,
      configurable: true,
    });

    renderHook(() => useIframeAutoHeight());
    mockPostMessage.mockClear();

    window.dispatchEvent(new Event('resize'));

    expect(mockPostMessage).toHaveBeenCalledWith(
      {
        type: 'AVAILLOGIC_DEMO_RESIZE',
        height: expect.any(Number),
      },
      '*'
    );
  });

  it('sends height on ResizeObserver trigger', () => {
    const mockParent = { postMessage: mockPostMessage };
    Object.defineProperty(window, 'parent', {
      value: mockParent,
      writable: true,
      configurable: true,
    });

    renderHook(() => useIframeAutoHeight());
    mockPostMessage.mockClear();

    expect(mockObserve).toHaveBeenCalledWith(document.body);
    if (resizeObserverCallback) {
      resizeObserverCallback([]);
    }

    expect(mockPostMessage).toHaveBeenCalledWith(
      {
        type: 'AVAILLOGIC_DEMO_RESIZE',
        height: expect.any(Number),
      },
      '*'
    );
  });

  it('cleans up event listeners and ResizeObserver on unmount', () => {
    const mockParent = { postMessage: mockPostMessage };
    Object.defineProperty(window, 'parent', {
      value: mockParent,
      writable: true,
      configurable: true,
    });

    const { unmount } = renderHook(() => useIframeAutoHeight());

    unmount();

    expect(mockDisconnect).toHaveBeenCalled();

    mockPostMessage.mockClear();
    window.dispatchEvent(new Event('resize'));
    expect(mockPostMessage).not.toHaveBeenCalled();
  });
});
