import { Link, NavLink, Outlet } from "react-router"

const Dummy1 = () => {
    return (
        <>
            <nav>
                <Link to='/dummy2'>На первую страницу</Link>
                <NavLink to='/activated'>На вторую страницу</NavLink>
            </nav>
            <Outlet />
        </>
    )
}
export default Dummy1