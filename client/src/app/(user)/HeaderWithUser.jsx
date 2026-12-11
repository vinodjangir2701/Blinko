import { getMe } from "@/api/server-api";
import Header from "../components/users/Header";
export default async function HeaderWithUser() {
    const { user } = await getMe();
    return (
        <Header user={user} />
    );
}