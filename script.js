new Chart(document.getElementById("lostChart"),{

    type:"bar",

    data:{
        labels:["Jan","Feb","Mar","Apr","May","Jun"],

        datasets:[{

            label:"Lost Items",

            data:[35,42,30,55,48,60],

            backgroundColor:"#dc3545"

        }]
    },

    options:{
        responsive:true,
        plugins:{
            legend:{
                display:true
            }
        }
    }

});



new Chart(document.getElementById("foundChart"),{

    type:"line",

    data:{

        labels:["Jan","Feb","Mar","Apr","May","Jun"],

        datasets:[{

            label:"Found Items",

            data:[18,25,22,40,37,50],

            borderColor:"#198754",

            backgroundColor:"rgba(25,135,84,.2)",

            fill:true,

            tension:.4

        }]

    },

    options:{
        responsive:true
    }

});



new Chart(document.getElementById("visitorChart"),{

    type:"doughnut",

    data:{

        labels:[
            "New Visitors",
            "Returning Visitors"
        ],

        datasets:[{

            data:[680,320],

            backgroundColor:[
                "#0d6efd",
                "#ffc107"
            ]

        }]

    },

    options:{
        responsive:true
    }

});