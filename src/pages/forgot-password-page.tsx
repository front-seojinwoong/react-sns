import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import useRequestPasswordReset from "@/hooks/mutations/use-request-password-reset";
import { generateErrorMessage } from "@/lib/error";
import { useState } from "react";
import { toast } from "sonner";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const {
    mutate: requestpasswordResetEmail,
    isPending: isRequestPasswordResetEmailPending,
  } = useRequestPasswordReset({
    onSuccess: () => {
      toast.info("인증 메일이 잘 발송되었습니다", {
        position: "top-center",
      });
      setEmail("");
    },
    onError: (error) => {
      const message = generateErrorMessage(error);
      toast.error(message, {
        position: "top-center",
      });
      setEmail("");
    },
  });

  const handleSendEmailClick = () => {
    if (email.trim() === "") return;
    requestpasswordResetEmail(email);
  };
  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-1">
        <div className="text-xl font-bold">비밀번호를 잊으셨나요?</div>
        <div className="text-muted-foreground">
          이메일로 비밀번호를 재설정 할 수 있는 인증 링크를 보내드립니다.
        </div>
      </div>
      <Input
        className="py-6"
        placeholder="example@abc.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        disabled={isRequestPasswordResetEmailPending}
      />
      <Button
        onClick={handleSendEmailClick}
        className="w-full"
        disabled={isRequestPasswordResetEmailPending}
      >
        인증 메일 요청하기
      </Button>
    </div>
  );
}
