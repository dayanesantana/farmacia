import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { MoonLoader } from "react-spinners";
import type Categoria from "../../../models/Categoria";
import { buscar, deletar } from "../../../service/Service";
import { ToastAlerta } from "../../../../utils/ToastAlerta";

function DeletarCategoria() {
  const navigate = useNavigate();
  const [categoria, setCategoria] = useState<Categoria>({} as Categoria);
  const [loading, setLoading] = useState<boolean>(false);
  

  const { id } = useParams<{ id: string }>();

  async function buscarPorId(id: string) {
    try {
      await buscar(`/categorias/${id}`, setCategoria
      )
    } catch (error: any) {
      if (error.toString().includes("401")) {
        navigate('/')
      }
    }
  }


  useEffect(() => {
    if (id !== undefined) {
      buscarPorId(id);
    }
  }, [id]);

  async function deletarCategoria() {
    setLoading(true);
    try {
      await deletar(`/categorias/${id}`);
      ToastAlerta("Categoria excluída com sucesso!", "sucesso");
    } catch (error: any) {
      if (error.toString().includes("401")) {
        navigate('/')
      } else {
        ToastAlerta("Erro ao excluir categoria!", "erro");
      }
    }
    setLoading(false);
    retornar();
  }

  function retornar() {
    navigate("/categorias");
  }
  return (
    <div className="container w-1/3 mx-auto">
      <h1 className="text-4xl text-center my-4">Deletar Categoria</h1>
      <p className="text-center font-semibold mb-4">
        Tem certeza que deseja excluir a categoria?
      </p>
      <div className="border flex flex-col rounded-2xl overflow-hidden justify-between">
        <header className="py-2 px-6 bg-teal-600 text-white font-bold text-2xl">
          Categoria
        </header>
        <p className="p-8 text-3xl bg-slate-200 h-full">{categoria.descricao}</p>
        <div className="flex">
          <button
            className="text-slate-100 bg-red-500 hover:bg-red-800 w-full py-2"
            onClick={retornar}
          >
            Não
          </button>
          <button
            className="w-full text-slate-100 bg-teal-500 hover:bg-teal-800 flex items-center justify-center"
            onClick={deletarCategoria}
          >
            {loading ? (
              <MoonLoader color="ffffff" size={24} />
            ) : (
              <span>Sim</span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

export default DeletarCategoria
