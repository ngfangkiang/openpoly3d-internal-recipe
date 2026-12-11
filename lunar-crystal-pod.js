// Asset: lunar_crystal_pod | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'lunar_crystal_pod',
  name: 'Lunar Crystal Pod',
  pack: 'crafting_resource',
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
  affordances: ['placeable_floor', 'openable_container', 'resource_node', 'customizable_colorway'],
  sceneTags: ['lunar', 'crystal', 'pod', 'scifi', 'space', 'resource', 'containment', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside pod containment bay for lunar crystal cores or energy pickups',
    top_stack: 'Top dome crest of closed pod canopy for stacking beacons or small props',
    slot_1: 'Right-side diagnostic dock for attaching mini telemetry modules or battery cells'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'apollo_white',
      options: ['apollo_white', 'obsidian_crater', 'orbital_cobalt']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    podWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.88,
      min: 0.68,
      max: 1.12,
      step: 0.04
    },
    hasCrystalCluster: {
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
      min: 0.7,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Apollo Lunar Pod',
      values: { colorway: 'apollo_white', accentColor: '', podWidth: 0.88, hasCrystalCluster: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Empty Sample Case',
      values: { colorway: 'obsidian_crater', accentColor: '', podWidth: 0.68, hasCrystalCluster: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Orbital Vault',
      values: { colorway: 'orbital_cobalt', accentColor: '', podWidth: 1.12, hasCrystalCluster: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Eclipse Glow Pod',
      values: { colorway: 'obsidian_crater', accentColor: '#00E5FF', podWidth: 0.92, hasCrystalCluster: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Depleted Pod',
      values: { colorway: 'orbital_cobalt', accentColor: '#FF9E2C', podWidth: 1.04, hasCrystalCluster: false, openAmount: 0.3, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'lunar_regolith_drill',
    'orbital_battery_cell',
    'crater_beacon_lamp',
    'moon_sample_crate'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['apollo_white', 'obsidian_crater', 'orbital_cobalt'], 'apollo_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const podWidth = clamp(options.podWidth, 0.68, 1.12, 0.88);
  const hasCrystalCluster = options.hasCrystalCluster !== undefined ? Boolean(options.hasCrystalCluster) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, podWidth, hasCrystalCluster, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: 'interactive_prop', sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    apollo_white:    { hull: '#E5EBF2', trim: '#3D4654', metal: '#A8B6C6', foil: '#D8A648', stone: '#68707D', crystal: '#00E5FF' },
    obsidian_crater: { hull: '#3C434F', trim: '#232830', metal: '#8A96A6', foil: '#C9953B', stone: '#545B66', crystal: '#B66BFF' },
    orbital_cobalt:  { hull: '#2F62A8', trim: '#273244', metal: '#B4C2D2', foil: '#E2B24E', stone: '#616B7A', crystal: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.apollo_white;
  const crystalHex = resolveHex(accentColor, pal.crystal);

  const S = scaleVal;
  const baseW = podWidth * S;
  const baseH = 0.36 * S;
  const baseD = 0.60 * S;
  const footH = 0.055 * S;
  const lidH = 0.14 * S;
  const archH = 0.13 * S;
  const wallThick = 0.036 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const bayFloorY = footH + baseH * 0.28;
  const coreY = bayFloorY + 0.08 * S;
  const rGauge = 0.056 * S;
  const rMast = 0.014 * S;
  const L = strictLayout({
    S, baseW, baseH, baseD, footH, lidH, archH, wallThick,
    lidHingeY, lidHingeZ, bayFloorY, coreY, rGauge, rMast
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matHull = makeMat('mat_pod_hull', 'primary_surface', {
    color: pal.hull, roughness: 0.44, metalness: 0.06,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_pod_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.76, metalness: 0.04,
    microTexture: true, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_pod_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matFoil = makeMat('mat_pod_foil', 'metal_hardware', {
    color: pal.foil, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matStone = makeMat('mat_lunar_bed', 'stone_mineral', {
    color: pal.stone, roughness: 0.90, metalness: 0.02,
    microTexture: true, microKind: 'stone'
  });
  const matGlass = makeMat('mat_pod_glass', 'glass_clear', {
    color: '#A7E4FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matCrystal = makeMat('mat_lunar_crystal', 'emissive_core', {
    color: crystalHex, roughness: 0.14, metalness: 0.12,
    emissive: crystalHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: crystalHex, dayEmissiveIntensity: 0.28,
    nightEmissive: crystalHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matLed = makeMat('mat_status_led', 'emissive_core', {
    color: crystalHex, roughness: 0.16, metalness: 0.10,
    emissive: crystalHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
    dayEmissive: crystalHex, dayEmissiveIntensity: 0.22,
    nightEmissive: crystalHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.apollo_white;
    const cHex = rHex(applied.accentColor, p.crystal);
    if (matByName.mat_pod_hull) matByName.mat_pod_hull.color.set(p.hull);
    if (matByName.mat_pod_trim) matByName.mat_pod_trim.color.set(p.trim);
    if (matByName.mat_pod_metal) matByName.mat_pod_metal.color.set(p.metal);
    if (matByName.mat_pod_foil) matByName.mat_pod_foil.color.set(p.foil);
    if (matByName.mat_lunar_bed) matByName.mat_lunar_bed.color.set(p.stone);
    if (matByName.mat_lunar_crystal) {
      matByName.mat_lunar_crystal.color.set(cHex);
      setDayEmissive(matByName.mat_lunar_crystal, cHex, 0.28);
      setNightEmissive(matByName.mat_lunar_crystal, cHex, 1.45);
    }
    if (matByName.mat_status_led) {
      matByName.mat_status_led.color.set(cHex);
      setDayEmissive(matByName.mat_status_led, cHex, 0.22);
      setNightEmissive(matByName.mat_status_led, cHex, 1.35);
    }
  });

  // 1. Primary Hollow Containment Base
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, 0.068 * S, L.baseH * 0.72, 0.020 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('pod_base', baseGeo, matHull));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Lower stepped chassis bumper collar (clear of base sides to prevent coplanar Z-fighting)
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.028 * S, 0.075 * S, L.baseD + 0.028 * S, 0.018 * S, 2, smoothVal));
  const collarMesh = markNamedPart(makeMesh('pod_lower_collar', collarGeo, matTrim));
  collarMesh.position.set(0, L.footH + 0.048 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // 2. Landing Footpads, Struts & Corner Bumpers
  const footPadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.068 * S, 0], [0.064 * S, 0.022 * S], [0.044 * S, 0.036 * S], [0, 0.036 * S]
  ], 12));
  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, L.baseH * 0.78, 0.058 * S, 0.012 * S, 2, smoothVal));
  const boltGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const fx = sx * (L.baseW * 0.5 - 0.035 * S);
      const fz = sz * (L.baseD * 0.5 - 0.035 * S);
      const pad = makeMesh(`pod_foot_${tag}`, footPadGeo, matTrim);
      pad.position.set(fx, 0, fz);
      animGroup.add(pad);

      makeStrutBetween(
        `pod_foot_strut_${tag}`,
        [fx, 0.024 * S, fz],
        [sx * (L.baseW * 0.5 - 0.075 * S), L.footH + 0.055 * S, sz * (L.baseD * 0.5 - 0.075 * S)],
        [0.020 * S, 0.024 * S],
        matMetal,
        { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
      );

      const bumper = makeMesh(`pod_bumper_${tag}`, bumperGeo, matMetal);
      bumper.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * 0.56, sz * (L.baseD * 0.5 - 0.014 * S));
      animGroup.add(bumper);

      const bolt = makeMesh(`pod_bolt_${tag}`, boltGeo, matFoil);
      bolt.position.set(sx * (L.baseW * 0.5 - 0.010 * S), L.footH + L.baseH * 0.84, sz * (L.baseD * 0.5 + 0.014 * S));
      animGroup.add(bolt);
    }

    // Side recessed thermal vents + grab handles
    const ventGeo = makeRecessedPanel(0.034 * S, 0.14 * S, 0.24 * S, 0.020 * S, 0.016 * S, 0.008 * S, { upAxis: sx > 0 ? '+x' : '-x' });
    const vent = makeMesh(`pod_side_vent_${sx > 0 ? 'l' : 'r'}`, ventGeo, matTrim);
    vent.position.set(sx * (L.baseW * 0.5 + 0.010 * S), L.footH + L.baseH * 0.52, 0);
    animGroup.add(vent);
    ventGeo.dispose();

    const handlePts = [
      [sx * (L.baseW * 0.5 - 0.010 * S), L.footH + L.baseH * 0.68, -0.095 * S],
      [sx * (L.baseW * 0.5 + 0.048 * S), L.footH + L.baseH * 0.68, -0.075 * S],
      [sx * (L.baseW * 0.5 + 0.048 * S), L.footH + L.baseH * 0.68, 0.075 * S],
      [sx * (L.baseW * 0.5 - 0.010 * S), L.footH + L.baseH * 0.68, 0.095 * S]
    ];
    const handleGeo = makeTaperedTube(handlePts, 0.013 * S, 10, 8, { capEnds: true });
    const handle = makeMesh(`pod_handle_${sx > 0 ? 'l' : 'r'}`, handleGeo, matFoil);
    animGroup.add(handle);
    handleGeo.dispose();
  }
  footPadGeo.dispose();
  bumperGeo.dispose();
  boltGeo.dispose();

  // 3. Asymmetric Telemetry Mast (+X left side, clear of lid sweep) & Pressure Gauge (-X right side)
  const mastBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.085 * S, 0.085 * S, 0.012 * S, 2, smoothVal));
  const mastBase = markNamedPart(makeMesh('pod_telemetry_mount', mastBaseGeo, matTrim));
  mastBase.position.set(L.baseW * 0.5 + 0.024 * S, L.footH + L.baseH * 0.72, -L.baseD * 0.24);
  animGroup.add(mastBase);
  mastBaseGeo.dispose();

  const mastRodGeo = makeLatheProfile([
    [0, 0], [L.rMast * 1.4, 0], [L.rMast, 0.14 * S], [L.rMast * 0.65, 0.30 * S], [0, 0.30 * S]
  ], 10);
  const mastRod = markNamedPart(makeMesh('pod_telemetry_mast', mastRodGeo, matMetal));
  mastRod.position.set(L.baseW * 0.5 + 0.036 * S, L.footH + L.baseH * 0.78, -L.baseD * 0.24);
  animGroup.add(mastRod);
  mastRodGeo.dispose();

  const beaconTip = makeMesh('pod_mast_beacon', new THREE.OctahedronGeometry(0.024 * S, 0), matLed, false);
  beaconTip.position.set(L.baseW * 0.5 + 0.036 * S, L.footH + L.baseH * 0.78 + 0.315 * S, -L.baseD * 0.24);
  animGroup.add(beaconTip);

  // Right-side circular pressure gauge housing + circular decal
  const gaugeGeo = makeLatheProfile([
    [0, 0], [L.rGauge, 0], [L.rGauge, 0.032 * S], [L.rGauge * 0.88, 0.042 * S], [0, 0.042 * S]
  ], 14);
  const gaugeMesh = markNamedPart(makeMesh('pod_pressure_gauge', gaugeGeo, matMetal));
  gaugeMesh.rotation.z = Math.PI * 0.5;
  gaugeMesh.position.set(-(L.baseW * 0.5 - 0.008 * S), L.footH + L.baseH * 0.54, L.baseD * 0.26);
  animGroup.add(gaugeMesh);
  gaugeGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_pod_gauge_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#182230';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.40, Math.PI * 0.75, Math.PI * 2.15);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy);
    ctx2d.lineTo(cx + w * 0.26, cy - h * 0.16);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E5EBF2';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 7, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.18, metalness: 0.10 });
  const gaugeDialDia = L.rGauge * 1.56;
  mountSurfaceDecal('pod_gauge_face', gaugeMesh, matGaugeDecal, [gaugeDialDia, gaugeDialDia], {
    face: '-x',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Front Lock Latch, Status LED & Telemetry Readout Decal
  const latchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.085 * S, 0.052 * S], [0.085 * S, 0.052 * S], [0.068 * S, -0.058 * S],
    [0, -0.082 * S], [-0.068 * S, -0.058 * S]
  ], 0.028 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }));
  const latchMesh = markNamedPart(makeMesh('pod_front_latch', latchGeo, matMetal));
  latchMesh.position.set(0, L.lidHingeY - 0.042 * S, L.baseD * 0.5 + 0.008 * S);
  animGroup.add(latchMesh);
  latchGeo.dispose();

  const latchLed = makeMesh('pod_latch_led', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0))), matLed, false);
  latchLed.position.set(0, L.lidHingeY - 0.042 * S, L.baseD * 0.5 + 0.026 * S);
  animGroup.add(latchLed);

  const matTelemetryDecal = makeCanvasDecal('mat_pod_telemetry_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#141D2B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D8A648';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('LUNA-07', 22, 46, w - 44);
    ctx2d.fillStyle = '#9FB3C8';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('CRYO STASIS', 22, 74, w - 44);
    for (let i = 0; i < 5; i++) {
      ctx2d.fillStyle = i < 4 ? '#00E5FF' : '#FF9E2C';
      ctx2d.fillRect(22 + i * 38, 88, 28, 18);
    }
  }, {
    width: 256, height: 128, roughness: 0.22, metalness: 0.12,
    dayEmissive: '#00B8D4', dayEmissiveIntensity: 0.12,
    nightEmissive: '#00E5FF', nightEmissiveIntensity: 0.65
  });
  mountSurfaceDecal('pod_front_telemetry', baseMesh, matTelemetryDecal, [0.24 * S, 0.105 * S], {
    face: '+z',
    offsetUV: [0, -0.095 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Rear 3/4 Detail: Power Manifold, Umbilical Cable Loop & Hinge Knuckles
  const rearManifoldGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.44, 0.15 * S, 0.056 * S, 0.012 * S, 2, smoothVal));
  const rearManifold = markNamedPart(makeMesh('pod_rear_manifold', rearManifoldGeo, matTrim));
  rearManifold.position.set(0, L.footH + L.baseH * 0.48, -(L.baseD * 0.5 + 0.016 * S));
  animGroup.add(rearManifold);
  rearManifoldGeo.dispose();

  const cablePts = [
    [-L.baseW * 0.14, L.footH + L.baseH * 0.54, -(L.baseD * 0.5 + 0.025 * S)],
    [-L.baseW * 0.08, L.footH + L.baseH * 0.30, -(L.baseD * 0.5 + 0.072 * S)],
    [L.baseW * 0.08, L.footH + L.baseH * 0.30, -(L.baseD * 0.5 + 0.072 * S)],
    [L.baseW * 0.14, L.footH + L.baseH * 0.54, -(L.baseD * 0.5 + 0.025 * S)]
  ];
  const cableGeo = makeTaperedTube(cablePts, 0.015 * S, 12, 8, { capEnds: true });
  const cableMesh = makeMesh('pod_rear_cable', cableGeo, matFoil);
  animGroup.add(cableMesh);
  cableGeo.dispose();

  const knuckleGeo = makeLatheProfile([
    [0, -0.042 * S], [0.026 * S, -0.042 * S], [0.026 * S, 0.042 * S], [0, 0.042 * S]
  ], 10);
  for (const [hIdx, hx] of [[1, -L.baseW * 0.28], [2, L.baseW * 0.28]]) {
    const knuckle = makeMesh(`pod_hinge_knuckle_${hIdx}`, knuckleGeo, matMetal);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.008 * S);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  // 6. Interior Lunar Regolith Bed & Crystal Core Cluster (structure knob)
  const bedGeo = makeSmoothBlob(L.baseW * 0.26, {
    wSeg: 12, hSeg: 8, amp: 0.10, freq: 3.2, scaleX: 1.32, scaleY: 0.34, scaleZ: 0.78, seed: 19
  });
  const bedMesh = markNamedPart(makeMesh('pod_regolith_bed', bedGeo, matStone));
  bedMesh.position.set(0, L.bayFloorY + 0.032 * S, 0);
  animGroup.add(bedMesh);
  bedGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 8, spinAxis: 'y', bobAmpMeters: 0.010 * S, bobHz: 0.6 }
  }));

  if (hasCrystalCluster) {
    const rCore = 0.068 * S;
    const heroSpireGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, -0.03 * S], [rCore * 0.78, 0.0], [rCore, 0.11 * S],
      [rCore * 0.76, 0.22 * S], [0, 0.30 * S]
    ], 6)));
    const heroSpire = markNamedPart(makeMesh('lunar_crystal_core', heroSpireGeo, matCrystal, false));
    heroSpire.position.set(0, -0.015 * S, 0);
    corePivot.add(heroSpire);
    heroSpireGeo.dispose();

    const rShard = 0.042 * S;
    const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
      [0, -0.02 * S], [rShard * 0.85, 0.0], [rShard, 0.08 * S],
      [rShard * 0.65, 0.15 * S], [0, 0.21 * S]
    ], 6)));
    const shardSpecs = [
      [-0.125, -0.01, 0.055, 0.28, 0.4, 0.34],
      [0.120, -0.01, -0.048, -0.24, 1.8, -0.32],
      [-0.085, -0.01, -0.085, -0.30, 3.1, 0.26],
      [0.095, -0.01, 0.072, 0.26, 4.7, -0.28]
    ];
    for (let i = 0; i < shardSpecs.length; i++) {
      const [sx, sy, sz, rx, ry, rz] = shardSpecs[i];
      const jitter = (rand() - 0.5) * 0.08;
      const shard = makeMesh(`lunar_crystal_shard_${i + 1}`, shardGeo, matCrystal, false);
      shard.position.set(sx * S, sy * S, sz * S);
      shard.rotation.set(rx + jitter, ry, rz - jitter);
      corePivot.add(shard);
    }
    shardGeo.dispose();
  }

  // 7. Hinged Hollow Vaulted Canopy Lid (Zeroed Rest Pose + Offset Sink)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-100, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const lidGeo = makeVaultedChestBox(
    L.baseW, L.baseW * 0.96, L.lidH, L.baseD, L.baseD * 0.96, L.archH,
    { hollow: true, wallThickness: L.wallThick }
  );
  const lidMesh = markNamedPart(makeMesh('pod_canopy_lid', lidGeo, matHull));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.072 * S, 0.074 * S, L.lidH + 0.018 * S, L.baseD + 0.026 * S, L.baseD + 0.026 * S, L.archH + 0.016 * S,
    { hollow: true, wallThickness: 0.026 * S }
  ));
  for (const [rIdx, rx] of [[1, -L.baseW * 0.28], [2, L.baseW * 0.28]]) {
    const rib = makeMesh(`pod_lid_rib_${rIdx}`, ribGeo, matMetal);
    rib.position.set(rx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(rib);
  }
  ribGeo.dispose();

  // Panoramic sapphire viewport dome centered between twin ribs
  const glassGeo = makeVaultedChestBox(
    L.baseW * 0.42, L.baseW * 0.40, L.lidH * 0.48, L.baseD * 0.58, L.baseD * 0.54, L.archH * 0.88,
    { hollow: true, wallThickness: 0.016 * S }
  );
  const glassMesh = markNamedPart(makeMesh('pod_viewport_glass', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.lidH * 0.72, L.baseD * 0.5);
  lidOffset.add(glassMesh);
  glassGeo.dispose();

  // Front canopy clasp tongue
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.092 * S, 0.028 * S, 0.008 * S, 2, smoothVal));
  const claspMesh = makeMesh('pod_lid_clasp', claspGeo, matFoil);
  claspMesh.position.set(0, -0.010 * S, L.baseD + 0.018 * S);
  lidOffset.add(claspMesh);
  claspGeo.dispose();

  // 8. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.bayFloorY + 0.05 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.012 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-(L.baseW * 0.5 + 0.03 * S), L.footH + L.baseH * 0.54, -L.baseD * 0.22], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_lunar_pod_body',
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