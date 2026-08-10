import Card from "@/components/card";

type User = {
  id: number;
  name: string;
  email: string;
  username: String;
  company : Company;
};

type Company = {
    name: string;
    catchPhrase: string;
    bs: string;
}

async function App() {
  const response = await fetch(
    "https://jsonplaceholder.typicode.com/users"
  );

  const users = await response.json();

  return (
    <div>
        <Card user={users} />
    </div>
  );
}

export default App;