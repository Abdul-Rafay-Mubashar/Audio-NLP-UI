import React, { useState } from 'react';


const Sucess = (props) => {
    return (
        <div class="alert alert-success" role="alert">
            <strong>{props.Type}! </strong>{props.Msg}
        </div>

    );
};

export default Sucess;