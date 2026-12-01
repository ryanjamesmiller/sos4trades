/* =============================================================
   Legacy Community Route
   The SOS Pipeline Builders Network (Skool) shut down 12/01/26.
   Old links land on the home page instead of a dead Skool group.
   ============================================================= */
import { Redirect } from "wouter";

export default function Community() {
  return <Redirect to="/" />;
}
