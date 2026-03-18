import { useState } from "react";
import { Input } from "../components/Input";
import { Button } from "../components/Button";
import { loginUser } from "../sevices/auth";
import { Text } from "../components/Text";

export const LoginForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);

    if (!email || !password) {
      setError("Email e password obbligatorie");
      return;
    }

    try {
      await loginUser({ email, password });
      window.location.reload();
    } catch (error) {
      console.log(error);
      setError("Credenziali non valide");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-end gap-3 text-white">
      <Input
        label="Email"
        id="email"
        type="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
      />

      <Input
        label="Password"
        id="password"
        type="password"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
      />

      <Button type="submit">
        Login
      </Button>

      {error && <Text textColor="red">{error}</Text>}
    </form>
  );
};