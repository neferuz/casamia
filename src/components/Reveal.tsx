'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

export default function Reveal({ 
  children, 
  delay = 0, 
  duration = 0.8, 
  y = 40,
  x = 0,
  direction = 'up'
}: { 
  children: ReactNode, 
  delay?: number, 
  duration?: number, 
  y?: number, 
  x?: number,
  direction?: 'up' | 'down' | 'left' | 'right'
}) {
    let initialX = x;
    let initialY = y;

    if (direction === 'left') initialX = -x || -40;
    if (direction === 'right') initialX = x || 40;
    if (direction === 'down') initialY = -y || -40;
    if (direction === 'up' && initialY === 0) initialY = 40;

    return (
        <div style={{ position: 'relative', overflow: 'hidden' }}>
            <motion.div
                initial={{ opacity: 0, y: initialY, x: initialX }}
                whileInView={{ opacity: 1, y: 0, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: duration, delay: delay, ease: [0.33, 1, 0.68, 1] }}
            >
                {children}
            </motion.div>
        </div>
    );
}
