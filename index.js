const exp = require("express")
const crs = require("cors")
const {Client} = require("pg")
const app = exp()
app.use(crs())
app.use(exp.json())

const client = new Client({
  user: 'postgres',
  host: 'localhost',
  database: 'bancotest',
  password: 'luis123',
  port: 5432, 
});
client.connect()

async function addusuario(nome, email,idade) {
  const res = await client.query(
    "INSERT INTO users (nome, email,idade) VALUES ($1, $2, $3);",
    [nome , email , idade]
  );
}

app.post('/usuarios',(req,res)=>{
    const {nme,mail,idd} = req.body;
    addusuario(nme,mail,idd)

})

app.put('/update', async (req,res)=>{
   const {lastNAME,newNAME} = req.body;
   await client.query("UPDATE users SET nome = $1 WHERE nome = $2;",
    [newNAME,lastNAME])
})

app.delete('/del', async (req,res)=>{
  const {nme} = req.body
  await client.query(`DELETE FROM users WHERE nome = '${nme}';`)
})

app.get('/',(req,res)=>{
   res.send('working')
})

app.listen(3000,()=>{
    console.log('runnig')
})