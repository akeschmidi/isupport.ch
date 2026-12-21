const PAGES_HOST = "isupport-64l.pages.dev";

export default {
  async fetch(request) {
    const incoming = new URL(request.url);
    if (incoming.protocol === "http:" || incoming.hostname === "www.isupport.ch") {
      incoming.protocol = "https:";
      incoming.hostname = "isupport.ch";
      return Response.redirect(incoming.toString(), 301);
    }
    // Set the host on the parsed URL: resolving the path as a string lets "//evil.com" replace the host.
    const target = new URL(incoming);
    target.hostname = PAGES_HOST;
    const headers = new Headers(request.headers);
    headers.set("Host", PAGES_HOST);
    headers.delete("cf-connecting-ip");

    return fetch(target, {
      method: request.method,
      headers,
      body: request.method === "GET" || request.method === "HEAD" ? undefined : request.body,
      redirect: "manual",
    });
  },
};
