import React from 'react';
import A from '../components/A'
import Head from 'next/head';

const MainContainer = ({children, keywords=''}) => {
    return (
        <>
            <Head>
                <meta keywords={"dhfghdfhfg "+ keywords}></meta>
                <title> sd</title>
            </Head>
            <div className='navbar'>
                <A href={'/'} text={'Головна'} />
                <A href={'/users'} text={'Користувачі'} />                
            </div>
            <div>
                {children}
            </div>
            <style jsx>
                {`
                    .navbar {
                        background: orange;
                        padding: 15px;
                    }                    
                `}                
            </style>
        </>
    );
};

export default MainContainer