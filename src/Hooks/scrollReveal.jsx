import {useEffect, useRef,useState} from 'react';

function useReveal() {
    const ref = useRef(null);
    const [visible, setVisible] = useState(false);

    useEffect (() => {

  const el = ref.current;
        if (!el) return;

  // If already in the viewport on mount, skip the animation
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            setVisible(true);
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    observer.unobserve(entry.target);

                }
            },
            { threshold: 0.40 }
        );

        if (ref.current) {
            observer.observe(ref.current);
        }

        return () => observer.disconnect();

    }, []);

    return [ref,visible];

}
export default useReveal;
