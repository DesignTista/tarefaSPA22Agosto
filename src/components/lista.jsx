import Item from "./item";

function Lista() {

    return (
        <>
            <h2>Computadores fodas</h2>
            <ul>
                <Item marca_modelo="Commodore 64" ano_lancamento={1982} categoria="P" notapessoal={8}/>
                <Item marca_modelo="Apple II" ano_lancamento={1977} categoria="O" notapessoal={7}/>
                <Item marca_modelo="Timex Sinclair 1000" ano_lancamento={1982} categoria="P" notapessoal={6}/>
                <Item marca_modelo="Deep Blue" ano_lancamento={1996} categoria="P" notapessoal={9}/>
                <Item marca_modelo="MSX" ano_lancamento={1983} categoria="P" notapessoal={8}/>
                <Item marca_modelo="iMac" ano_lancamento={1998} categoria="P" notapessoal={10}/>
                <Item marca_modelo="Commodore Amiga" ano_lancamento={1985} categoria="P" notapessoal={10}/>
                <Item marca_modelo="ZX Spectrum" ano_lancamento={1982} categoria="P" notapessoal={7}/>
                <Item marca_modelo="IBM PC" ano_lancamento={1981} categoria="P" notapessoal={10}/>
                <Item marca_modelo="ENIAC" ano_lancamento={1943} categoria="S" notapessoal={6}/>
            </ul>
        </>
    )
}
export default Lista;