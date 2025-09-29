import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Temporary inline pages (no missing files)
function Example() {
    return <h1>Example Page</h1>;
}

function Home() {
    return <h1>Home Page</h1>;
}

// ✅ This is the default export
export default function Routers() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<Example />} />
                <Route path="/home" element={<Home />} />
            </Routes>
        </Router>
    );
}
