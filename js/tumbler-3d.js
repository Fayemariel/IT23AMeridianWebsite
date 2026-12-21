/* Meridian 3D tumbler viewer. Add to the product page, after script.js:
   <script src="tumbler-3d.js" defer></script>
   It replaces only the product drawing (.stage) or home photo (.hero-art).
   If 3D fails, the original stays. */
(() => {
  const stage = document.querySelector('.stage, .hero-art');
  if (!stage) return;
  const flat = stage.querySelector('.tumbler, .photo-frame');

  const CREAM = '#DBC8AF'; // oat, the default color
  const LOGO_INK = '#8E3B2A'; // logo color on oat
  const CDN = 'https://cdn.jsdelivr.net/npm/three@0.170.0';

  // Load three.js only when the stage is close to the screen
  const near = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    near.disconnect();
    start().catch(err => console.warn('3D viewer unavailable', err));
  }, { rootMargin: '300px' });
  near.observe(stage);

  async function start() {
    const [THREE, { OrbitControls }, { RoomEnvironment }] = await Promise.all([
      import(`${CDN}/+esm`),
      import(`${CDN}/examples/jsm/controls/OrbitControls.js/+esm`),
      import(`${CDN}/examples/jsm/environments/RoomEnvironment.js/+esm`)
    ]);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });

    const style = document.createElement('style');
    style.textContent = `
      .v3d{position:relative;height:clamp(360px,65vh,540px)}
      .v3d canvas{display:block;width:100%;height:100%;cursor:grab}
      .v3d canvas:active{cursor:grabbing}
      .v3d-hint{text-align:center;font-size:.9rem;color:var(--muted);margin:.4rem auto .8rem}
      .v3d-bar{display:flex;gap:.6rem;justify-content:center;flex-wrap:wrap}
      .v3d-bar .btn{font-size:.9rem;padding:.6rem 1.2rem}
      .hero-art.has-3d{max-width:440px}
      .has-3d .v3d{height:clamp(460px,82vh,700px)}
      .has-3d .float{animation:none}
      .v3d-colors{display:flex;gap:.7rem;justify-content:center;margin-bottom:.4rem}
      .v3d-sw{width:40px;height:40px;border-radius:50%;border:2px solid transparent;padding:3px;background:none;cursor:pointer}
      .v3d-sw span{display:block;width:100%;height:100%;border-radius:50%;box-shadow:0 0 0 1px rgba(59,42,55,.25)}
      .v3d-sw[aria-pressed="true"]{border-color:var(--ink)}
      .v3d-name{display:block;text-align:center;font-size:.95rem;font-weight:500;margin-bottom:.8rem}`;
    document.head.append(style);

    const root = document.createElement('div');
    root.innerHTML = `<div class="v3d"></div>
      <p class="v3d-hint">Drag to rotate. Pinch or Ctrl + scroll to zoom.</p>
      <div class="v3d-colors" role="group" aria-label="Tumbler color"></div>
      <output class="v3d-name" aria-live="polite">Oat</output>
      <div class="v3d-bar">
        <button type="button" class="btn" data-lid>Remove Lid</button>
        <button type="button" class="btn ghost" data-reset>Reset View</button>
      </div>`;
    stage.prepend(root);
    stage.classList.add('has-3d'); // stops the float so dragging feels steady
    const box = root.firstElementChild;

    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.NeutralToneMapping;
    renderer.domElement.setAttribute('aria-label', '3D model of the Meridian tumbler');
    box.append(renderer.domElement);

    const scene = new THREE.Scene();
    scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environmentIntensity = 0.7;
    const sun = new THREE.DirectionalLight(0xfff4e8, 1.6);
    sun.position.set(2, 12, 4);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    Object.assign(sun.shadow.camera, { left: -4, right: 4, top: 9, bottom: -4 });
    sun.shadow.bias = -0.0005;
    sun.shadow.normalBias = 0.02;
    scene.add(sun);

    // Fine grain for the matte powder coat
    const grain = document.createElement('canvas');
    grain.width = grain.height = 128;
    const g = grain.getContext('2d');
    for (let x = 0; x < 128; x++) for (let y = 0; y < 128; y++) {
      const v = 100 + Math.random() * 80;
      g.fillStyle = `rgb(${v},${v},${v})`;
      g.fillRect(x, y, 1, 1);
    }
    const bump = new THREE.CanvasTexture(grain);
    bump.wrapS = bump.wrapT = THREE.RepeatWrapping;
    bump.repeat.set(8, 4);

    const matte = color => new THREE.MeshStandardMaterial({ color, roughness: 0.78, bumpMap: bump, bumpScale: 0.6 });
    const upper = matte(CREAM), lower = matte(CREAM), lidMat = matte(CREAM);
    const steel = new THREE.MeshStandardMaterial({ color: '#c9cbcc', metalness: 1, roughness: 0.34, side: THREE.DoubleSide });

    const tumbler = new THREE.Group();
    scene.add(tumbler);
    const add = (geo, mat, parent = tumbler) => {
      const m = new THREE.Mesh(geo, mat);
      m.castShadow = m.receiveShadow = true;
      parent.add(m);
      return m;
    };
    const lathe = (pts, mat) => add(new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(...p)), 96), mat);

    // Shape measured from the product photo (1 unit = 220 photo pixels)
    // Hollow body: tapered base, stepped shoulder, rim, inner wall and floor
    lathe([[0,0],[.63,0],[.69,.02],[.72,.09],[.78,2.0],[.80,2.08]], lower);
    lathe([[.80,2.08],[.90,2.27],[.94,2.38],[.955,2.52],[.955,5.15]], upper);
    lathe([[.955,5.15],[.945,5.195],[.915,5.215],[.885,5.195],[.875,5.15]], steel);
    lathe([[.875,5.15],[.875,2.52],[.86,2.40],[.82,2.29],[.72,2.10],[.70,2.0],[.65,.24],[.62,.17],[.56,.15],[0,.15]], steel);

    // Squared-off handle with rounded corners, on the left as photographed
    const V = (x, y) => new THREE.Vector3(x, y, 0);
    const path = new THREE.CurvePath();
    path.add(new THREE.LineCurve3(V(-.9,4.85), V(-1.25,4.85)));
    path.add(new THREE.QuadraticBezierCurve3(V(-1.25,4.85), V(-1.63,4.85), V(-1.63,4.47)));
    path.add(new THREE.LineCurve3(V(-1.63,4.47), V(-1.63,3.32)));
    path.add(new THREE.QuadraticBezierCurve3(V(-1.63,3.32), V(-1.63,2.96), V(-1.25,2.93)));
    path.add(new THREE.LineCurve3(V(-1.25,2.93), V(-.9,2.86)));
    const handle = new THREE.TubeGeometry(path, 160, .175, 24);
    handle.scale(1, 1, .85);
    add(handle, upper);

    // Flat lid, dark seal line and straw lift off together
    const lid = new THREE.Group();
    tumbler.add(lid);
    lathe([[0,5.235],[.93,5.235],[.955,5.255],[.955,5.43],[.945,5.455],[.92,5.465],[0,5.465]], lidMat);
    lid.add(tumbler.children[tumbler.children.length - 1]);
    add(new THREE.CylinderGeometry(.915, .915, .03, 96), new THREE.MeshStandardMaterial({ color: '#6b5432', roughness: .7 }), lid).position.y = 5.222;
    const strawMat = new THREE.MeshStandardMaterial({ color: CREAM, roughness: .7, side: THREE.DoubleSide });
    add(new THREE.CylinderGeometry(.107, .107, 6.4, 32, 1, true), strawMat, lid).position.y = 3.53;
    const tip = add(new THREE.TorusGeometry(.092, .015, 12, 32), strawMat, lid);
    tip.rotation.x = Math.PI / 2;
    tip.position.y = 6.73;

    // Meridian logo (vector path, no image file needed) printed on the front of the body
    const label = document.createElement('canvas');
    label.width = 1024; label.height = 454;
    const l = label.getContext('2d');
    const logoTex = new THREE.CanvasTexture(label);
    logoTex.colorSpace = THREE.SRGBColorSpace;
    logoTex.anisotropy = 8;
    const LOGO_PATH = new Path2D('M500 333 496 335 493 338 492 341 492 351 493 352 493 452 497 458 501 460 508 460 514 455 515 452 515 356 516 355 516 345 515 344 515 340 511 335 506 333ZM724 332 717 337 715 342 715 396 716 397 716 407 715 408 715 450 717 456 720 459 730 460 735 456 737 449 737 418 736 417 737 340 733 334 728 332ZM464 334 457 331 445 331 444 332 440 332 434 334 421 342 416 342 408 335 404 335 403 334 402 335 398 335 393 339 392 341 392 396 391 397 391 401 392 402 392 421 391 422 391 450 393 455 396 458 401 460 406 460 410 458 413 452 413 403 414 402 414 398 413 397 413 384 414 383 414 379 417 373 425 363 436 355 439 355 440 354 460 354 463 353 466 350 468 345 467 338ZM283 332 282 333 272 335 258 343 247 354 237 372 236 380 235 381 235 386 234 387 233 406 238 424 247 438 259 450 269 457 271 457 274 459 282 460 283 461 288 461 289 462 311 462 312 461 320 460 330 457 344 449 349 444 351 440 351 435 347 429 343 427 335 427 327 433 309 441 286 440 272 433 263 424 259 416 259 409 263 405 266 404 287 404 288 403 294 403 295 404 298 403 307 403 308 404 352 404 356 402 361 395 360 380 357 370 351 358 346 351 330 338 320 334 312 333 311 332 304 332 303 331ZM260 374 263 369 275 357 280 355 282 353 293 349 304 349 318 354 324 358 337 373 338 379 334 384 329 386 266 386 260 381ZM790 344 778 356 775 363 773 365 773 367 770 373 770 376 768 381 768 386 767 387 767 403 768 404 769 416 780 437 792 449 804 457 822 462 840 462 841 461 848 460 859 455 863 451 870 448 874 449 883 459 892 459 895 457 898 449 898 390 899 389 899 386 898 385 898 341 896 337 891 334 884 334 882 335 876 342 870 343 860 336 852 333 844 332 843 331 837 331 836 330 827 330 826 331 819 331 818 332 810 333 797 339ZM823 351 839 350 846 352 858 358 869 369 875 382 875 392 876 393 875 405 870 420 867 424 857 433 846 438 841 438 840 439 825 439 824 438 820 438 809 433 796 421 790 406 790 403 789 402 789 392 791 387 792 379 795 373 800 366 808 358 817 353ZM7 338 5 344 5 351 6 352 6 452 10 458 12 459 20 459 26 456 29 449 29 383 30 382 30 377 32 371 34 368 46 357 56 353 61 353 62 352 64 353 71 353 80 356 90 365 94 373 94 376 95 377 95 401 96 402 96 446 95 447 96 448 96 453 101 459 110 459 115 455 116 447 117 446 117 380 119 373 123 368 124 365 133 356 141 352 148 351 149 350 158 351 169 356 177 364 180 369 184 379 183 451 185 456 190 460 198 460 204 455 206 450 206 431 205 430 205 390 204 389 203 368 202 367 202 363 200 356 197 351 187 341 175 334 169 332 165 332 164 331 145 331 144 332 139 332 132 334 124 338 113 347 106 347 91 335 80 331 75 331 74 330 58 330 57 331 53 331 47 334 45 334 37 339 34 339 33 340 28 339 19 334 11 334ZM1035 341 1028 336 1021 333 1012 332 1006 330 999 330 998 329 997 330 989 330 988 331 980 332 964 340 956 339 947 334 940 335 936 339 934 345 934 376 935 377 935 436 934 437 934 448 936 454 939 457 945 459 946 458 950 458 954 455 956 450 956 382 960 371 962 368 974 357 985 352 992 351 993 350 1005 351 1018 357 1022 361 1028 370 1031 378 1031 436 1030 437 1030 450 1031 451 1031 454 1035 459 1038 460 1046 460 1051 457 1054 448 1054 439 1053 438 1053 423 1054 422 1054 412 1053 411 1053 375 1049 361 1045 353ZM671 284 661 283 657 285 653 293 653 328 652 329 652 335 648 340 646 341 640 340 634 336 620 332 599 332 598 333 592 333 580 337 570 343 560 353 552 364 549 371 548 379 545 387 544 404 545 405 546 415 548 419 548 422 553 432 559 440 569 450 576 455 597 463 612 463 613 462 624 461 628 459 631 459 644 450 647 450 648 449 654 451 660 457 665 459 669 459 674 455 676 450 676 422 677 421 677 299 676 298 675 289ZM606 352 620 353 633 358 638 362 645 370 651 381 651 385 652 386 652 393 653 394 652 407 648 418 643 425 636 432 625 438 618 440 602 440 595 438 587 434 573 419 568 404 568 386 575 370 583 361 589 357 591 357 596 354 600 354ZM501 283 497 285 492 290 491 300 496 307 499 309 505 310 514 305 517 298 517 295 514 288 510 284ZM725 282 719 285 715 289 713 294 713 299 715 304 721 310 723 311 730 311 735 307 739 300 739 292 737 288 733 284 728 282ZM664 52 656 41 637 23 618 13 612 12 602 8 592 8 591 7 583 7 582 6 567 7 566 8 561 8 560 9 555 9 554 10 546 11 540 13 532 18 525 20 518 19 504 12 492 10 491 9 480 8 479 7 458 7 451 9 444 9 435 12 430 15 428 15 426 17 422 18 412 24 407 28 390 47 382 60 376 77 376 82 375 83 375 138 374 139 374 154 375 155 375 169 380 186 388 200 400 213 412 222 423 228 436 232 442 232 447 228 449 209 450 208 450 199 449 196 445 192 434 188 423 177 418 168 416 162 416 157 415 156 415 151 416 150 416 99 415 98 415 92 416 91 417 83 421 73 429 63 437 56 444 52 458 49 459 48 475 48 478 49 483 54 484 58 473 77 473 80 468 93 467 147 468 148 468 168 472 181 483 200 491 210 501 219 512 226 519 229 531 229 546 221 557 212 565 203 572 192 579 172 578 89 572 73 560 55 560 51 566 46 590 46 600 49 614 57 625 69 632 83 632 157 631 158 631 163 626 174 619 183 612 189 608 191 602 192 599 194 595 200 595 204 594 205 594 226 597 230 599 231 606 231 610 229 614 229 615 228 619 228 625 226 641 217 659 199 667 187 674 168 674 163 675 162 675 117 676 116 675 90 676 89 676 82 672 69ZM521 67 528 67 532 71 540 86 541 94 542 95 542 116 543 117 543 150 542 151 542 159 539 169 532 183 528 186 522 186 517 181 507 163 506 156 505 155 505 105 506 104 506 91 516 71Z');
    let logoInk = LOGO_INK;
    const paintLogo = () => {
      l.setTransform(1, 0, 0, 1, 0, 0);
      l.clearRect(0, 0, label.width, label.height);
      l.setTransform(label.width / 1061, 0, 0, label.height / 470, 0, 0);
      l.fillStyle = logoInk;
      l.fill(LOGO_PATH, 'evenodd');
      logoTex.needsUpdate = true;
    };
    paintLogo();
    // wraps the body like a sticker: 1.08 rad wide, .456 tall, centered on the front
    const logoMesh = add(new THREE.CylinderGeometry(.962, .962, .456, 64, 1, true, -.54, 1.08),
      new THREE.MeshStandardMaterial({ map: logoTex, transparent: true, roughness: .7, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }));
    logoMesh.position.y = 3.95;
    logoMesh.castShadow = false;

    // Soft floor shadow (invisible from underneath, so the base stays viewable)
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(12, 12), new THREE.ShadowMaterial({ opacity: .09 }));
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.01;
    floor.receiveShadow = true;
    scene.add(floor);

    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 50);
    const target = new THREE.Vector3(-0.3, 3.35, 0);

    // Keep the page scrollable: plain mouse-wheel scrolls the page, Ctrl/Cmd + wheel (or a trackpad pinch) zooms.
    // This listener is added before OrbitControls so it can stop the wheel event first.
    renderer.domElement.addEventListener('wheel', e => {
      if (!e.ctrlKey && !e.metaKey) e.stopImmediatePropagation();
    }, { capture: true });

    const controls = new OrbitControls(camera, renderer.domElement);
    Object.assign(controls, { enableDamping: true, dampingFactor: 0.08, enablePan: false, minDistance: 4.5, maxDistance: 22 });
    controls.target.copy(target);
    // Touch: a vertical swipe scrolls the page, a sideways drag rotates, two fingers zoom
    renderer.domElement.style.touchAction = 'pan-y';
    const home = new THREE.Vector3();

    let dirty = true, resetAnim = null, lidT = 0, lidGoal = 0, last = 0;
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

    const resize = () => {
      const w = box.clientWidth, h = box.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      const dist = Math.max(12.4, 6.6 / camera.aspect);
      home.set(target.x, target.y + dist * .08, dist * .997);
      dirty = true;
    };
    resize();
    camera.position.copy(home);
    controls.update();
    new ResizeObserver(resize).observe(box);

    const lidBtn = root.querySelector('[data-lid]');
    lidBtn.onclick = () => {
      lidGoal = lidGoal ? 0 : 1;
      lidBtn.textContent = lidGoal ? 'Replace Lid' : 'Remove Lid';
    };
    root.querySelector('[data-reset]').onclick = () => {
      controls.enableDamping = false; controls.update(); controls.enableDamping = true; // stop any spin
      const from = new THREE.Spherical().setFromVector3(camera.position.clone().sub(target));
      const to = new THREE.Spherical().setFromVector3(home.clone().sub(target));
      const turn = Math.atan2(Math.sin(to.theta - from.theta), Math.cos(to.theta - from.theta));
      resetAnim = { from, to, turn, t: calm ? 1 : 0 };
    };
    controls.addEventListener('start', () => resetAnim = null);

    // Earthy color picker: recolors body, handle, lid and straw
    const swatchBox = root.querySelector('.v3d-colors');
    const colorName = root.querySelector('.v3d-name');
    const press = active => swatchBox.childNodes.forEach(b => b.setAttribute('aria-pressed', b === active));
    [['Oat', CREAM, LOGO_INK], ['Terracotta', '#BC6A48', '#F7ECDD'], ['Olive', '#7B8256', '#F3EBD5'], ['Mocha', '#6E4C3B', '#EBD6B8']]
      .forEach(([name, color, ink], i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'v3d-sw';
        b.title = name;
        b.setAttribute('aria-label', name);
        b.setAttribute('aria-pressed', i === 0);
        b.innerHTML = `<span style="background:${color}"></span>`;
        b.onclick = () => {
          [upper, lower, lidMat, strawMat].forEach(m => m.color.set(color));
          logoInk = ink; paintLogo();
          press(b);
          colorName.textContent = name;
          stage.style.setProperty('--halo', color);
          dirty = true;
        };
        swatchBox.append(b);
      });

    // Keep the site's colorway buttons working
    // script.js writes the chosen colors on <html>, on click or from a link like #clay-ink
    const syncColors = () => {
      [[upper, '--top'], [lower, '--bottom'], [lidMat, '--lid']].forEach(([m, v]) => {
        const c = document.documentElement.style.getPropertyValue(v).trim();
        if (!c) return;
        m.color.set(c);
        if (m === upper) strawMat.color.set(c);
        press(null);
        colorName.textContent = '';
      });
      dirty = true;
    };
    syncColors(); // picks up a colorway chosen before the 3D model loaded
    document.querySelectorAll('.cw').forEach(b =>
      b.addEventListener('click', () => requestAnimationFrame(syncColors)));

    const frame = now => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (resetAnim) {
        const a = resetAnim;
        a.t = Math.min(1, a.t + dt / 0.7);
        const k = 1 - Math.pow(1 - a.t, 3), mix = THREE.MathUtils.lerp;
        camera.position.setFromSphericalCoords(mix(a.from.radius, a.to.radius, k), mix(a.from.phi, a.to.phi, k), a.from.theta + a.turn * k).add(target);
        if (a.t === 1) resetAnim = null;
        dirty = true;
      }
      if (lidT !== lidGoal) {
        lidT = calm ? lidGoal : THREE.MathUtils.clamp(lidT + (lidGoal ? dt : -dt) / 0.9, 0, 1);
        const up = Math.min(1, lidT * 1.6), away = Math.max(0, (lidT - .5) * 2);
        lid.position.set(-away * 2.5, up * up * (3 - 2 * up) * 3, 0);
        lid.visible = lidT < 1; // fully removed: clear view inside
        dirty = true;
      }
      if (controls.update() || dirty) {
        renderer.render(scene, camera);
        dirty = false;
      }
    };

    // Lets product-extras.js put printed designs on this tumbler
    window.tumbler3d = { THREE, tumbler, upper, lower, lidMat, strawMat, logo: ink => { logoInk = ink; paintLogo(); dirty = true; } };

    flat?.setAttribute('hidden', '');
    // Pause rendering while the viewer is off screen
    new IntersectionObserver(([e]) => {
      dirty = true;
      renderer.setAnimationLoop(e.isIntersecting ? frame : null);
    }).observe(box);
  }
})();