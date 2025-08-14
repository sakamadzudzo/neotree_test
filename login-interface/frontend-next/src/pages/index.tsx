import React from "react";
import { Button, Input, Form } from "@heroui/react";
import InlineError from "./../components/InlineError";
import { CheckIcon, SignInIcon } from "@phosphor-icons/react";
import InlineSuccess from "@/components/InlineSuccess";
import Head from "next/head";

export default function Home({
  incrementLoading,
  decrementLoading,
}: {
  incrementLoading: () => void;
  decrementLoading: () => void;
}) {
  const [username, setUsername] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);
  const [msg, setMsg] = React.useState<string | null>(null);
  const [statusCode, setStatusCode] = React.useState(0);
  const [attempted, setAttempted] = React.useState(false);
  const [loginStatus, setLoginStatus] = React.useState(false);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setMsg(null);
    setAttempted(true);
    setStatusCode(0);
    incrementLoading();

    try {
      const res = await fetch(
        `/api/login?action=login&username=${username}&password=${password}`,
        {
          method: "GET",
          headers: { "Content-Type": "application/json" },
        }
      );
      decrementLoading();

      if (!res.ok) {
        const data = await res.json();
        setError(data.error || "Login failed");
        setStatusCode(res.status || 500);
        setLoginStatus(false);
        return;
      }

      const data = await res.json();
      setMsg(`Login successful for [${data.username}]`);
      setLoginStatus(true);
    } catch (err: any) {
      setError("Network error");
      setStatusCode(err.status || 500);
      decrementLoading();
    }
  };

  return (
    <div className="w-dvh h-dvh flex flex-col justify-center items-center">
      <Head>
        <title>NeoTree Practical Interview</title>
      </Head>
      <h1 className="w-1/4 text-2xl flex justify-center mb-10 font-bold">Login</h1>
      <Form onSubmit={onSubmit} className="space-y-4 w-1/4">
        {error && <InlineError statusCode={statusCode} title={error} />}
        {msg && <InlineSuccess statusCode={200} title={msg} />}
        <Input
          isRequired
          label="Username"
          name="username"
          placeholder="Enter your username"
          type="text"
          value={username}
          onValueChange={setUsername}
          size="sm"
          variant="underlined"
          autoFocus={true}
          disabled={loginStatus}
          className={`${loginStatus ? "cursor-not-allowed" : ""}`}
        />
        <Input
          isRequired
          label="Password"
          name="password"
          placeholder="Enter your password"
          type="password"
          value={password}
          onValueChange={setPassword}
          size="sm"
          variant="underlined"
          disabled={loginStatus}
          className={`${loginStatus ? "cursor-not-allowed" : ""}`}
        />
        {!attempted ? (
          <Button
            type="submit"
            color="primary"
            className="w-full"
            endContent={<SignInIcon weight="thin" size={25} />}
          >
            Login
          </Button>
        ) : loginStatus ? (
          <Button
            type="button"
            color="primary"
            className={`${loginStatus ? "cursor-not-allowed" : ""} w-full`}
            disabled={true}
            endContent={<CheckIcon weight="thin" size={25} />}
          >
            LOGGED IN
          </Button>
        ) : (
          <Button
            type="submit"
            color="danger"
            className="w-full"
            endContent={<SignInIcon weight="thin" size={25} />}
          >
            Login
          </Button>
        )}
      </Form>
    </div>
  );
}
