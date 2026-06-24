fetch("http://localhost:8080/api/applications", { method: "POST" })
  .then((res) =>
    res.text().then((text) => console.log(`Status: ${res.status}\nBody: ${text.slice(0, 500)}`)),
  )
  .catch(console.error);
