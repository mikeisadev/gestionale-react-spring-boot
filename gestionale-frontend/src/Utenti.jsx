
function Utenti() {

    return (
        <div className="flex flex-col gap-[20px]">
            <div>
                <h1 className="text-3xl font-semibold mb-[8px]">Gestione utenti</h1>
                <p>Qui potrai gestire tutti i tuoi utenti</p>
            </div>

            <div className="w-full">
                <h2 className="text-[20px] font-semibold mb-[8px]">Aggiungi un nuovo utente</h2>
                
                <form className="flex flex-col gap-[15px] w-full">
                    <div className="w-full">
                        <label>Nome dell'utente</label>
                        <input className="input-style" type="text" name="nome" placeholder="Inserisci il nome dell'utente" />
                    </div>
                    
                    <div className="w-full">
                        <input className="button-primary" type="submit" value="Aggiungi utente" />
                    </div>
                </form>
            </div>
        </div>
    )
}

export default Utenti