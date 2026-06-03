import {useRouter} from "next/router";
import styles from '../../styles/user.module.scss';
import MainContainer from "../../components/MainContainer";

export default function User({user}) {
    
    const {query} = useRouter()

    console.log(query.id);
    return (
        <MainContainer keywords={`Користувач ${user.name}`}>
            <div className={styles.user}>
                <h1>Користувач {query.id}</h1>
                <div>Имя {user.name}</div>
            </div>
        </MainContainer>
        
    )
}

export async function getServerSideProps({params}) {
    
    const respose = await fetch(`https://jsonplaceholder.typicode.com/users/${params.id}`);
    const user = await respose.json();

    return {
        props: {user},
    }
}