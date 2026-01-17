import { Switch, Route, Redirect } from "react-router-dom";
import Register from "./Components/Register";
import UserHome from "./Components/User";
import Login from "./Components/Login";
import NewStore from "./Components/newStore";
import Ratings from "./Components/Ratings";
import AdminDahboard from "./Components/adminDashboard";
import AddUser from "./Components/AddNewUser";
import ChangePassword from './Components/ChangePassword'
import ProtectedRoute from "./Components/ProtectedRoute";
import NotFound from "./Components/NotFound";

function App() {
  return (
    <Switch>
      <Route path="/register" component={Register} />
      <Route path="/login" component={Login} />
      <ProtectedRoute exact path="/" component={UserHome} />
      <ProtectedRoute path="/newStore" component={NewStore} />
      <ProtectedRoute path="/ratings" component={Ratings} />
      <ProtectedRoute path="/admin/dashboard" component={AdminDahboard} />
      <ProtectedRoute path="/newUser" component={AddUser} />
      <ProtectedRoute path="/changePassword" component={ChangePassword} />
      <Route path="/not-found" component={NotFound} />
      <Redirect to="not-found" />
    </Switch>
  );
}

export default App;
