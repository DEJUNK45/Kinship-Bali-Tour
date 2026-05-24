const fs = require('fs');
const content = fs.readFileSync('components/AdminDashboard.tsx', 'utf8');

const ticketFormStates = `
    // Ticket Form State
    const [newTicketTitle, setNewTicketTitle] = useState('');
    const [newTicketCategory, setNewTicketCategory] = useState<'Adventure' | 'Culture' | 'Attraction' | 'Nature' | 'Water Sport'>('Attraction');
    const [newTicketLocation, setNewTicketLocation] = useState('');
    const [newTicketPrice, setNewTicketPrice] = useState<number>(0);
    const [newTicketImage, setNewTicketImage] = useState('');
    const [newTicketDesc, setNewTicketDesc] = useState('');
    const [newTicketDuration, setNewTicketDuration] = useState('');

    const handleAddTicket = (e: React.FormEvent) => {
        e.preventDefault();
        if (editingTicket) {
            const updated: Ticket = {
                ...editingTicket,
                title: newTicketTitle,
                category: newTicketCategory,
                location: newTicketLocation,
                price: newTicketPrice,
                image: newTicketImage || 'https://via.placeholder.com/500x300?text=No+Image',
                description: newTicketDesc,
                duration: newTicketDuration,
            };
            updateTicket(updated);
            setEditingTicket(null);
        } else {
            const newTicket: Ticket = {
                id: 't' + Date.now().toString(),
                title: newTicketTitle,
                category: newTicketCategory,
                location: newTicketLocation,
                price: newTicketPrice,
                image: newTicketImage || 'https://via.placeholder.com/500x300?text=No+Image',
                description: newTicketDesc,
                duration: newTicketDuration,
                rating: 0,
                reviewsCount: 0
            };
            addTicket(newTicket);
        }
        refreshTicketsList();
        setShowAddTicketForm(false);
        resetTicketForm();
    };

    const handleEditTicketClick = (ticket: Ticket) => {
        setEditingTicket(ticket);
        setNewTicketTitle(ticket.title);
        setNewTicketCategory(ticket.category);
        setNewTicketLocation(ticket.location);
        setNewTicketPrice(ticket.price);
        setNewTicketImage(ticket.image);
        setNewTicketDesc(ticket.description);
        setNewTicketDuration(ticket.duration);
        setShowAddTicketForm(true);
    };

    const handleDeleteTicket = (id: string) => {
        if (window.confirm('Apakah Anda yakin ingin menghapus tiket ini?')) {
            deleteTicket(id);
            refreshTicketsList();
        }
    };

    const resetTicketForm = () => {
        setNewTicketTitle('');
        setNewTicketCategory('Attraction');
        setNewTicketLocation('');
        setNewTicketPrice(0);
        setNewTicketImage('');
        setNewTicketDesc('');
        setNewTicketDuration('');
    };

    const handleCancelTicketForm = () => {
        setShowAddTicketForm(false);
        setEditingTicket(null);
        resetTicketForm();
    };
`;

const stateLocation = content.indexOf('    // Vehicle Form State');
const newContent1 = content.slice(0, stateLocation) + ticketFormStates + '\n' + content.slice(stateLocation);

const ticketsSectionOld = `                        {/* Empty placeholder for tickets tab for now */}
                        <div className="bg-white p-8 rounded-xl shadow text-center text-stone-500">
                            Manajemen tiket akan ditampilkan di sini.
                        </div>`;

const ticketsSectionNew = `                        {/* Add/Edit Ticket Form Modal */}
                        {showAddTicketForm && (
                            <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 overflow-y-auto">
                                <div className="bg-white rounded-xl p-6 max-w-2xl w-full shadow-2xl my-8">
                                    <h3 className="text-xl font-bold mb-4">{editingTicket ? 'Edit Tiket' : 'Tambah Tiket Baru'}</h3>
                                    <form onSubmit={handleAddTicket} className="space-y-4">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-sm font-medium text-stone-700 mb-1">Nama Tiket/Aktivitas</label>
                                                <input type="text" required value={newTicketTitle} onChange={e => setNewTicketTitle(e.target.value)} className="w-full p-2 border rounded" placeholder="Misal: GWK Cultural Park" />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-stone-700 mb-1">Kategori</label>
                                                <select value={newTicketCategory} onChange={e => setNewTicketCategory(e.target.value as any)} className="w-full p-2 border rounded">
                                                    <option value="Attraction">Attraction</option>
                                                    <option value="Adventure">Adventure</option>
                                                    <option value="Culture">Culture</option>
                                                    <option value="Nature">Nature</option>
                                                    <option value="Water Sport">Water Sport</option>
                                                </select>
                                            </div>
                                        </div>
                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                            <div className="md:col-span-2">
                                                <label className="block text-sm font-medium text-stone-700 mb-1">Harga</label>
                                                <input type="number" required value={newTicketPrice} onChange={e => setNewTicketPrice(parseInt(e.target.value))} className="w-full p-2 border rounded" placeholder="100000" />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-stone-700 mb-1">Lokasi</label>
                                                <input type="text" required value={newTicketLocation} onChange={e => setNewTicketLocation(e.target.value)} className="w-full p-2 border rounded" placeholder="Ubud, dll." />
                                            </div>
                                        </div>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-sm font-medium text-stone-700 mb-1">Durasi</label>
                                                <input type="text" required value={newTicketDuration} onChange={e => setNewTicketDuration(e.target.value)} className="w-full p-2 border rounded" placeholder="Misal: 2 Jam" />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-stone-700 mb-1">URL Gambar</label>
                                                <input type="url" required value={newTicketImage} onChange={e => setNewTicketImage(e.target.value)} className="w-full p-2 border rounded" placeholder="https://..." />
                                            </div>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-stone-700 mb-1">Deskripsi</label>
                                            <textarea required value={newTicketDesc} onChange={e => setNewTicketDesc(e.target.value)} className="w-full p-2 border rounded" rows={3} placeholder="Deskripsi tiket..." />
                                        </div>

                                        <div className="flex justify-end gap-3 mt-6 border-t pt-4">
                                            <button type="button" onClick={handleCancelTicketForm} className="px-4 py-2 text-stone-600 hover:bg-stone-100 rounded">Batal</button>
                                            <button type="submit" className="px-4 py-2 bg-teal-600 text-white rounded hover:bg-teal-700 font-bold">Simpan</button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        )}

                        {/* Tickets List */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {tickets.map(ticket => (
                                <div key={ticket.id} className="bg-white rounded-lg shadow border border-stone-200 overflow-hidden">
                                    <div className="h-48 bg-stone-200 relative">
                                        <img src={ticket.image} alt={ticket.title} className="w-full h-full object-cover" />
                                        <div className="absolute top-2 right-2 bg-white/90 px-2 py-1 rounded text-xs font-bold uppercase">
                                            {ticket.category}
                                        </div>
                                    </div>
                                    <div className="p-4">
                                        <h3 className="font-bold text-lg text-stone-800">{ticket.title}</h3>
                                        <p className="text-teal-600 font-bold mt-1">
                                            IDR {ticket.price.toLocaleString('id-ID')}
                                        </p>
                                        <div className="text-xs text-stone-500 mt-1 flex gap-2">
                                           <span>{ticket.location}</span> &bull; <span>{ticket.duration}</span>
                                        </div>
                                        <p className="text-stone-500 text-sm mt-2 line-clamp-2">{ticket.description}</p>

                                        <div className="mt-4 pt-4 border-t border-stone-100 flex justify-between items-center">
                                            <span className="text-xs text-stone-400">ID: {ticket.id}</span>
                                            <div className="flex gap-3">
                                                <button
                                                    onClick={() => handleEditTicketClick(ticket)}
                                                    className="text-teal-600 hover:text-teal-800 text-sm font-medium flex items-center"
                                                >
                                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" viewBox="0 0 20 20" fill="currentColor"><path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" /></svg>
                                                    Edit
                                                </button>
                                                <button
                                                    onClick={() => handleDeleteTicket(ticket.id)}
                                                    className="text-red-500 hover:text-red-700 text-sm font-medium flex items-center"
                                                >
                                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
                                                    Hapus
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>`;

const newContent2 = newContent1.replace(ticketsSectionOld, ticketsSectionNew);

// fix the "Tambah Tiket" button to clear state
const tambahTiketOld = `                            <button
                                onClick={() => setShowAddTicketForm(true)} `;
const tambahTiketNew = `                            <button
                                onClick={() => {
                                    setEditingTicket(null);
                                    resetTicketForm();
                                    setShowAddTicketForm(true);
                                }} `;

const finalContent = newContent2.replace(tambahTiketOld, tambahTiketNew);
fs.writeFileSync('components/AdminDashboard.tsx', finalContent);
