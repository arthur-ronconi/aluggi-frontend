import LogoButton from "@/app/components/ui/LogoButton";
import RegisterForm from "./RegisterForm";

export default function Register() {
  return (
    <div className="w-full flex flex-col items-center gap-4">
      <LogoButton mode="light" />
      <div className="flex flex-col gap-2 items-center bg-indigo-50 p-8 rounded divide-y-2 divide-indigo-500 w-1/4">
        <p className="text-xl font-bold text-indigo-500">Cadastrar</p>
        <div className="pb-2 w-full">
          <RegisterForm />
        </div>
      </div>
    </div>
  );
}
