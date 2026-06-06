import { createBrowserRouter, RouterProvider } from "react-router";
import { TodoList } from "./components/TodoList";
import Dummy1 from "./components/Dummy1";
import Dummy2 from "./components/Dummy2";
import Dummy3 from "./components/Dummy3";
import Posts from "./components/Posts";

const router = createBrowserRouter([
  {
    path: '/',
    Component: Dummy1,
    children: [{
      path: 'dummy2',
      Component: Dummy2
    },
    {
      path: 'posts',
      Component: Posts
    },
    {
      path: 'activated',
      Component: Dummy3
    }],
  },

])

function App() {

  return (
    <>
      <RouterProvider router={router} />
      {/* <TodoList/> */}
    </>
  )
}
export default App;