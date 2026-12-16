let unityInstance = null;
let unityLoaderPromise = null;

const canvas = document.getElementById("unity-canvas");
const gameContainer = document.querySelector(".Game");
const startButton = document.getElementById("unity-start-button");
const statusMessage = document.getElementById("unity-status");
const loadingBar = document.getElementById("unity-loading-bar");
const progressBarFull = document.getElementById("unity-progress-bar-full");
const warningBanner = document.getElementById("unity-warning");
const trailerButton = document.getElementById("trailer-button");
const trailerStatus = document.getElementById("trailer-status");

function unityShowBanner(message, type) {
  const banner = document.createElement("div");
  banner.textContent = message;
  banner.className = `unity-banner unity-banner-${type || "warning"}`;
  warningBanner.replaceChildren(banner);

  if (type !== "error") {
    window.setTimeout(() => {
      if (banner.parentNode === warningBanner) {
        warningBanner.replaceChildren();
      }
    }, 5000);
  }
}

function loadUnityLoader() {
  if (!unityLoaderPromise) {
    unityLoaderPromise = new Promise((resolve, reject) => {
      const loader = document.createElement("script");
      loader.src = "./Build/MathEscapeRoom.loader.js";
      loader.onload = resolve;
      loader.onerror = () => {
        loader.remove();
        reject(new Error("Could not load the Unity game loader."));
      };
      document.body.appendChild(loader);
    }).catch((error) => {
      unityLoaderPromise = null;
      throw error;
    });
  }

  return unityLoaderPromise;
}

async function startGame() {
  if (unityInstance || startButton.disabled) {
    return;
  }

  startButton.disabled = true;
  startButton.textContent = "Loading game...";
  canvas.hidden = false;
  gameContainer.classList.add("is-loading");
  loadingBar.style.display = "block";
  statusMessage.textContent = "Loading the game. This may take a few minutes on a slow connection.";

  try {
    await loadUnityLoader();
    unityInstance = await createUnityInstance(
      canvas,
      {
        dataUrl: "./Build/MathEscapeRoom.data",
        frameworkUrl: "./Build/MathEscapeRoom.framework.js",
        codeUrl: "./Build/MathEscapeRoom.wasm",
        streamingAssetsUrl: "./StreamingAssets",
        companyName: "P-Seminar EscapeRooms",
        productName: "EscapeRoom",
        productVersion: "1.0",
        showBanner: unityShowBanner,
      },
      (progress) => {
        progressBarFull.style.width = `${100 * progress}%`;
      },
    );

    gameContainer.classList.remove("is-loading");
    gameContainer.classList.add("is-ready");
    loadingBar.style.display = "none";
    startButton.hidden = true;
    statusMessage.textContent = "Game loaded.";
  } catch (error) {
    console.error("Unable to start the Unity game:", error);
    loadingBar.style.display = "none";
    startButton.disabled = false;
    startButton.textContent = "Try loading the game again";
    statusMessage.textContent =
      "The game could not be loaded. Check your connection and try again.";
  }
}

startButton.addEventListener("click", startGame);

trailerButton.addEventListener("click", async () => {
  const video = document.getElementById("gameplay");
  video.src = "Video/Trailer.mp4";
  video.load();
  trailerButton.disabled = true;
  trailerStatus.textContent = "Loading the full trailer (83 MB)...";

  try {
    await video.play();
    trailerStatus.textContent = "Playing the full trailer.";
  } catch (error) {
    console.error("Unable to play the trailer:", error);
    trailerButton.disabled = false;
    trailerStatus.textContent = "The trailer could not be played.";
  }
});

function openTopic(evt, Name,icon) {
  var i, x, tablinks;
  x = document.getElementsByClassName("Topic");
  for (i = 0; i < x.length; i++) {
    x[i].style.display = "none";
  }
  tablinks = document.getElementsByClassName("tablink");
  var iconID = document.getElementsByClassName("icon");
  for (i = 0; i < x.length; i++) {
    tablinks[i].className = tablinks[i].className.replace(" current", "");
    iconID[i].className = iconID[i].className.replace("1 now", "2");
  }
  document.getElementById(Name).style.display = "block";
  evt.currentTarget.className += " current";
  document.getElementById(icon).className += "1 now";
}

function OpenEdge() {
  let URL = "https://hans-sachs-gymnasium.com/mathescape/index.html";
  if (navigator.userAgent.indexOf("Edg") != -1) {
    window.location = "index.html";
  }else {
    window.open("microsoft-edge:"+URL);
  }
}

function toggleFullscreen() {
  if (unityInstance) {
    unityInstance.SetFullscreen(1);
  } else {
    console.warn("Unity instance not ready yet!");
  }
}
