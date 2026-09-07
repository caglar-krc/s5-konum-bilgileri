import axios from "axios";

async function ipAdresimiAl() {
  return await axios({
    method: "get",
    url: "https://apis.code2work.co/ipadresim",
  }).then(function (response) {
    return response.data;
  });
}



async function getData() {
  const response = await axios.get("https://apis.code2work.co/ipgeoapi/" + await ipAdresimiAl())
  return response.data
}


function cardOlustur(data) {
  const card = document.createElement('div')
  card.classList.add('card')


  const img = document.createElement('img')
  img.src = "https://flaglog.com/codes/standardized-rectangle-120px/" + data.ülkeKodu + ".png"
  card.appendChild(img)


  const info = document.createElement('div')
  info.classList.add('card-info')


  const ip = document.createElement('h3')
  ip.classList.add('ip')
  ip.textContent = data.sorgu
  info.appendChild(ip)


  const p = document.createElement('p')
  p.classList.add('ulke')
  p.textContent = data.ülke + " (" + data.ülkeKodu + ")"
  info.appendChild(p)


  const p1 = document.createElement('p')
  p1.textContent = "Enlem: " + data.enlem + " - " + " Boylam: " + data.boylam
  info.appendChild(p1)

  const p2 = document.createElement('p')
  p2.textContent = "Şehir: " + data.bölgeAdı
  info.appendChild(p2)

  const p3 = document.createElement('p')
  p3.textContent = "Saat dilimi: " + data.saatdilimi
  info.appendChild(p3)

  const p4 = document.createElement('p')
  p4.textContent = "Para birimi: " + data.parabirimi
  info.appendChild(p4)

  const p5 = document.createElement('p')
  p5.textContent = "ISP: " + data.isp
  info.appendChild(p5)

  card.appendChild(info)
  return card
}



getData().then((response) => {
  const cardContent = cardOlustur(response);
  const container = document.querySelector(".container");
  container.appendChild(cardContent);
});
