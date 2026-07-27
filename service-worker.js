const CACHE_NAME = "lista-gosci-v1";


const FILES = [

    "./",
"index.html",
"style.css",
"script.js",
"manifest.json"

];



// instalacja

self.addEventListener(
    "install",
    event => {


        event.waitUntil(

            caches.open(CACHE_NAME)
            .then(cache => {

                return cache.addAll(FILES);

            })

        );


    });




// działanie offline

self.addEventListener(
    "fetch",
    event => {


        event.respondWith(

            caches.match(event.request)

            .then(response => {


                return response || fetch(event.request);


            })

        );


    });
