import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import MainContainer from "../components/MainContainer";

const Users = ({users}) => {

    return (
         <MainContainer keywords={'Користувачі'}>
            <h1>Користувачі</h1>
            <ul>
                {users.map( user => 
                    <li key={user.id}>
                        <Link href={`/users/${user.id}`} >
                            {user.name}                        
                        </Link>                    
                    </li>
                )}
            </ul>
        </MainContainer>
    );
};

export default Users;

export async function getStaticProps() {
    const respose = await fetch('https://jsonplaceholder.typicode.com/users');
    const users = await respose.json();

    return {
        props: {users},
    }
}