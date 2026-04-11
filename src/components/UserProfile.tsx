type Props = {
    firstname : string ;
    lastname : string ;
    email : string ;
    birhyear : number ;
}

 export function UserProfile (props: Props) {
return <>
<p>{props.firstname}</p>
 <p>{props.lastname}</p>
 <p>{props.email}</p>
 <p>{props.birhyear}</p>
 </>
}