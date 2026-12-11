// Asset: factory_warning_light | Pack: factory_pack | OpenPoly3D V1.0 Recipe
// Archetype: 16C_precision_machinery | Rig: rotary_mechanism | Pivot: bottom-center

export const meta = {
  id: 'factory_warning_light',
  name: 'Factory Warning Light',
  pack: 'factory_pack',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'pipe_ports', 'status_beacon', 'customizable_colorway'],
  sceneTags: ['factory', 'warning_light', 'beacon', 'siren', 'industrial', 'hazard', 'machinery'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Left (-X) threaded conduit flange on the junction pedestal',
    port_b: 'Right (+X) threaded conduit flange on the junction pedestal',
    vfx_origin: 'Rotating beacon filament center for warning flare or light beam VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_amber',
      options: ['hazard_amber', 'emergency_red', 'bio_cyan']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pedestalHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.24,
      max: 0.68,
      step: 0.04
    },
    cageRibCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 0,
      max: 6,
      step: 2
    },
    hasSideSiren: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Hazard Amber Beacon',
      values: { colorway: 'hazard_amber', accentColor: '', pedestalHeight: 0.42, cageRibCount: 4, hasSideSiren: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bare Strobe',
      values: { colorway: 'emergency_red', accentColor: '', pedestalHeight: 0.24, cageRibCount: 0, hasSideSiren: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Caged Tower',
      values: { colorway: 'hazard_amber', accentColor: '', pedestalHeight: 0.64, cageRibCount: 6, hasSideSiren: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Emergency Alert',
      values: { colorway: 'emergency_red', accentColor: '#FF3B6B', pedestalHeight: 0.44, cageRibCount: 4, hasSideSiren: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bio-Lab Cyan Sentinel',
      values: { colorway: 'bio_cyan', accentColor: '#00E5FF', pedestalHeight: 0.52, cageRibCount: 6, hasSideSiren: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'factory_control_panel',
    'industrial_pressure_valve',
    'factory_conveyor_gate',
    'emergency_wall_klaxon'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferHeroMechVehicleRoleProfile,
    makeMat, makeMesh, makeStrutBetween, mountPivotAtLocal,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_amber', 'emergency_red', 'bio_cyan'], 'hazard_amber');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pedestalHeight = clamp(options.pedestalHeight, 0.24, 0.68, 0.42);
  const rawCage = clampInt(options.cageRibCount, 0, 6, 4);
  const cageRibCount = rawCage <= 1 ? 0 : rawCage <= 4 ? 4 : 6;
  const hasSideSiren = options.hasSideSiren !== undefined ? Boolean(options.hasSideSiren) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, pedestalHeight, cageRibCount, hasSideSiren, nightMode, scale: S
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
    hazard_amber: { housing: '#3A414A', trim: '#E5A924', steel: '#B8C4D0', plinth: '#242830', glow: '#FF9E2C', glass: '#FFB347' },
    emergency_red: { housing: '#3E383C', trim: '#C93B4B', steel: '#C2CCD6', plinth: '#23252C', glow: '#FF3B4E', glass: '#FF5263' },
    bio_cyan: { housing: '#2D3E46', trim: '#2F8FA8', steel: '#B8C8D4', plinth: '#20282E', glow: '#00E5FF', glass: '#4DEEFF' }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_amber;
  const glowHex = resolveHex(accentColor, pal.glow);
  const glassHex = resolveHex(accentColor, pal.glass);

  const plinthW = 0.56 * S;
  const plinthD = 0.56 * S;
  const plinthH = 0.095 * S;
  const pedW = 0.36 * S;
  const pedD = 0.34 * S;
  const pedH = pedestalHeight * S;
  const collarY = plinthH + pedH;
  const collarH = 0.11 * S;
  const rCollar = 0.205 * S;
  const domeBaseY = collarY + collarH;
  const rDome = 0.162 * S;
  const domeH = 0.285 * S;
  const rCage = rDome + 0.036 * S;
  const rotorY = domeBaseY + 0.022 * S;
  const rBulb = 0.036 * S;
  const portY = plinthH + Math.min(pedH * 0.46, 0.18 * S);
  const rGauge = 0.058 * S;

  const L = strictLayout({
    S, plinthW, plinthD, plinthH, pedW, pedD, pedH,
    collarY, collarH, rCollar, domeBaseY, rDome, domeH,
    rCage, rotorY, rBulb, portY, rGauge, cageRibCount, hasSideSiren
  });

  const matPlinth = makeMat('mat_wl_plinth', 'stone_mineral', {
    color: pal.plinth, roughness: 0.88, metalness: 0.04
  });
  const matHousing = makeMat('mat_wl_housing', 'primary_surface', {
    color: pal.housing, roughness: 0.42, metalness: 0.46, hdrMetalness: 0.82,
    microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_wl_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.48, metalness: 0.14, hdrMetalness: 0.32
  });
  const matSteel = makeMat('mat_wl_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_wl_rubber', 'secondary_trim', {
    color: '#1C2026', roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matReflector = makeMat('mat_wl_reflector', 'metal_hardware', {
    color: '#DCE6F0', roughness: 0.16, metalness: 0.58, hdrMetalness: 0.95, aoAxis: 'radial_y'
  });
  const matGlass = makeMat('mat_wl_glass', 'glass_clear', {
    color: glassHex, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.44, depthWrite: false, side: THREE.FrontSide,
    emissive: glowHex, emissiveIntensity: nightMode ? 0.52 : 0.10,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.10,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.52,
    nightUseAccent: true, renderOrder: 6
  });
  const matCore = makeMat('mat_wl_core', 'emissive_core', {
    color: '#FFF6E5', roughness: 0.10, metalness: 0.08, aoAxis: 'radial_y',
    emissive: glowHex, emissiveIntensity: nightMode ? 1.85 : 0.45,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.45,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_amber;
    const gHex = rHex(applied.accentColor, p.glow);
    const glHex = rHex(applied.accentColor, p.glass);
    if (matByName.mat_wl_housing) matByName.mat_wl_housing.color.set(p.housing);
    if (matByName.mat_wl_trim) matByName.mat_wl_trim.color.set(p.trim);
    if (matByName.mat_wl_steel) matByName.mat_wl_steel.color.set(p.steel);
    if (matByName.mat_wl_plinth) matByName.mat_wl_plinth.color.set(p.plinth);
    if (matByName.mat_wl_glass) {
      matByName.mat_wl_glass.color.set(glHex);
      setDayEmissive(matByName.mat_wl_glass, gHex, 0.10);
      setNightEmissive(matByName.mat_wl_glass, gHex, 0.52);
    }
    if (matByName.mat_wl_core) {
      setDayEmissive(matByName.mat_wl_core, gHex, 0.45);
      setNightEmissive(matByName.mat_wl_core, gHex, 1.85);
    }
  });

  // 1. Heavy Bolted Floor Plinth
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.024 * S, 2, 2.5));
  const plinthMesh = markNamedPart(makeMesh('beacon_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW + 0.08 * S, 0.032 * S, L.pedD + 0.08 * S, 0.012 * S, 1, 2.55));
  const plinthLip = makeMesh('beacon_plinth_lip', plinthLipGeo, matTrim);
  plinthLip.position.set(0, L.plinthH + 0.012 * S, 0);
  animGroup.add(plinthLip);
  plinthLipGeo.dispose();

  const anchorBoltGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.032 * S, 0.010 * S],
    [0.022 * S, 0.010 * S], [0.022 * S, 0.030 * S], [0, 0.030 * S]
  ], 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`beacon_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, anchorBoltGeo, matSteel);
      bolt.position.set(sx * (L.plinthW * 0.39), L.plinthH - 0.004 * S, sz * (L.plinthD * 0.39));
      animGroup.add(bolt);
    }
  }
  anchorBoltGeo.dispose();

  // 2. Cast-Iron Junction Pedestal & Recessed Control Bay
  const pedGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW, L.pedH + 0.016 * S, L.pedD, 0.026 * S, 2, 2.55, 0.94));
  const pedMesh = markNamedPart(makeMesh('beacon_pedestal', pedGeo, matHousing));
  pedMesh.position.set(0, L.plinthH + L.pedH * 0.5, 0);
  animGroup.add(pedMesh);
  pedGeo.dispose();

  const panelW = L.pedW * 0.64;
  const panelH = Math.min(L.pedH * 0.44, 0.17 * S);
  const panelD = 0.038 * S;
  const panelY = L.plinthH + L.pedH * 0.66;
  const panelZ = L.pedD * 0.485 + 0.012 * S;
  const panelGeo = makeRecessedPanel(panelW, panelH, panelD, 0.022 * S, 0.018 * S, 0.006 * S, { face: '+z' });
  const panelMesh = markNamedPart(makeMesh('beacon_front_panel', panelGeo, matHousing));
  panelMesh.position.set(0, panelY, panelZ);
  animGroup.add(panelMesh);
  panelGeo.dispose();

  const switchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.056 * S, 0.026 * S, 0.006 * S, 1, 2.6));
  const switchMesh = makeMesh('beacon_breaker_switch', switchGeo, matTrim);
  switchMesh.position.set(-panelW * 0.16, panelY, panelZ + 0.008 * S);
  switchMesh.rotation.x = -0.26;
  animGroup.add(switchMesh);
  switchGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.016 * S, 10, 8);
  const ledMesh = makeMesh('beacon_status_led', ledGeo, matCore, false);
  ledMesh.position.set(panelW * 0.20, panelY, panelZ + 0.008 * S);
  animGroup.add(ledMesh);
  ledGeo.dispose();

  // Rear Cooling Fins (back_34 detail)
  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedW * 0.68, 0.022 * S, 0.044 * S, 0.006 * S, 1, 2.5));
  const finSpan = Math.max(L.pedH * 0.52, 0.11 * S);
  for (let fi = 0; fi < 3; fi++) {
    const fin = makeMesh(`beacon_rear_fin_${fi + 1}`, finGeo, matHousing);
    fin.position.set(0, L.plinthH + L.pedH * 0.26 + (fi / 2) * finSpan, -L.pedD * 0.50 - 0.008 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  // Side Conduit Flanges (port_a / port_b)
  const flangeGeo = makeLatheProfile([
    [0, 0], [0.068 * S, 0], [0.068 * S, 0.024 * S],
    [0.046 * S, 0.024 * S], [0.046 * S, 0.095 * S], [0.054 * S, 0.095 * S],
    [0.054 * S, 0.112 * S], [0, 0.112 * S]
  ], 12);
  for (const sgn of [-1, 1]) {
    const flange = markNamedPart(makeMesh(`beacon_conduit_flange_${sgn > 0 ? 'l' : 'r'}`, flangeGeo, matSteel));
    flange.rotation.z = -sgn * Math.PI * 0.5;
    flange.position.set(sgn * (L.pedW * 0.475), L.portY, 0);
    animGroup.add(flange);
  }
  flangeGeo.dispose();

  // 3. Decals: Front Hazard Stripe Stencil & Rear Spec Nameplate
  const matHazardDecal = makeCanvasDecal('mat_wl_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1A1E24';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E5A924';
    for (let x = -h; x < w + h; x += 40) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 20, 0);
      ctx2d.lineTo(x - 16, h);
      ctx2d.lineTo(x - 36, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1A1E24';
    ctx2d.fillRect(w * 0.18, h * 0.22, w * 0.64, h * 0.56);
    ctx2d.strokeStyle = '#E5A924';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(w * 0.18, h * 0.22, w * 0.64, h * 0.56);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAUTION', w * 0.5, h * 0.52, w * 0.56);
  }, { width: 256, height: 96, roughness: 0.52, metalness: 0.10 });
  mountSurfaceDecal('beacon_hazard_decal', pedMesh, matHazardDecal, [L.pedW * 0.72, Math.min(L.pedH * 0.28, 0.088 * S)], {
    face: '+z',
    offsetUV: [0, -L.pedH * 0.26],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const matRearPlate = makeCanvasDecal('mat_wl_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#222730';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#DCE6F0';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OP3D-WL10', w * 0.5, h * 0.36, w - 32);
    ctx2d.font = '18px monospace';
    ctx2d.fillText('240V AC 60HZ', w * 0.5, h * 0.68, w - 32);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.35 });
  mountSurfaceDecal('beacon_rear_plate', pedMesh, matRearPlate, [L.pedW * 0.56, Math.min(L.pedH * 0.24, 0.075 * S)], {
    face: '-z',
    offsetUV: [0, L.pedH * 0.30],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 4. Rubber Gasket & Stepped Beacon Collar
  const gasketGeo = makeLatheProfile([
    [0, 0], [L.rCollar * 0.96, 0], [L.rCollar * 0.96, 0.022 * S], [0, 0.022 * S]
  ], 18);
  const gasketMesh = makeMesh('beacon_gasket_ring', gasketGeo, matRubber);
  gasketMesh.position.set(0, L.collarY - 0.006 * S, 0);
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rCollar, 0], [L.rCollar, 0.036 * S],
    [L.rCollar * 0.92, 0.048 * S], [L.rCollar * 0.92, 0.088 * S],
    [L.rDome + 0.018 * S, 0.098 * S], [L.rDome + 0.018 * S, L.collarH + 0.010 * S],
    [0, L.collarH + 0.010 * S]
  ], 20));
  const collarMesh = markNamedPart(makeMesh('beacon_mount_collar', collarGeo, matTrim));
  collarMesh.position.set(0, L.collarY + 0.008 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.056 * S, 0.042 * S, 0.008 * S, 1, 2.5));
  for (let ci = 0; ci < 4; ci++) {
    const ang = (ci * Math.PI) * 0.5 + Math.PI * 0.25;
    const clampLug = makeMesh(`beacon_collar_clamp_${ci + 1}`, clampGeo, matSteel);
    clampLug.position.set(Math.cos(ang) * (L.rCollar * 0.96), L.collarY + L.collarH * 0.54, Math.sin(ang) * (L.rCollar * 0.96));
    clampLug.rotation.y = -ang;
    animGroup.add(clampLug);
  }
  clampGeo.dispose();

  // 5. Rotating Parabolic Reflector & Energy Core (rotary_mechanism)
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorY, 0], {
    role: 'beacon_rotor',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 45, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const rotorBaseGeo = makeLatheProfile([
    [0, 0], [L.rDome * 0.68, 0], [L.rDome * 0.68, 0.028 * S],
    [L.rDome * 0.52, 0.042 * S], [0, 0.042 * S]
  ], 16);
  rotorPivot.add(markNamedPart(makeMesh('beacon_rotor_base', rotorBaseGeo, matReflector)));
  rotorBaseGeo.dispose();

  const reflectorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rDome * 0.84, L.domeH * 0.46, 0.034 * S, 0.012 * S, 2, 2.4));
  const reflectorHood = markNamedPart(makeMesh('beacon_reflector_hood', reflectorGeo, matReflector));
  reflectorHood.position.set(0, L.domeH * 0.34, -L.rDome * 0.28);
  reflectorHood.rotation.x = 0.16;
  rotorPivot.add(reflectorHood);
  reflectorGeo.dispose();

  const counterGeo = makeRoundedBox(L.rDome * 0.46, 0.045 * S, 0.036 * S, 0.008 * S, 1, 2.5);
  const counterweight = makeMesh('beacon_counterweight', counterGeo, matReflector);
  counterweight.position.set(0, 0.052 * S, L.rDome * 0.32);
  rotorPivot.add(counterweight);
  counterGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', rotorPivot, [0, L.domeH * 0.30, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));
  const bulbGeo = makeLatheProfile([
    [0, -0.052 * S], [L.rBulb * 0.68, -0.052 * S], [L.rBulb * 0.68, -0.022 * S],
    [L.rBulb, 0.008 * S], [L.rBulb * 0.96, 0.048 * S],
    [L.rBulb * 0.56, 0.076 * S], [0, 0.084 * S]
  ], 14);
  corePivot.add(markNamedPart(makeMesh('beacon_halogen_bulb', bulbGeo, matCore, false)));
  bulbGeo.dispose();

  // 6. Translucent Ribbed Fresnel Glass Dome & Top Cap
  const domePts = [
    [0, -0.008 * S],
    [L.rDome, -0.008 * S],
    [L.rDome, L.domeH * 0.18],
    [L.rDome * 1.025, L.domeH * 0.24],
    [L.rDome * 0.995, L.domeH * 0.32],
    [L.rDome * 1.022, L.domeH * 0.40],
    [L.rDome * 0.985, L.domeH * 0.50],
    [L.rDome * 0.998, L.domeH * 0.58],
    [L.rDome * 0.91, L.domeH * 0.72],
    [L.rDome * 0.74, L.domeH * 0.86],
    [L.rDome * 0.44, L.domeH * 0.96],
    [0, L.domeH]
  ];
  const domeGeo = makeLatheProfile(domePts, 24);
  const domeMesh = markNamedPart(makeMesh('beacon_fresnel_dome', domeGeo, matGlass, false));
  domeMesh.position.set(0, L.domeBaseY, 0);
  animGroup.add(domeMesh);
  domeGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rDome * 0.34, 0], [L.rDome * 0.34, 0.018 * S],
    [L.rDome * 0.22, 0.032 * S], [0, 0.036 * S]
  ], 14));
  const capMesh = makeMesh('beacon_dome_cap', capGeo, matSteel);
  capMesh.position.set(0, L.domeBaseY + L.domeH - 0.010 * S, 0);
  animGroup.add(capMesh);
  capGeo.dispose();

  // 7. Structure Knob A: Protective Steel Wire-Guard Cage (0, 4, or 6 ribs)
  if (L.cageRibCount > 0) {
    const ringBotGeo = new THREE.TorusGeometry(L.rCage, 0.010 * S, 8, 24);
    ringBotGeo.rotateX(Math.PI * 0.5);
    const ringBot = makeMesh('beacon_cage_ring_bot', ringBotGeo, matSteel);
    ringBot.position.set(0, L.domeBaseY + L.domeH * 0.24, 0);
    animGroup.add(ringBot);
    ringBotGeo.dispose();

    const ringMidGeo = new THREE.TorusGeometry(L.rCage * 0.98, 0.010 * S, 8, 24);
    ringMidGeo.rotateX(Math.PI * 0.5);
    const ringMid = makeMesh('beacon_cage_ring_mid', ringMidGeo, matSteel);
    ringMid.position.set(0, L.domeBaseY + L.domeH * 0.58, 0);
    animGroup.add(ringMid);
    ringMidGeo.dispose();

    const ringTopGeo = new THREE.TorusGeometry(L.rDome * 0.42, 0.011 * S, 8, 18);
    ringTopGeo.rotateX(Math.PI * 0.5);
    const ringTop = makeMesh('beacon_cage_ring_top', ringTopGeo, matSteel);
    ringTop.position.set(0, L.domeBaseY + L.domeH + 0.022 * S, 0);
    animGroup.add(ringTop);
    ringTopGeo.dispose();

    for (let ri = 0; ri < L.cageRibCount; ri++) {
      const ang = (ri / L.cageRibCount) * Math.PI * 2;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const ribPts = [
        [ca * (L.rCollar * 0.88), L.collarY + L.collarH * 0.65, sa * (L.rCollar * 0.88)],
        [ca * L.rCage, L.domeBaseY + L.domeH * 0.14, sa * L.rCage],
        [ca * L.rCage, L.domeBaseY + L.domeH * 0.56, sa * L.rCage],
        [ca * (L.rCage * 0.78), L.domeBaseY + L.domeH * 0.88, sa * (L.rCage * 0.78)],
        [ca * (L.rDome * 0.40), L.domeBaseY + L.domeH + 0.022 * S, sa * (L.rDome * 0.40)]
      ];
      const ribGeo = makeTaperedTube(ribPts, 0.0105 * S, 12, 8);
      const ribMesh = makeMesh(`beacon_cage_rib_${ri + 1}`, ribGeo, matSteel);
      animGroup.add(ribMesh);
      ribGeo.dispose();
    }
  }

  // 8. Structure Knob B: Asymmetric Side Acoustic Klaxon Siren & Pressure/Volt Dial
  if (L.hasSideSiren) {
    const sirenY = L.plinthH + L.pedH * 0.78;
    const sirenX = L.pedW * 0.5 + 0.105 * S;
    makeStrutBetween(
      'beacon_siren_bracket',
      [L.pedW * 0.46, sirenY - 0.015 * S, 0],
      [sirenX, sirenY, 0],
      0.024 * S,
      matSteel,
      { embed: 0.018 * S, parent: animGroup }
    );

    const driverGeo = makeLatheProfile([
      [0, -0.055 * S], [0.056 * S, -0.055 * S], [0.062 * S, -0.035 * S],
      [0.062 * S, 0.025 * S], [0.044 * S, 0.048 * S], [0, 0.048 * S]
    ], 14);
    driverGeo.rotateX(Math.PI * 0.5);
    const driverMesh = markNamedPart(makeMesh('beacon_siren_driver', driverGeo, matHousing));
    driverMesh.position.set(sirenX, sirenY, -0.015 * S);
    animGroup.add(driverMesh);
    driverGeo.dispose();

    const hornGeo = makeLatheProfile([
      [0, 0], [0.032 * S, 0], [0.042 * S, 0.055 * S],
      [0.078 * S, 0.115 * S], [0.088 * S, 0.128 * S],
      [0.074 * S, 0.128 * S], [0.036 * S, 0.058 * S], [0, 0.030 * S]
    ], 16);
    hornGeo.rotateX(Math.PI * 0.5);
    const hornMesh = markNamedPart(makeMesh('beacon_siren_horn', hornGeo, matTrim));
    hornMesh.position.set(sirenX, sirenY, 0.022 * S);
    animGroup.add(hornMesh);
    hornGeo.dispose();

    const gaugeX = -L.pedW * 0.5 - 0.042 * S;
    const gaugeY = L.plinthH + L.pedH * 0.78;
    const gaugeBodyGeo = makeLatheProfile([
      [0, -0.032 * S], [L.rGauge * 0.52, -0.032 * S], [L.rGauge * 0.52, -0.010 * S],
      [L.rGauge, -0.010 * S], [L.rGauge, 0.024 * S], [0, 0.024 * S]
    ], 16);
    gaugeBodyGeo.rotateZ(Math.PI * 0.5);
    const gaugeMesh = markNamedPart(makeMesh('beacon_gauge_housing', gaugeBodyGeo, matSteel));
    gaugeMesh.position.set(gaugeX, gaugeY, 0);
    animGroup.add(gaugeMesh);
    gaugeBodyGeo.dispose();

    const matVoltGauge = makeCanvasDecal('mat_wl_volt_gauge', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F5F2E8';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#1C2026';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.lineWidth = 14;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -Math.PI * 0.25, Math.PI * 0.25);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#1C2026';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * 0.5);
      ctx2d.lineTo(w * 0.76, h * 0.32);
      ctx2d.stroke();
      ctx2d.fillStyle = '#1C2026';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('VOLT', w * 0.5, h * 0.74, w * 0.55);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.08 });
    mountSurfaceDecal('beacon_volt_gauge', gaugeMesh, matVoltGauge, [L.rGauge * 1.72, L.rGauge * 1.72], {
      face: '-x',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 9. Sockets & Analytical Physics Collider
  addSocket('port_a', animGroup, [-L.pedW * 0.475 - 0.112 * S, L.portY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [L.pedW * 0.475 + 0.112 * S, L.portY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('vfx_origin', corePivot, [0, 0.02 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_muzzle']
  });

  addAutoCollider(animGroup, {
    name: 'col_warning_light_main',
    type: 'box',
    parentNode: animGroup,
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