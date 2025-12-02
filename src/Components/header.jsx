import React from 'react';
import { NavLink } from 'react-router';

const header = () => {
    return (
        <div>
            <nav>
                <NavLink to="/">Home</NavLink>
            </nav>
        </div>
    );
};

export default header;