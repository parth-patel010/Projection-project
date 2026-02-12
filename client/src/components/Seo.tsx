import { useEffect } from "react";

export function Seo(props: { title: string; description?: string }) {
  useEffect(() => {
    document.title = props.title;

    if (!props.description) return;

    const existing =
      document.querySelector<HTMLMetaElement>('meta[name="description"]') ?? null;

    if (existing) {
      existing.setAttribute("content", props.description);
      return;
    }

    const meta = document.createElement("meta");
    meta.setAttribute("name", "description");
    meta.setAttribute("content", props.description);
    document.head.appendChild(meta);
  }, [props.title, props.description]);

  return null;
}
