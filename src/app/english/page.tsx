import { permanentRedirect } from "next/navigation";

export default function DeprecatedEnglishRouteRedirect() {
  permanentRedirect("/");
}
