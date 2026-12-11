// Asset: cyberpunk_hazard_barrel | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'cyberpunk_hazard_barrel',
  name: 'Cyberpunk Hazard Barrel',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'hazard_prop', 'destructible_cover', 'customizable_colorway'],
  sceneTags: ['cyberpunk', 'barrel', 'drum', 'hazard', 'neon', 'scifi', 'industrial', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Recessed upper plasma chamber for glowing core pickups or status VFX',
    top_stack: 'Top center of hinged pressure hatch for stacking small props or beacons',
    pipe_port_1: 'Right-side armored manifold port for hoses, cables, or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'neon_hazard',
      options: ['neon_hazard', 'corpo_crimson', 'hazard_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrelHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.78,
      max: 1.18,
      step: 0.04
    },
    ribBandCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasArmorCage: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Neon Hazard Plasma Drum',
      values: { colorway: 'neon_hazard', accentColor: '', barrelHeight: 0.96, ribBandCount: 3, hasArmorCage: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Stripped Drum',
      values: { colorway: 'hazard_amber', accentColor: '', barrelHeight: 0.78, ribBandCount: 2, hasArmorCage: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Heavy Armored Containment Drum',
      values: { colorway: 'corpo_crimson', accentColor: '', barrelHeight: 1.18, ribBandCount: 4, hasArmorCage: true, openAmount: 0.5, nightMode: false }
    },
    night_or_state: {
      label: 'Overcharged Night Plasma Drum',
      values: { colorway: 'neon_hazard', accentColor: '#00E5FF', barrelHeight: 1.02, ribBandCount: 3, hasArmorCage: true, openAmount: 0.6, nightMode: true }
    },
    alt_silhouette: {
      label: 'Multi-Rib Uncaged Coolant Drum',
      values: { colorway: 'corpo_crimson', accentColor: '#FF9E2C', barrelHeight: 0.88, ribBandCount: 4, hasArmorCage: false, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'cyberpunk_hazard_crate',
    'neon_coolant_canister',
    'cyberpunk_street_barricade',
    'industrial_plasma_generator'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['neon_hazard', 'corpo_crimson', 'hazard_amber'], 'neon_hazard');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrelHeight = clamp(options.barrelHeight, 0.78, 1.18, 0.96);
  const ribBandCount = clampInt(options.ribBandCount, 2, 4, 3);
  const hasArmorCage = options.hasArmorCage !== undefined ? Boolean(options.hasArmorCage) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, barrelHeight, ribBandCount, hasArmorCage, openAmount, nightMode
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
    neon_hazard:   { body: '#2F3640', trim: '#E5A91A', metal: '#8F9AA8', rubber: '#22262C', glow: '#00E5FF' },
    corpo_crimson: { body: '#252932', trim: '#C93B4B', metal: '#9AA5B4', rubber: '#1E2127', glow: '#FF3B6B' },
    hazard_amber:  { body: '#3B443E', trim: '#D4A24C', metal: '#7E8894', rubber: '#24282A', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.neon_hazard;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = barrelHeight / 0.96;
  const baseSkirtH = 0.056 * S;
  const bodyH = barrelHeight;
  const rBase = 0.278 * S;
  const rBelly = 0.292 * S;
  const rTop = 0.272 * S;
  const rCavity = 0.196 * S;
  const cavityFloorY = bodyH - 0.135 * S;
  const collarTopY = bodyH + 0.022 * S;
  const lidHingeY = collarTopY - 0.006 * S;
  const lidHingeZ = -rTop * 0.88;
  const lidPlateH = 0.052 * S;
  const valveTopH = 0.095 * S;
  const coreY = cavityFloorY + 0.072 * S;
  const smooth = clamp(roleProfile.smoothness, 2.25, 2.65, 2.50);
  const wPreset = roleProfile.weatheringPreset || 'subtle';

  const L = strictLayout({
    S, baseSkirtH, bodyH, rBase, rBelly, rTop, rCavity, cavityFloorY,
    collarTopY, lidHingeY, lidHingeZ, lidPlateH, valveTopH, coreY, smooth,
    ribBandCount, hasArmorCage
  });

  const matBody = makeMat('mat_barrel_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.36, hdrMetalness: 0.68,
    microTexture: true, microKind: 'panel_lines', weathering: wPreset
  });
  const matTrim = makeMat('mat_barrel_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.36, metalness: 0.48, hdrMetalness: 0.82,
    microTexture: true, microKind: 'metal', weathering: wPreset
  });
  const matMetal = makeMat('mat_barrel_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matRubber = makeMat('mat_barrel_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.04,
    microTexture: true, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_barrel_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false
  });
  const matGlow = makeMat('mat_barrel_emissive', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.15,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.neon_hazard;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_barrel_body) matByName.mat_barrel_body.color.set(p.body);
    if (matByName.mat_barrel_trim) matByName.mat_barrel_trim.color.set(p.trim);
    if (matByName.mat_barrel_metal) matByName.mat_barrel_metal.color.set(p.metal);
    if (matByName.mat_barrel_rubber) matByName.mat_barrel_rubber.color.set(p.rubber);
    if (matByName.mat_barrel_emissive) {
      matByName.mat_barrel_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_barrel_emissive, gHex, 0.32);
      setNightEmissive(matByName.mat_barrel_emissive, gHex, 1.45);
    }
  });

  const segRad = lodSeg(24, 14);

  // 1. Primary Watertight Contoured Drum Body with Recessed Upper Containment Chamber
  const drumProfile = [
    [0, 0.008 * S],
    [L.rBase * 0.94, 0.008 * S],
    [L.rBase, L.baseSkirtH],
    [L.rBelly * 0.985, L.bodyH * 0.22],
    [L.rBelly, L.bodyH * 0.50],
    [L.rBelly * 0.985, L.bodyH * 0.78],
    [L.rTop, L.bodyH - 0.032 * S],
    [L.rTop * 0.96, L.bodyH],
    [L.rCavity + 0.016 * S, L.bodyH],
    [L.rCavity, L.bodyH - 0.014 * S],
    [L.rCavity, L.cavityFloorY],
    [0, L.cavityFloorY]
  ];
  const drumGeo = makeLatheProfile(drumProfile, segRad, null, 38);
  const drumMesh = markNamedPart(makeMesh('barrel_drum_body', drumGeo, matBody));
  animGroup.add(drumMesh);
  drumGeo.dispose();

  // Heavy Rubberized Base Bumper Ring & 4 Foot Pads (grounded strictly at y = 0)
  const skirtProfile = [
    [0, 0],
    [L.rBase * 0.96, 0],
    [L.rBase + 0.020 * S, 0.012 * S],
    [L.rBase + 0.022 * S, L.baseSkirtH - 0.010 * S],
    [L.rBase + 0.004 * S, L.baseSkirtH + 0.008 * S],
    [L.rBase * 0.88, L.baseSkirtH + 0.008 * S],
    [0, L.baseSkirtH + 0.008 * S]
  ];
  const skirtGeo = makeLatheProfile(skirtProfile, segRad, null, 34);
  const skirtMesh = markNamedPart(makeMesh('barrel_base_skirt', skirtGeo, matRubber));
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.044 * S, 0.056 * S, 0.010 * S, 2, L.smooth));
  for (let i = 0; i < 4; i++) {
    const ang = (Math.PI * 0.25) + i * (Math.PI * 0.5);
    const pad = makeMesh(`barrel_foot_pad_${i + 1}`, footPadGeo, matMetal);
    pad.position.set(Math.sin(ang) * (L.rBase + 0.008 * S), 0.022 * S, Math.cos(ang) * (L.rBase + 0.008 * S));
    pad.rotation.y = ang;
    animGroup.add(pad);
  }
  footPadGeo.dispose();

  // Top Armored Collar Flange
  const collarGeo = makeLatheProfile([
    [L.rCavity + 0.008 * S, L.bodyH - 0.022 * S],
    [L.rTop + 0.020 * S, L.bodyH - 0.022 * S],
    [L.rTop + 0.024 * S, L.collarTopY - 0.008 * S],
    [L.rTop + 0.012 * S, L.collarTopY],
    [L.rCavity + 0.014 * S, L.collarTopY],
    [L.rCavity + 0.008 * S, L.bodyH - 0.022 * S]
  ], segRad, null, 30);
  const collarMesh = markNamedPart(makeMesh('barrel_top_collar', collarGeo, matTrim));
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // 2. Structural Rib Bands (knob: ribBandCount 2..4)
  const bandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rBelly - 0.008 * S, -0.022 * S],
    [L.rBelly + 0.018 * S, -0.016 * S],
    [L.rBelly + 0.022 * S, 0],
    [L.rBelly + 0.018 * S, 0.016 * S],
    [L.rBelly - 0.008 * S, 0.022 * S],
    [L.rBelly - 0.008 * S, -0.022 * S]
  ], segRad, null, 32));
  const clampBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.056 * S, 0.044 * S, 0.008 * S, 1, L.smooth));
  for (let b = 0; b < L.ribBandCount; b++) {
    const frac = L.ribBandCount === 2 ? (0.30 + b * 0.40) : (0.22 + (b / (L.ribBandCount - 1)) * 0.56);
    const by = L.bodyH * frac;
    const band = markNamedPart(makeMesh(`barrel_rib_band_${b + 1}`, bandGeo, matTrim));
    band.position.set(0, by, 0);
    animGroup.add(band);

    for (const sx of [-1, 1]) {
      const boss = makeMesh(`barrel_band_clamp_${b + 1}_${sx > 0 ? 'l' : 'r'}`, clampBossGeo, matMetal);
      boss.position.set(sx * (L.rBelly + 0.014 * S), by, 0);
      animGroup.add(boss);
    }
  }
  bandGeo.dispose();
  clampBossGeo.dispose();

  // 3. Front Armored Hazard Placard + Canvas Stencil Decal + Vertical LED Status Strip
  const plateW = 0.24 * S;
  const plateH = 0.16 * S;
  const plateD = 0.036 * S;
  const frontPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(plateW, plateH, plateD, 0.008 * S, { segments: 2, smoothness: L.smooth, flatZ: true }));
  const frontPlate = markNamedPart(makeMesh('barrel_front_placard', frontPlateGeo, matMetal));
  frontPlate.position.set(0, L.bodyH * 0.54, L.rBelly + 0.006 * S);
  animGroup.add(frontPlate);
  frontPlateGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_barrel_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C2026';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E5A91A';
    for (let x = -h; x < w + h; x += 38) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 18, 0);
      ctx2d.lineTo(x - 14, 34);
      ctx2d.lineTo(x - 32, 34);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillRect(0, h - 24, w, 24);
    ctx2d.fillStyle = '#1C2026';
    for (let x = -h; x < w + h; x += 38) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h - 24);
      ctx2d.lineTo(x + 18, h - 24);
      ctx2d.lineTo(x + 2, h);
      ctx2d.lineTo(x - 16, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#E5A91A';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(10, 40, w - 20, h - 72);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 54px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('HAZ-09', w * 0.5, 114, w - 44);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('PLASMA COOLANT', w * 0.5, 156, w - 44);
    ctx2d.fillStyle = '#B8C4D0';
    for (let i = 0; i < 18; i++) {
      const bw = (i % 3 === 0) ? 7 : 3;
      ctx2d.fillRect(42 + i * 24, 174, bw, 32);
    }
  }, { width: 512, height: 256, roughness: 0.34, metalness: 0.18, transparent: false });

  mountSurfaceDecal('barrel_front_stencil', frontPlate, matHazardDecal, [plateW * 0.88, plateH * 0.84], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Glowing Front LED Telemetry Bar (localized <= 10% accent)
  const ledHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.14 * S, 0.026 * S, 0.006 * S, 1, L.smooth));
  const ledHousing = makeMesh('barrel_led_housing', ledHousingGeo, matRubber);
  ledHousing.position.set(0.148 * S, L.bodyH * 0.54, L.rBelly - 0.004 * S);
  ledHousing.rotation.y = 0.44;
  animGroup.add(ledHousing);
  ledHousingGeo.dispose();

  const ledSegGeo = makeRoundedBox(0.018 * S, 0.022 * S, 0.012 * S, 0.003 * S, 1, 2.2);
  for (let i = 0; i < 4; i++) {
    const seg = makeMesh(`barrel_led_bar_${i + 1}`, ledSegGeo, matGlow, false);
    seg.position.set(0, (-0.045 + i * 0.030) * S, 0.011 * S);
    ledHousing.add(seg);
  }
  ledSegGeo.dispose();

  // 4. Recessed Inner Plasma Core (Standard core_pivot contract)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 18, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 0.85 }
  }));
  const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * S, 0)));
  const coreCrystal = markNamedPart(makeMesh('barrel_plasma_core', coreCrystalGeo, matGlow, false));
  corePivot.add(coreCrystal);
  coreCrystalGeo.dispose();

  const coreCoilGeo = new THREE.TorusGeometry(0.118 * S, 0.012 * S, 8, lodSeg(18, 12));
  const coreCoil = makeMesh('barrel_core_coil', coreCoilGeo, matMetal);
  coreCoil.rotation.x = Math.PI * 0.5;
  corePivot.add(coreCoil);
  coreCoilGeo.dispose();

  // 5. Rear Back-3/4 Polish: Heat-Sink Spine, Rear Power Conduit & Inspection Plate
  const rearFinGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.018 * S, 0.040 * S, 0.004 * S, 1, L.smooth));
  for (let f = 0; f < 4; f++) {
    const fin = makeMesh(`barrel_rear_heatsink_${f + 1}`, rearFinGeo, matMetal);
    fin.position.set(0, L.bodyH * 0.62 + (f - 1.5) * 0.036 * S, -(L.rBelly + 0.008 * S));
    animGroup.add(fin);
  }
  rearFinGeo.dispose();

  const rearHosePts = [
    [-0.085 * S, L.bodyH * 0.72, -(L.rBelly - 0.012 * S)],
    [-0.105 * S, L.bodyH * 0.52, -(L.rBelly + 0.042 * S)],
    [-0.085 * S, L.bodyH * 0.28, -(L.rBelly + 0.032 * S)],
    [-0.068 * S, L.bodyH * 0.18, -(L.rBase - 0.014 * S)]
  ];
  const rearHoseGeo = makeTaperedTube(rearHosePts, 0.015 * S, 14, 8);
  const rearHose = markNamedPart(makeMesh('barrel_rear_conduit', rearHoseGeo, matRubber));
  animGroup.add(rearHose);
  rearHoseGeo.dispose();

  // 6. Side Lift Handles (+X / -X) & Right-Side Manifold Port
  const handlePts = [
    [0, 0.048 * S, -0.012 * S],
    [0, 0.048 * S, 0.044 * S],
    [0, -0.048 * S, 0.044 * S],
    [0, -0.048 * S, -0.012 * S]
  ];
  const handleGeo = makeTaperedTube(handlePts, 0.011 * S, 12, 8);
  const handleMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.125 * S, 0.038 * S, 0.005 * S, 1, L.smooth));
  for (const sx of [-1, 1]) {
    const mount = makeMesh(`barrel_handle_mount_${sx > 0 ? 'l' : 'r'}`, handleMountGeo, matMetal);
    mount.position.set(sx * (L.rTop + 0.004 * S), L.bodyH * 0.80, 0);
    animGroup.add(mount);

    const hBar = makeMesh(`barrel_side_handle_${sx > 0 ? 'l' : 'r'}`, handleGeo, matRubber);
    hBar.position.set(sx * (L.rTop + 0.006 * S), L.bodyH * 0.80, 0);
    hBar.rotation.y = sx > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
    animGroup.add(hBar);
  }
  handleGeo.dispose();
  handleMountGeo.dispose();

  const portGeo = makeLatheProfile([
    [0, 0], [0.042 * S, 0], [0.042 * S, 0.024 * S],
    [0.030 * S, 0.028 * S], [0.030 * S, 0.048 * S], [0, 0.048 * S]
  ], 12, null, 30);
  const portMesh = markNamedPart(makeMesh('barrel_manifold_port', portGeo, matMetal));
  portMesh.position.set(L.rTop - 0.008 * S, L.bodyH * 0.64, 0);
  portMesh.rotation.z = -Math.PI * 0.5;
  animGroup.add(portMesh);
  portGeo.dispose();

  // 7. Optional Exo-Armor Cage, Plasma Sight Tube & Pressure Gauge (knob: hasArmorCage)
  if (L.hasArmorCage) {
    const strutH = L.bodyH - L.baseSkirtH + 0.012 * S;
    const strutGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, strutH, 0.034 * S, 0.008 * S, 1, L.smooth));
    const cageAngles = [0.76, -0.76, Math.PI - 0.72, -(Math.PI - 0.72)];
    for (let i = 0; i < cageAngles.length; i++) {
      const a = cageAngles[i];
      const strut = markNamedPart(makeMesh(`barrel_armor_strut_${i + 1}`, strutGeo, matTrim));
      strut.position.set(Math.sin(a) * (L.rBelly + 0.016 * S), L.baseSkirtH + strutH * 0.5 - 0.006 * S, Math.cos(a) * (L.rBelly + 0.016 * S));
      strut.rotation.y = a;
      animGroup.add(strut);
    }
    strutGeo.dispose();

    // Left-side (-X) Glowing Coolant Sight Tube (Asymmetric Hero Detail)
    const tubeH = L.bodyH * 0.44;
    const tubeY = L.bodyH * 0.46;
    const tubeX = -(L.rBelly + 0.034 * S);
    const rTubeGlass = 0.026 * S;
    const rTubeCore = 0.016 * S;

    const glassGeo = makeLatheProfile([
      [0, -tubeH * 0.5], [rTubeGlass, -tubeH * 0.5],
      [rTubeGlass, tubeH * 0.5], [0, tubeH * 0.5]
    ], 14, null, 40);
    const glassMesh = markNamedPart(makeMesh('barrel_sight_tube_glass', glassGeo, matGlass, false));
    glassMesh.position.set(tubeX, tubeY, 0.065 * S);
    animGroup.add(glassMesh);
    glassGeo.dispose();

    const coreColGeo = makeLatheProfile([
      [0, -tubeH * 0.44], [rTubeCore, -tubeH * 0.44],
      [rTubeCore, tubeH * 0.44], [0, tubeH * 0.44]
    ], 12, null, 40);
    const coreCol = makeMesh('barrel_sight_tube_plasma', coreColGeo, matGlow, false);
    coreCol.position.set(tubeX, tubeY, 0.065 * S);
    animGroup.add(coreCol);
    coreColGeo.dispose();

    const elbowGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.044 * S, 0.052 * S, 0.008 * S, 1, L.smooth));
    for (const [eIdx, ey] of [[1, tubeY + tubeH * 0.5], [2, tubeY - tubeH * 0.5]]) {
      const elbow = makeMesh(`barrel_sight_elbow_${eIdx}`, elbowGeo, matMetal);
      elbow.position.set(tubeX + 0.020 * S, ey, 0.065 * S);
      animGroup.add(elbow);
    }
    elbowGeo.dispose();

    // Upper-Front-Right Circular Pressure Gauge with clipCircle Decal
    const rGauge = 0.056 * S;
    const gaugeBezelGeo = makeLatheProfile([
      [0, -0.026 * S], [rGauge, -0.026 * S], [rGauge + 0.006 * S, 0.012 * S],
      [rGauge, 0.022 * S], [0, 0.022 * S]
    ], 18, null, 32);
    gaugeBezelGeo.rotateX(Math.PI * 0.5);
    const gaugeBezel = markNamedPart(makeMesh('barrel_pressure_gauge', gaugeBezelGeo, matMetal));
    gaugeBezel.position.set(0.145 * S, L.bodyH * 0.78, L.rTop * 0.88);
    gaugeBezel.rotation.y = 0.48;
    animGroup.add(gaugeBezel);
    gaugeBezelGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_barrel_gauge_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const r = w * 0.46;
      ctx2d.fillStyle = '#12161C';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.strokeStyle = '#00E5FF';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, r * 0.78, Math.PI * 0.75, Math.PI * 1.85);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#FF3B6B';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, r * 0.78, Math.PI * 1.85, Math.PI * 2.25);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#FF9E2C';
      ctx2d.lineWidth = 7;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + r * 0.58, cy - r * 0.34);
      ctx2d.stroke();
      ctx2d.fillStyle = '#E5A91A';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 26px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('BAR', cx, cy + r * 0.58, r * 1.1);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.12 });

    mountSurfaceDecal('barrel_gauge_dial', gaugeBezel, matGaugeDecal, [rGauge * 1.66, rGauge * 1.66], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: gaugeBezel
    });
  }

  // 8. Hinged Armored Top Pressure Hatch (lid_pivot — Zeroed Rest Pose, opens -X)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });
  const lidCenterZ = -L.lidHingeZ;

  // Rear Hinge Knuckle Bridge
  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.044 * S, 0.054 * S, 0.008 * S, 1, L.smooth));
  const hingeKnuckle = makeMesh('barrel_lid_hinge_knuckle', hingeKnuckleGeo, matMetal);
  hingeKnuckle.position.set(0, 0.006 * S, 0.006 * S);
  lidOffset.add(hingeKnuckle);
  hingeKnuckleGeo.dispose();

  // Main Hatch Dome Disk (Watertight Lathe)
  const hatchGeo = makeLatheProfile([
    [0, 0],
    [L.rCavity - 0.008 * S, 0],
    [L.rTop * 0.96, 0.008 * S],
    [L.rTop * 0.98, L.lidPlateH * 0.58],
    [L.rTop * 0.84, L.lidPlateH],
    [0, L.lidPlateH]
  ], segRad, null, 34);
  const hatchMesh = markNamedPart(makeMesh('barrel_lid_hatch', hatchGeo, matBody));
  hatchMesh.position.set(0, 0.006 * S, lidCenterZ);
  lidOffset.add(hatchMesh);
  hatchGeo.dispose();

  // Emissive Top Beacon Ring
  const beaconRingGeo = new THREE.TorusGeometry(L.rTop * 0.66, 0.009 * S, 8, segRad);
  const beaconRing = makeMesh('barrel_lid_beacon_ring', beaconRingGeo, matGlow, false);
  beaconRing.rotation.x = Math.PI * 0.5;
  beaconRing.position.set(0, L.lidPlateH + 0.008 * S, lidCenterZ);
  lidOffset.add(beaconRing);
  beaconRingGeo.dispose();

  // Top Pressure Release Valve Wheel + Spokes + Stem
  const stemGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.028 * S, 0.046 * S], [0.022 * S, 0.056 * S], [0, 0.056 * S]
  ], 12, null, 30);
  const stemMesh = makeMesh('barrel_valve_stem', stemGeo, matMetal);
  stemMesh.position.set(0, L.lidPlateH - 0.004 * S, lidCenterZ);
  lidOffset.add(stemMesh);
  stemGeo.dispose();

  const rValve = 0.095 * S;
  const valveWheelGeo = new THREE.TorusGeometry(rValve, 0.013 * S, 8, lodSeg(18, 12));
  const valveWheel = markNamedPart(makeMesh('barrel_valve_wheel', valveWheelGeo, matTrim));
  valveWheel.rotation.x = Math.PI * 0.5;
  valveWheel.position.set(0, L.lidPlateH + 0.048 * S, lidCenterZ);
  lidOffset.add(valveWheel);
  valveWheelGeo.dispose();

  const spokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(rValve * 1.92, 0.016 * S, 0.016 * S, 0.004 * S, 1, 2.4));
  for (let sp = 0; sp < 2; sp++) {
    const spoke = makeMesh(`barrel_valve_spoke_${sp + 1}`, spokeGeo, matMetal);
    spoke.position.set(0, L.lidPlateH + 0.048 * S, lidCenterZ);
    spoke.rotation.y = sp * Math.PI * 0.5;
    lidOffset.add(spoke);
  }
  spokeGeo.dispose();

  // Front Locking Hasp on Lid
  const haspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.036 * S, 0.028 * S], [0.036 * S, 0.028 * S], [0.028 * S, -0.052 * S], [-0.028 * S, -0.052 * S]],
    0.022 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const haspMesh = makeMesh('barrel_lid_hasp', haspGeo, matTrim);
  haspMesh.position.set(0, 0.002 * S, lidCenterZ + L.rTop + 0.012 * S);
  lidOffset.add(haspMesh);
  haspGeo.dispose();

  // Chunky 1.5x Domed Rivets Around Top Collar
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (let r = 0; r < 6; r++) {
    const ra = r * (Math.PI / 3) + 0.26;
    const riv = makeMesh(`barrel_collar_rivet_${r + 1}`, rivetGeo, matMetal);
    riv.position.set(Math.sin(ra) * (L.rTop + 0.018 * S), L.collarTopY - 0.016 * S, Math.cos(ra) * (L.rTop + 0.018 * S));
    animGroup.add(riv);
  }
  rivetGeo.dispose();

  // 9. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.coreY + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidPlateH + L.valveTopH * 0.65, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('pipe_port_1', animGroup, [L.rTop + 0.042 * S, L.bodyH * 0.64, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_cyberpunk_barrel',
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