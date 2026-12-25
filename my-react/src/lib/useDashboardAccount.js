import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { isSupabaseConfigured, supabase } from "./supabaseClient";

export default function useDashboardAccount(accountType) {
  const navigate = useNavigate();
  const loginPath = accountType === "owner" ? "/owner/login" : "/client/login";
  const [state, setState] = useState({
    user: null,
    loading: isSupabaseConfigured,
    error: isSupabaseConfigured
      ? ""
      : "Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY to .env.local.",
  });

  useEffect(() => {
    let active = true;

    if (!isSupabaseConfigured || !supabase) {
      return () => {
        active = false;
      };
    }

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event) => {
      if (event === "SIGNED_OUT") {
        navigate(loginPath, { replace: true });
      }
    });

    async function verifyAccount() {
      try {
        const {
          data: { session },
          error: sessionError,
        } = await supabase.auth.getSession();

        if (sessionError) throw sessionError;
        if (!session) {
          navigate(loginPath, { replace: true });
          return;
        }

        const { data: profile, error: profileError } = await supabase
          .from("profiles")
          .select("account_type, full_name")
          .eq("user_id", session.user.id)
          .single();

        if (profileError) {
          const metadataType =
            session.user.user_metadata?.account_type === "owner"
              ? "owner"
              : "client";

          if (
            profileError.code !== "PGRST116" &&
            profileError.code !== "42501"
          ) {
            throw new Error(
              `Could not verify your account. Apply the dashboard database migration. ${profileError.message}`,
            );
          }

          if (active) {
            setState({
              user: {
                ...session.user,
                fullName:
                  session.user.user_metadata?.full_name ||
                  session.user.email,
              },
              loading: false,
              error: "",
            });
          }

          if (metadataType !== accountType) {
            navigate(
              metadataType === "owner"
                ? "/owner/dashboard"
                : "/client/dashboard",
              { replace: true },
            );
          }
          return;
        }

        const metadataType =
          session.user.user_metadata?.account_type === "owner"
            ? "owner"
            : session.user.user_metadata?.account_type === "client"
              ? "client"
              : null;
        const effectiveType = metadataType || profile.account_type;

        if (effectiveType !== accountType) {
          navigate(
            effectiveType === "owner"
              ? "/owner/dashboard"
              : "/client/dashboard",
            { replace: true },
          );
          return;
        }

        if (active) {
          setState({
            user: {
              ...session.user,
              fullName: profile.full_name || session.user.email,
            },
            loading: false,
            error: "",
          });
        }
      } catch (error) {
        if (active) {
          setState({
            user: null,
            loading: false,
            error:
              error instanceof Error
                ? error.message
                : "Could not verify your account.",
          });
        }
      }
    }

    verifyAccount();

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, [accountType, loginPath, navigate]);

  return state;
}
