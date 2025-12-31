import React from 'react';
import { FadeIn, SlideInLeft, SlideInRight, ScaleIn, StaggerContainer } from './ScrollAnimation';

export const AnimatedSection = ({ 
  children, 
  animation = 'fade', 
  delay = 0, 
  duration = 0.6,
  className = '',
  y = 30,
  ...props 
}) => {
  const animations = {
    fade: FadeIn,
    slideLeft: SlideInLeft,
    slideRight: SlideInRight,
    scale: ScaleIn
  };

  const AnimationComponent = animations[animation] || FadeIn;

  return (
    <AnimationComponent
      delay={delay}
      duration={duration}
      y={animation === 'fade' ? y : undefined}
      className={className}
      {...props}
    >
      {children}
    </AnimationComponent>
  );
};

export const AnimatedGrid = ({ children, className = '', staggerDelay = 0.1 }) => {
  return (
    <StaggerContainer staggerDelay={staggerDelay} className={className}>
      {children}
    </StaggerContainer>
  );
};