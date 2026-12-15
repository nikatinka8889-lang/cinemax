import { createBrowserRouter } from 'react-router'
import App from './App'
import Home from './Pages/Home/Home'
import MovieDetails from './Pages/MoviesDetails/MoviesDetails'
import NotFound from './Pages/NotFound/NotFound'
import FAQ from './Pages/FAQ/FAQ.JSX'
import About from './Pages/About/About'
const router = createBrowserRouter([
  {
    path: '/',
    Component: App,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: 'movie/:id',
        Component: MovieDetails,
      },
      {
  path: 'faq',
  Component: FAQ
},
{
  path: 'about',
  Component: About
},
      { path: '*', Component: NotFound }
    ],
  },
])

export default router