import { useEffect } from 'react';

export const useScrollAnimations = () => {
  useEffect(() => {
    // Parallax effect
    const handleScroll = () => {
      const scrolled = window.pageYOffset;
      const parallaxSlow = document.querySelectorAll('.parallax-slow');
      const parallaxMedium = document.querySelectorAll('.parallax-medium');
      const parallaxFast = document.querySelectorAll('.parallax-fast');
      
      parallaxSlow.forEach((element) => {
        const speed = 0.2;
        (element as HTMLElement).style.transform = `translateY(${scrolled * speed}px)`;
      });
      
      parallaxMedium.forEach((element) => {
        const speed = 0.5;
        (element as HTMLElement).style.transform = `translateY(${scrolled * speed}px)`;
      });
      
      parallaxFast.forEach((element) => {
        const speed = 0.8;
        (element as HTMLElement).style.transform = `translateY(${scrolled * speed}px)`;
      });
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, {
      threshold: 0.05,
      rootMargin: '0px 0px -100px 0px',
    });

    // Observe all elements with scroll-reveal class
    const elements = document.querySelectorAll('.scroll-reveal, .scroll-reveal-left, .scroll-reveal-right, .scroll-reveal-scale');
    elements.forEach((el) => observer.observe(el));

    // Add scroll listener for parallax
    window.addEventListener('scroll', handleScroll);

    return () => {
      elements.forEach((el) => observer.unobserve(el));
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);
};