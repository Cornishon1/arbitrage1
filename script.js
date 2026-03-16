const markets = [
{
title:"Will BTC be above $90k?",
yes:"Predict 42¢",
no:"Polymarket 52¢",
spread:"6%"
},

{
title:"Will Trump win election?",
yes:"Polymarket 33¢",
no:"Predict 60¢",
spread:"7%"
},

{
title:"Will ETH hit $5000?",
yes:"Predict 21¢",
no:"Polymarket 72¢",
spread:"5%"
}
]

const container = document.getElementById("markets")

markets.forEach(market=>{
const div = document.createElement("div")

div.className="market"

div.innerHTML=`
<h3>${market.title}</h3>
<p>Buy YES → ${market.yes}</p>
<p>Buy NO → ${market.no}</p>
<p class="spread">Spread: ${market.spread}</p>
`

container.appendChild(div)

})
