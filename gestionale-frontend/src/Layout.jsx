import { Outlet, Link } from "react-router"

function Layout() {

    return (
        <div className="flex h-full">
            <div className="flex flex-col gap-[20px] p-[12px] bg-gray-800 w-[300px] h-full text-white">
                <div className="text-center">
                    <h2 className="text-[18px] font-medium">Gestionale SpringReact</h2>
                </div>

                <div className="">
                    <div className="flex flex-col gap-[14px]">
                        <Link to="/">Dashboard</Link>

                        <Link to="/utenti">Utenti</Link>
                        <Link to="/pagine">Pagine</Link>
                        <Link to="/articoli">Articoli</Link>
                        <Link to="/categorie">Categorie</Link>
                        <Link to="/prodotti">Prodotti</Link>
                    </div>
                </div>
            </div>

            <div className="w-full h-full p-[16px]">
                <Outlet />
            </div>
        </div>
    )
}

export default Layout