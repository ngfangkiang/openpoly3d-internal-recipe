// Asset: traffic_cone | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'traffic_cone',
  name: 'Traffic Cone',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'hazard_signifier', 'customizable_colorway', 'night_beacon'],
  sceneTags: ['traffic', 'cone', 'road', 'construction', 'safety', 'hazard', 'signage'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top apex or beacon crown for attaching warning flags or status VFX',
    snap_left: 'Left chain-collar lug for linking safety barrier chains or caution tape',
    snap_right: 'Right chain-collar lug for linking safety barrier chains or caution tape'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'safety_orange',
      options: ['safety_orange', 'hazard_yellow', 'municipal_blue']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    coneHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.50,
      max: 0.95,
      step: 0.05
    },
    hasWarningBeacon: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasChainCollar: {
      type: 'boolean',
      group: 'structure',
      default: false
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
      label: 'Highway Safety Cone',
      values: { colorway: 'safety_orange', accentColor: '', coneHeight: 0.72, hasWarningBeacon: true, hasChainCollar: false, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Training Cone',
      values: { colorway: 'safety_orange', accentColor: '', coneHeight: 0.50, hasWarningBeacon: false, hasChainCollar: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Workzone Cone',
      values: { colorway: 'hazard_yellow', accentColor: '', coneHeight: 0.95, hasWarningBeacon: true, hasChainCollar: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Beacon Cone',
      values: { colorway: 'safety_orange', accentColor: '#FF9E2C', coneHeight: 0.75, hasWarningBeacon: true, hasChainCollar: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Municipal Barrier Cone',
      values: { colorway: 'municipal_blue', accentColor: '#00E5FF', coneHeight: 0.65, hasWarningBeacon: false, hasChainCollar: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'road_hazard_barricade',
    'construction_warning_sign',
    'reflective_bollard_post',
    'portable_beacon_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['safety_orange', 'hazard_yellow', 'municipal_blue'], 'safety_orange');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const coneHeight = clamp(options.coneHeight, 0.50, 0.95, 0.72);
  const hasWarningBeacon = options.hasWarningBeacon !== undefined ? Boolean(options.hasWarningBeacon) : true;
  const hasChainCollar = options.hasChainCollar !== undefined ? Boolean(options.hasChainCollar) : false;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, coneHeight, hasWarningBeacon, hasChainCollar, nightMode, scale: scaleVal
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
    safety_orange:  { body: '#F25C19', rubber: '#2B3038', reflect: '#F2F6FA', metal: '#B8C4D0', housing: '#383F4A', beacon: '#FF9E2C' },
    hazard_yellow:  { body: '#EAB308', rubber: '#262B33', reflect: '#F5F7FA', metal: '#C0CAD6', housing: '#2E343E', beacon: '#FF5238' },
    municipal_blue: { body: '#2F6FD6', rubber: '#2C333E', reflect: '#EEF5FB', metal: '#B8C4D0', housing: '#364152', beacon: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.safety_orange;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const padH = 0.012 * S;
  const baseW = 0.38 * S;
  const baseH = 0.044 * S;
  const baseBotY = padH - 0.004 * S;
  const baseTopY = baseBotY + baseH;
  const collarH = 0.026 * S;
  const collarTopY = baseTopY + collarH;
  const coneBotY = collarTopY - 0.008 * S;
  const coneTopY = coneHeight * S;
  const rCollarBot = 0.148 * S;
  const rCollarTop = 0.132 * S;
  const rConeBot = 0.122 * S;
  const rConeTop = 0.036 * S;
  const bandCount = coneHeight >= 0.60 ? 2 : 1;
  const collarMountY = coneBotY + (coneTopY - coneBotY) * 0.86;
  const beaconBaseY = coneTopY - 0.020 * S;
  const beaconDomeTopY = coneTopY + 0.175 * S;
  const topSocketY = hasWarningBeacon ? beaconDomeTopY + 0.012 * S : coneTopY;

  const L = strictLayout({
    S, padH, baseW, baseH, baseBotY, baseTopY, collarH, collarTopY,
    coneBotY, coneTopY, rCollarBot, rCollarTop, rConeBot, rConeTop,
    bandCount, collarMountY, beaconBaseY, beaconDomeTopY, topSocketY
  });

  const evalConeR = (y) => {
    const t = Math.max(0, Math.min(1, (y - L.coneBotY) / Math.max(0.05, L.coneTopY - L.coneBotY)));
    return L.rConeBot + (L.rConeTop - L.rConeBot) * t;
  };

  const matBody = makeMat('mat_cone_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.44,
    metalness: 0.04,
    clearcoat: 0.18,
    clearcoatRoughness: 0.32,
    weathering: roleProfile.weatheringPreset
  });
  const matRubber = makeMat('mat_cone_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber',
    normalScale: 0.42
  });
  const matReflect = makeMat('mat_cone_reflective', 'secondary_trim', {
    color: pal.reflect,
    roughness: 0.24,
    metalness: 0.18,
    emissive: '#DDEEFF',
    emissiveIntensity: nightMode ? 0.42 : 0.0,
    dayEmissive: '#000000',
    dayEmissiveIntensity: 0.0,
    nightEmissive: '#DDEEFF',
    nightEmissiveIntensity: 0.42
  });
  const matHardware = makeMat('mat_cone_hardware', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matHousing = makeMat('mat_beacon_housing', 'secondary_trim', {
    color: pal.housing,
    roughness: 0.50,
    metalness: 0.06
  });
  const matBeaconCore = makeMat('mat_beacon_core', 'emissive_core', {
    color: beaconHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: beaconHex,
    emissiveIntensity: nightMode ? 1.55 : 0.26,
    dayEmissive: beaconHex,
    dayEmissiveIntensity: 0.26,
    nightEmissive: beaconHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matBeaconGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: '#FFF6E5',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.36,
    side: THREE.FrontSide,
    depthWrite: false,
    renderOrder: 6
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.safety_orange;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_cone_body) matByName.mat_cone_body.color.set(p.body);
    if (matByName.mat_cone_rubber) matByName.mat_cone_rubber.color.set(p.rubber);
    if (matByName.mat_cone_reflective) {
      matByName.mat_cone_reflective.color.set(p.reflect);
      setDayEmissive(matByName.mat_cone_reflective, '#000000', 0.0);
      setNightEmissive(matByName.mat_cone_reflective, '#DDEEFF', 0.42);
    }
    if (matByName.mat_cone_hardware) matByName.mat_cone_hardware.color.set(p.metal);
    if (matByName.mat_beacon_housing) matByName.mat_beacon_housing.color.set(p.housing);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(bHex);
      setDayEmissive(matByName.mat_beacon_core, bHex, 0.26);
      setNightEmissive(matByName.mat_beacon_core, bHex, 1.55);
    }
  });

  const baseGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.baseW, L.baseH, L.baseW, 0.014 * S, 2, 2.35, 0.94)
  );
  const baseMesh = markNamedPart(makeMesh('cone_base_plinth', baseGeo, matRubber));
  baseMesh.position.set(0, L.baseBotY + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const padGeo = makeRoundedBox(0.088 * S, L.padH, 0.088 * S, 0.008 * S, 1, 2.4);
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.016 * S, 0.056 * S, 0.006 * S, 1, 2.6));
  const boltGeo = new THREE.CylinderGeometry(0.010 * S, 0.011 * S, 0.010 * S, 6);
  const cornerOff = L.baseW * 0.5 - 0.052 * S;
  const ribOff = L.baseW * 0.5 - 0.048 * S;

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const pad = makeMesh(`cone_base_pad_${tag}`, padGeo, matRubber);
      pad.position.set(sx * cornerOff, L.padH * 0.5, sz * cornerOff);
      animGroup.add(pad);

      const rib = makeMesh(`cone_base_rib_${tag}`, ribGeo, matRubber);
      rib.position.set(sx * ribOff, L.baseTopY + 0.005 * S, sz * ribOff);
      rib.rotation.y = Math.PI * 0.25;
      animGroup.add(rib);

      const bolt = makeMesh(`cone_base_bolt_${tag}`, boltGeo, matHardware);
      bolt.position.set(sx * ribOff, L.baseTopY + 0.014 * S, sz * ribOff);
      animGroup.add(bolt);
    }
  }
  padGeo.dispose();
  ribGeo.dispose();
  boltGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.022 * S, 0.018 * S, 0.005 * S, 1, 2.5));
  for (const [bTag, sz] of [['f', 1], ['b', -1]]) {
    const bumper = makeMesh(`cone_base_bumper_${bTag}`, bumperGeo, matHousing);
    bumper.position.set(0, L.baseBotY + L.baseH * 0.52, sz * (L.baseW * 0.5 - 0.004 * S));
    animGroup.add(bumper);
  }
  bumperGeo.dispose();

  const radialSeg = lodSeg(28, 16);
  const collarGeo = makeLatheProfile([
    [0, L.baseTopY - 0.006 * S],
    [L.rCollarBot, L.baseTopY - 0.006 * S],
    [L.rCollarBot, L.baseTopY + 0.008 * S],
    [L.rCollarTop + 0.004 * S, L.collarTopY - 0.004 * S],
    [L.rCollarTop, L.collarTopY],
    [0, L.collarTopY]
  ], radialSeg);
  const collarMesh = markNamedPart(makeMesh('cone_base_collar', collarGeo, matRubber));
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const coneGeo = makeLatheProfile([
    [0, L.coneBotY],
    [L.rConeBot + 0.006 * S, L.coneBotY],
    [L.rConeBot + 0.002 * S, L.coneBotY + 0.014 * S],
    [evalConeR(L.coneBotY + 0.03 * S), L.coneBotY + 0.03 * S],
    [evalConeR(L.coneBotY + (L.coneTopY - L.coneBotY) * 0.35), L.coneBotY + (L.coneTopY - L.coneBotY) * 0.35],
    [evalConeR(L.coneBotY + (L.coneTopY - L.coneBotY) * 0.70), L.coneBotY + (L.coneTopY - L.coneBotY) * 0.70],
    [L.rConeTop + 0.003 * S, L.coneTopY - 0.010 * S],
    [L.rConeTop, L.coneTopY],
    [L.rConeTop * 0.64, L.coneTopY],
    [L.rConeTop * 0.58, L.coneTopY - 0.028 * S],
    [0, L.coneTopY - 0.028 * S]
  ], radialSeg);
  const coneMesh = markNamedPart(makeMesh('cone_body_shell', coneGeo, matBody));
  animGroup.add(coneMesh);
  coneGeo.dispose();

  const rimGeo = new THREE.TorusGeometry(L.rConeTop + 0.002 * S, 0.0055 * S, 8, radialSeg);
  const rimMesh = makeMesh('cone_top_rim', rimGeo, matBody);
  rimMesh.rotation.x = Math.PI * 0.5;
  rimMesh.position.set(0, L.coneTopY - 0.004 * S, 0);
  animGroup.add(rimMesh);
  rimGeo.dispose();

  const throatGeo = makeLatheProfile([
    [0, L.coneTopY - 0.024 * S],
    [L.rConeTop * 0.55, L.coneTopY - 0.024 * S],
    [L.rConeTop * 0.59, L.coneTopY - 0.006 * S],
    [0, L.coneTopY - 0.006 * S]
  ], lodSeg(18, 12));
  const throatMesh = makeMesh('cone_inner_throat', throatGeo, matRubber);
  animGroup.add(throatMesh);
  throatGeo.dispose();

  const bandSpans = L.bandCount === 2 ? [[0.40, 0.55], [0.65, 0.79]] : [[0.48, 0.70]];
  for (const [bIdx, [u0, u1]] of bandSpans.entries()) {
    const y0 = L.coneBotY + (L.coneTopY - L.coneBotY) * u0;
    const y1 = L.coneBotY + (L.coneTopY - L.coneBotY) * u1;
    const r0 = evalConeR(y0);
    const r1 = evalConeR(y1);
    const proud = 0.005 * S;
    const bandGeo = makeLatheProfile([
      [0, y0],
      [r0 - 0.003 * S, y0],
      [r0 + proud, y0 + 0.003 * S],
      [r1 + proud, y1 - 0.003 * S],
      [r1 - 0.003 * S, y1],
      [0, y1]
    ], radialSeg);
    const bandMesh = markNamedPart(makeMesh(`cone_reflective_band_${bIdx + 1}`, bandGeo, matReflect));
    animGroup.add(bandMesh);
    bandGeo.dispose();
  }

  const matFrontDecal = makeCanvasDecal('mat_cone_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F5B82E';
    for (let x = -h; x < w + h; x += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + 14, h);
      ctx2d.lineTo(x + 14 + h * 0.45, 0);
      ctx2d.lineTo(x + h * 0.45, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#14181E';
    ctx2d.fillRect(28, 12, w - 56, h - 24);
    ctx2d.strokeStyle = '#F5B82E';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(28, 12, w - 56, h - 24);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAUTION', w * 0.5, h * 0.5 + 1, w - 72);
  }, { width: 256, height: 64, roughness: 0.42, metalness: 0.08 });

  const matBackDecal = makeCanvasDecal('mat_cone_back_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9AA6B8';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ZONE-01', w * 0.5, h * 0.5 + 1, w - 28);
  }, { width: 256, height: 64, roughness: 0.46, metalness: 0.12 });

  mountSurfaceDecal('cone_base_front_decal', baseMesh, matFrontDecal, [0.16 * S, 0.032 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });
  mountSurfaceDecal('cone_base_back_decal', baseMesh, matBackDecal, [0.15 * S, 0.030 * S], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  if (hasChainCollar) {
    const cY0 = L.collarMountY - 0.016 * S;
    const cY1 = L.collarMountY + 0.016 * S;
    const rCol0 = evalConeR(cY0);
    const rCol1 = evalConeR(cY1);
    const chainCollarGeo = makeLatheProfile([
      [0, cY0],
      [rCol0 - 0.003 * S, cY0],
      [rCol0 + 0.014 * S, cY0 + 0.004 * S],
      [rCol1 + 0.014 * S, cY1 - 0.004 * S],
      [rCol1 - 0.003 * S, cY1],
      [0, cY1]
    ], lodSeg(16, 10));
    const chainCollar = markNamedPart(makeMesh('chain_collar_ring', chainCollarGeo, matHousing));
    animGroup.add(chainCollar);
    chainCollarGeo.dispose();

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.024 * S, 0.024 * S, 0.005 * S, 1, 2.5));
    const ringGeo = new THREE.TorusGeometry(0.018 * S, 0.0048 * S, 8, 14);
    const rMid = evalConeR(L.collarMountY);
    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const lug = makeMesh(`chain_lug_${sideTag}`, lugGeo, matHousing);
      lug.position.set(sx * (rMid + 0.018 * S), L.collarMountY, 0);
      animGroup.add(lug);

      const ring = makeMesh(`chain_ring_${sideTag}`, ringGeo, matHardware);
      ring.position.set(sx * (rMid + 0.038 * S), L.collarMountY, 0);
      animGroup.add(ring);
    }
    lugGeo.dispose();
    ringGeo.dispose();
  }

  if (hasWarningBeacon) {
    const sleeveY0 = L.beaconBaseY;
    const sleeveY1 = L.coneTopY + 0.018 * S;
    const rSleeve = L.rConeTop + 0.012 * S;
    const sleeveGeo = makeLatheProfile([
      [0, sleeveY0],
      [rSleeve, sleeveY0],
      [rSleeve + 0.003 * S, sleeveY0 + 0.006 * S],
      [rSleeve + 0.002 * S, sleeveY1],
      [0, sleeveY1]
    ], lodSeg(20, 12));
    const sleeveMesh = markNamedPart(makeMesh('beacon_mount_sleeve', sleeveGeo, matRubber));
    animGroup.add(sleeveMesh);
    sleeveGeo.dispose();

    const housingY0 = sleeveY1 - 0.004 * S;
    const housingH = 0.044 * S;
    const housingGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(0.096 * S, housingH, 0.096 * S, 0.014 * S, 2, 2.4, 0.92)
    );
    const housingMesh = markNamedPart(makeMesh('beacon_housing', housingGeo, matHousing));
    housingMesh.position.set(0, housingY0 + housingH * 0.5, 0);
    animGroup.add(housingMesh);
    housingGeo.dispose();

    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.044 * S, 0.022 * S, 0.004 * S, 1, 2.4));
    for (const [cTag, sx] of [['l', 1], ['r', -1]]) {
      const clip = makeMesh(`beacon_clip_${cTag}`, clipGeo, matHardware);
      clip.position.set(sx * (rSleeve + 0.004 * S), sleeveY0 + 0.022 * S, 0);
      animGroup.add(clip);
    }
    clipGeo.dispose();

    const beaconPivotY = housingY0 + housingH - 0.004 * S;
    const beaconPivot = markNamedPart(mountPivotAtLocal('beacon_core', animGroup, [0, beaconPivotY, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] }
    }));

    const coreH = 0.088 * S;
    const rCore = 0.028 * S;
    const coreGeo = makeLatheProfile([
      [0, 0],
      [rCore, 0],
      [rCore * 1.04, coreH * 0.25],
      [rCore * 0.96, coreH * 0.50],
      [rCore * 1.02, coreH * 0.72],
      [rCore * 0.76, coreH * 0.92],
      [0, coreH]
    ], lodSeg(18, 12));
    const coreMesh = markNamedPart(makeMesh('beacon_core_lens', coreGeo, matBeaconCore, false));
    beaconPivot.add(coreMesh);
    coreGeo.dispose();

    const domeH = 0.106 * S;
    const rDome = 0.040 * S;
    const domeGeo = makeLatheProfile([
      [0, 0],
      [rDome, 0],
      [rDome, domeH * 0.62],
      [rDome * 0.88, domeH * 0.84],
      [rDome * 0.54, domeH * 0.96],
      [0, domeH]
    ], lodSeg(20, 12));
    const domeMesh = makeMesh('beacon_outer_dome', domeGeo, matBeaconGlass, false);
    beaconPivot.add(domeMesh);
    domeGeo.dispose();

    const cageRingGeo = new THREE.TorusGeometry(rDome + 0.005 * S, 0.0038 * S, 6, 18);
    const cageRing = makeMesh('beacon_cage_top', cageRingGeo, matHardware);
    cageRing.rotation.x = Math.PI * 0.5;
    cageRing.position.set(0, domeH * 0.74, 0);
    beaconPivot.add(cageRing);
    cageRingGeo.dispose();

    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const rCage = rDome + 0.006 * S;
      const ribTubeGeo = makeTaperedTube([
        [ca * rCage, -0.006 * S, sa * rCage],
        [ca * rCage, domeH * 0.70, sa * rCage],
        [ca * (rCage * 0.55), domeH + 0.006 * S, sa * (rCage * 0.55)],
        [0, domeH + 0.010 * S, 0]
      ], 0.0036 * S, 10, 6);
      const cageRib = makeMesh(`beacon_cage_rib_${i + 1}`, ribTubeGeo, matHardware);
      beaconPivot.add(cageRib);
      ribTubeGeo.dispose();
    }

    const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.010 * S, 0.036 * S, 0.003 * S, 1, 2.5));
    const solarCap = makeMesh('beacon_solar_cap', capGeo, matHousing);
    solarCap.position.set(0, domeH + 0.010 * S, 0);
    beaconPivot.add(solarCap);
    capGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  const sideSnapX = hasChainCollar ? evalConeR(L.collarMountY) + 0.052 * S : L.baseW * 0.5 + 0.02 * S;
  const sideSnapY = hasChainCollar ? L.collarMountY : L.coneBotY + (L.coneTopY - L.coneBotY) * 0.75;
  addSocket('snap_left', animGroup, [sideSnapX, sideSnapY, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port', 'prop_small']
  });
  addSocket('snap_right', animGroup, [-sideSnapX, sideSnapY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port', 'prop_small']
  });

  addAutoCollider(baseMesh, {
    name: 'col_cone_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addCollider({
    name: 'col_cone_shaft',
    type: 'capsule',
    parentNode: animGroup,
    center: [0, L.coneBotY + (L.topSocketY - L.coneBotY) * 0.5, 0],
    radius: L.rConeBot * 0.85,
    height: Math.max(0.18 * S, L.topSocketY - L.coneBotY),
    axis: 'y',
    layer: 'prop'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}