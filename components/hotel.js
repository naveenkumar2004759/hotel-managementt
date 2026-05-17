const rooms=[
  {id:'101',floor:1,type:'Standard',price:2500,status:'av',guest:null},
  {id:'102',floor:1,type:'Standard',price:2500,status:'av',guest:null},
  {id:'103',floor:1,type:'Deluxe',price:4000,status:'av',guest:null},
  {id:'104',floor:1,type:'Deluxe',price:4000,status:'mt',guest:null},
  {id:'105',floor:1,type:'Deluxe',price:4000,status:'av',guest:null},
  {id:'201',floor:2,type:'Standard',price:2500,status:'av',guest:null},
  {id:'202',floor:2,type:'Deluxe',price:4000,status:'av',guest:null},
  {id:'203',floor:2,type:'Suite',price:8000,status:'av',guest:null},
  {id:'204',floor:2,type:'Suite',price:8000,status:'av',guest:null},
  {id:'205',floor:2,type:'Standard',price:2500,status:'av',guest:null},
  {id:'301',floor:3,type:'Deluxe',price:4000,status:'av',guest:null},
  {id:'302',floor:3,type:'Deluxe',price:4000,status:'av',guest:null},
  {id:'303',floor:3,type:'Suite',price:8000,status:'av',guest:null},
  {id:'304',floor:3,type:'Suite',price:8000,status:'av',guest:null},
  {id:'305',floor:3,type:'Deluxe',price:4000,status:'av',guest:null},
  {id:'401',floor:4,type:'Premium Suite',price:15000,status:'av',guest:null},
  {id:'402',floor:4,type:'Premium Suite',price:15000,status:'av',guest:null},
  {id:'403',floor:4,type:'Presidential',price:25000,status:'av',guest:null},
  {id:'404',floor:4,type:'Premium Suite',price:15000,status:'av',guest:null},
  {id:'405',floor:4,type:'Presidential',price:25000,status:'av',guest:null},
];
let guests=[],bookings=[],invoices=[],bkCtr=1001,invCtr=5001;
const smap={'av':'Available','oc':'Occupied','rs':'Reserved','mt':'Maintenance'};
const bcls={'av':'bg','oc':'br','rs':'ba','mt':'bgy'};

function tick(){
  const n=new Date();
  const el=document.getElementById('live-time');
  if(el) el.textContent=n.toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit',second:'2-digit'});
  setTimeout(tick,1000);
}
tick();
document.getElementById('today-date').textContent=new Date().toLocaleDateString('en-IN',{weekday:'long',year:'numeric',month:'long',day:'numeric'});

function initDates(){
  const t=new Date(),t2=new Date();t2.setDate(t.getDate()+1);
  const f=d=>d.toISOString().split('T')[0];
  document.getElementById('bci').value=f(t);
  document.getElementById('bco').value=f(t2);
}initDates();

function updateAll(){
  const av=rooms.filter(r=>r.status==='av').length;
  const oc=rooms.filter(r=>r.status==='oc').length;
  const rs=rooms.filter(r=>r.status==='rs').length;
  const tot=rooms.length;
  document.getElementById('k-occ').textContent=oc;
  document.getElementById('k-av').textContent=av;
  document.getElementById('k-occ-bar').style.width=Math.round(oc/tot*100)+'%';
  document.getElementById('k-av-bar').style.width=Math.round(av/tot*100)+'%';
  const rev=invoices.reduce((s,i)=>s+i.total,0);
  document.getElementById('k-rev').textContent='₹'+rev.toLocaleString('en-IN');
  document.getElementById('k-rev-sub').textContent=invoices.length+' invoice'+(invoices.length!==1?'s':'');
  document.getElementById('sb-av').textContent=av;
  document.getElementById('sb-oc').textContent=oc;
  document.getElementById('sb-rs').textContent=rs;
  renderRoomMap('snap-rooms',rooms.slice(0,15));
  renderRoomMap('full-floor-map',rooms,true);
  renderRoomTable();
}

function renderRoomMap(id,list,floors){
  const el=document.getElementById(id);if(!el)return;
  let html='';
  if(floors){
    [1,2,3,4].forEach(f=>{
      html+=`<div class="floor-label">Floor ${f}</div>`;
      rooms.filter(r=>r.floor===f).forEach(r=>{html+=roomBox(r);});
    });
  } else { list.forEach(r=>{html+=roomBox(r);}); }
  el.innerHTML=html;
}

function roomBox(r){
  return `<div class="rbox ${r.status}" title="${r.type} — ₹${r.price.toLocaleString('en-IN')}/night${r.guest?'\nGuest: '+r.guest:''}"><div class="rbox-num">${r.id}</div><div class="rbox-type">${r.type.split(' ')[0]}</div></div>`;
}

function renderRoomTable(){
  const tb=document.getElementById('room-tbl-body');if(!tb)return;
  tb.innerHTML=rooms.map(r=>`<tr><td style="font-weight:500">${r.id}</td><td>${r.type}</td><td>${r.floor}</td><td>₹${r.price.toLocaleString('en-IN')}</td><td><span class="badge ${bcls[r.status]}">${smap[r.status]}</span></td><td>${r.guest?`<div style="display:flex;align-items:center;gap:6px"><div class="avatar">${r.guest.split(' ').map(n=>n[0]).join('').slice(0,2)}</div>${r.guest}</div>`:'<span style="color:var(--color-text-tertiary)">—</span>'}</td></tr>`).join('');
}

function renderGuestTable(){
  const tb=document.getElementById('guest-tbl-body');if(!tb)return;
  if(!guests.length){tb.innerHTML='<tr><td colspan="5" style="text-align:center;padding:1.5rem;color:var(--color-text-tertiary)">No guests yet — register above</td></tr>';return;}
  tb.innerHTML=guests.map(g=>{
    const active=bookings.find(b=>b.guestId===g.id&&b.status==='checked-in');
    return `<tr><td><div style="display:flex;align-items:center;gap:8px"><div class="avatar">${g.name.split(' ').map(n=>n[0]).join('').slice(0,2).toUpperCase()}</div><div><div style="font-weight:500;font-size:13px">${g.name}</div><div style="font-size:11px;color:var(--color-text-tertiary)">${g.nat}</div></div></div></td><td>${g.phone}</td><td style="font-size:12px">${g.email}</td><td style="font-size:12px">${g.idType}: ${g.idNum}</td><td><span class="badge ${active?'bg':'bgy'}">${active?'In hotel':'Not staying'}</span></td></tr>`;
  }).join('');
}

function refreshBookDropdowns(){
  const gs=document.getElementById('bg');
  gs.innerHTML='<option value="">Select guest...</option>'+guests.map(g=>`<option value="${g.id}">${g.name}</option>`).join('');
  const rs=document.getElementById('br');
  rs.innerHTML='<option value="">Select available room...</option>'+rooms.filter(r=>r.status==='av').map(r=>`<option value="${r.id}">Room ${r.id} — ${r.type} (₹${r.price.toLocaleString('en-IN')}/night)</option>`).join('');
}

function refreshBillDropdown(){
  const bs=document.getElementById('bill-sel');
  const active=bookings.filter(b=>b.status==='confirmed'||b.status==='checked-in');
  bs.innerHTML='<option value="">Select booking...</option>'+active.map(b=>`<option value="${b.id}">BK${b.id} — ${b.gName} — Room ${b.rId}</option>`).join('');
}

function calcAmt(){
  const r=rooms.find(r=>r.id===document.getElementById('br').value);
  const ci=new Date(document.getElementById('bci').value);
  const co=new Date(document.getElementById('bco').value);
  const hint=document.getElementById('amt-hint');
  if(r&&ci&&co&&co>ci){
    const n=Math.round((co-ci)/86400000);
    hint.textContent=`${n} night${n>1?'s':''} × ₹${r.price.toLocaleString('en-IN')} = ₹${(n*r.price).toLocaleString('en-IN')}`;
  } else hint.textContent='';
}

function addGuest(){
  const name=document.getElementById('gn').value.trim();
  const phone=document.getElementById('gp').value.trim();
  const email=document.getElementById('ge').value.trim();
  const nat=document.getElementById('gnat').value.trim()||'Indian';
  const idType=document.getElementById('git').value;
  const idNum=document.getElementById('gid').value.trim();
  if(!name||!phone||!idNum){showN('g-notif','Please fill name, phone, and ID number','err');return;}
  const g={id:Date.now(),name,phone,email,nat,idType,idNum};
  guests.push(g);
  renderGuestTable();refreshBookDropdowns();
  showN('g-notif',`Guest "${name}" registered successfully`,'ok');
  addFeed(`Guest registered: ${name}`,'#639922');
  ['gn','gp','ge','gid'].forEach(id=>document.getElementById(id).value='');
}

function doBook(status){
  const gId=document.getElementById('bg').value;
  const rId=document.getElementById('br').value;
  const ci=document.getElementById('bci').value;
  const co=document.getElementById('bco').value;
  if(!gId||!rId||!ci||!co){showN('b-notif','Please fill all fields','err');return;}
  if(new Date(co)<=new Date(ci)){showN('b-notif','Check-out must be after check-in','err');return;}
  const g=guests.find(x=>x.id==gId),r=rooms.find(x=>x.id===rId);
  const nights=Math.round((new Date(co)-new Date(ci))/86400000);
  const amount=nights*r.price;
  const b={id:bkCtr++,guestId:g.id,gName:g.name,rId:r.id,ci,co,nights,amount,status};
  bookings.push(b);
  r.status=status==='checked-in'?'oc':'rs';r.guest=g.name;
  renderBookTable();refreshBillDropdown();updateAll();renderGuestTable();
  showN('b-notif',`BK${b.id} ${status==='checked-in'?'checked in':'confirmed'} — ${g.name} → Room ${r.id} — ₹${amount.toLocaleString('en-IN')}`,'ok');
  addFeed(`${status==='checked-in'?'Check-in':'Booking'}: ${g.name} → Room ${r.id}`,'#185FA5');
}

function renderBookTable(){
  const tb=document.getElementById('book-tbl-body');if(!tb)return;
  const active=bookings.filter(b=>b.status!=='checked-out');
  if(!active.length){tb.innerHTML='<tr><td colspan="8" style="text-align:center;padding:1.5rem;color:var(--color-text-tertiary)">No active bookings</td></tr>';return;}
  tb.innerHTML=active.map(b=>`<tr><td style="font-weight:500;font-size:12px;font-family:monospace">BK${b.id}</td><td><div style="display:flex;align-items:center;gap:6px"><div class="avatar">${b.gName.split(' ').map(n=>n[0]).join('').slice(0,2)}</div>${b.gName}</div></td><td>${b.rId}</td><td style="font-size:12px">${b.ci}</td><td style="font-size:12px">${b.co}</td><td>₹${b.amount.toLocaleString('en-IN')}</td><td><span class="badge ${b.status==='checked-in'?'bg':'ba'}">${b.status}</span></td><td><button class="btn btn-sm btn-ghost" onclick="quickOut(${b.id})">Check out</button></td></tr>`).join('');
}

function quickOut(bid){
  const b=bookings.find(x=>x.id===bid);if(!b)return;
  const inv={id:invCtr++,bId:b.id,gName:b.gName,rId:b.rId,nights:b.nights,rc:b.amount,extra:0,total:b.amount,date:new Date().toLocaleDateString('en-IN')};
  invoices.push(inv);b.status='checked-out';
  const r=rooms.find(x=>x.id===b.rId);if(r){r.status='av';r.guest=null;}
  renderBookTable();refreshBillDropdown();updateAll();renderGuestTable();renderInvTable();
  addFeed(`Check-out: ${b.gName} — Room ${b.rId}`,'#D85A30');
}

function doCheckout(){
  const bid=parseInt(document.getElementById('bill-sel').value);
  if(!bid){showN('bill-notif','Please select a booking','err');return;}
  const b=bookings.find(x=>x.id===bid);if(!b){showN('bill-notif','Not found','err');return;}
  const extra=parseFloat(document.getElementById('bill-extra').value)||0;
  const total=b.amount+extra;
  const inv={id:invCtr++,bId:b.id,gName:b.gName,rId:b.rId,nights:b.nights,rc:b.amount,extra,total,date:new Date().toLocaleDateString('en-IN')};
  invoices.push(inv);b.status='checked-out';
  const r=rooms.find(x=>x.id===b.rId);if(r){r.status='av';r.guest=null;}
  renderBookTable();renderInvTable();refreshBillDropdown();updateAll();renderGuestTable();
  showN('bill-notif',`Invoice INV${inv.id} issued — ${b.gName} — ₹${total.toLocaleString('en-IN')}`,'ok');
  addFeed(`Invoice INV${inv.id}: ${b.gName} checked out`,'#185FA5');
  document.getElementById('bill-extra').value=0;
  document.getElementById('bill-desc').value='';
}

function renderInvTable(){
  const tb=document.getElementById('inv-tbl-body');if(!tb)return;
  if(!invoices.length){tb.innerHTML='<tr><td colspan="8" style="text-align:center;padding:1.5rem;color:var(--color-text-tertiary)">No invoices yet</td></tr>';return;}
  tb.innerHTML=[...invoices].reverse().map(i=>`<tr><td style="font-family:monospace;font-size:12px;font-weight:500">INV${i.id}</td><td>${i.gName}</td><td>${i.rId}</td><td>${i.nights}</td><td>₹${i.rc.toLocaleString('en-IN')}</td><td>${i.extra?'₹'+i.extra.toLocaleString('en-IN'):'—'}</td><td style="font-weight:500">₹${i.total.toLocaleString('en-IN')}</td><td style="font-size:12px">${i.date}</td></tr>`).join('');
}

function showN(id,msg,type){
  const el=document.getElementById(id);
  el.textContent=msg;el.className=`notif notif-${type} show`;
  setTimeout(()=>el.classList.remove('show'),4500);
}

function addFeed(msg,color){
  const fd=document.getElementById('feed');
  const t=new Date().toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'});
  const item=document.createElement('div');item.className='activity-item';
  item.innerHTML=`<div class="activity-dot" style="background:${color}"></div><div><div class="activity-text">${msg}</div><div class="activity-time">${t}</div></div>`;
  fd.insertBefore(item,fd.firstChild);
  while(fd.children.length>8)fd.removeChild(fd.lastChild);
}

function gotoPage(name,el){
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n=>n.classList.remove('active'));
  document.getElementById('page-'+name).classList.add('active');
  el.classList.add('active');
  if(name==='rooms'){renderRoomMap('full-floor-map',rooms,true);renderRoomTable();}
  if(name==='bookings'){refreshBookDropdowns();}
  if(name==='billing'){refreshBillDropdown();}
  if(name==='code'){showCode('room',document.querySelector('.code-tab'));}
}

const codes={
room:`package hotel.model;

public class Room {
    public enum Type   { STANDARD, DELUXE, SUITE, PREMIUM_SUITE, PRESIDENTIAL }
    public enum Status { AVAILABLE, OCCUPIED, RESERVED, MAINTENANCE }

    private final String roomId;
    private final Type   type;
    private final int    floor;
    private final double pricePerNight;
    private       Status status = Status.AVAILABLE;
    private       Guest  currentGuest;

    public Room(String id, Type type, int floor, double price) {
        this.roomId = id; this.type = type;
        this.floor  = floor; this.pricePerNight = price;
    }

    public boolean isAvailable() { return status == Status.AVAILABLE; }

    public void checkIn(Guest g) {
        if (!isAvailable()) throw new IllegalStateException("Room unavailable");
        currentGuest = g; status = Status.OCCUPIED;
    }

    public void checkOut() { currentGuest = null; status = Status.AVAILABLE; }

    public String  getRoomId()      { return roomId; }
    public double  getPrice()        { return pricePerNight; }
    public Status  getStatus()       { return status; }
    public Guest   getCurrentGuest() { return currentGuest; }
}`,
guest:`package hotel.model;

import java.time.LocalDateTime;

public class Guest {
    private final String        guestId;
    private       String        name, phone, email;
    private final String        idType, idNumber, nationality;
    private final LocalDateTime registeredAt;

    public Guest(String name, String phone, String email,
                 String idType, String idNum, String nationality) {
        if (name == null || name.isBlank())
            throw new IllegalArgumentException("Name required");
        this.guestId      = "G" + System.currentTimeMillis();
        this.name         = name.trim();
        this.phone        = phone;
        this.email        = email;
        this.idType       = idType;
        this.idNumber     = idNum;
        this.nationality  = nationality;
        this.registeredAt = LocalDateTime.now();
    }

    public String getGuestId() { return guestId; }
    public String getName()    { return name; }

    @Override public String toString() {
        return String.format("Guest{%s, %s, %s}", guestId, name, phone);
    }
}`,
booking:`package hotel.model;

import java.time.*;
import java.time.temporal.ChronoUnit;

public class Booking {
    public enum Status { CONFIRMED, CHECKED_IN, CHECKED_OUT, CANCELLED }

    private final String    bookingId;
    private final Guest     guest;
    private final Room      room;
    private final LocalDate checkIn, checkOut;
    private       Status    status = Status.CONFIRMED;

    public Booking(Guest g, Room r, LocalDate in, LocalDate out) {
        if (!out.isAfter(in))
            throw new IllegalArgumentException("Check-out must be after check-in");
        bookingId = "BK" + System.currentTimeMillis();
        guest = g; room = r; checkIn = in; checkOut = out;
    }

    public long   getNights()      { return ChronoUnit.DAYS.between(checkIn, checkOut); }
    public double getTotalAmount() { return getNights() * room.getPrice(); }

    public void checkIn()  { room.checkIn(guest); status = Status.CHECKED_IN; }
    public void checkOut() { room.checkOut();      status = Status.CHECKED_OUT; }

    public Guest  getGuest()  { return guest; }
    public Room   getRoom()   { return room; }
    public Status getStatus() { return status; }
}`,
hotel:`package hotel.service;

import java.util.*;
import java.util.stream.Collectors;

public class Hotel {
    private final String name;
    private final Map<String, Room>    rooms    = new LinkedHashMap<>();
    private final Map<String, Guest>   guests   = new HashMap<>();
    private final List<Booking>        bookings = new ArrayList<>();

    public Hotel(String name) { this.name = name; }

    public void addRoom(Room r) { rooms.put(r.getRoomId(), r); }

    public Guest registerGuest(String name, String phone,
                                String email, String idType,
                                String idNum, String nat) {
        Guest g = new Guest(name, phone, email, idType, idNum, nat);
        guests.put(g.getGuestId(), g);
        return g;
    }

    public Booking createBooking(String gId, String rId,
                                  LocalDate in, LocalDate out) {
        Guest g = guests.get(gId);
        Room  r = rooms.get(rId);
        Objects.requireNonNull(g, "Guest not found");
        if (!r.isAvailable()) throw new IllegalStateException("Room unavailable");
        Booking b = new Booking(g, r, in, out);
        bookings.add(b); return b;
    }

    public List<Room> availableRooms() {
        return rooms.values().stream()
            .filter(Room::isAvailable).collect(Collectors.toList());
    }
}`,
billing:`package hotel.service;

import java.util.*;

public class BillingService {
    private static final double GST = 0.18;
    private final List<Invoice> invoices = new ArrayList<>();

    public Invoice generateInvoice(Booking b, double extras) {
        double room  = b.getTotalAmount();
        double tax   = (room + extras) * GST;
        double total = room + extras + tax;

        Invoice inv = Invoice.builder()
            .invoiceId("INV" + System.currentTimeMillis())
            .booking(b).roomCharges(room)
            .extraCharges(extras).tax(tax).total(total)
            .generatedDate(LocalDate.now()).build();

        invoices.add(inv);
        b.checkOut();
        return inv;
    }

    public double totalRevenue() {
        return invoices.stream().mapToDouble(Invoice::getTotal).sum();
    }
}`,
main:`package hotel;

import java.time.LocalDate;

public class Main {
    public static void main(String[] args) {

        Hotel hotel = new Hotel("Grand Java Hotel");

        hotel.addRoom(new Room("101", Type.STANDARD,    1,  2500));
        hotel.addRoom(new Room("203", Type.SUITE,       2,  8000));
        hotel.addRoom(new Room("403", Type.PRESIDENTIAL, 4, 25000));

        Guest arjun = hotel.registerGuest(
            "Arjun Kumar", "+91 98765 43210",
            "arjun@email.com", "Aadhaar",
            "1234-5678-9012", "Indian");

        LocalDate today    = LocalDate.now();
        LocalDate checkout = today.plusDays(3);

        Booking b = hotel.createBooking(
            arjun.getGuestId(), "203", today, checkout);

        b.checkIn();
        System.out.println("Checked in: " + arjun.getName()
            + " -> Room 203 (Suite, Rs.8000/night)");

        BillingService billing = new BillingService();
        Invoice inv = billing.generateInvoice(b, 850);

        System.out.printf("Invoice total: Rs.%.2f%n", inv.getTotal());
        // 3 nights Rs.8000 + Rs.850 extras + 18% GST = Rs.32,886
    }
}`
};

function showCode(key,el){
  document.querySelectorAll('.code-tab').forEach(t=>t.classList.remove('active'));
  if(el)el.classList.add('active');
  document.getElementById('code-out').textContent=codes[key]||'';
}

function logout() {
  localStorage.removeItem('loggedIn');
  window.location.href = 'login.html';
}

addFeed('System initialized — Grand Java Hotel','#185FA5');
updateAll();
showCode('room',null);
if(document.querySelector('.code-tab')) document.querySelector('.code-tab').classList.add('active');