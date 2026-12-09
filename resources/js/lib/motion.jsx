import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';

const Ctx = createContext({ on: true, toggle: () => {} });
export const useMotionPref = () => useContext(Ctx);

export function MotionProvider({ children }) {
    const [on, setOn] = useState(true);

    useEffect(() => {
        setOn(!document.documentElement.classList.contains('motion-off'));
    }, []);

    const toggle = useCallback(() => {
        setOn((prev) => {
            const next = !prev;
            document.documentElement.classList.toggle('motion-off', !next);
            try { localStorage.setItem('motion', next ? 'on' : 'off'); } catch (e) {}
            return next;
        });
    }, []);

    return (
        <Ctx.Provider value={{ on, toggle }}>
            <MotionConfig reducedMotion={on ? 'never' : 'always'}>{children}</MotionConfig>
        </Ctx.Provider>
    );
}
