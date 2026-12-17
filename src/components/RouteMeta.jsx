// src/components/RouteMeta.jsx
// Sets the page title, description and canonical link for search engines
// whenever the route changes. The rules live in src/utils/seo.js.
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { applyMeta, metaForPath } from "../utils/seo";

export default function RouteMeta() {
  const { pathname } = useLocation();
  useEffect(() => {
    applyMeta(metaForPath(pathname));
  }, [pathname]);
  return null;
}
