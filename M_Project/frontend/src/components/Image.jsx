import { useState, useEffect } from 'react';

const Image = ({ src, alt, className, fallback = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=500' }) => {
    const [isError, setIsError] = useState(false);

    // Reset error state if src changes
    useEffect(() => {
        setIsError(false);
    }, [src]);

    return (
        <img
            src={isError ? fallback : (src || fallback)}
            alt={alt}
            className={className}
            onError={() => setIsError(true)}
            loading="lazy"
        />
    );
};

export default Image;
