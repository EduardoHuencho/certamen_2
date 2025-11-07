import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { useState } from 'react';

function TablaComponent({entradaData}) {
    //const [venta, setVentas] = useState([]);

  return (
    <>
        <DataTable value={entradaData}>
            <Column field="dia" header="Dia"></Column>
            <Column field="pelicula" header="Pelicula"></Column>
            <Column field="cantidad" header="Cantidad"></Column>
            <Column header="Valor"></Column>
        </DataTable>
    </>
  )
}   

export default TablaComponent
