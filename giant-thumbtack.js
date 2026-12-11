// Asset: giant_thumbtack | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Stylized Oversized Pushpin Hazard

export const meta = {
  id: 'giant_thumbtack',
  name: 'Giant Thumbtack',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'hazard_obstacle', 'customizable_colorway'],
  sceneTags: ['minigame', 'obstacle', 'thumbtack', 'pushpin', 'stationery', 'hazard', 'toy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Tip of the steel pin for impact VFX, warning beacons, or impaled props',
    slot_1: 'Front crown deck ledge for miniature desk props or collectible pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_office',
      options: ['crimson_office', 'sunburst_arcade', 'brass_vintage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pinHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.65,
      max: 1.35,
      step: 0.05
    },
    hasStickyNote: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSafetyCollar: {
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
      label: 'Crimson Office Tack',
      values: { colorway: 'crimson_office', accentColor: '', pinHeight: 1.0, hasStickyNote: true, hasSafetyCollar: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Brass Thumbtack',
      values: { colorway: 'brass_vintage', accentColor: '', pinHeight: 0.65, hasStickyNote: false, hasSafetyCollar: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Mega Arcade Spike Tack',
      values: { colorway: 'sunburst_arcade', accentColor: '', pinHeight: 1.35, hasStickyNote: true, hasSafetyCollar: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Neon Night Hazard Tack',
      values: { colorway: 'crimson_office', accentColor: '#00E5FF', pinHeight: 1.05, hasStickyNote: true, hasSafetyCollar: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Armored Bumper Tack',
      values: { colorway: 'sunburst_arcade', accentColor: '#FF9E2C', pinHeight: 1.15, hasStickyNote: false, hasSafetyCollar: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'giant_binder_clip',
    'oversized_rubber_eraser',
    'spring_loaded_stapler',
    'corkboard_jump_pad'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeLatheProfile, makeRoundedBox,
    makeBeveledExtrude, makeSubdividedSheet, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_office', 'sunburst_arcade', 'brass_vintage'], 'crimson_office');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pinHeight = clamp(options.pinHeight, 0.65, 1.35, 1.0);
  const hasStickyNote = options.hasStickyNote !== undefined ? Boolean(options.hasStickyNote) : true;
  const hasSafetyCollar = options.hasSafetyCollar !== undefined ? Boolean(options.hasSafetyCollar) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, pinHeight, hasStickyNote, hasSafetyCollar, nightMode, scale: scaleVal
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
    crimson_office:  { body: '#C93B4B', grip: '#343B46', steel: '#C2CEDB', brass: '#D4A24C', note: '#FFF0A0', glow: '#FF9E2C' },
    sunburst_arcade: { body: '#E89B2D', grip: '#2D3542', steel: '#C8D4E0', brass: '#E2B44F', note: '#B8F2E6', glow: '#00E5FF' },
    brass_vintage:   { body: '#B8893D', grip: '#4A3A2E', steel: '#B4C0CC', brass: '#D9AE5B', note: '#F7E7C4', glow: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_office;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rBase = 0.44 * S;
  const capH = 0.13 * S;
  const rWaistBot = 0.25 * S;
  const rWaistMid = 0.175 * S;
  const rWaistTop = 0.275 * S;
  const waistH = (0.28 + (pinHeight - 1.0) * 0.06) * S;
  const waistTopY = capH + waistH;
  const rCrown = 0.34 * S;
  const crownH = 0.105 * S;
  const crownTopY = waistTopY + crownH;
  const rFerrule = 0.115 * S;
  const ferruleH = 0.095 * S;
  const ferruleTopY = crownTopY + ferruleH;
  const rPinBase = 0.056 * S;
  const pinLen = 0.72 * pinHeight * S;
  const pinTipY = ferruleTopY + pinLen;
  const rCollarOuter = rBase + 0.075 * S;
  const rCollarInner = rBase - 0.015 * S;
  const collarH = 0.092 * S;
  const noteSize = 0.66 * S;
  const noteY = ferruleTopY + 0.032 * S;
  const rRivet = 0.016 * S;

  const L = strictLayout({
    S, rBase, capH, rWaistBot, rWaistMid, rWaistTop, waistH, waistTopY,
    rCrown, crownH, crownTopY, rFerrule, ferruleH, ferruleTopY,
    rPinBase, pinLen, pinTipY, rCollarOuter, rCollarInner, collarH,
    noteSize, noteY, rRivet
  });

  const isBrassBody = colorway === 'brass_vintage';
  const matBody = makeMat('mat_tack_body', 'primary_surface', {
    color: pal.body,
    roughness: isBrassBody ? 0.30 : 0.40,
    metalness: isBrassBody ? 0.54 : 0.06,
    hdrMetalness: isBrassBody ? 0.88 : 0.12,
    weathering: roleProfile.weatheringPreset === 'worn' ? 'subtle' : roleProfile.weatheringPreset
  });
  const matGrip = makeMat('mat_tack_grip', 'secondary_trim', {
    color: pal.grip,
    roughness: 0.84,
    metalness: 0.03,
    microTexture: true,
    microKind: 'rubber'
  });
  const matSteel = makeMat('mat_tack_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_tack_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matNote = makeMat('mat_tack_note', 'cloth_accent', {
    color: pal.note,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth'
  });
  const matGlow = makeMat('mat_tack_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.40 : 0.18,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_office;
    const gHex = rHex(applied.accentColor, p.glow);
    const vintage = applied.colorway === 'brass_vintage';
    if (matByName.mat_tack_body) {
      matByName.mat_tack_body.color.set(p.body);
      setBasePbr(matByName.mat_tack_body, {
        roughness: vintage ? 0.30 : 0.40,
        metalness: vintage ? 0.54 : 0.06,
        hdrMetalness: vintage ? 0.88 : 0.12
      });
    }
    if (matByName.mat_tack_grip) matByName.mat_tack_grip.color.set(p.grip);
    if (matByName.mat_tack_steel) matByName.mat_tack_steel.color.set(p.steel);
    if (matByName.mat_tack_brass) matByName.mat_tack_brass.color.set(p.brass);
    if (matByName.mat_tack_note) matByName.mat_tack_note.color.set(p.note);
    if (matByName.mat_tack_glow) {
      matByName.mat_tack_glow.color.set(gHex);
      setDayEmissive(matByName.mat_tack_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_tack_glow, gHex, 1.40);
    }
  });

  const segLathe = lodSeg(28, 18);

  const baseCapGeo = makeLatheProfile([
    [0, 0],
    [L.rBase * 0.94, 0],
    [L.rBase, 0.022 * S],
    [L.rBase, L.capH * 0.58],
    [L.rBase * 0.94, L.capH * 0.86],
    [L.rBase * 0.84, L.capH],
    [0, L.capH]
  ], segLathe);
  const baseCapMesh = markNamedPart(makeMesh('tack_base_cap', baseCapGeo, matBody));
  animGroup.add(baseCapMesh);
  baseCapGeo.dispose();

  const baseSkirtGeo = makeLatheProfile([
    [0, 0.008 * S],
    [L.rBase * 0.985, 0.008 * S],
    [L.rBase + 0.012 * S, 0.020 * S],
    [L.rBase + 0.012 * S, 0.044 * S],
    [L.rBase * 0.985, 0.056 * S],
    [0, 0.056 * S]
  ], segLathe);
  const baseSkirtMesh = makeMesh('tack_base_rubber_trim', baseSkirtGeo, matGrip);
  animGroup.add(baseSkirtMesh);
  baseSkirtGeo.dispose();

  const waistGeo = makeLatheProfile([
    [0, L.capH - 0.015 * S],
    [L.rWaistBot * 1.12, L.capH - 0.015 * S],
    [L.rWaistBot, L.capH + L.waistH * 0.16],
    [L.rWaistMid * 1.05, L.capH + L.waistH * 0.42],
    [L.rWaistMid, L.capH + L.waistH * 0.56],
    [L.rWaistMid * 1.12, L.capH + L.waistH * 0.78],
    [L.rWaistTop, L.waistTopY + 0.015 * S],
    [0, L.waistTopY + 0.015 * S]
  ], segLathe);
  const waistMesh = markNamedPart(makeMesh('tack_waist_body', waistGeo, matBody));
  animGroup.add(waistMesh);
  waistGeo.dispose();

  const crownGeo = makeLatheProfile([
    [0, L.waistTopY - 0.015 * S],
    [L.rCrown * 0.88, L.waistTopY - 0.015 * S],
    [L.rCrown, L.waistTopY + L.crownH * 0.25],
    [L.rCrown, L.waistTopY + L.crownH * 0.72],
    [L.rCrown * 0.92, L.crownTopY],
    [0, L.crownTopY]
  ], segLathe);
  const crownMesh = markNamedPart(makeMesh('tack_crown_flange', crownGeo, matBody));
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const ribCount = 8;
  for (let i = 0; i < ribCount; i++) {
    const ang = (i / ribCount) * Math.PI * 2 + Math.PI / ribCount;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const ribPts = [
      [ca * (L.rWaistBot + 0.008 * S), L.capH + 0.012 * S, sa * (L.rWaistBot + 0.008 * S)],
      [ca * (L.rWaistMid + 0.014 * S), L.capH + L.waistH * 0.52, sa * (L.rWaistMid + 0.014 * S)],
      [ca * (L.rWaistTop + 0.008 * S), L.waistTopY - 0.012 * S, sa * (L.rWaistTop + 0.008 * S)]
    ];
    const ribGeo = makeTaperedTube(ribPts, [0.022 * S, 0.018 * S, 0.022 * S], lodSeg(10, 6), lodSeg(8, 6), {
      profile: 'd_trim',
      aspect: 1.15
    });
    const ribMesh = makeMesh(`tack_grip_rib_${i + 1}`, ribGeo, matGrip);
    animGroup.add(ribMesh);
    ribGeo.dispose();
  }

  const glowRingGeo = new THREE.TorusGeometry(L.rFerrule + 0.024 * S, 0.015 * S, lodSeg(10, 8), segLathe);
  const glowRing = markNamedPart(makeMesh('tack_glow_ring', glowRingGeo, matGlow, false));
  glowRing.rotation.x = Math.PI / 2;
  glowRing.position.set(0, L.crownTopY + 0.009 * S, 0);
  animGroup.add(glowRing);
  glowRingGeo.dispose();

  const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.crownTopY - 0.012 * S],
    [L.rFerrule * 1.14, L.crownTopY - 0.012 * S],
    [L.rFerrule * 1.14, L.crownTopY + L.ferruleH * 0.34],
    [L.rFerrule * 0.96, L.crownTopY + L.ferruleH * 0.50],
    [L.rFerrule * 0.96, L.crownTopY + L.ferruleH * 0.82],
    [L.rFerrule * 0.76, L.ferruleTopY],
    [0, L.ferruleTopY]
  ], segLathe));
  const ferruleMesh = markNamedPart(makeMesh('tack_ferrule_collar', ferruleGeo, matBrass));
  animGroup.add(ferruleMesh);
  ferruleGeo.dispose();

  const pinGeo = makeLatheProfile([
    [0, L.ferruleTopY - 0.025 * S],
    [L.rPinBase, L.ferruleTopY - 0.025 * S],
    [L.rPinBase * 0.94, L.ferruleTopY + L.pinLen * 0.56],
    [L.rPinBase * 0.68, L.ferruleTopY + L.pinLen * 0.80],
    [L.rPinBase * 0.24, L.ferruleTopY + L.pinLen * 0.95],
    [0, L.pinTipY]
  ], segLathe);
  const pinMesh = markNamedPart(makeMesh('tack_steel_pin', pinGeo, matSteel));
  animGroup.add(pinMesh);
  pinGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const rivetRingR = L.rCrown * 0.72;
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    const rivet = makeMesh(`tack_flange_rivet_${i + 1}`, rivetGeo, matBrass);
    rivet.position.set(Math.cos(ang) * rivetRingR, L.crownTopY + L.rRivet * 0.42, Math.sin(ang) * rivetRingR);
    rivet.scale.set(1.0, 0.65, 1.0);
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  const frontTagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.19 * S, 0.072 * S, 0.036 * S, 0.008 * S, 1, 2.6));
  const frontTag = markNamedPart(makeMesh('tack_front_tag_plate', frontTagGeo, matBrass));
  frontTag.position.set(0.11 * S, L.capH * 0.56, L.rBase - 0.012 * S);
  frontTag.rotation.y = 0.24;
  animGroup.add(frontTag);
  frontTagGeo.dispose();

  const matTagDecal = makeCanvasDecal('mat_tack_tag_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242A33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NO.1 TACK', w * 0.5, h * 0.52, w - 34);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.18 });
  mountSurfaceDecal('tack_front_tag_decal', frontTag, matTagDecal, [0.155 * S, 0.052 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.082 * S, 0.036 * S, 0.009 * S, 1, 2.6));
  const backPlate = markNamedPart(makeMesh('tack_back_serial_plate', backPlateGeo, matGrip));
  backPlate.position.set(-0.08 * S, L.capH * 0.56, -(L.rBase - 0.012 * S));
  backPlate.rotation.y = 0.18;
  animGroup.add(backPlate);
  backPlateGeo.dispose();

  const boltGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (const [bIdx, bx] of [[1, -0.078 * S], [2, 0.078 * S]]) {
    const bolt = makeMesh(`tack_back_bolt_${bIdx}`, boltGeo, matBrass);
    bolt.position.set(bx, 0, -0.018 * S);
    backPlate.add(bolt);
  }
  boltGeo.dispose();

  const matSerialDecal = makeCanvasDecal('mat_tack_serial_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HV-01 // MAX', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 96, roughness: 0.42, metalness: 0.12 });
  mountSurfaceDecal('tack_back_serial_decal', backPlate, matSerialDecal, [0.145 * S, 0.054 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  if (hasSafetyCollar) {
    const arcPts = [
      [-0.14 * S, 0.042 * S],
      [0.14 * S, 0.042 * S],
      [0.165 * S, -0.042 * S],
      [-0.165 * S, -0.042 * S]
    ];
    const bumperGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(arcPts, L.collarH, 0.012 * S, {
      axis: 'y',
      cornerRadius: 0.018 * S,
      bevelSegments: 2
    }));
    const capBoltGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
    const pipGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
    const bumperR = L.rCollarInner + (L.rCollarOuter - L.rCollarInner) * 0.52;

    for (let i = 0; i < 4; i++) {
      const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
      const bumper = makeMesh(`tack_safety_bumper_${i + 1}`, bumperGeo, matGrip);
      bumper.position.set(Math.cos(ang) * bumperR, L.collarH * 0.5, Math.sin(ang) * bumperR);
      bumper.rotation.y = -ang + Math.PI * 0.5;
      animGroup.add(bumper);

      const bolt = makeMesh(`tack_bumper_bolt_${i + 1}`, capBoltGeo, matBrass);
      bolt.position.set(Math.cos(ang) * bumperR, L.collarH + 0.008 * S, Math.sin(ang) * bumperR);
      bolt.scale.set(1.0, 0.6, 1.0);
      animGroup.add(bolt);

      const pip = makeMesh(`tack_bumper_pip_${i + 1}`, pipGeo, matGlow, false);
      pip.position.set(Math.cos(ang) * (L.rCollarOuter + 0.008 * S), L.collarH * 0.52, Math.sin(ang) * (L.rCollarOuter + 0.008 * S));
      animGroup.add(pip);
    }
    bumperGeo.dispose();
    capBoltGeo.dispose();
    pipGeo.dispose();
  }

  if (hasStickyNote) {
    const noteGeo = makeSubdividedSheet(L.noteSize, L.noteSize, 0.012 * S, {
      segX: 10,
      segY: 10,
      curveZ: 0.055 * S,
      pleatAmp: 0.008 * S,
      pleatCount: 2,
      centered: true
    });
    const noteMesh = markNamedPart(makeMesh('tack_sticky_note', noteGeo, matNote));
    noteMesh.rotation.set(-Math.PI * 0.5 + 0.06, 0.34, 0.05);
    noteMesh.position.set(0.03 * S, L.noteY, 0.02 * S);
    animGroup.add(noteMesh);
    noteGeo.dispose();

    const holeCollarGeo = new THREE.TorusGeometry(L.rPinBase + 0.012 * S, 0.010 * S, 8, 16);
    const holeCollar = makeMesh('tack_note_puncture_rim', holeCollarGeo, matNote);
    holeCollar.rotation.x = Math.PI * 0.5;
    holeCollar.position.set(0, L.noteY + 0.014 * S, 0);
    animGroup.add(holeCollar);
    holeCollarGeo.dispose();

    const matNoteDecal = makeCanvasDecal('mat_tack_note_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFF0A0';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#E8C547';
      ctx2d.fillRect(0, 0, w, 54);
      ctx2d.strokeStyle = 'rgba(130, 108, 60, 0.32)';
      ctx2d.lineWidth = 3;
      for (let y = 96; y < h - 32; y += 44) {
        ctx2d.beginPath();
        ctx2d.moveTo(28, y);
        ctx2d.lineTo(w - 28, y);
        ctx2d.stroke();
      }
      ctx2d.fillStyle = '#C93B4B';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('WATCH OUT!', w * 0.5, 118, w - 64);
      ctx2d.fillStyle = '#2E333B';
      ctx2d.font = 'bold 30px sans-serif';
      ctx2d.fillText('SHARP PIN', w * 0.5, h - 78, w - 64);
    }, { width: 256, height: 256, roughness: 0.86, metalness: 0.0 });
    mountSurfaceDecal('tack_note_decal', noteMesh, matNoteDecal, [L.noteSize * 0.82, L.noteSize * 0.82], {
      face: '+y',
      surfaceOffset: 0.006 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });

    const clipPts = [
      [0.24 * S, L.noteY + 0.018 * S, 0.16 * S],
      [0.31 * S, L.noteY + 0.022 * S, 0.12 * S],
      [0.33 * S, L.noteY + 0.024 * S, 0.04 * S],
      [0.27 * S, L.noteY + 0.020 * S, 0.01 * S],
      [0.22 * S, L.noteY + 0.018 * S, 0.09 * S]
    ];
    const clipGeo = makeTaperedTube(clipPts, 0.0085 * S, 12, 8, { profile: 'round' });
    const clipMesh = makeMesh('tack_note_paperclip', clipGeo, matSteel);
    animGroup.add(clipMesh);
    clipGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.pinTipY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact', 'prop_small']
  });
  addSocket('slot_1', animGroup, [0, L.crownTopY, L.rCrown * 0.58], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  const baseColliderR = hasSafetyCollar ? L.rCollarOuter : L.rBase;
  addCollider({
    name: 'col_tack_base',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.crownTopY * 0.5, 0],
    halfExtents: [baseColliderR, L.crownTopY * 0.5, baseColliderR],
    layer: 'prop'
  });
  addCollider({
    name: 'col_tack_pin',
    type: 'capsule',
    parentNode: animGroup,
    center: [0, L.ferruleTopY + L.pinLen * 0.5, 0],
    radius: L.rFerrule * 0.85,
    height: L.pinLen,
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