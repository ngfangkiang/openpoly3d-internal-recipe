// Asset: airport_tarmac_cones | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Airport tarmac safety cones with weighted rubber bases, retroreflective bands, solar strobe beacons & barrier straps
export const meta = {
  id: 'airport_tarmac_cones',
  name: 'Airport Tarmac Safety Cones',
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
  affordances: ['placeable_floor', 'safety_marker', 'illuminated_beacon', 'customizable_colorway'],
  sceneTags: ['airport', 'tarmac', 'aviation', 'safety_cone', 'signage', 'beacon', 'apron'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top of the primary airport cone for mounting strobe beacons, safety flags, or warning signs',
    slot_1: 'Left perimeter tie-off ring for linking retractable hazard tape or safety chains',
    slot_2: 'Right perimeter tie-off ring for linking retractable hazard tape or safety chains'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'icao_orange',
      options: ['icao_orange', 'apron_yellow', 'night_lime']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    coneHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.55,
      max: 1.05,
      step: 0.05
    },
    coneCount: {
      type: 'select',
      group: 'structure',
      default: 'trio',
      options: ['single', 'pair', 'trio']
    },
    hasStrobeBeacon: {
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
      label: 'Apron Trio with Beacons',
      values: { colorway: 'icao_orange', accentColor: '', coneHeight: 0.78, coneCount: 'trio', hasStrobeBeacon: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Single Compact Cone',
      values: { colorway: 'apron_yellow', accentColor: '', coneHeight: 0.55, coneCount: 'single', hasStrobeBeacon: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Runway Trio',
      values: { colorway: 'icao_orange', accentColor: '', coneHeight: 1.05, coneCount: 'trio', hasStrobeBeacon: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Apron Strobe Pair',
      values: { colorway: 'night_lime', accentColor: '#FF9E2C', coneHeight: 0.85, coneCount: 'pair', hasStrobeBeacon: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Twin Barricade Cones',
      values: { colorway: 'apron_yellow', accentColor: '#00E5FF', coneHeight: 0.72, coneCount: 'pair', hasStrobeBeacon: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'airport_wheel_chocks',
    'tarmac_marshalling_wands',
    'runway_edge_beacon',
    'apron_hazard_barricade'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['icao_orange', 'apron_yellow', 'night_lime'], 'icao_orange');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const coneHeight = clamp(options.coneHeight, 0.55, 1.05, 0.78);
  const coneCount = pick(options.coneCount, ['single', 'pair', 'trio'], 'trio');
  const hasStrobeBeacon = options.hasStrobeBeacon !== undefined ? Boolean(options.hasStrobeBeacon) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, coneHeight, coneCount, hasStrobeBeacon, nightMode, scale: scaleVal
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
    icao_orange:  { cone: '#F25C19', rubber: '#2A2F36', reflect: '#EEF5FB', strap: '#F2B81E', hardware: '#B4C0CC', darkMetal: '#3A414A', beacon: '#FF9E2C', plate: '#20252C' },
    apron_yellow: { cone: '#F2B81E', rubber: '#272C33', reflect: '#F4F8FC', strap: '#D93B2B', hardware: '#B8C4D0', darkMetal: '#363D46', beacon: '#FF5E1A', plate: '#1E232A' },
    night_lime:   { cone: '#9BE028', rubber: '#242930', reflect: '#F2F9FF', strap: '#FF8C1A', hardware: '#AEB9C6', darkMetal: '#333A43', beacon: '#00E5FF', plate: '#1B2026' }
  };
  const pal = PALETTES[colorway] || PALETTES.icao_orange;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const totalH = coneHeight * S;
  const footH = 0.014 * S;
  const baseSlabH = 0.044 * S;
  const plinthH = 0.030 * S;
  const baseHalf = 0.205 * S;
  const baseChamfer = 0.056 * S;
  const coneStartY = footH + baseSlabH + plinthH - 0.008 * S;
  const coneBodyH = Math.max(0.38 * S, totalH - coneStartY);
  const rConeBot = 0.142 * S;
  const rConeTop = 0.044 * S;
  const collarY = coneStartY + coneBodyH - 0.032 * S;
  const lugY = coneStartY + coneBodyH * 0.78;
  const beaconH = 0.135 * S;
  const pairSepX = 0.74 * S;

  const L = strictLayout({
    S, totalH, footH, baseSlabH, plinthH, baseHalf, baseChamfer,
    coneStartY, coneBodyH, rConeBot, rConeTop, collarY, lugY, beaconH, pairSepX
  });

  const matCone = makeMat('mat_cone_body', 'primary_surface', {
    color: pal.cone, roughness: 0.42, metalness: 0.04, clearcoat: 0.22, clearcoatRoughness: 0.34,
    weathering: roleProfile.weatheringPreset
  });
  const matRubber = makeMat('mat_cone_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber',
    weathering: roleProfile.weatheringPreset
  });
  const matReflect = makeMat('mat_cone_reflective', 'emissive_core', {
    color: pal.reflect, roughness: 0.24, metalness: 0.18,
    emissive: '#DCEEFF', emissiveIntensity: nightMode ? 0.65 : 0.08,
    dayEmissive: '#DCEEFF', dayEmissiveIntensity: 0.08,
    nightEmissive: '#DCEEFF', nightEmissiveIntensity: 0.65
  });
  const matHardware = makeMat('mat_cone_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matDarkMetal = makeMat('mat_cone_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matStrap = makeMat('mat_barrier_strap', 'cloth_accent', {
    color: pal.strap, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'cloth'
  });
  const matBeacon = makeMat('mat_strobe_lens', 'emissive_core', {
    color: beaconHex, roughness: 0.12, metalness: 0.10,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.icao_orange;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_cone_body) matByName.mat_cone_body.color.set(p.cone);
    if (matByName.mat_cone_rubber) matByName.mat_cone_rubber.color.set(p.rubber);
    if (matByName.mat_cone_reflective) {
      matByName.mat_cone_reflective.color.set(p.reflect);
      setDayEmissive(matByName.mat_cone_reflective, '#DCEEFF', 0.08);
      setNightEmissive(matByName.mat_cone_reflective, '#DCEEFF', 0.65);
    }
    if (matByName.mat_cone_hardware) matByName.mat_cone_hardware.color.set(p.hardware);
    if (matByName.mat_cone_dark_metal) matByName.mat_cone_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_barrier_strap) matByName.mat_barrier_strap.color.set(p.strap);
    if (matByName.mat_strobe_lens) {
      matByName.mat_strobe_lens.color.set(bHex);
      setDayEmissive(matByName.mat_strobe_lens, bHex, 0.22);
      setNightEmissive(matByName.mat_strobe_lens, bHex, 1.55);
    }
  });

  const matApronDecal = makeCanvasDecal('mat_apron_stencil_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B81E';
    for (let x = -h; x < w + h; x += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 14, 0);
      ctx2d.lineTo(x + 4, 22);
      ctx2d.lineTo(x - 10, 22);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#D8E2EC';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 26, w - 12, h - 32);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('APRON 04', w * 0.5, h * 0.64, w - 28);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.12 });

  const matSolarDecal = makeCanvasDecal('mat_solar_panel_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#182A44';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#527AA8';
    ctx2d.lineWidth = 3;
    for (let i = 1; i < 4; i++) {
      ctx2d.beginPath();
      ctx2d.moveTo((w * i) / 4, 8);
      ctx2d.lineTo((w * i) / 4, h - 8);
      ctx2d.stroke();
      ctx2d.beginPath();
      ctx2d.moveTo(8, (h * i) / 4);
      ctx2d.lineTo(w - 8, (h * i) / 4);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#9BB8D8';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
  }, { width: 128, height: 128, roughness: 0.22, metalness: 0.35 });

  // Shared parametric geometries for cone units
  const octPts = [
    [-L.baseHalf + L.baseChamfer, -L.baseHalf],
    [ L.baseHalf - L.baseChamfer, -L.baseHalf],
    [ L.baseHalf, -L.baseHalf + L.baseChamfer],
    [ L.baseHalf,  L.baseHalf - L.baseChamfer],
    [ L.baseHalf - L.baseChamfer,  L.baseHalf],
    [-L.baseHalf + L.baseChamfer,  L.baseHalf],
    [-L.baseHalf,  L.baseHalf - L.baseChamfer],
    [-L.baseHalf, -L.baseHalf + L.baseChamfer]
  ];
  const baseSlabGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.baseSlabH, 0.008 * S, {
    axis: 'y', cornerRadius: 0.014 * S, bevelSegments: 2
  }));
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.baseHalf * 1.56, L.plinthH, L.baseHalf * 1.56, 0.012 * S,
    { segments: 2, smoothness: 2.35, taper: 0.90 }
  ));
  const footPadGeo = makeRoundedBox(0.068 * S, L.footH + 0.006 * S, 0.068 * S, 0.006 * S, 1, 2.5);
  const boltGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(0.013 * S, 0.015 * S, 0.018 * S, 8));

  const flangeGeo = makeLatheProfile([
    [0, 0],
    [L.rConeBot + 0.022 * S, 0],
    [L.rConeBot + 0.020 * S, 0.016 * S],
    [L.rConeBot + 0.006 * S, 0.032 * S],
    [0, 0.032 * S]
  ], 20);

  const evalConeRadius = (t) => L.rConeBot + (L.rConeTop - L.rConeBot) * t;
  const coneBodyGeo = makeLatheProfile([
    [0, 0],
    [L.rConeBot + 0.004 * S, 0],
    [L.rConeBot, 0.020 * S],
    [evalConeRadius(0.5), L.coneBodyH * 0.5],
    [L.rConeTop + 0.003 * S, L.coneBodyH - 0.014 * S],
    [L.rConeTop, L.coneBodyH],
    [0, L.coneBodyH]
  ], 22);

  const makeBandGeo = (t0, t1, stepOut) => {
    const y0 = L.coneBodyH * t0;
    const y1 = L.coneBodyH * t1;
    const r0 = evalConeRadius(t0) + stepOut;
    const r1 = evalConeRadius(t1) + stepOut;
    return makeLatheProfile([
      [0, y0],
      [r0 - 0.002 * S, y0],
      [r0, y0 + 0.004 * S],
      [r1, y1 - 0.004 * S],
      [r1 - 0.002 * S, y1],
      [0, y1]
    ], 22);
  };
  const bandLowerGeo = makeBandGeo(0.28, 0.44, 0.005 * S);
  const bandUpperGeo = makeBandGeo(0.56, 0.72, 0.005 * S);

  const topCollarGeo = makeLatheProfile([
    [0, 0],
    [L.rConeTop + 0.012 * S, 0],
    [L.rConeTop + 0.015 * S, 0.018 * S],
    [L.rConeTop + 0.011 * S, 0.038 * S],
    [L.rConeTop - 0.004 * S, 0.044 * S],
    [0, 0.044 * S]
  ], 18);

  const lugBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.026 * S, 0.024 * S, 0.006 * S, 1, 2.6));
  const lugRingGeo = new THREE.TorusGeometry(0.018 * S, 0.005 * S, 8, 14);
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.056 * S, 0.014 * S, 0.005 * S, 1, 2.6));
  const rearTagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.038 * S, 0.012 * S, 0.004 * S, 1, 2.6));

  // Strobe beacon shared geometries
  const beaconMountGeo = makeLatheProfile([
    [0, 0],
    [L.rConeTop + 0.018 * S, 0],
    [L.rConeTop + 0.020 * S, 0.026 * S],
    [L.rConeTop + 0.008 * S, 0.040 * S],
    [0, 0.040 * S]
  ], 18);
  const beaconHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.048 * S, 0.118 * S, 0.012 * S, 2, 2.35));
  const beaconLensGeo = makeLatheProfile([
    [0, 0],
    [0.044 * S, 0],
    [0.046 * S, 0.022 * S],
    [0.043 * S, 0.046 * S],
    [0.036 * S, 0.068 * S],
    [0.022 * S, 0.076 * S],
    [0, 0.078 * S]
  ], 18);
  const solarCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.018 * S, 0.092 * S, 0.006 * S, 1, 2.6));
  const switchGeo = makeRoundedBox(0.016 * S, 0.012 * S, 0.016 * S, 0.003 * S, 1, 2.4);

  function buildConeUnit(prefix, posXZ, yawRad, opts = {}) {
    const withBeacon = Boolean(opts.withBeacon);
    const isHero = Boolean(opts.isHero);
    const unitGroup = makeGroup(`${prefix}_group`);
    unitGroup.position.set(posXZ[0], 0, posXZ[1]);
    unitGroup.rotation.y = yawRad;
    animGroup.add(unitGroup);

    const baseSlab = makeMesh(`${prefix}_base_slab`, baseSlabGeo, matRubber);
    baseSlab.position.set(0, L.footH + L.baseSlabH * 0.5, 0);
    unitGroup.add(baseSlab);
    if (isHero) markNamedPart(baseSlab);

    const plinth = makeMesh(`${prefix}_base_plinth`, plinthGeo, matRubber);
    plinth.position.set(0, L.footH + L.baseSlabH + L.plinthH * 0.5 - 0.004 * S, 0);
    unitGroup.add(plinth);

    const cornerOff = L.baseHalf - 0.046 * S;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const foot = makeMesh(`${prefix}_foot_${tag}`, footPadGeo, matDarkMetal);
        foot.position.set(sx * cornerOff, L.footH * 0.5, sz * cornerOff);
        unitGroup.add(foot);

        const bolt = makeMesh(`${prefix}_bolt_${tag}`, boltGeo, matHardware);
        bolt.position.set(sx * (L.baseHalf - 0.052 * S), L.footH + L.baseSlabH + 0.004 * S, sz * (L.baseHalf - 0.052 * S));
        unitGroup.add(bolt);
      }
    }

    const flange = makeMesh(`${prefix}_flange`, flangeGeo, matCone);
    flange.position.set(0, L.coneStartY - 0.006 * S, 0);
    unitGroup.add(flange);

    const coneBody = makeMesh(`${prefix}_body`, coneBodyGeo, matCone);
    coneBody.position.set(0, L.coneStartY, 0);
    unitGroup.add(coneBody);
    if (isHero) markNamedPart(coneBody);

    const bandLo = makeMesh(`${prefix}_reflect_low`, bandLowerGeo, matReflect, false);
    bandLo.position.set(0, L.coneStartY, 0);
    unitGroup.add(bandLo);

    const bandHi = makeMesh(`${prefix}_reflect_high`, bandUpperGeo, matReflect, false);
    bandHi.position.set(0, L.coneStartY, 0);
    unitGroup.add(bandHi);

    const collar = makeMesh(`${prefix}_top_collar`, topCollarGeo, matDarkMetal);
    collar.position.set(0, L.collarY, 0);
    unitGroup.add(collar);
    if (isHero) markNamedPart(collar);

    const rAtLug = evalConeRadius(0.78);
    const ringWorldAnchors = {};
    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const lug = makeMesh(`${prefix}_lug_${sideTag}`, lugBracketGeo, matDarkMetal);
      lug.position.set(sx * (rAtLug + 0.004 * S), L.lugY, 0);
      unitGroup.add(lug);

      const ring = makeMesh(`${prefix}_ring_${sideTag}`, lugRingGeo, matHardware);
      ring.rotation.y = Math.PI * 0.5;
      ring.position.set(sx * (rAtLug + 0.022 * S), L.lugY, 0);
      unitGroup.add(ring);

      const localAnchor = new THREE.Vector3(sx * (rAtLug + 0.022 * S), L.lugY, 0);
      localAnchor.applyAxisAngle(new THREE.Vector3(0, 1, 0), yawRad);
      localAnchor.x += posXZ[0];
      localAnchor.z += posXZ[1];
      ringWorldAnchors[sideTag] = [localAnchor.x, localAnchor.y, localAnchor.z];
    }

    const frontPlate = makeMesh(`${prefix}_front_plate`, plateGeo, matDarkMetal);
    frontPlate.position.set(0, L.footH + L.baseSlabH * 0.72, L.baseHalf - 0.006 * S);
    frontPlate.rotation.x = -0.22;
    unitGroup.add(frontPlate);
    if (isHero) {
      markNamedPart(frontPlate);
      mountSurfaceDecal(`${prefix}_apron_decal`, frontPlate, matApronDecal, [0.128 * S, 0.044 * S], {
        face: '+z',
        surfaceOffset: 0.0045 * S,
        parent: unitGroup
      });
    }

    const rearTag = makeMesh(`${prefix}_rear_tag`, rearTagGeo, matHardware);
    rearTag.position.set(0, L.footH + L.baseSlabH * 0.68, -(L.baseHalf - 0.006 * S));
    rearTag.rotation.x = 0.20;
    unitGroup.add(rearTag);

    let topY = L.collarY + 0.044 * S;
    if (withBeacon) {
      const mountY = L.collarY + 0.028 * S;
      const bMount = makeMesh(`${prefix}_beacon_mount`, beaconMountGeo, matDarkMetal);
      bMount.position.set(0, mountY, 0);
      unitGroup.add(bMount);

      const housingY = mountY + 0.056 * S;
      const bHousing = makeMesh(`${prefix}_beacon_housing`, beaconHousingGeo, matDarkMetal);
      bHousing.position.set(0, housingY, 0);
      unitGroup.add(bHousing);
      if (isHero) markNamedPart(bHousing);

      const bSwitch = makeMesh(`${prefix}_beacon_switch`, switchGeo, matCone);
      bSwitch.position.set(0.058 * S, housingY, 0.022 * S);
      unitGroup.add(bSwitch);

      const lensY = housingY + 0.020 * S;
      const bLens = makeMesh(`${prefix}_beacon_lens`, beaconLensGeo, matBeacon, false);
      bLens.position.set(0, lensY, 0);
      unitGroup.add(bLens);
      if (isHero) markNamedPart(bLens);

      const capY = lensY + 0.076 * S;
      const sCap = makeMesh(`${prefix}_solar_cap`, solarCapGeo, matDarkMetal);
      sCap.position.set(0, capY, 0);
      unitGroup.add(sCap);

      mountSurfaceDecal(`${prefix}_solar_decal`, sCap, matSolarDecal, [0.072 * S, 0.072 * S], {
        face: '+y',
        surfaceOffset: 0.0045 * S,
        parent: unitGroup
      });

      const cageR = 0.050 * S;
      for (let ci = 0; ci < 4; ci++) {
        const ang = (ci * Math.PI) * 0.5 + Math.PI * 0.25;
        const cx = Math.cos(ang) * cageR;
        const cz = Math.sin(ang) * cageR;
        makeStrutBetween(
          `${prefix}_beacon_guard_${ci + 1}`,
          [cx, housingY + 0.016 * S, cz],
          [cx * 0.86, capY, cz * 0.86],
          0.005 * S,
          matHardware,
          { embed: 0.008 * S, radialSeg: 6, parent: unitGroup }
        );
      }
      topY = capY + 0.010 * S;
    }

    return { unitGroup, ringWorldAnchors, topY };
  }

  function addHazardStrapBetween(name, pA, pB, sagMeters) {
    const pts = [];
    const steps = 8;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const x = pA[0] + (pB[0] - pA[0]) * t;
      const z = pA[2] + (pB[2] - pA[2]) * t;
      const sag = Math.sin(t * Math.PI) * sagMeters;
      const y = pA[1] + (pB[1] - pA[1]) * t - sag;
      pts.push([x, y, z]);
    }
    const strapGeo = makeTaperedTube(pts, 0.018 * S, 16, 6, {
      profile: 'strap', aspect: 0.24, normalHint: [0, 1, 0], capEnds: true
    });
    const strapMesh = makeMesh(name, strapGeo, matStrap);
    animGroup.add(strapMesh);
    strapGeo.dispose();

    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.032 * S, 0.032 * S, 0.006 * S, 1, 2.5));
    const clipA = makeMesh(`${name}_clip_a`, clipGeo, matDarkMetal);
    clipA.position.set(pA[0], pA[1], pA[2]);
    animGroup.add(clipA);
    const clipB = makeMesh(`${name}_clip_b`, clipGeo, matDarkMetal);
    clipB.position.set(pB[0], pB[1], pB[2]);
    animGroup.add(clipB);
    clipGeo.dispose();
  }

  let heroUnit = null;
  let leftSocketPos = [-(L.rConeBot * 0.55 + 0.02 * S), L.lugY, 0];
  let rightSocketPos = [L.rConeBot * 0.55 + 0.02 * S, L.lugY, 0];

  if (coneCount === 'single') {
    heroUnit = buildConeUnit('cone_main', [0, 0], 0, { withBeacon: hasStrobeBeacon, isHero: true });
    leftSocketPos = heroUnit.ringWorldAnchors.l;
    rightSocketPos = heroUnit.ringWorldAnchors.r;
  } else if (coneCount === 'pair') {
    const yawL = (rand() - 0.5) * 0.08;
    const yawR = (rand() - 0.5) * 0.08;
    const coneL = buildConeUnit('cone_main', [-L.pairSepX * 0.5, 0], yawL, { withBeacon: hasStrobeBeacon, isHero: true });
    const coneR = buildConeUnit('cone_sec', [L.pairSepX * 0.5, 0], yawR, { withBeacon: hasStrobeBeacon, isHero: false });
    heroUnit = coneL;
    addHazardStrapBetween('hazard_strap_front', coneL.ringWorldAnchors.l, coneR.ringWorldAnchors.r, 0.055 * S);
    leftSocketPos = coneL.ringWorldAnchors.r;
    rightSocketPos = coneR.ringWorldAnchors.l;
  } else {
    const yaw1 = 0.06 + (rand() - 0.5) * 0.06;
    const yaw2 = -0.08 + (rand() - 0.5) * 0.06;
    const yaw3 = 0.22 + (rand() - 0.5) * 0.08;
    const cone1 = buildConeUnit('cone_main', [-0.36 * S, 0.20 * S], yaw1, { withBeacon: hasStrobeBeacon, isHero: true });
    const cone2 = buildConeUnit('cone_right', [0.36 * S, 0.18 * S], yaw2, { withBeacon: hasStrobeBeacon, isHero: false });
    const cone3 = buildConeUnit('cone_rear', [0.03 * S, -0.44 * S], yaw3, { withBeacon: false, isHero: false });
    heroUnit = cone1;
    addHazardStrapBetween('hazard_strap_front', cone1.ringWorldAnchors.l, cone2.ringWorldAnchors.r, 0.052 * S);
    addHazardStrapBetween('hazard_strap_side', cone2.ringWorldAnchors.l, cone3.ringWorldAnchors.l, 0.048 * S);
    leftSocketPos = cone1.ringWorldAnchors.r;
    rightSocketPos = cone3.ringWorldAnchors.r;
  }

  baseSlabGeo.dispose();
  plinthGeo.dispose();
  footPadGeo.dispose();
  boltGeo.dispose();
  flangeGeo.dispose();
  coneBodyGeo.dispose();
  bandLowerGeo.dispose();
  bandUpperGeo.dispose();
  topCollarGeo.dispose();
  lugBracketGeo.dispose();
  lugRingGeo.dispose();
  plateGeo.dispose();
  rearTagGeo.dispose();
  beaconMountGeo.dispose();
  beaconHousingGeo.dispose();
  beaconLensGeo.dispose();
  solarCapGeo.dispose();
  switchGeo.dispose();

  addSocket('top_stack', heroUnit.unitGroup, [0, heroUnit.topY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, leftSocketPos, [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_2', animGroup, rightSocketPos, [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_airport_cones_bounds',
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