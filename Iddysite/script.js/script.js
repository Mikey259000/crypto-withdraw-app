// Mock data load/save
function loadWithdrawal() {
    let data = JSON.parse(localStorage.getItem('withdrawal')) || {btc: 0.005, usd: 150};
    document.getElementById('btc-amount').innerText = data.btc.toFixed(8);
    document.getElementById('usd-amount').innerText = data.usd.toFixed(2);
}

function nextStep() {
    window.location.href = 'payment.html';
}

function loadPayment() {
    let data = JSON.parse(localStorage.getItem('withdrawal')) || {address: 'bc1qexampleaddress1234567890', image: ''};
    document.getElementById('payment-btc').innerText = data.address;
    if(data.image) document.getElementById('payment-image').src = data.image;
}

function startCountdown(seconds) {
    let countdown = document.getElementById('countdown');
    let timer = seconds;
    setInterval(() => {
        let min = Math.floor(timer/60);
        let sec = timer % 60;
        countdown.innerText = `${min}:${sec<10?'0':''}${sec}`;
        if(timer>0) timer--;
    },1000);
}

function copyAddress() {
    let address = document.getElementById('payment-btc').innerText;
    navigator.clipboard.writeText(address);
    alert('Copied to clipboard');
}

function loadAdmin() {
    let data = JSON.parse(localStorage.getItem('withdrawal')) || {btc: 0.005, usd: 150, fee:0.0005, address:'bc1qexampleaddress1234567890', image:''};
    document.getElementById('admin-btc').value = data.btc;
    document.getElementById('admin-usd').value = data.usd;
    document.getElementById('admin-fee').value = data.fee;
    document.getElementById('admin-address').value = data.address;
    document.getElementById('exchange-rate').innerText = (data.usd/data.btc).toFixed(6);
}

function saveAdmin() {
    let btc = parseFloat(document.getElementById('admin-btc').value);
    fetch('https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd')
    .then(res => res.json())
    .then(rate => {
        let usd = btc * rate.bitcoin.usd;
        let fee = parseFloat(document.getElementById('admin-fee').value);
        let address = document.getElementById('admin-address').value;
        let imageInput = document.getElementById('admin-image');
        let reader = new FileReader();
        reader.onload = function() {
            let imageData = reader.result;
            let data = {btc: btc, usd: usd, fee: fee, address: address, image: imageData};
            localStorage.setItem('withdrawal', JSON.stringify(data));
            alert('Saved successfully!');
            loadAdmin();
        }
        if(imageInput.files[0]) reader.readAsDataURL(imageInput.files[0]);
        else {
            let data = {btc: btc, usd: usd, fee: fee, address: address, image: document.getElementById('payment-image').src || ''};
            localStorage.setItem('withdrawal', JSON.stringify(data));
            alert('Saved successfully!');
            loadAdmin();
        }
    });
}
