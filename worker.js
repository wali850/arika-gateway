// Arika public gateway. Forwards every request to the space worker,
// adding the platform's public-access header the space worker requires.
// The app's own signup/login is the real access control.
// This worker keeps the name "facebook-whatsapp-app" so the public URL
// the APK loads (https://facebook-whatsapp-app.essamohammadahmadi7.workers.dev)
// does not change.
export default {
  async fetch(request, env) {
    const headers = new Headers(request.headers);
    headers.set(
      "x-cloudflare-spaces-public-access",
      env.SPACE_SHORTCODE,
    );
    const init = {
      method: request.method,
      headers,
      redirect: "manual",
    };
    if (request.method !== "GET" && request.method !== "HEAD") {
      init.body = request.body;
    }
    return env.SPACE.fetch(new Request(request.url, init));
  },
};
