// Asset: retro_kitchen_scale | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Style: vinyl_chibi
// Countertop analog kitchen scale with backlit dial, animated needle, spring pan, and side tare lever.

export const meta = {
  id: 'retro_kitchen_scale',
  name: 'Retro Mechanical Kitchen Scale',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.28,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'weighing_mechanism', 'readable_dial', 'customizable_colorway'],
  sceneTags: ['kitchen', 'scale', 'retro', 'baking', 'analog', 'gauge', 'prop', 'appliance'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center of weighing bowl or tray platform for ingredients, bowls, or small props',
    interior_socket: 'Inner weighing pan anchor moving vertically with spring deflection'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mint_cream',
      options: ['mint_cream', 'cherry_retro', 'matte_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.29,
      min: 0.24,
      max: 0.36,
      step: 0.01
    },
    hasWeighingBowl: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    loadWeight: {
      type: 'number',
      group: 'state',
      default: 0.35,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Mint Bakery Scale',
      values: { colorway: 'mint_cream', accentColor: '', bodyWidth: 0.29, hasWeighingBowl: true, loadWeight: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Espresso Tray Scale',
      values: { colorway: 'matte_slate', accentColor: '', bodyWidth: 0.24, hasWeighingBowl: false, loadWeight: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Cherry Patisserie Scale',
      values: { colorway: 'cherry_retro', accentColor: '', bodyWidth: 0.36, hasWeighingBowl: true, loadWeight: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late-Night Backlit Scale',
      values: { colorway: 'mint_cream', accentColor: '#FF9E2C', bodyWidth: 0.30, hasWeighingBowl: true, loadWeight: 0.70, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Slate Flat-Tray Scale',
      values: { colorway: 'matte_slate', accentColor: '#00E5FF', bodyWidth: 0.34, hasWeighingBowl: false, loadWeight: 0.20, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'vintage_stand_mixer',
    'analog_kitchen_timer',
    'retro_espresso_machine',
    'ceramic_mixing_bowl_set'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeBeveledExtrude, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mint_cream', 'cherry_retro', 'matte_slate'], 'mint_cream');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.24, 0.36, 0.29);
  const hasWeighingBowl = options.hasWeighingBowl !== undefined ? Boolean(options.hasWeighingBowl) : true;
  const loadWeight = clamp(options.loadWeight, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasWeighingBowl, loadWeight, nightMode, scale: scaleVal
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
    mint_cream:   { enamel: '#7AC7B8', plinth: '#E8E3D6', steel: '#C2CDD8', brass: '#D4A24C', rubber: '#323840', needle: '#D93B48', glow: '#FF9E2C' },
    cherry_retro: { enamel: '#C93B4B', plinth: '#F2E7D5', steel: '#C6D0DA', brass: '#DFAA4E', rubber: '#2F333B', needle: '#F2B83B', glow: '#FFAE42' },
    matte_slate:  { enamel: '#465262', plinth: '#2F3640', steel: '#B8C4D0', brass: '#C99B49', rubber: '#232830', needle: '#FF5C35', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.mint_cream;
  const glowHex = resolveHex(accentColor, pal.glow);
  const needleHex = resolveHex(accentColor, pal.needle);

  const S = scaleVal;
  const bodyW = bodyWidth * S;
  const bodyH = 0.215 * S;
  const bodyD = 0.245 * S;
  const footH = 0.020 * S;
  const rFoot = 0.022 * S;
  const plinthH = 0.032 * S;
  const plinthBotY = footH - 0.004 * S;
  const plinthTopY = plinthBotY + plinthH;
  const bodyBotY = plinthTopY - 0.006 * S;
  const bodyTopY = bodyBotY + bodyH;
  const rDialOuter = Math.min(bodyW * 0.36, bodyH * 0.38);
  const rDialFace = rDialOuter * 0.84;
  const dialCenterY = bodyBotY + bodyH * 0.55;
  const dialMountZ = bodyD * 0.26;
  const dialDrumDepth = bodyD * 0.25;
  const dialFaceZ = dialMountZ + dialDrumDepth;
  const panTravel = 0.026 * S;
  const panBaseY = bodyTopY + 0.054 * S;
  const bowlH = 0.092 * S;
  const bowlWall = 0.010 * S;
  const rBowlBot = bodyW * 0.34;
  const rBowlTop = bodyW * 0.62;
  const rKnob = 0.019 * S;
  const rLeverKnob = 0.018 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);

  const L = strictLayout({
    S, bodyW, bodyH, bodyD, footH, rFoot, plinthH, plinthBotY, plinthTopY,
    bodyBotY, bodyTopY, rDialOuter, rDialFace, dialCenterY, dialMountZ,
    dialDrumDepth, dialFaceZ, panTravel, panBaseY, bowlH, bowlWall,
    rBowlBot, rBowlTop, rKnob, rLeverKnob, smooth, hasWeighingBowl
  });

  const matEnamel = makeMat('mat_scale_enamel', 'primary_surface', {
    color: pal.enamel, roughness: 0.42, metalness: 0.06,
    clearcoat: 0.35, clearcoatRoughness: 0.18, aoMode: 'warm'
  });
  const matPlinth = makeMat('mat_scale_plinth', 'secondary_trim', {
    color: pal.plinth, roughness: 0.48, metalness: 0.04, aoMode: 'warm'
  });
  const matSteel = makeMat('mat_scale_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microTexture: true, microKind: 'metal', normalScale: 0.14
  });
  const matBrass = makeMat('mat_scale_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
    microTexture: true, microKind: 'knurled_grip', normalScale: 0.18
  });
  const matRubber = makeMat('mat_scale_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.22
  });
  const matNeedle = makeMat('mat_scale_needle', 'cloth_accent', {
    color: needleHex, roughness: 0.34, metalness: 0.08
  });
  const matGlow = makeMat('mat_scale_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.15,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_scale_glass', 'glass_clear', {
    color: '#D8F0FF', roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide
  });

  const matDialDecal = makeCanvasDecal('mat_scale_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.47;
    ctx2d.fillStyle = '#FFF7E8';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#3A414A';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.92, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.56, 0, Math.PI * 2);
    ctx2d.stroke();

    const totalTicks = 50;
    for (let i = 0; i < totalTicks; i++) {
      const ang = -Math.PI * 0.5 + (i / totalTicks) * Math.PI * 2;
      const isMajor = i % 10 === 0;
      const isMid = i % 5 === 0;
      const r0 = r * (isMajor ? 0.72 : isMid ? 0.79 : 0.84);
      const r1 = r * 0.90;
      ctx2d.strokeStyle = isMajor ? '#C93B4B' : '#2E333B';
      ctx2d.lineWidth = isMajor ? 5 : isMid ? 3 : 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
      ctx2d.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#262C34';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    const labels = ['0', '1', '2', '3', '4'];
    for (let i = 0; i < 5; i++) {
      const ang = -Math.PI * 0.5 + (i / 5) * Math.PI * 2;
      const rl = r * 0.61;
      ctx2d.fillText(labels[i], cx + Math.cos(ang) * rl, cy + Math.sin(ang) * rl, 48);
    }

    ctx2d.fillStyle = '#525964';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('KG · MAX 5', cx, cy + r * 0.28, r * 0.9);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('PRECISION', cx, cy - r * 0.25, r * 0.8);
  }, {
    width: 512, height: 512, clipCircle: true,
    roughness: 0.34, metalness: 0.02,
    emissive: glowHex, emissiveIntensity: nightMode ? 0.55 : 0.0,
    dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.55,
    nightUseAccent: true
  });

  const matBackPlateDecal = makeCanvasDecal('mat_scale_back_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('KITCHEN SCALE NO.5', w * 0.5, h * 0.36, w - 36);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('CALIBRATED · 5000G', w * 0.5, h * 0.68, w - 36);
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.22 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mint_cream;
    const gHex = rHex(applied.accentColor, p.glow);
    const nHex = rHex(applied.accentColor, p.needle);
    if (matByName.mat_scale_enamel) matByName.mat_scale_enamel.color.set(p.enamel);
    if (matByName.mat_scale_plinth) matByName.mat_scale_plinth.color.set(p.plinth);
    if (matByName.mat_scale_steel) matByName.mat_scale_steel.color.set(p.steel);
    if (matByName.mat_scale_brass) matByName.mat_scale_brass.color.set(p.brass);
    if (matByName.mat_scale_rubber) matByName.mat_scale_rubber.color.set(p.rubber);
    if (matByName.mat_scale_needle) matByName.mat_scale_needle.color.set(nHex);
    if (matByName.mat_scale_glow) {
      matByName.mat_scale_glow.color.set(gHex);
      setDayEmissive(matByName.mat_scale_glow, gHex, 0.15);
      setNightEmissive(matByName.mat_scale_glow, gHex, 1.45);
    }
    if (matByName.mat_scale_dial_decal) {
      setDayEmissive(matByName.mat_scale_dial_decal, '#000000', 0.0);
      setNightEmissive(matByName.mat_scale_dial_decal, gHex, 0.55);
    }
  });

  // 1. Four non-slip rubber feet with brass collars
  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 0.92, 0], [L.rFoot, L.footH * 0.35],
    [L.rFoot * 0.86, L.footH], [0, L.footH]
  ], 14);
  const footCollarGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 0.94, 0], [L.rFoot * 0.94, 0.007 * S], [0, 0.007 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const fx = sx * (L.bodyW * 0.42);
      const fz = sz * (L.bodyD * 0.40);
      const foot = makeMesh(`scale_foot_${tag}`, footGeo, matRubber);
      foot.position.set(fx, 0, fz);
      animGroup.add(foot);

      const collar = makeMesh(`scale_foot_collar_${tag}`, footCollarGeo, matBrass);
      collar.position.set(fx, L.footH - 0.008 * S, fz);
      animGroup.add(collar);
    }
  }
  footGeo.dispose();
  footCollarGeo.dispose();

  // 2. Stepped base plinth & tapered retro enamel housing
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.bodyW * 1.06, L.plinthH, L.bodyD * 1.06, 0.012 * S,
    { segments: 2, smoothness: L.smooth, taper: 0.94 }
  ));
  const plinthMesh = markNamedPart(makeMesh('scale_base_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.plinthBotY + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const bodyGeo = makeRoundedBox(
    L.bodyW, L.bodyH, L.bodyD, 0.026 * S,
    { segments: 3, smoothness: L.smooth, taper: 0.84 }
  );
  const bodyMesh = markNamedPart(makeMesh('scale_main_body', bodyGeo, matEnamel));
  bodyMesh.position.set(0, L.bodyBotY + L.bodyH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Chrome waist belt trim around lower body
  const waistGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.bodyW * 1.015, 0.014 * S, L.bodyD * 1.015, 0.006 * S,
    { segments: 2, smoothness: 2.5 }
  ));
  const waistMesh = makeMesh('scale_waist_trim', waistGeo, matSteel);
  waistMesh.position.set(0, L.bodyBotY + 0.022 * S, 0);
  animGroup.add(waistMesh);
  waistGeo.dispose();

  // 3. Front dial housing, chrome bezel, 512px gauge decal, 3D needle & domed glass lens
  const dialDrumGeo = makeLatheProfile([
    [0, 0], [L.rDialFace, 0], [L.rDialFace, L.dialDrumDepth], [0, L.dialDrumDepth]
  ], 28);
  const dialDrumMesh = markNamedPart(makeMesh('scale_dial_drum', dialDrumGeo, matPlinth));
  dialDrumMesh.rotation.x = Math.PI * 0.5;
  dialDrumMesh.position.set(0, L.dialCenterY, L.dialMountZ);
  animGroup.add(dialDrumMesh);
  dialDrumGeo.dispose();

  const rBezelIn = L.rDialFace * 0.96;
  const rBezelOut = L.rDialOuter;
  const bezelLen = L.dialDrumDepth + 0.024 * S;
  const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [rBezelIn, 0],
    [rBezelOut * 0.96, 0],
    [rBezelOut, 0.012 * S],
    [rBezelOut, bezelLen - 0.010 * S],
    [rBezelOut * 0.95, bezelLen],
    [rBezelIn * 1.02, bezelLen],
    [rBezelIn, bezelLen - 0.008 * S],
    [rBezelIn, 0]
  ], 30));
  const bezelMesh = markNamedPart(makeMesh('scale_dial_bezel', bezelGeo, matSteel));
  bezelMesh.rotation.x = Math.PI * 0.5;
  bezelMesh.position.set(0, L.dialCenterY, L.dialMountZ);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  mountSurfaceDecal('scale_dial_face_decal', dialDrumMesh, matDialDecal, [L.rDialFace * 1.82, L.rDialFace * 1.82], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  // Illuminated status jewel above dial bezel
  const jewelFrameGeo = makeLatheProfile([
    [0, 0], [0.013 * S, 0], [0.013 * S, 0.014 * S], [0.009 * S, 0.016 * S], [0, 0.016 * S]
  ], 14);
  const jewelFrame = makeMesh('scale_lamp_bezel', jewelFrameGeo, matBrass);
  jewelFrame.rotation.x = Math.PI * 0.5;
  jewelFrame.position.set(0, L.dialCenterY + L.rDialOuter + 0.010 * S, L.bodyD * 0.40);
  animGroup.add(jewelFrame);
  jewelFrameGeo.dispose();

  const jewelMesh = makeMesh('scale_lamp_jewel', new THREE.SphereGeometry(0.009 * S, 10, 8), matGlow, false);
  jewelMesh.position.set(0, L.dialCenterY + L.rDialOuter + 0.010 * S, L.bodyD * 0.40 + 0.014 * S);
  animGroup.add(jewelMesh);

  // Rotating dial needle pivot (zeroed rest pose; clockwise sweep = -Z)
  const needlePivot = markNamedPart(mountPivotAtLocal('needle_pivot', animGroup, [0, L.dialCenterY, L.dialFaceZ + 0.009 * S], {
    role: 'dial_needle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-320, 0] },
    defaultOpenRatio: loadWeight
  }));
  const needleOffset = makeOffsetGroup(needlePivot, 'needle_angle_offset', {
    rot: [0, 0, -loadWeight * Math.PI * 1.65]
  });

  const needleLen = L.rDialFace * 0.78;
  const needleTail = L.rDialFace * 0.24;
  const needleGeo = makeBeveledExtrude([
    [-0.0045 * S, -needleTail],
    [0.0045 * S, -needleTail],
    [0.0065 * S, 0],
    [0.0018 * S, needleLen],
    [-0.0018 * S, needleLen],
    [-0.0065 * S, 0]
  ], 0.004 * S, 0.001 * S, { axis: 'z', cornerRadius: 0.001 * S, bevelSegments: 1 });
  const needleMesh = markNamedPart(makeMesh('scale_dial_needle', needleGeo, matNeedle, false));
  needleOffset.add(needleMesh);
  needleGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, 0], [0.012 * S, 0], [0.010 * S, 0.006 * S], [0.004 * S, 0.008 * S], [0, 0.008 * S]
  ], 14);
  const needleCap = makeMesh('scale_needle_cap', capGeo, matBrass, false);
  needleCap.rotation.x = Math.PI * 0.5;
  needleCap.position.set(0, 0, 0.001 * S);
  needleOffset.add(needleCap);
  capGeo.dispose();

  // Convex glass lens over dial face
  const glassGeo = makeLatheProfile([
    [L.rDialFace * 0.96, 0],
    [L.rDialFace * 0.70, 0.008 * S],
    [L.rDialFace * 0.36, 0.013 * S],
    [0, 0.015 * S]
  ], 24);
  const glassMesh = markNamedPart(makeMesh('scale_dial_glass', glassGeo, matGlass, false));
  glassMesh.rotation.x = Math.PI * 0.5;
  glassMesh.position.set(0, L.dialCenterY, L.dialFaceZ + 0.016 * S);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // Front under-dial knurled tare knob
  const tareKnobGeo = makeLatheProfile([
    [0, 0], [L.rKnob * 0.55, 0], [L.rKnob * 0.55, 0.014 * S],
    [L.rKnob, 0.016 * S], [L.rKnob, 0.030 * S], [L.rKnob * 0.85, 0.034 * S], [0, 0.034 * S]
  ], 18);
  const tareKnob = markNamedPart(makeMesh('scale_front_tare_knob', tareKnobGeo, matBrass));
  tareKnob.rotation.x = Math.PI * 0.5;
  tareKnob.position.set(0, L.bodyBotY + 0.044 * S, L.bodyD * 0.44);
  animGroup.add(tareKnob);
  tareKnobGeo.dispose();

  // 4. Right-side (-X) interactive tare/lock lever (hinge_mechanism anchor)
  const leverX = -L.bodyW * 0.44;
  const leverY = L.bodyBotY + L.bodyH * 0.54;
  const bossGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.022 * S, 0.018 * S], [0.016 * S, 0.022 * S], [0, 0.022 * S]
  ], 16);
  const leverBoss = makeMesh('scale_lever_boss', bossGeo, matBrass);
  leverBoss.rotation.z = Math.PI * 0.5;
  leverBoss.position.set(leverX + 0.008 * S, leverY, 0);
  animGroup.add(leverBoss);
  bossGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [leverX - 0.008 * S, leverY, 0], {
    role: 'tare_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-25, 35] },
    defaultOpenRatio: loadWeight
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_angle_offset', {
    rot: [loadWeight * 0.42, 0, 0]
  });

  const leverArmGeo = makeTaperedTube([
    [0.012 * S, 0, 0],
    [-0.018 * S, 0.006 * S, 0],
    [-0.032 * S, 0.038 * S, 0.008 * S],
    [-0.034 * S, 0.072 * S, 0.014 * S]
  ], [0.0065 * S, 0.0058 * S, 0.0052 * S, 0.0046 * S], 12, 10);
  const leverArm = markNamedPart(makeMesh('scale_tare_lever_arm', leverArmGeo, matSteel));
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const leverKnob = makeMesh('scale_tare_lever_knob', new THREE.SphereGeometry(L.rLeverKnob, 12, 10), matNeedle);
  leverKnob.position.set(-0.034 * S, 0.080 * S, 0.015 * S);
  leverOffset.add(leverKnob);

  // Left-side (+X) decorative louver ribs for balanced asymmetry
  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.008 * S, L.bodyD * 0.48, 0.003 * S, 1, 2.5));
  for (let i = 0; i < 3; i++) {
    const louver = makeMesh(`scale_side_louver_${i + 1}`, louverGeo, matSteel);
    louver.position.set(L.bodyW * 0.445, L.bodyBotY + L.bodyH * (0.44 + i * 0.11), 0);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  // 5. Rear (-Z) recessed service hatch, brass rivets, spec nameplate & fine-tune wheel
  const backHatchGeo = makeRecessedPanel(
    L.bodyW * 0.62, L.bodyH * 0.56, 0.022 * S, 0.014 * S, 0.010 * S, 0.004 * S,
    { upAxis: '-z' }
  );
  const backHatch = markNamedPart(makeMesh('scale_back_hatch', backHatchGeo, matPlinth));
  backHatch.position.set(0, L.bodyBotY + L.bodyH * 0.54, -L.bodyD * 0.46);
  animGroup.add(backHatch);
  backHatchGeo.dispose();

  const plateMeshGeo = makeRoundedBox(L.bodyW * 0.46, L.bodyH * 0.24, 0.008 * S, 0.002 * S, 1, 2.6);
  const plateMesh = markNamedPart(makeMesh('scale_back_nameplate', plateMeshGeo, matSteel));
  plateMesh.position.set(0, L.bodyBotY + L.bodyH * 0.62, -L.bodyD * 0.474);
  animGroup.add(plateMesh);
  plateMeshGeo.dispose();

  mountSurfaceDecal('scale_back_plate_decal', plateMesh, matBackPlateDecal, [L.bodyW * 0.42, L.bodyH * 0.20], {
    face: '-z',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  const backWheelGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.014 * S, 0.014 * S],
    [0.022 * S, 0.016 * S], [0.022 * S, 0.028 * S], [0.018 * S, 0.032 * S], [0, 0.032 * S]
  ], 18);
  const backWheel = markNamedPart(makeMesh('scale_back_cal_wheel', backWheelGeo, matBrass));
  backWheel.rotation.x = -Math.PI * 0.5;
  backWheel.position.set(0, L.bodyBotY + L.bodyH * 0.36, -L.bodyD * 0.465);
  animGroup.add(backWheel);
  backWheelGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.006 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const rv = makeMesh(`scale_back_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(sx * L.bodyW * 0.27, L.bodyBotY + L.bodyH * 0.54 + sy * L.bodyH * 0.23, -L.bodyD * 0.472);
      animGroup.add(rv);
    }
  }
  rivetGeo.dispose();

  // 6. Top spring column, rubber dust bellows & prismatic weighing pan assembly
  const collarGeo = makeLatheProfile([
    [0, 0], [0.048 * S, 0], [0.048 * S, 0.012 * S],
    [0.038 * S, 0.020 * S], [0.028 * S, 0.022 * S], [0, 0.022 * S]
  ], 22);
  const topCollar = markNamedPart(makeMesh('scale_top_collar', collarGeo, matSteel));
  topCollar.position.set(0, L.bodyTopY - 0.006 * S, 0);
  animGroup.add(topCollar);
  collarGeo.dispose();

  const bellowsGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.033 * S, 0.009 * S], [0.026 * S, 0.018 * S],
    [0.032 * S, 0.027 * S], [0.024 * S, 0.036 * S], [0, 0.036 * S]
  ], 18);
  const bellowsMesh = makeMesh('scale_dust_bellows', bellowsGeo, matRubber);
  bellowsMesh.position.set(0, L.bodyTopY + 0.010 * S, 0);
  animGroup.add(bellowsMesh);
  bellowsGeo.dispose();

  const panSlidePivot = markNamedPart(mountPivotAtLocal('pan_slide_pivot', animGroup, [0, L.panBaseY, 0], {
    role: 'pan_spring_slide',
    kind: 'prismatic_slide',
    axes: ['y'],
    limitsMeters: { y: [-L.panTravel, 0] },
    defaultOpenRatio: loadWeight
  }));
  const panOffset = makeOffsetGroup(panSlidePivot, 'pan_slide_offset', {
    pos: [0, -loadWeight * L.panTravel, 0]
  });

  const shaftGeo = makeLatheProfile([
    [0, -0.056 * S], [0.018 * S, -0.056 * S], [0.018 * S, 0.018 * S],
    [0.036 * S, 0.020 * S], [0.036 * S, 0.028 * S], [0, 0.028 * S]
  ], 20);
  const shaftMesh = markNamedPart(makeMesh('scale_pan_shaft', shaftGeo, matSteel));
  panOffset.add(shaftMesh);
  shaftGeo.dispose();

  const yokeArmXGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.72, 0.012 * S, 0.024 * S, 0.004 * S, 1, 2.5));
  const yokeArmX = makeMesh('scale_yoke_arm_x', yokeArmXGeo, matSteel);
  yokeArmX.position.set(0, 0.022 * S, 0);
  panOffset.add(yokeArmX);
  yokeArmXGeo.dispose();

  const yokeArmZGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.012 * S, L.bodyD * 0.72, 0.004 * S, 1, 2.5));
  const yokeArmZ = makeMesh('scale_yoke_arm_z', yokeArmZGeo, matSteel);
  yokeArmZ.position.set(0, 0.016 * S, 0);
  panOffset.add(yokeArmZ);
  yokeArmZGeo.dispose();

  let panSurfaceY = 0.036 * S;
  if (L.hasWeighingBowl) {
    const bowlGeo = makeLatheProfile([
      [0, 0],
      [L.rBowlBot * 0.92, 0],
      [L.rBowlBot, 0.010 * S],
      [L.rBowlTop * 0.84, L.bowlH * 0.55],
      [L.rBowlTop, L.bowlH * 0.92],
      [L.rBowlTop + 0.010 * S, L.bowlH],
      [L.rBowlTop - 0.002 * S, L.bowlH + 0.006 * S],
      [L.rBowlTop - L.bowlWall, L.bowlH * 0.90],
      [L.rBowlTop * 0.84 - L.bowlWall, L.bowlH * 0.55],
      [L.rBowlBot - L.bowlWall, L.bowlWall + 0.004 * S],
      [0, L.bowlWall]
    ], 32);
    const bowlMesh = markNamedPart(makeMesh('scale_weighing_bowl', bowlGeo, matSteel));
    bowlMesh.position.set(0, 0.026 * S, 0);
    panOffset.add(bowlMesh);
    bowlGeo.dispose();

    for (const sx of [-1, 1]) {
      const hPts = [
        [sx * (L.rBowlTop * 0.94), 0.026 * S + L.bowlH * 0.78, -0.038 * S],
        [sx * (L.rBowlTop + 0.022 * S), 0.026 * S + L.bowlH * 0.84, -0.020 * S],
        [sx * (L.rBowlTop + 0.022 * S), 0.026 * S + L.bowlH * 0.84, 0.020 * S],
        [sx * (L.rBowlTop * 0.94), 0.026 * S + L.bowlH * 0.78, 0.038 * S]
      ];
      const hGeo = makeTaperedTube(hPts, 0.0055 * S, 12, 8);
      const handle = makeMesh(`scale_bowl_handle_${sx > 0 ? 'l' : 'r'}`, hGeo, matBrass);
      panOffset.add(handle);
      hGeo.dispose();
    }

    const innerRingGeo = makeLatheProfile([
      [L.rBowlBot * 0.56, 0], [L.rBowlBot * 0.66, 0],
      [L.rBowlBot * 0.66, 0.003 * S], [L.rBowlBot * 0.56, 0.003 * S], [L.rBowlBot * 0.56, 0]
    ], 24);
    const innerRing = makeMesh('scale_bowl_center_ring', innerRingGeo, matBrass);
    innerRing.position.set(0, 0.026 * S + L.bowlWall + 0.001 * S, 0);
    panOffset.add(innerRing);
    innerRingGeo.dispose();

    panSurfaceY = 0.026 * S + L.bowlWall + 0.004 * S;
  } else {
    const trayGeo = bakeConvexEdgeHighlight(makeRoundedBox(
      L.bodyW * 1.12, 0.018 * S, L.bodyD * 1.04, 0.007 * S,
      { segments: 2, smoothness: 2.4 }
    ));
    const trayMesh = markNamedPart(makeMesh('scale_flat_tray', trayGeo, matSteel));
    trayMesh.position.set(0, 0.033 * S, 0);
    panOffset.add(trayMesh);
    trayGeo.dispose();

    const matGeo = makeRoundedBox(
      L.bodyW * 0.96, 0.006 * S, L.bodyD * 0.88, 0.003 * S,
      { segments: 1, smoothness: 2.5 }
    );
    const gripMat = markNamedPart(makeMesh('scale_tray_grip_mat', matGeo, matRubber));
    gripMat.position.set(0, 0.043 * S, 0);
    panOffset.add(gripMat);
    matGeo.dispose();

    panSurfaceY = 0.046 * S;
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('top_stack', panOffset, [0, panSurfaceY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', panOffset, [0, panSurfaceY + 0.008 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_scale_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(panOffset, {
    name: 'col_scale_pan',
    type: 'box',
    parentNode: panOffset,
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