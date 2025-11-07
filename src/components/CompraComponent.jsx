import { Dropdown } from 'primereact/dropdown';
import { SelectButton } from 'primereact/selectbutton';
import { useState } from 'react';
import { InputNumber } from 'primereact/inputnumber';
import { InputText } from 'primereact/inputtext';
import { FloatLabel } from 'primereact/floatlabel';
import { ListBox } from 'primereact/listbox';
import { Button } from 'primereact/button';

function CompraComponent({onCreateEntrada=()=>{}}) {
    
    const handleClick = () => {
        const entradaObjeto = {
            dia,
            pelicula,
            cantidad,
        };

        onCreateEntrada(entradaObjeto);

    };

    const [dia, setDia] = useState(null);
    const dias = [
        { name: 'Lunes' },
        { name: 'Martes'},
        { name: 'Miercoles'},
        { name: 'Jueves'},
        { name: 'Viernes'},
    ];
    const [pago, setPago] = useState(null);
    const metodos = ['Efectivo', 'Tarjeta'];
    const [numero, setNumero] = useState (1);
    const [ciudad, setCiudad] = useState ("");
    const [pelicula, setPelicula] = useState(null);
    const peliculas = [
        { name: 'Wifi Ralph' },
        { name: 'Dragon Ball Super Broly'},
        { name: 'Cascanueces'},
        { name: 'El Grinch'},
    ];

  return (
    <>
        <div className='m-3'>
            <Dropdown value={dia} onChange={(e) => setDia(e.value)} options={dias} optionLabel="name" 
                placeholder="Selecciona el dia" className="w-full md:w-14rem" />
        </div>
        <div className='m-3'>
            <SelectButton value={pago} onChange={(e) => setPago(e.value)} options={metodos} />
        </div>
        <div className='m-3'>
            <InputNumber maxFractionDigits={0} min={1} max={151} allowEmpty={false} value={numero} onValueChange={(e) => setNumero(e.value)} showButtons buttonLayout="vertical" style={{ width: '4rem' }} 
                decrementButtonClassName="p-button-danger" incrementButtonClassName="p-button-danger" incrementButtonIcon="pi pi-plus" decrementButtonIcon="pi pi-minus" />
        </div>
        <div className='m-3'>
            <FloatLabel>
                <InputText id="ciudad" value={ciudad} onChange={(e) => setCiudad(e.target.value)} />
                <label htmlFor="ciudad">Ciudad</label>
            </FloatLabel>
        </div>
        <div className='m-3'>
            <ListBox value={pelicula} onChange={(e) => setPelicula(e.value)} options={peliculas} optionLabel="name" className="w-full md:w-14rem" />
        </div>
        <div className='m-3'>
            <Button onClick={handleClick} label='Comprar' icon="pi pi-shopping-bag" severity="info" rounded></Button>
        </div>
    </>
  )
}   

export default CompraComponent
