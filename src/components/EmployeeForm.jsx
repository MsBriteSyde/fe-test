import React from 'react'


export const EmployeeForm = () => {
    return (
        <>
            <div className="input-group mb-3">
                <button type="button" className="btn btn-outline-secondary">Action</button>
                <button type="button" className="btn btn-outline-secondary dropdown-toggle dropdown-toggle-split" data-bs-toggle="dropdown" aria-expanded="false">
                   
                </button>
                <ul className="dropdown-menu">
                    <li><a className="dropdown-item" href="#">Action</a>topdown</li>
                    <li><a className="dropdown-item" href="#">HELOOOOOOOOOOOOOOOO</a></li>
                    <li><a className="dropdown-item" href="#">Something else here</a></li>
                    <li><hr className="dropdown-divider" /></li>
                    <li><a className="dropdown-item" href="#">Separated link</a></li>
                </ul>
                <input type="text" className="form-control" aria-label="Text input with segmented dropdown button" />
            </div>


        </>
    );
};