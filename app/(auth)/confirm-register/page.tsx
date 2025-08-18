import LogoButton from "@/app/components/ui/LogoButton";
import ConfirmRegisterForm from "./ConfirmRegisterForm";

export default function ConfirmRegister() {
  return (
    <div className="w-full flex flex-col items-center gap-4">
      <LogoButton mode="light" />
      <div className="flex flex-col gap-2 items-center bg-indigo-50 p-8 rounded divide-y-2 divide-indigo-500 w-1/4">
        <div className="pb-2">
          <p className="text-xl font-bold text-indigo-500">
            Confirmar cadastro
          </p>
        </div>
        <ConfirmRegisterForm />
      </div>
    </div>
  );
}
