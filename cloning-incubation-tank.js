// Asset: cloning_incubation_tank | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Archetype: hero_vehicle_mech (16C_precision_machinery) | Rig: rotary_mechanism
// Features: Rotary impeller, orbiting scanner halo, bobbing bio-core, recessed console & cryo manifold

export const meta = {
  id: 'cloning_incubation_tank',
  name: 'Cloning Incubation Tank',
  pack: 'space_pack',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'rotary_machinery', 'pipe_ports', 'customizable_colorway'],
  sceneTags: ['scifi', 'cloning', 'incubation', 'tank', 'bio_lab', 'space', 'machinery'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Left nutrient supply flanged pipe port',
    port_b: 'Right coolant return flanged pipe port',
    interior_socket: 'Center bobbing chamber anchor for custom bio-specimens or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_white',
      options: ['clinical_white', 'cyber_slate', 'hazard_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tankHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.30,
      min: 1.85,
      max: 2.80,
      step: 0.05
    },
    hasSpecimen: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideManifold: {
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
      min: 0.75,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Clinical Bio-Lab Unit',
      values: { colorway: 'clinical_white', accentColor: '', tankHeight: 2.30, hasSpecimen: true, hasSideManifold: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Standby Vat',
      values: { colorway: 'cyber_slate', accentColor: '', tankHeight: 1.85, hasSpecimen: false, hasSideManifold: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Industrial Incubator',
      values: { colorway: 'hazard_amber', accentColor: '', tankHeight: 2.80, hasSpecimen: true, hasSideManifold: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Active Night Incubation',
      values: { colorway: 'cyber_slate', accentColor: '#00E5FF', tankHeight: 2.35, hasSpecimen: true, hasSideManifold: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Streamlined Specimen Pod',
      values: { colorway: 'hazard_amber', accentColor: '#FF9E2C', tankHeight: 2.20, hasSpecimen: true, hasSideManifold: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'scifi_diagnostic_console',
    'cryo_nutrient_canister',
    'modular_lab_pipe_manifold',
    'bio_containment_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_white', 'cyber_slate', 'hazard_amber'], 'clinical_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tankHeight = clamp(options.tankHeight, 1.85, 2.80, 2.30);
  const hasSpecimen = options.hasSpecimen !== undefined ? Boolean(options.hasSpecimen) : true;
  const hasSideManifold = options.hasSideManifold !== undefined ? Boolean(options.hasSideManifold) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, tankHeight, hasSpecimen, hasSideManifold, nightMode, scale: scaleVal
  });

  const roleProfile = inferHeroMechVehicleRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    clinical_white: { shell: '#E4EBF2', trim: '#3E4856', metal: '#B8C4D0', base: '#2B313B', glass: '#8FD3F4', bio: '#E8B8A2', glow: '#00E5FF' },
    cyber_slate:    { shell: '#434E5E', trim: '#28303B', metal: '#9AA8B8', base: '#1E232B', glass: '#7CC6FE', bio: '#D6B4A8', glow: '#3FB950' },
    hazard_amber:   { shell: '#D99B38', trim: '#383E46', metal: '#C2CCD6', base: '#252930', glass: '#A2E3F5', bio: '#E4BEA8', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = tankHeight * S;
  const baseH = 0.16 * S;
  const baseW = 1.24 * S;
  const baseD = 1.24 * S;
  const pedH = 0.34 * S;
  const capH = 0.34 * S;
  const chamberBotY = baseH + pedH;
  const chamberH = Math.max(0.82 * S, totalH - baseH - pedH - capH);
  const chamberTopY = chamberBotY + chamberH;
  const chamberMidY = chamberBotY + chamberH * 0.5;
  const rPedestal = 0.50 * S;
  const rChamber = 0.39 * S;
  const rCap = 0.48 * S;
  const rRibOrbit = 0.46 * S;
  const rScanner = 0.415 * S;
  const rotorY = chamberTopY + capH * 0.78;
  const portX = rPedestal + 0.14 * S;
  const portY = baseH + pedH * 0.52;
  const rCanister = 0.115 * S;
  const rDial = 0.088 * S;
  const rCore = 0.125 * S;

  const L = strictLayout({
    S, totalH, baseH, baseW, baseD, pedH, capH,
    chamberBotY, chamberH, chamberTopY, chamberMidY,
    rPedestal, rChamber, rCap, rRibOrbit, rScanner,
    rotorY, portX, portY, rCanister, rDial, rCore,
    hasSpecimen, hasSideManifold
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const matBase = makeMat('mat_tank_base', 'stone_mineral', {
    color: pal.base, roughness: 0.86, metalness: 0.04, microKind: 'rubber'
  });
  const matShell = makeMat('mat_tank_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.44, metalness: 0.08, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_tank_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.38, metalness: 0.46, hdrMetalness: 0.82
  });
  const matMetal = makeMat('mat_tank_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRotor = makeMat('mat_tank_rotor', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
  });
  const matGlass = makeMat('mat_tank_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.16,
    transparent: true, opacity: 0.30, depthWrite: false, side: THREE.FrontSide
  });
  const matBio = makeMat('mat_tank_bio', 'organic_skin', {
    color: pal.bio, roughness: 0.48, metalness: 0.04
  });
  const matGlow = makeMat('mat_tank_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_tank_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1821';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E3B4D';
    ctx2d.lineWidth = 4;
    for (let gx = 32; gx < w; gx += 48) {
      ctx2d.beginPath(); ctx2d.moveTo(gx, 16); ctx2d.lineTo(gx, h - 16); ctx2d.stroke();
    }
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.moveTo(22, h * 0.56);
    ctx2d.lineTo(105, h * 0.56);
    ctx2d.lineTo(138, h * 0.26);
    ctx2d.lineTo(172, h * 0.78);
    ctx2d.lineTo(208, h * 0.46);
    ctx2d.lineTo(290, h * 0.56);
    ctx2d.lineTo(330, h * 0.30);
    ctx2d.lineTo(368, h * 0.72);
    ctx2d.lineTo(410, h * 0.56);
    ctx2d.lineTo(w - 22, h * 0.56);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E4F7FF';
    ctx2d.font = 'bold 30px monospace';
    ctx2d.fillText('BIO-SYNC 98.4%', 24, 48, w - 48);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('TEMP 36.8C  O2 NOMINAL', 24, h - 22, w - 48);
  }, {
    width: 512, height: 256, roughness: 0.18, metalness: 0.10,
    transparent: false,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matDialDecal = makeCanvasDecal('mat_tank_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#141B24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2); ctx2d.stroke();
    ctx2d.strokeStyle = '#FF5252';
    ctx2d.lineWidth = 12;
    ctx2d.beginPath(); ctx2d.arc(cx, cy, w * 0.34, -0.45, 0.55); ctx2d.stroke();
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath(); ctx2d.moveTo(cx, cy); ctx2d.lineTo(cx + w * 0.24, cy - h * 0.22); ctx2d.stroke();
    ctx2d.fillStyle = '#E4EBF2';
    ctx2d.beginPath(); ctx2d.arc(cx, cy, 14, 0, Math.PI * 2); ctx2d.fill();
  }, {
    width: 256, height: 256, roughness: 0.22, metalness: 0.12,
    clipCircle: true,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_white;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tank_base) matByName.mat_tank_base.color.set(p.base);
    if (matByName.mat_tank_shell) matByName.mat_tank_shell.color.set(p.shell);
    if (matByName.mat_tank_trim) matByName.mat_tank_trim.color.set(p.trim);
    if (matByName.mat_tank_metal) matByName.mat_tank_metal.color.set(p.metal);
    if (matByName.mat_tank_rotor) matByName.mat_tank_rotor.color.set(p.metal);
    if (matByName.mat_tank_glass) matByName.mat_tank_glass.color.set(p.glass);
    if (matByName.mat_tank_bio) matByName.mat_tank_bio.color.set(p.bio);
    if (matByName.mat_tank_glow) {
      matByName.mat_tank_glow.color.set(g);
      setDayEmissive(matByName.mat_tank_glow, g, 0.35);
      setNightEmissive(matByName.mat_tank_glow, g, 1.55);
    }
    if (matByName.mat_tank_screen_decal) {
      setDayEmissive(matByName.mat_tank_screen_decal, g, 0.28);
      setNightEmissive(matByName.mat_tank_screen_decal, g, 1.15);
    }
    if (matByName.mat_tank_dial_decal) {
      setDayEmissive(matByName.mat_tank_dial_decal, g, 0.18);
      setNightEmissive(matByName.mat_tank_dial_decal, g, 0.95);
    }
  });

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.045 * S, 2, smoothVal, 0.94));
  const plinthMesh = markNamedPart(makeMesh('tank_base_plinth', plinthGeo, matBase));
  plinthMesh.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.055 * S, 0.24 * S, 0.016 * S, 2, smoothVal));
  const boltGeo = makeLatheProfile([[0, 0], [0.028 * S, 0], [0.028 * S, 0.026 * S], [0.018 * S, 0.036 * S], [0, 0.036 * S]], 8);
  let cornerIdx = 0;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      cornerIdx += 1;
      const pad = makeMesh(`tank_foot_pad_${cornerIdx}`, footPadGeo, matTrim);
      pad.position.set(sx * (L.baseW * 0.43), 0.028 * S, sz * (L.baseD * 0.43));
      animGroup.add(pad);

      const bolt = makeMesh(`tank_anchor_bolt_${cornerIdx}`, boltGeo, matMetal);
      bolt.position.set(sx * (L.baseW * 0.39), L.baseH - 0.008 * S, sz * (L.baseD * 0.39));
      animGroup.add(bolt);
    }
  }
  footPadGeo.dispose();
  boltGeo.dispose();

  const pedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPedestal * 1.05, 0],
    [L.rPedestal * 1.05, L.pedH * 0.28],
    [L.rPedestal * 0.96, L.pedH * 0.42],
    [L.rPedestal * 0.96, L.pedH * 0.86],
    [L.rChamber * 1.09, L.pedH],
    [0, L.pedH]
  ], 24));
  const pedMesh = markNamedPart(makeMesh('tank_lower_pedestal', pedGeo, matShell));
  pedMesh.position.set(0, L.baseH - 0.012 * S, 0);
  animGroup.add(pedMesh);
  pedGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0],
    [L.rChamber * 1.12, 0],
    [L.rChamber * 1.12, 0.055 * S],
    [L.rChamber * 1.03, 0.085 * S],
    [0, 0.085 * S]
  ], 24);
  const lowerCollar = markNamedPart(makeMesh('tank_lower_collar', collarGeo, matTrim));
  lowerCollar.position.set(0, L.chamberBotY - 0.03 * S, 0);
  animGroup.add(lowerCollar);

  const upperCollar = markNamedPart(makeMesh('tank_upper_collar', collarGeo, matTrim));
  upperCollar.rotation.x = Math.PI;
  upperCollar.position.set(0, L.chamberTopY + 0.03 * S, 0);
  animGroup.add(upperCollar);
  collarGeo.dispose();

  const consoleGeo = makeRecessedPanel(0.42 * S, 0.25 * S, 0.14 * S, 0.032 * S, 0.032 * S, 0.012 * S, { upAxis: '+z' });
  const consoleMesh = markNamedPart(makeMesh('tank_control_console', consoleGeo, matTrim));
  consoleMesh.position.set(0, L.baseH + L.pedH * 0.56, L.rPedestal * 0.98);
  consoleMesh.rotation.x = -0.22;
  animGroup.add(consoleMesh);
  consoleGeo.dispose();

  mountSurfaceDecal('tank_console_screen', consoleMesh, matScreenDecal, [0.34 * S, 0.165 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.030 * S,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const btnGeo = makeRoundedBox(0.036 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.6);
  for (let b = 0; b < 3; b++) {
    const btn = makeMesh(`tank_console_btn_${b + 1}`, btnGeo, b === 1 ? matGlow : matMetal, b !== 1);
    btn.position.set((-0.09 + b * 0.09) * S, L.baseH + L.pedH * 0.28, L.rPedestal * 1.07);
    btn.rotation.x = -0.22;
    animGroup.add(btn);
  }
  btnGeo.dispose();

  const diffuserGeo = makeLatheProfile([
    [0, 0],
    [L.rChamber * 0.84, 0],
    [L.rChamber * 0.80, 0.055 * S],
    [L.rChamber * 0.56, 0.09 * S],
    [0, 0.09 * S]
  ], 20);
  const diffuserMesh = markNamedPart(makeMesh('tank_emitter_diffuser', diffuserGeo, matMetal));
  diffuserMesh.position.set(0, L.chamberBotY + 0.02 * S, 0);
  animGroup.add(diffuserMesh);
  diffuserGeo.dispose();

  const glowRingGeo = new THREE.TorusGeometry(L.rChamber * 0.72, 0.022 * S, 8, 24);
  glowRingGeo.rotateX(Math.PI * 0.5);
  const emitterGlowRing = markNamedPart(makeMesh('tank_emitter_glow_ring', glowRingGeo, matGlow, false));
  emitterGlowRing.position.set(0, L.chamberBotY + 0.072 * S, 0);
  animGroup.add(emitterGlowRing);
  glowRingGeo.dispose();

  const glassGeo = makeLatheProfile([
    [0, 0],
    [L.rChamber, 0],
    [L.rChamber, L.chamberH + 0.04 * S],
    [0, L.chamberH + 0.04 * S]
  ], 28);
  const glassMesh = markNamedPart(makeMesh('tank_glass_cylinder', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.chamberBotY - 0.02 * S, 0);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rCap * 0.96, 0],
    [L.rCap * 1.02, L.capH * 0.24],
    [L.rCap * 1.02, L.capH * 0.54],
    [L.rCap * 0.84, L.capH * 0.78],
    [L.rCap * 0.74, L.capH],
    [0, L.capH]
  ], 24));
  const capMesh = markNamedPart(makeMesh('tank_upper_cap', capGeo, matShell));
  capMesh.position.set(0, L.chamberTopY + 0.015 * S, 0);
  animGroup.add(capMesh);
  capGeo.dispose();

  const crownBezelGeo = new THREE.TorusGeometry(L.rCap * 0.56, 0.036 * S, 10, 24);
  crownBezelGeo.rotateX(Math.PI * 0.5);
  const crownBezel = markNamedPart(makeMesh('tank_crown_bezel', crownBezelGeo, matTrim));
  crownBezel.position.set(0, L.rotorY + 0.02 * S, 0);
  animGroup.add(crownBezel);
  crownBezelGeo.dispose();

  const ribH = L.chamberH + 0.16 * S;
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, ribH, 0.088 * S, 0.014 * S, 2, smoothVal));
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, 0.072 * S, 0.112 * S, 0.014 * S, 1, smoothVal));
  const ribAngles = [Math.PI * 0.25, Math.PI * 0.75, -Math.PI * 0.75, -Math.PI * 0.25];
  for (let i = 0; i < ribAngles.length; i++) {
    const ang = ribAngles[i];
    const rx = Math.sin(ang) * L.rRibOrbit;
    const rz = Math.cos(ang) * L.rRibOrbit;

    const rib = makeMesh(`tank_rib_${i + 1}`, ribGeo, matTrim);
    rib.position.set(rx, L.chamberMidY, rz);
    rib.rotation.y = ang;
    animGroup.add(rib);

    const clampBot = makeMesh(`tank_rib_clamp_bot_${i + 1}`, clampGeo, matMetal);
    clampBot.position.set(rx, L.chamberBotY + 0.04 * S, rz);
    clampBot.rotation.y = ang;
    animGroup.add(clampBot);

    const clampTop = makeMesh(`tank_rib_clamp_top_${i + 1}`, clampGeo, matMetal);
    clampTop.position.set(rx, L.chamberTopY - 0.04 * S, rz);
    clampTop.rotation.y = ang;
    animGroup.add(clampTop);
  }
  ribGeo.dispose();
  clampGeo.dispose();

  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, L.chamberH + L.pedH * 0.55, 0.18 * S, 0.028 * S, 2, smoothVal));
  const rearSpine = markNamedPart(makeMesh('tank_rear_spine', spineGeo, matTrim));
  rearSpine.position.set(0, L.chamberMidY - 0.08 * S, -(L.rChamber + 0.11 * S));
  animGroup.add(rearSpine);
  spineGeo.dispose();

  const finGeo = makeRoundedBox(0.28 * S, 0.028 * S, 0.085 * S, 0.008 * S, 1, 2.6);
  for (let f = 0; f < 4; f++) {
    const fin = makeMesh(`tank_heatsink_${f + 1}`, finGeo, matMetal);
    fin.position.set(0, L.chamberBotY + L.chamberH * (0.22 + f * 0.19), -(L.rChamber + 0.21 * S));
    animGroup.add(fin);
  }
  finGeo.dispose();

  const flangeGeo = makeLatheProfile([
    [0.06 * S, 0], [0.115 * S, 0], [0.115 * S, 0.032 * S],
    [0.088 * S, 0.032 * S], [0.088 * S, 0.15 * S], [0.06 * S, 0.15 * S]
  ], 14);
  for (const sgn of [-1, 1]) {
    const port = makeMesh(`tank_pipe_flange_${sgn < 0 ? 'l' : 'r'}`, flangeGeo, matMetal);
    port.rotation.z = -sgn * Math.PI * 0.5;
    port.position.set(sgn * (L.rPedestal * 0.96), L.portY, 0);
    animGroup.add(port);
  }
  flangeGeo.dispose();

  const beaconBaseGeo = makeLatheProfile([[0, 0], [0.064 * S, 0], [0.064 * S, 0.034 * S], [0.048 * S, 0.052 * S], [0, 0.052 * S]], 12);
  const beaconBase = makeMesh('tank_beacon_base', beaconBaseGeo, matTrim);
  beaconBase.position.set(0.24 * S, L.chamberTopY + L.capH - 0.02 * S, 0.16 * S);
  animGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconGeo = new THREE.SphereGeometry(0.048 * S, 12, 10);
  const beaconMesh = markNamedPart(makeMesh('tank_status_beacon', beaconGeo, matGlow, false));
  beaconMesh.position.set(0.24 * S, L.chamberTopY + L.capH + 0.055 * S, 0.16 * S);
  animGroup.add(beaconMesh);
  beaconGeo.dispose();

  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));
  const rotorHubGeo = makeLatheProfile([[0, -0.04 * S], [0.095 * S, -0.04 * S], [0.085 * S, 0.045 * S], [0, 0.045 * S]], 14);
  rotorPivot.add(makeMesh('tank_rotor_hub', rotorHubGeo, matRotor));
  rotorHubGeo.dispose();

  const bladeGeo = makeRoundedBox(0.21 * S, 0.018 * S, 0.062 * S, 0.005 * S, 1, 2.5);
  for (let b = 0; b < 4; b++) {
    const a = b * Math.PI * 0.5;
    const blade = makeMesh(`tank_rotor_blade_${b + 1}`, bladeGeo, matRotor);
    blade.position.set(Math.cos(a) * 0.145 * S, 0.005 * S, Math.sin(a) * 0.145 * S);
    blade.rotation.set(0.28, -a, 0);
    rotorPivot.add(blade);
  }
  bladeGeo.dispose();

  const ringOuterPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.chamberMidY, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));
  const scanRingGeo = new THREE.TorusGeometry(L.rScanner, 0.018 * S, 8, 28);
  scanRingGeo.rotateX(Math.PI * 0.5);
  ringOuterPivot.add(markNamedPart(makeMesh('tank_scanner_ring', scanRingGeo, matRotor)));
  scanRingGeo.dispose();

  const scanNodeGeo = makeRoundedBox(0.046 * S, 0.042 * S, 0.046 * S, 0.010 * S, 1, 2.6);
  for (let n = 0; n < 3; n++) {
    const na = (n * Math.PI * 2) / 3;
    const node = makeMesh(`tank_scanner_node_${n + 1}`, scanNodeGeo, matGlow, false);
    node.position.set(Math.cos(na) * L.rScanner, 0, Math.sin(na) * L.rScanner);
    ringOuterPivot.add(node);
  }
  scanNodeGeo.dispose();

  const floatPivot = markNamedPart(mountPivotAtLocal('float_pivot', animGroup, [0, L.chamberMidY, 0], {
    role: 'specimen_float',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [-0.06 * S, 0.06 * S] },
    idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.04 * S, bobHz: 0.65 }
  }));
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', floatPivot, [0, 0, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  if (L.hasSpecimen) {
    const tetherGeo = makeTaperedTube(
      [[0, L.chamberH * 0.5 + 0.08 * S, 0], [0, 0.16 * S, 0], [0, -0.18 * S, 0], [0, -(L.chamberH * 0.5 + 0.06 * S), 0]],
      [0.022 * S, 0.016 * S, 0.016 * S, 0.024 * S],
      12, 8
    );
    corePivot.add(makeMesh('tank_specimen_tether', tetherGeo, matGlow, false));
    tetherGeo.dispose();

    const torsoGeo = makeSmoothBlob(L.rCore, {
      wSeg: 14, hSeg: 12, amp: 0.06, freq: 2.4, scaleX: 0.92, scaleY: 1.48, scaleZ: 0.78, seed: 11
    });
    const specimenTorso = markNamedPart(makeMesh('tank_specimen_torso', torsoGeo, matBio));
    specimenTorso.position.set(0, -0.02 * S, 0);
    corePivot.add(specimenTorso);
    torsoGeo.dispose();

    const headGeo = makeSmoothBlob(L.rCore * 0.78, {
      wSeg: 14, hSeg: 12, amp: 0.04, freq: 2.0, scaleX: 0.95, scaleY: 1.05, scaleZ: 0.96, seed: 23
    });
    const specimenHead = markNamedPart(makeMesh('tank_specimen_head', headGeo, matBio));
    specimenHead.position.set(0, L.rCore * 1.92, 0.025 * S);
    corePivot.add(specimenHead);
    headGeo.dispose();

    const maskGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.065 * S, 0.075 * S, 0.018 * S, 2, 2.4));
    const specimenMask = makeMesh('tank_specimen_visor', maskGeo, matTrim);
    specimenMask.position.set(0, L.rCore * 1.88, L.rCore * 0.62);
    corePivot.add(specimenMask);
    maskGeo.dispose();

    const helixPtsA = [];
    const helixPtsB = [];
    const hSpan = L.chamberH * 0.62;
    for (let s = 0; s <= 12; s++) {
      const t = s / 12;
      const yy = (t - 0.5) * hSpan;
      const th = t * Math.PI * 2.5;
      const hr = L.rCore * 1.65;
      helixPtsA.push([Math.cos(th) * hr, yy, Math.sin(th) * hr]);
      helixPtsB.push([Math.cos(th + Math.PI) * hr, yy, Math.sin(th + Math.PI) * hr]);
    }
    const strandAGeo = makeTaperedTube(helixPtsA, 0.012 * S, 20, 6);
    const strandBGeo = makeTaperedTube(helixPtsB, 0.012 * S, 20, 6);
    const strandA = makeMesh('tank_dna_strand_a', strandAGeo, matGlow, false);
    const strandB = makeMesh('tank_dna_strand_b', strandBGeo, matGlow, false);
    strandA.userData.allowFloat = true;
    strandB.userData.allowFloat = true;
    corePivot.add(strandA, strandB);
    strandAGeo.dispose();
    strandBGeo.dispose();

    const bubbleGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 1)));
    const bubbleCoords = [
      [-0.18, -0.22, 0.14], [0.19, 0.08, 0.12], [-0.15, 0.28, -0.14], [0.16, -0.14, -0.16]
    ];
    for (let bi = 0; bi < bubbleCoords.length; bi++) {
      const [bx, by, bz] = bubbleCoords[bi];
      const bub = makeMesh(`tank_bio_bubble_${bi + 1}`, bubbleGeo, matGlow, false);
      bub.position.set(bx * S, by * S, bz * S);
      bub.userData.allowFloat = true;
      corePivot.add(bub);
    }
    bubbleGeo.dispose();
  }

  if (L.hasSideManifold) {
    const canX = -(L.rPedestal + L.rCanister + 0.075 * S);
    const canH = L.chamberH * 0.62;
    const canGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rCanister * 0.88, 0],
      [L.rCanister, 0.05 * S],
      [L.rCanister, canH - 0.06 * S],
      [L.rCanister * 0.72, canH],
      [0, canH]
    ], 16));
    const canister = markNamedPart(makeMesh('tank_cryo_canister', canGeo, matShell));
    canister.position.set(canX, L.baseH + 0.06 * S, -0.04 * S);
    animGroup.add(canister);
    canGeo.dispose();

    const canBandGeo = new THREE.TorusGeometry(L.rCanister * 1.03, 0.014 * S, 8, 16);
    canBandGeo.rotateX(Math.PI * 0.5);
    const canBandBot = makeMesh('tank_canister_band_bot', canBandGeo, matTrim);
    canBandBot.position.set(canX, L.baseH + 0.16 * S, -0.04 * S);
    const canBandTop = makeMesh('tank_canister_band_top', canBandGeo, matGlow, false);
    canBandTop.position.set(canX, L.baseH + canH - 0.06 * S, -0.04 * S);
    animGroup.add(canBandBot, canBandTop);
    canBandGeo.dispose();

    const canBracketGeo = makeRoundedBox(0.20 * S, 0.065 * S, 0.08 * S, 0.012 * S, 1, 2.6);
    const canBracket = makeMesh('tank_canister_bracket', canBracketGeo, matTrim);
    canBracket.position.set(canX + 0.13 * S, L.baseH + 0.24 * S, -0.04 * S);
    animGroup.add(canBracket);
    canBracketGeo.dispose();

    const conduitUpGeo = makeTaperedTube([
      [canX, L.baseH + canH + 0.03 * S, -0.04 * S],
      [canX, L.chamberTopY + 0.08 * S, -0.04 * S],
      [-(L.rCap * 0.82), L.chamberTopY + 0.14 * S, -0.04 * S]
    ], 0.028 * S, 16, 10);
    const conduitUp = markNamedPart(makeMesh('tank_conduit_upper', conduitUpGeo, matMetal));
    animGroup.add(conduitUp);
    conduitUpGeo.dispose();

    const conduitLowGeo = makeTaperedTube([
      [canX, L.baseH + 0.10 * S, -0.04 * S],
      [-(L.rPedestal * 0.88), L.baseH + 0.16 * S, -0.04 * S]
    ], 0.026 * S, 10, 8);
    animGroup.add(makeMesh('tank_conduit_lower', conduitLowGeo, matMetal));
    conduitLowGeo.dispose();

    const gaugeX = L.rPedestal + 0.16 * S;
    const gaugeY = L.chamberBotY + 0.34 * S;
    const armGeo = makeTaperedTube([
      [L.rPedestal * 0.88, L.baseH + L.pedH * 0.72, 0.04 * S],
      [gaugeX, L.baseH + L.pedH * 0.72, 0.04 * S],
      [gaugeX, gaugeY, 0.04 * S]
    ], 0.026 * S, 12, 8);
    animGroup.add(makeMesh('tank_gauge_arm', armGeo, matMetal));
    armGeo.dispose();

    const dialGeo = makeLatheProfile([
      [0, -0.032 * S],
      [L.rDial, -0.032 * S],
      [L.rDial * 1.04, 0.018 * S],
      [L.rDial * 0.96, 0.032 * S],
      [0, 0.032 * S]
    ], 18);
    dialGeo.rotateX(Math.PI * 0.5);
    const dialBody = markNamedPart(makeMesh('tank_pressure_dial', dialGeo, matTrim));
    dialBody.position.set(gaugeX, gaugeY, 0.06 * S);
    animGroup.add(dialBody);
    dialGeo.dispose();

    mountSurfaceDecal('tank_pressure_dial_face', dialBody, matDialDecal, [L.rDial * 1.76, L.rDial * 1.76], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  addSocket('port_a', animGroup, [-L.portX, L.portY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [L.portX, L.portY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('interior_socket', floatPivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(plinthMesh, {
    name: 'col_tank_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider([pedMesh, glassMesh, capMesh], {
    name: 'col_tank_chamber',
    type: 'capsule',
    parentNode: animGroup,
    axis: 'y',
    layer: 'mechanism'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    subArchetype: meta.subArchetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}