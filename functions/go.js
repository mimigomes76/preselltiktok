export async function onRequest(context) {
  const country = context.request.cf?.country || "UNKNOWN";

  if (country === "BR") {
    return Response.redirect(
      "https://t.me/hellenvitoriathrbot?start=tktk",
      302
    );
  }

  return Response.redirect(
    "https://t.me/heleenvitoriabot",
    302
  );
}
