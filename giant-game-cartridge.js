// Asset: giant_game_cartridge | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Iconic oversized retro game cartridge with hinged top ROM maintenance hatch, internal PCB/core bay, side turbo toggle, and optional console display dock.
export const meta = {
  id: 'giant_game_cartridge',
  name: 'Giant Game Cartridge',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'interactive_switch', 'customizable_colorway'],
  sceneTags: ['retro', 'gaming', 'cartridge', 'arcade', 'prop', 'tech', 'collectible'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside upper ROM maintenance chamber for memory chips, collectibles, or status VFX',
    top_stack: 'Top center of hinged cartridge cap for stacking retro figurines or small props',
    slot_1: 'Front lower ledge for small accessories or glowing status indicators'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_gray',
      options: ['classic_gray', 'gold_edition', 'atomic_purple', 'famicom_red']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cartridgeHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.65,
      min: 1.30,
      max: 2.10,
      step: 0.05
    },
    hasDisplayDock: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Gray Docked',
      values: { colorway: 'classic_gray', accentColor: '', cartridgeHeight: 1.65, hasDisplayDock: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Red Standalone',
      values: { colorway: 'famicom_red', accentColor: '', cartridgeHeight: 1.30, hasDisplayDock: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Gold Collector',
      values: { colorway: 'gold_edition', accentColor: '', cartridgeHeight: 2.10, hasDisplayDock: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Atomic Purple Night Mode',
      values: { colorway: 'atomic_purple', accentColor: '#00E5FF', cartridgeHeight: 1.75, hasDisplayDock: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Gold Standalone Open',
      values: { colorway: 'gold_edition', accentColor: '#FF9E2C', cartridgeHeight: 1.50, hasDisplayDock: false, openAmount: 0.4, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'giant_retro_controller',
    'pixel_arcade_cabinet',
    'crt_gaming_monitor',
    'retro_console_dock'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_gray', 'gold_edition', 'atomic_purple', 'famicom_red'], 'classic_gray');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cartridgeHeight = clamp(options.cartridgeHeight, 1.30, 2.10, 1.65);
  const hasDisplayDock = options.hasDisplayDock !== undefined ? Boolean(options.hasDisplayDock) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, cartridgeHeight, hasDisplayDock, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    classic_gray:  { shell: '#9FA6B2', trim: '#464E59', dock: '#383F49', rubber: '#262B33', pcb: '#1F6B48', gold: '#E8B84B', steel: '#BCC7D4', glow: '#00E5FF', btn: '#C93B4B', labelBg: '#1D2B53', labelAccent: '#FF9E2C' },
    gold_edition:  { shell: '#D9A744', trim: '#5B4524', dock: '#2E2B29', rubber: '#22201F', pcb: '#1E6142', gold: '#F7CE5B', steel: '#C9D2DC', glow: '#FF9E2C', btn: '#2F6FD6', labelBg: '#3D1E2E', labelAccent: '#F7CE5B' },
    atomic_purple: { shell: '#6E56B8', trim: '#392D63', dock: '#2C273D', rubber: '#1F1C2B', pcb: '#1D6B58', gold: '#E8B84B', steel: '#C0CAD6', glow: '#FF3B6B', btn: '#00C4D4', labelBg: '#181938', labelAccent: '#FF3B6B' },
    famicom_red:   { shell: '#C93B4B', trim: '#6B242F', dock: '#EAE1D0', rubber: '#2C2928', pcb: '#236E4A', gold: '#EBB949', steel: '#BFC9D4', glow: '#FF9E2C', btn: '#D4A24C', labelBg: '#23284A', labelAccent: '#FFD166' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_gray;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const smooth = roleProfile.smoothness || 2.4;
  const cartH = cartridgeHeight * S;
  const cartW = cartH * 0.68;
  const cartD = Math.max(0.24 * S, cartH * 0.165);
  const footH = hasDisplayDock ? 0.032 * S : 0.042 * S;
  const dockH = hasDisplayDock ? 0.25 * S : 0;
  const dockW = cartW * 1.24;
  const dockD = cartD * 1.95;
  const cartBaseY = hasDisplayDock ? (footH + dockH * 0.56) : footH;
  const skirtH = cartH * 0.17;
  const skirtW = cartW * 0.86;
  const skirtD = cartD * 0.86;
  const bodyH = cartH * 0.68;
  const bayH = cartH * 0.15;
  const bayW = cartW * 0.94;
  const bayD = cartD * 0.92;
  const lidH = 0.072 * S;
  const lidHingeY = cartBaseY + cartH;
  const lidHingeZ = -bayD * 0.5 + 0.012 * S;
  const labelW = cartW * 0.74;
  const labelH = bodyH * 0.72;
  const labelY = cartBaseY + skirtH + bodyH * 0.54;
  const rScrew = 0.022 * S;
  const rBattery = 0.072 * S;
  const rKnuckle = 0.020 * S;
  const rCap = 0.024 * S;

  const L = strictLayout({
    S, smooth, cartH, cartW, cartD, footH, dockH, dockW, dockD,
    cartBaseY, skirtH, skirtW, skirtD, bodyH, bayH, bayW, bayD,
    lidH, lidHingeY, lidHingeZ, labelW, labelH, labelY,
    rScrew, rBattery, rKnuckle, rCap
  });

  const matShell = makeMat('mat_cart_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.44, metalness: colorway === 'gold_edition' ? 0.42 : 0.04,
    hdrMetalness: colorway === 'gold_edition' ? 0.78 : 0.08,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_cart_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.54, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines'
  });
  const matDock = makeMat('mat_cart_dock', 'secondary_trim', {
    color: pal.dock, roughness: 0.48, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matRubber = makeMat('mat_cart_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matPcb = makeMat('mat_cart_pcb', 'secondary_trim', {
    color: pal.pcb, roughness: 0.62, metalness: 0.06
  });
  const matGold = makeMat('mat_cart_gold', 'metal_hardware', {
    color: pal.gold, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matSteel = makeMat('mat_cart_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matBtn = makeMat('mat_cart_btn', 'cloth_accent', {
    color: pal.btn, roughness: 0.36, metalness: 0.06
  });
  const matGlass = makeMat('mat_cart_glass', 'glass_clear', {
    color: '#AEE4FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_cart_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_gray;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cart_shell) {
      matByName.mat_cart_shell.color.set(p.shell);
      const isGold = applied.colorway === 'gold_edition';
      setBasePbr(matByName.mat_cart_shell, { roughness: 0.44, metalness: isGold ? 0.42 : 0.04, hdrMetalness: isGold ? 0.78 : 0.08 });
    }
    if (matByName.mat_cart_trim) matByName.mat_cart_trim.color.set(p.trim);
    if (matByName.mat_cart_dock) matByName.mat_cart_dock.color.set(p.dock);
    if (matByName.mat_cart_rubber) matByName.mat_cart_rubber.color.set(p.rubber);
    if (matByName.mat_cart_pcb) matByName.mat_cart_pcb.color.set(p.pcb);
    if (matByName.mat_cart_gold) matByName.mat_cart_gold.color.set(p.gold);
    if (matByName.mat_cart_steel) matByName.mat_cart_steel.color.set(p.steel);
    if (matByName.mat_cart_btn) matByName.mat_cart_btn.color.set(p.btn);
    if (matByName.mat_cart_glow) {
      matByName.mat_cart_glow.color.set(gHex);
      setDayEmissive(matByName.mat_cart_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_cart_glow, gHex, 1.40);
    }
  });

  // ---- 1. Optional Display Dock OR Standalone Bumper Feet ----
  let dockMesh = null;
  if (hasDisplayDock) {
    const dockBorderX = Math.max(0.06 * S, (L.dockW - L.skirtW) * 0.42);
    const dockGeo = makeRecessedPanel(L.dockW, L.dockH, L.dockD, dockBorderX, L.dockH * 0.56, 0.018 * S, { upAxis: '+y' });
    dockMesh = markNamedPart(makeMesh('cart_display_dock', dockGeo, matDock));
    dockMesh.position.set(0, L.footH + L.dockH * 0.5, 0);
    animGroup.add(dockMesh);
    dockGeo.dispose();

    const dFootGeo = makeRoundedBox(0.14 * S, L.footH, 0.14 * S, 0.012 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const dFoot = makeMesh(`dock_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, dFootGeo, matRubber);
        dFoot.position.set(sx * (L.dockW * 0.5 - 0.11 * S), L.footH * 0.5, sz * (L.dockD * 0.5 - 0.10 * S));
        animGroup.add(dFoot);
      }
    }
    dFootGeo.dispose();

    const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.044 * S, 0.056 * S, 0.010 * S, 1, 2.6));
    const btnPower = markNamedPart(makeMesh('dock_btn_power', btnGeo, matBtn));
    btnPower.position.set(-L.dockW * 0.28, L.footH + L.dockH * 0.52, L.dockD * 0.5 + 0.014 * S);
    animGroup.add(btnPower);

    const btnReset = makeMesh('dock_btn_reset', btnGeo, matTrim);
    btnReset.position.set(-L.dockW * 0.14, L.footH + L.dockH * 0.52, L.dockD * 0.5 + 0.014 * S);
    animGroup.add(btnReset);
    btnGeo.dispose();

    const ledBarGeo = makeRoundedBox(L.dockW * 0.26, 0.028 * S, 0.018 * S, 0.006 * S, 1, 2.4);
    const ledBar = markNamedPart(makeMesh('dock_status_led', ledBarGeo, matGlow, false));
    ledBar.position.set(L.dockW * 0.22, L.footH + L.dockH * 0.54, L.dockD * 0.5 + 0.008 * S);
    animGroup.add(ledBar);
    ledBarGeo.dispose();

    const ledLensGeo = makeRoundedBox(L.dockW * 0.28, 0.042 * S, 0.016 * S, 0.006 * S, 1, 2.4);
    const ledLens = makeMesh('dock_status_lens', ledLensGeo, matGlass, false);
    ledLens.position.set(L.dockW * 0.22, L.footH + L.dockH * 0.54, L.dockD * 0.5 + 0.020 * S);
    animGroup.add(ledLens);
    ledLensGeo.dispose();

    const ventGeo = makeRoundedBox(0.022 * S, 0.022 * S, L.dockD * 0.52, 0.005 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
      for (let vi = 0; vi < 2; vi++) {
        const vent = makeMesh(`dock_vent_${sx > 0 ? 'l' : 'r'}_${vi + 1}`, ventGeo, matTrim);
        vent.position.set(sx * (L.dockW * 0.5 + 0.006 * S), L.footH + L.dockH * (0.36 + vi * 0.28), 0);
        animGroup.add(vent);
      }
    }
    ventGeo.dispose();
  } else {
    const padGeo = makeRoundedBox(L.skirtW * 0.26, L.footH, L.skirtD * 0.88, 0.012 * S, 1, 2.6);
    for (const sx of [-1, 1]) {
      const pad = makeMesh(`cart_bumper_foot_${sx > 0 ? 'l' : 'r'}`, padGeo, matRubber);
      pad.position.set(sx * (L.skirtW * 0.34), L.footH * 0.5, 0);
      animGroup.add(pad);
    }
    padGeo.dispose();
  }

  // ---- 2. Lower Connector Skirt & Recessed Gold Edge Connector ----
  const skirtGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skirtW, L.skirtH + 0.02 * S, L.skirtD, 0.018 * S, 2, L.smooth));
  const skirtMesh = markNamedPart(makeMesh('cart_connector_skirt', skirtGeo, matTrim));
  skirtMesh.position.set(0, L.cartBaseY + L.skirtH * 0.5 + 0.01 * S, 0);
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  const pinRecessW = L.skirtW * 0.78;
  const pinRecessH = L.skirtH * 0.58;
  const pinBayGeo = makeRecessedPanel(pinRecessW, pinRecessH, 0.044 * S, 0.022 * S, 0.026 * S, 0.006 * S, { upAxis: '+z' });
  const pinBay = makeMesh('cart_pin_bay', pinBayGeo, matRubber);
  pinBay.position.set(0, L.cartBaseY + L.skirtH * 0.48, L.skirtD * 0.5 - 0.010 * S);
  animGroup.add(pinBay);
  pinBayGeo.dispose();

  const pcbStripGeo = makeRoundedBox(pinRecessW * 0.88, pinRecessH * 0.72, 0.018 * S, 0.004 * S, 1, 2.4);
  const pcbStrip = makeMesh('cart_edge_pcb', pcbStripGeo, matPcb);
  pcbStrip.position.set(0, L.cartBaseY + L.skirtH * 0.48, L.skirtD * 0.5 + 0.004 * S);
  animGroup.add(pcbStrip);
  pcbStripGeo.dispose();

  const pinCount = 10;
  const pinSpan = pinRecessW * 0.78;
  const pinW = (pinSpan / pinCount) * 0.62;
  const pinGeo = bakeConvexEdgeHighlight(makeRoundedBox(pinW, pinRecessH * 0.58, 0.012 * S, 0.003 * S, 1, 2.4));
  for (let pi = 0; pi < pinCount; pi++) {
    const px = -pinSpan * 0.5 + (pi + 0.5) * (pinSpan / pinCount);
    const pin = makeMesh(`cart_gold_pin_${pi + 1}`, pinGeo, matGold);
    pin.position.set(px, L.cartBaseY + L.skirtH * 0.48, L.skirtD * 0.5 + 0.013 * S);
    animGroup.add(pin);
  }
  pinGeo.dispose();

  // ---- 3. Primary Cartridge Shell & Side Molded Grip Ribs ----
  const bodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cartW, L.bodyH + 0.018 * S, L.cartD, 0.026 * S, 2, L.smooth));
  const bodyMesh = markNamedPart(makeMesh('cart_main_shell', bodyGeo, matShell));
  bodyMesh.position.set(0, L.cartBaseY + L.skirtH + L.bodyH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.030 * S, L.cartD * 0.76, 0.008 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (let ri = 0; ri < 5; ri++) {
      const ry = L.cartBaseY + L.skirtH + L.bodyH * (0.20 + ri * 0.145);
      const rib = makeMesh(`cart_grip_rib_${sx > 0 ? 'l' : 'r'}_${ri + 1}`, ribGeo, matTrim);
      rib.position.set(sx * (L.cartW * 0.5 + 0.006 * S), ry, 0);
      animGroup.add(rib);
    }
  }
  ribGeo.dispose();

  // ---- 4. Front Recessed Cover-Art Frame, Decal & Insert Arrow ----
  const frameDepth = 0.036 * S;
  const labelFrameGeo = makeRecessedPanel(L.labelW + 0.06 * S, L.labelH + 0.06 * S, frameDepth, 0.028 * S, 0.018 * S, 0.008 * S, { upAxis: '+z' });
  const labelFrame = markNamedPart(makeMesh('cart_label_frame', labelFrameGeo, matTrim));
  labelFrame.position.set(0, L.labelY, L.cartD * 0.5 + frameDepth * 0.5 - 0.010 * S);
  animGroup.add(labelFrame);
  labelFrameGeo.dispose();

  const labelPlateGeo = makeRoundedBox(L.labelW, L.labelH, 0.012 * S, 0.004 * S, 1, 2.4);
  const labelPlate = makeMesh('cart_label_plate', labelPlateGeo, matTrim);
  labelPlate.position.set(0, L.labelY, L.cartD * 0.5 + 0.012 * S);
  animGroup.add(labelPlate);
  labelPlateGeo.dispose();

  const matFrontLabel = makeCanvasDecal('mat_cart_front_label', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, pal.labelBg);
    grad.addColorStop(0.62, '#2B3A7A');
    grad.addColorStop(1, '#14192E');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = pal.labelAccent;
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);

    ctx2d.fillStyle = '#FF5E7E';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.44, w * 0.22, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = pal.labelBg;
    for (let sy = 0; sy < 4; sy++) {
      ctx2d.fillRect(w * 0.25, h * (0.45 + sy * 0.05), w * 0.50, 9);
    }

    ctx2d.fillStyle = '#18224A';
    ctx2d.beginPath();
    ctx2d.moveTo(24, h * 0.68);
    ctx2d.lineTo(w * 0.30, h * 0.48);
    ctx2d.lineTo(w * 0.52, h * 0.62);
    ctx2d.lineTo(w * 0.74, h * 0.44);
    ctx2d.lineTo(w - 24, h * 0.68);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 3;
    for (let gy = 0; gy < 4; gy++) {
      const yLine = h * (0.72 + gy * 0.06);
      ctx2d.beginPath();
      ctx2d.moveTo(26, yLine);
      ctx2d.lineTo(w - 26, yLine);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('POLY QUEST', w * 0.5, h * 0.20, w - 76);

    ctx2d.fillStyle = pal.labelAccent;
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('64-BIT EDITION', w * 0.5, h * 0.28, w - 96);

    ctx2d.fillStyle = '#F2B83B';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.80, h * 0.84, 34, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#1D2B53';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('SEAL', w * 0.80, h * 0.855, 56);
  }, { width: 512, height: 512, roughness: 0.32, metalness: 0.06 });

  mountSurfaceDecal('cart_front_artwork', labelPlate, matFrontLabel, [L.labelW * 0.96, L.labelH * 0.96], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const arrowGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.085 * S, 0.045 * S], [0.085 * S, 0.045 * S], [0, -0.055 * S]],
    0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const arrowMesh = makeMesh('cart_insert_arrow', arrowGeo, matTrim);
  arrowMesh.position.set(0, L.cartBaseY + L.skirtH + L.bodyH * 0.085, L.cartD * 0.5 + 0.006 * S);
  animGroup.add(arrowMesh);
  arrowGeo.dispose();

  // ---- 5. Back-3/4 Polish: Rear Serial Plate, Decal, Security Screws & Hinge Knuckles ----
  const backPlateW = L.cartW * 0.62;
  const backPlateH = L.bodyH * 0.44;
  const backPlateGeo = makeRoundedBox(backPlateW, backPlateH, 0.014 * S, 0.006 * S, 1, 2.4);
  const backPlate = makeMesh('cart_back_plate', backPlateGeo, matTrim);
  backPlate.position.set(0, L.cartBaseY + L.skirtH + L.bodyH * 0.48, -L.cartD * 0.5 - 0.005 * S);
  animGroup.add(backPlate);
  backPlateGeo.dispose();

  const matBackLabel = makeCanvasDecal('mat_cart_back_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#D8DCE3';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#383F49';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#242930';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('MODEL OP-64K', w * 0.5, 58, w - 48);
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('OPENPOLY3D HARDWARE', w * 0.5, 98, w - 48);
    ctx2d.fillStyle = '#4A525E';
    ctx2d.font = '15px sans-serif';
    ctx2d.fillText('CLEAN CONTACTS CAREFULLY', w * 0.5, 142, w - 48);
    ctx2d.fillText('KEEP ROM HATCH LATCHED', w * 0.5, 170, w - 48);
    ctx2d.fillStyle = '#242930';
    for (let bi = 0; bi < 14; bi++) {
      ctx2d.fillRect(36 + bi * 13, 198, bi % 2 === 0 ? 7 : 4, 30);
    }
  }, { width: 256, height: 256, roughness: 0.48, metalness: 0.04 });

  mountSurfaceDecal('cart_back_serial_decal', backPlate, matBackLabel, [backPlateW * 0.92, backPlateH * 0.92], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const bossGeo = new THREE.CylinderGeometry(L.rScrew * 1.45, L.rScrew * 1.55, 0.018 * S, 10);
  bossGeo.rotateX(Math.PI * 0.5);
  const screwGeo = new THREE.CylinderGeometry(L.rScrew * 0.85, L.rScrew * 0.85, 0.024 * S, 6);
  screwGeo.rotateX(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const bx = sx * (L.cartW * 0.40);
      const by = L.cartBaseY + L.skirtH + L.bodyH * (0.50 + sy * 0.36);
      const boss = makeMesh(`cart_screw_boss_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, bossGeo, matTrim);
      boss.position.set(bx, by, -L.cartD * 0.5 - 0.004 * S);
      animGroup.add(boss);

      const screw = makeMesh(`cart_screw_head_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, screwGeo, matSteel);
      screw.position.set(bx, by, -L.cartD * 0.5 - 0.009 * S);
      animGroup.add(screw);
    }
  }
  bossGeo.dispose();
  screwGeo.dispose();

  // ---- 6. Upper Hollow ROM Maintenance Bay & Internal Electronics ----
  const bayGeo = makeRecessedPanel(L.bayW, L.bayH + 0.015 * S, L.bayD, 0.042 * S, L.bayH * 0.78, 0.014 * S, { upAxis: '+y' });
  const bayMesh = markNamedPart(makeMesh('cart_rom_bay', bayGeo, matShell));
  bayMesh.position.set(0, L.cartBaseY + L.skirtH + L.bodyH + L.bayH * 0.5 - 0.008 * S, 0);
  animGroup.add(bayMesh);
  bayGeo.dispose();

  const bayFloorY = L.cartBaseY + L.skirtH + L.bodyH + L.bayH * 0.24;
  const innerPcbGeo = makeRoundedBox(L.bayW - 0.10 * S, 0.022 * S, L.bayD - 0.10 * S, 0.004 * S, 1, 2.4);
  const innerPcb = markNamedPart(makeMesh('cart_rom_pcb', innerPcbGeo, matPcb));
  innerPcb.position.set(0, bayFloorY, 0);
  animGroup.add(innerPcb);
  innerPcbGeo.dispose();

  const icGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW * 0.26, 0.036 * S, L.bayD * 0.44, 0.005 * S, 1, 2.6));
  const icChip = makeMesh('cart_rom_ic_chip', icGeo, matRubber);
  icChip.position.set(-L.bayW * 0.22, bayFloorY + 0.024 * S, 0);
  animGroup.add(icChip);
  icGeo.dispose();

  const battGeo = new THREE.CylinderGeometry(L.rBattery, L.rBattery, 0.026 * S, 14);
  const battery = makeMesh('cart_cmos_battery', battGeo, matSteel);
  battery.position.set(L.bayW * 0.24, bayFloorY + 0.022 * S, 0);
  animGroup.add(battery);
  battGeo.dispose();

  const clipGeo = makeRoundedBox(L.rBattery * 2.1, 0.014 * S, 0.032 * S, 0.003 * S, 1, 2.4);
  const battClip = makeMesh('cart_battery_clip', clipGeo, matGold);
  battClip.position.set(L.bayW * 0.24, bayFloorY + 0.036 * S, 0);
  animGroup.add(battClip);
  clipGeo.dispose();

  const capGeo = new THREE.CylinderGeometry(L.rCap, L.rCap, 0.048 * S, 10);
  for (const [ci, cx] of [[1, -L.bayW * 0.38], [2, L.bayW * 0.38]]) {
    const cap = makeMesh(`cart_capacitor_${ci}`, capGeo, matGold);
    cap.position.set(cx, bayFloorY + 0.030 * S, -L.bayD * 0.14);
    animGroup.add(cap);
  }
  capGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, bayFloorY + 0.068 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.008, bobHz: 1.0 }
  }));
  const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.056 * S, 0)));
  const coreGem = makeMesh('cart_rom_core_crystal', coreGemGeo, matGlow, false);
  corePivot.add(coreGem);
  coreGemGeo.dispose();

  // ---- 7. Hinged Top ROM Maintenance Cap (lid_pivot, Zeroed Rest Pose) ----
  const knuckleGeo = new THREE.CylinderGeometry(L.rKnuckle, L.rKnuckle, 0.10 * S, 10);
  knuckleGeo.rotateZ(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`cart_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matSteel);
    knuckle.position.set(sx * (L.bayW * 0.32), L.lidHingeY - 0.004 * S, L.lidHingeZ - 0.010 * S);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidCenterZ = L.bayD * 0.5 - 0.012 * S;
  const lidMainGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bayW * 1.02, L.lidH, L.bayD * 1.02, 0.016 * S, 2, L.smooth));
  const lidMain = markNamedPart(makeMesh('cart_top_lid', lidMainGeo, matShell));
  lidMain.position.set(0, L.lidH * 0.5, lidCenterZ);
  lidOffset.add(lidMain);
  lidMainGeo.dispose();

  const notchTabGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.14 * S, -0.025 * S], [0.10 * S, -0.025 * S], [0.14 * S, 0.025 * S], [-0.14 * S, 0.025 * S]],
    L.bayD * 0.82, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const notchTab = makeMesh('cart_lid_notch_trim', notchTabGeo, matTrim);
  notchTab.position.set(-L.bayW * 0.30, L.lidH + 0.016 * S, lidCenterZ);
  lidOffset.add(notchTab);
  notchTabGeo.dispose();

  const topRidgeGeo = makeRoundedBox(L.bayW * 0.44, 0.016 * S, 0.022 * S, 0.004 * S, 1, 2.4);
  for (let ti = 0; ti < 3; ti++) {
    const tRidge = makeMesh(`cart_lid_ridge_${ti + 1}`, topRidgeGeo, matTrim);
    tRidge.position.set(L.bayW * 0.14, L.lidH + 0.006 * S, lidCenterZ + (ti - 1) * 0.044 * S);
    lidOffset.add(tRidge);
  }
  topRidgeGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.052 * S, 0.024 * S, 0.006 * S, 1, 2.6));
  const lidClasp = makeMesh('cart_lid_clasp', claspGeo, matGold);
  lidClasp.position.set(0, 0.012 * S, L.bayD + 0.004 * S);
  lidOffset.add(lidClasp);
  claspGeo.dispose();

  // ---- 8. Side Turbo / Save-Lock Toggle Switch (lever_pivot) ----
  const switchY = L.cartBaseY + L.skirtH + L.bodyH * 0.74;
  const switchHousingGeo = makeRecessedPanel(0.036 * S, 0.16 * S, 0.092 * S, 0.014 * S, 0.018 * S, 0.006 * S, { upAxis: '+x' });
  const switchHousing = markNamedPart(makeMesh('cart_switch_housing', switchHousingGeo, matTrim));
  switchHousing.position.set(L.cartW * 0.5 + 0.008 * S, switchY, 0);
  animGroup.add(switchHousing);
  switchHousingGeo.dispose();

  const switchLedGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  const switchLed = makeMesh('cart_switch_led', switchLedGeo, matGlow, false);
  switchLed.position.set(L.cartW * 0.5 + 0.022 * S, switchY + 0.056 * S, 0);
  animGroup.add(switchLed);
  switchLedGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.cartW * 0.5 + 0.016 * S, switchY - 0.012 * S, 0], {
    role: 'switch_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-40, 40] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [(openAmount - 0.5) * 0.9, 0, 0] });

  const leverStemGeo = new THREE.CylinderGeometry(0.010 * S, 0.012 * S, 0.058 * S, 8);
  leverStemGeo.rotateZ(-Math.PI * 0.5);
  const leverStem = makeMesh('cart_lever_stem', leverStemGeo, matSteel);
  leverStem.position.set(0.026 * S, 0, 0);
  leverOffset.add(leverStem);
  leverStemGeo.dispose();

  const leverKnobGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.044 * S, 0.044 * S, 0.010 * S, 1, 2.6));
  const leverKnob = markNamedPart(makeMesh('cart_lever_knob', leverKnobGeo, matBtn));
  leverKnob.position.set(0.054 * S, 0, 0);
  leverOffset.add(leverKnob);
  leverKnobGeo.dispose();

  // ---- 9. Sockets & Analytical Colliders ----
  addSocket('interior_socket', animGroup, [0, bayFloorY + 0.04 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.014 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, hasDisplayDock ? (L.footH + L.dockH) : (L.cartBaseY + L.skirtH), hasDisplayDock ? (L.dockD * 0.36) : (L.cartD * 0.5 + 0.04 * S)], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider([skirtMesh, bodyMesh, bayMesh], {
    name: 'col_cartridge_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (dockMesh) {
    addAutoCollider(dockMesh, {
      name: 'col_display_dock',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}