const CACHE_NAME = 'german-exercises-v1';
const urlsToCache = [
    './',
    './index.html',
    './manifest.json',
    './icon.png',
    './Adjektiv Satz Frei.html',
    './Adjektiv Satz.html',
    './Adjektive.html',
    './Antonyme touch.html',
    './Antonyme.html',
    './Lücken.html',
    './Lücken2.html',
    './Lücken3.html',
    './Nomen.html',
    './Nominalisierung.html',
    './Synonyme Drag.html',
    './Synonyme touch.html',
    './Synonyme.html',
    './Übersetzung2.html',
    './Verb Lücken.html',
    './Verbalisierung.html',
    './Verben Lücken2.html',
    './Wortschatz.html',
    './flashcards.html'
    // HTML files will be added dynamically or pre-cached if we list them all here.
    // For this static list, we'll try to cache visited pages dynamically.
];

self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => {
                return cache.addAll(urlsToCache);
            })
    );
});

self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request)
            .then(response => {
                if (response) {
                    return response;
                }
                return fetch(event.request).then(
                    function (response) {
                        if (!response || response.status !== 200 || response.type !== 'basic') {
                            return response;
                        }

                        var responseToCache = response.clone();

                        caches.open(CACHE_NAME)
                            .then(function (cache) {
                                cache.put(event.request, responseToCache);
                            });

                        return response;
                    }
                );
            })
    );
});
