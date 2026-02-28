import {Switch, Route} from 'react-router-dom'

import ProtectedRoute from './components/ProtectedRoute'

import Jobs from './components/Jobs'

import JobItem from './components/JobItem'

import Login from './components/Login'

import Home from './components/Home'

import NotFound from './components/NotFound'

import './App.css'

// Replace your code here
const App = () => (
  <Switch>
    <Route path="/login" component={Login} />
    <ProtectedRoute exact path="/" component={Home} />
    <ProtectedRoute exact path="/jobs" component={Jobs} />
    <ProtectedRoute path="/jobs/:id" component={JobItem} />
    <Route path="/not-found" component={NotFound} />
    <Route component={NotFound} />
  </Switch>
)

export default App
