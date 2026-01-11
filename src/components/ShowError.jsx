import React from 'react'

const ShowError = ({ title = "Error", message= "Failed to load data" }) => {
    return (
        <div className="border border-red-500/30 bg-red-500/5 rounded-lg p-6 text-center">
            <h2 className="text-red-500 font-semibold mb-1">
                {title}
            </h2>
            <p className="text-sm text-neutral-300">
                {message}
            </p>
        </div>
    );
};
export default ShowError