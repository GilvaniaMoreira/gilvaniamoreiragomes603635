import { useRef, useCallback, useEffect } from "react"

export function useInfiniteScroll(onIntersect: () => void, options: IntersectionObserverInit = { threshold: 1.0 }) {
    const observer = useRef<IntersectionObserver | null>(null)
    const triggerRef = useRef<HTMLDivElement>(null)

    const callback = useCallback((entries: IntersectionObserverEntry[]) => {
        const [entry] = entries
        if (entry.isIntersecting) {
            onIntersect()
        }
    }, [onIntersect])

    useEffect(() => {
        if (!triggerRef.current) return

        observer.current = new IntersectionObserver(callback, options)
        observer.current.observe(triggerRef.current)

        return () => {
            if (observer.current) {
                observer.current.disconnect()
            }
        }
    }, [callback, options])

    return triggerRef
}
