import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.166.1/build/three.module.js";

// --------------------
// Scene
// --------------------

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x02030f);

// --------------------
// Camera
// --------------------

const camera = new THREE.PerspectiveCamera(
60,
window.innerWidth/window.innerHeight,
0.1,
1000
);

camera.position.set(0,0,5);

// --------------------
// Renderer
// --------------------

const renderer=new THREE.WebGLRenderer({
antialias:true
});

renderer.setSize(
window.innerWidth,
window.innerHeight
);

renderer.setPixelRatio(
window.devicePixelRatio
);

renderer.outputColorSpace=
THREE.SRGBColorSpace;

document.body.appendChild(
renderer.domElement
);

// --------------------
// Texture
// --------------------

const loader=
new THREE.TextureLoader();

const earthTexture=
loader.load("texture/earth.jpg");

// --------------------
// Earth
// --------------------

const earthGeometry=
new THREE.SphereGeometry(
0.8,
64,
64
);

const earthMaterial=
new THREE.MeshPhongMaterial({

map:earthTexture,

shininess:25

});

const earth=
new THREE.Mesh(
earthGeometry,
earthMaterial
);

scene.add(earth);

// --------------------
// Atmosphere
// --------------------

const glowGeometry=
new THREE.SphereGeometry(
0.83,
64,
64
);

const glowMaterial=
new THREE.MeshBasicMaterial({

color:0x55bbff,

transparent:true,

opacity:0.18,

side:THREE.BackSide

});

const atmosphere=
new THREE.Mesh(
glowGeometry,
glowMaterial
);

scene.add(atmosphere);
// --------------------
// Moon
// --------------------

const moonTexture = loader.load("texture/moon.jpg");

const moonGeometry = new THREE.SphereGeometry(
    0.27,
    64,
    64
);

const moonMaterial = new THREE.MeshPhongMaterial({
    map: moonTexture,
    shininess:12});

const moon = new THREE.Mesh(
    moonGeometry,
    moonMaterial
);

// distance from Earth
moon.position.set(2.2,0,0);


scene.add(moon);
moon.rotation.y = Math.PI;
moon.rotation.y += 0.02;

// --------------------
// Lights
// --------------------

scene.add(

new THREE.AmbientLight(
0xffffff,
3.5
)

);

const sunLight=
new THREE.PointLight(
0xffffff,
20
);

sunLight.position.set(
12,
8,
12
);

scene.add(
sunLight
);


// --------------------
// Stars
// --------------------

const starGeometry=
new THREE.BufferGeometry();

const starVertices=[];

for(let i=0;i<12000;i++){

starVertices.push(

(Math.random()-0.5)*500,

(Math.random()-0.5)*500,

(Math.random()-0.5)*500

);

}

starGeometry.setAttribute(

"position",

new THREE.Float32BufferAttribute(

starVertices,

3

)

);

const starMaterial=

new THREE.PointsMaterial({

color:0xffffff,

size:0.18,

transparent:true,

opacity:0.9

});

const stars=

new THREE.Points(

starGeometry,

starMaterial

);

scene.add(
stars
);

// --------------------
// UI
// --------------------

const landing=
document.getElementById("landing");

const sidebar=
document.getElementById("sidebar");

const panel=
document.getElementById("panel");
const content = document.getElementById("content");

const startBtn=
document.getElementById("startBtn");

let started=false;

let travel=0;

// --------------------
// Start Journey
// --------------------

startBtn.addEventListener("click",()=>{

    started=true;

    landing.classList.add("hidden");

    setTimeout(()=>{

        sidebar.classList.remove("hidden");
        sidebar.classList.add("show");

        
        content.classList.remove("hidden");
content.classList.add("show");

    },600);

});

// --------------------
// Animation
// --------------------
let moonAngle = 0;
const clock=new THREE.Clock();

function animate(){

    requestAnimationFrame(animate);

    const time=clock.getElapsedTime();
// Moon Orbit

moonAngle += 0.003;

moon.position.x =
earth.position.x +
Math.cos(moonAngle)*2.2;

moon.position.z =
earth.position.z +
Math.sin(moonAngle)*2.2;

moon.position.y =
earth.position.y;

// Moon Rotation
moon.rotation.y = Math.PI;      // or try Math.PI / 2
moon.rotation.y = 4.2;
    // Earth Rotation

    earth.rotation.y+=0.0015;

    atmosphere.rotation.y+=0.0015;

    // Floating

    earth.position.y=Math.sin(time)*0.08;

    atmosphere.position.copy(earth.position);

    // Twinkling Stars

    starMaterial.opacity=

    0.75+

    Math.sin(time*2)*0.25;

    // Slow Star Rotation

    stars.rotation.y+=0.00008;

    // Journey

    if(started){

        travel+=0.002;

        // Earth slowly goes away

        earth.position.z-=travel;
moon.position.z -= travel;
        atmosphere.position.z=

        earth.position.z;

        // Earth slowly shrinks

        earth.scale.multiplyScalar(0.9998);
moon.scale.copy(earth.scale);
        atmosphere.scale.copy(

        earth.scale

        );

        // Camera slightly forward

        camera.position.z-=

        travel*0.005;

        // Stars move

        stars.position.z+=

        travel*6;

        if(stars.position.z>150){

            stars.position.z=0;

        }

    }

    renderer.render(

    scene,

    camera

    );

}

animate();

// --------------------
// Resize
// --------------------

window.addEventListener(

"resize",

()=>{

camera.aspect=

window.innerWidth/

window.innerHeight;

camera.updateProjectionMatrix();

renderer.setSize(

window.innerWidth,

window.innerHeight

);

}

);
// --------------------
// Information Data
// --------------------

const info = {

earth:{

title:"Earth",

text:`

<div class="planet-desc">
Earth is the third planet from the Sun and the only known planet to support life. It has vast oceans, a protective atmosphere, diverse ecosystems, and is home to millions of species.
</div>

<div class="fact-grid">

<div class="fact-box">
<h3>📏 Radius</h3>
<p>6,371 km</p>
</div>

<div class="fact-box">
<h3>⚖️ Mass</h3>
<p>5.972 × 10²⁴ kg</p>
</div>

<div class="fact-box">
<h3>🌍 Gravity</h3>
<p>9.8 m/s²</p>
</div>

<div class="fact-box">
<h3>🌫️ Atmosphere</h3>
<p>78% Nitrogen<br>21% Oxygen</p>
</div>

<div class="fact-box">
<h3>🌊 Surface</h3>
<p>71% Water<br>29% Land</p>
</div>

<div class="fact-box">
<h3>🕒 Day Length</h3>
<p>24 Hours</p>
</div>

<div class="fact-box">
<h3>🛰️ Revolution</h3>
<p>365.25 Days</p>
</div>

<div class="fact-box">
<h3>🌙 Moon</h3>
<p>1 Natural Satellite</p>
</div>

</div>

`

},

moon:{

title:"Moon",

text:`

<img src="images/moon.jpg" class="mission-image">

<p>
The Moon is Earth's only natural satellite and the fifth-largest moon in the Solar System.
</p>

<h2>📊 Moon Facts</h2>

<div class="stats-grid">

<div class="stat-card">
<h3>📏 Diameter</h3>
<p>3,474 km</p>
</div>

<div class="stat-card">
<h3>🌍 Gravity</h3>
<p>1.62 m/s²</p>
</div>

<div class="stat-card">
<h3>📍 Distance</h3>
<p>384,400 km</p>
</div>

<div class="stat-card">
<h3>🕒 Orbit</h3>
<p>27.3 Days</p>
</div>

</div>


<h2>🌗 Moon Phases</h2>

<div class="phase-grid">

<div class="phase-card">🌑<br>New Moon</div>

<div class="phase-card">🌒<br>Waxing Crescent</div>

<div class="phase-card">🌓<br>First Quarter</div>

<div class="phase-card">🌔<br>Waxing Gibbous</div>

<div class="phase-card">🌕<br>Full Moon</div>

<div class="phase-card">🌖<br>Waning Gibbous</div>

<div class="phase-card">🌗<br>Last Quarter</div>

<div class="phase-card">🌘<br>Waning Crescent</div>

</div>


<h2>🌋 Surface Features</h2>

<div class="stats-grid">

<div class="stat-card">
<h3>🌋 Craters</h3>
<p>Large impact craters cover the Moon.</p>
</div>

<div class="stat-card">
<h3>🌑 Maria</h3>
<p>Dark plains formed by ancient lava flows.</p>
</div>

<div class="stat-card">
<h3>⛰ Mountains</h3>
<p>High mountain ranges and deep valleys.</p>
</div>

<div class="stat-card">
<h3>🌌 Regolith</h3>
<p>Fine layer of lunar dust covering the surface.</p>
</div>

</div>


<h2>🌟 Fun Facts</h2>

<div class="stats-grid">

<div class="stat-card">
<h3>🌍 Natural Satellite</h3>
<p>Earth has only one natural satellite.</p>
</div>

<div class="stat-card">
<h3>🚀 Apollo 11</h3>
<p>Humans first landed on the Moon in 1969.</p>
</div>

<div class="stat-card">
<h3>🌙 Low Gravity</h3>
<p>Gravity is about one-sixth of Earth's.</p>
</div>

<div class="stat-card">
<h3>📏 Drifting Away</h3>
<p>The Moon moves away from Earth by about 3.8 cm every year.</p>
</div>

</div>


<div class="mission-links">

<a href="https://science.nasa.gov/moon/" target="_blank">
🌐 NASA Moon
</a>

<a href="https://www.youtube.com/results?search_query=Moon+Documentary" target="_blank">
▶ Watch Video
</a>

</div>

`

},

satellites:{

title:"🛰 Satellites",

text:`
• ISS<br>
• Hubble Space Telescope<br>
• GPS Satellites<br>
• Chandrayaan Orbiter
`

},

isro:{

title:"🚀 ISRO Missions",

text:`

<div class="mission-grid">

    <div class="mission-card" data-mission="chandrayaan3">

        <img src="images/chandrayaan3.jpg" alt="Chandrayaan-3">

        <h2>🚀 Chandrayaan-3</h2>

        <p>
        India became the first country to successfully land near the Moon's south pole.
        </p>

        <span>📅 14 July 2023</span>

    </div>

    <div class="mission-card" data-mission="aditya">

        <img src="images/aditya-l1.jpg" alt="Aditya-L1">

        <h2>☀️ Aditya-L1</h2>

        <p>
        India's first solar observatory to study the Sun.
        </p>

        <span>📅 2 September 2023</span>

    </div>

    <div class="mission-card" data-mission="mangalyaan">

        <img src="images/mangalyaan.jpg" alt="Mangalyaan">

        <h2>🔴 Mangalyaan</h2>

        <p>
        India's first successful Mars Orbiter Mission.
        </p>

        <span>📅 5 November 2013</span>

    </div>

</div>

`

},

movies:{

title:"🎬 Space Movies",

text:`

<div class="movie-list">

<div class="movie-item" data-movie="interstellar">
🚀 Interstellar
</div>

<div class="movie-item" data-movie="martian">
🪐 The Martian
</div>

<div class="movie-item" data-movie="gravity">
🌍 Gravity
</div>

<div class="movie-item" data-movie="apollo13">
🌕 Apollo 13
</div>

<div class="movie-item" data-movie="firstman">
👨‍🚀 First Man
</div>

</div>

`

},


};

// --------------------
// Sidebar Buttons
// --------------------


const contentArea = document.getElementById("contentArea");

document.querySelectorAll(".menu-btn").forEach(button => {

    button.addEventListener("click", () => {

        const page = button.dataset.page;
        

        contentArea.innerHTML = `

        <div class="page-card">

            <div class="page-icon">
                ${info[page].title.split(" ")[0]}
            </div>

            

            <div class="page-text">

                ${info[page].text}

            </div>

        </div>
        `;

    });

});
document.addEventListener("click", (e) => {

    const card = e.target.closest(".mission-card");

    if (!card) return;

    showMission(card.dataset.mission);

});
document.addEventListener("click",(e)=>{

const movie=e.target.closest(".movie-item");

if(!movie) return;

showMovie(movie.dataset.movie);

});
function showMission(mission){

    if(mission==="chandrayaan3"){

contentArea.innerHTML = `

<div class="page-card">

    <h1>🚀 Chandrayaan-3</h1>

    <img src="images/chandrayaan3.jpg" class="mission-image">

    <div class="mission-details">

        <p><b>📅 Launch Date:</b> 14 July 2023</p>

        <p><b>🚀 Launch Vehicle:</b> LVM3 M4</p>

        <p><b>📍 Landing Site:</b> Moon South Pole</p>

        <p><b>🎯 Objective:</b> Demonstrate safe landing and rover exploration.</p>

        <p><b>🏆 Achievement:</b> First nation to successfully land near the Moon's south pole.</p>

        <h2>📊 Mission Statistics</h2>

        <div class="stats-grid">

            <div class="stat-card">
                <h3>💰 Cost</h3>
                <p>₹615 Crore</p>
            </div>

            <div class="stat-card">
                <h3>🚀 Status</h3>
                <p>Successful</p>
            </div>

            <div class="stat-card">
                <h3>⏳ Duration</h3>
                <p>14 Days</p>
            </div>

            <div class="stat-card">
                <h3>🏢 Agency</h3>
                <p>ISRO</p>
            </div>

        </div>

        <h2>🛰️ Mission Timeline</h2>

        <div class="timeline">

            <div class="timeline-item">
                <h3>🚀 Launch</h3>
                <p>14 July 2023</p>
            </div>

            <div class="timeline-item">
                <h3>🌍 Earth Orbit Raising</h3>
                <p>Completed Earth-bound orbit-raising maneuvers.</p>
            </div>

            <div class="timeline-item">
                <h3>🌕 Lunar Orbit</h3>
                <p>5 August 2023</p>
            </div>

            <div class="timeline-item">
                <h3>📍 Moon Landing</h3>
                <p>23 August 2023 – Successful soft landing near the Moon's south pole.</p>
            </div>

            <div class="timeline-item">
                <h3>🤖 Pragyan Rover</h3>
                <p>Successfully deployed and conducted scientific experiments.</p>
            </div>

        </div>

        <div class="mission-links">

            <a href="https://www.isro.gov.in/Chandrayaan3.html" target="_blank">
                🌐 Official ISRO
            </a>

            <a href="https://www.youtube.com/results?search_query=Chandrayaan+3+ISRO" target="_blank">
                ▶ Watch Video
            </a>

        </div>

        <button class="back-btn" data-page="isro">

← Back

</button>

    </div>

</div>

`;

}
else if(mission==="aditya"){

    contentArea.innerHTML = `

    <div class="page-card">

        <h1>☀️ Aditya-L1</h1>

        <img src="images/aditya-l1.jpg" class="mission-image">

        <div class="mission-details">

            <p><b>📅 Launch Date:</b> 2 September 2023</p>

            <p><b>🚀 Launch Vehicle:</b> PSLV-C57</p>

            <p><b>📍 Destination:</b> Sun–Earth L1 Point</p>

            <p><b>🎯 Objective:</b> Study the Sun's corona, solar winds, and solar activity.</p>

            <p><b>🏆 Achievement:</b> India's first dedicated solar observation mission.</p>
            <h2>📊 Mission Statistics</h2>

<div class="stats-grid">

    <div class="stat-card">
        <h3>💰 Cost</h3>
        <p>₹378 Crore</p>
    </div>

    <div class="stat-card">
        <h3>🚀 Status</h3>
        <p>Active</p>
    </div>

    <div class="stat-card">
        <h3>⏳ Duration</h3>
        <p>Ongoing</p>
    </div>

    <div class="stat-card">
        <h3>🏢 Agency</h3>
        <p>ISRO</p>
    </div>

</div>

<h2>🛰️ Mission Timeline</h2>

<div class="timeline">

    <div class="timeline-item">
        <h3>🚀 Launch</h3>
        <p>2 September 2023</p>
    </div>

    <div class="timeline-item">
        <h3>🌍 Earth Orbit Raising</h3>
        <p>Completed multiple Earth-bound maneuvers.</p>
    </div>

    <div class="timeline-item">
        <h3>☀️ Halo Orbit</h3>
        <p>6 January 2024</p>
    </div>

    <div class="timeline-item">
        <h3>🔬 Science Phase</h3>
        <p>Observing the Sun continuously.</p>
    </div>

</div>

            <div class="mission-links">

                <a href="https://www.isro.gov.in/Aditya_L1.html" target="_blank">
                🌐 Official ISRO
                </a>

                <a href="https://www.youtube.com/results?search_query=Aditya+L1+ISRO" target="_blank">
                ▶ Watch Video
                </a>

            </div>

            <button class="back-btn" data-page="isro">

← Back

</button>

        </div>

    </div>

    `;

}
else if(mission==="mangalyaan"){

    contentArea.innerHTML = `

    <div class="page-card">

        <h1>🔴 Mangalyaan</h1>

        <img src="images/mangalyaan.jpg" class="mission-image">

        <div class="mission-details">

            <p><b>📅 Launch Date:</b> 5 November 2013</p>

            <p><b>🚀 Launch Vehicle:</b> PSLV-C25</p>

            <p><b>📍 Destination:</b> Mars Orbit</p>

            <p><b>🎯 Objective:</b> Study the Martian surface, atmosphere, and mineral composition.</p>

            <p><b>🏆 Achievement:</b> India became the first country to reach Mars orbit on its very first attempt.</p>
<h2>📊 Mission Statistics</h2>

<div class="stats-grid">

    <div class="stat-card">
        <h3>💰 Cost</h3>
        <p>₹450 Crore</p>
    </div>

    <div class="stat-card">
        <h3>🚀 Status</h3>
        <p>Successful</p>
    </div>

    <div class="stat-card">
        <h3>⏳ Duration</h3>
        <p>2,973 Days</p>
    </div>

    <div class="stat-card">
        <h3>🏢 Agency</h3>
        <p>ISRO</p>
    </div>

</div>

<h2>🛰️ Mission Timeline</h2>

<div class="timeline">

    <div class="timeline-item">
        <h3>🚀 Launch</h3>
        <p>5 November 2013</p>
    </div>

    <div class="timeline-item">
        <h3>🌍 Earth Orbit Raising</h3>
        <p>Completed six orbit-raising maneuvers.</p>
    </div>

    <div class="timeline-item">
        <h3>🛰️ Trans-Mars Injection</h3>
        <p>30 November 2013</p>
    </div>

    <div class="timeline-item">
        <h3>🔴 Mars Orbit Insertion</h3>
        <p>24 September 2014</p>
    </div>

    <div class="timeline-item">
        <h3>🏆 Historic Achievement</h3>
        <p>India became the first country to reach Mars on its first attempt.</p>
    </div>

</div>
            <div class="mission-links">

                <a href="https://www.isro.gov.in/MarsOrbiterMissionSpacecraft.html" target="_blank">
                    🌐 Official ISRO
                </a>

                <a href="https://www.youtube.com/results?search_query=Mangalyaan+ISRO" target="_blank">
                    ▶ Watch Video
                </a>

            </div>

            <button class="back-btn" data-page="isro">

← Back

</button>

        </div>

    </div>

    `;

}
}
document.addEventListener("click", (e) => {

    if (!e.target.classList.contains("back-btn")) return;

    const page = e.target.dataset.page;

    contentArea.innerHTML = `
        <div class="page-card">

            <div class="page-icon">
                ${info[page].title.split(" ")[0]}
            </div>

            <div class="page-text">
                ${info[page].text}
            </div>

        </div>
    `;

});;function showMovie(movie){

const movies = {

interstellar:{
title:"🎬 Interstellar",
poster:"images/interstellar.jpg",
story:"A team of astronauts travels through a wormhole near Saturn to search for a new home for humanity.",
director:"Christopher Nolan",
genre:"Sci-Fi • Adventure",
runtime:"169 Minutes",
year:"2014",
rating:"8.7 / 10",
ott:"Netflix",
imdb:"https://www.imdb.com/title/tt0816692/",
trailer:"https://www.youtube.com/results?search_query=Interstellar+Official+Trailer"
},

martian:{
title:"🪐 The Martian",
poster:"images/martian.jpg",
story:"An astronaut becomes stranded on Mars and must survive using science while NASA works to bring him home.",
director:"Ridley Scott",
genre:"Sci-Fi • Adventure",
runtime:"144 Minutes",
year:"2015",
rating:"8.0 / 10",
ott:"Disney+ Hotstar",
imdb:"https://www.imdb.com/title/tt3659388/",
trailer:"https://www.youtube.com/results?search_query=The+Martian+Official+Trailer"
},

gravity:{
title:"🌍 Gravity",
poster:"images/gravity.jpg",
story:"Two astronauts struggle to survive after their shuttle is destroyed in orbit.",
director:"Alfonso Cuarón",
genre:"Sci-Fi • Thriller",
runtime:"91 Minutes",
year:"2013",
rating:"7.7 / 10",
ott:"Amazon Prime Video",
imdb:"https://www.imdb.com/title/tt1454468/",
trailer:"https://www.youtube.com/results?search_query=Gravity+Official+Trailer"
},

apollo13:{
title:"🌕 Apollo 13",
poster:"images/apollo13.jpg",
story:"Based on the true story of NASA's Apollo 13 mission and the race to bring the astronauts safely home.",
director:"Ron Howard",
genre:"Drama • History",
runtime:"140 Minutes",
year:"1995",
rating:"7.7 / 10",
ott:"Amazon Prime Video",
imdb:"https://www.imdb.com/title/tt0112384/",
trailer:"https://www.youtube.com/results?search_query=Apollo+13+Official+Trailer"
},

firstman:{
title:"👨‍🚀 First Man",
poster:"images/firstman.jpg",
story:"The inspiring story of Neil Armstrong and mankind's historic journey to the Moon.",
director:"Damien Chazelle",
genre:"Biography • Drama",
runtime:"141 Minutes",
year:"2018",
rating:"7.3 / 10",
ott:"Netflix",
imdb:"https://www.imdb.com/title/tt1213641/",
trailer:"https://www.youtube.com/results?search_query=First+Man+Official+Trailer"
}

};
const m=movies[movie];

contentArea.innerHTML=`

<div class="page-card">

<h1>${m.title}</h1>

<img src="${m.poster}" class="movie-poster">

<p class="movie-story">
${m.story}
</p>

<div class="fact-grid">

<div class="fact-box">
<h3>⭐ Rating</h3>
<p>${m.rating}</p>
</div>

<div class="fact-box">
<h3>📅 Year</h3>
<p>${m.year}</p>
</div>

<div class="fact-box">
<h3>🎬 Director</h3>
<p>${m.director}</p>
</div>

<div class="fact-box">
<h3>🎭 Genre</h3>
<p>${m.genre}</p>
</div>

<div class="fact-box">
<h3>⏱ Runtime</h3>
<p>${m.runtime}</p>
</div>

<div class="fact-box">
<h3>📺 OTT</h3>
<p>${m.ott}</p>
</div>

</div>

<div class="movie-buttons">

<a href="${m.trailer}" target="_blank">

▶ Trailer

</a>

<a href="${m.imdb}" target="_blank">

⭐ IMDb
<a href="https://www.google.com/search?q=${encodeURIComponent(m.title)}+OTT"
target="_blank">

📺 Watch on OTT

</a>
</a>

</div>

<button class="back-btn" data-page="movies">

← Back

</button>

</div>

`;

}