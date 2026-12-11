// Asset: tangled_overhead_powerlines | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Urban utility pole with tangled catenary powerlines, telecom coils, transformer & cobra streetlamp.

export const meta = {
  id: 'tangled_overhead_powerlines',
  name: 'Tangled Overhead Powerlines',
  pack: 'lighting_lamps',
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
  affordances: ['placeable_floor', 'night_luminaire', 'overhead_cable_anchor', 'customizable_colorway'],
  sceneTags: ['urban', 'powerlines', 'utility_pole', 'streetlamp', 'cables', 'cyberpunk', 'alley'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Base street-level anchor in front of the concrete plinth',
    wall_mount: 'Front pole mounting point below the hazard placard for flyers or small props',
    top_stack: 'Crown tip above the lightning arrester for perched birds or beacon VFX',
    snap_left: 'Left overhead cable span termination point for chaining adjacent poles',
    snap_right: 'Right overhead cable span termination point for chaining adjacent poles'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'urban_concrete',
      options: ['urban_concrete', 'timber_alley', 'cyber_neon']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    poleHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.8,
      min: 3.0,
      max: 4.6,
      step: 0.2
    },
    cableDensity: {
      type: 'select',
      group: 'structure',
      default: 'tangled',
      options: ['light', 'tangled', 'overload']
    },
    hasTransformer: {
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
      label: 'Tangled Urban Utility Pole',
      values: { colorway: 'urban_concrete', accentColor: '', poleHeight: 3.8, cableDensity: 'tangled', hasTransformer: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Light Timber Alley Pole',
      values: { colorway: 'timber_alley', accentColor: '', poleHeight: 3.0, cableDensity: 'light', hasTransformer: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Overloaded Grid Mast',
      values: { colorway: 'urban_concrete', accentColor: '#FF9E2C', poleHeight: 4.6, cableDensity: 'overload', hasTransformer: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Neon Alley Grid',
      values: { colorway: 'cyber_neon', accentColor: '#00E5FF', poleHeight: 4.0, cableDensity: 'overload', hasTransformer: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Timber Telecom Relay',
      values: { colorway: 'timber_alley', accentColor: '#FF9E2C', poleHeight: 3.6, cableDensity: 'tangled', hasTransformer: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'street_junction_cabinet',
    'alley_neon_signboard',
    'overhead_transformer_bay',
    'retro_payphone_booth'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['urban_concrete', 'timber_alley', 'cyber_neon'], 'urban_concrete');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const poleHeight = clamp(options.poleHeight, 3.0, 4.6, 3.8);
  const cableDensity = pick(options.cableDensity, ['light', 'tangled', 'overload'], 'tangled');
  const hasTransformer = options.hasTransformer !== undefined ? Boolean(options.hasTransformer) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, poleHeight, cableDensity, hasTransformer, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    urban_concrete: {
      pole: '#8D939B', plinth: '#6E747C', iron: '#3A414A', steel: '#A8B4C0',
      trans: '#5A6470', cableA: '#262B32', cableB: '#3A4048', porcelain: '#DCE8EE',
      accent: '#E5A93B', lamp: '#FFE4A3', beacon: '#FF5252'
    },
    timber_alley: {
      pole: '#7D5838', plinth: '#767B82', iron: '#383E46', steel: '#9AA4AE',
      trans: '#4E5A54', cableA: '#22262C', cableB: '#3E362E', porcelain: '#E6F0EC',
      accent: '#E07A35', lamp: '#FFB84D', beacon: '#FF6B35'
    },
    cyber_neon: {
      pole: '#565F6E', plinth: '#424954', iron: '#2A303A', steel: '#8B9BB0',
      trans: '#3C4656', cableA: '#1E222A', cableB: '#323A4A', porcelain: '#CFE4F2',
      accent: '#00E5FF', lamp: '#7CEEFF', beacon: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.urban_concrete;
  const lampHex = resolveHex(accentColor, pal.lamp);
  const accentHex = resolveHex(accentColor, pal.accent);
  const beaconHex = pal.beacon;

  const S = scaleVal;
  const poleH = poleHeight * S;
  const plinthH = 0.24 * S;
  const rPlinth = 0.27 * S;
  const rPoleBot = 0.132 * S;
  const rPoleTop = 0.084 * S;
  const rPoleMid = (rPoleBot + rPoleTop) * 0.5;
  const upperArmY = poleH - 0.30 * S;
  const lowerArmY = poleH - 0.72 * S;
  const upperArmW = 1.48 * S;
  const lowerArmW = 1.24 * S;
  const armH = 0.095 * S;
  const armD = 0.095 * S;
  const armZ = rPoleTop + armD * 0.5 - 0.018 * S;
  const insH = 0.115 * S;
  const rIns = 0.036 * S;
  const rackY = poleH * 0.66;
  const transY = poleH * 0.56;
  const rTrans = 0.19 * S;
  const transH = 0.54 * S;
  const transX = -(rPoleMid + rTrans + 0.10 * S);
  const lampMountY = poleH * 0.77;
  const boxY = Math.min(1.36 * S, poleH * 0.40);
  const signY = boxY + 0.56 * S;
  const spanHalf = 1.38 * S;

  const L = strictLayout({
    S, poleH, plinthH, rPlinth, rPoleBot, rPoleTop, rPoleMid,
    upperArmY, lowerArmY, upperArmW, lowerArmW, armH, armD, armZ,
    insH, rIns, rackY, transY, rTrans, transH, transX,
    lampMountY, boxY, signY, spanHalf
  });

  const poleSlot = colorway === 'timber_alley' ? 'wood_natural' : 'stone_mineral';
  const poleMicro = colorway === 'timber_alley' ? 'wood' : 'stone';
  const matPole = makeMat('mat_pole_shaft', poleSlot, {
    color: pal.pole, roughness: 0.85, metalness: 0.02,
    microTexture: true, microKind: poleMicro, weathering: roleProfile.weatheringPreset
  });
  const matPlinth = makeMat('mat_pole_plinth', 'stone_mineral', {
    color: pal.plinth, roughness: 0.90, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matIron = makeMat('mat_pole_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matSteel = makeMat('mat_pole_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.90
  });
  const matTrans = makeMat('mat_transformer_body', 'primary_surface', {
    color: pal.trans, roughness: 0.42, metalness: 0.46, hdrMetalness: 0.76,
    microTexture: true, microKind: 'panel_lines'
  });
  const matCableA = makeMat('mat_cable_primary', 'secondary_trim', {
    color: pal.cableA, roughness: 0.66, metalness: 0.05,
    microTexture: true, microKind: 'rubber'
  });
  const matCableB = makeMat('mat_cable_telecom', 'secondary_trim', {
    color: pal.cableB, roughness: 0.60, metalness: 0.06,
    microTexture: true, microKind: 'rubber'
  });
  const matPorcelain = makeMat('mat_insulator_porcelain', 'primary_surface', {
    color: pal.porcelain, roughness: 0.14, metalness: 0.08
  });
  const matAccent = makeMat('mat_hazard_accent', 'cloth_accent', {
    color: accentHex, roughness: 0.44, metalness: 0.10
  });
  const matGlass = makeMat('mat_lamp_glass', 'glass_clear', {
    color: '#B8E4FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matLampGlow = makeMat('mat_lamp_glow', 'emissive_core', {
    color: lampHex, roughness: 0.14, metalness: 0.08,
    emissive: lampHex, emissiveIntensity: nightMode ? 1.65 : 0.16,
    dayEmissive: lampHex, dayEmissiveIntensity: 0.16,
    nightEmissive: lampHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matBeaconGlow = makeMat('mat_beacon_glow', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.08,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.18,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.45
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.urban_concrete;
    const lHex = rHex(applied.accentColor, p.lamp);
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_pole_shaft) matByName.mat_pole_shaft.color.set(p.pole);
    if (matByName.mat_pole_plinth) matByName.mat_pole_plinth.color.set(p.plinth);
    if (matByName.mat_pole_iron) matByName.mat_pole_iron.color.set(p.iron);
    if (matByName.mat_pole_steel) matByName.mat_pole_steel.color.set(p.steel);
    if (matByName.mat_transformer_body) matByName.mat_transformer_body.color.set(p.trans);
    if (matByName.mat_cable_primary) matByName.mat_cable_primary.color.set(p.cableA);
    if (matByName.mat_cable_telecom) matByName.mat_cable_telecom.color.set(p.cableB);
    if (matByName.mat_insulator_porcelain) matByName.mat_insulator_porcelain.color.set(p.porcelain);
    if (matByName.mat_hazard_accent) matByName.mat_hazard_accent.color.set(aHex);
    if (matByName.mat_lamp_glow) {
      matByName.mat_lamp_glow.color.set(lHex);
      setDayEmissive(matByName.mat_lamp_glow, lHex, 0.16);
      setNightEmissive(matByName.mat_lamp_glow, lHex, 1.65);
    }
    if (matByName.mat_beacon_glow) {
      matByName.mat_beacon_glow.color.set(p.beacon);
      setDayEmissive(matByName.mat_beacon_glow, p.beacon, 0.18);
      setNightEmissive(matByName.mat_beacon_glow, p.beacon, 1.45);
    }
  });

  const evalPoleRadius = (y) => {
    const t = Math.max(0, Math.min(1, y / L.poleH));
    return L.rPoleBot + (L.rPoleTop - L.rPoleBot) * t;
  };

  // 1. Concrete Plinth, Anchor Flange & Bolts
  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth * 0.96, L.plinthH * 0.65],
    [L.rPlinth * 0.80, L.plinthH],
    [0, L.plinthH]
  ], 10));
  const plinthMesh = markNamedPart(makeMesh('pole_base_plinth', plinthGeo, matPlinth));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthH - 0.015 * S],
    [L.rPoleBot + 0.052 * S, L.plinthH - 0.015 * S],
    [L.rPoleBot + 0.048 * S, L.plinthH + 0.036 * S],
    [L.rPoleBot + 0.014 * S, L.plinthH + 0.072 * S],
    [0, L.plinthH + 0.072 * S]
  ], 12));
  const flangeMesh = makeMesh('pole_base_flange', flangeGeo, matIron);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.016 * S, 0.018 * S, 0.032 * S, 6);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) / 2 + Math.PI / 4;
    const rBolt = L.rPoleBot + 0.032 * S;
    const bolt = makeMesh(`pole_anchor_bolt_${i + 1}`, boltGeo, matSteel);
    bolt.position.set(Math.cos(ang) * rBolt, L.plinthH + 0.046 * S, Math.sin(ang) * rBolt);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // 2. Main Tapered Utility Pole Shaft & Top Finial Beacon
  const poleGeo = makeLatheProfile([
    [0, L.plinthH - 0.04 * S],
    [L.rPoleBot, L.plinthH - 0.04 * S],
    [L.rPoleBot * 0.94, L.poleH * 0.25],
    [L.rPoleMid, L.poleH * 0.55],
    [L.rPoleTop * 1.04, L.poleH * 0.88],
    [L.rPoleTop, L.poleH - 0.02 * S],
    [L.rPoleTop * 0.85, L.poleH + 0.01 * S],
    [0, L.poleH + 0.018 * S]
  ], 14);
  const poleShaft = markNamedPart(makeMesh('utility_pole_shaft', poleGeo, matPole));
  animGroup.add(poleShaft);
  poleGeo.dispose();

  const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.poleH - 0.02 * S],
    [L.rPoleTop + 0.018 * S, L.poleH - 0.02 * S],
    [L.rPoleTop + 0.014 * S, L.poleH + 0.032 * S],
    [0.032 * S, L.poleH + 0.056 * S],
    [0, L.poleH + 0.056 * S]
  ], 12));
  animGroup.add(makeMesh('pole_crown_cap', capGeo, matIron));
  capGeo.dispose();

  const beaconGeo = makeLatheProfile([
    [0, L.poleH + 0.048 * S],
    [0.030 * S, L.poleH + 0.050 * S],
    [0.034 * S, L.poleH + 0.095 * S],
    [0.022 * S, L.poleH + 0.132 * S],
    [0, L.poleH + 0.142 * S]
  ], 10);
  const beaconMesh = markNamedPart(makeMesh('beacon_core', beaconGeo, matBeaconGlow, false));
  animGroup.add(beaconMesh);
  beaconGeo.dispose();

  // 3. Upper & Lower Crossarms, Clamps, V-Braces & Ceramic Insulators
  const insGeo = makeLatheProfile([
    [0, -0.016 * S],
    [0.018 * S, -0.016 * S],
    [0.018 * S, 0.020 * S],
    [L.rIns * 1.08, 0.032 * S],
    [L.rIns * 0.62, 0.052 * S],
    [L.rIns * 0.98, 0.072 * S],
    [L.rIns * 0.56, 0.092 * S],
    [L.rIns * 0.78, L.insH - 0.012 * S],
    [L.rIns * 0.45, L.insH],
    [0, L.insH + 0.004 * S]
  ], 10);

  const upperArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.upperArmW, L.armH, L.armD, 0.016 * S, 2, 2.4));
  const upperArm = markNamedPart(makeMesh('crossarm_upper', upperArmGeo, matIron));
  upperArm.position.set(0, L.upperArmY, L.armZ);
  animGroup.add(upperArm);
  upperArmGeo.dispose();

  const lowerArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lowerArmW, L.armH * 0.92, L.armD * 0.92, 0.015 * S, 2, 2.4));
  const lowerArm = markNamedPart(makeMesh('crossarm_lower', lowerArmGeo, matIron));
  lowerArm.position.set(0, L.lowerArmY, L.armZ);
  animGroup.add(lowerArm);
  lowerArmGeo.dispose();

  const buildCrossarmHardware = (armTag, armY, armW) => {
    const rAtArm = evalPoleRadius(armY);
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(rAtArm * 2 + 0.044 * S, L.armH + 0.028 * S, rAtArm * 2 + 0.048 * S, 0.012 * S, 1, 2.6));
    const clampMesh = makeMesh(`crossarm_clamp_${armTag}`, clampGeo, matSteel);
    clampMesh.position.set(0, armY, 0.008 * S);
    animGroup.add(clampMesh);
    clampGeo.dispose();

    const braceDropY = armY - 0.30 * S;
    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `crossarm_brace_${armTag}_${sx > 0 ? 'l' : 'r'}`,
        [sx * (rAtArm * 0.6), braceDropY, L.armZ * 0.45],
        [sx * (armW * 0.34), armY - L.armH * 0.35, L.armZ],
        [0.015 * S, 0.015 * S],
        matSteel,
        { embed: 0.024 * S, radialSeg: 6, parent: animGroup }
      );
    }

    const xSlots = [-0.44, -0.20, 0.20, 0.44].map((f) => f * armW);
    const anchors = [];
    for (let i = 0; i < xSlots.length; i++) {
      const ix = xSlots[i];
      const ins = makeMesh(`insulator_${armTag}_${i + 1}`, insGeo, matPorcelain);
      ins.position.set(ix, armY + L.armH * 0.5, L.armZ);
      animGroup.add(ins);
      anchors.push([ix, armY + L.armH * 0.5 + L.insH * 0.72, L.armZ]);
    }
    return anchors;
  };

  const upperAnchors = buildCrossarmHardware('upper', L.upperArmY, L.upperArmW);
  const lowerAnchors = buildCrossarmHardware('lower', L.lowerArmY, L.lowerArmW);
  insGeo.dispose();

  // 4. Secondary Telecom Spool Rack (Mid-Upper Pole)
  const rAtRack = evalPoleRadius(L.rackY);
  const rackZ = rAtRack + 0.045 * S;
  const rackBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.44 * S, 0.068 * S, 0.010 * S, 1, 2.5));
  const rackBar = markNamedPart(makeMesh('telecom_rack_bar', rackBarGeo, matSteel));
  rackBar.position.set(0, L.rackY, rackZ - 0.012 * S);
  animGroup.add(rackBar);
  rackBarGeo.dispose();

  const rackClampGeo = bakeConvexEdgeHighlight(makeRoundedBox(rAtRack * 2 + 0.036 * S, 0.042 * S, rAtRack * 2 + 0.036 * S, 0.008 * S, 1, 2.6));
  for (const [ci, cyOff] of [[1, 0.16 * S], [2, -0.16 * S]]) {
    const rc = makeMesh(`telecom_rack_clamp_${ci}`, rackClampGeo, matIron);
    rc.position.set(0, L.rackY + cyOff, 0);
    animGroup.add(rc);
  }
  rackClampGeo.dispose();

  const spoolGeo = makeLatheProfile([
    [0, -0.026 * S],
    [0.030 * S, -0.026 * S],
    [0.018 * S, 0],
    [0.030 * S, 0.026 * S],
    [0, 0.026 * S]
  ], 10);
  const rackAnchors = [];
  for (const [si, syOff] of [[1, 0.14 * S], [2, 0], [3, -0.14 * S]]) {
    const spool = makeMesh(`telecom_spool_${si}`, spoolGeo, matPorcelain);
    spool.position.set(0, L.rackY + syOff, rackZ + 0.032 * S);
    animGroup.add(spool);
    makeStrutBetween(
      `telecom_spool_pin_${si}`,
      [0, L.rackY + syOff, rackZ - 0.01 * S],
      [0, L.rackY + syOff, rackZ + 0.032 * S],
      0.010 * S, matIron, { embed: 0.016 * S, radialSeg: 6, parent: animGroup }
    );
    rackAnchors.push([0, L.rackY + syOff, rackZ + 0.032 * S]);
  }
  spoolGeo.dispose();

  // 5. Optional Side-Mounted Oil Transformer Drum (-X Hero Asymmetry)
  if (hasTransformer) {
    const rAtTrans = evalPoleRadius(L.transY);
    const transDrumGeo = makeLatheProfile([
      [0, -L.transH * 0.5],
      [L.rTrans * 0.94, -L.transH * 0.5],
      [L.rTrans, -L.transH * 0.44],
      [L.rTrans, L.transH * 0.42],
      [L.rTrans * 1.07, L.transH * 0.44],
      [L.rTrans * 1.07, L.transH * 0.50],
      [L.rTrans * 0.88, L.transH * 0.54],
      [0, L.transH * 0.55]
    ], 14);
    const transDrum = markNamedPart(makeMesh('transformer_drum', transDrumGeo, matTrans));
    transDrum.position.set(L.transX, L.transY, 0);
    animGroup.add(transDrum);
    transDrumGeo.dispose();

    const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, L.transH * 0.66, 0.064 * S, 0.008 * S, 1, 2.5));
    for (let fi = 0; fi < 4; fi++) {
      const ang = (fi * Math.PI) / 2 + Math.PI / 4;
      const fin = makeMesh(`transformer_fin_${fi + 1}`, finGeo, matIron);
      fin.position.set(
        L.transX + Math.cos(ang) * (L.rTrans + 0.012 * S),
        L.transY - 0.02 * S,
        Math.sin(ang) * (L.rTrans + 0.012 * S)
      );
      fin.rotation.y = -ang;
      animGroup.add(fin);
    }
    finGeo.dispose();

    for (const [bi, byOff] of [[1, 0.16 * S], [2, -0.16 * S]]) {
      makeStrutBetween(
        `transformer_bracket_${bi}`,
        [-rAtTrans + 0.02 * S, L.transY + byOff, 0],
        [L.transX + L.rTrans - 0.02 * S, L.transY + byOff, 0],
        0.024 * S, matIron, { embed: 0.03 * S, radialSeg: 6, parent: animGroup }
      );
    }

    const bushGeo = makeLatheProfile([
      [0, -0.02 * S],
      [0.022 * S, -0.02 * S],
      [0.032 * S, 0.02 * S],
      [0.020 * S, 0.045 * S],
      [0.030 * S, 0.070 * S],
      [0.016 * S, 0.105 * S],
      [0, 0.115 * S]
    ], 8);
    const bushTopY = L.transY + L.transH * 0.52;
    for (let bi = 0; bi < 2; bi++) {
      const bz = (bi === 0 ? -0.065 : 0.065) * S;
      const bx = L.transX + 0.02 * S;
      const bush = makeMesh(`transformer_bushing_${bi + 1}`, bushGeo, matPorcelain);
      bush.position.set(bx, bushTopY, bz);
      animGroup.add(bush);

      const targetIns = lowerAnchors[bi];
      const feederPts = [
        [bx, bushTopY + 0.095 * S, bz],
        [(bx + targetIns[0]) * 0.5 - 0.06 * S, (bushTopY + targetIns[1]) * 0.5 + 0.08 * S, (bz + targetIns[2]) * 0.5 + 0.04 * S],
        targetIns
      ];
      const feederGeo = makeTaperedTube(feederPts, 0.012 * S, 12, 6, { capEnds: true });
      animGroup.add(makeMesh(`transformer_feeder_${bi + 1}`, feederGeo, matCableA));
      feederGeo.dispose();
    }
    bushGeo.dispose();
  }

  // 6. Cantilevered Cobra-Head Streetlamp (+X / +Z Side)
  const rAtLamp = evalPoleRadius(L.lampMountY);
  const lampTipX = 0.62 * S;
  const lampTipY = L.lampMountY + 0.24 * S;
  const lampTipZ = 0.24 * S;
  const lampArmPts = [
    [rAtLamp * 0.55, L.lampMountY, 0.02 * S],
    [rAtLamp + 0.22 * S, L.lampMountY + 0.16 * S, 0.11 * S],
    [lampTipX - 0.14 * S, lampTipY + 0.03 * S, lampTipZ - 0.04 * S],
    [lampTipX, lampTipY, lampTipZ]
  ];
  const lampArmGeo = makeTaperedTube(lampArmPts, [0.026 * S, 0.022 * S, 0.019 * S, 0.018 * S], 14, 8, { capEnds: true });
  const lampArm = markNamedPart(makeMesh('streetlamp_arm', lampArmGeo, matSteel));
  animGroup.add(lampArm);
  lampArmGeo.dispose();

  makeStrutBetween(
    'streetlamp_gusset',
    [rAtLamp * 0.65, L.lampMountY - 0.18 * S, 0.02 * S],
    [rAtLamp + 0.20 * S, L.lampMountY + 0.12 * S, 0.10 * S],
    0.012 * S, matIron, { embed: 0.022 * S, radialSeg: 6, parent: animGroup }
  );

  const lampYaw = -Math.atan2(lampTipZ, lampTipX);
  const lampHoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.088 * S, 0.17 * S, 0.026 * S, 2, 2.3, 0.84));
  const lampHood = markNamedPart(makeMesh('streetlamp_hood', lampHoodGeo, matSteel));
  lampHood.position.set(lampTipX + 0.08 * S, lampTipY - 0.008 * S, lampTipZ + 0.03 * S);
  lampHood.rotation.y = lampYaw;
  animGroup.add(lampHood);
  lampHoodGeo.dispose();

  const lampGlowGeo = makeRoundedBox(0.22 * S, 0.030 * S, 0.115 * S, 0.010 * S, 1, 2.4);
  const lampGlow = markNamedPart(makeMesh('streetlamp_emitter', lampGlowGeo, matLampGlow, false));
  lampGlow.position.set(lampTipX + 0.09 * S, lampTipY - 0.048 * S, lampTipZ + 0.034 * S);
  lampGlow.rotation.y = lampYaw;
  animGroup.add(lampGlow);
  lampGlowGeo.dispose();

  const lampGlassGeo = makeRoundedBox(0.24 * S, 0.034 * S, 0.132 * S, 0.014 * S, 1, 2.2);
  const lampGlass = makeMesh('streetlamp_lens', lampGlassGeo, matGlass, false);
  lampGlass.position.set(lampTipX + 0.09 * S, lampTipY - 0.058 * S, lampTipZ + 0.034 * S);
  lampGlass.rotation.y = lampYaw;
  animGroup.add(lampGlass);
  lampGlassGeo.dispose();

  // 7. Front Junction Cabinet, Meter Screen Decal, Conduit & Hazard Placard
  const rAtBox = evalPoleRadius(L.boxY);
  const boxW = 0.24 * S;
  const boxH = 0.34 * S;
  const boxD = 0.14 * S;
  const boxZ = rAtBox + boxD * 0.5 - 0.018 * S;
  const boxGeo = makeRecessedPanel(boxW, boxH, boxD, 0.028 * S, 0.032 * S, 0.010 * S, { upAxis: '+z' });
  const boxMesh = markNamedPart(makeMesh('junction_cabinet', boxGeo, matTrans));
  boxMesh.position.set(0, L.boxY, boxZ);
  animGroup.add(boxMesh);
  boxGeo.dispose();

  const matMeterDecal = makeCanvasDecal('mat_junction_meter_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#18242C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#4B6B7C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#0D3B46';
    ctx2d.fillRect(24, 28, w - 48, 72);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('240V AC', w * 0.5, 64, w - 64);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillRect(28, 122, 54, 42);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(w - 82, 122, 54, 42);
    ctx2d.fillStyle = '#DCE8EE';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('GRID-04', w * 0.5, h - 30, w - 48);
  }, { width: 256, height: 256, roughness: 0.22, metalness: 0.12, transparent: false });

  mountSurfaceDecal('junction_meter_screen', boxMesh, matMeterDecal, [boxW - 0.068 * S, boxH - 0.072 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.032 * S,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Vertical Riser Conduit running along +X/+Z flank from plinth -> cabinet -> telecom rack
  const conduitX = rAtBox * 0.72;
  const conduitZ = rAtBox * 0.72;
  const conduitPts = [
    [conduitX, L.plinthH - 0.02 * S, conduitZ],
    [conduitX, L.boxY, conduitZ + 0.02 * S],
    [conduitX * 0.85, L.rackY - 0.16 * S, rackZ - 0.01 * S],
    [0.02 * S, L.rackY - 0.10 * S, rackZ + 0.01 * S]
  ];
  const conduitGeo = makeTaperedTube(conduitPts, 0.018 * S, 16, 8, { capEnds: true });
  animGroup.add(makeMesh('riser_conduit_pipe', conduitGeo, matIron));
  conduitGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.024 * S, 0.052 * S, 0.006 * S, 1, 2.5));
  for (let ci = 0; ci < 3; ci++) {
    const cy = L.plinthH + 0.45 * S + ci * 0.62 * S;
    if (cy < L.rackY - 0.25 * S) {
      const strap = makeMesh(`conduit_strap_${ci + 1}`, strapGeo, matSteel);
      strap.position.set(conduitX * 0.92, cy, conduitZ * 0.92);
      animGroup.add(strap);
    }
  }
  strapGeo.dispose();

  // Hazard Placard Plate + High-Voltage Canvas Decal
  const rAtSign = evalPoleRadius(L.signY);
  const signW = 0.23 * S;
  const signH = 0.28 * S;
  const signPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(signW, signH, 0.028 * S, 0.008 * S, 1, 2.6));
  const signPlate = markNamedPart(makeMesh('hazard_sign_plate', signPlateGeo, matIron));
  signPlate.position.set(0, L.signY, rAtSign + 0.006 * S);
  animGroup.add(signPlate);
  signPlateGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_hazard_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E222A';
    ctx2d.lineWidth = 14;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#1E222A';
    ctx2d.fillRect(22, 22, w - 44, 54);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DANGER', w * 0.5, 50, w - 60);
    ctx2d.fillStyle = '#1E222A';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.56, 90);
    ctx2d.lineTo(w * 0.36, 152);
    ctx2d.lineTo(w * 0.52, 152);
    ctx2d.lineTo(w * 0.42, 206);
    ctx2d.lineTo(w * 0.66, 138);
    ctx2d.lineTo(w * 0.50, 138);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('HIGH VOLTAGE', w * 0.5, h - 30, w - 48);
  }, { width: 256, height: 256, roughness: 0.38, metalness: 0.08, transparent: false });

  mountSurfaceDecal('hazard_sign_graphic', signPlate, matHazardDecal, [signW - 0.022 * S, signH - 0.022 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 8. Climbing Foot Pegs up Back/Sides (Back-3/4 Polish)
  for (let pi = 0; pi < 8; pi++) {
    const py = L.plinthH + 0.58 * S + pi * 0.30 * S;
    if (py > L.lowerArmY - 0.35 * S) break;
    const sgn = pi % 2 === 0 ? 1 : -1;
    const rAtPeg = evalPoleRadius(py);
    makeStrutBetween(
      `climb_peg_${pi + 1}`,
      [sgn * (rAtPeg - 0.015 * S), py, -rAtPeg * 0.45],
      [sgn * (rAtPeg + 0.085 * S), py + 0.012 * S, -rAtPeg * 0.45],
      0.011 * S, matSteel, { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
    );
  }

  // 9. Overhead Powerlines & Tangled Telecom Bundles
  const addCatenarySpan = (name, pStart, pMid, pEnd, sag, radius, mat, segs = 14) => {
    const p1 = [
      (pStart[0] + pMid[0]) * 0.5,
      (pStart[1] + pMid[1]) * 0.5 - sag * 0.72,
      (pStart[2] + pMid[2]) * 0.5 + (rand() - 0.5) * 0.06 * S
    ];
    const p2 = [
      (pMid[0] + pEnd[0]) * 0.5,
      (pMid[1] + pEnd[1]) * 0.5 - sag * 0.85,
      (pMid[2] + pEnd[2]) * 0.5 + (rand() - 0.5) * 0.06 * S
    ];
    const geo = makeTaperedTube([pStart, p1, pMid, p2, pEnd], radius, segs, 6, { capEnds: true });
    animGroup.add(makeMesh(name, geo, mat));
    geo.dispose();
  };

  // Primary High-Voltage Upper & Lower Overhead Spans
  const hvIndices = cableDensity === 'light' ? [0, 3] : [0, 1, 2, 3];
  for (const idx of hvIndices) {
    const aU = upperAnchors[idx];
    const sagU = (0.18 + (idx % 2) * 0.07) * S;
    addCatenarySpan(
      `hv_upper_span_${idx + 1}`,
      [-L.spanHalf, aU[1] - 0.24 * S, aU[2] + (idx - 1.5) * 0.03 * S],
      aU,
      [L.spanHalf, aU[1] - 0.22 * S, aU[2] - (idx - 1.5) * 0.03 * S],
      sagU, 0.0115 * S, matCableA
    );

    const aL = lowerAnchors[idx];
    const sagL = (0.24 + (idx % 2) * 0.08) * S;
    addCatenarySpan(
      `hv_lower_span_${idx + 1}`,
      [-L.spanHalf * 0.96, aL[1] - 0.28 * S, aL[2] + 0.03 * S],
      aL,
      [L.spanHalf * 0.96, aL[1] - 0.26 * S, aL[2] - 0.03 * S],
      sagL, 0.0105 * S, matCableA
    );
  }

  // Yellow Warning Cable Markers on Outer Upper Spans (10% Accent Pop)
  const markerGeo = new THREE.SphereGeometry(0.034 * S, 10, 8);
  for (const [mi, mx, my] of [[1, -0.92 * S, L.upperArmY - 0.06 * S], [2, 0.88 * S, L.upperArmY - 0.05 * S]]) {
    const marker = makeMesh(`cable_marker_ball_${mi}`, markerGeo, matAccent);
    marker.position.set(mx, my, L.armZ);
    animGroup.add(marker);
  }
  markerGeo.dispose();

  // Telecom Spool Trunk Lines
  const trunkCount = cableDensity === 'light' ? 1 : (cableDensity === 'tangled' ? 2 : 3);
  for (let ti = 0; ti < trunkCount; ti++) {
    const aR = rackAnchors[ti];
    const sagT = (0.28 + ti * 0.11) * S;
    addCatenarySpan(
      `telecom_trunk_span_${ti + 1}`,
      [-L.spanHalf * 0.94, aR[1] - 0.32 * S, aR[2] + (ti - 1) * 0.05 * S],
      aR,
      [L.spanHalf * 0.94, aR[1] - 0.30 * S, aR[2] - (ti - 1) * 0.05 * S],
      sagT, (0.015 - ti * 0.002) * S, ti % 2 === 0 ? matCableA : matCableB
    );
  }

  // Tangled Criss-Crossing Jumper Loops & Hanging Spare-Cable Coils
  const coilGeo = new THREE.TorusGeometry(0.115 * S, 0.016 * S, 8, 18);
  const zipGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 10);

  const addServiceCoil = (name, pos, rotY, tiltZ) => {
    const coil = makeMesh(name, coilGeo, matCableB);
    coil.position.set(pos[0], pos[1], pos[2]);
    coil.rotation.set(0.18, rotY, tiltZ);
    animGroup.add(coil);
    const zip = makeMesh(`${name}_tie`, zipGeo, matAccent);
    zip.position.set(pos[0], pos[1] + 0.11 * S, pos[2]);
    zip.rotation.y = rotY;
    animGroup.add(zip);
  };

  addServiceCoil('cable_coil_1', [0.11 * S, L.rackY - 0.10 * S, rackZ + 0.05 * S], 0.35, 0.14);

  if (cableDensity !== 'light') {
    addServiceCoil('cable_coil_2', [-0.12 * S, L.rackY - 0.14 * S, rackZ + 0.04 * S], -0.42, -0.18);

    const tanglePairs = [
      [upperAnchors[0], rackAnchors[0], 0.22 * S, 0.12 * S],
      [upperAnchors[3], rackAnchors[1], 0.26 * S, 0.14 * S],
      [lowerAnchors[1], rackAnchors[2], 0.18 * S, 0.10 * S],
      [lowerAnchors[2], rackAnchors[0], 0.20 * S, 0.11 * S],
      [lowerAnchors[0], lowerAnchors[3], 0.34 * S, 0.16 * S]
    ];
    for (let i = 0; i < tanglePairs.length; i++) {
      const [pA, pB, drop, bulgeZ] = tanglePairs[i];
      const mid = [
        (pA[0] + pB[0]) * 0.5 + (i % 2 === 0 ? -0.10 : 0.10) * S,
        Math.min(pA[1], pB[1]) - drop,
        Math.max(pA[2], pB[2]) + bulgeZ
      ];
      const geo = makeTaperedTube([pA, mid, pB], 0.0085 * S, 12, 6, { capEnds: true });
      animGroup.add(makeMesh(`tangled_jumper_${i + 1}`, geo, i % 2 === 0 ? matCableB : matCableA));
      geo.dispose();
    }
  }

  if (cableDensity === 'overload') {
    addServiceCoil('cable_coil_3', [0.22 * S, L.rackY - 0.18 * S, rackZ + 0.07 * S], 0.65, 0.22);
    addServiceCoil('cable_coil_4', [-0.20 * S, L.rackY - 0.04 * S, rackZ + 0.06 * S], -0.58, -0.12);

    const extraTangles = [
      [upperAnchors[1], lowerAnchors[3], 0.28 * S, 0.14 * S],
      [upperAnchors[2], lowerAnchors[0], 0.30 * S, 0.16 * S],
      [rackAnchors[0], [-L.spanHalf * 0.85, L.rackY - 0.62 * S, rackZ + 0.18 * S], 0.22 * S, 0.12 * S],
      [rackAnchors[2], [L.spanHalf * 0.85, L.rackY - 0.58 * S, rackZ + 0.15 * S], 0.24 * S, 0.14 * S]
    ];
    for (let i = 0; i < extraTangles.length; i++) {
      const [pA, pB, drop, bulgeZ] = extraTangles[i];
      const mid = [
        (pA[0] + pB[0]) * 0.5 + (rand() - 0.5) * 0.18 * S,
        (pA[1] + pB[1]) * 0.5 - drop,
        Math.max(pA[2], pB[2]) + bulgeZ
      ];
      const geo = makeTaperedTube([pA, mid, pB], 0.008 * S, 12, 6, { capEnds: true });
      animGroup.add(makeMesh(`overload_tangle_${i + 1}`, geo, matCableB));
      geo.dispose();
    }

    // Mid-Span Splice Canister hanging from right telecom trunk
    const spliceGeo = makeLatheProfile([
      [0, -0.11 * S],
      [0.032 * S, -0.11 * S],
      [0.046 * S, -0.075 * S],
      [0.046 * S, 0.075 * S],
      [0.032 * S, 0.11 * S],
      [0, 0.11 * S]
    ], 10);
    const spliceMesh = markNamedPart(makeMesh('cable_splice_canister', spliceGeo, matIron));
    spliceMesh.rotation.z = Math.PI * 0.46;
    spliceMesh.position.set(0.46 * S, L.rackY - 0.22 * S, rackZ + 0.04 * S);
    animGroup.add(spliceMesh);
    spliceGeo.dispose();
  }
  coilGeo.dispose();
  zipGeo.dispose();

  // 10. Sockets & Analytical Colliders
  addSocket('front_entry', animGroup, [0, 0, L.rPlinth + 0.25 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('wall_mount', animGroup, [0, L.signY - 0.36 * S, L.rPoleMid + 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.poleH + 0.145 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('snap_left', animGroup, [-L.spanHalf, L.upperArmY - 0.14 * S, L.armZ], [0, -Math.PI * 0.5, 0], {
    accepts: ['pipe_port', 'vfx_trail']
  });
  addSocket('snap_right', animGroup, [L.spanHalf, L.upperArmY - 0.14 * S, L.armZ], [0, Math.PI * 0.5, 0], {
    accepts: ['pipe_port', 'vfx_trail']
  });

  addAutoCollider(poleShaft, { name: 'col_pole_trunk', type: 'capsule', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(plinthMesh, { name: 'col_pole_plinth', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(upperArm, { name: 'col_crossarm_upper', type: 'box', parentNode: animGroup, layer: 'prop' });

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