import CompraComponent from '../components/CompraComponent';
import TablaComponent from '../components/TablaComponent';
import { useState } from 'react';
//import { Toast } from 'primereact/toast';

function sansamartContainer() {
    //const toast = React.useRef(null);

    const [entradaData, setEntradaData] = useState ([]);

    const handleCreateEntrada = (entradaObjeto) => {
        createEntrada(entradaObjeto);
        //toast.current.show({severity:'success', summary: 'Exitoso', detail:'Entrada/s agregada/s correctamente', life: 3000});
        const data = getEntrada();
        setEntradaData(data);
    };
    

  return (
    <>
        <div className='row'>
            <div className='col'>
                <CompraComponent onCreateEntrada = {handleCreateEntrada}></CompraComponent>
            </div>
            <div className='col'>
                <TablaComponent></TablaComponent>
            </div>
        </div>
    </>
  )
}

export default sansamartContainer
