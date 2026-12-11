// Asset: string_fairy_lights | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Blueprint: Wall-mounted draped festoon fairy lights with sculpted brass brackets, dimmer box, multi-style glass bulbs, and optional ivy/clothespin garland.
// Rig: static_diorama | Align: wall-back | PBR: vinyl_chibi cozy artisan

export const meta = {
  id: 'string_fairy_lights',
  name: 'String Fairy Lights',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.35,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['wall_mounted', 'emissive_lamp', 'customizable_colorway', 'festive_decor'],
  sceneTags: ['lighting', 'fairy_lights', 'string_lights', 'lamp', 'cozy', 'holiday', 'cafe', 'festoon'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Center wall-plane reference anchor for aligning the festoon onto a wall or eave',
    slot_1: 'Left hanging clip point along the festoon swag for tiny ornaments or notes',
    slot_2: 'Center hanging clip point along the festoon swag for tiny ornaments or notes',
    slot_3: 'Right hanging clip point along the festoon swag for tiny ornaments or notes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_cafe',
      options: ['warm_cafe', 'pastel_dream', 'nordic_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    spanWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.1,
      min: 1.4,
      max: 2.8,
      step: 0.1
    },
    bulbCount: {
      type: 'number',
      group: 'structure',
      default: 7,
      min: 5,
      max: 9,
      step: 1
    },
    bulbStyle: {
      type: 'select',
      group: 'structure',
      default: 'teardrop_globe',
      options: ['teardrop_globe', 'vintage_edison', 'star_lantern']
    },
    hasGarlandDecor: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Cozy Cafe Festoon',
      values: { colorway: 'warm_cafe', accentColor: '', spanWidth: 2.1, bulbCount: 7, bulbStyle: 'teardrop_globe', hasGarlandDecor: true, nightMode: false }
    },
    compact_min: {
      label: 'Compact Minimal String',
      values: { colorway: 'nordic_brass', accentColor: '', spanWidth: 1.4, bulbCount: 5, bulbStyle: 'teardrop_globe', hasGarlandDecor: false, nightMode: false }
    },
    grand_max: {
      label: 'Grand Edison Garland',
      values: { colorway: 'warm_cafe', accentColor: '', spanWidth: 2.8, bulbCount: 9, bulbStyle: 'vintage_edison', hasGarlandDecor: true, nightMode: false }
    },
    night_or_state: {
      label: 'Starlight Night Glow',
      values: { colorway: 'pastel_dream', accentColor: '#FF9E2C', spanWidth: 2.2, bulbCount: 7, bulbStyle: 'star_lantern', hasGarlandDecor: true, nightMode: true }
    },
    alt_silhouette: {
      label: 'Nordic Edison Span',
      values: { colorway: 'nordic_brass', accentColor: '#00E5FF', spanWidth: 2.4, bulbCount: 8, bulbStyle: 'vintage_edison', hasGarlandDecor: false, nightMode: false }
    }
  },
  relatedAssets: [
    'vintage_wall_sconce',
    'paper_lantern_garland',
    'brass_table_lamp',
    'wooden_photo_clip_frame'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_cafe', 'pastel_dream', 'nordic_brass'], 'warm_cafe');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const spanWidth = clamp(options.spanWidth, 1.4, 2.8, 2.1);
  const bulbCount = clampInt(options.bulbCount, 5, 9, 7);
  const bulbStyle = pick(options.bulbStyle, ['teardrop_globe', 'vintage_edison', 'star_lantern'], 'teardrop_globe');
  const hasGarlandDecor = options.hasGarlandDecor !== undefined ? Boolean(options.hasGarlandDecor) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, spanWidth, bulbCount, bulbStyle, hasGarlandDecor, nightMode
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
    warm_cafe: {
      wood: '#9C6B3F',
      cord: '#3A3E46',
      housing: '#F4EBDC',
      brass: '#D4A24C',
      glass: '#FFF4DC',
      glowA: '#FF9E2C',
      glowB: '#FFD166',
      leaf: '#4E8C54',
      paper: '#F6E8CC'
    },
    pastel_dream: {
      wood: '#C89B7B',
      cord: '#E8DFD5',
      housing: '#FFF6F0',
      brass: '#E2B66D',
      glass: '#F0F7FF',
      glowA: '#FF8FA3',
      glowB: '#7BDFF2',
      leaf: '#68B08A',
      paper: '#FFF4E6'
    },
    nordic_brass: {
      wood: '#6E4726',
      cord: '#2B3038',
      housing: '#3E4652',
      brass: '#DFB15B',
      glass: '#E6F4FA',
      glowA: '#FFB74D',
      glowB: '#FFE082',
      leaf: '#3B6E52',
      paper: '#EAE2D3'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_cafe;
  const glowAHex = resolveHex(accentColor, pal.glowA);
  const glowBHex = resolveHex(accentColor, pal.glowB);

  const halfSpan = spanWidth * 0.5;
  const anchorY = 0.96;
  const sagDepth = 0.24 + (spanWidth - 1.4) * 0.11;
  const cordZ = 0.068;
  const cordBowZ = 0.036;
  const dimmerW = 0.116;
  const dimmerH = 0.168;
  const dimmerD = 0.052;
  const dimmerX = -halfSpan;
  const dimmerY = 0.44;
  const rRosette = 0.064;
  const rCord = 0.0085;
  const smoothVal = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    spanWidth, halfSpan, bulbCount, anchorY, sagDepth,
    cordZ, cordBowZ, dimmerW, dimmerH, dimmerD, dimmerX, dimmerY,
    rRosette, rCord, smoothVal
  });

  const evalCatenary = (u) => {
    const x = -L.halfSpan + u * L.spanWidth;
    const t = (u - 0.5) * 2;
    const arch = 1 - t * t;
    const y = L.anchorY - arch * L.sagDepth;
    const z = L.cordZ + arch * L.cordBowZ;
    return [x, y, z];
  };

  const matWood = makeMat('mat_bracket_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02
  });
  const matCord = makeMat('mat_cord_rubber', 'secondary_trim', {
    color: pal.cord, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matHousing = makeMat('mat_dimmer_body', 'primary_surface', {
    color: pal.housing, roughness: 0.44, metalness: 0.04
  });
  const matBrass = makeMat('mat_brass_hw', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_bulb_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false, side: THREE.FrontSide
  });
  const matGlowA = makeMat('mat_bulb_glow_a', 'emissive_core', {
    color: glowAHex, roughness: 0.14, metalness: 0.08,
    emissive: glowAHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: glowAHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowAHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matGlowB = makeMat('mat_bulb_glow_b', 'emissive_core', {
    color: glowBHex, roughness: 0.14, metalness: 0.08,
    emissive: glowBHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowBHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowBHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matLed = makeMat('mat_dimmer_led', 'emissive_core', {
    color: glowAHex, roughness: 0.16, metalness: 0.06,
    emissive: glowAHex, emissiveIntensity: nightMode ? 1.40 : 0.30,
    dayEmissive: glowAHex, dayEmissiveIntensity: 0.30,
    nightEmissive: glowAHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });
  const matLeaf = makeMat('mat_leaf_garland', 'cloth_accent', {
    color: pal.leaf, roughness: 0.82, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matPaper = makeMat('mat_charm_paper', 'primary_surface', {
    color: pal.paper, roughness: 0.86, metalness: 0.0
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_cafe;
    const gA = rHex(applied.accentColor, p.glowA);
    const gB = rHex(applied.accentColor, p.glowB);
    if (matByName.mat_bracket_wood) matByName.mat_bracket_wood.color.set(p.wood);
    if (matByName.mat_cord_rubber) matByName.mat_cord_rubber.color.set(p.cord);
    if (matByName.mat_dimmer_body) matByName.mat_dimmer_body.color.set(p.housing);
    if (matByName.mat_brass_hw) matByName.mat_brass_hw.color.set(p.brass);
    if (matByName.mat_bulb_glass) matByName.mat_bulb_glass.color.set(p.glass);
    if (matByName.mat_leaf_garland) matByName.mat_leaf_garland.color.set(p.leaf);
    if (matByName.mat_charm_paper) matByName.mat_charm_paper.color.set(p.paper);
    if (matByName.mat_bulb_glow_a) {
      matByName.mat_bulb_glow_a.color.set(gA);
      setDayEmissive(matByName.mat_bulb_glow_a, gA, 0.24);
      setNightEmissive(matByName.mat_bulb_glow_a, gA, 1.55);
    }
    if (matByName.mat_bulb_glow_b) {
      matByName.mat_bulb_glow_b.color.set(gB);
      setDayEmissive(matByName.mat_bulb_glow_b, gB, 0.22);
      setNightEmissive(matByName.mat_bulb_glow_b, gB, 1.45);
    }
    if (matByName.mat_dimmer_led) {
      matByName.mat_dimmer_led.color.set(gA);
      setDayEmissive(matByName.mat_dimmer_led, gA, 0.30);
      setNightEmissive(matByName.mat_dimmer_led, gA, 1.40);
    }
  });

  const rosetteGeo = makeLatheProfile([
    [0, 0],
    [L.rRosette, 0],
    [L.rRosette, 0.012],
    [L.rRosette * 0.88, 0.022],
    [L.rRosette * 0.62, 0.028],
    [0, 0.028]
  ], 18);
  const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.032, 0],
    [0.034, 0.008],
    [0.024, 0.016],
    [0.018, 0.022],
    [0, 0.022]
  ], 14));
  const hookGeo = makeTaperedTube([
    [0, 0, 0.020],
    [0, -0.004, 0.044],
    [0, -0.012, L.cordZ],
    [0, 0.004, L.cordZ + 0.016],
    [0, 0.020, L.cordZ + 0.010]
  ], [0.008, 0.0075, 0.007, 0.0065, 0.005], 14, 8);
  const screwGeo = new THREE.SphereGeometry(0.0075, 8, 6);

  for (const [sideIdx, sx] of [-1, 1].entries()) {
    const tag = sideIdx === 0 ? 'l' : 'r';
    const bx = sx * L.halfSpan;

    const rosette = markNamedPart(makeMesh(`mount_bracket_${tag}`, rosetteGeo, matWood));
    rosette.rotation.x = Math.PI * 0.5;
    rosette.position.set(bx, L.anchorY, 0);
    animGroup.add(rosette);

    const flange = makeMesh(`mount_flange_${tag}`, flangeGeo, matBrass);
    flange.rotation.x = Math.PI * 0.5;
    flange.position.set(bx, L.anchorY, 0.024);
    animGroup.add(flange);

    const hook = markNamedPart(makeMesh(`mount_hook_${tag}`, hookGeo, matBrass));
    hook.position.set(bx, L.anchorY, 0);
    animGroup.add(hook);

    for (const [si, sy] of [-1, 1].entries()) {
      const screw = makeMesh(`mount_screw_${tag}_${si + 1}`, screwGeo, matBrass);
      screw.position.set(bx, L.anchorY + sy * (L.rRosette * 0.68), 0.026);
      animGroup.add(screw);
    }
  }
  rosetteGeo.dispose();
  flangeGeo.dispose();
  hookGeo.dispose();
  screwGeo.dispose();

  const dimmerGeo = makeRecessedPanel(L.dimmerW, L.dimmerH, L.dimmerD, 0.013, 0.012, 0.008, { face: '+z' });
  const dimmerBox = markNamedPart(makeMesh('dimmer_box', dimmerGeo, matHousing));
  dimmerBox.position.set(L.dimmerX, L.dimmerY, L.dimmerD * 0.5);
  animGroup.add(dimmerBox);
  dimmerGeo.dispose();

  const dimmerBackPadGeo = makeRoundedBox(L.dimmerW * 0.86, L.dimmerH * 0.86, 0.008, 0.003, 1, L.smoothVal);
  const dimmerBackPad = makeMesh('dimmer_wall_pad', dimmerBackPadGeo, matCord);
  dimmerBackPad.position.set(L.dimmerX, L.dimmerY, 0.004);
  animGroup.add(dimmerBackPad);
  dimmerBackPadGeo.dispose();

  const glandGeo = makeLatheProfile([
    [0, 0],
    [0.015, 0],
    [0.015, 0.012],
    [0.011, 0.022],
    [0, 0.022]
  ], 10);
  const cableGland = makeMesh('dimmer_cable_gland', glandGeo, matBrass);
  cableGland.position.set(L.dimmerX, L.dimmerY + L.dimmerH * 0.5 - 0.004, L.dimmerD * 0.52);
  animGroup.add(cableGland);
  glandGeo.dispose();

  const knobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.026, 0],
    [0.026, 0.014],
    [0.022, 0.022],
    [0.018, 0.024],
    [0, 0.024]
  ], 14));
  const dimmerKnob = markNamedPart(makeMesh('dimmer_rotary_knob', knobGeo, matBrass));
  dimmerKnob.rotation.x = Math.PI * 0.5;
  dimmerKnob.position.set(L.dimmerX, L.dimmerY + 0.026, L.dimmerD - 0.012);
  animGroup.add(dimmerKnob);
  knobGeo.dispose();

  const toggleGeo = makeRoundedBox(0.020, 0.026, 0.014, 0.004, 1, 2.4);
  const toggleBtn = makeMesh('dimmer_toggle_switch', toggleGeo, matCord);
  toggleBtn.position.set(L.dimmerX - 0.022, L.dimmerY - 0.040, L.dimmerD - 0.007);
  animGroup.add(toggleBtn);
  toggleGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.008, 10, 8);
  const statusLed = makeMesh('dimmer_status_led', ledGeo, matLed, false);
  statusLed.position.set(L.dimmerX + 0.022, L.dimmerY - 0.040, L.dimmerD - 0.008);
  animGroup.add(statusLed);
  ledGeo.dispose();

  const matDimmerDecal = makeCanvasDecal('mat_dimmer_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF4DC';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FAIRY', w * 0.5, h * 0.38, w - 28);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('DIMMER', w * 0.5, h * 0.70, w - 28);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.15 });
  mountSurfaceDecal('dimmer_nameplate_decal', dimmerBox, matDimmerDecal, [L.dimmerW * 0.72, 0.032], {
    face: '+z',
    offsetUV: [0, -0.010],
    surfaceOffset: 0.0045,
    insideRecess: true,
    recessDepth: 0.012,
    parent: animGroup
  });

  const leadPts = [
    [L.dimmerX, L.anchorY - 0.004, L.cordZ],
    [L.dimmerX - 0.036, L.anchorY - 0.12, L.cordZ * 0.85],
    [L.dimmerX - 0.028, (L.anchorY + L.dimmerY) * 0.5, L.dimmerD * 0.72],
    [L.dimmerX, L.dimmerY + L.dimmerH * 0.5 + 0.010, L.dimmerD * 0.52]
  ];
  const leadGeo = makeTaperedTube(leadPts, L.rCord * 0.92, 16, 8);
  const leadCord = markNamedPart(makeMesh('dimmer_lead_cord', leadGeo, matCord));
  animGroup.add(leadCord);
  leadGeo.dispose();

  const swagPts = [];
  const swagSamples = 20;
  for (let i = 0; i <= swagSamples; i++) {
    swagPts.push(evalCatenary(i / swagSamples));
  }
  const swagGeo = makeTaperedTube(swagPts, L.rCord, 36, 8);
  const mainCord = markNamedPart(makeMesh('main_cord_swag', swagGeo, matCord));
  animGroup.add(mainCord);
  swagGeo.dispose();

  const spliceGeo = makeRoundedBox(0.024, 0.024, 0.024, 0.007, 1, 2.4);
  const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.015, 0],
    [0.016, 0.008],
    [0.014, 0.016],
    [0.016, 0.024],
    [0.011, 0.032],
    [0.008, 0.036],
    [0, 0.036]
  ], 12));

  let bulbGlassGeo;
  let filamentGeo;
  if (bulbStyle === 'vintage_edison') {
    bulbGlassGeo = makeLatheProfile([
      [0, -0.118],
      [0.020, -0.114],
      [0.036, -0.092],
      [0.038, -0.062],
      [0.026, -0.032],
      [0.015, -0.010],
      [0.014, 0],
      [0, 0]
    ], 14);
    filamentGeo = makeLatheProfile([
      [0, -0.088],
      [0.008, -0.082],
      [0.006, -0.048],
      [0.005, -0.012],
      [0, -0.006]
    ], 8);
  } else if (bulbStyle === 'star_lantern') {
    const starOuter = [];
    const starInner = [];
    for (let k = 0; k < 10; k++) {
      const a = (k / 10) * Math.PI * 2 - Math.PI * 0.5;
      const rO = k % 2 === 0 ? 0.056 : 0.026;
      const rI = k % 2 === 0 ? 0.024 : 0.011;
      starOuter.push([Math.cos(a) * rO, Math.sin(a) * rO]);
      starInner.push([Math.cos(a) * rI, Math.sin(a) * rI]);
    }
    bulbGlassGeo = makeBeveledExtrude(starOuter, 0.026, 0.010, { axis: 'z', cornerRadius: 0.005, bevelSegments: 2 });
    bulbGlassGeo.translate(0, -0.052, 0);
    filamentGeo = makeBeveledExtrude(starInner, 0.012, 0.004, { axis: 'z', cornerRadius: 0.002, bevelSegments: 1 });
    filamentGeo.translate(0, -0.052, 0);
  } else {
    bulbGlassGeo = makeLatheProfile([
      [0, -0.092],
      [0.024, -0.088],
      [0.038, -0.066],
      [0.036, -0.040],
      [0.020, -0.016],
      [0.014, 0],
      [0, 0]
    ], 14);
    filamentGeo = makeLatheProfile([
      [0, -0.068],
      [0.012, -0.062],
      [0.014, -0.048],
      [0.007, -0.022],
      [0, -0.014]
    ], 8);
  }

  const cageRingGeo = bulbStyle === 'vintage_edison' ? new THREE.TorusGeometry(0.044, 0.0032, 6, 16) : null;
  const cageArchGeo = bulbStyle === 'vintage_edison' ? new THREE.TorusGeometry(0.058, 0.0032, 6, 18) : null;

  for (let i = 0; i < L.bulbCount; i++) {
    const u = L.bulbCount === 1 ? 0.5 : 0.11 + (i / (L.bulbCount - 1)) * 0.78;
    const [cx, cy, cz] = evalCatenary(u);
    const dropLen = 0.072 + (i % 2) * 0.016;
    const dropEndY = cy - dropLen;
    const capBotY = dropEndY - 0.028;
    const glowMat = i % 2 === 0 ? matGlowA : matGlowB;

    const splice = makeMesh(`bulb_splice_${i + 1}`, spliceGeo, matCord);
    splice.position.set(cx, cy, cz);
    animGroup.add(splice);

    makeStrutBetween(
      `bulb_drop_${i + 1}`,
      [cx, cy, cz],
      [cx, dropEndY, cz],
      0.0048,
      matCord,
      { embed: 0.008, radialSeg: 6, parent: animGroup }
    );

    const cap = makeMesh(`bulb_cap_${i + 1}`, capGeo, matBrass);
    cap.position.set(cx, capBotY, cz);
    animGroup.add(cap);

    const filament = makeMesh(`bulb_filament_${i + 1}`, filamentGeo, glowMat, false);
    filament.position.set(cx, capBotY + 0.006, cz);
    animGroup.add(filament);

    const glass = i === Math.floor(L.bulbCount / 2)
      ? markNamedPart(makeMesh(`bulb_glass_${i + 1}`, bulbGlassGeo, matGlass, false))
      : makeMesh(`bulb_glass_${i + 1}`, bulbGlassGeo, matGlass, false);
    glass.position.set(cx, capBotY + 0.006, cz);
    animGroup.add(glass);

    if (bulbStyle === 'vintage_edison' && cageRingGeo && cageArchGeo) {
      const cageEq = makeMesh(`bulb_cage_eq_${i + 1}`, cageRingGeo, matBrass);
      cageEq.rotation.x = Math.PI * 0.5;
      cageEq.position.set(cx, capBotY - 0.068, cz);
      animGroup.add(cageEq);

      for (const [ai, angY] of [0, Math.PI * 0.5].entries()) {
        const cageArch = makeMesh(`bulb_cage_arch_${i + 1}_${ai + 1}`, cageArchGeo, matBrass);
        cageArch.scale.set(0.76, 1.05, 0.76);
        cageArch.rotation.y = angY;
        cageArch.position.set(cx, capBotY - 0.060, cz);
        animGroup.add(cageArch);
      }
    }
  }

  spliceGeo.dispose();
  capGeo.dispose();
  bulbGlassGeo.dispose();
  filamentGeo.dispose();
  if (cageRingGeo) cageRingGeo.dispose();
  if (cageArchGeo) cageArchGeo.dispose();

  if (hasGarlandDecor) {
    const vinePts = [];
    const vineSamples = 32;
    for (let i = 0; i <= vineSamples; i++) {
      const u = 0.03 + (i / vineSamples) * 0.94;
      const [vx, vy, vz] = evalCatenary(u);
      const phase = u * Math.PI * 10;
      vinePts.push([vx, vy + Math.sin(phase) * 0.015, vz + Math.cos(phase) * 0.015]);
    }
    const vineGeo = makeTaperedTube(vinePts, 0.0046, 36, 6);
    const vineMesh = markNamedPart(makeMesh('garland_ivy_vine', vineGeo, matLeaf));
    animGroup.add(vineMesh);
    vineGeo.dispose();

    const leafGeo = makeBeveledExtrude([
      [0, 0], [0.018, 0.012], [0.022, 0.030], [0, 0.048], [-0.022, 0.030], [-0.018, 0.012]
    ], 0.004, 0.0015, { axis: 'z', cornerRadius: 0.004, bevelSegments: 1 });
    const leafCount = 12;
    for (let li = 0; li < leafCount; li++) {
      const u = 0.07 + (li / (leafCount - 1)) * 0.86;
      const [lx, ly, lz] = evalCatenary(u);
      const phase = u * Math.PI * 10;
      const leaf = makeMesh(`garland_leaf_${li + 1}`, leafGeo, matLeaf);
      leaf.position.set(lx, ly + Math.sin(phase) * 0.013, lz + Math.cos(phase) * 0.013);
      const tiltSign = li % 2 === 0 ? 1 : -1;
      leaf.rotation.set(0.35 + (rand() - 0.5) * 0.25, tiltSign * 0.45, tiltSign * (0.85 + rand() * 0.35));
      animGroup.add(leaf);
    }
    leafGeo.dispose();

    const matCharmDecal = makeCanvasDecal('mat_charm_card_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFF4E0';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#3B5168';
      ctx2d.fillRect(14, 14, w - 28, h - 42);
      ctx2d.fillStyle = '#FFD166';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.42, 22, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = '#5A4332';
      ctx2d.font = 'bold 16px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('COZY', w * 0.5, h - 14, w - 24);
    }, { width: 128, height: 144, roughness: 0.78, metalness: 0.0 });

    const pinGeo = makeRoundedBox(0.014, 0.044, 0.016, 0.003, 1, 2.2);
    const cardGeo = makeRoundedBox(0.078, 0.092, 0.006, 0.002, 1, 2.2);
    const charmUs = [0.27, 0.50, 0.73];
    for (const [ci, cu] of charmUs.entries()) {
      const [px, py, pz] = evalCatenary(cu);
      const pin = makeMesh(`garland_clothespin_${ci + 1}`, pinGeo, matWood);
      pin.position.set(px, py - 0.008, pz + 0.006);
      pin.rotation.z = (rand() - 0.5) * 0.14;
      animGroup.add(pin);

      const card = makeMesh(`garland_photo_card_${ci + 1}`, cardGeo, matPaper);
      card.position.set(px, py - 0.068, pz + 0.006);
      card.rotation.z = (rand() - 0.5) * 0.12;
      animGroup.add(card);

      mountSurfaceDecal(`garland_card_art_${ci + 1}`, card, matCharmDecal, [0.068, 0.080], {
        face: '+z',
        surfaceOffset: 0.0035,
        parent: animGroup
      });
    }
    pinGeo.dispose();
    cardGeo.dispose();
  }

  addSocket('wall_mount', animGroup, [0, L.anchorY, 0], [0, 0, 0], {
    provides: 'prop_small',
    accepts: ['vfx_status']
  });
  for (const [si, su] of [0.27, 0.50, 0.73].entries()) {
    const [sx, sy, sz] = evalCatenary(su);
    addSocket(`slot_${si + 1}`, animGroup, [sx, sy - 0.028, sz + 0.010], [0, 0, 0], {
      accepts: ['prop_small', 'pickup']
    });
  }

  addAutoCollider(animGroup, {
    name: 'col_fairy_lights_span',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}