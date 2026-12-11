// Asset: orange_safety_cones | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized vinyl-chibi roadwork orange safety cone cluster with weighted rubber bases,
// twin reflective collars, optional clip-on amber strobe beacon, and striped caution bar.

export const meta = {
  id: 'orange_safety_cones',
  name: 'Orange Safety Cones',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'hazard_marker', 'traffic_barrier', 'customizable_colorway'],
  sceneTags: ['roadwork', 'safety', 'cone', 'traffic', 'construction', 'hazard', 'signage'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown of hero safety cone for clip-on signs, flags, or warning beacons',
    slot_1: 'Ground clearance slot beside hero cone for tools, lanterns, or hazard markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'highway_orange',
      options: ['highway_orange', 'hazard_yellow', 'night_neon']
    },
    coneHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.55,
      max: 0.95,
      step: 0.05
    },
    coneCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 1,
      max: 3,
      step: 1
    },
    hasCautionBar: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBeaconLamp: {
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
      label: 'Highway 3-Cone Barrier',
      values: { colorway: 'highway_orange', coneHeight: 0.72, coneCount: 3, hasCautionBar: true, hasBeaconLamp: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Single Compact Cone',
      values: { colorway: 'highway_orange', coneHeight: 0.55, coneCount: 1, hasCautionBar: false, hasBeaconLamp: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Tall Heavy Work Zone',
      values: { colorway: 'hazard_yellow', coneHeight: 0.95, coneCount: 3, hasCautionBar: true, hasBeaconLamp: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Strobe Detour',
      values: { colorway: 'night_neon', coneHeight: 0.75, coneCount: 3, hasCautionBar: true, hasBeaconLamp: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Twin Linked Cones',
      values: { colorway: 'hazard_yellow', coneHeight: 0.80, coneCount: 2, hasCautionBar: true, hasBeaconLamp: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'roadwork_saehorse_barricade',
    'portable_flashing_arrow_board',
    'striped_traffic_bollard',
    'construction_warning_sign'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['highway_orange', 'hazard_yellow', 'night_neon'], 'highway_orange');
  const coneHeight = clamp(options.coneHeight, 0.55, 0.95, 0.72);
  const coneCount = clampInt(options.coneCount, 1, 3, 3);
  const hasCautionBar = options.hasCautionBar !== undefined ? Boolean(options.hasCautionBar) : true;
  const hasBeaconLamp = options.hasBeaconLamp !== undefined ? Boolean(options.hasBeaconLamp) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, coneHeight, coneCount, hasCautionBar, hasBeaconLamp, nightMode, scale: scaleVal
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
    highway_orange: { cone: '#F25C19', stripe: '#F4F7FA', rubber: '#2B3038', bumper: '#3E4550', metal: '#B8C4D0', beacon: '#FF9E2C', glass: '#FFB347' },
    hazard_yellow:  { cone: '#F2B705', stripe: '#22262E', rubber: '#282C34', bumper: '#3C424D', metal: '#A8B4C0', beacon: '#FF7A00', glass: '#FFA733' },
    night_neon:     { cone: '#7ED321', stripe: '#F2FAFF', rubber: '#22262E', bumper: '#353C47', metal: '#C2CEDB', beacon: '#00E5FF', glass: '#66F0FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.highway_orange;

  const S = scaleVal;
  const baseW = 0.36 * S;
  const baseH = 0.056 * S;
  const bumperH = 0.014 * S;
  const coneH = coneHeight * S;
  const rConeBot = 0.132 * S;
  const rConeTop = 0.042 * S;
  const rBolt = 0.011 * S;
  const rBar = 0.018 * S;
  const rBeacon = 0.048 * S;
  const beaconH = 0.115 * S;
  const clusterSpacing = baseW * 1.48 + 0.14 * S;
  const smoothness = roleProfile.smoothness || 2.45;

  const L = strictLayout({
    S, baseW, baseH, bumperH, coneH, rConeBot, rConeTop,
    rBolt, rBar, rBeacon, beaconH, clusterSpacing, smoothness,
    coneCount, hasCautionBar, hasBeaconLamp
  });

  const matCone = makeMat('mat_cone_body', 'primary_surface', {
    color: pal.cone, roughness: 0.42, metalness: 0.04, weathering: 'subtle'
  });
  const matStripe = makeMat('mat_cone_reflective', 'secondary_trim', {
    color: pal.stripe, roughness: 0.22, metalness: 0.24,
    emissive: pal.stripe, emissiveIntensity: nightMode ? 0.42 : 0.0,
    dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
    nightEmissive: pal.stripe, nightEmissiveIntensity: 0.42
  });
  const matRubber = makeMat('mat_cone_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber', weathering: 'subtle'
  });
  const matBumper = makeMat('mat_cone_bumper', 'secondary_trim', {
    color: pal.bumper, roughness: 0.78, metalness: 0.04,
    microTexture: true, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_cone_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBeaconGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.12, metalness: 0.12,
    transparent: true, opacity: 0.58, depthWrite: false, side: THREE.FrontSide
  });
  const matBeaconCore = makeMat('mat_beacon_core', 'emissive_core', {
    color: pal.beacon, roughness: 0.14, metalness: 0.10,
    emissive: pal.beacon, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: pal.beacon, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.beacon, nightEmissiveIntensity: 1.65
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.highway_orange;
    if (matByName.mat_cone_body) matByName.mat_cone_body.color.set(p.cone);
    if (matByName.mat_cone_reflective) {
      matByName.mat_cone_reflective.color.set(p.stripe);
      setDayEmissive(matByName.mat_cone_reflective, '#000000', 0.0);
      setNightEmissive(matByName.mat_cone_reflective, p.stripe, 0.42);
    }
    if (matByName.mat_cone_rubber) matByName.mat_cone_rubber.color.set(p.rubber);
    if (matByName.mat_cone_bumper) matByName.mat_cone_bumper.color.set(p.bumper);
    if (matByName.mat_cone_metal) matByName.mat_cone_metal.color.set(p.metal);
    if (matByName.mat_beacon_glass) matByName.mat_beacon_glass.color.set(p.glass);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(p.beacon);
      setDayEmissive(matByName.mat_beacon_core, p.beacon, 0.22);
      setNightEmissive(matByName.mat_beacon_core, p.beacon, 1.65);
    }
  });

  const matStencilDecal = makeCanvasDecal('mat_cone_stencil_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2228';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B705';
    for (let x = -h; x < w + h; x += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + 14, h);
      ctx2d.lineTo(x + 28, 0);
      ctx2d.lineTo(x + 14, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1E2228';
    ctx2d.fillRect(24, 14, w - 48, h - 28);
    ctx2d.fillStyle = '#F4F7FA';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAUTION', w * 0.5, h * 0.52, w - 64);
  }, { width: 256, height: 64, roughness: 0.45, metalness: 0.08 });

  const matSerialDecal = makeCanvasDecal('mat_cone_serial_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DOT-750 // A1', w * 0.5, h * 0.52, w - 28);
  }, { width: 256, height: 64, roughness: 0.42, metalness: 0.14 });

  const evalConeRadius = (y) => {
    const t = Math.max(0, Math.min(1, (y - 0.055 * S) / Math.max(0.05 * S, L.coneH - 0.083 * S)));
    return L.rConeBot * 0.96 + (L.rConeTop * 1.04 - L.rConeBot * 0.96) * t;
  };

  const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseW, 0.022 * S, 2, L.smoothness, 0.93));
  const bumperGeo = makeRoundedBox(0.082 * S, L.bumperH, 0.082 * S, 0.008 * S, 1, 2.6);
  const gripPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.baseH * 0.58, 0.13 * S, 0.006 * S, 1, 2.6));
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt * 1.12, 0.012 * S, 8);

  const skirtGeo = makeLatheProfile([
    [0, 0],
    [L.rConeBot * 1.14, 0],
    [L.rConeBot * 1.12, 0.018 * S],
    [L.rConeBot * 1.03, 0.036 * S],
    [0, 0.036 * S]
  ], 24);

  const coneGeo = makeLatheProfile([
    [0, 0],
    [L.rConeBot, 0],
    [L.rConeBot * 1.03, 0.024 * S],
    [L.rConeBot * 0.96, 0.055 * S],
    [evalConeRadius(L.coneH * 0.52), L.coneH * 0.52],
    [L.rConeTop * 1.04, L.coneH - 0.028 * S],
    [L.rConeTop, L.coneH - 0.008 * S],
    [L.rConeTop * 0.72, L.coneH],
    [0, L.coneH - 0.004 * S]
  ], 28);

  const makeBandGeo = (y0, y1) => {
    const r0 = evalConeRadius(y0) + 0.005 * S;
    const r1 = evalConeRadius(y1) + 0.005 * S;
    return makeLatheProfile([
      [0, y0],
      [r0 - 0.003 * S, y0],
      [r0, y0 + 0.003 * S],
      [r1, y1 - 0.003 * S],
      [r1 - 0.003 * S, y1],
      [0, y1]
    ], 28);
  };

  const lowerBandGeo = makeBandGeo(L.coneH * 0.34, L.coneH * 0.49);
  const upperBandGeo = makeBandGeo(L.coneH * 0.62, L.coneH * 0.79);

  const topCollarGeo = makeLatheProfile([
    [0, 0],
    [L.rConeTop * 1.16, 0],
    [L.rConeTop * 1.20, 0.012 * S],
    [L.rConeTop * 1.08, 0.024 * S],
    [0, 0.024 * S]
  ], 20);

  const topCapGeo = makeLatheProfile([
    [0, 0],
    [L.rConeTop * 0.78, 0],
    [L.rConeTop * 0.72, 0.014 * S],
    [0, 0.018 * S]
  ], 18);

  const coneSpecs = [];
  if (L.coneCount === 1) {
    coneSpecs.push({ id: 'hero', x: 0, z: 0, yaw: 0, hScale: 1.0, detailed: true });
  } else if (L.coneCount === 2) {
    coneSpecs.push({ id: 'hero', x: -L.clusterSpacing * 0.5, z: 0.02 * S, yaw: 0.06, hScale: 1.0, detailed: true });
    coneSpecs.push({ id: 'side_1', x: L.clusterSpacing * 0.5, z: -0.04 * S, yaw: -0.14, hScale: 0.96, detailed: false });
  } else {
    coneSpecs.push({ id: 'hero', x: -L.clusterSpacing * 0.48, z: 0.14 * S, yaw: 0.08, hScale: 1.0, detailed: true });
    coneSpecs.push({ id: 'side_1', x: L.clusterSpacing * 0.52, z: 0.10 * S, yaw: -0.16, hScale: 0.96, detailed: false });
    coneSpecs.push({ id: 'side_2', x: 0.04 * S, z: -L.clusterSpacing * 0.76, yaw: 0.24, hScale: 0.92, detailed: false });
  }

  const coneGroups = [];
  for (const spec of coneSpecs) {
    const cg = new THREE.Group();
    cg.name = `cone_unit_${spec.id}`;
    cg.position.set(spec.x, 0, spec.z);
    cg.rotation.y = spec.yaw;
    animGroup.add(cg);

    const baseMesh = markNamedPart(makeMesh(`cone_${spec.id}_base`, baseGeo, matRubber));
    baseMesh.position.set(0, L.bumperH + L.baseH * 0.5, 0);
    cg.add(baseMesh);

    const bumperOffset = L.baseW * 0.5 - 0.052 * S;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const bumper = makeMesh(`cone_${spec.id}_bumper_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bumperGeo, matBumper);
        bumper.position.set(sx * bumperOffset, L.bumperH * 0.5 + 0.002 * S, sz * bumperOffset);
        cg.add(bumper);

        if (spec.detailed) {
          const bolt = makeMesh(`cone_${spec.id}_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matMetal);
          bolt.position.set(sx * (L.baseW * 0.38), L.bumperH + L.baseH + 0.002 * S, sz * (L.baseW * 0.38));
          cg.add(bolt);
        }
      }
    }

    if (spec.detailed) {
      for (const sx of [-1, 1]) {
        const grip = makeMesh(`cone_${spec.id}_grip_${sx > 0 ? 'l' : 'r'}`, gripPadGeo, matBumper);
        grip.position.set(sx * (L.baseW * 0.5 + 0.004 * S), L.bumperH + L.baseH * 0.52, 0);
        cg.add(grip);
      }

      mountSurfaceDecal(`cone_${spec.id}_front_stencil`, baseMesh, matStencilDecal, [L.baseW * 0.62, L.baseH * 0.62], {
        face: '+z',
        surfaceOffset: 0.0045 * S,
        parent: cg
      });
      mountSurfaceDecal(`cone_${spec.id}_back_serial`, baseMesh, matSerialDecal, [L.baseW * 0.58, L.baseH * 0.58], {
        face: '-z',
        surfaceOffset: 0.0045 * S,
        parent: cg
      });
    }

    const coneBaseY = L.bumperH + L.baseH - 0.010 * S;
    const skirt = makeMesh(`cone_${spec.id}_skirt`, skirtGeo, matCone);
    skirt.position.set(0, coneBaseY, 0);
    cg.add(skirt);

    const body = markNamedPart(makeMesh(`cone_${spec.id}_body`, coneGeo, matCone));
    body.position.set(0, coneBaseY, 0);
    body.scale.set(1, spec.hScale, 1);
    cg.add(body);

    const bandLow = makeMesh(`cone_${spec.id}_band_low`, lowerBandGeo, matStripe);
    bandLow.position.set(0, coneBaseY, 0);
    bandLow.scale.set(1, spec.hScale, 1);
    cg.add(bandLow);

    const bandHigh = makeMesh(`cone_${spec.id}_band_high`, upperBandGeo, matStripe);
    bandHigh.position.set(0, coneBaseY, 0);
    bandHigh.scale.set(1, spec.hScale, 1);
    cg.add(bandHigh);

    const topY = coneBaseY + L.coneH * spec.hScale;
    const topCollar = makeMesh(`cone_${spec.id}_top_collar`, topCollarGeo, matRubber);
    topCollar.position.set(0, topY - 0.026 * S, 0);
    cg.add(topCollar);

    const topCap = makeMesh(`cone_${spec.id}_top_cap`, topCapGeo, matBumper);
    topCap.position.set(0, topY - 0.006 * S, 0);
    cg.add(topCap);

    coneGroups.push({ spec, group: cg, topY, coneBaseY });
  }

  baseGeo.dispose();
  bumperGeo.dispose();
  gripPadGeo.dispose();
  boltGeo.dispose();
  skirtGeo.dispose();
  coneGeo.dispose();
  lowerBandGeo.dispose();
  upperBandGeo.dispose();
  topCollarGeo.dispose();
  topCapGeo.dispose();

  const heroEntry = coneGroups[0];
  let heroTopY = heroEntry.topY + 0.012 * S;

  if (L.hasBeaconLamp) {
    const bBaseY = heroEntry.topY - 0.004 * S;
    const beaconMountGeo = makeLatheProfile([
      [0, 0],
      [L.rConeTop * 1.24, 0],
      [L.rConeTop * 1.28, 0.026 * S],
      [L.rBeacon * 1.06, 0.044 * S],
      [L.rBeacon * 1.02, 0.056 * S],
      [0, 0.056 * S]
    ], 20);
    const beaconMount = markNamedPart(makeMesh('beacon_mount_base', beaconMountGeo, matRubber));
    beaconMount.position.set(0, bBaseY, 0);
    heroEntry.group.add(beaconMount);
    beaconMountGeo.dispose();

    const beaconCoreGeo = makeLatheProfile([
      [0, 0],
      [L.rBeacon * 0.52, 0],
      [L.rBeacon * 0.56, L.beaconH * 0.45],
      [L.rBeacon * 0.32, L.beaconH * 0.72],
      [0, L.beaconH * 0.78]
    ], 16);
    const beaconCore = markNamedPart(makeMesh('beacon_emitter_core', beaconCoreGeo, matBeaconCore, false));
    beaconCore.position.set(0, bBaseY + 0.048 * S, 0);
    heroEntry.group.add(beaconCore);
    beaconCoreGeo.dispose();

    const beaconLensGeo = makeLatheProfile([
      [0, 0],
      [L.rBeacon, 0],
      [L.rBeacon * 0.98, L.beaconH * 0.58],
      [L.rBeacon * 0.78, L.beaconH * 0.88],
      [L.rBeacon * 0.35, L.beaconH],
      [0, L.beaconH * 1.02]
    ], 20);
    const beaconLens = markNamedPart(makeMesh('beacon_fresnel_lens', beaconLensGeo, matBeaconGlass, false));
    beaconLens.position.set(0, bBaseY + 0.046 * S, 0);
    heroEntry.group.add(beaconLens);
    beaconLensGeo.dispose();

    const guardRingGeo = new THREE.TorusGeometry(L.rBeacon * 1.06, 0.006 * S, 8, 20);
    const guardRing = makeMesh('beacon_guard_ring', guardRingGeo, matMetal);
    guardRing.rotation.x = Math.PI * 0.5;
    guardRing.position.set(0, bBaseY + 0.046 * S + L.beaconH * 0.54, 0);
    heroEntry.group.add(guardRing);
    guardRingGeo.dispose();

    const guardCapGeo = makeLatheProfile([
      [0, 0],
      [L.rBeacon * 0.52, 0],
      [L.rBeacon * 0.46, 0.012 * S],
      [0, 0.015 * S]
    ], 16);
    const guardCap = makeMesh('beacon_top_cap', guardCapGeo, matMetal);
    guardCap.position.set(0, bBaseY + 0.042 * S + L.beaconH, 0);
    heroEntry.group.add(guardCap);
    guardCapGeo.dispose();

    heroTopY = bBaseY + 0.057 * S + L.beaconH;
  }

  if (L.hasCautionBar && coneGroups.length >= 2) {
    const cA = coneGroups[0];
    const cB = coneGroups[1];
    const yBar = Math.min(cA.topY, cB.topY) - 0.075 * S;
    const rNeck = evalConeRadius((yBar - cA.coneBaseY) / cA.spec.hScale) + 0.012 * S;
    const clipRingGeo = new THREE.TorusGeometry(rNeck, 0.014 * S, 8, 20);

    for (const [idx, entry] of [cA, cB].entries()) {
      const clipRing = makeMesh(`caution_bar_ring_${idx + 1}`, clipRingGeo, matRubber);
      clipRing.rotation.x = Math.PI * 0.5;
      clipRing.position.set(entry.spec.x, yBar, entry.spec.z);
      animGroup.add(clipRing);
    }
    clipRingGeo.dispose();

    const pA = [cA.spec.x, yBar, cA.spec.z];
    const pB = [cB.spec.x, yBar, cB.spec.z];
    const barMesh = markNamedPart(makeStrutBetween('caution_bar_pole', pA, pB, L.rBar, matCone, {
      embed: 0.01 * S,
      radialSeg: 14,
      parent: animGroup
    }));

    const dx = pB[0] - pA[0];
    const dz = pB[2] - pA[2];
    const span = Math.hypot(dx, dz);
    const yawBar = Math.atan2(dx, dz);
    const sleeveGeo = new THREE.CylinderGeometry(L.rBar + 0.0045 * S, L.rBar + 0.0045 * S, span * 0.11, 14);
    for (const [si, t] of [0.22, 0.41, 0.59, 0.78].entries()) {
      const sleeve = makeMesh(`caution_bar_stripe_${si + 1}`, sleeveGeo, matStripe);
      sleeve.position.set(pA[0] + dx * t, yBar, pA[2] + dz * t);
      sleeve.rotation.set(Math.PI * 0.5, 0, -yawBar);
      animGroup.add(sleeve);
    }
    sleeveGeo.dispose();
    void barMesh;
  }

  addSocket('top_stack', heroEntry.group, [0, heroTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [heroEntry.spec.x + L.baseW * 0.72, 0, heroEntry.spec.z + L.baseW * 0.58], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  for (const [idx, entry] of coneGroups.entries()) {
    addAutoCollider(entry.group, {
      name: `col_safety_cone_${idx + 1}`,
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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