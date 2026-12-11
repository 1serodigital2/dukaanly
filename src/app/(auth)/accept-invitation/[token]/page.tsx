const AcceptInvitation = async ({ params }) => {
  const data = await params;
  console.log("[AcceptInvitation] params", params);
  return <h1>accept invitation</h1>;
};

export default AcceptInvitation;
