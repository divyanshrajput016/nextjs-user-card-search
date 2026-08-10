"use client";
import {useState} from "react";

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

type Props = {
  user: User[];
};

function Card({ user }: Props) {

  const [searchUser, setSearchUser] = useState("");

  const filteredUser = user.filter((user: User) =>
    user.name.toLowerCase().includes(searchUser.toLowerCase())
  );

  return (
    <div>
    
      <div className="flex justify-center items-center my-4 mx-8">
        <input 
        type="text" 
        value={searchUser}
        placeholder="Search User"
        className="border border-gray-300 rounded-md p-2 mb-4 w-full"
        onChange={(e) => setSearchUser(e.target.value)}
         />
      </div>

      <div className="flex  flex-wrap gap-10 my-4 mx-8">
              {filteredUser.map((user: any) => (
        <div key={user.id} className="bg-white text-black h-100 w-70 rounded-2xl p-4 flex flex-col">
          <div className="flex justify-center flex-col items-center my-4">
            <h1 className="text-2xl font-bold">User Details</h1>
            <h2>{user.name}</h2>
            <p>{user.email}</p>
          </div>

          <div className="flex justify-center flex-col gap-2 my-4">
            <h1 className="text-2xl font-bold">Company Details</h1>
            <p><span className="font-bold">Company: </span>{user.company.name}</p>
            <p><span className="font-bold">Catch Phrase: </span>{user.company.catchPhrase}</p>
            <p><span className="font-bold">BS: </span>{user.company.bs}</p>
          </div>

        </div>
      ))}
      </div>


    </div>

  );
}

export default Card;