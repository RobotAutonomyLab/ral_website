import React from 'react';
import { Link } from 'react-router-dom';

// A #/ URL belongs to the lab's HashRouter; other resources keep their own URL.
export default function ResourceLink({ href = '', children, ...props }) {
    if (href.startsWith('#/')) {
        return <Link to={href.slice(1)} {...props}>{children}</Link>;
    }
    return <a href={href} target="_blank" rel="noopener noreferrer" {...props}>{children}</a>;
}
