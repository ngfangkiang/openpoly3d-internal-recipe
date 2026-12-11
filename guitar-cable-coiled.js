// Asset: guitar_cable_coiled | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Coiled guitar instrument cable with braided jacket, straight silent-switch & 90-degree pancake 1/4" TS plugs, and Velcro stage ties.
export const meta = {
  id: 'guitar_cable_coiled',
  name: 'Coiled Guitar Cable',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'stage_accessory', 'customizable_colorway'],
  sceneTags: ['music', 'stage', 'guitar', 'cable', 'audio', 'instrument', 'studio', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the coiled cable bundle for stacking guitar picks, capos, or small accessories',
    tabletop_center: 'Center resting reference anchor for studio rack or amp-top placement'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'vintage_tweed',
      options: ['vintage_tweed', 'stage_noir', 'crimson_braid']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    coilDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.38,
      min: 0.32,
      max: 0.48,
      step: 0.02
    },
    coilTurns: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 6,
      step: 1
    },
    hasCableTies: {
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
      label: 'Vintage Tweed Stage Coil',
      values: { colorway: 'vintage_tweed', accentColor: '', coilDiameter: 0.38, coilTurns: 4, hasCableTies: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Patch Coil',
      values: { colorway: 'stage_noir', accentColor: '', coilDiameter: 0.32, coilTurns: 3, hasCableTies: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand 20ft Tour Coil',
      values: { colorway: 'crimson_braid', accentColor: '', coilDiameter: 0.48, coilTurns: 6, hasCableTies: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Backstage Active Signal',
      values: { colorway: 'stage_noir', accentColor: '#00E5FF', coilDiameter: 0.40, coilTurns: 5, hasCableTies: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Loose Studio Tweed',
      values: { colorway: 'vintage_tweed', accentColor: '#FF9E2C', coilDiameter: 0.44, coilTurns: 4, hasCableTies: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'tube_guitar_amplifier',
    'electric_guitar_stand',
    'guitar_effects_pedalboard',
    'stage_wedge_monitor'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, makeGroup,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['vintage_tweed', 'stage_noir', 'crimson_braid'], 'vintage_tweed');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const coilDiameter = clamp(options.coilDiameter, 0.32, 0.48, 0.38);
  const coilTurns = clampInt(options.coilTurns, 3, 6, 4);
  const hasCableTies = options.hasCableTies !== undefined ? Boolean(options.hasCableTies) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, coilDiameter, coilTurns, hasCableTies, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    vintage_tweed: { jacket: '#C49A45', rubber: '#262A30', velcro: '#3D352E', metal: '#B8C4D0', brass: '#D4A24C', band: '#C93B4B', glow: '#FF9E2C' },
    stage_noir:    { jacket: '#2C313A', rubber: '#1D2026', velcro: '#3A414D', metal: '#A6B2C0', brass: '#D8AB54', band: '#2F6FD6', glow: '#00E5FF' },
    crimson_braid: { jacket: '#9E2A38', rubber: '#22262C', velcro: '#2F2A2C', metal: '#C0CCD8', brass: '#E0B24C', band: '#E2C285', glow: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.vintage_tweed;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rCoil = (coilDiameter * 0.5) * S;
  const rCable = 0.0115 * S;
  const layerStepY = rCable * 1.62;
  const coilTopY = rCable * 2 + (coilTurns - 1) * layerStepY;
  const rBarrel = 0.0185 * S;
  const barrelLen = 0.072 * S;
  const bootLen = 0.036 * S;
  const shaftLen = 0.056 * S;
  const rShaft = 0.0072 * S;
  const rPancake = 0.028 * S;
  const pancakeH = 0.024 * S;
  const L = strictLayout({
    S, rCoil, rCable, layerStepY, coilTopY, coilTurns,
    rBarrel, barrelLen, bootLen, shaftLen, rShaft, rPancake, pancakeH
  });

  const matJacket = makeMat('mat_cable_jacket', 'primary_surface', {
    color: pal.jacket, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset
  });
  const matRubber = makeMat('mat_cable_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matVelcro = makeMat('mat_cable_velcro', 'cloth_accent', {
    color: pal.velcro, roughness: 0.88, metalness: 0.01, microKind: 'woven_basket'
  });
  const matMetal = makeMat('mat_plug_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92, microKind: 'knurled_grip'
  });
  const matBrass = makeMat('mat_plug_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94
  });
  const matBand = makeMat('mat_cable_band', 'secondary_trim', {
    color: pal.band, roughness: 0.44, metalness: 0.04
  });
  const matGlow = makeMat('mat_cable_led', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.vintage_tweed;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cable_jacket) matByName.mat_cable_jacket.color.set(p.jacket);
    if (matByName.mat_cable_rubber) matByName.mat_cable_rubber.color.set(p.rubber);
    if (matByName.mat_cable_velcro) matByName.mat_cable_velcro.color.set(p.velcro);
    if (matByName.mat_plug_metal) matByName.mat_plug_metal.color.set(p.metal);
    if (matByName.mat_plug_brass) matByName.mat_plug_brass.color.set(p.brass);
    if (matByName.mat_cable_band) matByName.mat_cable_band.color.set(p.band);
    if (matByName.mat_cable_led) {
      matByName.mat_cable_led.color.set(gHex);
      setDayEmissive(matByName.mat_cable_led, gHex, 0.22);
      setNightEmissive(matByName.mat_cable_led, gHex, 1.45);
    }
  });

  // 1. Stacked helical-style coiled cable loops
  const loopPtsCount = 28;
  for (let i = 0; i < L.coilTurns; i++) {
    const baseLoopY = L.rCable + i * L.layerStepY;
    const radialOffset = ((i % 2 === 0 ? -1 : 1) * 0.007 * S) + (i - (L.coilTurns - 1) * 0.5) * 0.0045 * S;
    const rLoop = L.rCoil + radialOffset;
    const phase = i * 1.15 + (rand() - 0.5) * 0.25;
    const pts = [];
    for (let k = 0; k < loopPtsCount; k++) {
      const th = (k / loopPtsCount) * Math.PI * 2;
      const rMod = rLoop + Math.sin(th * 2 + phase) * 0.0045 * S + Math.cos(th * 3 - phase) * 0.002 * S;
      const yWave = i === 0 ? Math.max(0, Math.sin(th * 2 + phase) * 0.0018 * S) : Math.sin(th * 2 + phase) * 0.0028 * S;
      pts.push([Math.cos(th) * rMod, baseLoopY + yWave, Math.sin(th) * rMod]);
    }
    const loopGeo = makeTaperedTube(pts, L.rCable, 34, 10, { closed: true });
    const loopMesh = markNamedPart(makeMesh(`cable_coil_loop_${i + 1}`, loopGeo, matJacket));
    animGroup.add(loopMesh);
    loopGeo.dispose();
  }

  // 2. Straight 1/4" TS Silent Plug (Front-Right, -X / +Z)
  const plugAYaw = -0.58;
  const plugAX = -L.rCoil * 0.68;
  const plugAZ = L.rCoil * 1.18;
  const plugAY = L.rBarrel;
  const plugAGroup = markNamedPart(makeGroup('plug_straight_assembly'));
  plugAGroup.position.set(plugAX, plugAY, plugAZ);
  plugAGroup.rotation.y = plugAYaw;
  animGroup.add(plugAGroup);

  const bootAGeo = makeLatheProfile([
    [0, -L.bootLen], [L.rCable * 1.08, -L.bootLen], [L.rCable * 1.15, -L.bootLen * 0.72],
    [L.rCable * 1.02, -L.bootLen * 0.64], [L.rCable * 1.24, -L.bootLen * 0.42],
    [L.rCable * 1.12, -L.bootLen * 0.34], [L.rBarrel * 0.88, 0], [0, 0]
  ], 12);
  const bootAMesh = makeMesh('plug_straight_boot', bootAGeo, matRubber);
  bootAMesh.rotation.x = Math.PI * 0.5;
  plugAGroup.add(bootAMesh);
  bootAGeo.dispose();

  // Coiled spring strain relief around Boot A
  const springPts = [];
  const springTurns = 5;
  const springSamples = 28;
  for (let k = 0; k <= springSamples; k++) {
    const t = k / springSamples;
    const ang = t * springTurns * Math.PI * 2;
    const rSp = L.rCable * 1.28 + t * (L.rBarrel * 0.16);
    const zSp = -L.bootLen * 0.92 + t * (L.bootLen * 0.78);
    springPts.push([Math.cos(ang) * rSp, Math.sin(ang) * rSp, zSp]);
  }
  const springGeo = makeTaperedTube(springPts, 0.0022 * S, 26, 6, { capEnds: true });
  const springMesh = makeMesh('plug_straight_spring', springGeo, matMetal);
  plugAGroup.add(springMesh);
  springGeo.dispose();

  const barrelAGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.002 * S], [L.rBarrel * 0.88, -0.002 * S], [L.rBarrel, 0.006 * S],
    [L.rBarrel, L.barrelLen * 0.72], [L.rBarrel * 0.92, L.barrelLen * 0.78],
    [L.rBarrel * 0.92, L.barrelLen * 0.92], [L.rBarrel * 0.76, L.barrelLen], [0, L.barrelLen]
  ], 14));
  const barrelAMesh = markNamedPart(makeMesh('plug_straight_barrel', barrelAGeo, matMetal));
  barrelAMesh.rotation.x = Math.PI * 0.5;
  plugAGroup.add(barrelAMesh);
  barrelAGeo.dispose();

  const collarAGeo = makeLatheProfile([
    [0, 0], [L.rBarrel * 1.08, 0], [L.rBarrel * 1.08, 0.011 * S], [0, 0.011 * S]
  ], 14);
  const collarAMesh = makeMesh('plug_straight_collar', collarAGeo, matBand);
  collarAMesh.rotation.x = Math.PI * 0.5;
  collarAMesh.position.z = L.barrelLen * 0.14;
  plugAGroup.add(collarAMesh);
  collarAGeo.dispose();

  const ledAGeo = makeLatheProfile([
    [0, 0], [L.rBarrel * 1.06, 0], [L.rBarrel * 1.06, 0.0065 * S], [0, 0.0065 * S]
  ], 14);
  const ledAMesh = makeMesh('plug_straight_led_ring', ledAGeo, matGlow, false);
  ledAMesh.rotation.x = Math.PI * 0.5;
  ledAMesh.position.z = L.barrelLen * 0.76;
  plugAGroup.add(ledAMesh);
  ledAGeo.dispose();

  const sleeveAGeo = makeLatheProfile([
    [0, -0.004 * S], [L.rShaft, -0.004 * S], [L.rShaft, L.shaftLen * 0.68], [0, L.shaftLen * 0.68]
  ], 12);
  const sleeveAMesh = makeMesh('plug_straight_sleeve', sleeveAGeo, matBrass);
  sleeveAMesh.rotation.x = Math.PI * 0.5;
  sleeveAMesh.position.z = L.barrelLen;
  plugAGroup.add(sleeveAMesh);
  sleeveAGeo.dispose();

  const insulAGeo = makeLatheProfile([
    [0, 0], [L.rShaft * 0.96, 0], [L.rShaft * 0.96, L.shaftLen * 0.10], [0, L.shaftLen * 0.10]
  ], 12);
  const insulAMesh = makeMesh('plug_straight_insulator', insulAGeo, matRubber);
  insulAMesh.rotation.x = Math.PI * 0.5;
  insulAMesh.position.z = L.barrelLen + L.shaftLen * 0.68;
  plugAGroup.add(insulAMesh);
  insulAGeo.dispose();

  const tipAGeo = makeLatheProfile([
    [0, 0], [L.rShaft * 0.82, 0], [L.rShaft * 1.08, L.shaftLen * 0.10],
    [L.rShaft * 0.45, L.shaftLen * 0.22], [0, L.shaftLen * 0.24]
  ], 12);
  const tipAMesh = makeMesh('plug_straight_tip', tipAGeo, matBrass);
  tipAMesh.rotation.x = Math.PI * 0.5;
  tipAMesh.position.z = L.barrelLen + L.shaftLen * 0.78;
  plugAGroup.add(tipAMesh);
  tipAGeo.dispose();

  // Lead-out Cable A bridging outer coil seamlessly into Boot A
  const sinA = Math.sin(plugAYaw);
  const cosA = Math.cos(plugAYaw);
  const bootAEntryX = plugAX - sinA * (L.bootLen * 0.82);
  const bootAEntryZ = plugAZ - cosA * (L.bootLen * 0.82);
  const leadAPts = [
    [-L.rCoil * 0.88, L.rCable, L.rCoil * 0.46],
    [-L.rCoil * 0.86, L.rCable * 1.05, L.rCoil * 0.78],
    [(bootAEntryX - L.rCoil * 0.82) * 0.5, L.rCable * 1.25, (bootAEntryZ + L.rCoil * 0.90) * 0.5],
    [bootAEntryX, plugAY, bootAEntryZ]
  ];
  const leadAGeo = makeTaperedTube(leadAPts, L.rCable, 18, 10, { capEnds: true });
  const leadAMesh = markNamedPart(makeMesh('cable_lead_straight', leadAGeo, matJacket));
  animGroup.add(leadAMesh);
  leadAGeo.dispose();

  // 3. 90-Degree Right-Angle Pancake 1/4" TS Plug (Front-Left, +X / +Z)
  const plugBYaw = 0.62;
  const plugBX = L.rCoil * 0.72;
  const plugBZ = L.rCoil * 1.12;
  const plugBY = L.pancakeH * 0.5;
  const plugBGroup = markNamedPart(makeGroup('plug_angle_assembly'));
  plugBGroup.position.set(plugBX, plugBY, plugBZ);
  plugBGroup.rotation.y = plugBYaw;
  animGroup.add(plugBGroup);

  const pancakeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -L.pancakeH * 0.5], [L.rPancake * 0.88, -L.pancakeH * 0.5],
    [L.rPancake, -L.pancakeH * 0.34], [L.rPancake, L.pancakeH * 0.34],
    [L.rPancake * 0.88, L.pancakeH * 0.5], [0, L.pancakeH * 0.5]
  ], 18));
  const pancakeMesh = markNamedPart(makeMesh('plug_angle_housing', pancakeGeo, matMetal));
  plugBGroup.add(pancakeMesh);
  pancakeGeo.dispose();

  // Circular medallion decal on top cap of pancake plug
  const matMedallionDecal = makeCanvasDecal('mat_plug_medallion', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242932';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2C14E';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.54, h * 0.22);
    ctx2d.lineTo(w * 0.36, h * 0.52);
    ctx2d.lineTo(w * 0.50, h * 0.52);
    ctx2d.lineTo(w * 0.44, h * 0.78);
    ctx2d.lineTo(w * 0.65, h * 0.46);
    ctx2d.lineTo(w * 0.51, h * 0.46);
    ctx2d.closePath();
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.25 });
  const medD = L.rPancake * 1.48;
  mountSurfaceDecal('plug_angle_medallion', pancakeMesh, matMedallionDecal, [medD, medD], {
    face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: plugBGroup
  });

  // Assembly screws on pancake housing rim
  const screwGeo = new THREE.SphereGeometry(0.0038 * S, 8, 6);
  for (const [si, sx, sz] of [[1, -L.rPancake * 0.58, -L.rPancake * 0.48], [2, L.rPancake * 0.58, -L.rPancake * 0.48]]) {
    const screw = makeMesh(`plug_angle_screw_${si}`, screwGeo, matBrass);
    screw.position.set(sx, L.pancakeH * 0.48, sz);
    screw.scale.set(1, 0.55, 1);
    plugBGroup.add(screw);
  }
  screwGeo.dispose();

  // Side cable entry collar + rubber boot on pancake (-X local)
  const entryCollarGeo = makeRoundedBox(0.020 * S, L.pancakeH * 0.82, 0.022 * S, 0.005 * S, 1, 2.5);
  const entryCollar = makeMesh('plug_angle_entry_collar', entryCollarGeo, matMetal);
  entryCollar.position.set(-L.rPancake * 0.92, 0, 0);
  plugBGroup.add(entryCollar);
  entryCollarGeo.dispose();

  const bootBGeo = makeLatheProfile([
    [0, 0], [L.rCable * 1.18, 0], [L.rCable * 1.05, L.bootLen * 0.45], [L.rCable * 1.22, L.bootLen * 0.85], [0, L.bootLen * 0.85]
  ], 12);
  const bootBMesh = makeMesh('plug_angle_boot', bootBGeo, matRubber);
  bootBMesh.rotation.z = Math.PI * 0.5;
  bootBMesh.position.set(-L.rPancake * 0.98, 0, 0);
  plugBGroup.add(bootBMesh);
  bootBGeo.dispose();

  const bandBGeo = makeLatheProfile([
    [0, 0], [L.rCable * 1.30, 0], [L.rCable * 1.30, 0.007 * S], [0, 0.007 * S]
  ], 12);
  const bandBMesh = makeMesh('plug_angle_band', bandBGeo, matBand);
  bandBMesh.rotation.z = Math.PI * 0.5;
  bandBMesh.position.set(-L.rPancake * 1.05, 0, 0);
  plugBGroup.add(bandBMesh);
  bandBGeo.dispose();

  // 90-degree jack boss + LED ring + 1/4" TS shaft (+Z local)
  const bossBGeo = makeLatheProfile([
    [0, -0.004 * S], [L.rShaft * 1.65, -0.004 * S], [L.rShaft * 1.55, 0.014 * S], [0, 0.014 * S]
  ], 12);
  const bossBMesh = makeMesh('plug_angle_boss', bossBGeo, matMetal);
  bossBMesh.rotation.x = Math.PI * 0.5;
  bossBMesh.position.z = L.rPancake * 0.88;
  plugBGroup.add(bossBMesh);
  bossBGeo.dispose();

  const ledBGeo = makeLatheProfile([
    [0, 0], [L.rShaft * 1.72, 0], [L.rShaft * 1.72, 0.005 * S], [0, 0.005 * S]
  ], 12);
  const ledBMesh = makeMesh('plug_angle_led_ring', ledBGeo, matGlow, false);
  ledBMesh.rotation.x = Math.PI * 0.5;
  ledBMesh.position.z = L.rPancake * 0.88 + 0.006 * S;
  plugBGroup.add(ledBMesh);
  ledBGeo.dispose();

  const shaftBStartZ = L.rPancake * 0.88 + 0.014 * S;
  const sleeveBGeo = makeLatheProfile([
    [0, -0.003 * S], [L.rShaft, -0.003 * S], [L.rShaft, L.shaftLen * 0.68], [0, L.shaftLen * 0.68]
  ], 12);
  const sleeveBMesh = makeMesh('plug_angle_sleeve', sleeveBGeo, matBrass);
  sleeveBMesh.rotation.x = Math.PI * 0.5;
  sleeveBMesh.position.z = shaftBStartZ;
  plugBGroup.add(sleeveBMesh);
  sleeveBGeo.dispose();

  const insulBGeo = makeLatheProfile([
    [0, 0], [L.rShaft * 0.96, 0], [L.rShaft * 0.96, L.shaftLen * 0.10], [0, L.shaftLen * 0.10]
  ], 12);
  const insulBMesh = makeMesh('plug_angle_insulator', insulBGeo, matRubber);
  insulBMesh.rotation.x = Math.PI * 0.5;
  insulBMesh.position.z = shaftBStartZ + L.shaftLen * 0.68;
  plugBGroup.add(insulBMesh);
  insulBGeo.dispose();

  const tipBGeo = makeLatheProfile([
    [0, 0], [L.rShaft * 0.82, 0], [L.rShaft * 1.08, L.shaftLen * 0.10],
    [L.rShaft * 0.45, L.shaftLen * 0.22], [0, L.shaftLen * 0.24]
  ], 12);
  const tipBMesh = makeMesh('plug_angle_tip', tipBGeo, matBrass);
  tipBMesh.rotation.x = Math.PI * 0.5;
  tipBMesh.position.z = shaftBStartZ + L.shaftLen * 0.78;
  plugBGroup.add(tipBMesh);
  tipBGeo.dispose();

  // Lead-out Cable B bridging coil seamlessly into Pancake Boot B (-X local)
  const sinB = Math.sin(plugBYaw);
  const cosB = Math.cos(plugBYaw);
  const bootBOffset = L.rPancake * 0.98 + L.bootLen * 0.72;
  const bootBEntryX = plugBX - cosB * bootBOffset;
  const bootBEntryZ = plugBZ + sinB * bootBOffset;
  const leadBPts = [
    [L.rCoil * 0.32, L.rCable + (L.coilTurns - 1) * L.layerStepY, L.rCoil * 0.92],
    [L.rCoil * 0.18, Math.max(L.rCable * 1.4, L.coilTopY * 0.52), L.rCoil * 1.06],
    [(bootBEntryX + L.rCoil * 0.24) * 0.5, L.rCable * 1.15, (bootBEntryZ + L.rCoil * 1.05) * 0.5],
    [bootBEntryX, plugBY, bootBEntryZ]
  ];
  const leadBGeo = makeTaperedTube(leadBPts, L.rCable, 18, 10, { capEnds: true });
  const leadBMesh = markNamedPart(makeMesh('cable_lead_angle', leadBGeo, matJacket));
  animGroup.add(leadBMesh);
  leadBGeo.dispose();

  // 4. Optional Velcro Stage Cable Ties, Brass D-Rings & Stage ID Label Tag
  if (hasCableTies) {
    const tieAngles = [-Math.PI * 0.5, -Math.PI * 0.08, Math.PI * 1.08];
    const rBundle = L.rCable * 1.55;
    const hBundle = L.coilTopY * 0.5 + 0.004 * S;
    const strapMidY = L.coilTopY * 0.5;

    for (let ti = 0; ti < tieAngles.length; ti++) {
      const th = tieAngles[ti];
      const cx = Math.cos(th) * L.rCoil;
      const cz = Math.sin(th) * L.rCoil;
      const ux = Math.cos(th);
      const uz = Math.sin(th);

      const strapPts = [];
      const segs = 16;
      for (let k = 0; k < segs; k++) {
        const a = (k / segs) * Math.PI * 2;
        const dr = Math.cos(a) * (rBundle + 0.007 * S);
        const dy = Math.sin(a) * hBundle;
        strapPts.push([cx + ux * dr, Math.max(0.003 * S, strapMidY + dy), cz + uz * dr]);
      }
      const strapGeo = makeTaperedTube(strapPts, 0.0042 * S, 20, 8, { closed: true, profile: 'strap', aspect: 2.2 });
      const strapMesh = markNamedPart(makeMesh(`cable_velcro_tie_${ti + 1}`, strapGeo, matVelcro));
      animGroup.add(strapMesh);
      strapGeo.dispose();

      // Folded Velcro pull tab & brass cinch buckle on top of each tie
      const tabGeo = makeRoundedBox(0.032 * S, 0.007 * S, 0.022 * S, 0.002 * S, 1, 2.4);
      const tabMesh = makeMesh(`cable_velcro_tab_${ti + 1}`, tabGeo, matVelcro);
      tabMesh.position.set(cx + ux * 0.004 * S, L.coilTopY + 0.007 * S, cz + uz * 0.004 * S);
      tabMesh.rotation.y = -th;
      animGroup.add(tabMesh);
      tabGeo.dispose();

      const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.009 * S, 0.026 * S, 0.0025 * S, 1, 2.8));
      const buckleMesh = makeMesh(`cable_tie_buckle_${ti + 1}`, buckleGeo, matBrass);
      buckleMesh.position.set(cx - ux * (rBundle * 0.45), L.coilTopY + 0.007 * S, cz - uz * (rBundle * 0.45));
      buckleMesh.rotation.y = -th;
      animGroup.add(buckleMesh);
      buckleGeo.dispose();
    }

    // Stage ID tag mounted on the rear tie (-Z) for back_34 & top_down polish
    const tagGeo = makeRoundedBox(0.072 * S, 0.008 * S, 0.034 * S, 0.003 * S, 1, 2.4);
    const tagMesh = markNamedPart(makeMesh('cable_stage_tag', tagGeo, matRubber));
    tagMesh.position.set(0, L.coilTopY + 0.009 * S, -L.rCoil - 0.032 * S);
    tagMesh.rotation.x = 0.14;
    animGroup.add(tagMesh);
    tagGeo.dispose();

    const matTagDecal = makeCanvasDecal('mat_cable_stage_tag', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F2C14E';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#1E2229';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(5, 5, w - 10, h - 10);
      ctx2d.fillStyle = '#1E2229';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('GTR-20FT', w * 0.5, h * 0.52, w - 28);
    }, { width: 256, height: 128, roughness: 0.45, metalness: 0.05 });
    mountSurfaceDecal('cable_stage_tag_label', tagMesh, matTagDecal, [0.064 * S, 0.028 * S], {
      face: '+y', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }

  // 5. Sockets & Physics Collider
  addSocket('top_stack', animGroup, [0, L.coilTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('tabletop_center', animGroup, [0, L.coilTopY * 0.5, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup'],
    provides: 'prop_small'
  });
  addAutoCollider(animGroup, {
    name: 'col_guitar_cable_coil',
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