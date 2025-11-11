import React, { useState, useEffect, useCallback } from 'react';

// STYLES
const neumorphicBase = "rounded-2xl transition-all duration-200";
const neumorphicOuter = `bg-slate-100 ${neumorphicBase} shadow-[7px_7px_15px_#bec3c9,-7px_-7px_15px_#ffffff]`;
const neumorphicInner = `bg-slate-100 ${neumorphicBase} shadow-[inset_7px_7px_15px_#bec3c9,inset_-7px_-7px_15px_#ffffff]`;
const neumorphicButtonPressed = `bg-slate-100 ${neumorphicBase} shadow-[inset_4px_4px_8px_#bec3c9,inset_-4px_-4px_8px_#ffffff]`;

// ICONS
const EyeIcon = ({...props}) => <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>;
const EyeSlashIcon = ({...props}) => <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.243 4.243l-4.243-4.243" /></svg>;
const LogoutIcon = ({...props}) => <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 mr-2"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15m3 0l3-3m0 0l-3-3m3 3H9" /></svg>;
const BackIcon = ({...props}) => <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 mr-2"><path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" /></svg>;


// API Service
const API_BASE_URL = "https://api-v3-ddd5b551a51f.herokuapp.com";

const api = {
    async login(endpoint, credentials) {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(credentials),
        });
        if (!response.ok) throw new Error('Login failed');
        return response.json();
    },
    async get(endpoint, token) {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
            headers: { 'x-access-token': token },
        });
        if (!response.ok) throw new Error('Failed to fetch data');
        return response.json();
    }
    // TODO: Adicionar métodos POST, PUT, DELETE conforme necessário
};


// LOGIN COMPONENT
const LoginPage = ({ setAuth }) => {
    const [isAdmLogin, setIsAdmLogin] = useState(true);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            const endpoint = isAdmLogin ? '/login-pessoa' : '/login-cliente';
            const data = await api.login(endpoint, { email, senha: password });
            if (data.token) {
                setAuth({ token: data.token, user: data });
                localStorage.setItem('pagmaq_auth', JSON.stringify({ token: data.token, user: data }));
            } else {
                setError(data.error || 'Falha no login.');
            }
        } catch (err) {
            setError('Email ou senha inválidos.');
        }
    };
    
    const handleTempLogin = (role) => {
        const tempAuth = role === 'admin' 
            ? {
                token: 'temp_admin_token',
                user: { name: 'Admin (Temp)', key: 'ADMIN' }
              }
            : {
                token: 'temp_client_token',
                user: { name: 'Cliente (Temp)', key: 'CLIENT' }
              };
        
        localStorage.setItem('pagmaq_auth', JSON.stringify(tempAuth));
        setAuth(tempAuth);
    };
    
    const DeviceIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 0 0 6 3.75v16.5a2.25 2.25 0 0 0 2.25 2.25h7.5A2.25 2.25 0 0 0 18 20.25V3.75a2.25 2.25 0 0 0-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3" /></svg>;
    const RefreshIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 cursor-pointer"><path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0 0 11.667 0l3.181-3.183m-4.991-2.691L7.985 5.942m0 0a8.25 8.25 0 0 1 11.667 0l3.181 3.183" /></svg>;


    return (
        <div className="min-h-screen w-full flex flex-col">
             <header className="w-full py-3 px-6 bg-white shadow-sm flex justify-between items-center border-b border-slate-200">
                <span className="font-semibold text-lg text-slate-700">PAGMAQ</span>
                <div className="flex items-center space-x-4 text-slate-600 text-sm">
                    <DeviceIcon />
                    <span>Device</span>
                    <RefreshIcon />
                </div>
            </header>
            <div className="flex flex-grow bg-slate-100">
                <main className="w-full md:w-1/2 flex items-center justify-center p-8">
                    <div className="max-w-md w-full">
                        <h1 className="text-3xl font-bold text-slate-800 mb-2">
                            <span className="text-orange-600">&rarr;</span> Login {isAdmLogin ? 'ADM' : 'Cliente'}
                        </h1>
                        <p className="text-slate-500 mb-8">Bem-vindo de volta! 👋</p>
                        
                        {error && <p className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg relative mb-4">{error}</p>}
                        
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <input type="email" placeholder="seu-email@provedor.com" value={email} onChange={e => setEmail(e.target.value)} required className={`w-full p-4 text-slate-700 outline-none ${neumorphicInner}`} />
                            </div>
                            <div className="relative">
                                <input type={showPassword ? 'text' : 'password'} placeholder="••••••••••" value={password} onChange={e => setPassword(e.target.value)} required className={`w-full p-4 text-slate-700 outline-none ${neumorphicInner}`} />
                                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute inset-y-0 right-0 px-4 text-slate-500 hover:text-orange-600">
                                    {showPassword ? <EyeSlashIcon/> : <EyeIcon/>}
                                </button>
                            </div>
                            <div className="flex items-center justify-between text-sm">
                                <label className="flex items-center space-x-2 text-slate-600 cursor-pointer">
                                    <input type="checkbox" className="form-checkbox h-4 w-4 text-orange-600 bg-slate-100 border-slate-300 rounded focus:ring-orange-500" />
                                    <span>Expirar sessão após 15 minutos</span>
                                </label>
                                <a href="#" className="font-medium text-orange-600 hover:underline">Esqueci minha senha</a>
                            </div>
                            <div>
                                <button type="submit" className={`w-full py-4 text-lg font-semibold text-white bg-gradient-to-br from-orange-500 to-orange-700 ${neumorphicOuter} border-none active:${neumorphicButtonPressed}`}>
                                    ENTRAR
                                </button>
                            </div>
                        </form>
                        <div className="text-center mt-6">
                            <button onClick={() => setIsAdmLogin(!isAdmLogin)} className="font-medium text-orange-600 hover:underline">
                                Login como {isAdmLogin ? 'cliente' : 'ADM'}
                            </button>
                        </div>
                        
                        <div className="mt-8 border-t pt-6 border-slate-300">
                            <p className="text-center text-sm font-semibold text-slate-500 mb-4">Acesso Rápido (Desenvolvimento)</p>
                            <div className="flex justify-center space-x-4">
                                <button onClick={() => handleTempLogin('admin')} className={`px-4 py-2 text-sm text-slate-700 ${neumorphicOuter} active:${neumorphicButtonPressed}`}>
                                    Acessar como Admin
                                </button>
                                <button onClick={() => handleTempLogin('client')} className={`px-4 py-2 text-sm text-slate-700 ${neumorphicOuter} active:${neumorphicButtonPressed}`}>
                                    Acessar como Cliente
                                </button>
                            </div>
                        </div>
                    </div>
                </main>
                <aside className="hidden md:flex w-1/2 bg-gradient-to-br from-gray-800 to-gray-900 items-center justify-center p-12 text-white flex-col text-center">
                    <img src="data:image/gif;base64,R0lGODlh0ACgANUAACH5BAEAACEALAAAAADQAKAAAAb/QJBwSCwaj8ikcslsOp/QqHRKrVqv2Kx2y+16v+CweEwum8/otHrNbrvf8Lh8Tq/b7/i8fs/v+/+AgYKDhIWGh4iJiouMjY6P+JCRkpOUlZaXmJmam5ydnp+goaKjpKWmp6ipqqusra6vsLGys7S1tre4ubq7vL2+v8DBwsPExcbHyMnKy8zNzs/Q0dLT1NXW19jZ2tvc3d7f4OHi4+Tl5ufo6err7O3u7/Dx8vP09fb3+Pn6+/z9/v8AAwocSLCgwYMIEypcyLChw4cQI0qcSLGixYsYM2rcyLGjx48gQ4ocSbKkyZMoU6pcybKly5cwY8qcSbOmzZs4c+rcybOnz59AgwodSrSo0aNIkypdyrSp06dQo0qdSrWq1atYs2rdyrWr169gw4odS7as2bNo06pdy7at27dw48qdS7eu3bt48+rdy7ev37+AAwseTLiw4cOIEytezLix48eQI0ueTLmy5cuYM2vezLmz58+gQ4seTbq06dOoU6tezbq169ewY8ueTbu27du4c+vezbu379/AgwsfTry48ePIkytfzry58+fQo0ufTr269evYs2vfzr279+/gw4sfT768+fPo06tfz769+/fw48ufT7++/fv48+vfz7+///8A7GeggAQWaKCBBlpE0IMHInighAkqOKGFE2Io4YYcfinhhh6CaOKIJJZo4okopqjiiiy26OKLMMYo44w01mjjjTjmqOOOPPbo449ABinkkEQWaeSRSCap5JJMNunkk1BGKeWUVFZp5ZVYZqnlllx26eWXYIYp5phklmnmmWimqeaabLbp5ptwxinnnHTWaeedeOap55589unnn4AGKuighBZq6KGIJqrooow26uijkEYq6aSUVmrppZhmqummnHbq6aeghirqqKSWauqpqKaq6qqsturqq7DGKuusx2EAADs=" alt="PAGMAQ Logo" className="w-64 mb-4" />
                    <p className="text-2xl mt-4 opacity-80">Dando uma Força para o Seu Negócio</p>
                    <a href="https://www.pagmaq.com.br" target="_blank" rel="noopener noreferrer" className="text-xl mt-12 opacity-90 font-semibold tracking-wider hover:underline text-orange-400">
                        WWW.PAGMAQ.COM.BR
                    </a>
                </aside>
            </div>
        </div>
    );
};


// HEADER COMPONENT
const Header = ({ user, onLogout, onBack }) => (
    <header className={`${neumorphicOuter} sticky top-4 mx-4 z-10 bg-slate-100/80 backdrop-blur-lg`}>
        <div className="container mx-auto px-6 py-3 flex justify-between items-center">
             <div className="flex items-center">
                {onBack && (
                     <button onClick={onBack} className={`p-3 flex items-center justify-center text-slate-700 hover:text-orange-600 ${neumorphicOuter} active:${neumorphicButtonPressed}`}>
                        <BackIcon /> VOLTAR
                    </button>
                )}
                 <div className={`ml-4 ${!onBack && 'flex items-center'}`}>
                    {!onBack && <span className="font-bold text-2xl text-orange-700">PAGMAQ</span>}
                    <div className="ml-4 text-left">
                         <h2 className="text-xl font-semibold text-slate-800">Olá, {user?.name || 'Admin'}</h2>
                         {user.key === 'ADMIN' && <p className="text-sm text-slate-500">Administrador</p>}
                    </div>
                 </div>
            </div>
            <button onClick={onLogout} className={`p-3 flex items-center justify-center font-semibold text-red-500 hover:bg-red-50 ${neumorphicOuter} active:${neumorphicButtonPressed}`}>
                <LogoutIcon /> SAIR
            </button>
        </div>
    </header>
);

const CreateClientModal = ({ onClose, onCreate }) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (name && email) {
            onCreate({ nome: name, email: email });
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className={`${neumorphicOuter} p-8 w-full max-w-lg bg-slate-100`}>
                <h2 className="text-2xl font-bold text-slate-800 mb-6">Criar Novo Cliente</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-slate-600 mb-2">Nome Completo</label>
                        <input type="text" value={name} onChange={e => setName(e.target.value)} required placeholder="Ex: João da Silva" className={`w-full p-4 text-slate-700 outline-none ${neumorphicInner}`} />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-slate-600 mb-2">Email</label>
                        <input type="email" value={email} onChange={e => setEmail(e.target.value)} required placeholder="Ex: joao.silva@email.com" className={`w-full p-4 text-slate-700 outline-none ${neumorphicInner}`} />
                    </div>
                    <div className="flex justify-end space-x-4 pt-4">
                        <button type="button" onClick={onClose} className={`px-6 py-3 text-sm font-semibold text-slate-700 ${neumorphicOuter} active:${neumorphicButtonPressed}`}>
                            Cancelar
                        </button>
                        <button type="submit" className={`px-6 py-3 text-sm font-semibold text-white bg-gradient-to-br from-orange-500 to-orange-700 ${neumorphicOuter} active:${neumorphicButtonPressed}`}>
                            Salvar Cliente
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};


// ADMIN DASHBOARD
const AdminDashboard = ({ token, onSelectClient }) => {
    // Mock data based on images. Replace with API call.
    const mockClients = [
        { id: 1, nome: 'JOAO OPERADOR', email: 'jozin@lorota.com', Maquina: [{id:1}], dataInclusao: '2025-10-27T00:00:00.000Z' },
        { id: 2, nome: 'Lucas Gomes Furtado', email: 'lucasgomesfortunato007@gmail.com', Maquina: [{id:1}], dataInclusao: '2025-10-21T00:00:00.000Z' },
        { id: 3, nome: 'Alexandre Andrade', email: 'alexandre_buzio@hotmail.com', Maquina: [{id:1}], dataInclusao: '2025-10-21T00:00:00.000Z' },
        { id: 4, nome: 'Paulo Henrique Alves de Araujo', email: '95araujopaulo@gmail.com', Maquina: [{id:1}], dataInclusao: '2025-10-13T00:00:00.000Z' }
    ];
    const [clients, setClients] = useState(mockClients);
    const [showCreateModal, setShowCreateModal] = useState(false);
    
    // useEffect(() => {
    //     api.get('/clientes', token).then(setClients).catch(console.error);
    // }, [token]);

    const handleCreateClient = (newClientData) => {
        const newClient = {
            id: clients.length + 5, // Simple mock ID, replace with actual ID from API response
            ...newClientData,
            Maquina: [],
            dataInclusao: new Date().toISOString(),
        };
        setClients(prevClients => [newClient, ...prevClients]);
        setShowCreateModal(false);
        // In a real app, you would make a POST request to the API
        // and then refetch the client list or add the new client to the state.
    };

    const ClientCard: React.FC<{ client: any }> = ({ client }) => (
        <div className={`${neumorphicOuter} p-6 cursor-pointer hover:shadow-[10px_10px_20px_#bec3c9,-10px_-10px_20px_#ffffff]`} onClick={() => onSelectClient(client)}>
            <h3 className="text-xl font-bold text-slate-800">{client.nome}</h3>
            <p className="text-orange-600 text-sm mb-4">{client.email}</p>
            <div className="text-sm text-slate-600 space-y-1">
                <p>OLD: 1 - NEW: 0</p>
                <p>Total de máquinas: {client.Maquina.length}</p>
                <p className="pt-2 text-xs text-slate-400">Data de inclusão: {new Date(client.dataInclusao).toLocaleDateString()}</p>
            </div>
        </div>
    );
    
    return (
        <>
            <div className="p-4 md:p-8">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-bold text-slate-800">Painel de clientes</h1>
                    <button onClick={() => setShowCreateModal(true)} className={`px-6 py-3 text-white bg-gradient-to-br from-orange-500 to-orange-700 ${neumorphicOuter} active:${neumorphicButtonPressed}`}>
                        Criar novo cliente
                    </button>
                </div>
                 <div className={`${neumorphicInner} p-4 mb-6 flex items-center justify-between`}>
                     <input type="text" placeholder="Pesquisar por e-mail, nome ou cpf do cliente..." className="w-1/2 bg-transparent outline-none p-2" />
                     {/* TODO: Implementar ordenação */}
                     <div className="text-slate-600 text-sm">{clients.length} de {clients.length} clientes</div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {clients.map(client => <ClientCard key={client.id} client={client} />)}
                </div>
            </div>
            {showCreateModal && <CreateClientModal onClose={() => setShowCreateModal(false)} onCreate={handleCreateClient} />}
        </>
    );
};

// CLIENT MACHINE DASHBOARD (for Admin view)
const ClientMachineDashboard = ({ clientId, token, onSelectMachine, clientName }) => {
    // Mock data for a client's machines. Replace with API call using clientId.
    const mockMachines = [
        {id: 'machine-123', name: 'PAGMAQ 05'},
        {id: 'machine-456', name: 'GRUA DO SHOPPING'},
    ];
    const [machines, setMachines] = useState(mockMachines);
    
    // In a real app:
    // useEffect(() => {
    //     api.get(`/clientes/${clientId}/maquinas`, token).then(setMachines).catch(console.error);
    // }, [clientId, token]);

    return (
        <div className="p-4 md:p-8">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">Máquinas de {clientName || 'Cliente'}</h1>
                    <p className="text-slate-500">Selecione uma máquina para ver os detalhes ou adicione uma nova.</p>
                </div>
                <button className={`px-6 py-3 text-white bg-gradient-to-br from-orange-500 to-orange-700 ${neumorphicOuter} active:${neumorphicButtonPressed}`}>
                    Adicionar Nova Máquina
                </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {machines.map(machine => (
                    <div key={machine.id} className={`${neumorphicOuter} p-6 cursor-pointer hover:shadow-[10px_10px_20px_#bec3c9,-10px_-10px_20px_#ffffff]`} onClick={() => onSelectMachine(machine.id)}>
                        <h3 className="text-xl font-bold text-slate-800">{machine.name}</h3>
                        <p className="text-green-500 font-semibold mt-2">ONLINE</p>
                        <p className="text-sm text-slate-500 mt-1">ID: {machine.id}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

// MACHINE DETAILS
// Fix: Removed unused 'onBack' prop to resolve a TypeScript error.
const MachineDetails = ({ machineId, token, userRole }) => {
    // Mock data for a single machine view
    const mockMachineData = {
        name: 'PAGMAQ 05',
        totals: {
            entradas: 303.00,
            pgtosOnline: 180.00,
            pgtosEspecie: 123.00,
            estorno: 10.00,
            taxas: 0.50,
            totalMenosTaxas: 302.50,
            saidaPelucia: 0,
            estoque: 0,
        },
        transactions: [
             { data: '10/11/2025 19:57:22', forma: 'PIX', valor: 5.00, taxas: 0.00, id: '133328607204', status: 'Recebido', estornar: true },
             { data: '10/11/2025 19:41:00', forma: 'Espécie', valor: 2.00, taxas: 0.00, id: 'CASH', status: 'Recebido', estornar: false },
             { data: '10/11/2025 17:55:56', forma: 'PIX', valor: 10.00, taxas: 0.00, id: '133310077686', status: 'Recebido', estornar: true },
        ]
    };
    const [data, setData] = useState(mockMachineData);

    const actionButtons = [
        "Editar máquina", "Crédito remoto", "Reiniciar Máquina", "Reset de Wi-Fi", "Update Firmware", "Baixar QR Code"
    ];
    const secondaryActions = ["Fazer Acerto", "Excluir máquina"];

    const TotalsCard = ({ title, value }) => (
        <div className="text-center">
            <p className="text-sm text-slate-500">{title}</p>
            <p className="text-lg font-bold text-slate-800">R$ {value.toFixed(2)}</p>
        </div>
    );
    
    return (
        <div className="p-4 md:p-8 space-y-6">
            <div className={`${neumorphicOuter} p-6`}>
                <h2 className="text-2xl font-bold text-slate-800 mb-6">{data.name}</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
                    {actionButtons.map(label => (
                        <button key={label} className={`py-3 px-4 text-sm font-semibold text-slate-700 ${neumorphicOuter} active:${neumorphicButtonPressed}`}>{label}</button>
                    ))}
                </div>
                 <div className="flex space-x-4">
                    {secondaryActions.map(label => (
                         <button key={label} className={`py-3 px-4 text-sm font-semibold ${label.includes('Excluir') ? 'text-red-500' : 'text-slate-700'} ${neumorphicOuter} active:${neumorphicButtonPressed}`}>
                            {label}
                        </button>
                    ))}
                </div>
            </div>
            
             <div className={`${neumorphicOuter} p-6`}>
                 <div className="flex items-center space-x-4">
                     <input type="date" className={`p-2 outline-none ${neumorphicInner}`} />
                     <input type="date" className={`p-2 outline-none ${neumorphicInner}`} />
                     <button className={`py-2 px-4 text-sm font-semibold text-white bg-orange-600 ${neumorphicOuter} active:${neumorphicButtonPressed}`}>Filtrar</button>
                     <button className={`py-2 px-4 text-sm font-semibold text-slate-700 ${neumorphicOuter} active:${neumorphicButtonPressed}`}>Limpar Filtros</button>
                     <button className={`py-2 px-4 text-sm font-semibold text-slate-700 ${neumorphicOuter} active:${neumorphicButtonPressed}`}>Imprimir Relatório</button>
                </div>
            </div>

            <div className={`${neumorphicOuter} p-6`}>
                 <div className="flex justify-between items-center mb-4">
                    <h3 className="font-bold text-slate-700">Valores e Totais</h3>
                     <button className={`py-2 px-4 text-sm font-semibold text-white bg-orange-600 ${neumorphicOuter} active:${neumorphicButtonPressed}`}>Mostrar Gráfico</button>
                 </div>
                 <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-4">
                    <TotalsCard title="Total de Entradas" value={data.totals.entradas} />
                    <TotalsCard title="Total Pgtos Online" value={data.totals.pgtosOnline} />
                    <TotalsCard title="Total Pgtos Espécie" value={data.totals.pgtosEspecie} />
                    <TotalsCard title="Total de Estorno" value={data.totals.estorno} />
                 </div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="bg-gradient-to-r from-orange-700 to-orange-900 text-white">
                        <tr>
                            <th className="p-4 rounded-l-lg">Data</th>
                            <th className="p-4">Forma de pagamento</th>
                            <th className="p-4">Valor</th>
                            <th className="p-4">Taxas</th>
                            <th className="p-4">ID da Operação</th>
                            <th className="p-4">Status</th>
                            <th className="p-4 rounded-r-lg">Estornar</th>
                        </tr>
                    </thead>
                    <tbody>
                         {data.transactions.map((tx, i) => (
                             <tr key={i} className="border-b border-slate-200">
                                 <td className="p-4">{tx.data}</td>
                                 <td className="p-4">{tx.forma}</td>
                                 <td className="p-4">R$ {tx.valor.toFixed(2)}</td>
                                 <td className="p-4">R$ {tx.taxas.toFixed(2)}</td>
                                 <td className="p-4">{tx.id}</td>
                                 <td className="p-4"><span className="text-green-600 font-semibold">{tx.status}</span></td>
                                 <td className="p-4">
                                     <button disabled={!tx.estornar} className={`py-2 px-4 text-sm font-semibold ${!tx.estornar ? `bg-slate-200 text-slate-400 cursor-not-allowed ${neumorphicInner}` : `text-slate-700 ${neumorphicOuter} active:${neumorphicButtonPressed}`}`}>
                                        Estornar
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};


// MAIN APP COMPONENT
const App: React.FC = () => {
    const [auth, setAuth] = useState(null);
    const [page, setPage] = useState('dashboard'); // dashboard, client_machines, machine_details
    const [selectedClient, setSelectedClient] = useState(null);
    const [selectedMachineId, setSelectedMachineId] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        try {
            const storedAuth = localStorage.getItem('pagmaq_auth');
            if (storedAuth) {
                setAuth(JSON.parse(storedAuth));
            }
        } catch (error) {
            console.error("Failed to parse auth from localStorage", error);
            localStorage.removeItem('pagmaq_auth');
        } finally {
            setLoading(false);
        }
    }, []);

    const handleLogout = useCallback(() => {
        setAuth(null);
        setPage('dashboard');
        setSelectedClient(null);
        setSelectedMachineId(null);
        localStorage.removeItem('pagmaq_auth');
    }, []);

    if (loading) {
        return <div className="min-h-screen bg-slate-100 flex items-center justify-center"><p>Carregando...</p></div>;
    }

    if (!auth?.token) {
        return <LoginPage setAuth={setAuth} />;
    }

    const { user, token } = auth;
    const isAdm = user.key === 'ADMIN';

    const handleSelectMachine = (machineId) => {
        setSelectedMachineId(machineId);
        setPage('machine_details');
    };
    
    const handleSelectClient = (client) => {
        setSelectedClient(client);
        setPage('client_machines');
    };

    const handleBack = () => {
        if (page === 'machine_details') {
            setSelectedMachineId(null);
            setPage(isAdm ? 'client_machines' : 'dashboard');
        } else if (page === 'client_machines') {
            setSelectedClient(null);
            setPage('dashboard');
        }
    };
    
    const renderContent = () => {
        if (page === 'machine_details') {
            return <MachineDetails machineId={selectedMachineId} token={token} userRole={user.key} />
        }

        if (isAdm) {
            if (page === 'client_machines' && selectedClient) {
                return <ClientMachineDashboard 
                    clientId={selectedClient.id} 
                    clientName={selectedClient.nome}
                    token={token} 
                    onSelectMachine={handleSelectMachine}
                />
            }
            return <AdminDashboard token={token} onSelectClient={handleSelectClient} />
        } else {
             const mockMachines = [{id: 'machine-123', name: 'PAGMAQ 05'}];
             return (
                 <div className="p-8">
                     <h1 className="text-2xl font-bold text-slate-800 mb-6">Minhas Máquinas</h1>
                     <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                         {mockMachines.map(m => (
                              <div key={m.id} className={`${neumorphicOuter} p-6 cursor-pointer`} onClick={() => handleSelectMachine(m.id)}>
                                 <h3 className="text-xl font-bold text-slate-800">{m.name}</h3>
                                 <p className="text-green-500 font-semibold">ONLINE</p>
                             </div>
                         ))}
                     </div>
                 </div>
             );
        }
    }

    return (
        <div className="min-h-screen bg-slate-100 text-slate-800">
            <Header user={user} onLogout={handleLogout} onBack={page !== 'dashboard' ? handleBack : null} />
            <main className="container mx-auto">
                {renderContent()}
            </main>
        </div>
    );
};

export default App;