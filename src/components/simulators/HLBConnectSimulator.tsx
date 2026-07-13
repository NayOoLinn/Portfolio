import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Building2, CreditCard, ChevronDown, Bell, Eye, EyeOff, 
  ArrowUpRight, ArrowDownLeft, QrCode, Shield, CheckCircle2, 
  Search, SlidersHorizontal, PlusCircle, Smartphone, Send, Landmark, Receipt
} from 'lucide-react';

interface Entity {
  id: string;
  name: string;
  regNo: string;
  balance: number;
  currency: string;
  accountNo: string;
}

const ENTITIES: Entity[] = [
  { id: '1', name: "Linn's Cafe & Bistro", regNo: "SA-20251104-A", balance: 48920.50, currency: "MYR", accountNo: "HLB-9982-1102" },
  { id: '2', name: "NOL Tech Solutions Ltd.", regNo: "CO-20230891-K", balance: 124500.00, currency: "MYR", accountNo: "HLB-5531-9018" },
  { id: '3', name: "KL Mini-Mart Franchise", regNo: "SA-20241012-P", balance: 9350.25, currency: "MYR", accountNo: "HLB-1149-8830" }
];

const INITIAL_TRANSACTIONS = [
  { id: 't1', entityId: '1', type: 'in', description: 'Visa Merchant Settlement', date: 'Today, 2:30 PM', amount: 1420.00, status: 'Completed' },
  { id: 't2', entityId: '1', type: 'out', description: 'KL Wholesalers - Coffee Beans', date: 'Today, 11:15 AM', amount: 350.00, status: 'Completed' },
  { id: 't3', entityId: '1', type: 'in', description: 'QR Code Payment - Table 4', date: 'Yesterday', amount: 68.50, status: 'Completed' },
  { id: 't4', entityId: '2', type: 'in', description: 'SaaS Enterprise Subscription', date: 'Today, 9:00 AM', amount: 8500.00, status: 'Completed' },
  { id: 't5', entityId: '2', type: 'out', description: 'AWS Server Infrastructure', date: '3 days ago', amount: 1240.50, status: 'Completed' },
  { id: 't6', entityId: '3', type: 'out', description: 'Shop Rental Payment', date: 'Today, 8:00 AM', amount: 3000.00, status: 'Pending' }
];

export default function HLBConnectSimulator() {
  const [selectedEntity, setSelectedEntity] = useState<Entity>(ENTITIES[0]);
  const [showEntityDropdown, setShowEntityDropdown] = useState(false);
  const [showBalance, setShowBalance] = useState(true);
  const [transactions, setTransactions] = useState(INITIAL_TRANSACTIONS);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Tab states: 'dashboard' | 'transfer' | 'qr' | 'cards'
  const [activeTab, setActiveTab] = useState<'dashboard' | 'transfer' | 'qr' | 'cards'>('dashboard');
  
  // Card states
  const [cardLocked, setCardLocked] = useState(false);
  const [cardLimit, setCardLimit] = useState(5000);
  
  // Transfer flow states
  const [recipientBank, setRecipientBank] = useState('');
  const [recipientAcc, setRecipientAcc] = useState('');
  const [recipientName, setRecipientName] = useState('');
  const [transferAmount, setTransferAmount] = useState('');
  const [transferPurpose, setTransferPurpose] = useState('Business Payment');
  const [isTransferring, setIsTransferring] = useState(false);
  const [transferSuccess, setTransferSuccess] = useState(false);
  
  // QR states
  const [qrAmount, setQrAmount] = useState('');
  const [generatedQR, setGeneratedQR] = useState(false);
  const [qrReceived, setQrReceived] = useState(false);

  const filteredTransactions = transactions.filter(t => 
    t.entityId === selectedEntity.id &&
    t.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSelectEntity = (entity: Entity) => {
    setSelectedEntity(entity);
    setShowEntityDropdown(false);
  };

  const handleTransferSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!recipientName || !recipientAcc || !transferAmount) return;
    
    setIsTransferring(true);
    
    setTimeout(() => {
      setIsTransferring(false);
      setTransferSuccess(true);
      
      // Add transaction
      const newTx = {
        id: 't-' + Date.now(),
        entityId: selectedEntity.id,
        type: 'out',
        description: `Trf to ${recipientName}`,
        date: 'Just Now',
        amount: parseFloat(transferAmount),
        status: 'Completed'
      };
      
      // Update balance
      selectedEntity.balance -= parseFloat(transferAmount);
      setTransactions([newTx, ...transactions]);
    }, 1800);
  };

  const handleGenerateQR = (e: React.FormEvent) => {
    e.preventDefault();
    if (!qrAmount) return;
    setGeneratedQR(true);
    setQrReceived(false);

    // Simulate standard retail scanning
    setTimeout(() => {
      setQrReceived(true);
      const amount = parseFloat(qrAmount);
      const newTx = {
        id: 't-' + Date.now(),
        entityId: selectedEntity.id,
        type: 'in',
        description: 'QR Inbound Settlement',
        date: 'Just Now',
        amount: amount,
        status: 'Completed'
      };
      selectedEntity.balance += amount;
      setTransactions([newTx, ...transactions]);
    }, 4000);
  };

  return (
    <div className="w-full h-full bg-zinc-950 text-white font-sans flex flex-col relative overflow-hidden select-none">
      {/* App Header */}
      <div className="bg-zinc-900 border-b border-zinc-800 px-4 pt-3 pb-3 flex items-center justify-between z-20">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-teal-500 flex items-center justify-center font-bold text-black text-sm">
            HLB
          </div>
          <div>
            <h1 className="text-xs font-bold tracking-wider text-zinc-400">CONNECT</h1>
            <p className="text-[10px] text-teal-400 font-mono font-bold uppercase">Sole Prop Biz</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <button className="p-1 rounded-full hover:bg-zinc-800 text-zinc-400">
            <Bell size={16} />
          </button>
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" title="System Online" />
        </div>
      </div>

      {/* Entity Selector Bar */}
      <div className="bg-zinc-900 px-4 py-2 border-b border-zinc-800 flex items-center justify-between relative z-10">
        <div className="flex items-center gap-2 overflow-hidden">
          <Building2 size={14} className="text-teal-400 shrink-0" />
          <button 
            onClick={() => setShowEntityDropdown(!showEntityDropdown)}
            className="flex items-center gap-1 text-xs font-medium text-zinc-200 hover:text-white truncate"
          >
            <span className="truncate">{selectedEntity.name}</span>
            <ChevronDown size={14} className={`shrink-0 transition-transform ${showEntityDropdown ? 'rotate-180' : ''}`} />
          </button>
        </div>
        <span className="text-[10px] text-zinc-500 bg-zinc-800 px-1.5 py-0.5 rounded shrink-0 font-mono">
          Biz Portal
        </span>

        {/* Entity Selector Dropdown */}
        <AnimatePresence>
          {showEntityDropdown && (
            <>
              <div className="fixed inset-0 bg-black/40 z-30" onClick={() => setShowEntityDropdown(false)} />
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute left-2 right-2 top-11 bg-zinc-900 border border-zinc-800 rounded-lg shadow-xl p-2 z-40"
              >
                <p className="text-[10px] text-zinc-500 px-2 pb-1 font-semibold uppercase tracking-wider">Select Business Entity</p>
                {ENTITIES.map(entity => (
                  <button
                    key={entity.id}
                    onClick={() => handleSelectEntity(entity)}
                    className={`w-full text-left p-2 rounded-md flex items-center justify-between text-xs transition-colors ${selectedEntity.id === entity.id ? 'bg-zinc-800 text-teal-400 font-medium' : 'hover:bg-zinc-800/50 text-zinc-300'}`}
                  >
                    <div>
                      <div className="font-semibold">{entity.name}</div>
                      <div className="text-[10px] text-zinc-500 font-mono">Reg: {entity.regNo}</div>
                    </div>
                    <div className="text-right font-mono font-semibold">
                      RM {entity.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </div>
                  </button>
                ))}
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto px-4 py-3 pb-20 scrollbar-none">
        
        {/* DASHBOARD TAB */}
        {activeTab === 'dashboard' && (
          <div className="space-y-4">
            {/* Account Card */}
            <div className="bg-gradient-to-br from-teal-900/40 to-emerald-950/40 border border-teal-500/30 rounded-xl p-4 relative overflow-hidden shadow-lg shadow-emerald-950/20">
              <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/10 rounded-full blur-3xl -mr-10 -mt-10" />
              <div className="flex justify-between items-start mb-1">
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-zinc-400 font-semibold">Merchant Settlement Account</p>
                  <p className="text-xs text-zinc-500 font-mono mt-0.5">{selectedEntity.accountNo}</p>
                </div>
                <button 
                  onClick={() => setShowBalance(!showBalance)}
                  className="p-1 rounded hover:bg-zinc-800/50 text-zinc-400"
                >
                  {showBalance ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
              </div>

              <div className="my-2">
                <span className="text-xs text-teal-400 mr-1 font-semibold">{selectedEntity.currency}</span>
                <span className="text-2xl font-bold font-mono tracking-tight text-white">
                  {showBalance ? selectedEntity.balance.toLocaleString('en-US', { minimumFractionDigits: 2 }) : '•••••••'}
                </span>
              </div>

              <div className="flex items-center gap-2 mt-2 pt-2 border-t border-zinc-800/60 text-[10px] text-zinc-400">
                <Shield size={12} className="text-teal-400" />
                <span>Protected by HLB Bio-Secure Token</span>
              </div>
            </div>

            {/* Quick Actions Grid */}
            <div className="grid grid-cols-4 gap-2">
              <button 
                onClick={() => { setActiveTab('transfer'); setTransferSuccess(false); }}
                className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 p-2.5 rounded-lg flex flex-col items-center justify-center text-center transition-all group"
              >
                <div className="w-8 h-8 rounded-full bg-zinc-800 group-hover:bg-teal-500/20 text-teal-400 flex items-center justify-center mb-1">
                  <Send size={14} />
                </div>
                <span className="text-[10px] font-semibold text-zinc-300">Supplier Pay</span>
              </button>

              <button 
                onClick={() => { setActiveTab('qr'); setGeneratedQR(false); }}
                className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 p-2.5 rounded-lg flex flex-col items-center justify-center text-center transition-all group"
              >
                <div className="w-8 h-8 rounded-full bg-zinc-800 group-hover:bg-teal-500/20 text-teal-400 flex items-center justify-center mb-1">
                  <QrCode size={14} />
                </div>
                <span className="text-[10px] font-semibold text-zinc-300">Get Paid QR</span>
              </button>

              <button 
                onClick={() => setActiveTab('cards')}
                className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 p-2.5 rounded-lg flex flex-col items-center justify-center text-center transition-all group"
              >
                <div className="w-8 h-8 rounded-full bg-zinc-800 group-hover:bg-teal-500/20 text-teal-400 flex items-center justify-center mb-1">
                  <CreditCard size={14} />
                </div>
                <span className="text-[10px] font-semibold text-zinc-300">Biz Card</span>
              </button>

              <button 
                onClick={() => {
                  const amt = Math.floor(Math.random() * 500) + 50;
                  const mockTx = {
                    id: 't-' + Date.now(),
                    entityId: selectedEntity.id,
                    type: 'in',
                    description: 'Direct POS Terminal Pay',
                    date: 'Just Now',
                    amount: amt,
                    status: 'Completed'
                  };
                  selectedEntity.balance += amt;
                  setTransactions([mockTx, ...transactions]);
                }}
                className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 p-2.5 rounded-lg flex flex-col items-center justify-center text-center transition-all group"
              >
                <div className="w-8 h-8 rounded-full bg-zinc-800 group-hover:bg-emerald-500/20 text-emerald-400 flex items-center justify-center mb-1">
                  <PlusCircle size={14} />
                </div>
                <span className="text-[10px] font-semibold text-emerald-400">Simulate POS</span>
              </button>
            </div>

            {/* Transactions Section */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-400">Recent Transactions</h3>
                <span className="text-[10px] font-semibold text-teal-400 font-mono">{filteredTransactions.length} items</span>
              </div>

              {/* Search Bar */}
              <div className="relative">
                <Search size={12} className="absolute left-2.5 top-2 text-zinc-500" />
                <input 
                  type="text" 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search merchant description..."
                  className="w-full bg-zinc-900 border border-zinc-800 rounded-md py-1.5 pl-8 pr-3 text-[11px] placeholder-zinc-500 text-white focus:outline-none focus:border-teal-500"
                />
              </div>

              {/* Transactions List */}
              <div className="space-y-1.5 max-h-52 overflow-y-auto pr-1">
                {filteredTransactions.length === 0 ? (
                  <div className="text-center py-6 text-zinc-500 text-xs">No records matches search.</div>
                ) : (
                  filteredTransactions.map(tx => (
                    <div key={tx.id} className="bg-zinc-900/60 border border-zinc-800/80 rounded-lg p-2.5 flex items-center justify-between hover:bg-zinc-900 transition-colors">
                      <div className="flex items-center gap-2.5">
                        <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${tx.type === 'in' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'}`}>
                          {tx.type === 'in' ? <ArrowDownLeft size={14} /> : <ArrowUpRight size={14} />}
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-zinc-200 line-clamp-1">{tx.description}</p>
                          <div className="flex items-center gap-1.5 mt-0.5">
                            <span className="text-[9px] text-zinc-500">{tx.date}</span>
                            <span className={`text-[8px] font-semibold px-1 rounded ${tx.status === 'Completed' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'}`}>
                              {tx.status}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`text-xs font-bold font-mono ${tx.type === 'in' ? 'text-emerald-400' : 'text-zinc-300'}`}>
                          {tx.type === 'in' ? '+' : '-'} RM {tx.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                        </p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {/* TRANSFER TO SUPPLIER TAB */}
        {activeTab === 'transfer' && (
          <div className="space-y-3">
            <div className="flex items-center gap-2 mb-1">
              <button onClick={() => setActiveTab('dashboard')} className="text-xs text-teal-400 font-semibold hover:underline">← Back</button>
              <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400">Supplier Payment</h3>
            </div>

            <AnimatePresence mode="wait">
              {!transferSuccess ? (
                <motion.form 
                  key="transfer-form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleTransferSubmit} 
                  className="space-y-3 bg-zinc-900 border border-zinc-800 rounded-xl p-4"
                >
                  <div>
                    <label className="text-[10px] text-zinc-400 block mb-1 uppercase font-semibold">Select Recipient Bank</label>
                    <select 
                      value={recipientBank}
                      onChange={(e) => setRecipientBank(e.target.value)}
                      required
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-md p-2 text-xs text-white focus:outline-none focus:border-teal-500"
                    >
                      <option value="">Select a Bank...</option>
                      <option value="Maybank">Maybank (Malayan Banking Berhad)</option>
                      <option value="CIMB">CIMB Bank</option>
                      <option value="Public Bank">Public Bank Berhad</option>
                      <option value="RHB">RHB Bank</option>
                      <option value="AmBank">AmBank Group</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-[10px] text-zinc-400 block mb-1 uppercase font-semibold">Recipient Account Number</label>
                    <input 
                      type="text" 
                      placeholder="e.g. 1561 2938 1204"
                      value={recipientAcc}
                      onChange={(e) => setRecipientAcc(e.target.value.replace(/\D/g, ''))}
                      required
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-md p-2 text-xs text-white font-mono focus:outline-none focus:border-teal-500"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] text-zinc-400 block mb-1 uppercase font-semibold">Recipient Name</label>
                    <input 
                      type="text" 
                      placeholder="e.g. KL Wholesalers Sdn Bhd"
                      value={recipientName}
                      onChange={(e) => setRecipientName(e.target.value)}
                      required
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-md p-2 text-xs text-white focus:outline-none focus:border-teal-500"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-[10px] text-zinc-400 block mb-1 uppercase font-semibold">Amount (RM)</label>
                      <input 
                        type="number" 
                        placeholder="0.00"
                        min="1"
                        max={selectedEntity.balance}
                        value={transferAmount}
                        onChange={(e) => setTransferAmount(e.target.value)}
                        required
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-md p-2 text-xs text-white font-mono focus:outline-none focus:border-teal-500"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] text-zinc-400 block mb-1 uppercase font-semibold">Purpose of Payment</label>
                      <select 
                        value={transferPurpose}
                        onChange={(e) => setTransferPurpose(e.target.value)}
                        className="w-full bg-zinc-950 border border-zinc-800 rounded-md p-2 text-xs text-white focus:outline-none focus:border-teal-500"
                      >
                        <option value="Invoice Payment">Invoice Payment</option>
                        <option value="Raw Materials">Raw Materials</option>
                        <option value="Rental Fee">Rental Fee</option>
                        <option value="Staff Salaries">Staff Salaries</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>

                  <button 
                    type="submit" 
                    disabled={isTransferring}
                    className="w-full bg-teal-500 hover:bg-teal-400 disabled:bg-zinc-800 text-black font-semibold text-xs py-2.5 rounded-md mt-2 flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    {isTransferring ? (
                      <>
                        <div className="w-3.5 h-3.5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                        <span>Verifying Secure Token...</span>
                      </>
                    ) : (
                      <>
                        <Shield size={14} />
                        <span>Authorize Payment of RM {parseFloat(transferAmount || '0').toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
                      </>
                    )}
                  </button>
                </motion.form>
              ) : (
                <motion.div 
                  key="transfer-success"
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="bg-zinc-900 border border-emerald-500/30 rounded-xl p-5 text-center space-y-4"
                >
                  <div className="w-12 h-12 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-1">
                    <CheckCircle2 size={30} />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-emerald-400">Transfer Successful</h4>
                    <p className="text-[10px] text-zinc-500 mt-0.5">Authorization Code: HLB-SEC-{Math.floor(Math.random() * 900000) + 100000}</p>
                  </div>

                  <div className="bg-zinc-950 border border-zinc-800/80 rounded-lg p-3 text-left space-y-1.5 font-mono text-[10px]">
                    <div className="flex justify-between"><span className="text-zinc-500">FROM:</span><span className="text-zinc-300 font-semibold">{selectedEntity.name}</span></div>
                    <div className="flex justify-between"><span className="text-zinc-500">TO:</span><span className="text-zinc-300 font-semibold">{recipientName}</span></div>
                    <div className="flex justify-between"><span className="text-zinc-500">BANK:</span><span className="text-zinc-300 font-semibold">{recipientBank}</span></div>
                    <div className="flex justify-between"><span className="text-zinc-500">ACCOUNT:</span><span className="text-zinc-300 font-semibold">•••• {recipientAcc.slice(-4)}</span></div>
                    <div className="flex justify-between pt-1 border-t border-zinc-800/60 font-bold"><span className="text-teal-400">AMOUNT:</span><span className="text-teal-400">RM {parseFloat(transferAmount).toFixed(2)}</span></div>
                  </div>

                  <button 
                    onClick={() => {
                      setTransferSuccess(false);
                      setRecipientName('');
                      setRecipientAcc('');
                      setTransferAmount('');
                      setActiveTab('dashboard');
                    }}
                    className="w-full bg-zinc-800 hover:bg-zinc-700 text-zinc-300 font-medium text-xs py-2 rounded-md transition-colors cursor-pointer"
                  >
                    Return to Dashboard
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

        {/* GET PAID QR CODE GENERATOR */}
        {activeTab === 'qr' && (
          <div className="space-y-3">
            <div className="flex items-center gap-2 mb-1">
              <button onClick={() => setActiveTab('dashboard')} className="text-xs text-teal-400 font-semibold hover:underline">← Back</button>
              <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400">Instant DuitNow QR</h3>
            </div>

            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
              {!generatedQR ? (
                <form onSubmit={handleGenerateQR} className="space-y-3 text-center">
                  <p className="text-[10px] text-zinc-400 text-left uppercase font-semibold">Generate Dynamic Payment Request</p>
                  <div className="relative">
                    <span className="absolute left-3 top-2.5 text-xs font-bold text-zinc-500">RM</span>
                    <input 
                      type="number" 
                      placeholder="0.00"
                      min="1"
                      value={qrAmount}
                      onChange={(e) => setQrAmount(e.target.value)}
                      required
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-md py-2.5 pl-9 pr-4 text-sm text-white font-mono focus:outline-none focus:border-teal-500"
                    />
                  </div>
                  <button 
                    type="submit"
                    className="w-full bg-teal-500 hover:bg-teal-400 text-black font-semibold text-xs py-2.5 rounded-md transition-colors cursor-pointer"
                  >
                    Generate Dynamic QR
                  </button>
                </form>
              ) : (
                <div className="text-center space-y-4 py-2">
                  <div className="bg-white p-3 rounded-lg w-40 h-40 mx-auto flex items-center justify-center relative border-4 border-teal-500">
                    {/* Visual QR Code in vector layout */}
                    <svg className="w-full h-full text-black" viewBox="0 0 100 100" fill="currentColor">
                      <rect width="25" height="25" x="0" y="0" />
                      <rect width="13" height="13" x="6" y="6" fill="white" />
                      <rect width="25" height="25" x="75" y="0" />
                      <rect width="13" height="13" x="81" y="6" fill="white" />
                      <rect width="25" height="25" x="0" y="75" />
                      <rect width="13" height="13" x="6" y="81" fill="white" />
                      {/* Random stylized QR dots */}
                      <rect width="5" height="5" x="35" y="10" />
                      <rect width="10" height="5" x="45" y="20" />
                      <rect width="5" height="10" x="60" y="15" />
                      <rect width="10" height="10" x="35" y="35" />
                      <rect width="5" height="5" x="55" y="45" />
                      <rect width="10" height="5" x="15" y="45" />
                      <rect width="5" height="15" x="70" y="55" />
                      <rect width="15" height="5" x="45" y="75" />
                      <rect width="5" height="5" x="35" y="85" />
                      <rect width="10" height="10" x="55" y="85" />
                      {/* DuitNow Pink center logo placeholder */}
                      <rect width="16" height="16" x="42" y="42" fill="#E21D82" rx="2" />
                      <circle cx="50" cy="50" r="4" fill="white" />
                    </svg>

                    {qrReceived && (
                      <motion.div 
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="absolute inset-0 bg-zinc-950/90 rounded-lg flex flex-col items-center justify-center p-2 text-white"
                      >
                        <CheckCircle2 size={32} className="text-emerald-400 mb-1" />
                        <span className="text-[11px] font-bold text-emerald-400">Payment Settled</span>
                        <span className="text-[9px] text-zinc-400 mt-0.5">RM {parseFloat(qrAmount).toFixed(2)}</span>
                      </motion.div>
                    )}
                  </div>

                  <div>
                    <h4 className="text-xs font-bold">DuitNow Merchant Request</h4>
                    <p className="text-[10px] text-zinc-400 font-mono mt-0.5">Requesting: RM {parseFloat(qrAmount).toFixed(2)}</p>
                    {!qrReceived ? (
                      <div className="flex items-center justify-center gap-1.5 text-[9px] text-zinc-500 mt-2">
                        <div className="w-2 h-2 border-2 border-zinc-500 border-t-transparent rounded-full animate-spin" />
                        <span>Awaiting scan from customer app...</span>
                      </div>
                    ) : (
                      <span className="text-[9px] text-emerald-500 bg-emerald-500/10 px-1.5 py-0.5 rounded-full inline-block mt-2">
                        Settled to {selectedEntity.name}
                      </span>
                    )}
                  </div>

                  <div className="flex gap-2">
                    <button 
                      onClick={() => { setGeneratedQR(false); setQrAmount(''); }}
                      className="flex-1 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 font-semibold text-[10px] py-1.5 rounded-md transition-colors cursor-pointer"
                    >
                      New Request
                    </button>
                    <button 
                      onClick={() => { setGeneratedQR(false); setActiveTab('dashboard'); }}
                      className="flex-1 bg-teal-500 hover:bg-teal-400 text-black font-semibold text-[10px] py-1.5 rounded-md transition-colors cursor-pointer"
                    >
                      Dashboard
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* BUSINESS CREDIT CARDS TAB */}
        {activeTab === 'cards' && (
          <div className="space-y-3">
            <div className="flex items-center gap-2 mb-1">
              <button onClick={() => setActiveTab('dashboard')} className="text-xs text-teal-400 font-semibold hover:underline">← Back</button>
              <h3 className="text-xs font-bold uppercase tracking-widest text-zinc-400">Corporate Credit Cards</h3>
            </div>

            {/* Simulated credit card */}
            <motion.div 
              animate={{ rotateY: cardLocked ? 3 : 0 }}
              className={`bg-gradient-to-tr ${cardLocked ? 'from-zinc-800 to-zinc-900 border-zinc-700' : 'from-zinc-900 via-teal-950 to-zinc-900 border-teal-500/30'} border rounded-xl p-4 relative overflow-hidden shadow-xl aspect-[1.58/1] flex flex-col justify-between`}
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-teal-400/5 rounded-full blur-2xl" />
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-[8px] tracking-widest text-zinc-400 font-semibold uppercase">HLB Merchant Premium</p>
                  <p className="text-[9px] font-medium text-teal-400 mt-0.5">{selectedEntity.name}</p>
                </div>
                <div className="text-xs font-bold font-mono text-zinc-400">VISA</div>
              </div>

              <div className="space-y-1">
                <p className="text-xs tracking-widest font-mono text-zinc-100">
                  {cardLocked ? '•••• •••• •••• ••••' : '4532 9981 0244 5112'}
                </p>
                <div className="flex gap-4 text-[8px] font-mono text-zinc-400">
                  <div><span>EXP:</span> <span className="text-zinc-200">08/30</span></div>
                  <div><span>CVV:</span> <span className="text-zinc-200">{cardLocked ? '•••' : '182'}</span></div>
                </div>
              </div>

              <div className="flex justify-between items-end border-t border-zinc-800/60 pt-2 text-[8px]">
                <div>
                  <span className="text-zinc-500 uppercase">Limit Remaining:</span>
                  <p className="text-zinc-200 font-semibold font-mono text-[9px]">RM {cardLocked ? '0.00' : cardLimit.toLocaleString()}</p>
                </div>
                {cardLocked ? (
                  <span className="text-red-400 font-semibold uppercase px-1 rounded bg-red-500/10">Card Frozen</span>
                ) : (
                  <span className="text-emerald-400 font-semibold uppercase px-1 rounded bg-emerald-500/10">Active Card</span>
                )}
              </div>
            </motion.div>

            {/* Card Controls */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 space-y-3">
              <h4 className="text-[10px] uppercase font-bold tracking-wider text-zinc-500">Security Settings</h4>
              
              <div className="flex items-center justify-between py-1 border-b border-zinc-800/60">
                <div>
                  <p className="text-xs font-semibold text-zinc-200">Freeze Card</p>
                  <p className="text-[9px] text-zinc-500">Temporarily lock card transactions</p>
                </div>
                <button 
                  onClick={() => setCardLocked(!cardLocked)}
                  className={`w-10 h-5.5 rounded-full p-0.5 transition-colors cursor-pointer ${cardLocked ? 'bg-red-500' : 'bg-zinc-700'}`}
                >
                  <div className={`w-4.5 h-4.5 rounded-full bg-white transition-transform ${cardLocked ? 'translate-x-4.5' : 'translate-x-0'}`} />
                </button>
              </div>

              <div className="space-y-1.5 pt-1">
                <div className="flex justify-between text-xs font-semibold text-zinc-200">
                  <span>Monthly Spending Limit</span>
                  <span className="text-teal-400 font-mono">RM {cardLimit.toLocaleString()}</span>
                </div>
                <input 
                  type="range" 
                  min="1000" 
                  max="50000" 
                  step="1000"
                  value={cardLimit}
                  disabled={cardLocked}
                  onChange={(e) => setCardLimit(parseInt(e.target.value))}
                  className="w-full accent-teal-500 cursor-pointer disabled:opacity-40"
                />
                <p className="text-[9px] text-zinc-500">Adjust credit ceiling in real-time</p>
              </div>
            </div>
          </div>
        )}

      </div>

      {/* Tab Navigation Footer Bar */}
      <div className="absolute bottom-0 left-0 right-0 bg-zinc-900 border-t border-zinc-800 px-3 py-1.5 flex justify-around items-center z-20">
        <button 
          onClick={() => setActiveTab('dashboard')}
          className={`flex flex-col items-center justify-center p-1 transition-colors ${activeTab === 'dashboard' ? 'text-teal-400' : 'text-zinc-500 hover:text-zinc-300'}`}
        >
          <Building2 size={16} />
          <span className="text-[8px] font-semibold mt-0.5">Overview</span>
        </button>

        <button 
          onClick={() => { setActiveTab('transfer'); setTransferSuccess(false); }}
          className={`flex flex-col items-center justify-center p-1 transition-colors ${activeTab === 'transfer' ? 'text-teal-400' : 'text-zinc-500 hover:text-zinc-300'}`}
        >
          <Send size={16} />
          <span className="text-[8px] font-semibold mt-0.5">Pay Supplier</span>
        </button>

        <button 
          onClick={() => { setActiveTab('qr'); setGeneratedQR(false); }}
          className={`flex flex-col items-center justify-center p-1 transition-colors ${activeTab === 'qr' ? 'text-teal-400' : 'text-zinc-500 hover:text-zinc-300'}`}
        >
          <QrCode size={16} />
          <span className="text-[8px] font-semibold mt-0.5">DuitNow QR</span>
        </button>

        <button 
          onClick={() => setActiveTab('cards')}
          className={`flex flex-col items-center justify-center p-1 transition-colors ${activeTab === 'cards' ? 'text-teal-400' : 'text-zinc-500 hover:text-zinc-300'}`}
        >
          <CreditCard size={16} />
          <span className="text-[8px] font-semibold mt-0.5">Biz Cards</span>
        </button>
      </div>
    </div>
  );
}
