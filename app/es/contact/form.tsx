"use client";
import Link from "@/components/site-link";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
export default function ContactForm() {
  const [state, setState] = useState<"idle" | "loading" | "success" | "error">(
    "idle",
  );
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setState("loading");
    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          organization: data.get("organization"),
          message: data.get("message"),
          website: data.get("website"),
          consent: data.has("consent"),
        }),
      });
      if (!res.ok)
        throw Error(
          "No se pudo enviar la solicitud. Inténtelo de nuevo más tarde.",
        );
      setState("success");
      form.reset();
    } catch {
      setState("error");
    }
  }
  return (
    <>
      <form className="form" onSubmit={submit}>
        <label>
          {"Su nombre "}
          <Input name="name" required maxLength={120} />
        </label>
        <label>
          {"Correo electrónico profesional "}
          <Input name="email" type="email" required maxLength={200} />
        </label>
        <label>
          {"Organización "}
          <Input name="organization" maxLength={200} />
        </label>
        <label>
          {"¿Qué le gustaría consultar? "}
          <Textarea
            name="message"
            required
            maxLength={3000}
            placeholder="El objeto, los sistemas de origen y qué resulta difícil verificar hoy"
          />
        </label>
        <label
          style={{ position: "absolute", left: "-9999px" }}
          aria-hidden="true"
        >
          {"Sitio web "}
          <Input name="website" tabIndex={-1} autoComplete="off" />
        </label>
        <label className="check">
          <Checkbox name="consent" required />{" "}
          <span>
            {
              "Autorizo el tratamiento de los datos facilitados para responder a esta solicitud. "
            }
            <Link href="/es/privacy">{"Condiciones de tratamiento de datos"}</Link>.
          </span>
        </label>
        <Button
          type="submit"
          disabled={state === "loading"}
          style={{ background: "#006342", color: "white", maxWidth: 230 }}
        >
          {state === "loading" ? "Enviando…" : "Enviar solicitud"}
        </Button>
      </form>
      {state === "success" && (
        <p className="notice" role="status">
          {
            "La solicitud se ha guardado para que la revise el equipo del proyecto."
          }
        </p>
      )}
      {state === "error" && (
        <p role="alert" className="notice">
          No se pudo enviar la solicitud. Inténtelo de nuevo más tarde.
        </p>
      )}
    </>
  );
}
