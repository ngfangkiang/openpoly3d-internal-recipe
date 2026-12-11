// Asset: cinema_popcorn_warmer | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Countertop vintage cinema popcorn warmer with twin hinged glass doors, tilting kettle & illuminated marquee.

export const meta = {
  id: 'cinema_popcorn_warmer',
  name: 'Cinema Popcorn Warmer',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'illuminated_marquee', 'customizable_colorway'],
  sceneTags: ['cinema', 'popcorn', 'warmer', 'retro', 'concession', 'arcade', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of heated warming deck for popcorn mounds, scoops, or snack props',
    top_stack: 'Crown roof platform beside exhaust vent for signage or small concession props',
    slot_1: 'Right-side dispenser caddy slot for striped popcorn cartons or drink cups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_crimson',
      options: ['classic_crimson', 'art_deco_teal', 'midnight_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinetWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.58,
      max: 0.92,
      step: 0.04
    },
    hasPopcornMound: {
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
      label: 'Classic Crimson Warmer',
      values: { colorway: 'classic_crimson', accentColor: '', cabinetWidth: 0.72, hasPopcornMound: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Cabinet',
      values: { colorway: 'art_deco_teal', accentColor: '', cabinetWidth: 0.58, hasPopcornMound: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Premiere Warmer',
      values: { colorway: 'classic_crimson', accentColor: '#FF9E2C', cabinetWidth: 0.92, hasPopcornMound: true, openAmount: 0.3, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late-Night Matinee Glow',
      values: { colorway: 'midnight_brass', accentColor: '#FF9E2C', cabinetWidth: 0.76, hasPopcornMound: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Teal Service Mode',
      values: { colorway: 'art_deco_teal', accentColor: '#00E5FF', cabinetWidth: 0.84, hasPopcornMound: false, openAmount: 0.65, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'cinema_ticket_booth_sign',
    'retro_soda_fountain_dispenser',
    'velvet_rope_stanchion',
    'striped_popcorn_bucket'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_crimson', 'art_deco_teal', 'midnight_brass'], 'classic_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetWidth = clamp(options.cabinetWidth, 0.58, 0.92, 0.72);
  const hasPopcornMound = options.hasPopcornMound !== undefined ? Boolean(options.hasPopcornMound) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, cabinetWidth, hasPopcornMound, openAmount, nightMode, scale: scaleVal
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
    classic_crimson: { enamel: '#B82936', trim: '#F6E8CC', brass: '#D8A648', steel: '#C2CCD6', dark: '#2E333C', glow: '#FF9E2C', carton: '#D93B48' },
    art_deco_teal:   { enamel: '#236E73', trim: '#F2E7D3', brass: '#E0B45A', steel: '#C6D0D9', dark: '#283238', glow: '#FFD166', carton: '#2E8B90' },
    midnight_brass:  { enamel: '#283142', trim: '#E8DEC8', brass: '#DFAA46', steel: '#B9C4CF', dark: '#1D2129', glow: '#FF9E2C', carton: '#C93B4B' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const cabW = cabinetWidth * S;
  const cabD = 0.54 * S;
  const footH = 0.044 * S;
  const baseH = 0.24 * S;
  const chamberH = 0.62 * S;
  const crownH = 0.20 * S;
  const postW = 0.052 * S;
  const deckY = footH + baseH;
  const crownY = deckY + chamberH;
  const topY = crownY + crownH;
  const innerW = cabW - postW * 2;
  const innerD = cabD - postW * 2;
  const rFoot = 0.032 * S;
  const rKettle = Math.min(innerW * 0.22, 0.125 * S);
  const rGauge = 0.044 * S;
  const rBulb = 0.014 * S;

  const L = strictLayout({
    S, cabW, cabD, footH, baseH, chamberH, crownH, postW,
    deckY, crownY, topY, innerW, innerD,
    rFoot, rKettle, rGauge, rBulb, hasPopcornMound
  });

  const matEnamel = makeMat('mat_cabinet_enamel', 'primary_surface', {
    color: pal.enamel, roughness: 0.34, metalness: 0.08,
    clearcoat: 0.45, clearcoatRoughness: 0.20,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_cabinet_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.56, metalness: 0.04
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_steel_kettle', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matDark = makeMat('mat_dark_rubber', 'metal_hardware', {
    color: pal.dark, roughness: 0.78, metalness: 0.10, microKind: 'rubber'
  });
  const matPopcorn = makeMat('mat_popcorn_gold', 'organic_skin', {
    color: '#F6D67B', roughness: 0.88, metalness: 0.0, aoMode: 'warm'
  });
  const matPopcornButter = makeMat('mat_popcorn_butter', 'organic_skin', {
    color: '#FFEBB0', roughness: 0.84, metalness: 0.0, aoMode: 'warm'
  });
  const matCarton = makeMat('mat_carton_accent', 'cloth_accent', {
    color: pal.carton, roughness: 0.76, metalness: 0.0
  });
  const matGlass = makeMat('mat_glass_panel', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.24, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_lamp_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matMarqueeDecal = makeCanvasDecal('mat_marquee_decal', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#5E111B');
    grad.addColorStop(0.5, '#8A1C28');
    grad.addColorStop(1, '#4C0D15');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F2C96B';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.strokeStyle = '#FFF3CF';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);
    ctx2d.fillStyle = '#FFE599';
    ctx2d.font = 'bold 74px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('POPCORN', w * 0.5, h * 0.46, w - 72);
    ctx2d.fillStyle = '#FFF8E1';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('FRESH · HOT · CINEMA', w * 0.5, h * 0.78, w - 84);
  }, {
    width: 512, height: 192, roughness: 0.30, metalness: 0.12, transparent: false,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matGaugeDecal = makeCanvasDecal('mat_temp_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.46;
    ctx2d.fillStyle = '#FFF8E8';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#2E333C';
    ctx2d.lineWidth = 6;
    ctx2d.stroke();
    for (let i = 0; i <= 8; i++) {
      const ang = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5;
      ctx2d.strokeStyle = i >= 6 ? '#C93B4B' : '#2E333C';
      ctx2d.lineWidth = i % 2 === 0 ? 6 : 3;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * r * 0.68, cy + Math.sin(ang) * r * 0.68);
      ctx2d.lineTo(cx + Math.cos(ang) * r * 0.88, cy + Math.sin(ang) * r * 0.88);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#2E333C';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('TEMP', cx, cy + r * 0.48, r * 1.1);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + Math.cos(-Math.PI * 0.22) * r * 0.66, cy + Math.sin(-Math.PI * 0.22) * r * 0.66);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D8A648';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.26, metalness: 0.08 });

  const matRearPlateDecal = makeCanvasDecal('mat_rear_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A2F38';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D8A648';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2C96B';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('STARLIGHT CINEMA CO.', w * 0.5, h * 0.36, w - 32);
    ctx2d.fillStyle = '#E5E7EB';
    ctx2d.font = '18px monospace';
    ctx2d.fillText('MODEL PW-88 · 220V · HOT', w * 0.5, h * 0.68, w - 32);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.25, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cabinet_enamel) matByName.mat_cabinet_enamel.color.set(p.enamel);
    if (matByName.mat_cabinet_trim) matByName.mat_cabinet_trim.color.set(p.trim);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_steel_kettle) matByName.mat_steel_kettle.color.set(p.steel);
    if (matByName.mat_dark_rubber) matByName.mat_dark_rubber.color.set(p.dark);
    if (matByName.mat_carton_accent) matByName.mat_carton_accent.color.set(p.carton);
    if (matByName.mat_lamp_glow) {
      matByName.mat_lamp_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lamp_glow, gHex, 0.25);
      setNightEmissive(matByName.mat_lamp_glow, gHex, 1.45);
    }
    if (matByName.mat_marquee_decal) {
      setDayEmissive(matByName.mat_marquee_decal, gHex, 0.16);
      setNightEmissive(matByName.mat_marquee_decal, gHex, 1.15);
    }
  });

  // 1. Feet & Lower Warming Base
  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 1.12, 0], [L.rFoot * 1.05, L.footH * 0.35],
    [L.rFoot * 0.78, L.footH * 0.80], [L.rFoot * 0.88, L.footH], [0, L.footH]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`warmer_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matDark);
      foot.position.set(sx * (L.cabW * 0.5 - 0.068 * S), 0, sz * (L.cabD * 0.5 - 0.068 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const baseGeo = makeRoundedBox(L.cabW, L.baseH, L.cabD, 0.020 * S, { segments: 2, smoothness: 2.4, taper: 0.97 });
  const baseMesh = markNamedPart(makeMesh('warmer_base_cabinet', baseGeo, matEnamel));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const baseSkirtGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.024 * S, 0.028 * S, L.cabD + 0.024 * S, 0.010 * S, 2, 2.5));
  const baseSkirt = makeMesh('warmer_base_skirt', baseSkirtGeo, matBrass);
  baseSkirt.position.set(0, L.footH + 0.018 * S, 0);
  animGroup.add(baseSkirt);
  baseSkirtGeo.dispose();

  const deckRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.022 * S, 0.026 * S, L.cabD + 0.022 * S, 0.009 * S, 2, 2.5));
  const deckRim = markNamedPart(makeMesh('warmer_deck_rim', deckRimGeo, matBrass));
  deckRim.position.set(0, L.deckY, 0);
  animGroup.add(deckRim);
  deckRimGeo.dispose();

  const heatingDeckGeo = makeRoundedBox(L.innerW + 0.012 * S, 0.018 * S, L.innerD + 0.012 * S, 0.006 * S, 1, 2.5);
  const heatingDeck = makeMesh('warmer_heating_deck', heatingDeckGeo, matSteel);
  heatingDeck.position.set(0, L.deckY + 0.014 * S, 0);
  animGroup.add(heatingDeck);
  heatingDeckGeo.dispose();

  // Front Recessed Control Panel + Toggle Switches + Dial Gauge
  const ctrlPanelW = Math.min(L.cabW * 0.68, 0.48 * S);
  const ctrlPanelH = L.baseH * 0.56;
  const ctrlPanelD = 0.032 * S;
  const ctrlGeo = makeRecessedPanel(ctrlPanelW, ctrlPanelH, ctrlPanelD, 0.018 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' });
  const ctrlPanel = markNamedPart(makeMesh('warmer_control_panel', ctrlGeo, matSteel));
  ctrlPanel.position.set(0, L.footH + L.baseH * 0.52, L.cabD * 0.5 + 0.004 * S);
  animGroup.add(ctrlPanel);
  ctrlGeo.dispose();

  const switchBaseGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.012 * S, 0.012 * S], [0, 0.012 * S]], 10);
  const toggleGeo = makeRoundedBox(0.012 * S, 0.032 * S, 0.018 * S, 0.004 * S, 1, 2.4);
  for (const [si, sxOff] of [[-0.30, -1], [-0.14, 0], [0.02, 1]].entries()) {
    const swX = sxOff[0] * ctrlPanelW;
    const swY = L.footH + L.baseH * 0.52;
    const swZ = L.cabD * 0.5 + 0.008 * S;
    const swBase = makeMesh(`control_switch_collar_${si + 1}`, switchBaseGeo, matBrass);
    swBase.rotation.x = Math.PI * 0.5;
    swBase.position.set(swX, swY, swZ);
    animGroup.add(swBase);

    const swToggle = makeMesh(`control_switch_toggle_${si + 1}`, toggleGeo, si === 0 ? matCarton : matDark);
    swToggle.position.set(swX, swY + 0.004 * S, swZ + 0.014 * S);
    swToggle.rotation.x = si === 2 ? -0.35 : 0.35;
    animGroup.add(swToggle);
  }
  switchBaseGeo.dispose();
  toggleGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.010 * S, 10, 8);
  const powerLed = makeMesh('control_power_led', ledGeo, matGlow, false);
  powerLed.position.set(-0.39 * ctrlPanelW, L.footH + L.baseH * 0.52, L.cabD * 0.5 + 0.012 * S);
  animGroup.add(powerLed);
  ledGeo.dispose();

  const gaugeBezelGeo = makeLatheProfile([
    [0, 0], [L.rGauge, 0], [L.rGauge, 0.016 * S], [L.rGauge * 0.88, 0.020 * S], [0, 0.020 * S]
  ], 18);
  const gaugeBezel = markNamedPart(makeMesh('warmer_temp_gauge', gaugeBezelGeo, matBrass));
  gaugeBezel.rotation.x = Math.PI * 0.5;
  gaugeBezel.position.set(0.28 * ctrlPanelW, L.footH + L.baseH * 0.52, L.cabD * 0.5 + 0.006 * S);
  animGroup.add(gaugeBezel);
  gaugeBezelGeo.dispose();

  mountSurfaceDecal('temp_gauge_dial', gaugeBezel, matGaugeDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // Back Service Plate, Louver Grille & Power Cord (Back-3/4 Polish)
  const louverGeo = makeRecessedPanel(L.cabW * 0.42, L.baseH * 0.48, 0.024 * S, 0.014 * S, 0.012 * S, 0.005 * S, { upAxis: '-z' });
  const rearLouver = makeMesh('warmer_rear_louver', louverGeo, matDark);
  rearLouver.position.set(-L.cabW * 0.16, L.footH + L.baseH * 0.50, -L.cabD * 0.5 - 0.004 * S);
  animGroup.add(rearLouver);
  louverGeo.dispose();

  const slatGeo = makeRoundedBox(L.cabW * 0.34, 0.010 * S, 0.014 * S, 0.003 * S, 1, 2.2);
  for (let i = 0; i < 3; i++) {
    const slat = makeMesh(`rear_louver_slat_${i + 1}`, slatGeo, matBrass);
    slat.position.set(-L.cabW * 0.16, L.footH + L.baseH * (0.38 + i * 0.12), -L.cabD * 0.5 - 0.010 * S);
    slat.rotation.x = -0.32;
    animGroup.add(slat);
  }
  slatGeo.dispose();

  mountSurfaceDecal('rear_spec_plate', baseMesh, matRearPlateDecal, [L.cabW * 0.28, L.baseH * 0.36], {
    face: '-z',
    offsetUV: [L.cabW * 0.22, 0.01 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const cordGeo = makeTaperedTube([
    [L.cabW * 0.26, L.footH + 0.055 * S, -L.cabD * 0.5 + 0.010 * S],
    [L.cabW * 0.28, L.footH + 0.035 * S, -L.cabD * 0.5 - 0.055 * S],
    [L.cabW * 0.18, 0.014 * S, -L.cabD * 0.5 - 0.085 * S],
    [L.cabW * 0.06, 0.012 * S, -L.cabD * 0.5 - 0.045 * S]
  ], 0.009 * S, 14, 8, { capEnds: true });
  const powerCord = makeMesh('warmer_power_cord', cordGeo, matDark);
  animGroup.add(powerCord);
  cordGeo.dispose();

  // 2. Corner Columns & 3-Sided Display Glass Chamber
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.chamberH + 0.018 * S, L.postW, 0.010 * S, 2, 2.4));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.016 * S, 0.028 * S, L.postW + 0.016 * S, 0.008 * S, 1, 2.4));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const px = sx * (L.cabW * 0.5 - L.postW * 0.5);
      const pz = sz * (L.cabD * 0.5 - L.postW * 0.5);
      const post = makeMesh(`chamber_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matBrass);
      post.position.set(px, L.deckY + L.chamberH * 0.5, pz);
      animGroup.add(post);

      for (const [ci, cy] of [[1, L.deckY + 0.024 * S], [2, L.crownY - 0.024 * S]]) {
        const collar = makeMesh(`post_collar_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${ci}`, collarGeo, matEnamel);
        collar.position.set(px, cy, pz);
        animGroup.add(collar);
      }

      const rivet = makeMesh(`post_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matTrim);
      rivet.position.set(px + sx * (L.postW * 0.45), L.deckY + L.chamberH * 0.5, pz + sz * (L.postW * 0.45));
      animGroup.add(rivet);
    }
  }
  postGeo.dispose();
  collarGeo.dispose();
  rivetGeo.dispose();

  const sideGlassGeo = makeRoundedBox(0.010 * S, L.chamberH - 0.024 * S, L.innerD + 0.012 * S, 0.002 * S, 1, 2.0);
  for (const sx of [-1, 1]) {
    const sGlass = makeMesh(`chamber_glass_${sx > 0 ? 'l' : 'r'}`, sideGlassGeo, matGlass, false);
    sGlass.position.set(sx * (L.cabW * 0.5 - L.postW * 0.5), L.deckY + L.chamberH * 0.5, 0);
    animGroup.add(sGlass);
  }
  sideGlassGeo.dispose();

  const rearGlassGeo = makeRoundedBox(L.innerW + 0.012 * S, L.chamberH - 0.024 * S, 0.010 * S, 0.002 * S, 1, 2.0);
  const rearGlass = makeMesh('chamber_glass_back', rearGlassGeo, matGlass, false);
  rearGlass.position.set(0, L.deckY + L.chamberH * 0.5, -(L.cabD * 0.5 - L.postW * 0.5));
  animGroup.add(rearGlass);
  rearGlassGeo.dispose();

  // 3. Twin Hinged Front Glass Service Doors (door_l_pivot & door_r_pivot)
  const doorGap = 0.010 * S;
  const doorW = (L.innerW - doorGap) * 0.5;
  const doorH = L.chamberH - 0.028 * S;
  const doorFrameT = 0.022 * S;
  const doorFrameD = 0.020 * S;
  const doorZ = L.cabD * 0.5 - L.postW * 0.48;
  const doorMidY = L.deckY + L.chamberH * 0.5;

  const hRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorW, doorFrameT, doorFrameD, 0.005 * S, 1, 2.4));
  const vStileGeo = bakeConvexEdgeHighlight(makeRoundedBox(doorFrameT, doorH - doorFrameT * 1.6, doorFrameD, 0.005 * S, 1, 2.4));
  const doorPaneGeo = makeRoundedBox(doorW - doorFrameT * 1.8, doorH - doorFrameT * 1.8, 0.008 * S, 0.002 * S, 1, 2.0);
  const handleGeo = makeTaperedTube([
    [0, -0.045 * S, 0],
    [0, -0.040 * S, 0.028 * S],
    [0, 0.040 * S, 0.028 * S],
    [0, 0.045 * S, 0]
  ], 0.0085 * S, 12, 8, { capEnds: true });

  for (const side of ['l', 'r']) {
    const sgn = side === 'l' ? 1 : -1;
    const hingeX = sgn * (L.cabW * 0.5 - L.postW);
    const pivot = markNamedPart(mountPivotAtLocal(`door_${side}_pivot`, animGroup, [hingeX, doorMidY, doorZ], {
      role: 'door_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: side === 'l' ? { y: [0, 115] } : { y: [-115, 0] },
      defaultOpenRatio: openAmount
    }));
    const offset = makeOffsetGroup(pivot, `door_${side}_offset`, {
      rot: [0, sgn * openAmount * 1.65, 0]
    });

    const cx = -sgn * (doorW * 0.5);
    const topRail = makeMesh(`door_${side}_top_rail`, hRailGeo, matBrass);
    topRail.position.set(cx, doorH * 0.5 - doorFrameT * 0.5, 0);
    offset.add(topRail);

    const botRail = makeMesh(`door_${side}_bot_rail`, hRailGeo, matBrass);
    botRail.position.set(cx, -doorH * 0.5 + doorFrameT * 0.5, 0);
    offset.add(botRail);

    const outerStile = makeMesh(`door_${side}_hinge_stile`, vStileGeo, matBrass);
    outerStile.position.set(-sgn * (doorFrameT * 0.5), 0, 0);
    offset.add(outerStile);

    const innerStile = makeMesh(`door_${side}_latch_stile`, vStileGeo, matBrass);
    innerStile.position.set(-sgn * (doorW - doorFrameT * 0.5), 0, 0);
    offset.add(innerStile);

    const pane = makeMesh(`door_${side}_glass`, doorPaneGeo, matGlass, false);
    pane.position.set(cx, 0, 0);
    offset.add(pane);

    const handle = markNamedPart(makeMesh(`door_${side}_handle`, handleGeo, matSteel));
    handle.position.set(-sgn * (doorW - doorFrameT * 0.7), 0, doorFrameD * 0.45);
    offset.add(handle);
  }
  hRailGeo.dispose();
  vStileGeo.dispose();
  doorPaneGeo.dispose();
  handleGeo.dispose();

  // 4. Suspended Tilting Popping Kettle (kettle_pivot) & Overhead Heat Lamp
  const kettleY = L.deckY + L.chamberH * 0.62;
  const kettleZ = -0.02 * S;
  const hangerX = L.rKettle + 0.032 * S;

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `kettle_hanger_${sx > 0 ? 'l' : 'r'}`,
      [sx * hangerX, L.crownY + 0.012 * S, kettleZ],
      [sx * hangerX, kettleY - 0.012 * S, kettleZ],
      0.011 * S, matSteel, { parent: animGroup, radialSeg: 8 }
    );
  }
  makeStrutBetween(
    'kettle_trunnion_axle',
    [-hangerX - 0.012 * S, kettleY, kettleZ],
    [hangerX + 0.012 * S, kettleY, kettleZ],
    0.010 * S, matBrass, { parent: animGroup, radialSeg: 8 }
  );

  const kettlePivot = markNamedPart(mountPivotAtLocal('kettle_pivot', animGroup, [0, kettleY, kettleZ], {
    role: 'kettle_dump',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 65] },
    defaultOpenRatio: openAmount * 0.45
  }));
  const kettleOffset = makeOffsetGroup(kettlePivot, 'kettle_tilt_offset', {
    rot: [openAmount * 0.45, 0, 0]
  });

  const kettleBodyGeo = makeLatheProfile([
    [0, -L.rKettle * 0.78],
    [L.rKettle * 0.72, -L.rKettle * 0.78],
    [L.rKettle * 0.96, -L.rKettle * 0.52],
    [L.rKettle, L.rKettle * 0.34],
    [L.rKettle * 1.12, L.rKettle * 0.46],
    [L.rKettle * 0.96, L.rKettle * 0.50],
    [0, L.rKettle * 0.42]
  ], 20);
  const kettleBody = markNamedPart(makeMesh('popping_kettle_pot', kettleBodyGeo, matSteel));
  kettleOffset.add(kettleBody);
  kettleBodyGeo.dispose();

  const kettleBandGeo = makeLatheProfile([
    [0, -0.018 * S], [L.rKettle * 1.04, -0.018 * S],
    [L.rKettle * 1.04, 0.018 * S], [0, 0.018 * S]
  ], 18);
  const kettleBand = makeMesh('popping_kettle_band', kettleBandGeo, matBrass);
  kettleOffset.add(kettleBand);
  kettleBandGeo.dispose();

  const motorCapGeo = makeLatheProfile([
    [0, 0], [L.rKettle * 0.36, 0], [L.rKettle * 0.32, 0.048 * S], [0, 0.054 * S]
  ], 14);
  const motorCap = makeMesh('kettle_agitator_motor', motorCapGeo, matDark);
  motorCap.position.set(0, L.rKettle * 0.44, 0);
  kettleOffset.add(motorCap);
  motorCapGeo.dispose();

  const crankShaft = makeStrutBetween(
    'kettle_dump_crank',
    [L.rKettle * 0.95, 0, 0],
    [L.rKettle + 0.088 * S, -0.032 * S, 0.045 * S],
    0.008 * S, matBrass, { parent: kettleOffset, radialSeg: 8 }
  );
  const crankKnobGeo = makeRoundedBox(0.032 * S, 0.022 * S, 0.022 * S, 0.008 * S, 1, 2.2);
  const crankKnob = makeMesh('kettle_crank_knob', crankKnobGeo, matCarton);
  crankKnob.position.set(L.rKettle + 0.092 * S, -0.034 * S, 0.048 * S);
  kettleOffset.add(crankKnob);
  crankKnobGeo.dispose();
  if (!crankShaft) { /* keep reference clean */ }

  // Overhead Warming Heat Lamp
  const lampShadeGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.056 * S, -0.048 * S], [0.048 * S, -0.052 * S], [0, -0.014 * S]
  ], 16);
  const lampShade = makeMesh('warmer_lamp_shade', lampShadeGeo, matBrass);
  lampShade.position.set(-L.innerW * 0.24, L.crownY - 0.004 * S, 0.04 * S);
  animGroup.add(lampShade);
  lampShadeGeo.dispose();

  const heatBulbGeo = new THREE.SphereGeometry(0.028 * S, 12, 10);
  const heatBulb = markNamedPart(makeMesh('warmer_heat_bulb', heatBulbGeo, matGlow, false));
  heatBulb.position.set(-L.innerW * 0.24, L.crownY - 0.046 * S, 0.04 * S);
  animGroup.add(heatBulb);
  heatBulbGeo.dispose();

  // 5. Interior Golden Popcorn Mound & Brushed Steel Scoop (hasPopcornMound structure toggle)
  if (L.hasPopcornMound) {
    const moundGeo = makeSmoothBlob(Math.min(L.innerW * 0.34, 0.22 * S), {
      wSeg: 14, hSeg: 10, amp: 0.14, freq: 3.8,
      scaleX: (L.innerW * 0.44) / Math.min(L.innerW * 0.34, 0.22 * S),
      scaleY: 0.46,
      scaleZ: (L.innerD * 0.42) / Math.min(L.innerW * 0.34, 0.22 * S),
      seed: 19
    });
    const mound = markNamedPart(makeMesh('popcorn_mound_base', moundGeo, matPopcorn));
    mound.position.set(0, L.deckY + 0.058 * S, 0);
    animGroup.add(mound);
    moundGeo.dispose();

    const clusterGeo = makeSmoothBlob(0.046 * S, { wSeg: 10, hSeg: 8, amp: 0.22, freq: 4.5, scaleX: 1.15, scaleY: 0.85, scaleZ: 1.05, seed: 37 });
    const clusterOffsets = [
      [-0.24, 0.088, 0.14], [0.22, 0.082, 0.16], [-0.14, 0.118, -0.10],
      [0.16, 0.112, -0.14], [0.02, 0.132, 0.04], [-0.26, 0.072, -0.16],
      [0.26, 0.074, -0.06], [0.04, 0.095, 0.22]
    ];
    for (let i = 0; i < clusterOffsets.length; i++) {
      const [ox, oy, oz] = clusterOffsets[i];
      const kernel = makeMesh(`popcorn_cluster_${i + 1}`, clusterGeo, i % 2 === 0 ? matPopcornButter : matPopcorn);
      kernel.position.set(ox * L.innerW, L.deckY + oy * S, oz * L.innerD);
      kernel.rotation.set((rand() - 0.5) * 0.6, rand() * Math.PI, (rand() - 0.5) * 0.6);
      const kScale = 0.82 + rand() * 0.36;
      kernel.scale.set(kScale, kScale * 0.88, kScale);
      animGroup.add(kernel);
    }
    clusterGeo.dispose();

    // Brushed Steel Popcorn Scoop tucked into the mound
    const scoopCupGeo = makeLatheProfile([
      [0, 0], [0.036 * S, 0.008 * S], [0.044 * S, 0.095 * S], [0.038 * S, 0.098 * S], [0, 0.016 * S]
    ], 14);
    const scoopCup = markNamedPart(makeMesh('popcorn_metal_scoop', scoopCupGeo, matSteel));
    scoopCup.position.set(L.innerW * 0.18, L.deckY + 0.115 * S, L.innerD * 0.10);
    scoopCup.rotation.set(0.75, -0.45, 0.38);
    animGroup.add(scoopCup);
    scoopCupGeo.dispose();

    const scoopHandleGeo = makeRoundedBox(0.018 * S, 0.085 * S, 0.016 * S, 0.006 * S, 1, 2.2);
    const scoopHandle = makeMesh('popcorn_scoop_handle', scoopHandleGeo, matDark);
    scoopHandle.position.set(L.innerW * 0.21, L.deckY + 0.162 * S, L.innerD * 0.15);
    scoopHandle.rotation.set(0.75, -0.45, 0.38);
    animGroup.add(scoopHandle);
    scoopHandleGeo.dispose();
  }

  // 6. Crown Marquee Canopy, Chase Bulbs & Top Exhaust Chimney (Top-Down Polish)
  const crownBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.036 * S, 0.034 * S, L.cabD + 0.036 * S, 0.010 * S, 2, 2.4));
  const crownBase = makeMesh('warmer_crown_cornice', crownBaseGeo, matBrass);
  crownBase.position.set(0, L.crownY + 0.012 * S, 0);
  animGroup.add(crownBase);
  crownBaseGeo.dispose();

  const marqueeGeo = makeRoundedBox(L.cabW + 0.016 * S, L.crownH - 0.036 * S, L.cabD + 0.016 * S, 0.018 * S, { segments: 2, smoothness: 2.35, taper: 0.96 });
  const marqueeBox = markNamedPart(makeMesh('warmer_marquee_box', marqueeGeo, matEnamel));
  marqueeBox.position.set(0, L.crownY + 0.022 * S + (L.crownH - 0.036 * S) * 0.5, 0);
  animGroup.add(marqueeBox);
  marqueeGeo.dispose();

  const crownCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.044 * S, 0.032 * S, L.cabD + 0.044 * S, 0.012 * S, 2, 2.4));
  const crownCap = markNamedPart(makeMesh('warmer_crown_cap', crownCapGeo, matBrass));
  crownCap.position.set(0, L.topY - 0.004 * S, 0);
  animGroup.add(crownCap);
  crownCapGeo.dispose();

  // Illuminated Front & Rear Marquee Signage Decals
  const signW = L.cabW * 0.84;
  const signH = (L.crownH - 0.048 * S) * 0.78;
  mountSurfaceDecal('marquee_sign_front', marqueeBox, matMarqueeDecal, [signW, signH], {
    face: '+z',
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });
  mountSurfaceDecal('marquee_sign_back', marqueeBox, matMarqueeDecal, [signW, signH], {
    face: '-z',
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // Vintage Chase Bulbs along Front & Side Crown Cornice
  const bulbGeo = new THREE.SphereGeometry(L.rBulb, 8, 6);
  const bulbCount = 5;
  for (let i = 0; i < bulbCount; i++) {
    const t = bulbCount > 1 ? i / (bulbCount - 1) - 0.5 : 0;
    const bx = t * (L.cabW * 0.82);
    const bulbF = makeMesh(`marquee_bulb_f_${i + 1}`, bulbGeo, matGlow, false);
    bulbF.position.set(bx, L.crownY + 0.012 * S, L.cabD * 0.5 + 0.022 * S);
    animGroup.add(bulbF);
  }
  bulbGeo.dispose();

  // Top Steam Exhaust Chimney & Roof Trim
  const roofTierGeo = makeRoundedBox(L.cabW * 0.76, 0.024 * S, L.cabD * 0.72, 0.010 * S, 2, 2.4);
  const roofTier = makeMesh('warmer_roof_tier', roofTierGeo, matEnamel);
  roofTier.position.set(0, L.topY + 0.020 * S, 0);
  animGroup.add(roofTier);
  roofTierGeo.dispose();

  const ventGeo = makeLatheProfile([
    [0, 0], [0.072 * S, 0], [0.068 * S, 0.016 * S],
    [0.046 * S, 0.024 * S], [0.044 * S, 0.064 * S],
    [0.066 * S, 0.074 * S], [0.054 * S, 0.088 * S], [0, 0.094 * S]
  ], 16);
  const ventStack = markNamedPart(makeMesh('warmer_steam_vent', ventGeo, matSteel));
  ventStack.position.set(-L.cabW * 0.14, L.topY + 0.028 * S, -L.cabD * 0.06);
  animGroup.add(ventStack);
  ventGeo.dispose();

  // 7. Asymmetric Right-Side (-X) Carton Dispenser Caddy
  const caddyW = 0.105 * S;
  const caddyH = 0.145 * S;
  const caddyD = 0.135 * S;
  const caddyX = -(L.cabW * 0.5 + caddyW * 0.44);
  const caddyY = L.deckY + 0.14 * S;

  const caddyGeo = makeRecessedPanel(caddyW, caddyH, caddyD, 0.014 * S, caddyH * 0.78, 0.006 * S, { upAxis: '+y' });
  const sideCaddy = markNamedPart(makeMesh('side_carton_caddy', caddyGeo, matBrass));
  sideCaddy.position.set(caddyX, caddyY, 0.02 * S);
  animGroup.add(sideCaddy);
  caddyGeo.dispose();

  makeStrutBetween(
    'caddy_mount_bracket',
    [-(L.cabW * 0.5 - 0.012 * S), caddyY, 0.02 * S],
    [caddyX + caddyW * 0.35, caddyY, 0.02 * S],
    0.012 * S, matDark, { parent: animGroup, radialSeg: 8 }
  );

  const cartonGeo = makeRoundedBox(0.070 * S, 0.135 * S, 0.070 * S, 0.006 * S, { segments: 1, smoothness: 2.2, taper: 1.18 });
  const carton = makeMesh('caddy_popcorn_carton', cartonGeo, matCarton);
  carton.position.set(caddyX, caddyY + 0.048 * S, 0.02 * S);
  carton.rotation.set(0.05, 0.18, -0.06);
  animGroup.add(carton);
  cartonGeo.dispose();

  const stripeGeo = makeRoundedBox(0.024 * S, 0.128 * S, 0.074 * S, 0.004 * S, { segments: 1, smoothness: 2.2, taper: 1.18 });
  const cartonStripe = makeMesh('caddy_carton_stripe', stripeGeo, matTrim);
  cartonStripe.position.set(caddyX, caddyY + 0.048 * S, 0.02 * S);
  cartonStripe.rotation.set(0.05, 0.18, -0.06);
  animGroup.add(cartonStripe);
  stripeGeo.dispose();

  // 8. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.deckY + 0.06 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [L.cabW * 0.16, L.topY + 0.032 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [caddyX, caddyY + caddyH * 0.55, 0.02 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_warmer_cabinet',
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