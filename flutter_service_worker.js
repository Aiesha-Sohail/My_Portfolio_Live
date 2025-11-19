'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {".git/COMMIT_EDITMSG": "3c37fa915175469ff01d5ba3a1834fbf",
".git/config": "ffdff5813cc35b34d7aa6e17aad5f1f9",
".git/description": "a0a7c3fff21f2aea3cfa1d0316dd816c",
".git/FETCH_HEAD": "68016bf4d4e9943ee2e4c662a5296883",
".git/HEAD": "cf7dd3ce51958c5f13fece957cc417fb",
".git/hooks/applypatch-msg.sample": "ce562e08d8098926a3862fc6e7905199",
".git/hooks/commit-msg.sample": "579a3c1e12a1e74a98169175fb913012",
".git/hooks/fsmonitor-watchman.sample": "a0b2633a2c8e97501610bd3f73da66fc",
".git/hooks/post-update.sample": "2b7ea5cee3c49ff53d41e00785eb974c",
".git/hooks/pre-applypatch.sample": "054f9ffb8bfe04a599751cc757226dda",
".git/hooks/pre-commit.sample": "5029bfab85b1c39281aa9697379ea444",
".git/hooks/pre-merge-commit.sample": "39cb268e2a85d436b9eb6f47614c3cbc",
".git/hooks/pre-push.sample": "2c642152299a94e05ea26eae11993b13",
".git/hooks/pre-rebase.sample": "56e45f2bcbc8226d2b4200f7c46371bf",
".git/hooks/pre-receive.sample": "2ad18ec82c20af7b5926ed9cea6aeedd",
".git/hooks/prepare-commit-msg.sample": "2b5c047bdb474555e1787db32b2d2fc5",
".git/hooks/push-to-checkout.sample": "c7ab00c7784efeadad3ae9b228d4b4db",
".git/hooks/sendemail-validate.sample": "4d67df3a8d5c98cb8565c07e42be0b04",
".git/hooks/update.sample": "647ae13c682f7827c22f5fc08a03674e",
".git/index": "fbf3a39717cf96bd796365c2f5b60129",
".git/info/exclude": "036208b4a1ab4a235d75c181e685e5a3",
".git/logs/HEAD": "03e6713dd569c7fc76b8e7daaccd87fb",
".git/logs/refs/heads/main": "03e6713dd569c7fc76b8e7daaccd87fb",
".git/logs/refs/remotes/origin/HEAD": "8dcfe6016e5693a0e791549032cf43bf",
".git/logs/refs/remotes/origin/main": "11b86be6cca5ea72ff6412ad502c5bad",
".git/objects/08/b68d0e47ce80cf50c31e18e3aa1c0626736572": "36ce4b13b5ba2d18fe5ff33613226406",
".git/objects/0e/de9158d74a4bb8a24c984e4e52658472256242": "647910ae90fa849a5daa52052b71fe35",
".git/objects/14/9c6a28d2022b6df286d43c9954821197579829": "955a6c561bdb3cfc468bdd6e61343bc4",
".git/objects/15/406d3ab474671719eeacd55e99f92355b2e426": "8f94c439b7de83bbf096054698f6d16e",
".git/objects/15/6b66d142238b00065f71bff6f462fe1a5bbcc7": "8bc3236d0432feea9e8bd0a77bfe0708",
".git/objects/1a/d7683b343914430a62157ebf451b9b2aa95cac": "94fdc36a022769ae6a8c6c98e87b3452",
".git/objects/23/16f6acc547198259725486924e1763d5326d12": "37d8d852432e760123f957decc529d00",
".git/objects/23/445009c4bb5335caf66a3461c4b0d1686f3f60": "d3cdab40a985575fe86f2d9015cf3a0a",
".git/objects/25/91bac7f6a67685b5bb7dd468fa00a6a764f913": "b2b037e1585019d03c9633cf5637d110",
".git/objects/25/9eaad61ae368a8155d87e755451721160edca8": "7c8e4b823bfb5e7a75307bba7a580917",
".git/objects/26/b0fa7e31b9067d77d8b5a02455d8275f10ab92": "049558bf3dec883674d65357ed9a2d42",
".git/objects/28/421030eddbd4618f1d13f6078b8583a3972d01": "ff59565e814fde106301d33074896016",
".git/objects/28/eace72acc70aa3f6d23319beaf3fbf2c287512": "dc9f4ff60057b63ccc850844b3894bfa",
".git/objects/30/4c3505a56050eab75a90e67d68dabb67d1de69": "a4168a077371cd9d849d2d52e1caae85",
".git/objects/33/5ab04da392963c323f34fe15b13bed4e0f6d8d": "5cead1ed4cc91b3654cf550b3638809e",
".git/objects/36/feae2aa3c5b5e75c159fd42e16b06db36aabe2": "3dc685c8b71c2f3fa8a4f630a56e05a8",
".git/objects/3d/31b03f69626a4f3bc1c692454ad63f79a6be94": "547363bb5103a131c046cd861a6ed173",
".git/objects/46/4ab5882a2234c39b1a4dbad5feba0954478155": "2e52a767dc04391de7b4d0beb32e7fc4",
".git/objects/4c/51fb2d35630595c50f37c2bf5e1ceaf14c1a1e": "a20985c22880b353a0e347c2c6382997",
".git/objects/4f/9f4944f3a03f1b2523477ef667788ce9f358fa": "b782bc20bb1fbe09c1d66a9a1163153c",
".git/objects/53/18a6956a86af56edbf5d2c8fdd654bcc943e88": "a686c83ba0910f09872b90fd86a98a8f",
".git/objects/53/3d2508cc1abb665366c7c8368963561d8c24e0": "4592c949830452e9c2bb87f305940304",
".git/objects/55/606a0d7a6da715fbd027e49600336453e51442": "e24da666587bfe0f7dc2989c55f16cde",
".git/objects/5a/dae257921fc25f8c00cdd996a8c146a31f4669": "9643e86649921cae5444a9e87dbb730b",
".git/objects/6a/8aba44bcc3e73bc54f2259997f732193016a2e": "389b287aa845eb7f0be962886555144f",
".git/objects/6b/2b620a12f4a2051273aa950b1d64739a801b21": "d73e96c50660f88fc58348886247d635",
".git/objects/6b/9862a1351012dc0f337c9ee5067ed3dbfbb439": "85896cd5fba127825eb58df13dfac82b",
".git/objects/70/a234a3df0f8c93b4c4742536b997bf04980585": "d95736cd43d2676a49e58b0ee61c1fb9",
".git/objects/73/c63bcf89a317ff882ba74ecb132b01c374a66f": "6ae390f0843274091d1e2838d9399c51",
".git/objects/77/aa1c86864ec92c71798632381a2776acc9a2dd": "792a55f3ac09b144fd3283387b179cb0",
".git/objects/79/613e0aefac8ca92218e320d17375603642f712": "885ab37f71da4370f7181fc3623565cf",
".git/objects/80/06e3e8f83f7a999890e9fe48953cc8e837e68a": "5e16db97d70fb095b7ba4c6943803add",
".git/objects/87/d4fcf44bbb95c4c3fdfa2e7e5c55e8a0360c7c": "3dc9b9c677e9599e1d7ec6ef05602771",
".git/objects/88/cfd48dff1169879ba46840804b412fe02fefd6": "e42aaae6a4cbfbc9f6326f1fa9e3380c",
".git/objects/8a/87c976fb3d77c1d5f9dcfd580037fcdd941c0d": "67f17d57247d2aed57967e1ff9747548",
".git/objects/8a/aa46ac1ae21512746f852a42ba87e4165dfdd1": "1d8820d345e38b30de033aa4b5a23e7b",
".git/objects/8e/3c7d6bbbef6e7cefcdd4df877e7ed0ee4af46e": "025a3d8b84f839de674cd3567fdb7b1b",
".git/objects/8e/af8e07350bf901a693dba8b33be82e5e168e17": "4cd9e39f7d2f4ce5a64f86376b002f84",
".git/objects/95/18ebdbc2082273f5d676eaf07e6f4c1f57ce3c": "e5c2535927dc4601210d0007e4dd8248",
".git/objects/9a/fabeea8bcb7d43531f3bd1666950387e972440": "85ddaecf19c2379f28d14715200f856c",
".git/objects/9b/7107af3e50e8493125dbcfb4a134418eef8093": "9085718cc30a674aaabdd8a07ebe946a",
".git/objects/9b/d3accc7e6a1485f4b1ddfbeeaae04e67e121d8": "784f8e1966649133f308f05f2d98214f",
".git/objects/9d/a32cc64453a5a0ffab2041aaec7fd157c28022": "a3f5ec1be3cdac4892e565b0fc60cb0d",
".git/objects/9f/093451d6d9d12a721b7459b7c11724c8dcacda": "90ea391d5b0b38c9a9973a8f3f1549e0",
".git/objects/a1/69552a4d071fac3fefb5f90808a46050b54b18": "2ce41e3661cf1ceac666efc5d960ecb4",
".git/objects/af/60f4b57bf3192c5a06eba2e12903da7a6466f9": "23dc32d07f4666ba69493c6a1eb577e4",
".git/objects/b7/49bfef07473333cf1dd31e9eed89862a5d52aa": "36b4020dca303986cad10924774fb5dc",
".git/objects/b9/2a0d854da9a8f73216c4a0ef07a0f0a44e4373": "f62d1eb7f51165e2a6d2ef1921f976f3",
".git/objects/b9/6a5236065a6c0fb7193cb2bb2f538b2d7b4788": "4227e5e94459652d40710ef438055fe5",
".git/objects/be/3363c8501a5884d0f1a6ab21852928ccc80807": "9fbd5517c393fafe7efbc25360fdd9f4",
".git/objects/be/a7fc2ab369949f92f790a8784f1f0e57364f3f": "0afc4ff68751cec86d8174721735c89d",
".git/objects/c0/13d1f78c24365ca7684642a3a887717517ed43": "48f06fd541f7e30eea5b910c7f7e4ccf",
".git/objects/c8/08fb85f7e1f0bf2055866aed144791a1409207": "92cdd8b3553e66b1f3185e40eb77684e",
".git/objects/d0/c31d8d9e5920aea6ff7b1cc11b0c1ed8be9206": "a2315cf6b6ea62fa4a74d5280d7c625a",
".git/objects/d3/8d1d7497b6cddc8025b87ee4bad089d0190651": "47b7dc961b30d33fce3ce8a9a668afea",
".git/objects/d4/16a7b7bedda9306b35f6aa95b8ed9ab1281749": "6425799b768854be36615a5f7c59c383",
".git/objects/d4/3532a2348cc9c26053ddb5802f0e5d4b8abc05": "3dad9b209346b1723bb2cc68e7e42a44",
".git/objects/d6/9c56691fbdb0b7efa65097c7cc1edac12a6d3e": "868ce37a3a78b0606713733248a2f579",
".git/objects/d7/7cfefdbe249b8bf90ce8244ed8fc1732fe8f73": "9c0876641083076714600718b0dab097",
".git/objects/d7/db0dd99375dc256f9074ec60bad0a6f1ca570b": "b6446dece20559eac935fa5c66e2b5b4",
".git/objects/d8/30ea7041fd4fc5d036758d33f08b03df58930b": "a2604903b681f8235794708b8fcdb28a",
".git/objects/db/ee3f609db5ad91ff9d57a7c15f4b373f56e2b5": "06af2e645101b436dda18ef228cc30f0",
".git/objects/dc/11fdb45a686de35a7f8c24f3ac5f134761b8a9": "761c08dfe3c67fe7f31a98f6e2be3c9c",
".git/objects/e0/7ac7b837115a3d31ed52874a73bd277791e6bf": "74ebcb23eb10724ed101c9ff99cfa39f",
".git/objects/e9/94225c71c957162e2dcc06abe8295e482f93a2": "2eed33506ed70a5848a0b06f5b754f2c",
".git/objects/eb/9b4d76e525556d5d89141648c724331630325d": "37c0954235cbe27c4d93e74fe9a578ef",
".git/objects/f2/04823a42f2d890f945f70d88b8e2d921c6ae26": "6b47f314ffc35cf6a1ced3208ecc857d",
".git/objects/f2/c9e97c91d0ca32002d6eba53cf1981031047bb": "05d147ca28fabf58f251c18d62f64056",
".git/objects/f5/72b90ef57ee79b82dd846c6871359a7cb10404": "e68f5265f0bb82d792ff536dcb99d803",
".git/objects/f5/f13a9b051d13920bf87dc5ef630fa498414171": "323ccbc9ef2368e4fa362fff439632b4",
".git/objects/f7/99c02dff1eed73d60d0bb02606ca9a28a9d67a": "900df2aeb2123cd55cd24e9e2cf4a30f",
".git/refs/heads/main": "d3c9f5f16efe57916316c19540c70873",
".git/refs/remotes/origin/HEAD": "98b16e0b650190870f1b40bc8f4aec4e",
".git/refs/remotes/origin/main": "125779949071bbf40535b77f313145c3",
"assets/AssetManifest.bin": "1cb580e4c369ac0c742fab8dac133934",
"assets/AssetManifest.bin.json": "acef834875957b2f53523d819dccc91b",
"assets/AssetManifest.json": "529416cd6054f65971f0f7c6ba6ec1d6",
"assets/assets/images/bscsimage.jpeg": "1d60e4cf0de994976d318f232419c116",
"assets/assets/images/clippath.png": "057a52437a4a86184282fc85512af74f",
"assets/assets/images/Clogo.png": "51ba2a4a133a7262370040edf6e611ee",
"assets/assets/images/dart.png": "a15ec95517e5e4c253f76ddd62705baa",
"assets/assets/images/db.png": "6d12e8036a2e8520d77a4981ebb8cb2e",
"assets/assets/images/dsa.png": "495e5db24c4886fc2ec12b1a6d2c59aa",
"assets/assets/images/fiverlogo.png": "dc8f9ffe33bd81f6c219ef88fbf02bbf",
"assets/assets/images/flutter.png": "ce284bd88460d7186590e6d30557ceae",
"assets/assets/images/getintouch.png": "aabddb3053a59e9e74a9c3fc66e2da95",
"assets/assets/images/githublogo.png": "4482d95558501964d5c65b56489f59bc",
"assets/assets/images/icsimage.jpeg": "9caa3261d96b822c0cb65c11de4ffc81",
"assets/assets/images/linkedinlogo.png": "24ed61fe2990edac85496495f90dc96d",
"assets/assets/images/loginscreen.png": "0c757e9afa155f255366a7349d93c5e5",
"assets/assets/images/matricimage.jpg": "c8fe60b75fd8ea596c32b65c38acd10e",
"assets/assets/images/messengerui.png": "764a9bb5ad7ef364d377e268f3db58f0",
"assets/assets/images/oop.png": "7a2e52f5325f7c28326cd54d35720eae",
"assets/assets/images/os.png": "6e5ff27a5234bfd8849958c6bcde6f62",
"assets/assets/images/portfolio.png": "c3ba47efea806bd7fd36006c24735464",
"assets/assets/images/portfolioui.png": "6d6cb68c3cb7addf6fc59740d4f5748b",
"assets/assets/images/pyhton.png": "3e3abc03a2f623308abe6da62049a0e2",
"assets/assets/images/todoApp.jpg": "c1e54ed9a1141308ed1accbd34d920c8",
"assets/assets/images/upworklogo.png": "d891ce8b18c91ec631d28c9834cb48de",
"assets/assets/images/whatsapp.png": "4e05f7bb407f12a89e5c5b0a862ce68e",
"assets/assets/images/whatsappui.png": "c2894e3aece0eea012385fccf3f96698",
"assets/FontManifest.json": "dc3d03800ccca4601324923c0b1d6d57",
"assets/fonts/MaterialIcons-Regular.otf": "725e8e505cd015293224e5045eaba2b5",
"assets/NOTICES": "35199e35f21d03167c23ab1867f76c96",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"canvaskit/canvaskit.js": "728b2d477d9b8c14593d4f9b82b484f3",
"canvaskit/canvaskit.js.symbols": "bdcd3835edf8586b6d6edfce8749fb77",
"canvaskit/canvaskit.wasm": "7a3f4ae7d65fc1de6a6e7ddd3224bc93",
"canvaskit/chromium/canvaskit.js": "8191e843020c832c9cf8852a4b909d4c",
"canvaskit/chromium/canvaskit.js.symbols": "b61b5f4673c9698029fa0a746a9ad581",
"canvaskit/chromium/canvaskit.wasm": "f504de372e31c8031018a9ec0a9ef5f0",
"canvaskit/skwasm.js": "ea559890a088fe28b4ddf70e17e60052",
"canvaskit/skwasm.js.symbols": "e72c79950c8a8483d826a7f0560573a1",
"canvaskit/skwasm.wasm": "39dd80367a4e71582d234948adc521c0",
"favicon.png": "5dcef449791fa27946b3d35ad8803796",
"flutter.js": "83d881c1dbb6d6bcd6b42e274605b69c",
"flutter_bootstrap.js": "098a9d76a08907ca34339d357c729f2b",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"index.html": "01bccb91c85fea9fd3bc5c99d62bf632",
"/": "01bccb91c85fea9fd3bc5c99d62bf632",
"main.dart.js": "1ab910b7be6fe0bf5324fa0f26e367e9",
"manifest.json": "1c5fd603809cc1557a783b61ef51a666",
"version.json": "e12d16673f638ed170a5f83edf27c036"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
