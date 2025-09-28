// Chuyển tab
document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    document.querySelectorAll('#content section').forEach(sec => sec.style.display = 'none');
    document.getElementById(tab.dataset.tab).style.display = 'block';
  });
});

// Cộng
document.getElementById('add-go').onclick = () => {
  let a = parseFloat(document.getElementById('add-a').value);
  let b = parseFloat(document.getElementById('add-b').value);
  document.getElementById('add-res').innerText = "Kết quả: " + (a+b);
};

// Trừ
document.getElementById('sub-go').onclick = () => {
  let a = parseFloat(document.getElementById('sub-a').value);
  let b = parseFloat(document.getElementById('sub-b').value);
  document.getElementById('sub-res').innerText = "Kết quả: " + (a-b);
};

// Nhân
document.getElementById('mul-go').onclick = () => {
  let a = parseFloat(document.getElementById('mul-a').value);
  let b = parseFloat(document.getElementById('mul-b').value);
  document.getElementById('mul-res').innerText = "Kết quả: " + (a*b);
};

// Chia
document.getElementById('div-go').onclick = () => {
  let a = parseFloat(document.getElementById('div-a').value);
  let b = parseFloat(document.getElementById('div-b').value);
  if(b === 0) document.getElementById('div-res').innerText = "Lỗi: chia cho 0!";
  else document.getElementById('div-res').innerText = "Kết quả: " + (a/b);
};

// PT bậc 1: ax+b=0
document.getElementById('lin-go').onclick = () => {
  let a = parseFloat(document.getElementById('lin-a').value);
  let b = parseFloat(document.getElementById('lin-b').value);
  let res = '';
  if(a === 0) res = (b===0) ? 'Vô số nghiệm' : 'Vô nghiệm';
  else res = -b/a;
  document.getElementById('lin-res').innerText = "Nghiệm: " + res;
};

// PT bậc 2: ax²+bx+c=0
document.getElementById('q-go').onclick = () => {
  let a = parseFloat(document.getElementById('q-a').value);
  let b = parseFloat(document.getElementById('q-b').value);
  let c = parseFloat(document.getElementById('q-c').value);
  let delta = b*b - 4*a*c;
  let res = '';
  if(a === 0) {
    res = (b===0)?(c===0?'Vô số nghiệm':'Vô nghiệm'):'x = ' + (-c/b);
  } else if(delta < 0) {
    res = 'Vô nghiệm';
  } else if(delta === 0) {
    res = 'x = ' + (-b/(2*a));
  } else {
    let x1 = (-b + Math.sqrt(delta))/(2*a);
    let x2 = (-b - Math.sqrt(delta))/(2*a);
    res = 'x₁ = ' + x1 + ', x₂ = ' + x2;
  }
  document.getElementById('q-res').innerText = 'Nghiệm: ' + res;
};
