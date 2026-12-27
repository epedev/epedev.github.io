/** Internal link that respects the deploy base path. */
export const url = (path: string) =>
  import.meta.env.BASE_URL + path.replace(/^\/+|\/+$/g, "") + (path.replace(/\//g, "") ? "/" : "");

/** Allow only web, mail and in-page targets from Markdown. */
export const safeHref = (href: string) => (/^(https?:\/\/|mailto:|#)/i.test(href) ? href : undefined);
