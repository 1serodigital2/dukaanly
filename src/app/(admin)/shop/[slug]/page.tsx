// import ActiveStoreSync from "@/src/components/shops/ActiveStoreSync";
import { getStore } from "@/src/features/shops/server-api";
import Link from "next/link";

interface PageProps {
  params: Promise<{ slug: string }>;
}
const StorePage = async ({ params }: PageProps) => {
  const resolvedParams = await params;
  const slug = resolvedParams.slug;

  console.log("[StorePage] slug", slug);

  const data = await getStore(slug);

  console.log("[StorePage] data", data);

  if (data?.length === 0 || !data) return <p>Data not found</p>;

  // const { setActiveStore } = useShop();

  // setActiveStore({ shopId: data.id, storeSlug: data.slug });
  //   console.log(
  //   "Resend API Key exists:",
  //   !!process.env.RESEND_API_KEY
  // );

  return (
    <>
      {/* <ActiveStoreSync storeId={data.id} storeSlug={data.slug} /> */}
      <h1 className="mb-5">Store detail</h1>
      <div className="border rounded-xl p-6 relative">
        <Link href={`${slug}/edit`}>Edit</Link>
        <div className="mb-5">
          <div>
            <small>Logo</small>
          </div>
          <div className="p-3 border-dashed border rounded-xl w-max">
            <img
              src="https://placehold.co/200x200"
              alt=""
              className="rounded-xl"
            />
          </div>
        </div>
        <div>
          <div>
            <small>Shop name</small>
          </div>
          <div className="mb-4">{data.name}</div>
          <div>
            <small>email</small>
          </div>
          <div className="mb-4">{data.email}</div>
          <div>
            <small>Phone</small>
          </div>
          <div className="mb-4">{data.phone}</div>
          <div>
            <small>Shop slug</small>
          </div>
          <div className="mb-4">{data.slug}</div>
          <div>
            <small>Shop address</small>
          </div>
          <div className="mb-4">{data.address}</div>
        </div>
      </div>
    </>
  );
};

export default StorePage;
