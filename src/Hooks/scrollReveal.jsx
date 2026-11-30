import {useEffect, useRef,useState} from 'react';

function useReveal() {
    const ref = useRef(null);
    const [visible, setVisible] = useState(false);

    useEffect (() => {

  const el = ref.current;
        if (!el) return;

 let rafId;
    let observer;

    rafId = requestAnimationFrame(() => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        setVisible(true);
        return; // already in view, nothing to observe
      }

      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        },
        { threshold: 0.4, rootMargin: '0px 0px -10% 0px' }
      );

      observer.observe(el);
    });

    // ← THIS is the cleanup React actually uses
    return () => {
      cancelAnimationFrame(rafId);
      if (observer) observer.disconnect();
    };
  }, []);
    return [ref,visible];

}
export default useReveal;
