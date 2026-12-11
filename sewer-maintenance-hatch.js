// Asset: sewer_maintenance_hatch | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'sewer_maintenance_hatch',
  name: 'Sewer Maintenance Hatch',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'openable_container', 'maintenance_access', 'customizable_colorway'],
  sceneTags: ['sewer', 'hatch', 'manhole', 'industrial', 'urban', 'maintenance', 'trigger', 'utility'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed sewer access shaft for collectibles, steam VFX, or maintenance loot',
    top_stack: 'Top center of closed hatch cover for stacking cones, toolboxes, or warning lamps',
    slot_1: 'Front-right curb pad for portable hazard beacons or gas-monitoring sensors'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'municipal_iron',
      options: ['municipal_iron', 'hazard_industrial', 'oxidized_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hatchDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.94,
      min: 0.74,
      max: 1.22,
      step: 0.04
    },
    hasSafetyCage: {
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
      label: 'Municipal Access Hatch',
      values: { colorway: 'municipal_iron', accentColor: '', hatchDiameter: 0.94, hasSafetyCage: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Utility Manhole',
      values: { colorway: 'municipal_iron', accentColor: '', hatchDiameter: 0.74, hasSafetyCage: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Open Industrial Trunk Hatch',
      values: { colorway: 'hazard_industrial', accentColor: '', hatchDiameter: 1.22, hasSafetyCage: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Beacon Maintenance',
      values: { colorway: 'hazard_industrial', accentColor: '#FF9E2C', hatchDiameter: 0.98, hasSafetyCage: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Oxidized Brass Vault Cover',
      values: { colorway: 'oxidized_brass', accentColor: '#00E5FF', hatchDiameter: 1.08, hasSafetyCage: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'street_traffic_cone',
    'industrial_pipe_valve',
    'portable_work_lantern',
    'sewer_drainage_grate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['municipal_iron', 'hazard_industrial', 'oxidized_brass'], 'municipal_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hatchDiameter = clamp(options.hatchDiameter, 0.74, 1.22, 0.94);
  const hasSafetyCage = options.hasSafetyCage !== undefined ? Boolean(options.hasSafetyCage) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, hatchDiameter, hasSafetyCage, openAmount, nightMode, scale: scaleVal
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
    municipal_iron:    { concrete: '#7A828E', iron: '#3E4652', trim: '#D4A24C', steel: '#B4C0CC', water: '#1F3338', glow: '#FF9E2C' },
    hazard_industrial: { concrete: '#6A717B', iron: '#353C45', trim: '#E8A828', steel: '#BCC7D4', water: '#1E2D32', glow: '#FF6B2B' },
    oxidized_brass:    { concrete: '#767D79', iron: '#4B5754', trim: '#B88D48', steel: '#A8B8B0', water: '#1B3A3A', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.municipal_iron;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rHatch = hatchDiameter * 0.5 * S;
  const plinthW = hatchDiameter * 1.32 * S;
  const plinthD = hatchDiameter * 1.32 * S;
  const plinthH = 0.22 * S;
  const recessBorder = plinthW * 0.17;
  const recessDepth = plinthH * 0.78;
  const shaftFloorY = plinthH - recessDepth;
  const rCollarOuter = rHatch * 1.07;
  const rCollarInner = rHatch * 0.84;
  const collarH = 0.056 * S;
  const lidThick = 0.052 * S;
  const lidHingeY = plinthH + collarH;
  const lidHingeZ = -rCollarOuter * 0.95;
  const rWheel = rHatch * 0.31;
  const rBollard = 0.036 * S;
  const beaconH = 0.44 * S;

  const L = strictLayout({
    S, rHatch, plinthW, plinthD, plinthH, recessBorder, recessDepth, shaftFloorY,
    rCollarOuter, rCollarInner, collarH, lidThick, lidHingeY, lidHingeZ,
    rWheel, rBollard, beaconH
  });

  const matConcrete = makeMat('mat_hatch_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_hatch_iron', 'primary_surface', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_hatch_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.44, metalness: 0.18, hdrMetalness: 0.45,
    microTexture: true, microKind: 'panel_lines'
  });
  const matSteel = makeMat('mat_hatch_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWater = makeMat('mat_hatch_sump', 'stone_mineral', {
    color: pal.water, roughness: 0.16, metalness: 0.12
  });
  const matGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: '#D8EEF8', roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.36, depthWrite: false
  });
  const matGlow = makeMat('mat_beacon_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.municipal_iron;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_hatch_concrete) matByName.mat_hatch_concrete.color.set(p.concrete);
    if (matByName.mat_hatch_iron) matByName.mat_hatch_iron.color.set(p.iron);
    if (matByName.mat_hatch_trim) matByName.mat_hatch_trim.color.set(p.trim);
    if (matByName.mat_hatch_steel) matByName.mat_hatch_steel.color.set(p.steel);
    if (matByName.mat_hatch_sump) matByName.mat_hatch_sump.color.set(p.water);
    if (matByName.mat_beacon_glow) {
      matByName.mat_beacon_glow.color.set(gHex);
      setDayEmissive(matByName.mat_beacon_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_beacon_glow, gHex, 1.45);
    }
  });

  const curbGeo = makeRecessedPanel(L.plinthW, L.plinthH, L.plinthD, L.recessBorder, L.recessDepth, 0.018 * S, { upAxis: '+y' });
  const curbMesh = markNamedPart(makeMesh('hatch_curb_base', curbGeo, matConcrete));
  curbMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(curbMesh);
  curbGeo.dispose();

  const innerSpan = L.plinthW - L.recessBorder * 2 - 0.016 * S;
  const sumpGeo = makeRoundedBox(innerSpan, 0.016 * S, innerSpan, 0.004 * S, 1, 2.4);
  const sumpMesh = makeMesh('hatch_shaft_sump', sumpGeo, matWater, false);
  sumpMesh.position.set(0, L.shaftFloorY + 0.008 * S, 0);
  animGroup.add(sumpMesh);
  sumpGeo.dispose();

  const drainBarGeo = makeRoundedBox(innerSpan * 0.72, 0.012 * S, 0.022 * S, 0.004 * S, 1, 2.4);
  for (const [gi, gz] of [[-0.14, -0.14], [0, 0], [0.14, 0.14]].map((v, idx) => [idx, v[0] * S])) {
    const bar = makeMesh(`shaft_drain_bar_${gi}`, drainBarGeo, matIron, false);
    bar.position.set(0, L.shaftFloorY + 0.020 * S, gz);
    animGroup.add(bar);
  }
  drainBarGeo.dispose();

  const cornerPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.plinthH + 0.014 * S, 0.14 * S, 0.014 * S, 2, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pad = makeMesh(`curb_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerPadGeo, matIron);
      pad.position.set(sx * (L.plinthW * 0.5 - 0.062 * S), (L.plinthH + 0.014 * S) * 0.5, sz * (L.plinthD * 0.5 - 0.062 * S));
      animGroup.add(pad);
    }
  }
  cornerPadGeo.dispose();

  const collarProfile = [
    [L.rCollarInner, -0.024 * S],
    [L.rCollarOuter + 0.028 * S, -0.024 * S],
    [L.rCollarOuter + 0.028 * S, 0.016 * S],
    [L.rCollarOuter + 0.008 * S, 0.024 * S],
    [L.rCollarOuter + 0.008 * S, L.collarH],
    [L.rCollarInner + 0.026 * S, L.collarH],
    [L.rCollarInner + 0.020 * S, L.collarH - 0.018 * S],
    [L.rCollarInner, L.collarH - 0.018 * S],
    [L.rCollarInner, -0.024 * S]
  ];
  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile(collarProfile, 28, null, 35));
  const collarMesh = markNamedPart(makeMesh('hatch_collar_ring', collarGeo, matIron));
  collarMesh.position.set(0, L.plinthH, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.016 * S, 0.018 * S, 0.022 * S, 6);
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const rBolt = L.rCollarOuter + 0.016 * S;
    const bolt = makeMesh(`collar_anchor_bolt_${i}`, boltGeo, matSteel);
    bolt.position.set(Math.cos(ang) * rBolt, L.plinthH + 0.020 * S, Math.sin(ang) * rBolt);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.072 * S, 0.088 * S, 0.012 * S, 2, 2.4));
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`rear_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matTrim);
    knuckle.position.set(sx * 0.13 * S, L.lidHingeY - 0.008 * S, L.lidHingeZ);
    animGroup.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const hingePinGeo = makeLatheProfile([
    [0, -0.19 * S], [0.024 * S, -0.19 * S], [0.024 * S, -0.172 * S],
    [0.017 * S, -0.168 * S], [0.017 * S, 0.168 * S],
    [0.024 * S, 0.172 * S], [0.024 * S, 0.19 * S], [0, 0.19 * S]
  ], 12);
  const hingePin = markNamedPart(makeMesh('rear_hinge_pin', hingePinGeo, matSteel));
  hingePin.rotation.z = Math.PI * 0.5;
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  const catchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.076 * S, 0.078 * S, 0.012 * S, 2, 2.5));
  const catchMesh = markNamedPart(makeMesh('front_latch_catch', catchGeo, matTrim));
  catchMesh.position.set(0, L.plinthH + L.collarH * 0.56, L.rCollarOuter + 0.020 * S);
  animGroup.add(catchMesh);
  catchGeo.dispose();

  const ledBezelGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.024 * S, 0.012 * S], [0.018 * S, 0.016 * S], [0, 0.016 * S]
  ], 12);
  const ledBezel = makeMesh('latch_status_bezel', ledBezelGeo, matSteel);
  ledBezel.rotation.x = Math.PI * 0.5;
  ledBezel.position.set(0, L.plinthH + L.collarH * 0.56, L.rCollarOuter + 0.056 * S);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledLensGeo = new THREE.SphereGeometry(0.015 * S, 10, 8);
  const ledLens = markNamedPart(makeMesh('latch_status_led', ledLensGeo, matGlow, false));
  ledLens.position.set(0, L.plinthH + L.collarH * 0.56, L.rCollarOuter + 0.068 * S);
  animGroup.add(ledLens);
  ledLensGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_hatch_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262B32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E8A828';
    for (let x = -h; x < w + h; x += 40) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + 20, h);
      ctx2d.lineTo(x + 20 + h, 0);
      ctx2d.lineTo(x + h, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1D2228';
    ctx2d.fillRect(28, 18, w - 56, h - 36);
    ctx2d.strokeStyle = '#E8A828';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(32, 22, w - 64, h - 44);
    ctx2d.fillStyle = '#F5F0E1';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SEWER ACCESS #04', w * 0.5, h * 0.52, w - 84);
  }, { width: 384, height: 96, roughness: 0.42, metalness: 0.10 });

  mountSurfaceDecal('curb_front_hazard_decal', curbMesh, matHazardDecal, [L.plinthW * 0.54, L.plinthH * 0.56], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });
  mountSurfaceDecal('curb_back_hazard_decal', curbMesh, matHazardDecal, [L.plinthW * 0.54, L.plinthH * 0.56], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  if (hasSafetyCage) {
    const ladderZ = L.plinthD * 0.5 - L.recessBorder - 0.032 * S;
    for (const sx of [-1, 1]) {
      const rail = makeStrutBetween(
        `shaft_ladder_rail_${sx > 0 ? 'l' : 'r'}`,
        [sx * 0.14 * S, L.shaftFloorY + 0.006 * S, ladderZ],
        [sx * 0.14 * S, L.plinthH - 0.012 * S, ladderZ],
        0.013 * S, matSteel, { embed: 0.006 * S, parent: animGroup }
      );
      rail.userData.aoOccluder = false;
    }
    for (const [ri, ry] of [[1, L.shaftFloorY + 0.055 * S], [2, L.shaftFloorY + 0.125 * S]]) {
      const rung = makeStrutBetween(
        `shaft_ladder_rung_${ri}`,
        [-0.14 * S, ry, ladderZ],
        [0.14 * S, ry, ladderZ],
        0.011 * S, matTrim, { embed: 0.008 * S, parent: animGroup }
      );
      rung.userData.aoOccluder = false;
    }

    const ventPts = [
      [-L.plinthW * 0.46, L.plinthH * 0.46, -0.10 * S],
      [-L.plinthW * 0.54, L.plinthH * 0.50, -0.10 * S],
      [-L.plinthW * 0.57, L.plinthH + 0.06 * S, -0.10 * S],
      [-L.plinthW * 0.55, L.plinthH + 0.16 * S, -0.10 * S],
      [-L.plinthW * 0.48, L.plinthH + 0.17 * S, -0.10 * S]
    ];
    const ventGeo = makeTaperedTube(ventPts, 0.034 * S, 16, 10, { capEnds: true });
    const ventPipe = markNamedPart(makeMesh('side_vent_pipe', ventGeo, matIron));
    animGroup.add(ventPipe);
    ventGeo.dispose();

    const ventFlangeGeo = makeLatheProfile([
      [0, 0], [0.052 * S, 0], [0.052 * S, 0.018 * S], [0.036 * S, 0.022 * S], [0, 0.022 * S]
    ], 14);
    const ventFlange = makeMesh('side_vent_flange', ventFlangeGeo, matSteel);
    ventFlange.rotation.z = Math.PI * 0.5;
    ventFlange.position.set(-L.plinthW * 0.495, L.plinthH * 0.46, -0.10 * S);
    animGroup.add(ventFlange);
    ventFlangeGeo.dispose();

    const postX = L.plinthW * 0.44;
    const postZ = -L.plinthD * 0.44;
    const postProfile = [
      [0, 0], [L.rBollard * 1.45, 0], [L.rBollard * 1.45, 0.026 * S],
      [L.rBollard * 0.92, 0.040 * S], [L.rBollard * 0.86, L.beaconH - 0.07 * S],
      [L.rBollard * 1.18, L.beaconH - 0.055 * S], [L.rBollard * 1.18, L.beaconH - 0.025 * S],
      [0, L.beaconH - 0.025 * S]
    ];
    const postGeo = bakeConvexEdgeHighlight(makeLatheProfile(postProfile, 14, null, 35));
    const beaconPost = markNamedPart(makeMesh('safety_beacon_post', postGeo, matTrim));
    beaconPost.position.set(postX, L.plinthH, postZ);
    animGroup.add(beaconPost);
    postGeo.dispose();

    const beaconCoreGeo = makeLatheProfile([
      [0, 0], [0.022 * S, 0], [0.025 * S, 0.026 * S], [0.018 * S, 0.056 * S], [0, 0.062 * S]
    ], 12);
    const beaconCore = markNamedPart(makeMesh('safety_beacon_core', beaconCoreGeo, matGlow, false));
    beaconCore.position.set(postX, L.plinthH + L.beaconH - 0.026 * S, postZ);
    animGroup.add(beaconCore);
    beaconCoreGeo.dispose();

    const beaconGlassGeo = makeLatheProfile([
      [0, 0], [0.038 * S, 0], [0.040 * S, 0.044 * S], [0.028 * S, 0.074 * S], [0, 0.082 * S]
    ], 14);
    const beaconGlass = makeMesh('safety_beacon_glass', beaconGlassGeo, matGlass, false);
    beaconGlass.position.set(postX, L.plinthH + L.beaconH - 0.028 * S, postZ);
    animGroup.add(beaconGlass);
    beaconGlassGeo.dispose();

    const beaconCapGeo = makeLatheProfile([
      [0, 0], [0.046 * S, 0], [0.042 * S, 0.016 * S], [0.016 * S, 0.024 * S], [0, 0.024 * S]
    ], 14);
    const beaconCap = makeMesh('safety_beacon_cap', beaconCapGeo, matIron);
    beaconCap.position.set(postX, L.plinthH + L.beaconH + 0.048 * S, postZ);
    animGroup.add(beaconCap);
    beaconCapGeo.dispose();

    const bollardGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rBollard * 1.35, 0], [L.rBollard * 1.35, 0.022 * S],
      [L.rBollard * 0.96, 0.032 * S], [L.rBollard * 0.92, 0.24 * S],
      [L.rBollard * 0.72, 0.275 * S], [0, 0.285 * S]
    ], 14, null, 35));
    const frontBollard = markNamedPart(makeMesh('safety_bollard_fl', bollardGeo, matTrim));
    frontBollard.position.set(-L.plinthW * 0.43, L.plinthH, L.plinthD * 0.43);
    animGroup.add(frontBollard);
    bollardGeo.dispose();

    const bandGeo = new THREE.TorusGeometry(L.rBollard * 0.95, 0.008 * S, 8, 14);
    const bollardBand = makeMesh('safety_bollard_band', bandGeo, matIron);
    bollardBand.rotation.x = Math.PI * 0.5;
    bollardBand.position.set(-L.plinthW * 0.43, L.plinthH + 0.17 * S, L.plinthD * 0.43);
    animGroup.add(bollardBand);
    bandGeo.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const lidCenterZ = -L.lidHingeZ;
  const lidProfile = [
    [0, 0],
    [L.rHatch * 0.88, 0],
    [L.rHatch, 0.010 * S],
    [L.rHatch, L.lidThick - 0.012 * S],
    [L.rHatch * 0.93, L.lidThick],
    [0, L.lidThick]
  ];
  const lidGeo = bakeConvexEdgeHighlight(makeLatheProfile(lidProfile, 28, null, 35));
  const lidMesh = markNamedPart(makeMesh('hatch_lid_disc', lidGeo, matIron));
  lidMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const treadRingGeo = new THREE.TorusGeometry(L.rHatch * 0.86, 0.014 * S, 8, 26);
  const treadRing = makeMesh('hatch_lid_tread_ring', treadRingGeo, matSteel);
  treadRing.rotation.x = Math.PI * 0.5;
  treadRing.position.set(0, L.lidThick - 0.002 * S, lidCenterZ);
  lidOffset.add(treadRing);
  treadRingGeo.dispose();

  const ribLen = L.rHatch * 0.44;
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.016 * S, ribLen, 0.005 * S, 1, 2.6));
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const rMid = L.rHatch * 0.62;
    const rib = makeMesh(`hatch_lid_rib_${i}`, ribGeo, matIron);
    rib.position.set(Math.sin(ang) * rMid, L.lidThick + 0.005 * S, lidCenterZ + Math.cos(ang) * rMid);
    rib.rotation.y = ang;
    lidOffset.add(rib);
  }
  ribGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.036 * S, L.rHatch * 0.42, 0.008 * S, 2, 2.5));
  for (const sx of [-1, 1]) {
    const strap = makeMesh(`hatch_lid_hinge_strap_${sx > 0 ? 'l' : 'r'}`, strapGeo, matTrim);
    strap.position.set(sx * 0.13 * S, L.lidThick * 0.62, L.rHatch * 0.21);
    lidOffset.add(strap);
  }
  strapGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.034 * S, 0.072 * S, 0.008 * S, 2, 2.5));
  const lidHasp = markNamedPart(makeMesh('hatch_lid_latch_hasp', haspGeo, matTrim));
  lidHasp.position.set(0, L.lidThick * 0.48, lidCenterZ + L.rHatch + 0.014 * S);
  lidOffset.add(lidHasp);
  haspGeo.dispose();

  const gasketGeo = new THREE.TorusGeometry(L.rHatch * 0.80, 0.014 * S, 8, 24);
  const gasket = makeMesh('lid_underside_gasket', gasketGeo, matTrim);
  gasket.rotation.x = Math.PI * 0.5;
  gasket.position.set(0, -0.004 * S, lidCenterZ);
  lidOffset.add(gasket);
  gasketGeo.dispose();

  const underRibGeo = makeRoundedBox(L.rHatch * 1.38, 0.016 * S, 0.032 * S, 0.005 * S, 1, 2.4);
  const underRibX = makeMesh('lid_under_rib_x', underRibGeo, matIron);
  underRibX.position.set(0, -0.006 * S, lidCenterZ);
  lidOffset.add(underRibX);
  const underRibZ = makeMesh('lid_under_rib_z', underRibGeo, matIron);
  underRibZ.rotation.y = Math.PI * 0.5;
  underRibZ.position.set(0, -0.006 * S, lidCenterZ);
  lidOffset.add(underRibZ);
  underRibGeo.dispose();

  const matMedallionDecal = makeCanvasDecal('mat_hatch_medallion_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#2B3139';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 10, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E8E2D0';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MUNICIPAL', cx, cy - 22, rad * 1.45);
    ctx2d.fillText('SEWER 04', cx, cy + 20, rad * 1.45);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.38, metalness: 0.35 });

  const decalDiam = L.rHatch * 0.38;
  mountSurfaceDecal('hatch_lid_seal_decal', lidMesh, matMedallionDecal, [decalDiam, decalDiam], {
    face: '+y',
    shape: 'circle',
    offsetUV: [0, -L.rHatch * 0.58],
    surfaceOffset: 0.005 * S,
    parent: lidOffset
  });

  const valveStemGeo = makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.052 * S, 0.022 * S],
    [0.028 * S, 0.028 * S], [0.028 * S, 0.068 * S], [0, 0.068 * S]
  ], 14);
  const valveStem = makeMesh('hatch_valve_stem', valveStemGeo, matSteel);
  valveStem.position.set(0, L.lidThick - 0.006 * S, lidCenterZ);
  lidOffset.add(valveStem);
  valveStemGeo.dispose();

  const valvePivot = markNamedPart(mountPivotAtLocal('valve_wheel_pivot', lidOffset, [0, L.lidThick + 0.056 * S, lidCenterZ], {
    role: 'valve_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] }
  }));

  const wheelRimGeo = new THREE.TorusGeometry(L.rWheel, 0.017 * S, 10, 22);
  const wheelRim = markNamedPart(makeMesh('valve_wheel_rim', wheelRimGeo, matTrim));
  wheelRim.rotation.x = Math.PI * 0.5;
  valvePivot.add(wheelRim);
  wheelRimGeo.dispose();

  const wheelHubGeo = makeLatheProfile([
    [0, -0.014 * S], [0.036 * S, -0.014 * S], [0.038 * S, 0.014 * S],
    [0.022 * S, 0.024 * S], [0, 0.024 * S]
  ], 12);
  const wheelHub = makeMesh('valve_wheel_hub', wheelHubGeo, matSteel);
  valvePivot.add(wheelHub);
  wheelHubGeo.dispose();

  for (let i = 0; i < 4; i++) {
    const ang = (i / 4) * Math.PI * 2 + Math.PI / 4;
    makeStrutBetween(
      `valve_wheel_spoke_${i}`,
      [0, 0, 0],
      [Math.cos(ang) * L.rWheel, 0, Math.sin(ang) * L.rWheel],
      0.012 * S, matTrim, { embed: 0.008 * S, parent: valvePivot }
    );
  }

  addSocket('interior_socket', animGroup, [0, L.shaftFloorY + 0.035 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + 0.080 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.plinthW * 0.42, L.plinthH, L.plinthD * 0.42], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(curbMesh, {
    name: 'col_hatch_curb',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidMesh, {
    name: 'col_hatch_lid',
    type: 'box',
    parentNode: lidOffset,
    layer: 'mechanism'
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