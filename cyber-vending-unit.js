// Asset: cyber_vending_unit | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Stylized cyberpunk vending machine with recessed illuminated showcase, hinged pickup hatch, holo-marquee, and detailed rear condenser.

export const meta = {
  id: 'cyber_vending_unit',
  name: 'Cyber Vending Unit',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'illuminated_signage', 'customizable_colorway'],
  sceneTags: ['cyberpunk', 'vending', 'retro_tech', 'neon', 'prop', 'street', 'sci-fi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Dispensing bay interior slot for vended cyber-drink cans or pickup items',
    top_stack: 'Top chassis deck for mounting rooftop holo-signs, AC units, or small props',
    slot_1: 'Side rail accessory mount for card scanners, cables, or small street props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'neo_tokyo_red',
      options: ['neo_tokyo_red', 'synth_indigo', 'industrial_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    unitWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.08,
      min: 0.90,
      max: 1.30,
      step: 0.05
    },
    hasHoloMarquee: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Neo-Tokyo Hero Unit',
      values: { colorway: 'neo_tokyo_red', accentColor: '', unitWidth: 1.08, hasHoloMarquee: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Alley Unit',
      values: { colorway: 'industrial_amber', accentColor: '', unitWidth: 0.90, hasHoloMarquee: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Synth Kiosk',
      values: { colorway: 'synth_indigo', accentColor: '', unitWidth: 1.30, hasHoloMarquee: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Neon Active',
      values: { colorway: 'neo_tokyo_red', accentColor: '#00E5FF', unitWidth: 1.10, hasHoloMarquee: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Low-Profile Kiosk',
      values: { colorway: 'synth_indigo', accentColor: '#FF3B6B', unitWidth: 1.20, hasHoloMarquee: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'cyber_energy_can',
    'neon_street_terminal',
    'alley_power_junction',
    'holo_ramen_sign'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeTaperedTube,
    makeBeveledExtrude, makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['neo_tokyo_red', 'synth_indigo', 'industrial_amber'], 'neo_tokyo_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const unitWidth = clamp(options.unitWidth, 0.90, 1.30, 1.08);
  const hasHoloMarquee = options.hasHoloMarquee !== undefined ? Boolean(options.hasHoloMarquee) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, unitWidth, hasHoloMarquee, openAmount, nightMode, scale: scaleVal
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
    neo_tokyo_red:    { body: '#C93B4B', trim: '#2E333B', steel: '#B8C4D0', accent: '#3A414A', glow: '#00E5FF', canA: '#00E5FF', canB: '#FF9E2C', canC: '#FF3B6B' },
    synth_indigo:     { body: '#36446E', trim: '#232833', steel: '#C2CDD8', accent: '#4C5B85', glow: '#FF3B6B', canA: '#FF3B6B', canB: '#00E5FF', canC: '#56A846' },
    industrial_amber: { body: '#D48A3B', trim: '#2C3138', steel: '#AEB9C4', accent: '#48505C', glow: '#FF9E2C', canA: '#FF9E2C', canB: '#2F6FD6', canC: '#C93B4B' }
  };
  const pal = PALETTES[colorway] || PALETTES.neo_tokyo_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.20, 2.60, 2.38);
  const footH = 0.055 * S;
  const plinthH = 0.085 * S;
  const chassisW = unitWidth * S;
  const chassisH = 1.66 * S;
  const rearD = 0.58 * S;
  const chassisBaseY = footH + plinthH;
  const chassisCenterY = chassisBaseY + chassisH * 0.5;
  const chassisTopY = chassisBaseY + chassisH;
  const roofCapH = 0.068 * S;
  const roofTopY = chassisTopY + roofCapH;
  const frontWallZ = rearD * 0.5;

  const bayD = 0.16 * S;
  const bayRecess = 0.11 * S;
  const bayCenterZ = frontWallZ + bayD * 0.5 - 0.018 * S;
  const bayFrontZ = bayCenterZ + bayD * 0.5;
  const bayInnerBackZ = bayFrontZ - bayRecess;

  const showW = chassisW * 0.58;
  const showH = chassisH * 0.54;
  const showX = chassisW * 0.14;
  const showY = chassisBaseY + chassisH * 0.66;

  const ctrlW = chassisW * 0.27;
  const ctrlH = showH;
  const ctrlX = -chassisW * 0.315;
  const ctrlY = showY;

  const dispW = chassisW * 0.78;
  const dispH = chassisH * 0.25;
  const dispX = 0;
  const dispY = chassisBaseY + chassisH * 0.19;

  const marqueeH = 0.28 * S;
  const marqueeW = chassisW * 0.94;
  const marqueeY = roofTopY + 0.10 * S + marqueeH * 0.5;

  const L = strictLayout({
    S, smooth, footH, plinthH, chassisW, chassisH, rearD,
    chassisBaseY, chassisCenterY, chassisTopY, roofCapH, roofTopY, frontWallZ,
    bayD, bayRecess, bayCenterZ, bayFrontZ, bayInnerBackZ,
    showW, showH, showX, showY,
    ctrlW, ctrlH, ctrlX, ctrlY,
    dispW, dispH, dispX, dispY,
    marqueeH, marqueeW, marqueeY
  });

  const matBody = makeMat('mat_vend_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_vend_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.78, metalness: 0.06,
    microTexture: true, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_vend_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matAccent = makeMat('mat_vend_accent', 'secondary_trim', {
    color: pal.accent, roughness: 0.38, metalness: 0.42, hdrMetalness: 0.74
  });
  const matGlass = makeMat('mat_vend_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.28, depthWrite: false, side: THREE.FrontSide
  });
  const matEmissive = makeMat('mat_vend_emissive', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matCanA = makeMat('mat_vend_can_a', 'metal_hardware', { color: pal.canA, roughness: 0.24, metalness: 0.52, hdrMetalness: 0.84 });
  const matCanB = makeMat('mat_vend_can_b', 'metal_hardware', { color: pal.canB, roughness: 0.24, metalness: 0.52, hdrMetalness: 0.84 });
  const matCanC = makeMat('mat_vend_can_c', 'metal_hardware', { color: pal.canC, roughness: 0.24, metalness: 0.52, hdrMetalness: 0.84 });

  const matScreenDecal = makeCanvasDecal('mat_vend_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1724';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CYBER-VEND', w * 0.5, 56, w - 36);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('UNIT 09 // READY', w * 0.5, 92, w - 36);
    for (let r = 0; r < 3; r++) {
      ctx2d.fillStyle = r === 0 ? '#00E5FF' : (r === 1 ? '#FF9E2C' : '#FF3B6B');
      ctx2d.fillRect(24, 118 + r * 36, w - 48, 22);
      ctx2d.fillStyle = '#0D1724';
      ctx2d.font = 'bold 16px monospace';
      ctx2d.fillText(`0${r + 1}  CREDITS: 15`, w * 0.5, 135 + r * 36, w - 60);
    }
  }, {
    width: 256, height: 256, roughness: 0.18, metalness: 0.08, transparent: false,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  const matMarqueeDecal = makeCanvasDecal('mat_vend_marquee_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'cyber_hex', {
      bgColor: '#111826', primaryColor: '#23324A', accentColor: glowHex, transparentBg: false
    });
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('NEO-BREW 24H', w * 0.5, h * 0.58, w - 56);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('SYNTH TONICS & ELECTROLYTES', w * 0.5, h * 0.82, w - 64);
  }, {
    width: 512, height: 160, roughness: 0.20, metalness: 0.10, transparent: false,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matSideStencil = makeCanvasDecal('mat_vend_side_stencil', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(8, 8, w - 16, 26);
    ctx2d.fillStyle = '#1C2026';
    for (let sx = 12; sx < w - 24; sx += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, 8);
      ctx2d.lineTo(sx + 14, 8);
      ctx2d.lineTo(sx + 6, 34);
      ctx2d.lineTo(sx - 8, 34);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('HV-440V', 14, 72, w - 28);
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('COOLANT INTAKE', 14, 102, w - 28);
  }, { width: 256, height: 128, roughness: 0.55, metalness: 0.08, transparent: true });

  const matBackPlate = makeCanvasDecal('mat_vend_back_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242A32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SERVICE PANEL B-09', w * 0.5, 48, w - 32);
    ctx2d.fillStyle = '#D8E2EC';
    ctx2d.font = '18px monospace';
    ctx2d.fillText('DISCONNECT POWER BEFORE', w * 0.5, 82, w - 32);
    ctx2d.fillText('OPENING CONDENSER BAY', w * 0.5, 106, w - 32);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.25, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.neo_tokyo_red;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_vend_body) matByName.mat_vend_body.color.set(p.body);
    if (matByName.mat_vend_trim) matByName.mat_vend_trim.color.set(p.trim);
    if (matByName.mat_vend_steel) matByName.mat_vend_steel.color.set(p.steel);
    if (matByName.mat_vend_accent) matByName.mat_vend_accent.color.set(p.accent);
    if (matByName.mat_vend_can_a) matByName.mat_vend_can_a.color.set(p.canA);
    if (matByName.mat_vend_can_b) matByName.mat_vend_can_b.color.set(p.canB);
    if (matByName.mat_vend_can_c) matByName.mat_vend_can_c.color.set(p.canC);
    if (matByName.mat_vend_emissive) {
      matByName.mat_vend_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_vend_emissive, gHex, 0.24);
      setNightEmissive(matByName.mat_vend_emissive, gHex, 1.45);
    }
    if (matByName.mat_vend_screen_decal) {
      setDayEmissive(matByName.mat_vend_screen_decal, gHex, 0.22);
      setNightEmissive(matByName.mat_vend_screen_decal, gHex, 0.95);
    }
    if (matByName.mat_vend_marquee_decal) {
      setDayEmissive(matByName.mat_vend_marquee_decal, gHex, 0.24);
      setNightEmissive(matByName.mat_vend_marquee_decal, gHex, 1.15);
    }
  });

  // 1. Primary Massing: Leveling Feet, Plinth, Main Chassis & Stepped Roof Cowling
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, L.footH, 0.12 * S, 0.016 * S, 2, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`vend_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
      foot.position.set(sx * (L.chassisW * 0.5 - 0.11 * S), L.footH * 0.5, sz * (L.rearD * 0.5 - 0.10 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW * 0.94, L.plinthH + 0.016 * S, L.rearD * 0.94, 0.018 * S, 2, L.smooth));
  const plinthMesh = markNamedPart(makeMesh('vend_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const chassisGeo = makeRoundedBox(L.chassisW, L.chassisH, L.rearD, 0.042 * S, {
    segments: 2, smoothness: L.smooth, taper: 0.975, taperAnchor: 'bottom'
  });
  const chassisMesh = markNamedPart(makeMesh('vend_chassis', chassisGeo, matBody));
  chassisMesh.position.set(0, L.chassisCenterY, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const roofCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW - 0.05 * S, L.roofCapH + 0.015 * S, L.rearD - 0.05 * S, 0.022 * S, 2, L.smooth));
  const roofCap = markNamedPart(makeMesh('vend_roof_cap', roofCapGeo, matAccent));
  roofCap.position.set(0, L.chassisTopY + L.roofCapH * 0.5 - 0.008 * S, 0);
  animGroup.add(roofCap);
  roofCapGeo.dispose();

  const roofRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.chassisW * 0.72, 0.024 * S, 0.042 * S, 0.007 * S, 1, 2.6));
  for (const [ri, rz] of [[1, -0.14 * S], [2, 0.0], [3, 0.14 * S]]) {
    const rib = makeMesh(`vend_roof_rib_${ri}`, roofRibGeo, matTrim);
    rib.position.set(0, L.roofTopY + 0.006 * S, rz);
    animGroup.add(rib);
  }
  roofRibGeo.dispose();

  // Corner Armor Bumpers & Chunky Rivets
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.chassisH * 0.94, 0.056 * S, 0.014 * S, 2, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bumper = makeMesh(`vend_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matTrim);
      bumper.position.set(sx * (L.chassisW * 0.5 - 0.014 * S), L.chassisCenterY, sz * (L.rearD * 0.5 - 0.014 * S));
      animGroup.add(bumper);
      for (const [rvIdx, ryFrac] of [[1, 0.18], [2, 0.82]]) {
        const rivet = makeMesh(`vend_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${rvIdx}`, rivetGeo, matSteel);
        rivet.position.set(sx * (L.chassisW * 0.5 + 0.010 * S), L.chassisBaseY + L.chassisH * ryFrac, sz * (L.rearD * 0.5 - 0.012 * S));
        animGroup.add(rivet);
      }
    }
  }
  bumperGeo.dispose();
  rivetGeo.dispose();

  // 2. Front Upper Illuminated Showcase Recess + Shelves + Cyber-Drink Cans + Glass
  const showFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.showW, L.showH, L.bayD, 0.042 * S, L.bayRecess, 0.014 * S, { upAxis: '+z' }));
  const showFrame = markNamedPart(makeMesh('vend_showcase_bay', showFrameGeo, matTrim));
  showFrame.position.set(L.showX, L.showY, L.bayCenterZ);
  animGroup.add(showFrame);
  showFrameGeo.dispose();

  const lightStripGeo = makeRoundedBox(L.showW - 0.11 * S, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.5);
  const lightStrip = makeMesh('vend_showcase_light', lightStripGeo, matEmissive, false);
  lightStrip.position.set(L.showX, L.showY + L.showH * 0.5 - 0.056 * S, L.bayFrontZ - 0.045 * S);
  animGroup.add(lightStrip);
  lightStripGeo.dispose();

  const shelfW = L.showW - 0.095 * S;
  const shelfD = L.bayRecess - 0.025 * S;
  const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(shelfW, 0.018 * S, shelfD, 0.005 * S, 1, 2.6));
  const rCan = 0.032 * S;
  const canH = 0.135 * S;
  const canGeo = makeLatheProfile([
    [0, 0], [rCan * 0.88, 0], [rCan, 0.014 * S], [rCan, canH - 0.018 * S],
    [rCan * 0.82, canH], [0, canH]
  ], 12);
  const canMats = [matCanA, matCanB, matCanC];
  const shelfCols = unitWidth >= 1.15 ? 4 : 3;

  for (let row = 0; row < 3; row++) {
    const shelfY = L.showY - L.showH * 0.34 + row * (L.showH * 0.28);
    const shelf = makeMesh(`vend_shelf_${row + 1}`, shelfGeo, matSteel);
    shelf.position.set(L.showX, shelfY, L.bayInnerBackZ + shelfD * 0.5 + 0.004 * S);
    animGroup.add(shelf);

    for (let col = 0; col < shelfCols; col++) {
      const uCol = shelfCols > 1 ? (col / (shelfCols - 1) - 0.5) : 0;
      const canX = L.showX + uCol * (shelfW - 0.11 * S);
      const can = makeMesh(`vend_can_r${row + 1}_c${col + 1}`, canGeo, canMats[(row + col) % 3]);
      can.position.set(canX, shelfY + 0.008 * S, L.bayInnerBackZ + shelfD * 0.52);
      animGroup.add(can);
    }
  }
  shelfGeo.dispose();

  const showGlassGeo = makeRoundedBox(L.showW - 0.088 * S, L.showH - 0.088 * S, 0.012 * S, 0.004 * S, 1, 2.2);
  const showGlass = markNamedPart(makeMesh('vend_showcase_glass', showGlassGeo, matGlass, false));
  showGlass.position.set(L.showX, L.showY, L.bayFrontZ - 0.014 * S);
  animGroup.add(showGlass);
  showGlassGeo.dispose();

  // 3. Front Right Control Column (Touchscreen, Keypad, Card Reader, Coin Return)
  const ctrlGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ctrlW, L.ctrlH, L.bayD, 0.022 * S, 2, L.smooth));
  const ctrlMesh = markNamedPart(makeMesh('vend_control_panel', ctrlGeo, matAccent));
  ctrlMesh.position.set(L.ctrlX, L.ctrlY, L.bayCenterZ);
  animGroup.add(ctrlMesh);
  ctrlGeo.dispose();

  const screenFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.ctrlW * 0.80, L.ctrlH * 0.34, 0.036 * S, 0.016 * S, 0.016 * S, 0.006 * S, { upAxis: '+z' }));
  const screenFrame = makeMesh('vend_screen_bezel', screenFrameGeo, matTrim);
  screenFrame.position.set(L.ctrlX, L.ctrlY + L.ctrlH * 0.25, L.bayFrontZ + 0.006 * S);
  animGroup.add(screenFrame);
  screenFrameGeo.dispose();

  mountSurfaceDecal('vend_touchscreen', screenFrame, matScreenDecal, [L.ctrlW * 0.64, L.ctrlH * 0.26], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.014 * S,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.028 * S, 0.022 * S, 0.005 * S, 1, 2.4));
  for (let br = 0; br < 3; br++) {
    for (let bc = 0; bc < 3; bc++) {
      const btn = makeMesh(`vend_key_${br}_${bc}`, btnGeo, (br === 2 && bc === 2) ? matEmissive : matSteel, false);
      btn.position.set(
        L.ctrlX + (bc - 1) * 0.052 * S,
        L.ctrlY - 0.02 * S - br * 0.046 * S,
        L.bayFrontZ + 0.006 * S
      );
      animGroup.add(btn);
    }
  }
  btnGeo.dispose();

  const scannerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.ctrlW * 0.68, 0.085 * S, 0.028 * S, 0.008 * S, 1, 2.6));
  const scanner = makeMesh('vend_card_scanner', scannerGeo, matTrim);
  scanner.position.set(L.ctrlX, L.ctrlY - L.ctrlH * 0.31, L.bayFrontZ + 0.008 * S);
  animGroup.add(scanner);
  scannerGeo.dispose();

  const scanLedGeo = makeRoundedBox(L.ctrlW * 0.44, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.2);
  const scanLed = makeMesh('vend_scanner_led', scanLedGeo, matEmissive, false);
  scanLed.position.set(L.ctrlX, L.ctrlY - L.ctrlH * 0.31 + 0.024 * S, L.bayFrontZ + 0.022 * S);
  animGroup.add(scanLed);
  scanLedGeo.dispose();

  // 4. Lower Recessed Dispensing Bay + Articulated Hatch (door_l_pivot) + Vended Can
  const dispFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.dispW, L.dispH, L.bayD, 0.044 * S, L.bayRecess, 0.014 * S, { upAxis: '+z' }));
  const dispFrame = markNamedPart(makeMesh('vend_dispense_bay', dispFrameGeo, matTrim));
  dispFrame.position.set(L.dispX, L.dispY, L.bayCenterZ);
  animGroup.add(dispFrame);
  dispFrameGeo.dispose();

  const vendedCan = markNamedPart(makeMesh('vend_vended_can', canGeo, matCanA));
  vendedCan.position.set(L.dispX + 0.06 * S, L.dispY - L.dispH * 0.5 + 0.046 * S, L.bayInnerBackZ + 0.048 * S);
  vendedCan.rotation.z = Math.PI * 0.48;
  vendedCan.rotation.y = 0.28;
  animGroup.add(vendedCan);
  canGeo.dispose();

  const hatchW = L.dispW - 0.098 * S;
  const hatchH = L.dispH - 0.098 * S;
  const hatchThick = 0.020 * S;
  const doorHingeX = L.dispX - hatchW * 0.5;
  const doorHingeZ = L.bayFrontZ - 0.010 * S;

  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [doorHingeX, L.dispY, doorHingeZ], {
    role: 'dispense_hatch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.35, 0] });

  const hatchFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(hatchW, hatchH, hatchThick, 0.008 * S, 1, 2.5));
  const hatchMesh = markNamedPart(makeMesh('vend_dispense_hatch', hatchFrameGeo, matGlass, false));
  hatchMesh.position.set(hatchW * 0.5, 0, hatchThick * 0.5);
  doorLOffset.add(hatchMesh);
  hatchFrameGeo.dispose();

  const hatchBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(hatchW * 0.86, 0.028 * S, 0.024 * S, 0.007 * S, 1, 2.5));
  const hatchBar = makeMesh('vend_hatch_handle', hatchBarGeo, matSteel);
  hatchBar.position.set(hatchW * 0.5, hatchH * 0.30, hatchThick + 0.008 * S);
  doorLOffset.add(hatchBar);
  hatchBarGeo.dispose();

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, hatchH * 0.82, 8);
  const hingeKnuckle = makeMesh('vend_hatch_hinge_pin', hingeKnuckleGeo, matSteel);
  hingeKnuckle.position.set(0, 0, 0);
  doorLOffset.add(hingeKnuckle);
  hingeKnuckleGeo.dispose();

  // 5. Optional Rooftop Holo-Marquee Canopy + Asymmetric Antenna Beacon (structure knob)
  if (hasHoloMarquee) {
    const pylonOffsetX = L.marqueeW * 0.36;
    for (const [pIdx, sx] of [[1, -1], [2, 1]]) {
      makeStrutBetween(
        `vend_marquee_pylon_${pIdx}`,
        [sx * pylonOffsetX, L.roofTopY - 0.015 * S, 0.02 * S],
        [sx * pylonOffsetX, L.marqueeY - L.marqueeH * 0.44, 0.02 * S],
        0.026 * S, matSteel, { embed: 0.02 * S, radialSeg: 10, parent: animGroup }
      );
    }

    const marqueeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.marqueeW, L.marqueeH, 0.14 * S, 0.024 * S, 2, L.smooth));
    const marqueeBox = markNamedPart(makeMesh('vend_holo_marquee', marqueeGeo, matTrim));
    marqueeBox.position.set(0, L.marqueeY, 0.02 * S);
    animGroup.add(marqueeBox);
    marqueeGeo.dispose();

    const marqueeNeonGeo = makeRoundedBox(L.marqueeW * 0.92, 0.022 * S, 0.156 * S, 0.006 * S, 1, 2.4);
    for (const [mIdx, myOff] of [[1, L.marqueeH * 0.48], [2, -L.marqueeH * 0.48]]) {
      const neonBar = makeMesh(`vend_marquee_neon_${mIdx}`, marqueeNeonGeo, matEmissive, false);
      neonBar.position.set(0, L.marqueeY + myOff, 0.02 * S);
      animGroup.add(neonBar);
    }
    marqueeNeonGeo.dispose();

    mountSurfaceDecal('vend_marquee_front_sign', marqueeBox, matMarqueeDecal, [L.marqueeW * 0.88, L.marqueeH * 0.74], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('vend_marquee_back_sign', marqueeBox, matMarqueeDecal, [L.marqueeW * 0.88, L.marqueeH * 0.74], {
      face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const antX = -L.marqueeW * 0.44;
    makeStrutBetween(
      'vend_antenna_mast',
      [antX, L.marqueeY + L.marqueeH * 0.42, -0.02 * S],
      [antX - 0.03 * S, L.marqueeY + L.marqueeH * 0.5 + 0.24 * S, -0.02 * S],
      [0.014 * S, 0.008 * S], matSteel, { embed: 0.015 * S, radialSeg: 8, parent: animGroup }
    );
    const rBeacon = 0.024 * S;
    const beacon = makeMesh('vend_antenna_beacon', new THREE.SphereGeometry(rBeacon, 10, 8), matEmissive, false);
    beacon.position.set(antX - 0.03 * S, L.marqueeY + L.marqueeH * 0.5 + 0.245 * S, -0.02 * S);
    animGroup.add(beacon);
  }

  // 6. Asymmetric Side Details: Right (-X) Coolant Conduit & Left (+X) Louvered Intake + Hazard Stencil
  const rPipe = 0.022 * S;
  const pipeX = -L.chassisW * 0.5;
  const conduitGeo = makeTaperedTube([
    [pipeX + 0.03 * S, L.chassisBaseY + L.chassisH * 0.78, -0.10 * S],
    [pipeX - 0.055 * S, L.chassisBaseY + L.chassisH * 0.78, -0.10 * S],
    [pipeX - 0.055 * S, L.chassisBaseY + L.chassisH * 0.22, -0.10 * S],
    [pipeX + 0.03 * S, L.chassisBaseY + L.chassisH * 0.22, -0.10 * S]
  ], rPipe, 18, 10);
  const conduitMesh = markNamedPart(makeMesh('vend_side_conduit', conduitGeo, matSteel));
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  const junctionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.20 * S, 0.16 * S, 0.012 * S, 1, 2.6));
  const junctionBox = makeMesh('vend_side_junction', junctionGeo, matAccent);
  junctionBox.position.set(pipeX - 0.022 * S, L.chassisBaseY + L.chassisH * 0.50, 0.04 * S);
  animGroup.add(junctionBox);
  junctionGeo.dispose();

  const intakeD = 0.055 * S;
  const intakeGeo = bakeConvexEdgeHighlight(makeRecessedPanel(intakeD, 0.42 * S, 0.34 * S, 0.028 * S, 0.026 * S, 0.008 * S, { upAxis: '+x' }));
  const intakePanel = markNamedPart(makeMesh('vend_side_intake', intakeGeo, matTrim));
  intakePanel.position.set(L.chassisW * 0.5 + intakeD * 0.5 - 0.016 * S, L.chassisBaseY + L.chassisH * 0.32, 0);
  animGroup.add(intakePanel);
  intakeGeo.dispose();

  const louverGeo = makeRoundedBox(0.020 * S, 0.014 * S, 0.26 * S, 0.004 * S, 1, 2.2);
  for (let lv = 0; lv < 5; lv++) {
    const louver = makeMesh(`vend_intake_louver_${lv + 1}`, louverGeo, matSteel);
    louver.position.set(L.chassisW * 0.5 + 0.018 * S, L.chassisBaseY + L.chassisH * 0.32 - 0.12 * S + lv * 0.06 * S, 0);
    louver.rotation.z = -0.25;
    animGroup.add(louver);
  }
  louverGeo.dispose();

  mountSurfaceDecal('vend_side_hazard_stencil', chassisMesh, matSideStencil, [0.34 * S, 0.17 * S], {
    face: '+x', offsetUV: [0, 0.36 * S], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 7. Back-3/4 Polish: Rear Condenser Radiator, Circular Exhaust Fan Shroud, Braided Power Cable & Spec Plate
  const backZ = -L.rearD * 0.5;
  const condW = L.chassisW * 0.68;
  const condH = L.chassisH * 0.34;
  const condD = 0.095 * S;
  const condY = L.chassisBaseY + L.chassisH * 0.28;
  const condGeo = bakeConvexEdgeHighlight(makeRoundedBox(condW, condH, condD, 0.018 * S, 2, 2.5));
  const condMesh = markNamedPart(makeMesh('vend_rear_condenser', condGeo, matAccent));
  condMesh.position.set(0, condY, backZ - condD * 0.5 + 0.022 * S);
  animGroup.add(condMesh);
  condGeo.dispose();

  const rFan = 0.15 * S;
  const shroudGeo = makeLatheProfile([
    [rFan * 0.80, 0], [rFan, 0], [rFan, 0.055 * S], [rFan * 0.80, 0.055 * S], [rFan * 0.80, 0]
  ], 16);
  const shroud = markNamedPart(makeMesh('vend_rear_fan_shroud', shroudGeo, matTrim));
  shroud.rotation.x = Math.PI * 0.5;
  shroud.position.set(L.chassisW * 0.14, condY, backZ - condD + 0.025 * S);
  animGroup.add(shroud);
  shroudGeo.dispose();

  const hubGeo = new THREE.CylinderGeometry(0.038 * S, 0.038 * S, 0.036 * S, 10);
  const hub = makeMesh('vend_rear_fan_hub', hubGeo, matSteel);
  hub.rotation.x = Math.PI * 0.5;
  hub.position.set(L.chassisW * 0.14, condY, backZ - condD + 0.005 * S);
  animGroup.add(hub);
  hubGeo.dispose();

  const bladeGeo = makeBeveledExtrude([
    [-0.016 * S, 0.02 * S], [0.026 * S, 0.02 * S], [0.020 * S, rFan * 0.78], [-0.024 * S, rFan * 0.72]
  ], 0.010 * S, 0.002 * S, { axis: 'z', bevelSegments: 1 });
  for (let b = 0; b < 5; b++) {
    const blade = makeMesh(`vend_fan_blade_${b + 1}`, bladeGeo, matSteel);
    blade.position.set(L.chassisW * 0.14, condY, backZ - condD + 0.004 * S);
    blade.rotation.z = (b / 5) * Math.PI * 2;
    animGroup.add(blade);
  }
  bladeGeo.dispose();

  const finGeo = makeRoundedBox(condW * 0.34, 0.016 * S, 0.036 * S, 0.004 * S, 1, 2.2);
  for (let f = 0; f < 6; f++) {
    const fin = makeMesh(`vend_cond_fin_${f + 1}`, finGeo, matSteel);
    fin.position.set(-condW * 0.26, condY - condH * 0.34 + f * (condH * 0.135), backZ - condD + 0.014 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const cableGeo = makeTaperedTube([
    [-L.chassisW * 0.30, L.chassisBaseY + L.chassisH * 0.72, backZ + 0.02 * S],
    [-L.chassisW * 0.36, L.chassisBaseY + L.chassisH * 0.60, backZ - 0.09 * S],
    [-L.chassisW * 0.34, L.chassisBaseY + L.chassisH * 0.28, backZ - 0.11 * S],
    [-L.chassisW * 0.24, L.footH + 0.04 * S, backZ - 0.05 * S],
    [-L.chassisW * 0.24, L.footH + 0.04 * S, backZ + 0.02 * S]
  ], 0.018 * S, 20, 8);
  const cableMesh = markNamedPart(makeMesh('vend_power_cable', cableGeo, matTrim));
  animGroup.add(cableMesh);
  cableGeo.dispose();

  mountSurfaceDecal('vend_rear_spec_plate', chassisMesh, matBackPlate, [0.36 * S, 0.18 * S], {
    face: '-z', offsetUV: [0.06 * S, 0.42 * S], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 8. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [L.dispX, L.dispY - L.dispH * 0.36, L.bayInnerBackZ + 0.05 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, hasHoloMarquee ? (L.marqueeY + L.marqueeH * 0.5) : L.roofTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.chassisW * 0.5 - 0.058 * S, L.chassisBaseY + L.chassisH * 0.50, 0.04 * S], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_vending_chassis',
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
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}