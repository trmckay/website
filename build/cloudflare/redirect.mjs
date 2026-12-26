export default {
  fetch(request) {
    const destination = new URL("https://tmckay.com");
    destination.pathname = new URL(request.url).pathname;
    return Response.redirect(destination, 301);
  },
};
