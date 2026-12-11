// Asset: coiled_extension_cord | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Coiled heavy-duty extension cord with grounded 3-prong plug, illuminated triple-tap block, and optional cinch carry straps.

export const meta = {
  id: 'coiled_extension_cord',
  name: 'Coiled Extension Cord',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.30,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'workshop_prop', 'power_conduit', 'customizable_colorway'],
  sceneTags: ['cable', 'cord', 'extension', 'workshop', 'power', 'industrial', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of coiled cord bundle for stacking small tools or accessories',
    outlet_port: 'Front triple-tap female receptacle face for plugging in tools or power status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'safety_orange',
      options: ['safety_orange', 'hazard_yellow', 'workshop_black', 'industrial_teal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    coilTurns: {
      type: 'number',
      group: 'structure',
      default: 5,
      min: 3,
      max: 7,
      step: 1
    },
    hasCarryStrap: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Safety Orange 5-Turn Cord',
      values: { colorway: 'safety_orange', accentColor: '', coilTurns: 5, hasCarryStrap: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Black 3-Turn Cord',
      values: { colorway: 'workshop_black', accentColor: '', coilTurns: 3, hasCarryStrap: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Heavy-Duty 7-Turn Jobsite Cord',
      values: { colorway: 'hazard_yellow', accentColor: '', coilTurns: 7, hasCarryStrap: true, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Live Powered Industrial Cord',
      values: { colorway: 'industrial_teal', accentColor: '#00E5FF', coilTurns: 6, hasCarryStrap: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Loose 4-Turn Workshop Coil',
      values: { colorway: 'hazard_yellow', accentColor: '#FF9E2C', coilTurns: 4, hasCarryStrap: false, nightMode: false, scale: 1.15 }
    }
  },
  relatedAssets: [
    'portable_work_light',
    'heavy_duty_power_strip',
    'workshop_tool_caddy',
    'industrial_cable_reel'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['safety_orange', 'hazard_yellow', 'workshop_black', 'industrial_teal'], 'safety_orange');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const coilTurns = clampInt(options.coilTurns, 3, 7, 5);
  const hasCarryStrap = options.hasCarryStrap !== undefined ? Boolean(options.hasCarryStrap) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, coilTurns, hasCarryStrap, nightMode, scale: scaleVal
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
    safety_orange:   { jacket: '#E85D22', rubber: '#2B3038', strap: '#353B45', brass: '#D4A24C', steel: '#8B96A4', led: '#FF9E2C', tag: '#F5E6B8' },
    hazard_yellow:   { jacket: '#E6B422', rubber: '#262A30', strap: '#2F353F', brass: '#D4A24C', steel: '#7D8794', led: '#00E5FF', tag: '#FFF6E5' },
    workshop_black:  { jacket: '#3A404A', rubber: '#22262C', strap: '#4E5663', brass: '#D8A64A', steel: '#9AA5B4', led: '#FF3B6B', tag: '#F0D264' },
    industrial_teal: { jacket: '#268C8E', rubber: '#272E36', strap: '#3A444F', brass: '#D4A24C', steel: '#92A0AE', led: '#00E5FF', tag: '#FFF6E5' }
  };
  const pal = PALETTES[colorway] || PALETTES.safety_orange;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const rCord = 0.0155 * S;
  const rMajor = 0.145 * S;
  const loopPitchR = rCord * 1.72;
  const botCount = Math.ceil(coilTurns / 2);
  const topCount = Math.floor(coilTurns / 2);
  const layerStepY = rCord * 1.48;
  const bundleHalfW = ((botCount - 1) * loopPitchR) * 0.5 + rCord;
  const bundleTopY = topCount > 0 ? (rCord + layerStepY + rCord) : (rCord * 2);

  const plugW = 0.050 * S;
  const plugH = 0.044 * S;
  const plugL = 0.072 * S;
  const plugX = rMajor + bundleHalfW * 0.55 + 0.068 * S;
  const plugZ = 0.128 * S;
  const plugYaw = 0.44;

  const blockW = 0.076 * S;
  const blockH = 0.048 * S;
  const blockL = 0.136 * S;
  const blockX = -(rMajor + bundleHalfW * 0.55 + 0.062 * S);
  const blockZ = 0.118 * S;
  const blockYaw = -0.36;

  const L = strictLayout({
    S, rCord, rMajor, loopPitchR, botCount, topCount, layerStepY,
    bundleHalfW, bundleTopY,
    plugW, plugH, plugL, plugX, plugZ, plugYaw,
    blockW, blockH, blockL, blockX, blockZ, blockYaw
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matJacket = makeMat('mat_cord_jacket', 'primary_surface', {
    color: pal.jacket, roughness: 0.42, metalness: 0.04,
    microTexture: true, microKind: 'rubber', weathering: 'subtle'
  });
  const matRubber = makeMat('mat_rubber_boot', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matStrap = makeMat('mat_strap_nylon', 'cloth_accent', {
    color: pal.strap, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_brass_prong', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_steel_buckle', 'metal_hardware', {
    color: pal.steel, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86
  });
  const matSlotDark = makeMat('mat_slot_dark', 'secondary_trim', {
    color: '#171A1F', roughness: 0.90, metalness: 0.0
  });
  const matTagBase = makeMat('mat_tag_base', 'secondary_trim', {
    color: pal.tag, roughness: 0.62, metalness: 0.0
  });
  const matLed = makeMat('mat_power_led', 'emissive_core', {
    color: ledHex, roughness: 0.10, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.65 : 0.24,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.24,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.safety_orange;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_cord_jacket) matByName.mat_cord_jacket.color.set(p.jacket);
    if (matByName.mat_rubber_boot) matByName.mat_rubber_boot.color.set(p.rubber);
    if (matByName.mat_strap_nylon) matByName.mat_strap_nylon.color.set(p.strap);
    if (matByName.mat_brass_prong) matByName.mat_brass_prong.color.set(p.brass);
    if (matByName.mat_steel_buckle) matByName.mat_steel_buckle.color.set(p.steel);
    if (matByName.mat_tag_base) matByName.mat_tag_base.color.set(p.tag);
    if (matByName.mat_power_led) {
      matByName.mat_power_led.color.set(lHex);
      setDayEmissive(matByName.mat_power_led, lHex, 0.24);
      setNightEmissive(matByName.mat_power_led, lHex, 1.65);
    }
  });

  // 1. Primary Massing: Multi-Turn Coiled Cord Bundle
  const coilSegT = lodSeg(34, 20);
  const coilSegR = lodSeg(10, 6);
  const loopSamples = 24;

  const buildLoopPoints = (radius, baseY, phase, waveAmp) => {
    const pts = [];
    for (let i = 0; i < loopSamples; i++) {
      const a = (i / loopSamples) * Math.PI * 2;
      const rMod = radius + Math.sin(a * 3 + phase) * (0.0022 * S);
      const yMod = baseY + Math.max(0, Math.sin(a * 2 + phase) * waveAmp);
      pts.push([Math.cos(a) * rMod, yMod, Math.sin(a) * rMod]);
    }
    return pts;
  };

  for (let i = 0; i < L.botCount; i++) {
    const rLoop = L.rMajor + (i - (L.botCount - 1) * 0.5) * L.loopPitchR;
    const pts = buildLoopPoints(rLoop, L.rCord, i * 1.3 + rand() * 0.4, 0.0018 * S);
    const geo = makeTaperedTube(pts, L.rCord, { tubularSeg: coilSegT, radialSeg: coilSegR, closed: true });
    const mesh = makeMesh(`cord_coil_bot_${i + 1}`, geo, matJacket);
    if (i === 0) markNamedPart(mesh);
    animGroup.add(mesh);
    geo.dispose();
  }

  for (let i = 0; i < L.topCount; i++) {
    const rLoop = L.rMajor + (i - (L.topCount - 1) * 0.5) * L.loopPitchR;
    const pts = buildLoopPoints(rLoop, L.rCord + L.layerStepY, (i + 3) * 1.7 + rand() * 0.4, 0.0024 * S);
    const geo = makeTaperedTube(pts, L.rCord, { tubularSeg: coilSegT, radialSeg: coilSegR, closed: true });
    const mesh = makeMesh(`cord_coil_top_${i + 1}`, geo, matJacket);
    animGroup.add(mesh);
    geo.dispose();
  }

  // Shared ribbed strain-relief lathe geometry (+Y -> rotated along -Z)
  const bootLen = 0.044 * S;
  const bootGeo = makeLatheProfile([
    [0, 0],
    [L.rCord * 1.05, 0],
    [L.rCord * 1.08, bootLen * 0.14],
    [L.rCord * 0.92, bootLen * 0.22],
    [L.rCord * 1.18, bootLen * 0.34],
    [L.rCord * 0.98, bootLen * 0.44],
    [L.rCord * 1.28, bootLen * 0.58],
    [L.rCord * 1.08, bootLen * 0.68],
    [L.rCord * 1.42, bootLen * 0.84],
    [L.rCord * 1.52, bootLen],
    [0, bootLen]
  ], lodSeg(14, 8));

  // 2. Secondary Massing A: Grounded 3-Prong Male Plug + Lead Tail (+X, +Z)
  const plugGroup = markNamedPart(makeGroup('male_plug_assembly'));
  plugGroup.position.set(L.plugX, L.plugH * 0.5, L.plugZ);
  plugGroup.rotation.y = L.plugYaw;
  animGroup.add(plugGroup);

  const plugBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plugW, L.plugH, L.plugL, 0.011 * S, 2, smoothVal));
  const plugBody = makeMesh('male_plug_body', plugBodyGeo, matJacket);
  plugGroup.add(plugBody);
  plugBodyGeo.dispose();

  const plugCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plugW + 0.007 * S, L.plugH + 0.007 * S, 0.018 * S, 0.006 * S, 1, 2.5));
  const plugCollar = makeMesh('male_plug_collar', plugCollarGeo, matRubber);
  plugCollar.position.set(0, 0, L.plugL * 0.5 - 0.010 * S);
  plugGroup.add(plugCollar);
  plugCollarGeo.dispose();

  const plugFaceGeo = makeRoundedBox(L.plugW * 0.86, L.plugH * 0.82, 0.008 * S, 0.004 * S, 1, 2.6);
  const plugFace = makeMesh('male_plug_face', plugFaceGeo, matRubber);
  plugFace.position.set(0, 0, L.plugL * 0.5 + 0.001 * S);
  plugGroup.add(plugFace);
  plugFaceGeo.dispose();

  const gripRibGeo = makeRoundedBox(0.006 * S, L.plugH * 0.56, 0.032 * S, 0.0025 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const rib = makeMesh(`male_plug_grip_${sx > 0 ? 'l' : 'r'}`, gripRibGeo, matRubber);
    rib.position.set(sx * (L.plugW * 0.5 + 0.001 * S), 0, -0.006 * S);
    plugGroup.add(rib);
  }
  gripRibGeo.dispose();

  const maleBoot = makeMesh('male_plug_strain_boot', bootGeo, matRubber);
  maleBoot.rotation.x = Math.PI * 0.5;
  maleBoot.position.set(0, 0, -L.plugL * 0.5 + 0.008 * S - bootLen);
  plugGroup.add(maleBoot);

  const bladeLen = 0.030 * S;
  const bladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.0045 * S, 0.013 * S, bladeLen, 0.0014 * S, 1, 2.8));
  for (const [bIdx, bx] of [[1, -0.0115 * S], [2, 0.0115 * S]]) {
    const blade = makeMesh(`male_plug_prong_${bIdx}`, bladeGeo, matBrass);
    blade.position.set(bx, 0.0065 * S, L.plugL * 0.5 + bladeLen * 0.5 - 0.006 * S);
    plugGroup.add(blade);
  }
  bladeGeo.dispose();

  const groundLen = 0.034 * S;
  const groundGeo = makeLatheProfile([
    [0, 0],
    [0.0042 * S, 0],
    [0.0042 * S, groundLen * 0.85],
    [0.0032 * S, groundLen * 0.96],
    [0, groundLen]
  ], 10);
  const groundPin = makeMesh('male_plug_ground_pin', groundGeo, matBrass);
  groundPin.rotation.x = Math.PI * 0.5;
  groundPin.position.set(0, -0.0085 * S, L.plugL * 0.5 - 0.006 * S);
  plugGroup.add(groundPin);
  groundGeo.dispose();

  const plugEntryWorld = new THREE.Vector3(0, 0, -L.plugL * 0.5 - bootLen * 0.72);
  plugGroup.updateMatrixWorld(true);
  plugEntryWorld.applyMatrix4(plugGroup.matrixWorld);

  const rOuter = L.rMajor + (L.botCount - 1) * 0.5 * L.loopPitchR;
  const maleLeadPts = [
    [Math.cos(0.18) * rOuter, L.rCord, Math.sin(0.18) * rOuter],
    [Math.cos(0.45) * (rOuter + 0.012 * S), L.rCord * 1.05, Math.sin(0.45) * (rOuter + 0.012 * S)],
    [plugEntryWorld.x - Math.sin(L.plugYaw) * 0.045 * S, L.plugH * 0.42, plugEntryWorld.z - Math.cos(L.plugYaw) * 0.045 * S],
    [plugEntryWorld.x, plugEntryWorld.y, plugEntryWorld.z]
  ];
  const maleLeadGeo = makeTaperedTube(maleLeadPts, L.rCord, { tubularSeg: lodSeg(18, 12), radialSeg: coilSegR });
  const maleLead = makeMesh('male_lead_cable', maleLeadGeo, matJacket);
  animGroup.add(maleLead);
  maleLeadGeo.dispose();

  // Safety warning flag tag wrapped near male plug lead
  const tagAnchor = maleLeadPts[2];
  const tagGroup = makeGroup('safety_warning_tag');
  tagGroup.position.set(tagAnchor[0], tagAnchor[1], tagAnchor[2]);
  tagGroup.rotation.set(0.15, L.plugYaw + 0.28, 0.22);
  animGroup.add(tagGroup);

  const tagWrapGeo = makeRoundedBox(L.rCord * 2.35, L.rCord * 2.35, 0.020 * S, 0.004 * S, 1, 2.4);
  const tagWrap = makeMesh('warning_tag_wrap', tagWrapGeo, matTagBase);
  tagGroup.add(tagWrap);
  tagWrapGeo.dispose();

  const tagFlagGeo = makeRoundedBox(0.042 * S, 0.005 * S, 0.028 * S, 0.0018 * S, 1, 2.4);
  const tagFlag = makeMesh('warning_tag_flag', tagFlagGeo, matTagBase);
  tagFlag.position.set(0.024 * S, L.rCord * 0.35, 0);
  tagGroup.add(tagFlag);
  tagFlagGeo.dispose();

  const matTagDecal = makeCanvasDecal('mat_warning_tag_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7DF63';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1D2128';
    ctx2d.fillRect(0, 0, w, h * 0.34);
    ctx2d.fillStyle = '#F7DF63';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAUTION', w * 0.5, h * 0.18, w - 16);
    ctx2d.fillStyle = '#1D2128';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('15A · 125V', w * 0.5, h * 0.68, w - 16);
  }, { width: 192, height: 96, roughness: 0.52, metalness: 0.0 });
  mountSurfaceDecal('warning_tag_label', tagFlag, matTagDecal, [0.036 * S, 0.022 * S], {
    face: '+y',
    surfaceOffset: 0.0025 * S,
    parent: tagGroup
  });

  // 3. Secondary Massing B: Heavy-Duty Illuminated Triple-Tap Female Block (-X, +Z)
  const blockGroup = markNamedPart(makeGroup('female_outlet_block'));
  blockGroup.position.set(L.blockX, L.blockH * 0.5, L.blockZ);
  blockGroup.rotation.y = L.blockYaw;
  animGroup.add(blockGroup);

  const blockBodyGeo = makeRecessedPanel(L.blockW, L.blockH, L.blockL, 0.011 * S, 0.008 * S, 0.008 * S, { upAxis: '+y' });
  const blockBody = makeMesh('outlet_block_body', blockBodyGeo, matJacket);
  blockGroup.add(blockBody);
  blockBodyGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.blockW + 0.008 * S, L.blockH + 0.006 * S, 0.022 * S, 0.008 * S, 1, 2.5));
  for (const [bIdx, bz] of [[1, -L.blockL * 0.5 + 0.012 * S], [2, L.blockL * 0.5 - 0.012 * S]]) {
    const bumper = makeMesh(`outlet_bumper_${bIdx}`, bumperGeo, matRubber);
    bumper.position.set(0, 0, bz);
    blockGroup.add(bumper);
  }
  bumperGeo.dispose();

  const femaleBoot = makeMesh('female_block_strain_boot', bootGeo, matRubber);
  femaleBoot.rotation.x = Math.PI * 0.5;
  femaleBoot.position.set(0, 0, -L.blockL * 0.5 + 0.008 * S - bootLen);
  blockGroup.add(femaleBoot);
  bootGeo.dispose();

  // Two top grounded receptacle faces + one front (+Z) receptacle face
  const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.040 * S, 0.008 * S, 0.038 * S, 0.005 * S, 1, 2.6));
  const slotFlatGeo = makeRoundedBox(0.004 * S, 0.005 * S, 0.012 * S, 0.001 * S, 1, 2.4);
  const slotGroundGeo = new THREE.CylinderGeometry(0.0036 * S, 0.0036 * S, 0.005 * S, 8);

  const addReceptacleFace = (namePrefix, pos, rotXYZ) => {
    const rGroup = makeGroup(`${namePrefix}_group`);
    rGroup.position.set(pos[0], pos[1], pos[2]);
    rGroup.rotation.set(rotXYZ[0], rotXYZ[1], rotXYZ[2]);
    blockGroup.add(rGroup);

    const boss = makeMesh(`${namePrefix}_boss`, bossGeo, matRubber);
    rGroup.add(boss);

    for (const [si, sx] of [[1, -0.009 * S], [2, 0.009 * S]]) {
      const slot = makeMesh(`${namePrefix}_slot_${si}`, slotFlatGeo, matSlotDark, false);
      slot.position.set(sx, 0.0032 * S, -0.004 * S);
      rGroup.add(slot);
    }
    const gSlot = makeMesh(`${namePrefix}_ground`, slotGroundGeo, matSlotDark, false);
    gSlot.position.set(0, 0.0032 * S, 0.009 * S);
    rGroup.add(gSlot);
  };

  addReceptacleFace('outlet_top_1', [0, L.blockH * 0.5 - 0.002 * S, -0.016 * S], [0, 0, 0]);
  addReceptacleFace('outlet_top_2', [0, L.blockH * 0.5 - 0.002 * S, 0.032 * S], [0, 0, 0]);
  addReceptacleFace('outlet_front_3', [0, 0, L.blockL * 0.5 + 0.002 * S], [Math.PI * 0.5, 0, 0]);

  bossGeo.dispose();
  slotFlatGeo.dispose();
  slotGroundGeo.dispose();

  // Illuminated Power-On Indicator Jewel + Steel Bezel on top rear of outlet block
  const bezelGeo = makeLatheProfile([
    [0, 0],
    [0.0115 * S, 0],
    [0.0115 * S, 0.005 * S],
    [0.0085 * S, 0.007 * S],
    [0, 0.007 * S]
  ], 12);
  const ledBezel = makeMesh('power_led_bezel', bezelGeo, matSteel);
  ledBezel.position.set(0, L.blockH * 0.5 - 0.002 * S, -0.048 * S);
  blockGroup.add(ledBezel);
  bezelGeo.dispose();

  const ledLensGeo = new THREE.SphereGeometry(0.0078 * S, 12, 8);
  const ledLens = markNamedPart(makeMesh('power_led_lens', ledLensGeo, matLed, false));
  ledLens.scale.set(1, 0.65, 1);
  ledLens.position.set(0, L.blockH * 0.5 + 0.0045 * S, -0.048 * S);
  blockGroup.add(ledLens);
  ledLensGeo.dispose();

  // Side rating plate decal on outer (-X) flank of triple-tap block
  const matSpecDecal = makeCanvasDecal('mat_outlet_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HEAVY DUTY 12AWG', w * 0.5, h * 0.38, w - 24);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('SJTW · 3-OUTLET · 1875W', w * 0.5, h * 0.70, w - 24);
  }, { width: 256, height: 96, roughness: 0.36, metalness: 0.18 });
  mountSurfaceDecal('outlet_spec_plate', blockBody, matSpecDecal, [0.082 * S, 0.028 * S], {
    face: '-x',
    surfaceOffset: 0.0045 * S,
    parent: blockGroup
  });

  const blockEntryWorld = new THREE.Vector3(0, 0, -L.blockL * 0.5 - bootLen * 0.72);
  blockGroup.updateMatrixWorld(true);
  blockEntryWorld.applyMatrix4(blockGroup.matrixWorld);

  const femaleLeadPts = [
    [Math.cos(Math.PI - 0.16) * rOuter, L.rCord, Math.sin(Math.PI - 0.16) * rOuter],
    [Math.cos(Math.PI - 0.44) * (rOuter + 0.012 * S), L.rCord * 1.05, Math.sin(Math.PI - 0.44) * (rOuter + 0.012 * S)],
    [blockEntryWorld.x - Math.sin(L.blockYaw) * 0.048 * S, L.blockH * 0.44, blockEntryWorld.z - Math.cos(L.blockYaw) * 0.048 * S],
    [blockEntryWorld.x, blockEntryWorld.y, blockEntryWorld.z]
  ];
  const femaleLeadGeo = makeTaperedTube(femaleLeadPts, L.rCord, { tubularSeg: lodSeg(18, 12), radialSeg: coilSegR });
  const femaleLead = makeMesh('female_lead_cable', femaleLeadGeo, matJacket);
  animGroup.add(femaleLead);
  femaleLeadGeo.dispose();

  // 4. Structure Feature: Heavy-Duty Velcro Cinch Straps + Molded Carry Handle
  if (hasCarryStrap) {
    const strapW = 0.032 * S;
    const strapThick = 0.0055 * S;
    const padR = L.bundleHalfW + 0.0045 * S;
    const yMid = L.bundleTopY * 0.5;
    const halfH = L.bundleTopY * 0.5 + 0.0035 * S;
    const strapAngles = [-Math.PI * 0.72, Math.PI * 0.72];

    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.011 * S, 0.026 * S, 0.0035 * S, 1, 2.6));
    const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.007 * S, 0.018 * S, 0.0025 * S, 1, 2.5));
    const rivetGeo = new THREE.SphereGeometry(0.0045 * S, 8, 6);
    const grommetAnchors = [];

    for (const [sIdx, ang] of strapAngles.entries()) {
      const sGroup = makeGroup(`cinch_strap_${sIdx + 1}`);
      sGroup.position.set(Math.cos(ang) * L.rMajor, 0, Math.sin(ang) * L.rMajor);
      sGroup.rotation.y = -ang;
      animGroup.add(sGroup);

      // Closed rounded-rect loop wrapping cross-section in local XY plane (X = radial, Y = height)
      const loopPts = [
        [-padR, yMid - halfH * 0.65, 0],
        [-padR * 0.75, yMid - halfH, 0],
        [padR * 0.75, yMid - halfH, 0],
        [padR, yMid - halfH * 0.65, 0],
        [padR, yMid + halfH * 0.65, 0],
        [padR * 0.75, yMid + halfH, 0],
        [-padR * 0.75, yMid + halfH, 0],
        [-padR, yMid + halfH * 0.65, 0]
      ];
      const strapGeo = makeTaperedTube(loopPts, strapThick, {
        tubularSeg: lodSeg(24, 16),
        radialSeg: 8,
        closed: true,
        profile: 'strap',
        aspect: strapW / (strapThick * 2),
        normalHint: [0, 0, 1]
      });
      const strapMesh = makeMesh(`cinch_strap_band_${sIdx + 1}`, strapGeo, matStrap);
      if (sIdx === 0) markNamedPart(strapMesh);
      sGroup.add(strapMesh);
      strapGeo.dispose();

      const buckle = makeMesh(`cinch_buckle_${sIdx + 1}`, buckleGeo, matSteel);
      buckle.position.set(0, yMid + halfH + 0.004 * S, 0);
      sGroup.add(buckle);

      const latch = makeMesh(`cinch_latch_${sIdx + 1}`, latchGeo, matRubber);
      latch.position.set(0.012 * S, yMid + halfH + 0.009 * S, 0);
      sGroup.add(latch);

      for (const rx of [-0.012 * S, 0.012 * S]) {
        const riv = makeMesh(`cinch_rivet_${sIdx + 1}_${rx > 0 ? 'a' : 'b'}`, rivetGeo, matBrass);
        riv.position.set(rx, yMid + halfH + 0.008 * S, 0.008 * S);
        sGroup.add(riv);
      }

      const gPt = new THREE.Vector3(0, yMid + halfH + 0.006 * S, 0);
      sGroup.updateMatrixWorld(true);
      gPt.applyMatrix4(sGroup.matrixWorld);
      grommetAnchors.push(gPt);
    }

    buckleGeo.dispose();
    latchGeo.dispose();
    rivetGeo.dispose();

    // Molded Ergonomic Carry Handle arching across rear (-Z) straps
    const pA = grommetAnchors[0];
    const pB = grommetAnchors[1];
    const archPeakY = L.bundleTopY + 0.072 * S;
    const archMidZ = (pA.z + pB.z) * 0.5 - 0.018 * S;
    const handlePts = [
      [pA.x, pA.y - 0.004 * S, pA.z],
      [pA.x * 0.82, archPeakY * 0.92, archMidZ],
      [0, archPeakY, archMidZ - 0.006 * S],
      [pB.x * 0.82, archPeakY * 0.92, archMidZ],
      [pB.x, pB.y - 0.004 * S, pB.z]
    ];
    const handleArchGeo = makeTaperedTube(handlePts, 0.0085 * S, { tubularSeg: lodSeg(20, 14), radialSeg: 8 });
    const handleArch = markNamedPart(makeMesh('carry_handle_arch', handleArchGeo, matStrap));
    animGroup.add(handleArch);
    handleArchGeo.dispose();

    const gripLen = 0.088 * S;
    const handleGripGeo = makeLatheProfile([
      [0, -gripLen * 0.5],
      [0.0115 * S, -gripLen * 0.5],
      [0.0145 * S, -gripLen * 0.36],
      [0.0130 * S, -gripLen * 0.22],
      [0.0150 * S, -gripLen * 0.08],
      [0.0135 * S, 0],
      [0.0150 * S, gripLen * 0.08],
      [0.0130 * S, gripLen * 0.22],
      [0.0145 * S, gripLen * 0.36],
      [0.0115 * S, gripLen * 0.5],
      [0, gripLen * 0.5]
    ], lodSeg(14, 8));
    const handleGrip = makeMesh('carry_handle_grip', handleGripGeo, matRubber);
    handleGrip.rotation.z = Math.PI * 0.5;
    handleGrip.position.set(0, archPeakY, archMidZ - 0.006 * S);
    animGroup.add(handleGrip);
    handleGripGeo.dispose();
  }

  // 5. Standard Sockets & Physics Collider
  addSocket('top_stack', animGroup, [0, L.bundleTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'tool']
  });
  addSocket('outlet_port', blockGroup, [0, 0, L.blockL * 0.5 + 0.008 * S], [0, 0, 0], {
    accepts: ['pipe_port', 'vfx_status', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_coiled_cord_bundle',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}