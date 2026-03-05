import { useState } from "react";

const DodPortal = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  return (
    <section className="py-20 px-[10%] text-center animate-fade-in">
      <h2 className="text-3xl md:text-4xl font-bold">Department of Defense Portal</h2>
      <p className="text-muted-foreground mt-2">Authorized users only</p>
      <div className="mt-10 flex flex-col items-center gap-3">
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-72 p-4 bg-input border-none rounded-md text-foreground placeholder:text-muted-foreground"
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-72 p-4 bg-input border-none rounded-md text-foreground placeholder:text-muted-foreground"
        />
        <button className="mt-4 bg-primary text-primary-foreground px-8 py-4 rounded-md font-bold hover:shadow-[0_0_30px_hsl(195_100%_65%/0.5)] transition-all">
          Secure Login
        </button>
      </div>
    </section>
  );
};

export default DodPortal;
