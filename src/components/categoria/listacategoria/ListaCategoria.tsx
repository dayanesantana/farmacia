import { useNavigate } from "react-router-dom";
import CardCategoria from "../cardcategoria/CardCategoria";
import { useEffect, useState } from "react";
import type Categoria from "../../../models/Categoria";
import { buscar } from "../../../service/Service";
import { RingLoader } from "react-spinners";

function ListaCategoria(){

    const navigate = useNavigate()
    const [loading, setLoading] = useState<boolean>(false)
    const [categorias, setCategorias] = useState<Categoria[]>([])

    useEffect(()=> {
        buscarCategorias()
    }, [categorias.length])

    async function buscarCategorias(){
        try{
            setLoading(true)

            await buscar('/categorias', setCategorias)
        } catch (error: any){
            if (error.toString().includes('401')){
                navigate('/')
            }
        } finally {
            setLoading(false)
        }
    }

    return(
        <>
        {loading && (
            <RingLoader color="oklch(60% 0.118 184.704)" size={32}/>
        )}
        <div className="flex justify-center w-full my-4">
            <div className=" container flex flex-col">
                {(!loading && categorias.length === 0) && (
                    <span className="text-3xl text-center my-8">Nenhuma categoria encontrada!</span>
                )}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {categorias.map((categoria) => (
                        <CardCategoria key={categoria.id} categoria={categoria}/>
                    ))}
                </div>

            </div>

        </div>
        </>
    )
}
export default ListaCategoria