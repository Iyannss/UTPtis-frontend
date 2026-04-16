const API = "http://127.0.0.1:8000/api";

function getData() {
    axios.get(API + "/containers")
        .then(res => {
            let total = 0;
            let html = "";

            res.data.forEach(item => {
                total += item.weight_kg;

                html += `
                    <div>
                        <p>ID: ${item.container_id}</p>
                        <p>Type: ${item.waste_type}</p>
                        <p>Weight: ${item.weight_kg}</p>
                        <button onclick="archive('${item.container_id}')">Archive</button>
                        <button onclick="hapus('${item.container_id}')">Delete</button>
                        <hr>
                    </div>
                `;
            });

            document.getElementById("data").innerHTML = html;
            document.getElementById("total").innerText = "Total: " + total;
        });
}

function archive(id) {
    axios.patch(API + "/containers/" + id)
        .then(() => {
            alert("Berhasil archive");
            getData();
        });
}

function hapus(id) {
    if (confirm("Yakin mau hapus?")) {
        axios.delete(API + "/containers/" + id)
            .then(() => {
                alert("Berhasil hapus");
                getData();
            });
    }
}

document.getElementById("form").addEventListener("submit", function(e) {
    e.preventDefault();

    axios.post(API + "/containers", {
        container_id: document.getElementById("container_id").value,
        waste_type: document.getElementById("waste_type").value,
        weight_kg: document.getElementById("weight_kg").value
    })
    .then(() => {
        alert("Data berhasil ditambah");
        getData();
    })
    .catch(err => {
        alert("Error: " + JSON.stringify(err.response.data));
    });
});

getData();
