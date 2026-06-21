import { redirect } from "next/navigation";

export default function Home() {
  // Redirect to the exact path you provided, which will serve moaf.pdf under the hood
  redirect("/ryd/01/aryd/62846i.pdf");
}
