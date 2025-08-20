import React from 'react';

interface ColorBoxProps {
    color: string;
}

function ColorBox({ color }: ColorBoxProps) {
    return (
        <div
            style={{
                width: "200px",
                height: "200px",
                backgroundColor: color,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "white",
                fontWeight: "bold",
                border: "2px solid #ccc",
                borderRadius: "4px",
                boxShadow: "0 2px 5px rgba(0,0,0,0.2)",
                margin: "10px",
            }}
        >
            Box
        </div>
    );
}

export default function Ex4() {
    return (
        <div>
            <h3>Red</h3>
            <ColorBox color="red" />
            <h3>Blue</h3>
            <ColorBox color="blue" />
            <h3>Green</h3>
            <ColorBox color="green" />
        </div>
    );
}