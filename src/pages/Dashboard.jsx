import Login from './Login';

function Dashboard() {
  return (
    <div>
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <p>Welcome to ReturnFlow Dashboard</p>
      <Login embedded />
    </div>
  );
}

export default Dashboard;