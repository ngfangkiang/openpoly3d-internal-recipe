// Asset: kitchen_box_grater | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// 4-sided tapered stainless-steel box grater with ergonomic top arch handle, 3D mandoline blades, and snap-on measuring catch tray.

export const meta = {
  id: 'kitchen_box_grater',
  name: 'Kitchen Box Grater',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'placeable_countertop', 'customizable_colorway'],
  sceneTags: ['kitchen', 'grater', 'utensil', 'cookware', 'product', 'ecommerce', 'stainless_steel'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above top handle arch for ecommerce callout badge or product tag'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'steel_chef',
      options: ['steel_chef', 'copper_artisan', 'retro_mint', 'matte_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    graterHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.92,
      min: 0.74,
      max: 1.12,
      step: 0.02
    },
    hasCatchTray: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    bladeRows: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Chef Stainless Pro',
      values: { colorway: 'steel_chef', accentColor: '', graterHeight: 0.92, hasCatchTray: true, bladeRows: 4, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Retro Mint',
      values: { colorway: 'retro_mint', accentColor: '', graterHeight: 0.76, hasCatchTray: false, bladeRows: 3, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Copper Artisan',
      values: { colorway: 'copper_artisan', accentColor: '', graterHeight: 1.08, hasCatchTray: true, bladeRows: 5, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Obsidian Smart Counter',
      values: { colorway: 'matte_obsidian', accentColor: '#00E5FF', graterHeight: 0.94, hasCatchTray: true, bladeRows: 4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Copper No-Tray',
      values: { colorway: 'copper_artisan', accentColor: '#FF9E2C', graterHeight: 0.88, hasCatchTray: false, bladeRows: 5, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'chef_santoku_knife',
    'wooden_cutting_board',
    'stainless_mixing_bowl',
    'ceramic_pepper_mill'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, makeGroup, makeMat, makeMesh,
    makeRoundedBox, makeRecessedPanel, makeTaperedTube,
    makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['steel_chef', 'copper_artisan', 'retro_mint', 'matte_obsidian'], 'steel_chef');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const graterHeight = clamp(options.graterHeight, 0.74, 1.12, 0.92);
  const hasCatchTray = options.hasCatchTray !== undefined ? Boolean(options.hasCatchTray) : true;
  const bladeRows = clampInt(options.bladeRows, 3, 5, 4);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, graterHeight, hasCatchTray, bladeRows, nightMode, scale: scaleVal
  });

  const PALETTES = {
    steel_chef:     { steel: '#C8D2DC', blade: '#E2E9F0', grip: '#282E38', cavity: '#1E232C', tray: '#D6EEF8', led: '#00E5FF' },
    copper_artisan: { steel: '#C9855A', blade: '#DCE4EC', grip: '#4A3122', cavity: '#261D18', tray: '#F0E4D4', led: '#FF9E2C' },
    retro_mint:     { steel: '#A8D8C8', blade: '#E0E8EE', grip: '#FFF6E5', cavity: '#253230', tray: '#E2F5EE', led: '#3FB950' },
    matte_obsidian: { steel: '#3E4550', blade: '#C0CAD6', grip: '#C93B4B', cavity: '#181C22', tray: '#B8C8D8', led: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.steel_chef;
  const ledHex = resolveHex(accentColor, pal.led);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const S = scaleVal;
  const taper = 0.74;
  const trayH = hasCatchTray ? 0.17 * S : 0;
  const footH = 0.022 * S;
  const rubberH = 0.052 * S;
  const rimH = 0.036 * S;
  const bodyW = 0.46 * S;
  const bodyD = 0.36 * S;
  const bodyH = graterHeight * S;
  const topW = bodyW * taper;
  const topD = bodyD * taper;
  const baseY = trayH + footH;
  const bodyBotY = baseY + rubberH + rimH * 0.5;
  const bodyCenterY = bodyBotY + bodyH * 0.5;
  const bodyTopY = bodyBotY + bodyH;
  const capH = 0.038 * S;
  const handleH = 0.21 * S;
  const handleSpanX = topW * 0.37;
  const rHandle = 0.024 * S;
  const rGrip = 0.034 * S;
  const rRivet = 0.011 * S;
  const slopeZ = Math.atan2(bodyD * 0.5 * (1 - taper), bodyH);
  const slopeX = Math.atan2(bodyW * 0.5 * (1 - taper), bodyH);
  const midHalfW = bodyW * 0.5 * (1 + taper) * 0.5;
  const midHalfD = bodyD * 0.5 * (1 + taper) * 0.5;

  const L = strictLayout({
    S, taper, trayH, footH, rubberH, rimH, bodyW, bodyD, bodyH, topW, topD,
    baseY, bodyBotY, bodyCenterY, bodyTopY, capH, handleH, handleSpanX,
    rHandle, rGrip, rRivet, slopeZ, slopeX, midHalfW, midHalfD
  });

  const matSteel = makeMat('mat_grater_steel', 'primary_surface', {
    color: pal.steel, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
  });
  const matBlade = makeMat('mat_grater_blade', 'metal_hardware', {
    color: pal.blade, roughness: 0.18, metalness: 0.58, hdrMetalness: 0.94, microKind: 'metal'
  });
  const matGrip = makeMat('mat_grater_grip', 'secondary_trim', {
    color: pal.grip, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matCavity = makeMat('mat_grater_cavity', 'secondary_trim', {
    color: pal.cavity, roughness: 0.78, metalness: 0.14
  });
  const matTray = makeMat('mat_grater_tray', 'glass_clear', {
    color: pal.tray, roughness: 0.12, metalness: 0.06,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_grater_led', 'emissive_core', {
    color: ledHex, roughness: 0.10, metalness: 0.08,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.16,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.steel_chef;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_grater_steel) matByName.mat_grater_steel.color.set(p.steel);
    if (matByName.mat_grater_blade) matByName.mat_grater_blade.color.set(p.blade);
    if (matByName.mat_grater_grip) matByName.mat_grater_grip.color.set(p.grip);
    if (matByName.mat_grater_cavity) matByName.mat_grater_cavity.color.set(p.cavity);
    if (matByName.mat_grater_tray) matByName.mat_grater_tray.color.set(p.tray);
    if (matByName.mat_grater_led) {
      matByName.mat_grater_led.color.set(lHex);
      setDayEmissive(matByName.mat_grater_led, lHex, 0.16);
      setNightEmissive(matByName.mat_grater_led, lHex, 1.35);
    }
  });

  // 1. Optional Snap-On Clear Measuring Catch Tray
  if (hasCatchTray) {
    const trayPadGeo = makeRoundedBox(L.bodyW * 1.02, L.footH, L.bodyD * 1.02, 0.010 * S, 2, 2.4);
    const trayPad = makeMesh('grater_tray_pad', trayPadGeo, matGrip);
    trayPad.position.set(0, L.footH * 0.5, 0);
    animGroup.add(trayPad);
    trayPadGeo.dispose();

    const trayGeo = makeRecessedPanel(L.bodyW * 1.08, L.trayH, L.bodyD * 1.08, 0.024 * S, L.trayH * 0.78, 0.012 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('grater_catch_tray', trayGeo, matTray, false));
    trayMesh.position.set(0, L.footH + L.trayH * 0.5, 0);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const tabGeo = makeRoundedBox(0.032 * S, 0.036 * S, 0.12 * S, 0.010 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
      const tab = makeMesh(`grater_tray_tab_${sx > 0 ? 'l' : 'r'}`, tabGeo, matGrip);
      tab.position.set(sx * (L.bodyW * 0.54 + 0.010 * S), L.footH + L.trayH * 0.72, 0);
      animGroup.add(tab);
    }
    tabGeo.dispose();

    const matTrayScale = makeCanvasDecal('mat_tray_scale_decal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = '#FFFFFF';
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.lineWidth = 4;
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'right';
      const marks = [['2 CUP', 0.24], ['1 CUP', 0.52], ['1/2 CUP', 0.80]];
      for (const [label, frac] of marks) {
        const y = h * frac;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.14, y);
        ctx2d.lineTo(w * 0.42, y);
        ctx2d.stroke();
        ctx2d.fillText(label, w * 0.88, y + 9, w * 0.42);
      }
    }, { width: 256, height: 160, roughness: 0.22, metalness: 0.05 });
    mountSurfaceDecal('grater_tray_scale', trayMesh, matTrayScale, [L.bodyW * 0.52, L.trayH * 0.76], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }

  // 2. Non-Slip Silicone Base Cushion, Feet, & Rolled Steel Bottom Flange
  const footGeo = makeRoundedBox(0.088 * S, L.footH, 0.088 * S, 0.010 * S, 2, 2.4);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`grater_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matGrip);
      foot.position.set(sx * (L.bodyW * 0.40), L.baseY - L.footH * 0.5, sz * (L.bodyD * 0.38));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const rubberGeo = makeRoundedBox(L.bodyW * 1.07, L.rubberH, L.bodyD * 1.07, 0.022 * S, 2, 2.45);
  const rubberBase = markNamedPart(makeMesh('grater_rubber_base', rubberGeo, matGrip));
  rubberBase.position.set(0, L.baseY + L.rubberH * 0.5, 0);
  animGroup.add(rubberBase);
  rubberGeo.dispose();

  const ledStripGeo = makeRoundedBox(L.bodyW * 0.42, 0.014 * S, 0.018 * S, 0.005 * S, 1, 2.4);
  const ledStrip = markNamedPart(makeMesh('grater_base_led', ledStripGeo, matLed, false));
  ledStrip.position.set(0, L.baseY + L.rubberH * 0.5, L.bodyD * 0.535 + 0.004 * S);
  animGroup.add(ledStrip);
  ledStripGeo.dispose();

  const rimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 1.04, L.rimH, L.bodyD * 1.04, 0.014 * S, 2, 2.5));
  const bottomRim = markNamedPart(makeMesh('grater_bottom_rim', rimGeo, matBlade));
  bottomRim.position.set(0, L.baseY + L.rubberH + L.rimH * 0.35, 0);
  animGroup.add(bottomRim);
  rimGeo.dispose();

  // 3. Tapered 4-Sided Stainless Steel Tower Body + Top Crown Cap
  const towerGeo = makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.036 * S, 3, roleProfile.smoothness, L.taper);
  const towerMesh = markNamedPart(makeMesh('grater_tower_body', towerGeo, matSteel));
  towerMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(towerMesh);
  towerGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.topW * 1.04, L.capH, L.topD * 1.04, 0.014 * S, 2, 2.5));
  const crownCap = markNamedPart(makeMesh('grater_crown_cap', capGeo, matBlade));
  crownCap.position.set(0, L.bodyTopY + L.capH * 0.35, 0);
  animGroup.add(crownCap);
  capGeo.dispose();

  // 4. Sculpted Ergonomic Top Arch Handle + Soft-Touch Grip Sleeve + Riveted Ferrules
  const archPts = [
    [-L.handleSpanX, L.bodyTopY + L.capH * 0.55, 0],
    [-L.handleSpanX * 0.92, L.bodyTopY + L.handleH * 0.78, 0],
    [-L.handleSpanX * 0.52, L.bodyTopY + L.handleH, 0],
    [0, L.bodyTopY + L.handleH * 1.04, 0],
    [L.handleSpanX * 0.52, L.bodyTopY + L.handleH, 0],
    [L.handleSpanX * 0.92, L.bodyTopY + L.handleH * 0.78, 0],
    [L.handleSpanX, L.bodyTopY + L.capH * 0.55, 0]
  ];
  const archGeo = makeTaperedTube(archPts, L.rHandle, 22, 10, {
    profile: 'strap', aspect: 1.55, widthHint: [0, 0, 1], capEnds: true
  });
  const handleArch = markNamedPart(makeMesh('grater_handle_arch', archGeo, matBlade));
  animGroup.add(handleArch);
  archGeo.dispose();

  const gripPts = [
    [-L.handleSpanX * 0.62, L.bodyTopY + L.handleH * 0.96, 0],
    [-L.handleSpanX * 0.32, L.bodyTopY + L.handleH * 1.02, 0],
    [0, L.bodyTopY + L.handleH * 1.05, 0],
    [L.handleSpanX * 0.32, L.bodyTopY + L.handleH * 1.02, 0],
    [L.handleSpanX * 0.62, L.bodyTopY + L.handleH * 0.96, 0]
  ];
  const gripGeo = makeTaperedTube(gripPts, [L.rGrip * 0.88, L.rGrip, L.rGrip * 1.05, L.rGrip, L.rGrip * 0.88], 16, 12, {
    profile: 'strap', aspect: 1.45, widthHint: [0, 0, 1], capEnds: true
  });
  const handleGrip = markNamedPart(makeMesh('grater_handle_grip', gripGeo, matGrip));
  animGroup.add(handleGrip);
  gripGeo.dispose();

  const mountPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.024 * S, 0.11 * S, 0.008 * S, 2, 2.5));
  const collarGeo = makeRoundedBox(0.026 * S, 0.056 * S, 0.096 * S, 0.008 * S, 1, 2.5);
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const mountPlate = makeMesh(`grater_handle_plate_${tag}`, mountPlateGeo, matSteel);
    mountPlate.position.set(sx * L.handleSpanX, L.bodyTopY + L.capH * 0.82, 0);
    animGroup.add(mountPlate);

    const collar = makeMesh(`grater_grip_collar_${tag}`, collarGeo, matBlade);
    collar.position.set(sx * L.handleSpanX * 0.63, L.bodyTopY + L.handleH * 0.95, 0);
    collar.rotation.z = -sx * 0.26;
    animGroup.add(collar);

    for (const sz of [-1, 1]) {
      const rivet = makeMesh(`grater_handle_rivet_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBlade);
      rivet.position.set(sx * L.handleSpanX, L.bodyTopY + L.capH * 0.95, sz * 0.036 * S);
      animGroup.add(rivet);
    }
  }
  mountPlateGeo.dispose();
  collarGeo.dispose();
  rivetGeo.dispose();

  // 5. Four Distinct Grating Faces (Front Coarse, Back Medium, Left Mandoline, Right Zester)
  const frontBayW = L.bodyW * 0.66;
  const frontBayH = L.bodyH * 0.72;
  const sideBayW = L.bodyD * 0.62;
  const sideBayH = L.bodyH * 0.70;
  const bayD = 0.026 * S;

  // 5A. Front (+Z): Coarse Shredding Face (Recessed bay + teardrop decal + 3D louver cutting teeth)
  const frontGroup = makeGroup('grater_face_coarse_group');
  const frontBayGeo = makeRecessedPanel(frontBayW, frontBayH, bayD, 0.024 * S, 0.015 * S, 0.006 * S, { upAxis: '+z' });
  const frontBay = markNamedPart(makeMesh('grater_face_coarse_bay', frontBayGeo, matSteel));
  frontGroup.add(frontBay);
  frontBayGeo.dispose();

  const matCoarseDecal = makeCanvasDecal('mat_grater_coarse_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.fillRect(0, 0, w, h);
    const cols = 5;
    const rows = 8;
    const padX = 28;
    const padY = 34;
    const stepX = (w - padX * 2) / cols;
    const stepY = (h - padY * 2) / rows;
    for (let r = 0; r < rows; r++) {
      const xShift = (r % 2) * stepX * 0.35;
      for (let c = 0; c < cols; c++) {
        const cx = padX + stepX * (c + 0.35) + xShift;
        if (cx > w - padX) continue;
        const cy = padY + stepY * (r + 0.5);
        ctx2d.fillStyle = '#1B2028';
        ctx2d.beginPath();
        ctx2d.ellipse(cx, cy, 13, 18, 0, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#F2F6FA';
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy + 4, 13, Math.PI * 0.12, Math.PI * 0.88);
        ctx2d.stroke();
      }
    }
  }, { width: 320, height: 512, roughness: 0.28, metalness: 0.45, transparent: false });
  mountSurfaceDecal('grater_coarse_pattern', frontBay, matCoarseDecal, [frontBayW * 0.82, frontBayH * 0.86], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: frontGroup
  });

  const toothBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(frontBayW * 0.72, 0.022 * S, 0.022 * S, 0.006 * S, 1, 2.5));
  for (let i = 0; i < bladeRows; i++) {
    const frac = (i + 0.5) / bladeRows - 0.5;
    const bar = makeMesh(`grater_coarse_bar_${i + 1}`, toothBarGeo, matBlade);
    bar.position.set(0, frac * frontBayH * 0.76, bayD * 0.5 + 0.006 * S);
    bar.rotation.x = 0.28;
    frontGroup.add(bar);
  }
  toothBarGeo.dispose();

  frontGroup.rotation.order = 'YXZ';
  frontGroup.position.set(0, L.bodyCenterY + 0.01 * S, L.midHalfD - 0.004 * S);
  frontGroup.rotation.set(-L.slopeZ, 0, 0);
  animGroup.add(frontGroup);

  // 5B. Back (-Z): Medium Shredding Face (Recessed bay + staggered oval perforation decal + framing ribs)
  const backGroup = makeGroup('grater_face_medium_group');
  const backBayGeo = makeRecessedPanel(frontBayW, frontBayH, bayD, 0.024 * S, 0.015 * S, 0.006 * S, { upAxis: '+z' });
  const backBay = markNamedPart(makeMesh('grater_face_medium_bay', backBayGeo, matSteel));
  backGroup.add(backBay);
  backBayGeo.dispose();

  const matMediumDecal = makeCanvasDecal('mat_grater_medium_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.fillRect(0, 0, w, h);
    const cols = 7;
    const rows = 12;
    const padX = 24;
    const padY = 28;
    const stepX = (w - padX * 2) / cols;
    const stepY = (h - padY * 2) / rows;
    for (let r = 0; r < rows; r++) {
      const xShift = (r % 2) * stepX * 0.45;
      for (let c = 0; c < cols; c++) {
        const cx = padX + stepX * (c + 0.3) + xShift;
        if (cx > w - padX) continue;
        const cy = padY + stepY * (r + 0.5);
        ctx2d.fillStyle = '#1B2028';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 8, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#EEF4FA';
        ctx2d.lineWidth = 3;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy + 2, 8, 0.2, Math.PI - 0.2);
        ctx2d.stroke();
      }
    }
  }, { width: 320, height: 512, roughness: 0.28, metalness: 0.45, transparent: false });
  mountSurfaceDecal('grater_medium_pattern', backBay, matMediumDecal, [frontBayW * 0.82, frontBayH * 0.86], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: backGroup
  });

  const frameRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, frontBayH * 0.84, 0.016 * S, 0.005 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const rib = makeMesh(`grater_back_rib_${sx > 0 ? 'l' : 'r'}`, frameRibGeo, matBlade);
    rib.position.set(sx * (frontBayW * 0.44), 0, bayD * 0.5 + 0.003 * S);
    backGroup.add(rib);
  }
  frameRibGeo.dispose();

  backGroup.rotation.order = 'YXZ';
  backGroup.position.set(0, L.bodyCenterY + 0.01 * S, -(L.midHalfD - 0.004 * S));
  backGroup.rotation.set(-L.slopeZ, Math.PI, 0);
  animGroup.add(backGroup);

  // 5C. Left (+X): Mandoline Slicer Face (Recessed dark slot bay + angled 3D stainless slicer blades)
  const leftGroup = makeGroup('grater_face_slicer_group');
  const leftBayGeo = makeRecessedPanel(sideBayW, sideBayH, bayD, 0.022 * S, 0.016 * S, 0.006 * S, { upAxis: '+z' });
  const leftBay = markNamedPart(makeMesh('grater_face_slicer_bay', leftBayGeo, matCavity));
  leftGroup.add(leftBay);
  leftBayGeo.dispose();

  const slicerCount = Math.max(2, bladeRows - 1);
  const slicerGeo = bakeConvexEdgeHighlight(makeRoundedBox(sideBayW * 0.76, 0.042 * S, 0.018 * S, 0.005 * S, 1, 2.6));
  for (let i = 0; i < slicerCount; i++) {
    const frac = (i + 0.5) / slicerCount - 0.5;
    const blade = makeMesh(`grater_slicer_blade_${i + 1}`, slicerGeo, matBlade);
    blade.position.set(0, frac * sideBayH * 0.68, bayD * 0.5 + 0.004 * S);
    blade.rotation.x = 0.24;
    leftGroup.add(blade);
  }
  slicerGeo.dispose();

  leftGroup.rotation.order = 'YXZ';
  leftGroup.position.set(L.midHalfW - 0.004 * S, L.bodyCenterY + 0.01 * S, 0);
  leftGroup.rotation.set(-L.slopeX, Math.PI / 2, 0);
  animGroup.add(leftGroup);

  // 5D. Right (-X): Fine Zester Face + Laser-Etched Brand/Measure Header
  const rightGroup = makeGroup('grater_face_zester_group');
  const rightBayGeo = makeRecessedPanel(sideBayW, sideBayH, bayD, 0.022 * S, 0.015 * S, 0.006 * S, { upAxis: '+z' });
  const rightBay = markNamedPart(makeMesh('grater_face_zester_bay', rightBayGeo, matSteel));
  rightGroup.add(rightBay);
  rightBayGeo.dispose();

  const matZesterDecal = makeCanvasDecal('mat_grater_zester_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#2A323D';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('FINE ZEST', w * 0.5, 42, w - 32);
    const cols = 8;
    const rows = 13;
    const padX = 24;
    const padY = 66;
    const stepX = (w - padX * 2) / cols;
    const stepY = (h - padY - 24) / rows;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const cx = padX + stepX * (c + 0.5);
        const cy = padY + stepY * (r + 0.5);
        ctx2d.fillStyle = '#202630';
        ctx2d.fillRect(cx - 4, cy - 4, 8, 8);
        ctx2d.fillStyle = '#F2F6FA';
        ctx2d.fillRect(cx - 2, cy - 6, 4, 3);
      }
    }
  }, { width: 256, height: 512, roughness: 0.30, metalness: 0.42, transparent: false });
  mountSurfaceDecal('grater_zester_pattern', rightBay, matZesterDecal, [sideBayW * 0.80, sideBayH * 0.86], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: rightGroup
  });

  const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, sideBayH * 0.82, 0.014 * S, 0.004 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const sRib = makeMesh(`grater_zester_rib_${sx > 0 ? 'l' : 'r'}`, sideRibGeo, matBlade);
    sRib.position.set(sx * (sideBayW * 0.43), 0, bayD * 0.5 + 0.003 * S);
    rightGroup.add(sRib);
  }
  sideRibGeo.dispose();

  rightGroup.rotation.order = 'YXZ';
  rightGroup.position.set(-(L.midHalfW - 0.004 * S), L.bodyCenterY + 0.01 * S, 0);
  rightGroup.rotation.set(-L.slopeX, -Math.PI / 2, 0);
  animGroup.add(rightGroup);

  // 6. Front Crown Brand Plaque
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.topW * 0.58, 0.056 * S, 0.022 * S, 0.008 * S, 2, 2.5));
  const brandPlaque = markNamedPart(makeMesh('grater_brand_plaque', plaqueGeo, matGrip));
  brandPlaque.position.set(0, L.bodyTopY - 0.042 * S, L.topD * 0.5 + 0.010 * S);
  animGroup.add(brandPlaque);
  plaqueGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_grater_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1A2029';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = ledHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CHEF 4-WAY', w * 0.5, h * 0.65, w - 36);
  }, { width: 256, height: 80, roughness: 0.22, metalness: 0.18, transparent: false });
  mountSurfaceDecal('grater_brand_face', brandPlaque, matBrandDecal, [L.topW * 0.50, 0.040 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 7. Standard Web3D Showcase Socket & Collider
  addSocket('label_anchor', animGroup, [0, L.bodyTopY + L.handleH + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_box_grater',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}