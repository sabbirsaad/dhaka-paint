import PasswordForm from "@/components/admin/PasswordForm";
import { MIN_PASSWORD_LENGTH, adminUsername, passwordSource } from "@/lib/admin/password";
import { getT } from "@/lib/admin/lang-server";

export const dynamic = "force-dynamic";

export default async function AccountPage() {
  const t = await getT();
  const source = passwordSource();
  return (
    <>
      <div className="page-head">
        <div>
          <h1>{t("nav.account")}</h1>
          <p>
            {t("acc.signedInA")}
            <strong>{adminUsername()}</strong>
            {t("acc.signedInB")}
          </p>
        </div>
      </div>
      {source === "default" && <p className="notice notice-warn password-note">{t("acc.defaultWarn")}</p>}
      <PasswordForm minLength={MIN_PASSWORD_LENGTH} />
      <p className="muted password-note">
        {t("acc.noteA")}
        <code>.env.local</code>
        {t("acc.noteB")}
      </p>
    </>
  );
}
