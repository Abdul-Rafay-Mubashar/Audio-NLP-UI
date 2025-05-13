import React, { useState } from 'react';


const Danger = (props) => {
    return (
        <div class="alert alert-danger" role="alert">
            <strong>{props.Type}! </strong>{props.Msg}
        </div>

    );
};

export default Danger;