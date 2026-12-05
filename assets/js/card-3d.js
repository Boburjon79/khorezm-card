import * as THREE from "three";

const stage = document.querySelector("#card-stage");
const canvas = document.querySelector("#metal-card-canvas");
const loading = document.querySelector("#stage-loading");
const resetButton = document.querySelector("#reset-card-view");

if (stage && canvas) {
  try {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: window.devicePixelRatio <= 1.5,
      powerPreference: "low-power",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const scene = new THREE.Scene();
    scene.background = null;
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 50);
    camera.position.set(0, 0, 7.1);

    function makeEnvironment() {
      const image = document.createElement("canvas");
      image.width = 1024;
      image.height = 512;
      const context = image.getContext("2d");
      context.fillStyle = "#111518";
      context.fillRect(0, 0, image.width, image.height);
      const bands = [
        ["#252a2e", 0, 54, 1024, 68],
        ["#c1a16c", 125, 150, 380, 15],
        ["#eff0ea", 580, 98, 250, 23],
        ["#515b63", 220, 288, 180, 44],
        ["#9d7c4b", 690, 360, 250, 17],
        ["#333a40", 0, 424, 1024, 40],
      ];
      bands.forEach(([color, x, y, width, height]) => {
        const gradient = context.createLinearGradient(x, y, x + width, y + height);
        gradient.addColorStop(0, "rgba(0,0,0,0)");
        gradient.addColorStop(0.35, color);
        gradient.addColorStop(0.7, color);
        gradient.addColorStop(1, "rgba(0,0,0,0)");
        context.fillStyle = gradient;
        context.fillRect(x, y, width, height);
      });
      const texture = new THREE.CanvasTexture(image);
      texture.mapping = THREE.EquirectangularReflectionMapping;
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.needsUpdate = true;
      return texture;
    }

    scene.environment = makeEnvironment();
    scene.add(new THREE.HemisphereLight(0xdde4e8, 0x21180d, 1.55));

    const keyLight = new THREE.DirectionalLight(0xfff1d4, 3.4);
    keyLight.position.set(-3.5, 4.5, 6);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(512, 512);
    keyLight.shadow.camera.left = -4;
    keyLight.shadow.camera.right = 4;
    keyLight.shadow.camera.top = 4;
    keyLight.shadow.camera.bottom = -4;
    keyLight.shadow.bias = -0.0002;
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x9aa9b3, 28, 10);
    rimLight.position.set(3.8, 1.8, 3.3);
    scene.add(rimLight);

    const warmLight = new THREE.PointLight(0xc99b54, 16, 9);
    warmLight.position.set(-2.8, -2.6, 2.8);
    scene.add(warmLight);

    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(5.6, 4),
      new THREE.ShadowMaterial({ opacity: 0.2 }),
    );
    shadowPlane.position.z = -0.13;
    shadowPlane.receiveShadow = true;
    scene.add(shadowPlane);

    const cardRoot = new THREE.Group();
    scene.add(cardRoot);

    const cardWidth = 3.55;
    const cardHeight = cardWidth / 1.586;
    const cardDepth = 0.055;

    function roundedCardShape(width, height, radius) {
      const left = -width / 2;
      const bottom = -height / 2;
      const right = width / 2;
      const top = height / 2;
      const shape = new THREE.Shape();
      shape.moveTo(left + radius, bottom);
      shape.lineTo(right - radius, bottom);
      shape.quadraticCurveTo(right, bottom, right, bottom + radius);
      shape.lineTo(right, top - radius);
      shape.quadraticCurveTo(right, top, right - radius, top);
      shape.lineTo(left + radius, top);
      shape.quadraticCurveTo(left, top, left, top - radius);
      shape.lineTo(left, bottom + radius);
      shape.quadraticCurveTo(left, bottom, left + radius, bottom);
      return shape;
    }

    const bodyGeometry = new THREE.ExtrudeGeometry(
      roundedCardShape(cardWidth, cardHeight, 0.12),
      {
        depth: cardDepth,
        bevelEnabled: true,
        bevelSegments: 4,
        steps: 1,
        bevelSize: 0.018,
        bevelThickness: 0.014,
        curveSegments: 12,
      },
    );
    bodyGeometry.translate(0, 0, -cardDepth / 2);
    const bodyMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x41474d,
      metalness: 0.92,
      roughness: 0.24,
      clearcoat: 0.8,
      clearcoatRoughness: 0.22,
      envMapIntensity: 1.25,
    });
    const cardBody = new THREE.Mesh(bodyGeometry, bodyMaterial);
    cardBody.castShadow = true;
    cardBody.receiveShadow = true;
    cardRoot.add(cardBody);

    const faceCanvas = document.createElement("canvas");
    faceCanvas.width = 1200;
    faceCanvas.height = 756;
    const faceContext = faceCanvas.getContext("2d");
    const faceGeometry = new THREE.PlaneGeometry(cardWidth - 0.035, cardHeight - 0.035);
    const faceMaterial = new THREE.MeshPhysicalMaterial({
      transparent: true,
      metalness: 0.63,
      roughness: 0.29,
      clearcoat: 0.65,
      clearcoatRoughness: 0.25,
      envMapIntensity: 1.2,
      side: THREE.DoubleSide,
    });

    const faceFront = new THREE.Mesh(faceGeometry, faceMaterial);
    faceFront.position.z = cardDepth / 2 + 0.004;
    cardRoot.add(faceFront);

    const backCanvas = document.createElement("canvas");
    backCanvas.width = 1200;
    backCanvas.height = 756;
    const backContext = backCanvas.getContext("2d");
    const backMaterial = faceMaterial.clone();
    const faceBack = new THREE.Mesh(faceGeometry, backMaterial);
    faceBack.position.z = -cardDepth / 2 - 0.004;
    faceBack.rotation.y = Math.PI;
    cardRoot.add(faceBack);

    const finishes = {
      black: { name: "Black Titanium", base: "#2b3035", light: "#596168", dark: "#15191d", ink: "#eee9dc", accent: "#cfad70", body: 0x3f464d },
      gold: { name: "Gold Edition", base: "#b99053", light: "#efd79b", dark: "#806034", ink: "#2c2418", accent: "#5d4728", body: 0xc29c60 },
      silver: { name: "Silver Edition", base: "#aeb6bc", light: "#eef0ef", dark: "#78838c", ink: "#252b2f", accent: "#59636a", body: 0xb2bbc1 },
      carbon: { name: "Carbon Edition", base: "#33383b", light: "#636a6c", dark: "#191d20", ink: "#e7e5dd", accent: "#d0ad6d", body: 0x3d4244 },
    };

    function drawFace(context, finish, isBack) {
      const colors = finishes[finish];
      const width = faceCanvas.width;
      const height = faceCanvas.height;
      context.clearRect(0, 0, width, height);

      context.save();
      context.beginPath();
      context.roundRect(4, 4, width - 8, height - 8, 48);
      context.clip();

      const base = context.createLinearGradient(0, 0, width, height);
      base.addColorStop(0, colors.light);
      base.addColorStop(0.48, colors.base);
      base.addColorStop(1, colors.dark);
      context.fillStyle = base;
      context.fillRect(0, 0, width, height);

      const sheen = context.createLinearGradient(0, 0, width, height);
      sheen.addColorStop(0, "rgba(255,255,255,.24)");
      sheen.addColorStop(0.28, "rgba(255,255,255,0)");
      sheen.addColorStop(0.72, "rgba(0,0,0,.04)");
      sheen.addColorStop(1, "rgba(255,255,255,.16)");
      context.fillStyle = sheen;
      context.fillRect(0, 0, width, height);

      context.strokeStyle = colors.ink;
      context.globalAlpha = finish === "carbon" ? 0.12 : 0.1;
      context.lineWidth = 2;
      for (let i = -height; i < width + height; i += 42) {
        context.beginPath();
        context.moveTo(i, 0);
        context.lineTo(i - height, height);
        context.stroke();
      }
      context.globalAlpha = 1;

      context.strokeStyle = colors.accent;
      context.globalAlpha = 0.58;
      context.lineWidth = 2;
      for (let i = 0; i < 5; i += 1) {
        const inset = 72 + i * 18;
        context.strokeRect(inset, inset, width - inset * 2, height - inset * 2);
      }
      context.globalAlpha = 1;

      if (isBack) {
        context.fillStyle = colors.ink;
        context.textAlign = "left";
        context.font = "600 42px Arial, sans-serif";
        context.fillText("KHOREZM CARD", 92, 185);
        context.strokeStyle = colors.accent;
        context.lineWidth = 3;
        context.beginPath();
        context.moveTo(92, 218);
        context.lineTo(width - 92, 218);
        context.stroke();
        context.font = "500 28px Arial, sans-serif";
        context.fillText("VISUAL PRODUCT SAMPLE", 92, 306);
        context.font = "400 25px Arial, sans-serif";
        context.fillText("NOT A PAYMENT CARD", 92, 355);
        context.font = "600 35px Arial, sans-serif";
        context.fillText("4826 1930 7754 2061", 92, 445);
        context.font = "500 22px Arial, sans-serif";
        context.fillText("SAMPLE NUMBER · NOT VALID", 92, 493);
        context.font = "600 20px Arial, sans-serif";
        context.textAlign = "right";
        context.fillText("DEMO ONLY", width - 90, height - 84);
      } else {
        context.fillStyle = colors.ink;
        context.textAlign = "left";
        context.font = "700 42px Arial, sans-serif";
        context.letterSpacing = "7px";
        context.fillText("KHOREZM", 94, 116);
        context.fillStyle = colors.accent;
        context.font = "700 26px Arial, sans-serif";
        context.fillText("CARD", 96, 154);
        context.letterSpacing = "0px";

        const chipX = 104;
        const chipY = 292;
        const chipW = 156;
        const chipH = 112;
        context.fillStyle = "rgba(218, 197, 151, .52)";
        context.strokeStyle = colors.ink;
        context.lineWidth = 3;
        context.beginPath();
        context.roundRect(chipX, chipY, chipW, chipH, 14);
        context.fill();
        context.stroke();
        context.beginPath();
        context.moveTo(chipX + chipW / 2, chipY + 4);
        context.lineTo(chipX + chipW / 2, chipY + chipH - 4);
        context.moveTo(chipX + 4, chipY + chipH / 2);
        context.lineTo(chipX + chipW - 4, chipY + chipH / 2);
        context.stroke();

        context.fillStyle = colors.ink;
        context.font = "500 31px Arial, sans-serif";
        context.font = "600 28px Arial, sans-serif";
        context.fillText("QADAMBOYEV BOBURJON", 96, 488);
        context.font = "500 20px Arial, sans-serif";
        context.fillStyle = colors.accent;
        context.fillText("VISUAL SAMPLE · NOT A PAYMENT CARD", 98, 540);
        context.textAlign = "right";
        context.fillStyle = colors.ink;
        context.font = "700 27px Arial, sans-serif";
        context.fillText("KH", width - 92, height - 82);
      }

      context.restore();
      context.strokeStyle = "rgba(255,255,255,.45)";
      context.lineWidth = 3;
      context.beginPath();
      context.roundRect(5, 5, width - 10, height - 10, 48);
      context.stroke();
    }

    function makeFaceTexture(context) {
      const texture = new THREE.CanvasTexture(context.canvas);
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 4);
      texture.needsUpdate = true;
      return texture;
    }

    function setFinish(finish) {
      if (!finishes[finish]) return;
      drawFace(faceContext, finish, false);
      drawFace(backContext, finish, true);
      if (faceMaterial.map) faceMaterial.map.dispose();
      if (backMaterial.map) backMaterial.map.dispose();
      faceMaterial.map = makeFaceTexture(faceContext);
      backMaterial.map = makeFaceTexture(backContext);
      faceMaterial.needsUpdate = true;
      backMaterial.needsUpdate = true;
      bodyMaterial.color.setHex(finishes[finish].body);
      stage.dataset.finish = finish;
      renderer.render(scene, camera);
    }

    let dragging = false;
    let previousX = 0;
    let previousY = 0;
    let velocityX = 0;
    let velocityY = 0;
    let animationFrame = 0;
    let resetting = false;
    const resetRotation = { x: -0.16, y: -0.52, z: 0.02 };

    cardRoot.rotation.set(resetRotation.x, resetRotation.y, resetRotation.z);

    function render() {
      renderer.render(scene, camera);
    }

    function animate() {
      animationFrame = 0;
      if (dragging) return;

      if (resetting) {
        cardRoot.rotation.x += (resetRotation.x - cardRoot.rotation.x) * 0.12;
        cardRoot.rotation.y += (resetRotation.y - cardRoot.rotation.y) * 0.12;
        cardRoot.rotation.z += (resetRotation.z - cardRoot.rotation.z) * 0.12;
        const remaining = Math.abs(resetRotation.x - cardRoot.rotation.x)
          + Math.abs(resetRotation.y - cardRoot.rotation.y)
          + Math.abs(resetRotation.z - cardRoot.rotation.z);
        render();
        if (remaining < 0.002) {
          cardRoot.rotation.set(resetRotation.x, resetRotation.y, resetRotation.z);
          resetting = false;
          render();
        } else {
          animationFrame = requestAnimationFrame(animate);
        }
        return;
      }

      if (Math.abs(velocityX) + Math.abs(velocityY) < 0.001) {
        velocityX = 0;
        velocityY = 0;
        render();
        return;
      }

      cardRoot.rotation.y += velocityX;
      cardRoot.rotation.x += velocityY;
      velocityX *= 0.94;
      velocityY *= 0.94;
      render();
      animationFrame = requestAnimationFrame(animate);
    }

    function scheduleAnimation() {
      if (!animationFrame) animationFrame = requestAnimationFrame(animate);
    }

    canvas.addEventListener("pointerdown", (event) => {
      dragging = true;
      resetting = false;
      velocityX = 0;
      velocityY = 0;
      previousX = event.clientX;
      previousY = event.clientY;
      canvas.setPointerCapture(event.pointerId);
    });

    canvas.addEventListener("pointermove", (event) => {
      if (!dragging) return;
      const bounds = canvas.getBoundingClientRect();
      const deltaX = event.clientX - previousX;
      const deltaY = event.clientY - previousY;
      previousX = event.clientX;
      previousY = event.clientY;
      velocityX = deltaX / Math.max(bounds.width, 1) * Math.PI * 2;
      velocityY = deltaY / Math.max(bounds.height, 1) * Math.PI * 2;
      cardRoot.rotation.y += velocityX;
      cardRoot.rotation.x += velocityY;
      render();
    });

    function stopDragging() {
      if (!dragging) return;
      dragging = false;
      if (!prefersReducedMotion) scheduleAnimation();
    }

    canvas.addEventListener("pointerup", stopDragging);
    canvas.addEventListener("pointercancel", stopDragging);
    canvas.addEventListener("lostpointercapture", stopDragging);

    if (resetButton) {
      resetButton.addEventListener("click", () => {
        velocityX = 0;
        velocityY = 0;
        if (prefersReducedMotion) {
          cardRoot.rotation.set(resetRotation.x, resetRotation.y, resetRotation.z);
          resetting = false;
          render();
        } else {
          resetting = true;
          scheduleAnimation();
        }
      });
    }

    window.addEventListener("khorezm:finishchange", (event) => {
      setFinish(event.detail && event.detail.finish);
    });

      const handleResize = () => {
      const bounds = stage.getBoundingClientRect();
      const width = Math.max(1, Math.round(bounds.width));
      const height = Math.max(1, Math.round(bounds.height));
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.position.z = width < 520 ? 7.8 : 7.1;
      camera.updateProjectionMatrix();
      render();
      };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(stage);
    handleResize();

    setFinish(stage.dataset.finish || "black");
    stage.classList.add("is-ready");
    if (loading) loading.textContent = "";
  } catch (error) {
    if (loading) loading.textContent = "3D animatsiya ochilmadi — karta maketi ko‘rsatilmoqda.";
    stage.classList.add("has-fallback");
    console.error("3D card could not be initialized.", error);
  }
}
