import {
  ArcElement,
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  LinearScale,
  Title,
  Tooltip,
} from 'chart.js';
import { useEffect, useState } from 'react';
import { Bar, Pie } from 'react-chartjs-2';
import toast from "react-hot-toast";
import { getSucursales } from '../Sucursales/SucursalesService';
import {
  getBebidasPreferidasPorHorario,
  getDesperdicioMateriaPrima,
  getProporcionPicante,
  getResumenLlm,
  getTamalesMasVendidos,
  getUtilidades,
  getVentasResumen
} from './DashboardService';

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Title, Tooltip);

export default function DashboardComponent() {
  const [sucursalId, setSucursalId] = useState(null);
  const [sucursales, setSucursales] = useState([]);
  const [loadingSucursales, setLoadingSucursales] = useState(false);
  const [fechaInicio, setFechaInicio] = useState(new Date().toISOString().slice(0, 10));
  const [fechaFin, setFechaFin] = useState(new Date().toISOString().slice(0, 10));

  // ----- Estados Ventas -----
  const [ventasData, setVentasData] = useState([]);
  const [loadingVentas, setLoadingVentas] = useState(false);
  const [modoVentas, setModoVentas] = useState('diario');

  // ----- Estados Tamales -----
  const [tamalesData, setTamalesData] = useState([]);
  const [loadingTamales, setLoadingTamales] = useState(false);

  // ----- Estados Bebidas -----
  const [bebidasData, setBebidasData] = useState([]);
  const [loadingBebidas, setLoadingBebidas] = useState(false);

  // ----- Estado Pie Picante -----
  const [picanteData, setPicanteData] = useState({});
  const [loadingPicante, setLoadingPicante] = useState(false);

  // ----- Estados Utilidades -----
  const [utilidades, setUtilidades] = useState({ tamales: 0, bebidas: 0, combos: 0, total: 0 });
  const [loadingUtilidades, setLoadingUtilidades] = useState(false);

  // ----- Estados Desperdicio Materia Prima -----
  const [desperdicioData, setDesperdicioData] = useState([]);
  const [loadingDesperdicio, setLoadingDesperdicio] = useState(false);

  // ----- Estados LLM -----
  const [showLLMModal, setShowLLMModal] = useState(false);
  const [llmTipo, setLlmTipo] = useState('ventas');
  const [llmResumen, setLlmResumen] = useState('');
  const [loadingLLM, setLoadingLLM] = useState(false);
  const [vozTexto, setVozTexto] = useState("");
  const [grabando, setGrabando] = useState(false);

  const toggleGrabacion = () => {
    if (!('webkitSpeechRecognition' in window)) {
      toast.error('El navegador no soporta reconocimiento de voz')
      return;
    }

    const recognition = new window.webkitSpeechRecognition();
    recognition.lang = 'es-ES';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    if (!grabando) {
      setGrabando(true);
      recognition.start();
    } else {
      recognition.stop();
      setGrabando(false);
    }

    recognition.onresult = (event) => {
      const texto = event.results[0][0].transcript;
      setVozTexto(texto);
    };

    recognition.onerror = (event) => {
      console.error('Error reconocimiento de voz:', event.error);
      setGrabando(false);
    };

    recognition.onend = () => {
      setGrabando(false);
    };
  };

  const fetchSucursales = async () => {
    setLoadingSucursales(true);
    try {
      const { data } = await getSucursales();
      setSucursales(data);
    } catch (err) {
      console.error(err);
      setSucursales([]);
    } finally {
      setLoadingSucursales(false);
    }
  };

  // ------------------- Fetch Ventas -------------------
  const fetchVentas = async () => {
    setLoadingVentas(true);
    try {
      const { data } = await getVentasResumen({ fechaInicio: fechaInicio, fechaFin: fechaFin, modo: modoVentas, sucursalId: sucursalId });
      setVentasData(data.resumen || []);
    } catch (err) {
      console.error(err);
      setVentasData([]);
    } finally {
      setLoadingVentas(false);
    }
  };

  // ------------------- Fetch Tamales -------------------
  const fetchTamales = async () => {
    setLoadingTamales(true);
    try {
      const { data } = await getTamalesMasVendidos({ fechaInicio: fechaInicio, fechaFin: fechaFin, sucursalId });
      setTamalesData(data || []);
    } catch (err) {
      console.error(err);
      setTamalesData([]);
    } finally {
      setLoadingTamales(false);
    }
  };

  // ------------------- Fetch Bebidas -------------------
  const fetchBebidas = async () => {
    setLoadingBebidas(true);
    try {
      const { data } = await getBebidasPreferidasPorHorario({ fechaInicio: fechaInicio, fechaFin: fechaFin, sucursalId: sucursalId });
      setBebidasData(data || []);
    } catch (err) {
      console.error(err);
      setBebidasData([]);
    } finally {
      setLoadingBebidas(false);
    }
  };

  // ------------------- Fetch Pie Picante -------------------
  const fetchPicante = async () => {
    setLoadingPicante(true);
    try {
      const { data } = await getProporcionPicante({ fechaInicio: fechaInicio, fechaFin: fechaFin, sucursalId: sucursalId });
      setPicanteData(data || {});
    } catch (err) {
      console.error(err);
      setPicanteData({});
    } finally {
      setLoadingPicante(false);
    }
  };

  // ----- Fetch Utilidades -----
  const fetchUtilidades = async () => {
    setLoadingUtilidades(true);
    try {
      const { data } = await getUtilidades({ fechaInicio: fechaInicio, fechaFin: fechaFin, sucursalId: sucursalId });
      setUtilidades(data || { tamales: 0, bebidas: 0, combos: 0, total: 0 });
    } catch(err) {
      console.error(err);
      setUtilidades({ tamales: 0, bebidas: 0, combos: 0, total: 0 });
    } finally {
      setLoadingUtilidades(false);
    }
  };

  // ----- Fetch desperdicio -----
  const fetchDesperdicio = async () => {
    setLoadingDesperdicio(true);
    try {
      const { data } = await getDesperdicioMateriaPrima({ 
        fechaInicio: fechaInicio, 
        fechaFin: fechaFin,
        sucursalId: sucursalId
      });
      setDesperdicioData(data || []);
    } catch (err) {
      console.error(err);
      setDesperdicioData([]);
    } finally {
      setLoadingDesperdicio(false);
    }
  };

  // ------------------- Fetch LLM -------------------
  const fetchResumenLLM = async () => {
    setLoadingLLM(true);
    setLlmResumen('');
    try {
      const params = { tipo: llmTipo };

      if (llmTipo === 'ventas') {
        params.fechaInicio = fechaInicio;
        params.fechaFin = fechaFin;
      } else if (llmTipo === 'bebidas') {
        params.fechaInicio = fechaInicio;
        params.fechaFin = fechaFin;
      }

      if (vozTexto) params.textoExtra = vozTexto;

      if (parseInt(sucursalId) > 0) params.sucursalId = sucursalId

      params.modo = modoVentas

      const { data } = await getResumenLlm(params);
      setLlmResumen(data.resumen);
    } catch (err) {
      console.error(err);
      setLlmResumen('Error al generar resumen.');
    } finally {
      setLoadingLLM(false);
    }
  };

  const fetchAll = async () => {
    fetchSucursales();
    fetchVentas();
    fetchTamales();
    fetchBebidas();
    fetchPicante();
    fetchUtilidades();
    fetchDesperdicio();
  };

  useEffect(() => {
    fetchSucursales();
    fetchVentas();
    fetchTamales();
    fetchBebidas();
    fetchPicante();
    fetchUtilidades();
    fetchDesperdicio();
  }, []);

  // ------------------- Chart Configs -------------------

  // --- Ventas ---
  const chartVentasData = {
    labels: ventasData.map(v => {
      const date = new Date(v.fecha);
      return modoVentas === 'diario'
        ? `${date.getUTCDate().toString().padStart(2, '0')}/${(date.getUTCMonth() + 1).toString().padStart(2, '0')}/${date.getUTCFullYear()}`
        : `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, '0')}`;

    }),
    datasets: [
      {
        label: 'Cantidad de Ventas',
        data: ventasData.map(v => v.cantidadVentas || 0),
        backgroundColor: '#2563eb',
        borderRadius: 6,
      },
    ],
  };

  const chartVentasOptions = {
    responsive: true,
    plugins: {
      tooltip: {
        callbacks: {
          label: function (tooltipItem) {
            const v = ventasData[tooltipItem.dataIndex];
            return [`Cantidad de Ventas: ${v.cantidadVentas}`, `Total Ingresos: Q${v.total}`];
          },
        },
      },
      title: { display: true, text: 'Resumen de Ventas', font: { size: 16 } },
      legend: { display: false },
    },
    scales: {
      y: { beginAtZero: true, title: { display: true, text: 'Cantidad de Ventas' } },
      x: { title: { display: true, text: 'Fecha' } },
    },
  };

  // --- Tamales ---
  const chartTamalesData = {
    labels: tamalesData.map(t => t.nombre),
    datasets: [
      {
        label: 'Cantidad Vendida',
        data: tamalesData.map(t => t.cantidadVendida),
        backgroundColor: '#f97316',
        borderRadius: 6,
      },
    ],
  };

  const chartTamalesOptions = {
    indexAxis: 'y',
    responsive: true,
    plugins: {
      tooltip: {
        callbacks: {
          label: function (tooltipItem) {
            const t = tamalesData[tooltipItem.dataIndex];
            return `Cantidad Vendida: ${t.cantidadVendida}`;
          },
        },
      },
      title: { display: true, text: 'Tamales Más Vendidos', font: { size: 16 } },
      legend: { display: false },
    },
    scales: { x: { beginAtZero: true, title: { display: true, text: 'Cantidad Vendida' } }, y: { title: { display: true, text: 'Tamal' } } },
  };

  // --- Bebidas ---
  const chartBebidasData = {
    labels: bebidasData.map(b => b.horario),
    datasets: [
      {
        label: 'Cantidad Vendida',
        data: bebidasData.map(b => b.cantidadVendida),
        backgroundColor: '#16a34a',
        borderRadius: 6,
      },
    ],
  };

  const chartBebidasOptions = {
    indexAxis: 'y',
    responsive: true,
    plugins: {
      tooltip: {
        callbacks: {
          label: function (tooltipItem) {
            const b = bebidasData[tooltipItem.dataIndex];
            return [`Bebida: ${b.bebida}`, `Cantidad Vendida: ${b.cantidadVendida}`];
          },
        },
      },
      title: { display: true, text: 'Bebidas Preferidas por Horario', font: { size: 16 } },
      legend: { display: false },
    },
    scales: {
      x: { beginAtZero: true, title: { display: true, text: 'Cantidad Vendida' } },
      y: { title: { display: true, text: 'Horario' } },
    },
  };

  // --- Pie Picante ---
  const chartPicanteData = {
    labels: ['Picante', 'No Picante'],
    datasets: [
      {
        data: [picanteData.picante || 0, picanteData.noPicante || 0],
        backgroundColor: ['#dc2626', '#facc15'],
      },
    ],
  };

  const chartPicanteOptions = {
    responsive: true,
    plugins: {
      title: { display: true, text: 'Proporción Picante / No Picante', font: { size: 16 } },
      tooltip: {
        callbacks: {
          label: function (tooltipItem) {
            const index = tooltipItem.dataIndex;
            const total = index === 0 ? picanteData.picante : picanteData.noPicante;
            const porcentaje = index === 0 ? picanteData.picantePorcentaje : picanteData.noPicantePorcentaje;
            return `Total: ${total} (${porcentaje}%)`;
          },
        },
      },
    },
  };

  // --- Deperdicio ---
  const chartDesperdicioData = {
    labels: desperdicioData.map(d => d.nombre),
    datasets: [
      {
        label: 'Cantidad de Merma',
        data: desperdicioData.map(d => d.cantidadMerma),
        backgroundColor: '#f59e0b',
        borderRadius: 6,
      }
    ]
  };

  const chartDesperdicioOptions = {
    indexAxis: 'y',
    responsive: true,
    plugins: {
      title: { display: true, text: 'Desperdicio de Materia Prima', font: { size: 16 } },
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: function(tooltipItem) {
            const d = desperdicioData[tooltipItem.dataIndex];
            return `Cantidad Merma: ${d.cantidadMerma}`;
          }
        }
      }
    },
    scales: {
      x: { beginAtZero: true, title: { display: true, text: 'Cantidad Merma' } },
      y: { title: { display: true, text: 'Materia Prima' } }
    }
  };

  return (
    <div className="p-6 space-y-8">
      <h2 className="text-2xl font-bold text-sky-700">Dashboard</h2>

      <button onClick={() => setShowLLMModal(true)} className="bg-purple-700 text-white px-4 py-2 rounded hover:bg-purple-800 transition cursor-pointer">✨ Generar Resumen IA</button>
      
      <div className="bg-white shadow rounded p-4">
        <div className="flex flex-wrap gap-4 items-end">
          <div className="flex-1 min-w-[180px]">
            <label className="block text-sm font-medium text-gray-700">Sucursal</label>
            <select
              value={sucursalId ?? ""}
              onChange={e =>
                setSucursalId(e.target.value ? Number(e.target.value) : null)
              }
              className="mt-1 block w-full border border-gray-300 rounded p-2 h-[42px]"
              disabled={loadingSucursales || sucursales.length === 0}
            >
              {loadingSucursales ? (
                <option>Cargando...</option>
              ) : (
                <>
                  <option value="">-- Todas --</option>
                  {sucursales.map(s => (
                    <option key={s.id} value={s.id}>
                      {s.nombre}
                    </option>
                  ))}
                </>
              )}
            </select>
          </div>

          <div className="flex-1 min-w-[150px]">
            <label className="block text-sm font-medium text-gray-700">Modo Ventas</label>
            <select
              value={modoVentas}
              onChange={e => setModoVentas(e.target.value)}
              className="mt-1 block w-full border border-gray-300 rounded p-2 h-[42px]"
            >
              <option value="diario">Diario</option>
              <option value="mensual">Mensual</option>
            </select>
          </div>

          <div className="flex-1 min-w-[150px]">
            <label className="block text-sm font-medium text-gray-700">Fecha Inicio</label>
            <input
              type="date"
              value={fechaInicio}
              onChange={e => setFechaInicio(e.target.value)}
              className="mt-1 block w-full border border-gray-300 rounded p-2 h-[42px]"
            />
          </div>

          <div className="flex-1 min-w-[150px]">
            <label className="block text-sm font-medium text-gray-700">Fecha Fin</label>
            <input
              type="date"
              value={fechaFin}
              onChange={e => setFechaFin(e.target.value)}
              className="mt-1 block w-full border border-gray-300 rounded p-2 h-[42px]"
            />
          </div>

          <div className="flex items-end">
            <button
              onClick={fetchAll}
              className="bg-sky-500 text-white px-4 py-2 rounded hover:bg-sky-600 transition cursor-pointer w-full h-[42px]"
            >
              🔄 Actualizar
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4 mt-4">
        {loadingUtilidades ? (
          <div className="text-gray-500 text-lg font-semibold">Cargando utilidades...</div>
        ) : (
          <>
            <div className="bg-pink-100 shadow rounded p-4 flex-1 text-center">
              <div className="text-pink-700">Tamales</div>
              <div className="text-lg font-bold text-pink-900">Q{utilidades.tamales}</div>
            </div>
            <div className="bg-yellow-100 shadow rounded p-4 flex-1 text-center">
              <div className="text-yellow-700">Bebidas</div>
              <div className="text-lg font-bold text-yellow-900">Q{utilidades.bebidas}</div>
            </div>
            <div className="bg-green-100 shadow rounded p-4 flex-1 text-center">
              <div className="text-green-700">Combos</div>
              <div className="text-lg font-bold text-green-900">Q{utilidades.combos}</div>
            </div>
            <div className="bg-blue-100 shadow rounded p-4 flex-1 text-center">
              <div className="text-blue-700">Total</div>
              <div className="text-lg font-bold text-blue-900">Q{utilidades.total}</div>
            </div>
          </>
        )}
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        <div className="bg-white shadow rounded p-4 flex-1 h-96">
          {loadingVentas ? <div className="w-full h-full flex justify-center items-center text-gray-500">Cargando Ventas...</div>
          : ventasData.length === 0 ? <div className="w-full h-full flex justify-center items-center text-gray-500">No hay datos de ventas</div>
          : <Bar options={chartVentasOptions} data={chartVentasData} />}
        </div>

        <div className="bg-white shadow rounded p-4 flex-1 h-96">
          {loadingTamales ? <div className="w-full h-full flex justify-center items-center text-gray-500">Cargando Tamales...</div>
          : tamalesData.length === 0 ? <div className="w-full h-full flex justify-center items-center text-gray-500">No hay datos de tamales</div>
          : <Bar options={chartTamalesOptions} data={chartTamalesData} />}
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        <div className="bg-white shadow rounded p-4 flex-1 h-96">
          {loadingBebidas ? <div className="w-full h-full flex justify-center items-center text-gray-500">Cargando Bebidas...</div>
          : bebidasData.length === 0 ? <div className="w-full h-full flex justify-center items-center text-gray-500">No hay datos de bebidas</div>
          : <Bar options={chartBebidasOptions} data={chartBebidasData} />}
        </div>

        <div className="bg-white shadow rounded p-4 flex-1 h-96">
          {loadingPicante ? <div className="w-full h-full flex justify-center items-center text-gray-500">Cargando Picante...</div>
          : <Pie options={chartPicanteOptions} data={chartPicanteData} />}
        </div>
      </div>

      <div className="bg-white shadow rounded p-4 h-96">
        {loadingDesperdicio 
          ? <div className="w-full h-full flex justify-center items-center text-gray-500">Cargando Desperdicio...</div>
          : desperdicioData.length === 0 
            ? <div className="w-full h-full flex justify-center items-center text-gray-500">No hay datos de desperdicio</div>
            : <Bar data={chartDesperdicioData} options={chartDesperdicioOptions} />
        }
      </div>

      {showLLMModal && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-4xl h-[80vh] p-8 overflow-y-auto">
            <h3 className="text-2xl font-bold mb-6 text-sky-700">Generar Resumen</h3>

            <label className="block mb-2 font-medium">Selecciona el tipo:</label>
            <select
              value={llmTipo}
              onChange={e => setLlmTipo(e.target.value)}
              className="w-full border border-gray-300 rounded p-2 mb-6"
            >
              <option value="ventas">Ventas</option>
              <option value="tamales">Tamales</option>
              <option value="bebidas">Bebidas</option>
              <option value="combos">Proponer combos</option>
            </select>

            <div className="flex gap-2 mb-4">
              <button
                onClick={() => {
                  setVozTexto('');
                  setLlmResumen('');
                }}
                className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 transition"
              >
                🧹 Limpiar
              </button>

              <button 
                onClick={toggleGrabacion} 
                className={`px-4 py-2 rounded ${grabando ? 'bg-red-600' : 'bg-green-600'} text-white`}
              >
                {grabando ? 'Grabando...' : '🎤 Hablar'}
              </button>
              {vozTexto && <span className="text-gray-700">Texto: {vozTexto}</span>}
            </div>

            <button
              onClick={fetchResumenLLM}
              className="bg-purple-700 text-white px-6 py-2 rounded-lg hover:bg-purple-800 transition mb-6"
            >
              {loadingLLM ? 'Generando...' : 'Generar Resumen'}
            </button>

            <div className="bg-gray-100 p-4 rounded min-h-[200px] max-h-[50vh] overflow-y-auto whitespace-pre-wrap">
              {loadingLLM ? 'Cargando...' : llmResumen || 'Aquí aparecerá el resumen'}
            </div>

            <button
              type="button"
              onClick={() => {setShowLLMModal(false); setVozTexto(''); setLlmResumen(''); }}
              className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500 mt-4"
            >
              Cerrar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
