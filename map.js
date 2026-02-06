const regionData = {
    "Tunis": {
        position: "North-east",
        superficie: "346 km²",
        population: "1,056,247",
        specificite: "Political and administrative capital,\nleading hub for services, commerce and industry.\nHomes the historic medina and central institutions."
    },
    "Ariana": {
        position: "North-east",
        superficie: "1,170 km²",
        population: "576,088",
        specificite: "Key center for information technology\n(El Ghazala Technopole) and major residential area"
    },
    "Ben Arous": {
        position: "North-east",
        superficie: "761 km²",
        population: "631,842",
        specificite: "Country's main commercial port (Radès)\nand heavy industrial hub (agri-food, chemicals)."
    },
    "Manouba": {
        position: "North-east",
        superficie: "1,137 km²",
        population: "379,518",
        specificite: "Predominantly university-focused\nand peri-urban agricultural production area"
    },
    "Nabeul": {
        position: "North-east",
        superficie: "2,788 km²",
        population: "787,920",
        specificite: "Agricultural leader (citrus, vineyards)\nand renowned crafts (Nabeul pottery, Hammamet mats)."
    },
    "Zaghouan": {
        position: "North-east",
        superficie: "2,768 km²",
        population: "176,945",
        specificite: "Known for its water resources (Water Temple)\nand rapidly expanding industry."
    },
    "Bizerte": {
        position: "North",
        superficie: "3,750 km²",
        population: "568,219",
        specificite: "Strategic location with deep-water port,\noil refining activity and dynamic shipbuilding."
    },
    "Beja": {
        position: "North-west",
        superficie: "3,740 km²",
        population: "303,032",
        specificite: "Heart of national cereal production and major sugar industry."
    },
    "Jandouba": {
        position: "North-west",
        superficie: "3,102 km²",
        population: "401,477",
        specificite: "Forest potential (cork oak), thermal\nand ecological tourism (Tabarka, Aïn Draham)."
    },
    "Kef": {
        position: "North-west",
        superficie: "4,965 km²",
        population: "243,156",
        specificite: "Mineral wealth and historical cultural heritage,\nwith mountain agriculture."
    },
    "Siliana": {
        position: "North-west",
        superficie: "4,642 km²",
        population: "223,087",
        specificite: "Strategic transition zone between North and Center,\nfocused on large-scale cereal crops."
    },
    "Kairouan": {
        position: "Center",
        superficie: "6,712 km²",
        population: "570,559",
        specificite: "Historic religious center and leading national producer\nof peppers and traditional carpets."
    },
    "Kasserine": {
        position: "Center-west",
        superficie: "8,260 km²",
        population: "439,243",
        specificite: "Forest industries (alfa) and irrigated agriculture,\ndespite strong socio-economic disparities."
    },
    "Sidi Bouzid": {
        position: "Center",
        superficie: "7,405 km²",
        population: "429,912",
        specificite: "Leading production basin for vegetables and dairy products in the country."
    },
    "Sousse": {
        position: "East",
        superficie: "2,669 km²",
        population: "674,971",
        specificite: "Pearl of the Sahel, combining mass tourism hub\nand dense textile and mechanical industrial fabric."
    },
    "Monastir": {
        position: "East",
        superficie: "1,019 km²",
        population: "548,828",
        specificite: "Major textile hub and university center\nspecialized in medical sciences."
    },
    "Mahdia": {
        position: "East",
        superficie: "2,966 km²",
        population: "410,812",
        specificite: "Region's leading fishing port,\nfamous for silk weaving and seaside tourism."
    },
    "Sfax": {
        position: "East",
        superficie: "7,545 km²",
        population: "955,421",
        specificite: "Economic capital of the South,\nleader in olive oil production\nand chemical industries (SIAPE)."
    },
    "Gafsa": {
        position: "South-west",
        superficie: "7,807 km²",
        population: "337,331",
        specificite: "Heart of Tunisia's phosphate industry."
    },
    "Tozeur": {
        position: "South-west",
        superficie: "4,719 km²",
        population: "107,912",
        specificite: "Capital of oasis tourism and Deglet Nour dates."
    },
    "Kebili": {
        position: "South",
        superficie: "22,454 km²",
        population: "156,961",
        specificite: "Leading date producer in the country\nand emerging Saharan tourism hub (Douz)."
    },
    "Gabes": {
        position: "South-east",
        superficie: "7,166 km²",
        population: "374,300",
        specificite: "World's only coastal oasis\nand major chemical industrial center."
    },
    "Medenine": {
        position: "South-east",
        superficie: "9,167 km²",
        population: "479,520",
        specificite: "Gateway to the Sahara, includes the tourist island of Djerba and Zarzis port."
    },
    "Tataouine": {
        position: "South-east",
        superficie: "38,889 km²",
        population: "149,800",
        specificite: "Largest governorate, rich in hydrocarbon deposits\nand famous for its lunar landscapes (Ksours)."
    }
};

function updateRegionInfo(regionName) {
    const data = regionData[regionName];
    if (!data) {
        console.warn(`Données non trouvées pour la région: ${regionName}`);
        return;
    }

    document.querySelector(".detail_region .region_name").innerText = regionName;
    document.querySelector(".detail_region .position").innerText = data.position;
    document.querySelector(".detail_region .superficie").innerText = data.superficie;
    document.querySelector(".detail_region .population").innerText = data.population;
    document.querySelector(".detail_region .specificite").innerText = data.specificite;
}


document.addEventListener('DOMContentLoaded', function() {
    const tooltip = document.getElementById("tooltip");

    document.querySelectorAll(".region").forEach(region => {
        
        
        region.addEventListener("mouseenter", function() {
            const regionName = this.dataset.name;
            if (regionName) {
                updateRegionInfo(regionName);
            }
        });

        
        region.addEventListener("mousemove", function(e) {
            if (tooltip) {
                tooltip.style.display = "block";
                tooltip.style.left = (e.pageX + 15) + "px";
                tooltip.style.top = (e.pageY + 15) + "px";
                tooltip.innerText = this.dataset.name || "Région";
            }
        });

        
        region.addEventListener("mouseleave", function() {
            if (tooltip) {
                tooltip.style.display = "none";
            }
        });

        
        region.addEventListener("click", function() {
            const regionName = this.dataset.name;
            if (regionName) {
                updateRegionInfo(regionName);
                console.log(`Région sélectionnée: ${regionName}`);
            }
        });
    });
});
