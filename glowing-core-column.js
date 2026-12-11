// Asset: glowing_core_column | Pack: space_pack | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 16C_precision_machinery | Rig: rotary_mechanism + core_pivot
// Sci-fi plasma reactor column with counter-rotating containment rings and telemetry console

export const meta = {
  id: 'glowing_core_column',
  name: 'Glowing Core Column',
  pack: 'space_pack',
  archetype: 'hero_vehicle_mech',
  subArchetype: '16C_precision_machinery',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['rotary_machinery', 'energy_core', 'pipe_ports', 'customizable_colorway'],
  sceneTags: ['scifi', 'reactor', 'core', 'column', 'plasma', 'energy', 'space', 'machinery'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    port_a: 'Left lower manifold intake port for modular coolant or energy pipes',
    port_b: 'Right lower manifold output port for modular coolant or energy pipes',
    top_stack: 'Top crown emitter pad for status beacons or conduit extensions'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'plasma_cyan',
      options: ['plasma_cyan', 'solar_amber', 'void_magenta']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    columnHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.8,
      min: 2.2,
      max: 3.6,
      step: 0.2
    },
    ringCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasExternalConduits: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Plasma Cyan Core',
      values: {
        colorway: 'plasma_cyan',
        accentColor: '',
        columnHeight: 2.8,
        ringCount: 3,
        hasExternalConduits: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Auxiliary Cell',
      values: {
        colorway: 'solar_amber',
        accentColor: '',
        columnHeight: 2.2,
        ringCount: 2,
        hasExternalConduits: false,
        nightMode: false,
        scale: 0.85
      }
    },
    grand_max: {
      label: 'Heavy 4-Ring Reactor',
      values: {
        colorway: 'void_magenta',
        accentColor: '',
        columnHeight: 3.6,
        ringCount: 4,
        hasExternalConduits: true,
        nightMode: false,
        scale: 1.2
      }
    },
    night_or_state: {
      label: 'Night Overdrive Core',
      values: {
        colorway: 'plasma_cyan',
        accentColor: '#00E5FF',
        columnHeight: 3.0,
        ringCount: 3,
        hasExternalConduits: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Clean 4-Ring Spire',
      values: {
        colorway: 'solar_amber',
        accentColor: '#FF9E2C',
        columnHeight: 2.6,
        ringCount: 4,
        hasExternalConduits: false,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'orbital_coolant_pipe',
    'reactor_control_terminal',
    'plasma_power_cell',
    'bulkhead_airlock_door'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferHeroMechVehicleRoleProfile,
    mountPivotAtLocal, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeCogPoints, makeFaceted, bakeConvexEdgeHighlight,
    wrapRibbonOnSurface, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['plasma_cyan', 'solar_amber', 'void_magenta'], 'plasma_cyan');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const columnHeight = clamp(options.columnHeight, 2.2, 3.6, 2.8);
  const ringCount = clampInt(options.ringCount, 2, 4, 3);
  const hasExternalConduits = options.hasExternalConduits !== undefined ? Boolean(options.hasExternalConduits) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, columnHeight, ringCount, hasExternalConduits, nightMode, scale: S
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
    plasma_cyan:  { armor: '#B8C4D0', frame: '#363E4A', plinth: '#262B33', ring: '#DCE4EC', brass: '#D4A24C', glass: '#8FD3F4', glow: '#00E5FF' },
    solar_amber:  { armor: '#C8BFA8', frame: '#3C3A36', plinth: '#2A2724', ring: '#D8C9A8', brass: '#E0A842', glass: '#FFE0A3', glow: '#FF9E2C' },
    void_magenta: { armor: '#5A6072', frame: '#292D3B', plinth: '#1E212B', ring: '#B0BCD0', brass: '#C99752', glass: '#D2A6FF', glow: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.plasma_cyan;
  const glowHex = resolveHex(accentColor, pal.glow);

  const totalH = columnHeight * S;
  const plinthH = 0.24 * S;
  const baseCollarH = 0.24 * S;
  const crownH = 0.34 * S;
  const chamberBotY = plinthH + baseCollarH;
  const chamberTopY = totalH - crownH;
  const chamberH = chamberTopY - chamberBotY;
  const chamberMidY = (chamberBotY + chamberTopY) * 0.5;
  const rBase = 0.64 * S;
  const rCollar = 0.48 * S;
  const rCrown = 0.56 * S;
  const rGlass = 0.285 * S;
  const rCore = 0.135 * S;
  const rInnerRing = 0.225 * S;
  const rOuterRing = 0.355 * S;
  const rStrut = 0.465 * S;
  const rDial = 0.088 * S;

  const L = strictLayout({
    S, totalH, plinthH, baseCollarH, crownH,
    chamberBotY, chamberTopY, chamberH, chamberMidY,
    rBase, rCollar, rCrown, rGlass, rCore, rInnerRing, rOuterRing, rStrut, rDial,
    ringCount, hasExternalConduits: hasExternalConduits ? 1 : 0
  });

  const matPlinth = makeMat('mat_col_plinth', 'stone_mineral', {
    color: pal.plinth, roughness: 0.88, metalness: 0.04, weathering: roleProfile.weatheringPreset
  });
  const matArmor = makeMat('mat_col_armor', 'primary_surface', {
    color: pal.armor, roughness: 0.42, metalness: 0.44, hdrMetalness: 0.78, microKind: 'panel_lines'
  });
  const matFrame = makeMat('mat_col_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.50, metalness: 0.46, hdrMetalness: 0.82, microKind: 'rubber'
  });
  const matRing = makeMat('mat_col_ring', 'metal_hardware', {
    color: pal.ring, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, aoAxis: 'radial_y'
  });
  const matBrass = makeMat('mat_col_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_col_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.26, depthWrite: false,
    side: THREE.FrontSide, transparentLayer: 'outer', renderOrder: 6
  });
  const matCore = makeMat('mat_col_core', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08, aoAxis: 'radial_y',
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.48,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.48,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matStatus = makeMat('mat_col_status', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerMaterialEffect(matCore, { pulseHz: 0.85, pulseAmpRange: [0.85, 1.25] });

  const makeOctagonPts = (radius) => {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
    }
    return pts;
  };

  const makeCirclePts = (radius, count, ccw = false) => {
    const pts = [];
    for (let i = 0; i < count; i++) {
      const a = (ccw ? 1 : -1) * (i / count) * Math.PI * 2;
      pts.push([Math.cos(a) * radius, Math.sin(a) * radius]);
    }
    return pts;
  };

  // --- Base Pedestal & Stepped Collar ---
  const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctagonPts(L.rBase), L.plinthH, 0.022 * S,
    { axis: 'y', cornerRadius: 0.03 * S, bevelSegments: 2 }
  ));
  const plinthMesh = markNamedPart(makeMesh('col_base_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0],
    [L.rCollar + 0.07 * S, 0],
    [L.rCollar + 0.05 * S, L.baseCollarH * 0.42],
    [L.rCollar, L.baseCollarH * 0.60],
    [L.rCollar, L.baseCollarH * 0.88],
    [L.rGlass + 0.045 * S, L.baseCollarH],
    [0, L.baseCollarH]
  ], lodSeg(20, 12));
  const collarMesh = markNamedPart(makeMesh('col_base_collar', collarGeo, matArmor));
  collarMesh.position.set(0, L.plinthH - 0.01 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const emitterWellGeo = makeLatheProfile([
    [0, 0],
    [L.rGlass + 0.025 * S, 0],
    [L.rGlass + 0.025 * S, 0.055 * S],
    [L.rGlass - 0.015 * S, 0.07 * S],
    [0, 0.07 * S]
  ], lodSeg(18, 12));
  const emitterWell = makeMesh('col_lower_emitter_seat', emitterWellGeo, matFrame);
  emitterWell.position.set(0, L.chamberBotY - 0.035 * S, 0);
  animGroup.add(emitterWell);
  emitterWellGeo.dispose();

  // 4 Diagonal Buttress Feet + 8 Rim Bolts
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.22 * S, 0.24 * S, 0.02 * S, 2, 2.4, 0.72));
  const boltGeo = makeLatheProfile([[0, 0], [0.024 * S, 0], [0.024 * S, 0.024 * S], [0.018 * S, 0.032 * S], [0, 0.032 * S]], 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const fx = Math.cos(ang) * (L.rBase - 0.05 * S);
    const fz = Math.sin(ang) * (L.rBase - 0.05 * S);
    const foot = makeMesh(`col_buttress_foot_${i + 1}`, footGeo, matFrame);
    foot.position.set(fx, 0.11 * S, fz);
    foot.rotation.y = -ang + Math.PI / 2;
    animGroup.add(foot);
  }
  for (let b = 0; b < 8; b++) {
    const ang = (b / 8) * Math.PI * 2;
    const bolt = makeMesh(`col_plinth_bolt_${b + 1}`, boltGeo, matBrass);
    bolt.position.set(Math.cos(ang) * (L.rBase - 0.075 * S), L.plinthH - 0.004 * S, Math.sin(ang) * (L.rBase - 0.075 * S));
    animGroup.add(bolt);
  }
  footGeo.dispose();
  boltGeo.dispose();

  // --- Front Flux Dial Gauge (Circular Decal + Lathe Bezel) ---
  const dialHousingGeo = makeLatheProfile([
    [0, 0], [L.rDial + 0.018 * S, 0], [L.rDial + 0.018 * S, 0.032 * S],
    [L.rDial, 0.045 * S], [0, 0.045 * S]
  ], 16);
  dialHousingGeo.rotateX(Math.PI * 0.5);
  const dialHousing = markNamedPart(makeMesh('col_front_flux_gauge', dialHousingGeo, matFrame));
  dialHousing.position.set(0, L.plinthH + L.baseCollarH * 0.44, L.rCollar + 0.035 * S);
  animGroup.add(dialHousing);
  dialHousingGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_col_flux_dial', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141922';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#DCE4EC';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let t = 0; t < 9; t++) {
      const a = Math.PI * 0.78 + (t / 8) * Math.PI * 1.44;
      ctx2d.strokeStyle = t >= 6 ? '#FF3B6B' : '#9EB0C4';
      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.30, h * 0.5 + Math.sin(a) * h * 0.30);
      ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.38, h * 0.5 + Math.sin(a) * h * 0.38);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.5);
    ctx2d.lineTo(w * 0.72, h * 0.28);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 14, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('FLUX', w * 0.5, h * 0.78, w * 0.5);
  }, {
    width: 256, height: 256, clipCircle: true,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
  });
  mountSurfaceDecal('col_flux_dial_face', dialHousing, matDialDecal, [L.rDial * 1.72, L.rDial * 1.72], {
    face: '+z', shape: 'circle', surfaceOffset: 0.004 * S, parent: animGroup
  });

  // --- Rear Junction Box & Serial Plate (Back-3/4 Polish) ---
  const rearBoxGeo = makeRecessedPanel(0.32 * S, 0.22 * S, 0.11 * S, 0.032 * S, 0.036 * S, 0.012 * S, { upAxis: '-z' });
  const rearBox = markNamedPart(makeMesh('col_rear_junction_box', rearBoxGeo, matFrame));
  rearBox.position.set(0, L.plinthH + L.baseCollarH * 0.42, -(L.rCollar + 0.03 * S));
  animGroup.add(rearBox);
  rearBoxGeo.dispose();

  const matRearPlate = makeCanvasDecal('mat_col_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CORE-09 HV', w * 0.5, h * 0.46, w - 36);
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('CONTAINMENT', w * 0.5, h * 0.76, w - 36);
  }, { width: 256, height: 128, transparent: false, roughness: 0.34, metalness: 0.28 });
  mountSurfaceDecal('col_rear_nameplate', rearBox, matRearPlate, [0.22 * S, 0.11 * S], {
    face: '-z', insideRecess: true, recessDepth: 0.032 * S, surfaceOffset: 0.004 * S, parent: animGroup
  });

  // --- Central Glowing Core Pivot (`core_pivot`, role: 'energy_core') ---
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.chamberMidY, 0], {
    role: 'energy_core',
    kind: 'prismatic_slide',
    order: 'XYZ',
    axes: ['y'],
    limitsMeters: { y: [-0.05 * S, 0.05 * S] },
    idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0.03 * S, bobHz: 0.65 }
  }));

  const coreHalfH = L.chamberH * 0.48;
  const coreProfile = [
    [0, -coreHalfH],
    [L.rCore * 0.78, -coreHalfH],
    [L.rCore * 1.12, -coreHalfH * 0.72],
    [L.rCore * 0.88, -coreHalfH * 0.38],
    [L.rCore * 1.18, 0],
    [L.rCore * 0.88, coreHalfH * 0.38],
    [L.rCore * 1.12, coreHalfH * 0.72],
    [L.rCore * 0.78, coreHalfH],
    [0, coreHalfH]
  ];
  const coreRodGeo = makeLatheProfile(coreProfile, lodSeg(18, 10));
  corePivot.add(markNamedPart(makeMesh('col_plasma_core_rod', coreRodGeo, matCore, false)));
  coreRodGeo.dispose();

  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rCore * 1.24, 0)));
  for (const [idx, frac] of [[1, -0.52], [2, 0], [3, 0.52]]) {
    const crys = makeMesh(`col_core_crystal_${idx}`, crystalGeo, matCore, false);
    crys.position.set(0, coreHalfH * frac, 0);
    crys.scale.set(1.0, 1.35, 1.0);
    crys.rotation.y = idx * 0.65;
    corePivot.add(crys);
  }
  crystalGeo.dispose();

  for (const [hIdx, startDeg] of [[1, 0], [2, 180]]) {
    const helixGeo = wrapRibbonOnSurface(
      () => L.rCore * 1.28, -coreHalfH * 0.82, coreHalfH * 0.82,
      { turns: 1.5, samples: 28, thickness: 0.014 * S, width: 0.028 * S, startDeg, profile: 'ribbon' }
    );
    corePivot.add(makeMesh(`col_plasma_helix_${hIdx}`, helixGeo, matCore, false));
    helixGeo.dispose();
  }

  // --- Inner Counter-Rotating Gyro Assembly (`ring_inner_pivot`) ---
  const innerPivot = markNamedPart(mountPivotAtLocal('ring_inner_pivot', animGroup, [0, L.chamberMidY, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: -22, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const innerRingPts = makeCirclePts(L.rInnerRing + 0.018 * S, 18, true);
  const innerHolePts = makeCirclePts(L.rInnerRing - 0.016 * S, 18, false);
  const innerBandGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    innerRingPts, 0.042 * S, 0.008 * S, { axis: 'y', bevelSegments: 1, holes: [innerHolePts] }
  ));
  for (const [idx, sy] of [[1, -1], [2, 1]]) {
    const band = makeMesh(`col_inner_gyro_band_${idx}`, innerBandGeo, matRing);
    band.position.set(0, sy * L.chamberH * 0.36, 0);
    innerPivot.add(band);
  }
  innerBandGeo.dispose();

  const innerVaneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.chamberH * 0.72, 0.036 * S, 0.006 * S, 1, 2.6));
  for (let v = 0; v < 3; v++) {
    const a = (v / 3) * Math.PI * 2;
    const vane = makeMesh(`col_inner_flux_vane_${v + 1}`, innerVaneGeo, matBrass);
    vane.position.set(Math.cos(a) * L.rInnerRing, 0, Math.sin(a) * L.rInnerRing);
    vane.rotation.y = -a;
    innerPivot.add(vane);
  }
  innerVaneGeo.dispose();

  // --- Containment Glass Cylinder ---
  const glassGeo = makeLatheProfile([
    [L.rGlass, -0.02 * S],
    [L.rGlass, L.chamberH + 0.02 * S]
  ], lodSeg(24, 14));
  const glassMesh = markNamedPart(makeMesh('col_containment_glass', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.chamberBotY, 0);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // --- Outer Rotating Containment Rings (`ring_outer_pivot`, 2..4 rings) ---
  const outerPivot = markNamedPart(mountPivotAtLocal('ring_outer_pivot', animGroup, [0, L.chamberMidY, 0], {
    role: 'vfx_spinner',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const outerCogPts = makeCogPoints(12, L.rOuterRing + 0.026 * S, L.rOuterRing - 0.004 * S, 0.40);
  const outerHolePts = makeCirclePts(L.rOuterRing - 0.046 * S, 20, false);
  const outerRingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    outerCogPts, 0.068 * S, 0.012 * S, { axis: 'y', bevelSegments: 1, holes: [outerHolePts] }
  ));
  const lugPinGeo = makeRoundedBox(0.034 * S, 0.032 * S, 0.034 * S, 0.008 * S, 1, 2.5);
  for (let r = 0; r < ringCount; r++) {
    const t = ringCount === 1 ? 0 : (r / (ringCount - 1)) * 2 - 1;
    const ry = t * L.chamberH * 0.32;
    const ringMesh = markNamedPart(makeMesh(`col_containment_ring_${r + 1}`, outerRingGeo, matRing));
    ringMesh.position.set(0, ry, 0);
    ringMesh.rotation.y = r * (Math.PI / 12);
    outerPivot.add(ringMesh);

    for (let k = 0; k < 4; k++) {
      const ka = (k * Math.PI) / 2 + r * (Math.PI / 4);
      const lug = makeMesh(`col_ring_${r + 1}_pin_${k + 1}`, lugPinGeo, matBrass);
      lug.position.set(Math.cos(ka) * (L.rOuterRing + 0.01 * S), ry, Math.sin(ka) * (L.rOuterRing + 0.01 * S));
      lug.rotation.y = -ka;
      outerPivot.add(lug);
    }
  }
  outerRingGeo.dispose();
  lugPinGeo.dispose();

  // --- 4-Pillar Static Structural Cage (Clear of Outer Ring 360° Sweep) ---
  const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.14 * S, 0.11 * S, 0.014 * S, 1, 2.5));
  for (let p = 0; p < 4; p++) {
    const ang = (p * Math.PI) / 2 + Math.PI / 4;
    const cx = Math.cos(ang) * L.rStrut;
    const cz = Math.sin(ang) * L.rStrut;
    makeStrutBetween(
      `col_cage_strut_${p + 1}`,
      [cx, L.plinthH + 0.04 * S, cz],
      [cx, L.chamberTopY + 0.08 * S, cz],
      [0.034 * S, 0.030 * S],
      matFrame,
      { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
    );
    const botG = makeMesh(`col_strut_gusset_bot_${p + 1}`, gussetGeo, matArmor);
    botG.position.set(Math.cos(ang) * (L.rStrut - 0.02 * S), L.chamberBotY + 0.02 * S, Math.sin(ang) * (L.rStrut - 0.02 * S));
    botG.rotation.y = -ang + Math.PI / 2;
    const topG = makeMesh(`col_strut_gusset_top_${p + 1}`, gussetGeo, matArmor);
    topG.position.set(Math.cos(ang) * (L.rStrut - 0.02 * S), L.chamberTopY - 0.02 * S, Math.sin(ang) * (L.rStrut - 0.02 * S));
    topG.rotation.y = -ang + Math.PI / 2;
    animGroup.add(botG, topG);
  }
  gussetGeo.dispose();

  // --- Crown Cap, Heat-Sink Louvers & Status Beacons (Top-Down Polish) ---
  const crownBaseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    makeOctagonPts(L.rCrown), L.crownH * 0.56, 0.02 * S,
    { axis: 'y', cornerRadius: 0.025 * S, bevelSegments: 2 }
  ));
  const crownBase = markNamedPart(makeMesh('col_crown_housing', crownBaseGeo, matArmor));
  crownBase.position.set(0, L.chamberTopY + L.crownH * 0.28, 0);
  animGroup.add(crownBase);
  crownBaseGeo.dispose();

  const crownCapGeo = makeLatheProfile([
    [0, 0],
    [L.rCrown * 0.80, 0],
    [L.rCrown * 0.72, L.crownH * 0.28],
    [L.rCrown * 0.42, L.crownH * 0.42],
    [0, L.crownH * 0.44]
  ], lodSeg(18, 12));
  const crownCap = markNamedPart(makeMesh('col_crown_cap', crownCapGeo, matFrame));
  crownCap.position.set(0, L.chamberTopY + L.crownH * 0.54, 0);
  animGroup.add(crownCap);
  crownCapGeo.dispose();

  const topEmitterGeo = makeLatheProfile([[0, 0], [0.14 * S, 0], [0.12 * S, 0.04 * S], [0, 0.04 * S]], 14);
  const topEmitter = makeMesh('col_crown_emitter_cap', topEmitterGeo, matBrass);
  topEmitter.position.set(0, L.totalH - 0.035 * S, 0);
  animGroup.add(topEmitter);
  topEmitterGeo.dispose();

  const topLens = makeMesh('col_crown_emitter_lens', new THREE.SphereGeometry(0.082 * S, 12, 8), matStatus, false);
  topLens.scale.set(1, 0.45, 1);
  topLens.position.set(0, L.totalH - 0.005 * S, 0);
  animGroup.add(topLens);

  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.036 * S, 0.068 * S, 0.008 * S, 1, 2.6));
  const beaconGeo = new THREE.SphereGeometry(0.028 * S, 8, 6);
  for (let c = 0; c < 4; c++) {
    const a = (c * Math.PI) / 2;
    const louver = makeMesh(`col_crown_louver_${c + 1}`, louverGeo, matFrame);
    louver.position.set(Math.cos(a) * (L.rCrown * 0.62), L.chamberTopY + L.crownH * 0.64, Math.sin(a) * (L.rCrown * 0.62));
    louver.rotation.y = -a + Math.PI / 2;
    animGroup.add(louver);

    const ba = a + Math.PI / 4;
    const beacon = makeMesh(`col_crown_beacon_${c + 1}`, beaconGeo, matStatus, false);
    beacon.position.set(Math.cos(ba) * (L.rCrown * 0.82), L.chamberTopY + L.crownH * 0.56, Math.sin(ba) * (L.rCrown * 0.82));
    animGroup.add(beacon);
  }
  louverGeo.dispose();
  beaconGeo.dispose();

  // --- Side Pipe Port Flanges (Always present for port_a / port_b) ---
  const flangeGeo = makeLatheProfile([
    [0, 0], [0.115 * S, 0], [0.115 * S, 0.032 * S],
    [0.088 * S, 0.032 * S], [0.088 * S, 0.11 * S], [0, 0.11 * S]
  ], 14);
  for (const sgn of [-1, 1]) {
    const fl = makeMesh(`col_port_flange_${sgn > 0 ? 'b' : 'a'}`, flangeGeo, matFrame);
    fl.rotation.z = -sgn * Math.PI * 0.5;
    fl.position.set(sgn * (L.rBase - 0.05 * S), L.plinthH * 0.58, 0);
    animGroup.add(fl);
  }
  flangeGeo.dispose();

  // --- Optional External Cooling Conduits & Asymmetric Telemetry Console ---
  if (hasExternalConduits) {
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.068 * S, 0.115 * S, 0.012 * S, 1, 2.5));
    for (const sgn of [-1, 1]) {
      const pipePts = [
        [sgn * (L.rCollar - 0.02 * S), L.plinthH + 0.12 * S, 0],
        [sgn * (L.rStrut + 0.085 * S), L.chamberBotY + 0.06 * S, 0],
        [sgn * (L.rStrut + 0.085 * S), L.chamberMidY, 0],
        [sgn * (L.rStrut + 0.085 * S), L.chamberTopY - 0.06 * S, 0],
        [sgn * (L.rCrown - 0.04 * S), L.chamberTopY + L.crownH * 0.28, 0]
      ];
      const pipeGeo = makeTaperedTube(pipePts, 0.036 * S, 18, 10, { profile: 'round' });
      animGroup.add(markNamedPart(makeMesh(`col_coolant_conduit_${sgn > 0 ? 'l' : 'r'}`, pipeGeo, matArmor)));
      pipeGeo.dispose();

      for (const [ci, cyFrac] of [[1, 0.28], [2, 0.72]]) {
        const cl = makeMesh(`col_conduit_clamp_${sgn > 0 ? 'l' : 'r'}_${ci}`, clampGeo, matBrass);
        cl.position.set(sgn * (L.rStrut + 0.085 * S), L.chamberBotY + L.chamberH * cyFrac, 0);
        animGroup.add(cl);
      }
    }
    clampGeo.dispose();

    // Hero Asymmetric Focal Accent: Front-Right Telemetry Console
    const consoleX = 0.42 * S;
    const consoleY = L.plinthH + 0.64 * S;
    const consoleZ = 0.48 * S;
    makeStrutBetween(
      'col_console_pedestal_post',
      [consoleX * 0.88, L.plinthH - 0.01 * S, consoleZ * 0.88],
      [consoleX, consoleY - 0.06 * S, consoleZ],
      [0.036 * S, 0.028 * S],
      matFrame,
      { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );

    const consoleGeo = makeRecessedPanel(0.30 * S, 0.22 * S, 0.068 * S, 0.026 * S, 0.022 * S, 0.010 * S, { upAxis: '+z' });
    const consoleMesh = markNamedPart(makeMesh('col_telemetry_console', consoleGeo, matArmor));
    consoleMesh.position.set(consoleX, consoleY, consoleZ);
    consoleMesh.rotation.set(-0.38, 0.56, 0);
    animGroup.add(consoleMesh);
    consoleGeo.dispose();

    const matScreen = makeCanvasDecal('mat_col_telemetry_screen', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#0D131D';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = glowHex;
      ctx2d.font = 'bold 26px monospace';
      ctx2d.textAlign = 'left';
      ctx2d.fillText('CORE 98.4%', 22, 48, w - 44);
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 5;
      ctx2d.beginPath();
      for (let x = 22; x <= w - 22; x += 8) {
        const u = (x - 22) / (w - 44);
        const y = h * 0.62 + Math.sin(u * Math.PI * 4) * 26;
        if (x === 22) ctx2d.moveTo(x, y); else ctx2d.lineTo(x, y);
      }
      ctx2d.stroke();
      ctx2d.fillStyle = '#9EB0C4';
      ctx2d.font = 'bold 18px monospace';
      ctx2d.fillText('FLUX NOMINAL', 22, h - 22, w - 44);
    }, {
      width: 256, height: 192, transparent: false,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
      nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('col_telemetry_screen_face', consoleMesh, matScreen, [0.235 * S, 0.155 * S], {
      face: '+z', insideRecess: true, recessDepth: 0.018 * S, surfaceOffset: 0.004 * S, parent: consoleMesh
    });
  }

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.plasma_cyan;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_col_plinth) matByName.mat_col_plinth.color.set(p.plinth);
    if (matByName.mat_col_armor) matByName.mat_col_armor.color.set(p.armor);
    if (matByName.mat_col_frame) matByName.mat_col_frame.color.set(p.frame);
    if (matByName.mat_col_ring) matByName.mat_col_ring.color.set(p.ring);
    if (matByName.mat_col_brass) matByName.mat_col_brass.color.set(p.brass);
    if (matByName.mat_col_glass) matByName.mat_col_glass.color.set(p.glass);
    if (matByName.mat_col_core) {
      matByName.mat_col_core.color.set(g);
      setDayEmissive(matByName.mat_col_core, g, 0.48);
      setNightEmissive(matByName.mat_col_core, g, 1.55);
    }
    if (matByName.mat_col_status) {
      matByName.mat_col_status.color.set(g);
      setDayEmissive(matByName.mat_col_status, g, 0.25);
      setNightEmissive(matByName.mat_col_status, g, 1.45);
    }
    if (matByName.mat_col_flux_dial) {
      setDayEmissive(matByName.mat_col_flux_dial, g, 0.22);
      setNightEmissive(matByName.mat_col_flux_dial, g, 1.15);
    }
    if (matByName.mat_col_telemetry_screen) {
      setDayEmissive(matByName.mat_col_telemetry_screen, g, 0.28);
      setNightEmissive(matByName.mat_col_telemetry_screen, g, 1.25);
    }
  });

  // --- Hardware Sockets & Analytical Collider ---
  addSocket('port_a', animGroup, [-(L.rBase + 0.06 * S), L.plinthH * 0.58, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('port_b', animGroup, [L.rBase + 0.06 * S, L.plinthH * 0.58, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port']
  });
  addSocket('top_stack', animGroup, [0, L.totalH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_glowing_core_column',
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