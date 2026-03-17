"use client"
import React, { useCallback, useEffect } from 'react';
import socket from '@/_lib/socket';

const useSocket= () => {
    const connect = useCallback((token?:string)=>{
if(socket.connected)return ;
if(token ){
    socket.auth={token}
}
socket.connect();
socket.on("connected",()=>{
    alert("connected to socket")
})
    })
    useEffect(()=>{
        const token = document.cookie
        .split('; ')
        .find(row => row.startsWith('token='))
        ?.split('=')[1];
        connect(token)
    })
    

    return (
        <div>
            
        </div>
    );
}

export default useSocket;
