// Asset: metal_grater | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Blueprint: 4-sided tapered stainless box grater with arched ergonomic grip, 4 functional faces & optional acrylic catch tray.

export const meta = {
  id: 'metal_grater',
  name: 'Stainless Metal Box Grater',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'kitchen_utensil', 'customizable_colorway'],
  sceneTags: ['kitchen', 'grater', 'stainless_steel', 'culinary', 'utensil', 'ecommerce', 'product'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above top handle for product spec callout, price tag, or UI badge'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_steel',
      options: ['brushed_steel', 'copper_chef', 'matte_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    graterHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.85,
      min: 0.65,
      max: 1.05,
      step: 0.05
    },
    hasCatchTray: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Brushed Steel Pro Grater',
      values: { colorway: 'brushed_steel', accentColor: '', graterHeight: 0.85, hasCatchTray: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Counter Grater',
      values: { colorway: 'brushed_steel', accentColor: '', graterHeight: 0.65, hasCatchTray: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Copper Chef Grater',
      values: { colorway: 'copper_chef', accentColor: '', graterHeight: 1.05, hasCatchTray: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Obsidian Studio Showcase',
      values: { colorway: 'matte_obsidian', accentColor: '#00E5FF', graterHeight: 0.90, hasCatchTray: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Classic Copper Box Grater',
      values: { colorway: 'copper_chef', accentColor: '#FF9E2C', graterHeight: 0.80, hasCatchTray: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'chef_santoku_knife',
    'wooden_cutting_board',
    'stainless_mixing_bowl',
    'ceramic_spice_mortar'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, makeGroup, mountOnBounds,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_steel', 'copper_chef', 'matte_obsidian'], 'brushed_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const graterHeight = clamp(options.graterHeight, 0.65, 1.05, 0.85);
  const hasCatchTray = options.hasCatchTray !== undefined ? Boolean(options.hasCatchTray) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, graterHeight, hasCatchTray, nightMode, scale: scaleVal
  });

  const PALETTES = {
    brushed_steel:  { steel: '#C2CCD6', trim: '#DCE4EC', rubber: '#262C34', bay: '#7B8591', glow: '#00E5FF' },
    copper_chef:    { steel: '#C87D55', trim: '#E0A372', rubber: '#2B221E', bay: '#6F4A38', glow: '#FF9E2C' },
    matte_obsidian: { steel: '#4A525E', trim: '#9AA6B4', rubber: '#1C2026', bay: '#2E343D', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_steel;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const S = scaleVal;
  const trayH = hasCatchTray ? 0.145 * S : 0;
  const footH = 0.022 * S;
  const collarH = 0.072 * S;
  const bodyW = 0.48 * S;
  const bodyD = 0.38 * S;
  const bodyH = graterHeight * S;
  const taper = 0.76;
  const topW = bodyW * taper;
  const topD = bodyD * taper;
  const collarBotY = trayH + footH;
  const bodyBotY = collarBotY + collarH * 0.78;
  const bodyCenterY = bodyBotY + bodyH * 0.5;
  const bodyTopY = bodyBotY + bodyH;
  const crownH = 0.044 * S;
  const crownTopY = bodyTopY + crownH * 0.72;
  const handleSpan = topW * 0.68;
  const handleArchH = 0.21 * S;
  const handleTopY = crownTopY + handleArchH + 0.036 * S;
  const midHalfW = bodyW * 0.5 * (1 + taper) * 0.5;
  const midHalfD = bodyD * 0.5 * (1 + taper) * 0.5;
  const tiltZ = Math.atan2((bodyD * 0.5) * (1 - taper), bodyH);
  const tiltX = Math.atan2((bodyW * 0.5) * (1 - taper), bodyH);

  const L = strictLayout({
    S, trayH, footH, collarH, bodyW, bodyD, bodyH, taper, topW, topD,
    collarBotY, bodyBotY, bodyCenterY, bodyTopY, crownH, crownTopY,
    handleSpan, handleArchH, handleTopY, midHalfW, midHalfD, tiltZ, tiltX,
    hasCatchTray
  });

  const matSteel = makeMat('mat_grater_steel', 'primary_surface', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, microKind: 'metal'
  });
  const matTrim = makeMat('mat_grater_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94
  });
  const matRubber = makeMat('mat_grater_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
  });
  const matBay = makeMat('mat_grater_bay', 'secondary_trim', {
    color: pal.bay, roughness: 0.52, metalness: 0.36, hdrMetalness: 0.65
  });
  const matGlass = makeMat('mat_grater_acrylic', 'glass_clear', {
    color: '#D8EEF8', roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.42, depthWrite: false
  });
  const matGlow = makeMat('mat_grater_led', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_steel;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_grater_steel) matByName.mat_grater_steel.color.set(p.steel);
    if (matByName.mat_grater_trim) matByName.mat_grater_trim.color.set(p.trim);
    if (matByName.mat_grater_rubber) matByName.mat_grater_rubber.color.set(p.rubber);
    if (matByName.mat_grater_bay) matByName.mat_grater_bay.color.set(p.bay);
    if (matByName.mat_grater_led) {
      matByName.mat_grater_led.color.set(gHex);
      setDayEmissive(matByName.mat_grater_led, gHex, 0.24);
      setNightEmissive(matByName.mat_grater_led, gHex, 1.45);
    }
  });

  // 1. Primary Tapered Stainless Tower
  const towerGeo = makeRoundedBox(L.bodyW, L.bodyH, L.bodyD, 0.036 * S, {
    segments: 3, smoothness: roleProfile.smoothness, taper: L.taper, taperAnchor: 'bottom'
  });
  const towerMesh = markNamedPart(makeMesh('grater_body_tower', towerGeo, matSteel));
  towerMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(towerMesh);
  towerGeo.dispose();

  // 2. Rolled Top Crown Cap & Corner Seam Beads
  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.topW + 0.024 * S, L.crownH, L.topD + 0.024 * S, 0.014 * S, 2, 2.6
  ));
  const crownMesh = markNamedPart(makeMesh('grater_top_crown', crownGeo, matTrim));
  crownMesh.position.set(0, L.bodyTopY + L.crownH * 0.22, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const rRivet = 0.013 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  const rSeam = 0.011 * S;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const pBot = [sx * (L.bodyW * 0.5 - 0.012 * S), L.bodyBotY + 0.01 * S, sz * (L.bodyD * 0.5 - 0.012 * S)];
      const pTop = [sx * (L.topW * 0.5 - 0.008 * S), L.bodyTopY, sz * (L.topD * 0.5 - 0.008 * S)];
      makeStrutBetween(`grater_corner_seam_${tag}`, pBot, pTop, [rSeam, rSeam * 0.88], matTrim, {
        embed: 0.008 * S, radialSeg: 8, parent: animGroup
      });

      const crRivet = makeMesh(`grater_crown_rivet_${tag}`, rivetGeo, matTrim);
      crRivet.position.set(sx * (L.topW * 0.42), L.crownTopY + 0.003 * S, sz * (L.topD * 0.40));
      animGroup.add(crRivet);
    }
  }

  // 3. Non-Slip Silicone Base Collar, Corner Feet, LED Showcase Accent & Brand Plaque
  const collarGeo = makeRoundedBox(L.bodyW + 0.036 * S, L.collarH, L.bodyD + 0.036 * S, 0.022 * S, 3, 2.5);
  const baseCollar = markNamedPart(makeMesh('grater_base_collar', collarGeo, matRubber));
  baseCollar.position.set(0, L.collarBotY + L.collarH * 0.5, 0);
  animGroup.add(baseCollar);
  collarGeo.dispose();

  const ledGeo = makeRoundedBox(L.bodyW * 0.62, 0.012 * S, 0.016 * S, 0.004 * S, 2, 2.4);
  const ledStrip = markNamedPart(makeMesh('grater_led_strip', ledGeo, matGlow, false));
  ledStrip.position.set(0, L.collarBotY + L.collarH * 0.20, (L.bodyD + 0.036 * S) * 0.5 + 0.002 * S);
  animGroup.add(ledStrip);
  ledGeo.dispose();

  const footGeo = makeRoundedBox(0.075 * S, L.footH, 0.075 * S, 0.008 * S, 2, 2.4);
  const footY = L.hasCatchTray ? L.trayH + L.footH * 0.5 : L.footH * 0.5;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`grater_base_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.42), footY, sz * (L.bodyD * 0.40));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const brandPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.044 * S, 0.018 * S, 0.005 * S, 2, 2.5));
  const brandPlate = markNamedPart(makeMesh('grater_brand_plate', brandPlateGeo, matTrim));
  mountOnBounds(brandPlate, baseCollar, '+z', 0.006 * S, [0, 0.008 * S, 0], animGroup);
  brandPlateGeo.dispose();

  const matBrandDecal = makeCanvasDecal('mat_grater_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B2028';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CHEF PRO · 18/8', w * 0.5, h * 0.52, w - 40);
  }, { width: 512, height: 128, roughness: 0.28, metalness: 0.35 });
  mountSurfaceDecal('grater_brand_decal', brandPlate, matBrandDecal, [0.155 * S, 0.034 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 4. Four Functional Grating Faces (+Z Coarse, -Z Fine Zester, +X Mandoline Slicer, -X Medium Shred)
  const matCoarseDecal = makeCanvasDecal('mat_grater_coarse_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#9BA6B2';
    ctx2d.fillRect(0, 0, w, h);
    const cols = 5, rows = 6;
    const padX = 56, padY = 54;
    const stepX = (w - padX * 2) / (cols - 1);
    const stepY = (h - padY * 2) / (rows - 1);
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const cx = padX + c * stepX + (r % 2 === 1 ? stepX * 0.22 : -stepX * 0.12);
        const cy = padY + r * stepY;
        ctx2d.fillStyle = '#1E242B';
        ctx2d.beginPath();
        ctx2d.ellipse(cx, cy, 17, 26, 0, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#EEF4FA';
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy + 8, 17, 0.15 * Math.PI, 0.85 * Math.PI);
        ctx2d.stroke();
      }
    }
  }, { width: 512, height: 512, roughness: 0.30, metalness: 0.45 });

  const matZesterDecal = makeCanvasDecal('mat_grater_zester_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#9BA6B2';
    ctx2d.fillRect(0, 0, w, h);
    const cols = 9, rows = 10;
    const padX = 48, padY = 52;
    const stepX = (w - padX * 2) / (cols - 1);
    const stepY = (h - padY * 2) / (rows - 1);
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const cx = padX + c * stepX + (r % 2 === 1 ? stepX * 0.25 : 0);
        const cy = padY + r * stepY;
        ctx2d.fillStyle = '#20262E';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, 8, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.fillStyle = '#F2F7FC';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy + 5, 4, 0, Math.PI * 2);
        ctx2d.fill();
      }
    }
    ctx2d.fillStyle = '#262E38';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('FINE ZEST · 304', w * 0.5, h - 18, w - 60);
  }, { width: 512, height: 512, roughness: 0.32, metalness: 0.45 });

  const matSlicerDecal = makeCanvasDecal('mat_grater_slicer_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#98A3AF';
    ctx2d.fillRect(0, 0, w, h);
    for (let i = 0; i < 3; i++) {
      const y = 128 + i * 128;
      ctx2d.fillStyle = '#181D24';
      ctx2d.fillRect(54, y - 16, w - 108, 32);
      ctx2d.fillStyle = '#E8F0F8';
      ctx2d.fillRect(54, y + 12, w - 108, 8);
    }
  }, { width: 512, height: 512, roughness: 0.28, metalness: 0.46 });

  const matMediumDecal = makeCanvasDecal('mat_grater_medium_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#9BA6B2';
    ctx2d.fillRect(0, 0, w, h);
    const cols = 6, rows = 8;
    const padX = 52, padY = 48;
    const stepX = (w - padX * 2) / (cols - 1);
    const stepY = (h - padY * 2) / (rows - 1);
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const cx = padX + c * stepX;
        const cy = padY + r * stepY;
        ctx2d.fillStyle = '#1F252D';
        ctx2d.beginPath();
        ctx2d.ellipse(cx, cy, 11, 18, 0, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = '#E6EEF6';
        ctx2d.lineWidth = 4;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy + 5, 11, 0.1 * Math.PI, 0.9 * Math.PI);
        ctx2d.stroke();
      }
    }
  }, { width: 512, height: 512, roughness: 0.30, metalness: 0.45 });

  const faceConfigs = [
    { key: 'coarse', rotY: 0, tilt: L.tiltZ, pos: [0, L.bodyCenterY, L.midHalfD], w: L.topW * 0.84, h: L.bodyH * 0.78, decal: matCoarseDecal },
    { key: 'zester', rotY: Math.PI, tilt: L.tiltZ, pos: [0, L.bodyCenterY, -L.midHalfD], w: L.topW * 0.84, h: L.bodyH * 0.78, decal: matZesterDecal },
    { key: 'slicer', rotY: Math.PI * 0.5, tilt: L.tiltX, pos: [L.midHalfW, L.bodyCenterY, 0], w: L.topD * 0.82, h: L.bodyH * 0.78, decal: matSlicerDecal },
    { key: 'medium', rotY: -Math.PI * 0.5, tilt: L.tiltX, pos: [-L.midHalfW, L.bodyCenterY, 0], w: L.topD * 0.82, h: L.bodyH * 0.78, decal: matMediumDecal }
  ];

  const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.topW * 0.64, 0.016 * S, 0.016 * S, 0.004 * S, 1, 2.4));
  const bladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.topD * 0.60, 0.024 * S, 0.022 * S, 0.005 * S, 1, 2.5));

  for (const fc of faceConfigs) {
    const faceGrp = makeGroup(`grater_face_${fc.key}_grp`);
    faceGrp.rotation.order = 'YXZ';
    faceGrp.position.set(fc.pos[0], fc.pos[1], fc.pos[2]);
    faceGrp.rotation.set(-fc.tilt, fc.rotY, 0);
    animGroup.add(faceGrp);

    const frameGeo = makeRecessedPanel(fc.w, fc.h, 0.024 * S, 0.022 * S, 0.012 * S, 0.005 * S);
    const frameMesh = markNamedPart(makeMesh(`grater_face_${fc.key}_frame`, frameGeo, matTrim));
    frameMesh.position.set(0, 0, 0.008 * S);
    faceGrp.add(frameMesh);
    frameGeo.dispose();

    const plateGeo = makeRoundedBox(fc.w - 0.048 * S, fc.h - 0.048 * S, 0.008 * S, 0.002 * S, 1, 2.4);
    const plateMesh = makeMesh(`grater_face_${fc.key}_plate`, plateGeo, matBay);
    plateMesh.position.set(0, 0, 0.011 * S);
    faceGrp.add(plateMesh);
    plateGeo.dispose();

    mountSurfaceDecal(`grater_decal_${fc.key}`, plateMesh, fc.decal, [fc.w - 0.056 * S, fc.h - 0.056 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: faceGrp
    });

    if (fc.key === 'coarse') {
      for (let i = 0; i < 4; i++) {
        const ry = (i - 1.5) * (fc.h * 0.19);
        const ridge = makeMesh(`grater_coarse_ridge_${i + 1}`, ridgeGeo, matTrim);
        ridge.position.set(0, ry, 0.018 * S);
        ridge.rotation.x = 0.35;
        faceGrp.add(ridge);
      }
    } else if (fc.key === 'slicer') {
      for (let i = 0; i < 3; i++) {
        const by = (i - 1) * (fc.h * 0.24);
        const blade = makeMesh(`grater_slicer_blade_${i + 1}`, bladeGeo, matTrim);
        blade.position.set(0, by, 0.019 * S);
        blade.rotation.x = 0.42;
        faceGrp.add(blade);
      }
    }
  }
  ridgeGeo.dispose();
  bladeGeo.dispose();

  // 5. Ergonomic Arched Top Handle (XY-plane strap with widthHint: [0, 0, 1] + Rubber Grip Sleeve)
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.046 * S, 0.095 * S, 0.008 * S, 2, 2.5));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const bx = sx * (L.handleSpan * 0.5);
    const brk = markNamedPart(makeMesh(`grater_handle_bracket_${tag}`, bracketGeo, matTrim));
    brk.position.set(bx, L.crownTopY + 0.016 * S, 0);
    animGroup.add(brk);

    for (const sz of [-1, 1]) {
      const hr = makeMesh(`grater_handle_rivet_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matTrim);
      hr.position.set(bx, L.crownTopY + 0.036 * S, sz * 0.028 * S);
      animGroup.add(hr);
    }
  }
  bracketGeo.dispose();
  rivetGeo.dispose();

  const archPts = [
    [-L.handleSpan * 0.5, L.crownTopY + 0.020 * S, 0],
    [-L.handleSpan * 0.46, L.crownTopY + L.handleArchH * 0.72, 0],
    [-L.handleSpan * 0.24, L.crownTopY + L.handleArchH, 0],
    [0, L.crownTopY + L.handleArchH + 0.010 * S, 0],
    [L.handleSpan * 0.24, L.crownTopY + L.handleArchH, 0],
    [L.handleSpan * 0.46, L.crownTopY + L.handleArchH * 0.72, 0],
    [L.handleSpan * 0.5, L.crownTopY + 0.020 * S, 0]
  ];
  const rHandle = 0.036 * S;
  const archGeo = makeTaperedTube(archPts, rHandle, 22, 10, {
    profile: 'strap', widthHint: [0, 0, 1], aspect: 0.42
  });
  const archMesh = markNamedPart(makeMesh('grater_handle_arch', archGeo, matTrim));
  animGroup.add(archMesh);
  archGeo.dispose();

  const gripPts = [
    [-L.handleSpan * 0.30, L.crownTopY + L.handleArchH * 0.96, 0],
    [-L.handleSpan * 0.14, L.crownTopY + L.handleArchH + 0.008 * S, 0],
    [0, L.crownTopY + L.handleArchH + 0.012 * S, 0],
    [L.handleSpan * 0.14, L.crownTopY + L.handleArchH + 0.008 * S, 0],
    [L.handleSpan * 0.30, L.crownTopY + L.handleArchH * 0.96, 0]
  ];
  const rGrip = 0.034 * S;
  const gripGeo = makeTaperedTube(gripPts, [rGrip * 0.88, rGrip, rGrip * 1.04, rGrip, rGrip * 0.88], 16, 12, {
    profile: 'round'
  });
  const gripMesh = markNamedPart(makeMesh('grater_handle_grip', gripGeo, matRubber));
  animGroup.add(gripMesh);
  gripGeo.dispose();

  const ribGeo = new THREE.TorusGeometry(rGrip * 1.04, 0.0055 * S, 6, 14);
  for (let i = 0; i < 5; i++) {
    const rx = (i - 2) * (L.handleSpan * 0.11);
    const ry = L.crownTopY + L.handleArchH + 0.011 * S - Math.abs(i - 2) * 0.0025 * S;
    const rib = makeMesh(`grater_handle_rib_${i + 1}`, ribGeo, matTrim);
    rib.position.set(rx, ry, 0);
    rib.rotation.y = Math.PI * 0.5;
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // 6. Optional Removable Acrylic Measurement Catch Tray (hasCatchTray)
  if (L.hasCatchTray) {
    const trayPadGeo = makeRoundedBox(L.bodyW + 0.020 * S, 0.018 * S, L.bodyD + 0.020 * S, 0.008 * S, 2, 2.5);
    const trayPad = markNamedPart(makeMesh('grater_tray_pad', trayPadGeo, matRubber));
    trayPad.position.set(0, 0.009 * S, 0);
    animGroup.add(trayPad);
    trayPadGeo.dispose();

    const trayGeo = makeRecessedPanel(
      L.bodyW + 0.028 * S, L.trayH - 0.014 * S, L.bodyD + 0.028 * S,
      0.026 * S, (L.trayH - 0.014 * S) * 0.78, 0.008 * S, { upAxis: '+y' }
    );
    const trayMesh = markNamedPart(makeMesh('grater_catch_tray', trayGeo, matGlass, false));
    trayMesh.position.set(0, 0.014 * S + (L.trayH - 0.014 * S) * 0.5, 0);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.072 * S, 0.085 * S, 0.006 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
      const latch = makeMesh(`grater_tray_latch_${sx > 0 ? 'l' : 'r'}`, latchGeo, matTrim);
      latch.position.set(sx * ((L.bodyW + 0.036 * S) * 0.5 + 0.006 * S), L.trayH + 0.016 * S, 0);
      animGroup.add(latch);
    }
    latchGeo.dispose();

    const matScaleDecal = makeCanvasDecal('mat_grater_tray_scale', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = '#FFFFFF';
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.42, 18);
      ctx2d.lineTo(w * 0.42, h - 18);
      ctx2d.stroke();
      const labels = ['200ml', '150ml', '100ml', '50ml'];
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'left';
      ctx2d.textBaseline = 'middle';
      for (let i = 0; i < labels.length; i++) {
        const y = 30 + i * 32;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.30, y);
        ctx2d.lineTo(w * 0.48, y);
        ctx2d.stroke();
        ctx2d.fillText(labels[i], w * 0.52, y, w * 0.42);
      }
    }, { width: 256, height: 160, roughness: 0.22, metalness: 0.15 });
    mountSurfaceDecal('grater_tray_scale_decal', trayMesh, matScaleDecal, [0.15 * S, 0.095 * S], {
      face: '+z', offsetUV: [0.10 * S, 0], surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }

  addSocket('label_anchor', animGroup, [0, L.handleTopY + 0.10 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_metal_grater_main',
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