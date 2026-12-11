// Asset: rocket_radiator_fin | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism
// Spacecraft thermal radiator fin with concentric cryo-pump impeller, louvered heat pipes, hydraulic trim piston & coolant accumulator.

export const meta = {
  id: 'rocket_radiator_fin',
  name: 'Rocket Radiator Fin',
  pack: 'space_pack',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.35,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'pipe_ports', 'thermal_radiator', 'customizable_colorway'],
  sceneTags: ['rocket', 'radiator', 'fin', 'spacecraft', 'thermal', 'aerospace', 'scifi', 'space'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Left coolant intake manifold flange for spacecraft thermal loop piping',
    port_b: 'Right coolant return manifold flange for spacecraft thermal bus piping',
    thruster_fx: 'Wingtip thermal purge vent nozzle for cryo-steam or plasma exhaust VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'orbital_white',
      options: ['orbital_white', 'deep_space_graphite', 'solar_gold_foil']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    finSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.65,
      min: 1.20,
      max: 2.20,
      step: 0.10
    },
    vaneCount: {
      type: 'number',
      group: 'structure',
      default: 6,
      min: 4,
      max: 8,
      step: 1
    },
    hasAuxCoolantPod: {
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
      label: 'Orbital White Thermal Fin',
      values: { colorway: 'orbital_white', accentColor: '', finSpan: 1.65, vaneCount: 6, hasAuxCoolantPod: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Graphite Fin',
      values: { colorway: 'deep_space_graphite', accentColor: '', finSpan: 1.20, vaneCount: 4, hasAuxCoolantPod: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Deep-Space Array Fin',
      values: { colorway: 'solar_gold_foil', accentColor: '', finSpan: 2.20, vaneCount: 8, hasAuxCoolantPod: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Thermal Overdrive Glow',
      values: { colorway: 'deep_space_graphite', accentColor: '#FF5A1F', finSpan: 1.75, vaneCount: 7, hasAuxCoolantPod: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Clean Solar Foil Fin',
      values: { colorway: 'solar_gold_foil', accentColor: '#00E5FF', finSpan: 1.90, vaneCount: 5, hasAuxCoolantPod: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'rocket_cryo_fuel_tank',
    'orbital_rcs_thruster_pod',
    'spacecraft_docking_collar',
    'deep_space_solar_wing'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferHeroMechVehicleRoleProfile,
    mountPivotAtLocal, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
    buildTelescopingPiston, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['orbital_white', 'deep_space_graphite', 'solar_gold_foil'], 'orbital_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const finSpan = clamp(options.finSpan, 1.20, 2.20, 1.65);
  const vaneCount = clampInt(options.vaneCount, 4, 8, 6);
  const hasAuxCoolantPod = options.hasAuxCoolantPod !== undefined ? Boolean(options.hasAuxCoolantPod) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, finSpan, vaneCount, hasAuxCoolantPod, nightMode, scale: S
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
    orbital_white:       { hull: '#DCE4EC', dark: '#38404C', core: '#272D36', trim: '#D4A24C', base: '#2B303A', glow: '#FF9E2C' },
    deep_space_graphite: { hull: '#46505E', dark: '#282E38', core: '#1D222A', trim: '#B8C4D0', base: '#20242C', glow: '#00E5FF' },
    solar_gold_foil:     { hull: '#D8A848', dark: '#3A3E46', core: '#232830', trim: '#E8EEF4', base: '#2A2D34', glow: '#FF5A1F' }
  };
  const pal = PALETTES[colorway] || PALETTES.orbital_white;
  const glowHex = resolveHex(accentColor, pal.glow);

  const baseW = 1.28 * S;
  const baseH = 0.16 * S;
  const baseD = 1.04 * S;
  const housingW = 0.68 * S;
  const housingH = 0.54 * S;
  const housingD = 0.72 * S;
  const gimbalY = baseH + housingH - 0.04 * S;
  const gimbalZ = -0.02 * S;
  const finH = finSpan * S;
  const zLeadRoot = 0.34 * S;
  const zLeadTip = -0.06 * S;
  const zTrailRoot = -0.36 * S;
  const zTrailTip = -0.58 * S;
  const rPump = 0.16 * S;
  const pumpY = baseH + housingH * 0.58;
  const pumpZ = housingD * 0.5 + 0.04 * S;
  const rPod = 0.145 * S;
  const podX = -0.49 * S;
  const podZ = -0.14 * S;
  const podH = 0.56 * S;
  const rGaugeCap = 0.095 * S;

  const L = strictLayout({
    S, baseW, baseH, baseD, housingW, housingH, housingD,
    gimbalY, gimbalZ, finH, zLeadRoot, zLeadTip, zTrailRoot, zTrailTip,
    rPump, pumpY, pumpZ, rPod, podX, podZ, podH, rGaugeCap,
    vaneCount, hasAuxCoolantPod: hasAuxCoolantPod ? 1 : 0
  });

  const matBase = makeMat('mat_rad_base', 'stone_mineral', {
    color: pal.base, roughness: 0.86, metalness: 0.04
  });
  const matHull = makeMat('mat_rad_hull', 'primary_surface', {
    color: pal.hull, roughness: 0.42, metalness: 0.14, hdrMetalness: 0.38,
    microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matCore = makeMat('mat_rad_core', 'secondary_trim', {
    color: pal.core, roughness: 0.56, metalness: 0.16,
    microKind: 'carbon_weave'
  });
  const matDark = makeMat('mat_rad_dark', 'metal_hardware', {
    color: pal.dark, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.86
  });
  const matImpeller = makeMat('mat_rad_impeller', 'metal_hardware', {
    color: pal.trim, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92,
    aoAxis: 'radial_z'
  });
  const matChrome = makeMat('mat_rad_chrome', 'metal_hardware', {
    color: '#D8E2EC', roughness: 0.18, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlow = makeMat('mat_rad_thermal_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.orbital_white;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_rad_base) matByName.mat_rad_base.color.set(p.base);
    if (matByName.mat_rad_hull) matByName.mat_rad_hull.color.set(p.hull);
    if (matByName.mat_rad_core) matByName.mat_rad_core.color.set(p.core);
    if (matByName.mat_rad_dark) matByName.mat_rad_dark.color.set(p.dark);
    if (matByName.mat_rad_impeller) matByName.mat_rad_impeller.color.set(p.trim);
    if (matByName.mat_rad_thermal_glow) {
      matByName.mat_rad_thermal_glow.color.set(g);
      setDayEmissive(matByName.mat_rad_thermal_glow, g, 0.22);
      setNightEmissive(matByName.mat_rad_thermal_glow, g, 1.45);
    }
  });

  // 1. Primary Hull Mounting Plinth & Manifold Housing
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.028 * S, 2, 2.45, 0.96));
  const plinthMesh = markNamedPart(makeMesh('rad_mount_plinth', plinthGeo, matBase));
  plinthMesh.position.set(0, L.baseH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const boltGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.042 * S, 0.068 * S, 0.012 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`rad_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matDark);
      bolt.position.set(sx * (L.baseW * 0.41), L.baseH + 0.018 * S, sz * (L.baseD * 0.40));
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  const skirtGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.housingW + 0.10 * S, 0.15 * S, L.housingD + 0.08 * S, 0.024 * S, 2, 2.5));
  const skirtMesh = markNamedPart(makeMesh('rad_manifold_skirt', skirtGeo, matDark));
  skirtMesh.position.set(0, L.baseH + 0.068 * S, 0);
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  const housingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.housingW, L.housingH, L.housingD, 0.036 * S, 2, 2.5));
  const housingMesh = markNamedPart(makeMesh('rad_manifold_housing', housingGeo, matHull));
  housingMesh.position.set(0, L.baseH + L.housingH * 0.5 + 0.02 * S, 0);
  animGroup.add(housingMesh);
  housingGeo.dispose();

  const matStencil = makeCanvasDecal('mat_rad_front_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E242E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6A82E';
    for (let i = -2; i < 6; i++) {
      ctx2d.beginPath();
      ctx2d.moveTo(i * 34, 0);
      ctx2d.lineTo(i * 34 + 16, 0);
      ctx2d.lineTo(i * 34 - 8, h);
      ctx2d.lineTo(i * 34 - 24, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1E242E';
    ctx2d.fillRect(96, 12, w - 112, h - 24);
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(98, 14, w - 116, h - 28);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 42px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('RAD-07 // CRYO FIN', 96 + (w - 112) * 0.5, h * 0.52, w - 140);
  }, { width: 512, height: 128, roughness: 0.36, metalness: 0.18 });
  mountSurfaceDecal('rad_front_stencil', skirtMesh, matStencil, [0.46 * S, 0.105 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Twin Flanged Coolant Pipe Ports (port_a / port_b)
  const flangeGeo = makeLatheProfile([
    [0, 0], [0.145 * S, 0], [0.145 * S, 0.036 * S],
    [0.105 * S, 0.036 * S], [0.105 * S, 0.15 * S], [0, 0.15 * S]
  ], 14);
  for (const sgn of [-1, 1]) {
    const flange = markNamedPart(makeMesh(`rad_pipe_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matDark));
    flange.rotation.z = -sgn * Math.PI * 0.5;
    flange.position.set(sgn * (L.housingW * 0.5 - 0.02 * S), L.baseH + 0.24 * S, 0.16 * S);
    animGroup.add(flange);
  }
  flangeGeo.dispose();

  // 3. Concentric Cryo-Coolant Pump Impeller (rotary_mechanism mandatory rotor_pivot)
  const shroudGeo = makeLatheProfile([
    [L.rPump * 0.86, 0], [L.rPump * 1.18, 0], [L.rPump * 1.18, 0.09 * S],
    [L.rPump * 0.98, 0.105 * S], [L.rPump * 0.86, 0.08 * S]
  ], 18);
  shroudGeo.rotateX(Math.PI * 0.5);
  const pumpShroud = markNamedPart(makeMesh('rad_pump_shroud', shroudGeo, matDark));
  pumpShroud.position.set(0, L.pumpY, L.housingD * 0.5 - 0.02 * S);
  animGroup.add(pumpShroud);
  shroudGeo.dispose();

  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.pumpY, L.pumpZ], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-360, 360] },
    idleMotion: { spinRpm: 24, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
  }));

  const hubGeo = makeLatheProfile([
    [0, -0.04 * S], [0.056 * S, -0.04 * S], [0.056 * S, 0.024 * S], [0.024 * S, 0.055 * S], [0, 0.06 * S]
  ], 14);
  hubGeo.rotateX(Math.PI * 0.5);
  rotorPivot.add(markNamedPart(makeMesh('rad_impeller_hub', hubGeo, matImpeller)));
  hubGeo.dispose();

  const bladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.rPump * 0.72, 0.014 * S, 0.004 * S, 1, 2.5));
  for (let b = 0; b < 6; b++) {
    const ang = (b / 6) * Math.PI * 2;
    const blade = makeMesh(`rad_impeller_blade_${b + 1}`, bladeGeo, matImpeller);
    blade.position.set(Math.cos(ang) * L.rPump * 0.46, Math.sin(ang) * L.rPump * 0.46, 0);
    blade.rotation.set(0.28, 0, ang - Math.PI * 0.5);
    rotorPivot.add(blade);
  }
  bladeGeo.dispose();

  // 4. Rear Heat-Exchanger Grille & Braided Coolant Hoses (Back-3/4 Polish)
  const grilleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.032 * S, 0.055 * S, 0.008 * S, 1, 2.5));
  for (let g = 0; g < 4; g++) {
    const fin = makeMesh(`rad_rear_grille_${g + 1}`, grilleGeo, matDark);
    fin.position.set(0, L.baseH + 0.19 * S + g * 0.095 * S, -L.housingD * 0.5 - 0.015 * S);
    animGroup.add(fin);
  }
  grilleGeo.dispose();

  for (const sgn of [-1, 1]) {
    const hosePts = [
      [sgn * 0.24 * S, L.baseH + 0.14 * S, -L.housingD * 0.5 + 0.02 * S],
      [sgn * 0.30 * S, L.baseH + 0.24 * S, -L.housingD * 0.5 - 0.09 * S],
      [sgn * 0.26 * S, L.baseH + 0.44 * S, -L.housingD * 0.5 - 0.08 * S],
      [sgn * 0.18 * S, L.baseH + 0.50 * S, -L.housingD * 0.5 + 0.02 * S]
    ];
    const hoseGeo = makeTaperedTube(hosePts, 0.024 * S, 12, 8);
    animGroup.add(makeMesh(`rad_rear_hose_${sgn > 0 ? 'l' : 'r'}`, hoseGeo, matCore));
    hoseGeo.dispose();
  }

  // 5. Twin Gimbal Yoke Cheeks supporting the Swept Radiator Fin
  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.20 * S, 0.46 * S, 0.014 * S, 1, 2.5));
  for (const sgn of [-1, 1]) {
    const yoke = markNamedPart(makeMesh(`rad_gimbal_yoke_${sgn > 0 ? 'l' : 'r'}`, yokeGeo, matDark));
    yoke.position.set(sgn * 0.105 * S, L.gimbalY + 0.04 * S, L.gimbalZ);
    animGroup.add(yoke);
  }
  yokeGeo.dispose();

  // 6. Articulated Swept Rocket Radiator Fin (fin_pitch_pivot)
  const finPitchPivot = markNamedPart(mountPivotAtLocal('fin_pitch_pivot', animGroup, [0, L.gimbalY, L.gimbalZ], {
    role: 'fin_gimbal',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-18, 18] }
  }));

  const rootCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.16 * S, 0.66 * S, 0.018 * S, 1, 2.5));
  const rootCollar = markNamedPart(makeMesh('rad_fin_root_collar', rootCollarGeo, matDark));
  rootCollar.position.set(0, 0.02 * S, (L.zLeadRoot + L.zTrailRoot) * 0.5);
  finPitchPivot.add(rootCollar);
  rootCollarGeo.dispose();

  // Leading-edge aerodynamic thermal shield spar (axis: 'x' maps 2D (u, v) -> 3D (-w, v, u))
  const leadSparGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [L.zLeadRoot, 0.02 * S],
    [L.zLeadTip, L.finH],
    [L.zLeadTip - 0.115 * S, L.finH],
    [L.zLeadRoot - 0.135 * S, 0.02 * S]
  ], 0.098 * S, 0.012 * S, { axis: 'x', cornerRadius: 0.012 * S, bevelSegments: 2 }));
  finPitchPivot.add(markNamedPart(makeMesh('rad_fin_leading_edge', leadSparGeo, matHull)));
  leadSparGeo.dispose();

  // Trailing-edge structural spar
  const trailSparGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [L.zTrailRoot + 0.105 * S, 0.02 * S],
    [L.zTrailTip + 0.095 * S, L.finH],
    [L.zTrailTip, L.finH],
    [L.zTrailRoot, 0.02 * S]
  ], 0.086 * S, 0.010 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }));
  finPitchPivot.add(markNamedPart(makeMesh('rad_fin_trailing_spar', trailSparGeo, matDark)));
  trailSparGeo.dispose();

  // Recessed carbon-weave radiator core plate (strictly thinner in X than spars -> zero Z-fighting)
  const coreGeo = makeBeveledExtrude([
    [L.zLeadRoot - 0.09 * S, 0.04 * S],
    [L.zLeadTip - 0.075 * S, L.finH - 0.02 * S],
    [L.zTrailTip + 0.055 * S, L.finH - 0.02 * S],
    [L.zTrailRoot + 0.065 * S, 0.04 * S]
  ], 0.048 * S, 0.005 * S, { axis: 'x', bevelSegments: 1 });
  finPitchPivot.add(markNamedPart(makeMesh('rad_fin_core_plate', coreGeo, matCore)));
  coreGeo.dispose();

  // Modular Heat-Pipe Louver Vanes + Localized Glowing Thermal Veins
  for (let i = 0; i < vaneCount; i++) {
    const t = (i + 0.85) / (vaneCount + 0.7);
    const vy = t * L.finH;
    const zLeadAtT = L.zLeadRoot + (L.zLeadTip - L.zLeadRoot) * t;
    const zTrailAtT = L.zTrailRoot + (L.zTrailTip - L.zTrailRoot) * t;
    const zF = zLeadAtT - 0.085 * S;
    const zR = zTrailAtT + 0.065 * S;
    const vaneLen = Math.max(0.18 * S, zF - zR);
    const vz = (zF + zR) * 0.5;

    const vaneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.074 * S, 0.036 * S, vaneLen, 0.008 * S, 1, 2.5));
    const vane = makeMesh(`rad_heat_vane_${i + 1}`, vaneGeo, matDark);
    vane.position.set(0, vy, vz);
    finPitchPivot.add(vane);
    vaneGeo.dispose();

    const veinGeo = makeRoundedBox(0.082 * S, 0.013 * S, Math.max(0.10 * S, vaneLen - 0.05 * S), 0.004 * S, 1, 2.5);
    const vein = makeMesh(`rad_thermal_vein_${i + 1}`, veinGeo, matGlow, false);
    vein.position.set(0, vy, vz);
    finPitchPivot.add(vein);
    veinGeo.dispose();
  }

  // Wingtip Aerodynamic Cap, Purge Nozzle & Status Beacon
  const tipMidZ = (L.zLeadTip + L.zTrailTip) * 0.5;
  const tipLenZ = Math.abs(L.zLeadTip - L.zTrailTip) + 0.08 * S;
  const tipCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.125 * S, 0.11 * S, tipLenZ, 0.024 * S, 2, 2.4));
  const tipCap = markNamedPart(makeMesh('rad_fin_tip_cap', tipCapGeo, matHull));
  tipCap.position.set(0, L.finH + 0.028 * S, tipMidZ);
  finPitchPivot.add(tipCap);
  tipCapGeo.dispose();

  const nozzleGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.056 * S, 0.075 * S], [0.034 * S, 0.075 * S], [0, 0.03 * S]
  ], 12);
  nozzleGeo.rotateX(-Math.PI * 0.5);
  const tipNozzle = markNamedPart(makeMesh('rad_tip_nozzle', nozzleGeo, matDark));
  tipNozzle.position.set(0, L.finH + 0.028 * S, L.zTrailTip - 0.04 * S);
  finPitchPivot.add(tipNozzle);
  nozzleGeo.dispose();

  const beaconGeo = new THREE.SphereGeometry(0.034 * S, 10, 8);
  const tipBeacon = markNamedPart(makeMesh('rad_tip_beacon', beaconGeo, matGlow, false));
  tipBeacon.position.set(0, L.finH + 0.09 * S, L.zLeadTip - 0.04 * S);
  finPitchPivot.add(tipBeacon);
  beaconGeo.dispose();

  // 7. Coupled Hydraulic Trim Actuator (buildTelescopingPiston)
  buildTelescopingPiston(
    'rad_trim_piston',
    animGroup, [0.24 * S, L.baseH + L.housingH * 0.62, -0.22 * S],
    finPitchPivot, [0.055 * S, 0.28 * S, -0.22 * S],
    [0.028 * S, 0.016 * S],
    { cylinder: matDark, chrome: matChrome },
    { embed: 0.018 * S, maxStrokeRatio: 0.85 }
  );

  // 8. Hero Asymmetry: Auxiliary Cryo-Coolant Accumulator Pod + Circular Pressure Gauge
  if (hasAuxCoolantPod) {
    const podTankGeo = makeLatheProfile([
      [0, 0], [L.rPod * 0.82, 0], [L.rPod, 0.05 * S],
      [L.rPod, L.podH - 0.06 * S], [L.rPod * 0.78, L.podH], [0, L.podH]
    ], 16);
    const podTank = markNamedPart(makeMesh('rad_aux_coolant_pod', podTankGeo, matHull));
    podTank.position.set(L.podX, L.baseH - 0.01 * S, L.podZ);
    animGroup.add(podTank);
    podTankGeo.dispose();

    const bandGeo = new THREE.TorusGeometry(L.rPod + 0.008 * S, 0.014 * S, 8, 18);
    bandGeo.rotateX(Math.PI * 0.5);
    for (const [bIdx, by] of [[1, 0.16 * S], [2, 0.40 * S]]) {
      const band = makeMesh(`rad_pod_band_${bIdx}`, bandGeo, matDark);
      band.position.set(L.podX, L.baseH + by, L.podZ);
      animGroup.add(band);
    }
    bandGeo.dispose();

    makeStrutBetween(
      'rad_pod_transfer_pipe',
      [L.podX + L.rPod * 0.7, L.baseH + 0.34 * S, L.podZ],
      [-L.housingW * 0.46, L.baseH + 0.34 * S, L.podZ],
      0.032 * S, matChrome, { embed: 0.025 * S, radialSeg: 10, parent: animGroup }
    );

    const gaugeCapGeo = makeLatheProfile([
      [0, 0], [L.rGaugeCap, 0], [L.rGaugeCap, 0.045 * S], [0, 0.045 * S]
    ], 16);
    const gaugeCap = markNamedPart(makeMesh('rad_pod_gauge_cap', gaugeCapGeo, matDark));
    gaugeCap.position.set(L.podX, L.baseH + L.podH - 0.012 * S, L.podZ);
    animGroup.add(gaugeCap);
    gaugeCapGeo.dispose();

    const matGaugeDial = makeCanvasDecal('mat_rad_pod_gauge_dial', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#141922';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#DCE4EC';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#E6A82E';
      ctx2d.lineWidth = 12;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.33, Math.PI * 0.85, Math.PI * 1.95);
      ctx2d.stroke();
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * 0.5);
      ctx2d.lineTo(w * 0.72, h * 0.26);
      ctx2d.stroke();
      ctx2d.fillStyle = '#F2F6FA';
      ctx2d.font = 'bold 26px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('BAR', w * 0.5, h * 0.78, w * 0.55);
    }, {
      width: 256, height: 256, clipCircle: true,
      roughness: 0.24, metalness: 0.12,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
      nightEmissive: glowHex, nightEmissiveIntensity: 1.15
    });
    const dialDiam = L.rGaugeCap * 2 * 0.88;
    mountSurfaceDecal('rad_pod_gauge_decal', gaugeCap, matGaugeDial, [dialDiam, dialDiam], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 9. Standard Sockets & Analytical Colliders
  addSocket('port_a', animGroup, [-L.housingW * 0.5 - 0.13 * S, L.baseH + 0.24 * S, 0.16 * S], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [L.housingW * 0.5 + 0.13 * S, L.baseH + 0.24 * S, 0.16 * S], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('thruster_fx', finPitchPivot, [0, L.finH + 0.028 * S, L.zTrailTip - 0.115 * S], [0, Math.PI, 0], {
    accepts: ['vfx_thruster']
  });

  addAutoCollider([plinthMesh, housingMesh], {
    name: 'col_radiator_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'mechanism'
  });
  addAutoCollider(finPitchPivot, {
    name: 'col_radiator_fin',
    type: 'box',
    parentNode: finPitchPivot,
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