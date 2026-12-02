import { useEffect, useRef, useState } from 'react'
import './App.css'

const STORAGE_KEY = 'revisioncar-vehiculos'

const REVIEW_CATEGORIES = [
	{
		id: 'carroceria',
		title: 'CHAPA Y CARROCERÍA',
		subcategories: [
			{
				id: 'alineacion',
				title: 'Alineación de los paneles',
				guide: [
					'Holguras iguales entre capó, aletas, puertas y maletero.',
					'Puertas, capó, portón y tapa de combustible que abran y cierren bien, sin que las puertas caigan ni haya que dar portazo.',
					'Paneles de puerta bien ajustados, manetas, cerraduras físicas y gomas/burletes en buen estado.',
					'Comprobar que los tornillos de bisagras de capó, puertas y aletas no tengan marcas de llave ni pintura saltada.',
					'Verificar cuántas llaves entrega el vendedor (1 o 2) y que todas funcionen.',
				],
			},
			{
				id: 'pintura',
				title: 'Pintura',
				guide: [
					'Diferencias de tono o brillo entre piezas colindantes, mirándolo de lado a contraluz.',
					'Piel de naranja excesiva, ondas o motas en el barniz.',
					'Lacado pelado o quemado por el sol en techo, capó y alerones.',
					'Restos de pintura pulverizada en gomas, molduras, cristales o pasos de rueda.',
				],
			},
			{
				id: 'golpes',
				title: 'Golpes',
				guide: [
					'Revisar impactos visibles y deformaciones en nervios o aristas de la chapa.',
					'Buscar zonas hundidas o descuadradas afectadas por el golpe.',
					'Mirar largueros, traviesas y zonas de anclaje visibles tras paragolpes o en el vano para descartar daños estructurales.',
				],
			},
			{
				id: 'abolladuras',
				title: 'Abolladuras',
				guide: [
					'Buscar bollos o hundimientos visibles en la chapa a contraluz.',
					'Comprobar profundidad, extensión y si afectan a nervios, bordes o piezas adyacentes.',
					'Distinguir pequeños bollos de aparcamiento frente a daños por granizo o roces profundos.',
				],
			},
			{
				id: 'masilla',
				title: 'Masilla',
				guide: [
					'Comprobar si hay masilla dando golpecitos suaves con los nudillos para detectar sonido hueco o sordo frente a chapa original.',
					'Pasar un imán protegido con un trapo o papel fino en zonas sospechosas comparando con una zona sana.',
				],
			},
			{
				id: 'lunasycristales',
				title: 'Lunas',
				guide: [
					'Año y códigos de las lunas para comprobar si son originales del año del coche.',
					'Chinazos, impactos, grietas o rayones, especialmente en la línea de visión del conductor (motivo de rechazo en ITV).',
					'Revisar bordes superiores del parabrisas por si hay mal sellado o filtraciones.',
				],
			},
			{
				id: 'opticas',
				title: 'Ópticas y alumbrado exterior',
				guide: [
					'Fecha de los faros y marcas de fabricación, y comprobar que las patillas/anclajes visibles no estén rotos o pegados.',
					'Estado de faros y pilotos: opacidad, amarilleo, grietas o condensación/humedad interior.',
					'Funcionamiento de cruce, carretera, posición, antiniebla, marcha atrás, intermitentes, tercera luz de freno y luz de matrícula.',
				],
			},
			{
				id: 'tapon-trampilla',
				title: 'Tapón y trampilla de combustible',
				guide: [
					'Comprobar apertura, cierre y bloqueo con el cierre centralizado de la trampilla.',
					'Revisar bisagra, estado del tapón y su rosca.',
					'Detectar olores, restos de combustible o desagüe taponado alrededor de la boca.',
				],
			},
			{
				id: 'difusores-escobillas',
				title: 'Difusores y escobillas exteriores',
				guide: [
					'Revisar gomas exteriores sin cuartear ni pasadas y que barran limpio sin chirridos.',
					'Comprobar que los difusores apunten correctamente al cristal y echen agua con fuerza sin obstrucciones.',
				],
			},
			{
				id: 'molduras-emblemas',
				title: 'Molduras y emblemas exteriores',
				guide: [
					'Comprobar fijación de molduras y embellecedores sin piezas sueltas.',
					'Revisar emblemas bien pegados y alineados (si faltan o están torcidos suele indicar repintado).',
				],
			},
		],
	},
	{
		id: 'motor',
		title: 'MOTOR Y VANO',
		subcategories: [
			{
				id: 'fugas',
				title: 'Fugas de líquidos y cubrecárter',
				guide: [
					'Manchas de aceite en bloque, tapa de balancines, cárter, turbo, EGR o intercooler.',
					'Pérdidas de refrigerante en manguitos, radiador, bomba de agua o vaso.',
					'Fugas en frenos, dirección o caja de cambios, y manchas en el suelo o en el cubrecárter.',
					'Desconfiar si el motor está recién lavado y brillante ("petroleado"), ya que puede ocultar fugas recientes.',
					'Detectar olor a combustible (gasolina o diésel) cerca de inyectores o manguitos.',
				],
			},
			{
				id: 'fluidos',
				title: 'Niveles y estado de los fluidos',
				guide: [
					'Medir aceite en llano con la varilla limpia: nivel correcto y sin aspecto pastoso o mayonesa blanca.',
					'Revisar el interior del tapón de aceite sin lodos ni mayonesa.',
					'Refrigerante limpio, sin aceite ni óxido, y nivel de líquido de frenos y dirección (un nivel muy bajo puede indicar pastillas gastadas o fuga).',
					'Comprobar nivel suficiente de combustible para la prueba.',
				],
			},
			{
				id: 'oxidos-vano',
				title: 'Óxidos',
				guide: [
					'Óxidos en copelas de amortiguación, torretas y pasos de rueda interiores.',
					'Revisar soportes metálicos, tornillería del vano motor y base del parabrisas donde se acumula agua.',
				],
			},
			{
				id: 'instalacion-electrica',
				title: 'Instalación eléctrica',
				guide: [
					'Revisar el cableado visible y comprobar que los conectores estén bien encajados.',
					'Vigilar mordeduras de roedores en cables o fundas, cables pelados y empalmes con cinta aislante.',
				],
			},
			{
				id: 'correas',
				title: 'Correas',
				guide: [
					'Revisar grietas, deshilachado, desgaste o roces en la correa auxiliar.',
					'Comprobar chirridos o vibraciones anómalas y pedir factura o pegatina del último cambio de distribución.',
				],
			},
			{
				id: 'manguitos',
				title: 'Manguitos',
				guide: [
					'Apretar suavemente en frío para comprobar que no estén duros/cuarteados ni demasiado blandos o hinchados.',
					'Comprobar que no presenten fugas, resudados ni abrazaderas flojas.',
				],
			},
			{
				id: 'bateria',
				title: 'Batería',
				guide: [
					'Comprobar sujeción firme y bornes sin sulfatación ni óxido.',
					'Verificar que arranque con fuerza sin caída de luces o cuadro y revisar su fecha si es visible.',
				],
			},
			{
				id: 'arranque',
				title: 'Arranque',
				guide: [
					'Pedir probar el arranque con el motor totalmente en frío (si está caliente puede disimular fallos de arranque o cadena/inyectores) y también en caliente.',
					'Escuchar ruidos anormales al ralentí o acelerar: golpeteos, claqueteos o silbidos.',
					'Comprobar ralentí estable sin oscilaciones ni cabeceo excesivo por soportes de motor.',
				],
			},
			{
				id: 'gases-exhaust',
				title: 'Gases del escape',
				guide: [
					'Diferenciar el vapor leve al arrancar en frío del humo blanco denso persistente.',
					'Vigilar humo azulado (consumo de aceite) o negro excesivo, y olores anómalos en el escape.',
				],
			},
			{
				id: 'tapones-vasos',
				title: 'Tapones y vasos de expansión',
				guide: [
					'Revisar estado físico y juntas de los tapones de aceite y refrigerante, y su correcto cierre.',
					'Revisar limpieza interior del vaso de expansión sin manchas oscuras flotando ni sobrepresión anómala en frío.',
				],
			},
			{
				id: 'soportes-capo',
				title: 'Soportes y amortiguadores de capó',
				guide: [
					'Comprobar sujeción firme del capó y que la varilla o amortiguadores hidráulicos lo sostengan sin caerse.',
					'Verificar que el pestillo de seguridad enganche y libere bien.',
				],
			},
			{
				id: 'filtro-aire',
				title: 'Caja del filtro de aire',
				guide: [
					'Comprobar cierre, grapas y sujeción de la caja sin roturas.',
					'Revisar que el tubo de admisión no esté rajado ni suelto y detectar acumulación excesiva de suciedad u hojas.',
				],
			},
		],
	},
	{
		id: 'interior',
		title: 'INTERIOR Y SEGURIDAD',
		subcategories: [
			{id: 'asientos', title: 'Asientos', guide: ['Desgaste del asiento del conductor (especialmente borde exterior de banqueta y respaldo) acorde a los kilómetros.', 'Revisar roturas, manchas y quemaduras.', 'Comprobar todas las regulaciones manuales o eléctricas sin holguras.']},
			{id: 'moqueta', title: 'Moqueta', guide: ['Levantar alfombrillas y tocar la moqueta bajo pedales y plazas traseras buscando humedades o filtraciones.', 'Revisar roturas o manchas y detectar olores a humedad, quemado o ambientadores muy fuertes para tapar olores.']},
			{id: 'maletero', title: 'Maletero', guide: ['Revisar moqueta y levantar el piso para comprobar el hueco de la rueda de repuesto por si hay agua estancada u óxido.', 'Revisar bandeja y sujeciones.']},
			{id: 'cinturones', title: 'Cinturones de seguridad', guide: ['Fecha del cinturón en la etiqueta, sin cortes ni deshilachado.', 'Recogida correcta, bloqueo al tirar rápido, buen estado de anclajes/hebillas y aviso acústico/testigo funcional.']},
			{id: 'seguridad-sistemas', title: 'Sistemas de seguridad', guide: ['Comprobar testigos y ausencia de fallos en ABS, airbag, ESP/ESC y control de presión de neumáticos.', 'Revisar que las tapas de airbag en volante y salpicadero no estén hinchadas, pegadas o manipuladas.']},
			{id: 'testigos-cuadro', title: 'Testigos del cuadro', guide: ['Comprobar que todos los testigos (aceite, batería, fallo motor, airbag, ABS) se enciendan al dar contacto y se apaguen al arrancar, sin ninguno anulado ni fijo.']},
			{id: 'climatizacion', title: 'Climatización', guide: ['Probar aire acondicionado al máximo frío y también calefacción al máximo calor para verificar el cambio.', 'Comprobar todas las velocidades del ventilador y detectar ruidos, malos olores o falta de caudal.']},
			{id: 'limpiaparabrisas', title: 'Limpiaparabrisas', guide: ['Comprobar funcionamiento en todas las velocidades, incluido el trasero si lleva.', 'Revisar escobillas sin grietas ni rayaduras y comprobar salida del lavaparabrisas.']},
			{id: 'luces-interiores', title: 'Luces interiores', guide: ['Comprobar todas las luces del habitáculo, puertas, maletero y su encendido/apagado al abrir y cerrar puertas.']},
			{id: 'altavoces', title: 'Altavoces', guide: ['Probar sonido moviendo el balance izquierda/derecha y delante/atrás para detectar altavoces muertos o distorsión.', 'Verificar pantalla, radio y controles integrados.']},
			{id: 'camara-sensores', title: 'Cámara y sensores', guide: ['Comprobar imagen de cámara de aparcamiento sin parpadeos ni pantalla en negro.', 'Verificar sensores delanteros y traseros comprobando que el pitido cambie al acercarse a un obstáculo.']},
			{id: 'elevalunas', title: 'Elevalunas', guide: ['Probar todos los elevalunas desde el mando del conductor y desde cada puerta, verificando suavidad, recorrido completo y bloqueo trasero.']},
			{id: 'cierre-centralizado', title: 'Cierre centralizado', guide: ['Comprobar cierre y apertura desde los mandos y el botón interior en todas las puertas y el maletero.']},
			{id: 'retrovisores', title: 'Retrovisores eléctricos', guide: ['Probar ajuste eléctrico, pliegue eléctrico (sin crujidos ni atascos) y calefacción si dispone, revisando cristales y carcasas.']},
			{id: 'claxon', title: 'Claxon', guide: ['Comprobar sonido y volumen pulsando en varios puntos del volante para descartar fallos intermitentes.']},
			{id: 'espejo-interior', title: 'Espejo interior', guide: ['Comprobar fijación firme sin vibraciones, estado del cristal y regulación antideslumbramiento manual o automática.']},
			{id: 'guantera', title: 'Guantera', guide: ['Comprobar apertura, cierre sin holguras, bisagras y luz interior.']},
			{id: 'tomas-usb', title: 'Tomas USB', guide: ['Probar carga con un cable/móvil en tomas USB y 12V, y conexión de datos (CarPlay/Android Auto) si lleva.']},
			{id: 'seguro-infantil', title: 'Seguro infantil de puertas traseras', guide: ['Activar ambos seguros traseros y comprobar con la puerta cerrada que no abran desde el interior.']},
			{id: 'pedales', title: 'Pedales', guide: ['Desgaste de gomas de freno, acelerador y embrague acorde a los kilómetros.', 'Comprobar tacto, holguras y recorrido (en manual, vigilar embrague muy arriba o duro; en automático, liberación de palanca).']},
			{id: 'parasoles-cortesia', title: 'Parasoles y espejos de cortesía', guide: ['Comprobar sujeción de parasoles y clip lateral para que no cuelguen, más espejos y luces de cortesía.']},
			{id: 'mandos-levas', title: 'Mandos del volante y levas', guide: ['Probar botones de audio, teléfono, control de crucero, ordenador de abordo y levas, verificando que no estén hundidos ni borrados.']},
			{id: 'aireadores', title: 'Aireadores', guide: ['Mover rejillas y lamas una por una para detectar pestañas rotas o sueltas y verificar salida de aire.']},
		],
	},
	{
		id: 'ruedas',
		title: 'RUEDAS, FRENOS Y BAJOS',
		subcategories: [
			{id: 'neumaticos', title: 'Neumáticos', guide: ['Profundidad del dibujo y desgaste uniforme en los 4 neumáticos (desgaste irregular indica mala alineación o suspensión).', 'Comprobar fecha DOT en el flanco, ausencia de cortes o bultos, y que sean iguales por eje.', 'Verificar que esté la llave o adaptador de tornillos antirrobo si lleva.']},
			{id: 'llantas', title: 'Llantas', guide: ['Revisar golpes, llantazos, deformaciones, raspones o reparaciones mal acabadas que puedan vibrar al rodar.']},
			{id: 'frenos', title: 'Frenos', guide: ['Mirar a través de la llanta el grosor de las pastillas y el escalón o surcos de los discos.', 'Comprobar freno de mano o estacionamiento: sujeción y recorrido.']},
			{id: 'suspension', title: 'Suspensión', guide: ['Comprobar manchas de aceite en amortiguadores y presionar cada esquina para ver que no quede rebotando.', 'Detectar ruidos de silentblocks o copelas al pasar badenes o girar.']},
			{id: 'direccion', title: 'Dirección', guide: ['Girar el volante de tope a tope en parado o maniobrando despacio para detectar crujidos, holguras o tirones en la asistencia.']},
			{id: 'fuelles', title: 'Fuelles', guide: ['Revisar fuelles de dirección y transmisión sin roturas ni grietas, y vigilar grasa salpicada alrededor de la rueda.']},
			{id: 'bajos', title: 'Bajos', guide: ['Revisar óxido superficial o profundo en bajos, subchasis, taloneras y puntos de apoyo del gato.', 'Comprobar deformaciones o golpes visibles por debajo.']},
			{id: 'escape', title: 'Escape', guide: ['Revisar estado del tubo y silenciosos, soportes y gomas.', 'Dar un toque suave con el escape frío para detectar chapas sueltas o interior picado, y vigilar fugas de humo.']},
			{id: 'valvulas-tapones', title: 'Válvulas y tapones de ruedas', guide: ['Comprobar que las válvulas no estén agrietadas, que todas lleven tapón y estado de sensores TPMS si lleva.']},
			{id: 'repuesto-herramientas', title: 'Rueda de repuesto, gato y herramientas', guide: ['Comprobar estado y presión aparente de rueda de repuesto/galleta o fecha del kit antipinchazos.', 'Verificar presencia y buen estado del gato, llave de ruedas y gancho de remolque.']},
			{id: 'cubre-bajos', title: 'Cubre-bajos y paneles inferiores', guide: ['Revisar protectores inferiores de plástico o metal, comprobando que estén bien anclados sin grapas rotas ni piezas colgando.']},
		],
	},
	{
		id: 'prueba',
		title: 'CONDUCCIÓN Y PAPELES',
		subcategories: [
			{id: 'diagnosis-antes', title: 'Previa a prueba de conducción', guide: ['Realizar diagnosis OBD antes de rodar, anotar o fotografiar códigos previos y comprobar temperatura inicial del motor.']},
			{id: 'diagnosis-despues', title: 'Posterior a prueba de conducción', guide: ['Repetir diagnosis tras la prueba para detectar códigos nuevos borrados previamente.', 'Volver a mirar bajo el capó y bajo el coche en caliente buscando fugas nuevas, olores a aceite/refrigerante/embrague o ruidos.']},
			{id: 'conduccion', title: 'Comportamiento en marcha', guide: ['Probar en ciudad y tramo más ágil: dirección centrada (que no se vaya hacia un lado en recta), sin vibraciones en volante o pedales.', 'Motor con buena respuesta y sin tirones; cambio suave y embrague sin patinar al pedir par.', 'Frenada recta y actuación correcta del ABS en una frenada firme en zona segura.']},
			{id: 'kilometros', title: 'Kilómetros', guide: ['Cruzar los kilómetros del cuadro con el desgaste de volante, pomo, pedales y asiento, y con los registros de ITV y facturas.']},
			{id: 'documentacion', title: 'Documentación', guide: ['Comprobar permiso de circulación, ficha técnica, ITV en vigor y coincidencia del número de bastidor (VIN) en chasis/luna y papeles.', 'Verificar identidad del titular vendedor y comprobar ausencia de cargas, embargos o precintos (informe DGT).']},
			{id: 'freno-estacionamiento', title: 'Freno de estacionamiento', guide: ['Probarlo en pendiente suave para confirmar que retiene el coche y que al soltarlo libera completamente sin arrastrar freno ni hacer ruido.']},
			{id: 'marcha-maniobras', title: 'Marcha atrás y maniobras', guide: ['Comprobar que la marcha atrás engrane suave sin rascar y girar a tope maniobrando despacio para descartar roces o ruidos.', 'Verificar respuesta de cámara y sensores al maniobrar.']},
			{id: 'impuesto-seguro-mantenimiento', title: 'Impuesto de circulación, seguro y mantenimiento', guide: ['Verificar impuesto municipal (IVTM) al día, libro y facturas de mantenimiento selladas, y situación del seguro para prueba y traslado.']},
		],
	},
]

function CarIcon({ small = false }) {
	return <svg className={small ? 'car-icon small' : 'car-icon'} viewBox="0 0 64 64" aria-hidden="true"><path d="M13 39h38l-4-16H21l-8 16Z" fill="currentColor" opacity=".16"/><path d="M13 39h38M17 45h30M20 39l5-15h14l7 15M16 28h32" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/><circle cx="20" cy="45" r="5" fill="#fff" stroke="currentColor" strokeWidth="4"/><circle cx="44" cy="45" r="5" fill="#fff" stroke="currentColor" strokeWidth="4"/></svg>
}

function Stars({ rating = 0, interactive = false, onChange }) {
	return <div className={interactive ? 'stars interactive' : 'stars'}>{[1,2,3,4,5].map(star => <button key={star} type="button" disabled={!interactive} className={star <= rating ? 'star filled' : 'star'} onClick={() => onChange?.(star)} aria-label={`${star} estrellas`}>★</button>)}</div>
}

function formatReviewStart(value) {
	if (!value) return null
	const date = new Date(value)
	if (Number.isNaN(date.getTime())) return null
	const weekday = new Intl.DateTimeFormat('es-ES', { weekday: 'long' }).format(date)
	const day = date.getDate()
	const month = new Intl.DateTimeFormat('es-ES', { month: 'long' }).format(date)
	const hours = String(date.getHours()).padStart(2, '0')
	const minutes = String(date.getMinutes()).padStart(2, '0')
	return `${weekday.charAt(0).toUpperCase() + weekday.slice(1)}, ${day} de ${month} de ${date.getFullYear()} - ${hours}:${minutes}`
}

function App() {
	const [screen, setScreen] = useState('home')
	const [vehicles, setVehicles] = useState(() => { try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [] } catch { return [] } })
	const [photo, setPhoto] = useState('')
	const [isCameraActive, setIsCameraActive] = useState(false)
	const [cameraError, setCameraError] = useState('')
	const [activeVehicleId, setActiveVehicleId] = useState(null)
	const [selectedSubcategory, setSelectedSubcategory] = useState(null)
	const [detailDraft, setDetailDraft] = useState({ rating: 0, notes: '', photos: [] })
	const [viewerPhoto, setViewerPhoto] = useState(null)
	const [photoZoom, setPhotoZoom] = useState(1)
	const [chatOpen, setChatOpen] = useState(false)
	const [chatMessages, setChatMessages] = useState([])
	const [chatInput, setChatInput] = useState('')
	const [reportOpen, setReportOpen] = useState(false)
	const videoRef = useRef(null)

	useEffect(() => { localStorage.setItem(STORAGE_KEY, JSON.stringify(vehicles)) }, [vehicles])
	useEffect(() => {
		if (!isCameraActive) return
		let stream = null
		navigator.mediaDevices?.getUserMedia({ video: { facingMode: { ideal: 'environment' } }, audio: false }).then(cameraStream => { stream = cameraStream; if (videoRef.current) videoRef.current.srcObject = cameraStream }).catch(() => { setCameraError('No se pudo abrir la cámara. Revisa los permisos.'); setIsCameraActive(false) })
		const video = videoRef.current
		return () => { stream?.getTracks().forEach(track => track.stop()); if (video) video.srcObject = null }
	}, [isCameraActive])

	const activeVehicle = vehicles.find(vehicle => vehicle.id === activeVehicleId)

	function getAverage(category, vehicle) {
		const ratings = category.subcategories.map(sub => vehicle?.reviews?.[category.id]?.[sub.id]?.rating).filter(rating => Number(rating) > 0)
		return ratings.length ? ratings.reduce((sum, rating) => sum + rating, 0) / ratings.length : 0
	}

	const totalSubcategories = REVIEW_CATEGORIES.reduce((total, category) => total + category.subcategories.length, 0)

	function getReviewProgress(vehicle) {
		if (!vehicle) return 0
		let reviewed = 0
		REVIEW_CATEGORIES.forEach((category) => {
			category.subcategories.forEach((subcategory) => {
				const rating = Number(vehicle.reviews?.[category.id]?.[subcategory.id]?.rating || 0)
				if (rating >= 1 && rating <= 5) reviewed += 1
			})
		})
		return Math.round((reviewed / totalSubcategories) * 100)
	}

	function registerVehicle(event) {
		event.preventDefault()
		const data = new FormData(event.currentTarget)
		const vehicle = { id: crypto.randomUUID(), plate: data.get('plate').trim().toUpperCase(), brand: data.get('brand').trim(), model: data.get('model').trim(), year: data.get('year'), photo, reviewStartedAt: new Date().toISOString(), reviews: {} }
		setVehicles(current => [vehicle, ...current])
		setActiveVehicleId(vehicle.id)
		event.currentTarget.reset()
		setPhoto('')
		setScreen('categories')
	}

	function compressFile(file, callback) {
		const reader = new FileReader()
		reader.onload = () => {
			const image = new Image()
			image.onload = () => {
				const scale = Math.min(1, 900 / Math.max(image.width, image.height))
				const canvas = document.createElement('canvas')
				canvas.width = Math.round(image.width * scale)
				canvas.height = Math.round(image.height * scale)
				canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height)
				callback(canvas.toDataURL('image/jpeg', 0.72))
			}
			image.src = reader.result
		}
		reader.readAsDataURL(file)
	}

	function handleSubPhotos(event) { Array.from(event.target.files || []).forEach(file => compressFile(file, image => setDetailDraft(current => ({ ...current, photos: [...current.photos, image] })))) }
	function openCamera() { setCameraError(''); if (!navigator.mediaDevices?.getUserMedia) { setCameraError('La cámara no está disponible en este navegador.'); return } setIsCameraActive(true) }
	function takePhoto() {
		const video = videoRef.current
		if (!video?.videoWidth) return
		const scale = Math.min(1, 900 / Math.max(video.videoWidth, video.videoHeight))
		const canvas = document.createElement('canvas')
		canvas.width = Math.round(video.videoWidth * scale); canvas.height = Math.round(video.videoHeight * scale)
		canvas.getContext('2d').drawImage(video, 0, 0, canvas.width, canvas.height)
		const image = canvas.toDataURL('image/jpeg', 0.72)
		if (screen === 'detail' ) setDetailDraft(current => ({ ...current, photos: [...current.photos, image] })); else setPhoto(image)
		setIsCameraActive(false)
	}

	function openSubcategory(category, subcategory) {
		const saved = activeVehicle?.reviews?.[category.id]?.[subcategory.id]
		setSelectedSubcategory({ category, subcategory })
		setDetailDraft(saved ? { rating: saved.rating || 0, notes: saved.notes || '', photos: saved.photos || [] } : { rating: 0, notes: '', photos: [] })
		setScreen('detail')
	}

	function saveSubcategory() {
		if (!selectedSubcategory) return
		const { category, subcategory } = selectedSubcategory
		setVehicles(current => current.map(vehicle => vehicle.id !== activeVehicleId ? vehicle : { ...vehicle, reviews: { ...vehicle.reviews, [category.id]: { ...vehicle.reviews?.[category.id], [subcategory.id]: { rating: detailDraft.rating, notes: detailDraft.notes, photos: detailDraft.photos } } } }))
		setScreen('categories')
	}

	function updateRating(rating) {
		const nextRating = detailDraft.rating === rating ? 0 : rating
		setDetailDraft((current) => ({ ...current, rating: nextRating }))

		if (!selectedSubcategory) return
		const { category, subcategory } = selectedSubcategory
		setVehicles((vehicles) => vehicles.map((vehicle) => vehicle.id !== activeVehicleId ? vehicle : {
			...vehicle,
			reviews: {
				...vehicle.reviews,
				[category.id]: {
					...vehicle.reviews?.[category.id],
					[subcategory.id]: {
						...vehicle.reviews?.[category.id]?.[subcategory.id],
						rating: nextRating,
					},
				},
			},
		}))
	}

	function getLocalAssistantAnswer() {
		return 'Describe el síntoma con tres datos clave: cuándo ocurre, si aparece en frío o en caliente y si hay vibración, olor, humo o testigos. Mira las zonas relacionadas, anota una valoración y añade fotos antes de decidir gravedad.'
	}

	function sendChatMessage(event) {
		event.preventDefault()
		const message = chatInput.trim()
		if (!message) return
		setChatMessages((current) => [...current, { role: 'user', content: message }, { role: 'assistant', content: getLocalAssistantAnswer(message) }])
		setChatInput('')
	}

	function getCriticalAlerts() {
		if (!activeVehicle) return []
		const alerts = []
		REVIEW_CATEGORIES.forEach((category) => {
			category.subcategories.forEach((subcategory) => {
				const review = activeVehicle.reviews?.[category.id]?.[subcategory.id]
				if (review?.rating && review.rating <= 2) alerts.push(`${subcategory.title}: valoración ${review.rating}/5`)
				if (review?.notes?.trim()) alerts.push(`${subcategory.title}: ${review.notes.trim()}`)
			})
		})
		return alerts
	}

	function buildNegotiationSummary() {
		if (!activeVehicle) return ''
		const alerts = getCriticalAlerts()
		const vehicle = `${activeVehicle.brand} ${activeVehicle.model} — ${activeVehicle.plate} (${activeVehicle.year})`
		const issues = alerts.length ? alerts.map((item) => `- ${item}`).join('\n') : '- No se han registrado incidencias destacadas.'
		return `Vehículo: ${vehicle}\nPuntos a negociar:\n${issues}\nSolicitar: presupuesto de reparación, reducción del precio o subsanación por parte del vendedor. Confirmar prioridades con un taller independiente antes de cerrar la compra.`
	}

	async function copyExternalSummary() {
		const question = chatInput.trim() || 'Ayúdame a interpretar los hallazgos y negociar el precio.'
		const subcategory = screen === 'detail' && selectedSubcategory ? `\nSubcategoría actual: ${selectedSubcategory.category.title} — ${selectedSubcategory.subcategory.title}` : ''
		const summary = `${buildNegotiationSummary()}${subcategory}\n\nDuda: ${question}`
		try {
			await navigator.clipboard.writeText(summary)
			setChatMessages((current) => [...current, { role: 'assistant', content: 'Resumen copiado al portapapeles. Ya puedes pegarlo en cualquier chat de IA externo.' }])
		} catch {
			setChatMessages((current) => [...current, { role: 'assistant', content: 'No se pudo copiar automáticamente. Selecciona el texto y cópialo manualmente.' }])
		}
	}

	return <main className="app-shell">
		{screen === 'home' && <section className="home-screen" aria-labelledby="app-title"><div className="brand-block"><div className="brand-mark"><CarIcon /></div><p className="eyebrow">Control de revisión</p><h1 id="app-title">Revision<span>Car</span></h1></div><nav className="main-actions"><button className="action-card primary" type="button" onClick={() => setScreen('register')}><span className="action-icon">+</span><span>Registrar un vehículo</span><span className="arrow">→</span></button><button className="action-card" type="button" onClick={() => setScreen('list')}><span className="action-icon"><CarIcon small /></span><span>Mis vehículos registrados</span><span className="count">{vehicles.length}</span></button></nav></section>}

		{screen === 'register' && <section className="content-screen"><header className="content-header"><button className="back-button" type="button" onClick={() => setScreen('home')}>←</button><div><p className="eyebrow">Nuevo registro</p><h2>Registrar vehículo</h2></div></header><form className="vehicle-form" onSubmit={registerVehicle}><label>Matrícula<input name="plate" required /></label><div className="form-row"><label>Marca<input name="brand" required /></label><label>Modelo<input name="model" required /></label></div><label>Año<input name="year" required type="number" min="1900" max="2027" /></label><div className="photo-section"><div className="photo-heading"><span>Foto del vehículo <small>(opcional)</small></span>{photo && <button type="button" onClick={() => setPhoto('')}>Quitar</button>}</div>{isCameraActive ? <div className="camera-panel"><video ref={videoRef} autoPlay playsInline muted /><div className="camera-controls"><button type="button" className="camera-close" onClick={() => setIsCameraActive(false)}>Cancelar</button><button type="button" className="camera-trigger" onClick={takePhoto}><span /></button></div></div> : photo ? <div className="photo-preview"><img src={photo} alt="Vista previa" /></div> : <div className="photo-actions"><label className="photo-button"><input type="file" accept="image/*" onChange={event => { const file = event.target.files?.[0]; if (file) compressFile(file, setPhoto) }}/><span>▧</span>Elegir de la galería</label><button type="button" className="photo-button" onClick={openCamera}><span>◉</span>Hacer una foto</button></div>}</div><button className="submit-button" type="submit">Empezar a revisar <span>→</span></button></form></section>}

		{screen === 'list' && <section className="content-screen"><header className="content-header"><button className="back-button" type="button" onClick={() => setScreen('home')}>←</button><div><p className="eyebrow">Tu garaje</p><h2>Mis vehículos</h2></div></header>{vehicles.length === 0 ? <div className="empty-state"><h3>Aún no tienes vehículos</h3><button className="submit-button" type="button" onClick={() => setScreen('register')}>Registrar vehículo</button></div> : <div className="vehicle-list">{vehicles.map(vehicle => <article className="vehicle-card registered-card" key={vehicle.id}><button type="button" className="vehicle-open" onClick={() => { setActiveVehicleId(vehicle.id); setScreen('categories') }}><div className={vehicle.photo ? 'vehicle-avatar has-photo' : 'vehicle-avatar'}>{vehicle.photo ? <img src={vehicle.photo} alt="" /> : <CarIcon small />}</div><div className="vehicle-info"><strong>{vehicle.brand} {vehicle.model}</strong><span>{vehicle.plate} · {vehicle.year}</span>{formatReviewStart(vehicle.reviewStartedAt) && <span className="review-start-date">Inicio: {formatReviewStart(vehicle.reviewStartedAt)}</span>}</div></button><button className="delete-button" type="button" onClick={() => setVehicles(current => current.filter(item => item.id !== vehicle.id))}>×</button></article>)}</div>}</section>}

		{screen === 'categories' && activeVehicle && <section className="content-screen review-screen"><header className="content-header"><button className="back-button" type="button" onClick={() => setScreen('list')}>←</button><div className="review-vehicle-identity"><p className="eyebrow">Revisión de vehículo</p><h2>{activeVehicle.plate}</h2><p className="vehicle-maker">{activeVehicle.brand}</p><p className="vehicle-model">{activeVehicle.model}</p>{formatReviewStart(activeVehicle.reviewStartedAt) && <p className="review-header-date">Inicio: {formatReviewStart(activeVehicle.reviewStartedAt)}</p>}<p className="review-progress">Revisión completada: <strong>{getReviewProgress(activeVehicle)}%</strong></p></div></header><div className="category-list">{REVIEW_CATEGORIES.map(category => { const average = getAverage(category, activeVehicle); return <article className="category-card" key={category.id}><div className="category-heading"><h3>{category.title}</h3>{average ? <div className="category-average"><Stars rating={Math.round(average)} /><span>{average.toFixed(1)} / 5</span></div> : <span className="pending-label">Sin valorar</span>}</div><div className="subcategory-list">{category.subcategories.map(subcategory => { const review = activeVehicle.reviews?.[category.id]?.[subcategory.id]; return <button type="button" className="subcategory-button" key={subcategory.id} onClick={() => openSubcategory(category, subcategory)}><span>{subcategory.title}</span>{review?.rating ? <span className="subcategory-rating">★ {review.rating}/5</span> : <span className="subcategory-status">Pendiente</span>}</button> })}</div></article> })}</div></section>}

		{screen === 'detail' && selectedSubcategory && <section className="content-screen detail-screen"><header className="content-header"><button className="back-button" type="button" onClick={() => setScreen('categories')}>←</button><div><p className="eyebrow">{selectedSubcategory.category.title}</p><h2>{selectedSubcategory.subcategory.title}</h2></div></header><div className="detail-rating"><span>Valoración general</span><Stars rating={detailDraft.rating} interactive onChange={rating => updateRating(rating)}/></div><label className="notes-label">Anotaciones<textarea value={detailDraft.notes} onChange={event => setDetailDraft(current => ({ ...current, notes: event.target.value }))} rows="5" placeholder="Escribe aquí tus observaciones..." /></label><details className="guide-box"><summary>Qué revisar aquí</summary><ul>{selectedSubcategory.subcategory.guide.map(point => <li key={point}>{point}</li>)}</ul></details><div className="detail-photos"><div className="photo-heading"><span>Fotos <small>(opcional)</small></span></div>{isCameraActive ? <div className="camera-panel"><video ref={videoRef} autoPlay playsInline muted /><div className="camera-controls"><button type="button" className="camera-close" onClick={() => setIsCameraActive(false)}>Cancelar</button><button type="button" className="camera-trigger" onClick={takePhoto}><span /></button></div></div> : <><div className="photo-actions"><label className="photo-button"><input type="file" accept="image/*" multiple onChange={handleSubPhotos}/><span>▧</span>Elegir fotos</label><button type="button" className="photo-button" onClick={openCamera}><span>◉</span>Hacer una foto</button></div><div className="detail-photo-grid">{detailDraft.photos.map((image, index) => <div className="detail-photo" key={`${index}-${image.slice(-12)}`}><button type="button" className="detail-photo-open" onClick={() => { setPhotoZoom(1); setViewerPhoto(image) }}><img src={image} alt={`Foto ${index + 1}`} /></button><button type="button" onClick={() => setDetailDraft(current => ({ ...current, photos: current.photos.filter((_, photoIndex) => photoIndex !== index) }))}>×</button></div>)}</div></>} {cameraError && <p className="camera-error">{cameraError}</p>}</div><button className="submit-button" type="button" onClick={saveSubcategory}>Guardar y volver <span>→</span></button></section>}

		{activeVehicle && (screen === 'categories' || screen === 'detail') && (
			<aside className="fixed-progress-bar" aria-label="Porcentaje de revisión completado">
				<div className="fixed-progress-content">
					<div className="fixed-progress-label">
						<span>Revisión completada</span>
						<strong>{getReviewProgress(activeVehicle)}%</strong>
					</div>
					<div className="fixed-progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow={getReviewProgress(activeVehicle)}>
						<div className="fixed-progress-fill" style={{ width: `${getReviewProgress(activeVehicle)}%` }} />
					</div>
				</div>
				<button type="button" className="fixed-progress-ai-button" onClick={() => setChatOpen((open) => !open)} aria-label={chatOpen ? 'Cerrar asistente' : 'Abrir asistente'}>AI</button>
			</aside>
		)}

		{viewerPhoto && <div className="photo-viewer"><div className="photo-background" onClick={() => setViewerPhoto(null)} /><div className="photo-content"><button className="close-viewer" type="button" onClick={() => setViewerPhoto(null)}>×</button><img src={viewerPhoto} alt="Foto ampliada" style={{ transform: `scale(${photoZoom})` }} onWheel={event => { event.preventDefault(); setPhotoZoom(current => Math.min(5, Math.max(1, current + (event.deltaY < 0 ? 0.15 : -0.15)))) }}/><div className="zoom-controls"><button type="button" onClick={() => setPhotoZoom(current => Math.max(1, current - 0.25))}>−</button><button type="button" className="zoom-reset" onClick={() => setPhotoZoom(1)}>{Math.round(photoZoom * 100)}%</button><button type="button" onClick={() => setPhotoZoom(current => Math.min(5, current + 0.25))}>+</button></div></div></div>}

		{activeVehicle && (
			<div className="assistant-launcher">
				{chatOpen && (
					<section className="assistant-panel" aria-label="Asistente mecánico">
						<header className="assistant-header">
							<div><p className="eyebrow">Asistente mecánico</p><strong>Experto Revisión Car</strong></div>
							<button type="button" onClick={() => setChatOpen(false)} aria-label="Cerrar chat">×</button>
						</header>
						<div className="assistant-view-tabs">
							<button type="button" className={reportOpen ? 'assistant-view-tab active' : 'assistant-view-tab'} onClick={() => setReportOpen((open) => !open)}>Informe</button>
						</div>
						<div className="assistant-messages">
							{reportOpen && (
								<div className="assistant-analysis">
									<div className="assistant-report-heading">
										<strong>Informe de revisión</strong>
									</div>
									<p><strong>Puntos críticos</strong></p>
									{getCriticalAlerts().length
										? getCriticalAlerts().map((alert, index) => <div className="assistant-alert" key={`${alert}-${index}`}>• {alert}</div>)
										: <p>No hay alertas destacadas registradas.</p>}
									<p><strong>Resumen para negociar</strong></p>
									<p>{buildNegotiationSummary()}</p>
									<button type="button" className="copy-report-button copy-report-bottom" onClick={copyExternalSummary}>Copiar texto</button>
								</div>
							)}
							{chatMessages.map((message, index) => (
								<div className={`assistant-message ${message.role}`} key={`${message.role}-${index}`}>{message.content}</div>
							))}
						</div>
						<form className="assistant-form" onSubmit={sendChatMessage}>
							<input value={chatInput} onChange={(event) => setChatInput(event.target.value)} placeholder="Pregunta sobre la revisión..." aria-label="Mensaje al asistente" />
							<button type="submit" disabled={!chatInput.trim()} aria-label="Enviar">↑</button>
						</form>
					</section>
				)}
			</div>
		)}
	</main>
}

export default App
