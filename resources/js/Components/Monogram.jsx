export function initials(name) {
    const words = name.split(/\s+/).filter(Boolean);
    const picked = words.length > 1 ? [words[0], words[words.length - 1]] : words;
    return picked.map((w) => w[0].toUpperCase()).join('');
}

export default function Monogram({ name, className = '' }) {
    return (
        <div
            aria-hidden="true"
            className={`flex items-center justify-center rounded-full bg-accent font-display text-paper ${className}`}
        >
            {initials(name)}
        </div>
    );
}
