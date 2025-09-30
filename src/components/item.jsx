import PropTypes from "prop-types";
function Item({marca_modelo, ano_lancamento, categoria, notapessoal}) {
return (
        <>
            <li><h3>{marca_modelo} - {ano_lancamento}, categoria: {categoria} / Nota: {notapessoal}</h3></li>  
        </>
    )
}

Item.propTypes = {
     marca_modelo: PropTypes.string.isRequired,
     ano_lancamento: PropTypes.number.isRequired,
     categoria: PropTypes.string.isRequired,
     notapessoal: PropTypes.number.isRequired,
}
export default Item;