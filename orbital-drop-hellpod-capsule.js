// Asset: orbital_drop_hellpod_capsule | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
  id: 'orbital_drop_hellpod_capsule',
  name: 'Orbital Drop Hellpod Capsule',
  pack: 'space_pack',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'pipe_ports', 'openable_hatch', 'orbital_drop_pod'],
  sceneTags: ['hellpod', 'drop_pod', 'orbital', 'capsule', 'scifi', 'space', 'military', 'machinery'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Left orbital umbilical coolant port',
    port_b: 'Right orbital umbilical coolant port',
    interior_socket: 'Inside recessed troop deployment bay for gear or status VFX',
    thruster_fx_1: 'Front-left retro-brake thruster exhaust',
    thruster_fx_2: 'Front-right retro-brake thruster exhaust',
    thruster_fx_3: 'Rear-left retro-brake thruster exhaust',
    thruster_fx_4: 'Rear-right retro-brake thruster exhaust'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'orbital_vanguard',
      options: ['orbital_vanguard', 'hazard_foundry', 'arctic_recon']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    podHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.55,
      min: 2.20,
      max: 2.90,
      step: 0.10
    },
    hasBeaconMast: {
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
      min: 0.85,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Vanguard Orbital Pod',
      values: { colorway: 'orbital_vanguard', accentColor: '', podHeight: 2.55, hasBeaconMast: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Recon Pod',
      values: { colorway: 'arctic_recon', accentColor: '', podHeight: 2.20, hasBeaconMast: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Heavy Siege Drop Pod',
      values: { colorway: 'hazard_foundry', accentColor: '', podHeight: 2.90, hasBeaconMast: true, openAmount: 0.6, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Drop Beacon',
      values: { colorway: 'orbital_vanguard', accentColor: '#00E5FF', podHeight: 2.60, hasBeaconMast: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Deployed Arctic Capsule',
      values: { colorway: 'arctic_recon', accentColor: '#FF9E2C', podHeight: 2.40, hasBeaconMast: false, openAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'orbital_supply_beacon_pod',
    'tactical_extraction_shuttle',
    'planetary_defense_turret',
    'armored_drop_trooper'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeCogPoints,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    buildTelescopingPiston, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['orbital_vanguard', 'hazard_foundry', 'arctic_recon'], 'orbital_vanguard');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const podHeight = clamp(options.podHeight, 2.20, 2.90, 2.55);
  const hasBeaconMast = options.hasBeaconMast !== undefined ? Boolean(options.hasBeaconMast) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, podHeight, hasBeaconMast, openAmount, nightMode, scale: scaleVal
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
    orbital_vanguard: { hull: '#38404C', trim: '#232830', alloy: '#D4A24C', shield: '#2A2D34', glow: '#FF9E2C' },
    hazard_foundry:   { hull: '#5A4634', trim: '#2D323A', alloy: '#E2B44B', shield: '#25282E', glow: '#FF3B6B' },
    arctic_recon:     { hull: '#CFD8E2', trim: '#3B4654', alloy: '#98A8BA', shield: '#2B313B', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.orbital_vanguard;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const H = podHeight * S;
  const baseH = 0.22 * S;
  const rBaseOuter = 0.78 * S;
  const rHullBot = 0.64 * S;
  const rHullMid = 0.56 * S;
  const rHullTop = 0.44 * S;
  const hullBotY = baseH - 0.02 * S;
  const hullTopY = H - 0.30 * S;
  const hullSpan = hullTopY - hullBotY;
  const rotorY = hullTopY + 0.11 * S;
  const rRotor = 0.33 * S;
  const bayW = 0.62 * S;
  const bayH = hullSpan * 0.60;
  const bayD = 0.22 * S;
  const bayCenterY = hullBotY + hullSpan * 0.46;
  const bayCenterZ = rHullMid + 0.03 * S;
  const bayFrontZ = bayCenterZ + bayD * 0.5;
  const hatchW = bayW - 0.05 * S;
  const hatchH = bayH - 0.05 * S;
  const hatchD = 0.065 * S;
  const hatchHingeY = bayCenterY - bayH * 0.5 + 0.025 * S;
  const hatchHingeZ = bayFrontZ + 0.012 * S;
  const rGauge = 0.115 * S;
  const rTank = 0.088 * S;

  const L = strictLayout({
    S, H, baseH, rBaseOuter, rHullBot, rHullMid, rHullTop,
    hullBotY, hullTopY, hullSpan, rotorY, rRotor,
    bayW, bayH, bayD, bayCenterY, bayCenterZ, bayFrontZ,
    hatchW, hatchH, hatchD, hatchHingeY, hatchHingeZ,
    rGauge, rTank, hasBeaconMast
  });

  const matHull = makeMat('mat_pod_hull', 'primary_surface', {
    color: pal.hull, roughness: 0.44, metalness: 0.32, hdrMetalness: 0.62,
    microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_pod_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.38, metalness: 0.46, hdrMetalness: 0.76
  });
  const matAlloy = makeMat('mat_pod_alloy', 'metal_hardware', {
    color: pal.alloy, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRotor = makeMat('mat_pod_rotor', 'metal_hardware', {
    color: pal.alloy, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
  });
  const matShield = makeMat('mat_pod_shield', 'stone_mineral', {
    color: pal.shield, roughness: 0.88, metalness: 0.04, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_pod_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.15,
    transparent: true, opacity: 0.52, depthWrite: false
  });
  const matGlow = makeMat('mat_pod_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matRotorGlow = makeMat('mat_pod_rotor_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10, aoAxis: 'radial_y',
    emissive: glowHex, emissiveIntensity: nightMode ? 1.60 : 0.30,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.60,
    nightUseAccent: true
  });

  const matHatchDecal = makeCanvasDecal('mat_pod_hatch_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262C36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(16, 16, w - 32, h - 32);
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.14);
    ctx2d.lineTo(w * 0.72, h * 0.38);
    ctx2d.lineTo(w * 0.60, h * 0.38);
    ctx2d.lineTo(w * 0.5, h * 0.26);
    ctx2d.lineTo(w * 0.40, h * 0.38);
    ctx2d.lineTo(w * 0.28, h * 0.38);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 44px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('DROP-01', w * 0.5, h * 0.58, w - 72);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('ORBITAL SHOCK UNIT', w * 0.5, h * 0.68, w - 72);
    ctx2d.save();
    ctx2d.beginPath();
    ctx2d.rect(24, h * 0.76, w - 48, h * 0.16);
    ctx2d.clip();
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.fillRect(24, h * 0.76, w - 48, h * 0.16);
    ctx2d.fillStyle = '#1D2128';
    for (let i = -2; i < 12; i++) {
      ctx2d.beginPath();
      ctx2d.moveTo(i * 44, h * 0.76);
      ctx2d.lineTo(i * 44 + 22, h * 0.76);
      ctx2d.lineTo(i * 44 - 14, h * 0.94);
      ctx2d.lineTo(i * 44 - 36, h * 0.94);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.restore();
  }, { width: 256, height: 256, roughness: 0.42, metalness: 0.22 });

  const matGaugeDecal = makeCanvasDecal('mat_pod_gauge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141922';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.31, Math.PI * 0.85, Math.PI * 1.95);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#EEF5FB';
    ctx2d.lineWidth = 9;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.5);
    ctx2d.lineTo(w * 0.74, h * 0.30);
    ctx2d.stroke();
    ctx2d.fillStyle = glowHex;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 12, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.orbital_vanguard;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pod_hull) matByName.mat_pod_hull.color.set(p.hull);
    if (matByName.mat_pod_trim) matByName.mat_pod_trim.color.set(p.trim);
    if (matByName.mat_pod_alloy) matByName.mat_pod_alloy.color.set(p.alloy);
    if (matByName.mat_pod_rotor) matByName.mat_pod_rotor.color.set(p.alloy);
    if (matByName.mat_pod_shield) matByName.mat_pod_shield.color.set(p.shield);
    if (matByName.mat_pod_glow) {
      matByName.mat_pod_glow.color.set(g);
      setDayEmissive(matByName.mat_pod_glow, g, 0.28);
      setNightEmissive(matByName.mat_pod_glow, g, 1.55);
    }
    if (matByName.mat_pod_rotor_glow) {
      matByName.mat_pod_rotor_glow.color.set(g);
      setDayEmissive(matByName.mat_pod_rotor_glow, g, 0.30);
      setNightEmissive(matByName.mat_pod_rotor_glow, g, 1.60);
    }
    if (matByName.mat_pod_gauge_decal) {
      setDayEmissive(matByName.mat_pod_gauge_decal, g, 0.25);
      setNightEmissive(matByName.mat_pod_gauge_decal, g, 1.25);
    }
  });

  // 1. Primary Massing: Ablative Impact Shock Base + Armored Octagonal Ballistic Hull
  const baseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rBaseOuter, 0],
    [L.rBaseOuter, 0.06 * S],
    [L.rBaseOuter * 0.94, 0.14 * S],
    [L.rHullBot * 1.06, L.baseH],
    [0, L.baseH]
  ], 8));
  const shockBase = markNamedPart(makeMesh('hellpod_shock_base', baseGeo, matShield));
  shockBase.rotation.y = Math.PI / 8;
  animGroup.add(shockBase);
  baseGeo.dispose();

  const hullGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.hullBotY],
    [L.rHullBot, L.hullBotY],
    [L.rHullBot, L.hullBotY + 0.14 * S],
    [L.rHullMid, L.hullBotY + 0.20 * S],
    [L.rHullMid, L.hullTopY - 0.24 * S],
    [L.rHullTop * 1.08, L.hullTopY - 0.08 * S],
    [L.rHullTop, L.hullTopY],
    [0, L.hullTopY]
  ], 8));
  const hullMesh = markNamedPart(makeMesh('hellpod_main_hull', hullGeo, matHull));
  hullMesh.rotation.y = Math.PI / 8;
  animGroup.add(hullMesh);
  hullGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.hullTopY - 0.02 * S],
    [L.rHullTop * 0.98, L.hullTopY - 0.02 * S],
    [L.rHullTop * 0.94, L.hullTopY + 0.08 * S],
    [L.rHullTop * 0.80, L.hullTopY + 0.11 * S],
    [0, L.hullTopY + 0.11 * S]
  ], 12));
  const crownCollar = markNamedPart(makeMesh('hellpod_crown_collar', collarGeo, matTrim));
  animGroup.add(crownCollar);
  collarGeo.dispose();

  const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.045 * S],
    [L.rHullMid + 0.024 * S, -0.045 * S],
    [L.rHullMid + 0.032 * S, 0],
    [L.rHullMid + 0.024 * S, 0.045 * S],
    [0, 0.045 * S]
  ], 8));
  const waistBand = makeMesh('hellpod_waist_band', bandGeo, matTrim);
  waistBand.position.set(0, L.hullBotY + L.hullSpan * 0.82, 0);
  waistBand.rotation.y = Math.PI / 8;
  animGroup.add(waistBand);
  bandGeo.dispose();

  // 2. Impact Shock Absorber Bumpers & Anchor Bolts around Shock Base
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.14 * S, 0.14 * S, 0.018 * S, 2, 2.5));
  const boltGeo = makeRoundedBox(0.048 * S, 0.034 * S, 0.048 * S, 0.008 * S, 1, 2.5);
  for (let i = 0; i < 4; i++) {
    const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
    const bx = Math.sin(ang) * (L.rBaseOuter - 0.06 * S);
    const bz = Math.cos(ang) * (L.rBaseOuter - 0.06 * S);
    const bumper = makeMesh(`hellpod_shock_bumper_${i + 1}`, bumperGeo, matTrim);
    bumper.position.set(bx, 0.11 * S, bz);
    bumper.rotation.y = ang;
    animGroup.add(bumper);

    const bolt = makeMesh(`hellpod_base_bolt_${i + 1}`, boltGeo, matAlloy);
    bolt.position.set(bx * 0.96, 0.19 * S, bz * 0.96);
    bolt.rotation.y = ang;
    animGroup.add(bolt);
  }
  bumperGeo.dispose();
  boltGeo.dispose();

  // 3. Front Recessed Deployment Bay & Articulated Blast Hatch (+Z)
  const bayGeo = makeRecessedPanel(L.bayW, L.bayH, L.bayD, 0.062 * S, 0.12 * S, 0.014 * S, { upAxis: '+z' });
  const bayMesh = markNamedPart(makeMesh('hellpod_deployment_bay', bayGeo, matTrim));
  bayMesh.position.set(0, L.bayCenterY, L.bayCenterZ);
  animGroup.add(bayMesh);
  bayGeo.dispose();

  const harnessPadGeo = makeRoundedBox(L.bayW * 0.62, L.bayH * 0.68, 0.036 * S, 0.010 * S, 1, 2.5);
  const harnessPad = makeMesh('hellpod_interior_harness', harnessPadGeo, matShield);
  harnessPad.position.set(0, L.bayCenterY, L.bayFrontZ - 0.105 * S);
  animGroup.add(harnessPad);
  harnessPadGeo.dispose();

  const bayLightGeo = makeRoundedBox(L.bayW * 0.56, 0.034 * S, 0.026 * S, 0.008 * S, 1, 2.4);
  const bayLight = makeMesh('hellpod_interior_lightbar', bayLightGeo, matGlow, false);
  bayLight.position.set(0, L.bayCenterY + L.bayH * 0.36, L.bayFrontZ - 0.095 * S);
  animGroup.add(bayLight);
  bayLightGeo.dispose();

  const grabGeo = new THREE.TorusGeometry(0.055 * S, 0.012 * S, 8, 12, Math.PI);
  for (const sgn of [-1, 1]) {
    const grab = makeMesh(`hellpod_bay_handle_${sgn > 0 ? 'l' : 'r'}`, grabGeo, matAlloy);
    grab.rotation.z = sgn * Math.PI * 0.5;
    grab.position.set(sgn * (L.bayW * 0.5 + 0.010 * S), L.bayCenterY + 0.08 * S, L.bayFrontZ - 0.035 * S);
    animGroup.add(grab);
  }
  grabGeo.dispose();

  const hatchPivot = markNamedPart(mountPivotAtLocal('hatch_pivot', animGroup, [0, L.hatchHingeY, L.hatchHingeZ], {
    role: 'hatch_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 82] },
    defaultOpenRatio: openAmount
  }));
  const hatchOffset = makeOffsetGroup(hatchPivot, 'hatch_open_offset', { rot: [openAmount * 1.25, 0, 0] });

  const hatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hatchW, L.hatchH, L.hatchD, 0.016 * S, 2, 2.55));
  const hatchPanel = markNamedPart(makeMesh('hellpod_blast_hatch', hatchGeo, matHull));
  hatchPanel.position.set(0, L.hatchH * 0.5, L.hatchD * 0.5);
  hatchOffset.add(hatchPanel);
  hatchGeo.dispose();

  const visorFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hatchW * 0.62, 0.14 * S, 0.032 * S, 0.008 * S, 1, 2.5));
  const visorFrame = makeMesh('hellpod_hatch_visor_frame', visorFrameGeo, matTrim);
  visorFrame.position.set(0, L.hatchH * 0.80, L.hatchD + 0.006 * S);
  hatchOffset.add(visorFrame);
  visorFrameGeo.dispose();

  const visorGlassGeo = makeRoundedBox(L.hatchW * 0.50, 0.082 * S, 0.018 * S, 0.004 * S, 1, 2.4);
  const visorGlass = makeMesh('hellpod_hatch_viewport', visorGlassGeo, matGlass, false);
  visorGlass.position.set(0, L.hatchH * 0.80, L.hatchD + 0.018 * S);
  hatchOffset.add(visorGlass);
  visorGlassGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.044 * S, 0.036 * S, 0.008 * S, 1, 2.5));
  const latch = makeMesh('hellpod_hatch_latch', latchGeo, matAlloy);
  latch.position.set(0, L.hatchH - 0.03 * S, L.hatchD + 0.010 * S);
  hatchOffset.add(latch);
  latchGeo.dispose();

  mountSurfaceDecal('hellpod_hatch_stencil', hatchPanel, matHatchDecal, [L.hatchW * 0.78, L.hatchH * 0.54], {
    face: '+z',
    offsetUV: [0, -L.hatchH * 0.14],
    surfaceOffset: 0.0045 * S,
    parent: hatchOffset
  });

  // Coupled Telescoping Hydraulic Hatch Actuators
  for (const sgn of [-1, 1]) {
    const px = sgn * (L.bayW * 0.5 + 0.042 * S);
    buildTelescopingPiston(
      `hatch_piston_${sgn > 0 ? 'l' : 'r'}`,
      animGroup,
      [px, L.bayCenterY + L.bayH * 0.16, L.bayFrontZ - 0.045 * S],
      hatchOffset,
      [px, L.hatchH * 0.44, 0.025 * S],
      [0.022 * S, 0.013 * S],
      { cylinder: matTrim, rod: matAlloy },
      { embed: 0.018 * S, maxStrokeRatio: 0.92 }
    );
  }

  // 4. Radial Aero-Braking Stabilizer Fins & Retro-Thruster Pods
  const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.28 * S, 0.10 * S], [0.24 * S, 0.58 * S], [0, 0.72 * S]],
    0.048 * S, 0.010 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1 }
  ));
  const finStripGeo = makeRoundedBox(0.024 * S, 0.32 * S, 0.056 * S, 0.006 * S, 1, 2.4);
  const thrusterGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.088 * S, 0],
    [0.072 * S, 0.08 * S],
    [0.056 * S, 0.16 * S],
    [0.068 * S, 0.22 * S],
    [0, 0.22 * S]
  ], 10));

  const finAnglesDeg = [54, -54, 134, -134];
  for (const [idx, deg] of finAnglesDeg.entries()) {
    const rad = (deg * Math.PI) / 180;
    const finGroup = K.makeGroup(`hellpod_fin_asm_${idx + 1}`);
    finGroup.position.set(Math.sin(rad) * (L.rHullMid - 0.04 * S), L.hullBotY + L.hullSpan * 0.36, Math.cos(rad) * (L.rHullMid - 0.04 * S));
    finGroup.rotation.y = rad - Math.PI * 0.5;
    const finMesh = makeMesh(`hellpod_aero_fin_${idx + 1}`, finGeo, matTrim);
    finGroup.add(finMesh);
    const finStrip = makeMesh(`hellpod_fin_glow_${idx + 1}`, finStripGeo, matGlow, false);
    finStrip.position.set(0.245 * S, 0.34 * S, 0);
    finGroup.add(finStrip);
    animGroup.add(finGroup);

    const tx = Math.sin(rad) * (L.rHullTop + 0.08 * S);
    const tz = Math.cos(rad) * (L.rHullTop + 0.08 * S);
    const ty = L.hullTopY - 0.16 * S;
    const thruster = makeMesh(`hellpod_retro_thruster_${idx + 1}`, thrusterGeo, matAlloy);
    thruster.position.set(tx, ty, tz);
    thruster.rotation.set(Math.cos(rad) * 0.22, 0, -Math.sin(rad) * 0.22);
    animGroup.add(thruster);

    makeStrutBetween(
      `hellpod_thruster_brace_${idx + 1}`,
      [Math.sin(rad) * (L.rHullTop - 0.06 * S), ty + 0.08 * S, Math.cos(rad) * (L.rHullTop - 0.06 * S)],
      [tx, ty + 0.10 * S, tz],
      0.022 * S,
      matTrim,
      { embed: 0.02 * S, parent: animGroup }
    );

    addSocket(`thruster_fx_${idx + 1}`, animGroup, [tx, ty - 0.03 * S, tz], [Math.PI, 0, 0], {
      accepts: ['vfx_thruster']
    });
  }
  finGeo.dispose();
  finStripGeo.dispose();
  thrusterGeo.dispose();

  // 5. Side Umbilical Ports, Circular Pressure Gauge (+X) & Rear Cooling Assembly (-Z)
  const flangeGeo = makeLatheProfile([
    [0, 0],
    [0.11 * S, 0],
    [0.11 * S, 0.036 * S],
    [0.082 * S, 0.036 * S],
    [0.082 * S, 0.14 * S],
    [0, 0.14 * S]
  ], 12);
  for (const sgn of [-1, 1]) {
    const portMesh = makeMesh(`hellpod_umbilical_port_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matAlloy);
    portMesh.rotation.z = -sgn * Math.PI * 0.5;
    portMesh.position.set(sgn * (L.rHullMid - 0.03 * S), L.hullBotY + L.hullSpan * 0.24, 0);
    animGroup.add(portMesh);
  }
  flangeGeo.dispose();

  // Right flank circular pressure dial housing (+X face)
  const dialHousingGeo = makeLatheProfile([
    [0, 0],
    [L.rGauge, 0],
    [L.rGauge, 0.055 * S],
    [L.rGauge * 0.90, 0.068 * S],
    [0, 0.068 * S]
  ], 16);
  const dialHousing = makeMesh('hellpod_pressure_dial_housing', dialHousingGeo, matTrim);
  dialHousing.rotation.z = -Math.PI * 0.5;
  dialHousing.position.set(L.rHullMid - 0.025 * S, L.bayCenterY + 0.18 * S, 0);
  animGroup.add(dialHousing);
  dialHousingGeo.dispose();

  mountSurfaceDecal('hellpod_pressure_gauge', dialHousing, matGaugeDecal, [L.rGauge * 1.62, L.rGauge * 1.62], {
    face: '+x',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Back-3/4 Polish: Rear Heat-Shield Louvers & Twin Pressurized Coolant Tanks (-Z)
  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.044 * S, 0.08 * S, 0.008 * S, 1, 2.5));
  for (let lv = 0; lv < 4; lv++) {
    const louver = makeMesh(`hellpod_rear_louver_${lv + 1}`, louverGeo, matTrim);
    louver.position.set(0, L.hullBotY + L.hullSpan * (0.28 + lv * 0.11), -(L.rHullMid + 0.012 * S));
    louver.rotation.x = 0.26;
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const tankGeo = makeLatheProfile([
    [0, 0],
    [L.rTank * 0.82, 0.02 * S],
    [L.rTank, 0.08 * S],
    [L.rTank, 0.46 * S],
    [L.rTank * 0.82, 0.52 * S],
    [0, 0.54 * S]
  ], 12);
  for (const sgn of [-1, 1]) {
    const tank = makeMesh(`hellpod_coolant_tank_${sgn > 0 ? 'l' : 'r'}`, tankGeo, matAlloy);
    tank.position.set(sgn * 0.26 * S, L.hullBotY + L.hullSpan * 0.24, -(L.rHullMid - 0.01 * S));
    animGroup.add(tank);

    const conduitGeo = makeTaperedTube([
      [sgn * 0.26 * S, L.hullBotY + L.hullSpan * 0.24 + 0.50 * S, -(L.rHullMid - 0.01 * S)],
      [sgn * 0.24 * S, L.hullBotY + L.hullSpan * 0.24 + 0.62 * S, -(L.rHullMid - 0.05 * S)],
      [sgn * 0.18 * S, L.hullBotY + L.hullSpan * 0.24 + 0.64 * S, -(L.rHullMid - 0.16 * S)]
    ], 0.018 * S, 10, 8);
    animGroup.add(makeMesh(`hellpod_coolant_pipe_${sgn > 0 ? 'l' : 'r'}`, conduitGeo, matShield));
    conduitGeo.dispose();
  }
  tankGeo.dispose();

  // 6. Mandatory Concentric Rotary Mechanism: Top Retro-Brake Gyro & Orbital Beacon Rotor
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const rotorCogGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeCogPoints(12, L.rRotor, L.rRotor * 0.80, 0.46),
    0.072 * S, 0.012 * S, { axis: 'z', bevelSegments: 1 }
  ));
  rotorCogGeo.rotateX(Math.PI * 0.5);
  rotorPivot.add(markNamedPart(makeMesh('hellpod_gyro_rotor', rotorCogGeo, matRotor)));
  rotorCogGeo.dispose();

  const vaneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.075 * S, 0.22 * S, 0.008 * S, 1, 2.5));
  for (let v = 0; v < 4; v++) {
    const vAng = v * Math.PI * 0.5;
    const vane = makeMesh(`hellpod_rotor_vane_${v + 1}`, vaneGeo, matRotor);
    vane.position.set(Math.sin(vAng) * (L.rRotor * 0.58), 0.048 * S, Math.cos(vAng) * (L.rRotor * 0.58));
    vane.rotation.y = vAng + 0.32;
    rotorPivot.add(vane);
  }
  vaneGeo.dispose();

  const rotorHubGeo = makeLatheProfile([
    [0, -0.05 * S],
    [0.14 * S, -0.05 * S],
    [0.13 * S, 0.09 * S],
    [0.095 * S, 0.13 * S],
    [0, 0.13 * S]
  ], 12);
  rotorPivot.add(makeMesh('hellpod_rotor_hub', rotorHubGeo, matRotor));
  rotorHubGeo.dispose();

  const beaconDomeGeo = new THREE.SphereGeometry(0.088 * S, 12, 8);
  const beaconDome = markNamedPart(makeMesh('hellpod_orbital_beacon', beaconDomeGeo, matRotorGlow, false));
  beaconDome.position.set(0, 0.145 * S, 0);
  rotorPivot.add(beaconDome);
  beaconDomeGeo.dispose();

  // 7. Hero Asymmetric Focal Accent (Optional Structure Knob): Orbital Transponder Beacon Mast
  // Positioned strictly outside rotor_pivot 360-deg sweep radius (r = 0.605*S > rRotor 0.33*S + clearance)
  if (L.hasBeaconMast) {
    const mastX = -0.49 * S;
    const mastZ = -0.34 * S;
    const mastBaseY = L.hullTopY - 0.16 * S;

    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.16 * S, 0.14 * S, 0.016 * S, 1, 2.5));
    const mastBracket = markNamedPart(makeMesh('hellpod_mast_bracket', bracketGeo, matTrim));
    mastBracket.position.set(mastX + 0.05 * S, mastBaseY, mastZ + 0.03 * S);
    animGroup.add(mastBracket);
    bracketGeo.dispose();

    const mastPoleGeo = makeLatheProfile([
      [0, 0],
      [0.034 * S, 0],
      [0.026 * S, 0.36 * S],
      [0.016 * S, 0.72 * S],
      [0, 0.72 * S]
    ], 10);
    const mastPole = markNamedPart(makeMesh('hellpod_beacon_mast', mastPoleGeo, matAlloy));
    mastPole.position.set(mastX, mastBaseY + 0.04 * S, mastZ);
    animGroup.add(mastPole);
    mastPoleGeo.dispose();

    const dishGeo = makeLatheProfile([
      [0, 0],
      [0.035 * S, 0.01 * S],
      [0.125 * S, 0.065 * S],
      [0.115 * S, 0.080 * S],
      [0.025 * S, 0.030 * S],
      [0, 0.025 * S]
    ], 12);
    const commsDish = makeMesh('hellpod_comms_dish', dishGeo, matHull);
    commsDish.position.set(mastX - 0.03 * S, mastBaseY + 0.44 * S, mastZ - 0.02 * S);
    commsDish.rotation.set(-0.55, -0.45, 0.65);
    animGroup.add(commsDish);
    dishGeo.dispose();

    const strobeGeo = new THREE.SphereGeometry(0.036 * S, 10, 8);
    const strobe = makeMesh('hellpod_mast_strobe', strobeGeo, matGlow, false);
    strobe.position.set(mastX, mastBaseY + 0.78 * S, mastZ);
    animGroup.add(strobe);
    strobeGeo.dispose();

    const cableGeo = makeTaperedTube([
      [mastX, mastBaseY + 0.14 * S, mastZ],
      [mastX - 0.06 * S, mastBaseY - 0.06 * S, mastZ - 0.02 * S],
      [mastX + 0.10 * S, mastBaseY - 0.22 * S, mastZ + 0.06 * S]
    ], 0.015 * S, 10, 8);
    animGroup.add(makeMesh('hellpod_mast_cable', cableGeo, matShield));
    cableGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('port_a', animGroup, [-(L.rHullMid + 0.11 * S), L.hullBotY + L.hullSpan * 0.24, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [L.rHullMid + 0.11 * S, L.hullBotY + L.hullSpan * 0.24, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('interior_socket', animGroup, [0, L.bayCenterY - L.bayH * 0.20, L.bayFrontZ - 0.04 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider(hullMesh, { name: 'col_hellpod_hull', type: 'capsule', parentNode: animGroup, layer: 'mechanism' });
  addAutoCollider(shockBase, { name: 'col_hellpod_base', type: 'box', parentNode: animGroup, layer: 'mechanism' });
  addAutoCollider(hatchPanel, { name: 'col_hellpod_hatch', type: 'box', parentNode: hatchOffset, layer: 'mechanism' });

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