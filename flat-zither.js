// Asset: flat_zither | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Sculpted concert flat zither with recessed tuning box, hinged lid, 11 bridged strings, and optional trestle stand.
// Ergonomic stage height (0.74 m on stand) with full 4-view detail, localized stage preamp glow, and zeroed rest pose.

export const meta = {
  id: 'flat_zither',
  name: 'Flat Zither',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.88,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['musical_instrument', 'openable_tuning_box', 'surface_placement', 'customizable_colorway'],
  sceneTags: ['zither', 'instrument', 'music', 'stage', 'wood', 'strings', 'acoustic', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center of zither soundboard for sheet music, plectrum picks, or small props',
    interior_socket: 'Inside the recessed tuning-peg compartment for a tuning wrench or spare strings',
    top_stack: 'Top surface of the hinged tuning-box lid for small stage accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'paulownia_gold',
      options: ['paulownia_gold', 'rosewood_jade', 'ebony_concert']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyLength: {
      type: 'number',
      group: 'proportion',
      default: 1.35,
      min: 1.05,
      max: 1.60,
      step: 0.05
    },
    hasConcertStand: {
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
      min: 0.80,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Concert Paulownia Zither',
      values: { colorway: 'paulownia_gold', accentColor: '', bodyLength: 1.35, hasConcertStand: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Tabletop Rosewood Zither',
      values: { colorway: 'rosewood_jade', accentColor: '', bodyLength: 1.05, hasConcertStand: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Ebony Stage Zither',
      values: { colorway: 'ebony_concert', accentColor: '', bodyLength: 1.60, hasConcertStand: true, openAmount: 0.7, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Stage Spotlight Preamp',
      values: { colorway: 'ebony_concert', accentColor: '#00E5FF', bodyLength: 1.40, hasConcertStand: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Long Floor Zither Open',
      values: { colorway: 'rosewood_jade', accentColor: '#FF9E2C', bodyLength: 1.45, hasConcertStand: false, openAmount: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_musician_stool',
    'folding_sheet_music_stand',
    'stage_acoustic_monitor',
    'lacquered_erhu_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['paulownia_gold', 'rosewood_jade', 'ebony_concert'], 'paulownia_gold');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyLength = clamp(options.bodyLength, 1.05, 1.60, 1.35);
  const hasConcertStand = options.hasConcertStand !== undefined ? Boolean(options.hasConcertStand) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyLength, hasConcertStand, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    paulownia_gold: {
      wood: '#9A6338', soundboard: '#D8B382', darkWood: '#5A341C',
      brass: '#D8A84E', string: '#C6D0DC', felt: '#9E2A3A', bone: '#F4ECDC', glow: '#FF9E2C'
    },
    rosewood_jade: {
      wood: '#6A2E28', soundboard: '#C89E74', darkWood: '#3D1A18',
      brass: '#E2B85C', string: '#CFD6DE', felt: '#2E6F52', bone: '#F2E9D6', glow: '#3FB950'
    },
    ebony_concert: {
      wood: '#2F333B', soundboard: '#B89468', darkWood: '#1D2026',
      brass: '#C9D2DC', string: '#DCE4EC', felt: '#2F5FA8', bone: '#EEE8DC', glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.paulownia_gold;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const bodyW = bodyLength * S;
  const bodyD = 0.36 * S;
  const bodyH = 0.088 * S;
  const basePlateH = 0.024 * S;
  const standH = hasConcertStand ? 0.65 * S : 0.042 * S;
  const bodyBaseY = standH;
  const soundboardY = bodyBaseY + bodyH;
  const tuningW = 0.21 * S;
  const splitX = bodyW * 0.5 - tuningW - 0.012 * S;
  const mainW = splitX - (-bodyW * 0.5 + 0.012 * S);
  const mainCenterX = -bodyW * 0.5 + 0.012 * S + mainW * 0.5;
  const tuningCenterX = splitX + 0.004 * S + tuningW * 0.5;
  const tuningH = bodyH - basePlateH - 0.010 * S;
  const tuningD = bodyD - 0.016 * S;
  const lidThick = 0.016 * S;
  const lidHingeY = bodyBaseY + basePlateH + tuningH;
  const lidHingeZ = -tuningD * 0.5;
  const standSpanX = bodyW * 0.32;
  const stringCount = 11;

  const L = strictLayout({
    S, bodyW, bodyD, bodyH, basePlateH, standH, bodyBaseY, soundboardY,
    tuningW, splitX, mainW, mainCenterX, tuningCenterX, tuningH, tuningD,
    lidThick, lidHingeY, lidHingeZ, standSpanX, stringCount, hasConcertStand
  });

  const smoothVal = roleProfile ? clamp(roleProfile.smoothness, 2.2, 2.6, 2.45) : 2.45;

  const matWood = makeMat('mat_zither_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02, weathering: 'subtle'
  });
  const matSoundboard = makeMat('mat_zither_soundboard', 'primary_surface', {
    color: pal.soundboard, roughness: 0.64, metalness: 0.02, microKind: 'wood'
  });
  const matDarkWood = makeMat('mat_zither_dark_wood', 'secondary_trim', {
    color: pal.darkWood, roughness: 0.68, metalness: 0.03, microKind: 'wood'
  });
  const matBrass = makeMat('mat_zither_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matString = makeMat('mat_zither_string', 'metal_hardware', {
    color: pal.string, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.92
  });
  const matFelt = makeMat('mat_zither_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matBone = makeMat('mat_zither_bone', 'stone_mineral', {
    color: pal.bone, roughness: 0.38, metalness: 0.02, microKind: 'horn_bone'
  });
  const matGlow = makeMat('mat_zither_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.paulownia_gold;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_zither_wood) matByName.mat_zither_wood.color.set(p.wood);
    if (matByName.mat_zither_soundboard) matByName.mat_zither_soundboard.color.set(p.soundboard);
    if (matByName.mat_zither_dark_wood) matByName.mat_zither_dark_wood.color.set(p.darkWood);
    if (matByName.mat_zither_brass) matByName.mat_zither_brass.color.set(p.brass);
    if (matByName.mat_zither_string) matByName.mat_zither_string.color.set(p.string);
    if (matByName.mat_zither_felt) matByName.mat_zither_felt.color.set(p.felt);
    if (matByName.mat_zither_bone) matByName.mat_zither_bone.color.set(p.bone);
    if (matByName.mat_zither_glow) {
      matByName.mat_zither_glow.color.set(gHex);
      setDayEmissive(matByName.mat_zither_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_zither_glow, gHex, 1.45);
    }
  });

  // 1. Continuous Resonator Baseplate & Main Soundbox
  const basePlateGeo = makeRoundedBox(L.bodyW + 0.016 * S, L.basePlateH, L.bodyD + 0.016 * S, 0.008 * S, 2, smoothVal);
  const basePlate = markNamedPart(makeMesh('zither_baseplate', basePlateGeo, matDarkWood));
  basePlate.position.set(0, L.bodyBaseY + L.basePlateH * 0.5, 0);
  animGroup.add(basePlate);
  basePlateGeo.dispose();

  const mainH = L.bodyH - L.basePlateH;
  const mainBodyGeo = makeRoundedBox(L.mainW, mainH, L.bodyD, 0.012 * S, 2, smoothVal);
  const mainBody = markNamedPart(makeMesh('zither_resonator_body', mainBodyGeo, matWood));
  mainBody.position.set(L.mainCenterX, L.bodyBaseY + L.basePlateH + mainH * 0.5 - 0.002 * S, 0);
  animGroup.add(mainBody);
  mainBodyGeo.dispose();

  const soundboardDeckGeo = makeRoundedBox(L.mainW - 0.024 * S, 0.012 * S, L.bodyD - 0.026 * S, 0.005 * S, 2, smoothVal);
  const soundboardDeck = markNamedPart(makeMesh('zither_soundboard', soundboardDeckGeo, matSoundboard));
  soundboardDeck.position.set(L.mainCenterX, L.soundboardY - 0.002 * S, 0);
  animGroup.add(soundboardDeck);
  soundboardDeckGeo.dispose();

  // Decorative scrolled tailpiece cheek on left (-X) end
  const scrollPts = [
    [-0.036 * S, -0.028 * S], [0.024 * S, -0.028 * S], [0.028 * S, 0.022 * S],
    [0.006 * S, 0.034 * S], [-0.028 * S, 0.028 * S], [-0.044 * S, 0.004 * S]
  ];
  const scrollGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(scrollPts, L.bodyD - 0.012 * S, 0.007 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2
  }));
  const tailScroll = markNamedPart(makeMesh('zither_tail_scroll', scrollGeo, matDarkWood));
  tailScroll.position.set(-L.bodyW * 0.5 - 0.010 * S, L.bodyBaseY + L.bodyH * 0.55, 0);
  animGroup.add(tailScroll);
  scrollGeo.dispose();

  // Brass corner protectors & waist side rails
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.bodyH * 0.82, 0.036 * S, 0.006 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cMesh = makeMesh(`zither_corner_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matBrass);
      cMesh.position.set(sx * (L.bodyW * 0.5 - 0.004 * S), L.bodyBaseY + L.bodyH * 0.46, sz * (L.bodyD * 0.5 - 0.004 * S));
      animGroup.add(cMesh);
    }
  }
  cornerGeo.dispose();

  const trimRailGeo = makeRoundedBox(L.mainW - 0.04 * S, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.6);
  for (const sz of [-1, 1]) {
    const rail = makeMesh(`zither_waist_trim_${sz > 0 ? 'f' : 'b'}`, trimRailGeo, matBrass);
    rail.position.set(L.mainCenterX, L.bodyBaseY + L.basePlateH + mainH * 0.48, sz * (L.bodyD * 0.5 + 0.003 * S));
    animGroup.add(rail);
  }
  trimRailGeo.dispose();

  // 2. Soundhole Rosette & Maker Plaque Decals
  const rRosette = 0.068 * S;
  const rosetteX = L.mainCenterX - L.mainW * 0.22;
  const rosetteRimGeo = new THREE.TorusGeometry(rRosette, 0.007 * S, 8, 22);
  const rosetteRim = markNamedPart(makeMesh('zither_rosette_rim', rosetteRimGeo, matBrass));
  rosetteRim.rotation.x = Math.PI / 2;
  rosetteRim.position.set(rosetteX, L.soundboardY + 0.005 * S, 0);
  animGroup.add(rosetteRim);
  rosetteRimGeo.dispose();

  const matRosetteDecal = makeCanvasDecal('mat_zither_rosette_decal', (ctx2d, w, h) => {
    const cx = w * 0.5, cy = h * 0.5, rad = w * 0.46;
    ctx2d.fillStyle = '#18120E';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#D8A84E';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.84, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#E8C678';
    ctx2d.lineWidth = 3;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.arc(cx + Math.cos(a) * rad * 0.36, cy + Math.sin(a) * rad * 0.36, rad * 0.24, 0, Math.PI * 2);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#D8A84E';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.14, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.25 });

  mountSurfaceDecal('zither_rosette_decal', soundboardDeck, matRosetteDecal, [rRosette * 1.82, rRosette * 1.82], {
    face: '+y',
    shape: 'circle',
    offsetUV: [rosetteX - L.mainCenterX, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matPlaqueDecal = makeCanvasDecal('mat_zither_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A1D12';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D8A84E';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F4DFB0';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CONCERT ZITHER', w * 0.5, h * 0.5, w - 36);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.35 });

  mountSurfaceDecal('zither_front_plaque', mainBody, matPlaqueDecal, [0.22 * S, 0.036 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0065 * S,
    parent: animGroup
  });

  // 3. Left & Right Nut Bridges, 11 Movable A-Frame Bridges & Taut Strings
  const nutLeftX = L.mainCenterX - L.mainW * 0.44;
  const nutRightX = L.splitX - 0.022 * S;
  const nutGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.024 * S, L.bodyD - 0.044 * S, 0.006 * S, 2, 2.5));
  const boneCapGeo = makeRoundedBox(0.010 * S, 0.008 * S, L.bodyD - 0.052 * S, 0.003 * S, 1, 2.6);

  const nutLeft = markNamedPart(makeMesh('zither_nut_left', nutGeo, matDarkWood));
  nutLeft.position.set(nutLeftX, L.soundboardY + 0.012 * S, 0);
  const boneLeft = makeMesh('zither_bone_left', boneCapGeo, matBone);
  boneLeft.position.set(nutLeftX + 0.004 * S, L.soundboardY + 0.024 * S, 0);

  const nutRight = markNamedPart(makeMesh('zither_nut_right', nutGeo, matDarkWood));
  nutRight.position.set(nutRightX, L.soundboardY + 0.014 * S, 0);
  const boneRight = makeMesh('zither_bone_right', boneCapGeo, matBone);
  boneRight.position.set(nutRightX - 0.004 * S, L.soundboardY + 0.026 * S, 0);
  animGroup.add(nutLeft, boneLeft, nutRight, boneRight);
  nutGeo.dispose(); boneCapGeo.dispose();

  const bridgePts = [
    [-0.014 * S, 0], [0.014 * S, 0], [0.007 * S, 0.038 * S], [-0.007 * S, 0.038 * S]
  ];
  const bridgeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bridgePts, 0.012 * S, 0.003 * S, {
    axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 1
  }));
  const bridgeSaddleGeo = makeRoundedBox(0.014 * S, 0.006 * S, 0.014 * S, 0.002 * S, 1, 2.6);
  const hitchPinGeo = new THREE.CylinderGeometry(0.004 * S, 0.004 * S, 0.016 * S, 6);

  const zSpread = (L.bodyD - 0.088 * S);
  const rString = 0.0018 * S;
  for (let i = 0; i < L.stringCount; i++) {
    const t = L.stringCount > 1 ? i / (L.stringCount - 1) : 0.5;
    const sz = -zSpread * 0.5 + t * zSpread;
    const bx = nutLeftX + (nutRightX - nutLeftX) * (0.24 + 0.54 * t + Math.sin(t * Math.PI) * 0.06);
    const bridgeY = L.soundboardY + 0.002 * S;
    const apexY = bridgeY + 0.041 * S;

    const br = makeMesh(`zither_bridge_${i + 1}`, bridgeGeo, matDarkWood);
    br.position.set(bx, bridgeY, sz);
    const brCap = makeMesh(`zither_bridge_cap_${i + 1}`, bridgeSaddleGeo, matBone);
    brCap.position.set(bx, apexY - 0.002 * S, sz);
    const hPin = makeMesh(`zither_hitch_pin_${i + 1}`, hitchPinGeo, matBrass);
    hPin.position.set(nutLeftX - 0.022 * S, L.soundboardY + 0.010 * S, sz);
    animGroup.add(br, brCap, hPin);

    const pStart = [nutLeftX - 0.020 * S, L.soundboardY + 0.018 * S, sz];
    const pNutL = [nutLeftX + 0.004 * S, L.soundboardY + 0.029 * S, sz];
    const pApex = [bx, apexY + 0.002 * S, sz];
    const pNutR = [nutRightX - 0.004 * S, L.soundboardY + 0.031 * S, sz];

    makeStrutBetween(`zither_str_tail_${i + 1}`, pStart, pNutL, rString, matString, { radialSeg: 5, embed: 0.002 * S, parent: animGroup, shadow: false });
    makeStrutBetween(`zither_str_l_${i + 1}`, pNutL, pApex, rString, matString, { radialSeg: 5, embed: 0.002 * S, parent: animGroup, shadow: false });
    makeStrutBetween(`zither_str_r_${i + 1}`, pApex, pNutR, rString, matString, { radialSeg: 5, embed: 0.002 * S, parent: animGroup, shadow: false });
  }
  bridgeGeo.dispose(); bridgeSaddleGeo.dispose(); hitchPinGeo.dispose();

  // 4. Recessed Tuning Box (+X End), Brass Tuning Pins, Tuning Wrench & Hinged Lid
  const tuningBoxGeo = makeRecessedPanel(L.tuningW, L.tuningH, L.tuningD, 0.020 * S, L.tuningH * 0.78, 0.006 * S, { upAxis: '+y' });
  const tuningBox = markNamedPart(makeMesh('zither_tuning_box', tuningBoxGeo, matWood));
  tuningBox.position.set(L.tuningCenterX, L.bodyBaseY + L.basePlateH + L.tuningH * 0.5 - 0.002 * S, 0);
  animGroup.add(tuningBox);
  tuningBoxGeo.dispose();

  const cavityFloorY = L.bodyBaseY + L.basePlateH + L.tuningH * 0.22;
  const rPin = 0.0055 * S;
  const pinGeo = new THREE.CylinderGeometry(rPin, rPin * 1.15, 0.028 * S, 6);
  for (let i = 0; i < L.stringCount; i++) {
    const t = L.stringCount > 1 ? i / (L.stringCount - 1) : 0.5;
    const pz = -(L.tuningD - 0.072 * S) * 0.5 + t * (L.tuningD - 0.072 * S);
    const px = L.tuningCenterX + ((i % 2 === 0) ? -0.028 * S : 0.028 * S);
    const pin = makeMesh(`zither_tuning_pin_${i + 1}`, pinGeo, matBrass);
    pin.position.set(px, cavityFloorY + 0.014 * S, pz);
    animGroup.add(pin);
  }
  pinGeo.dispose();

  // Small wooden-handled tuning wrench resting inside tuning box
  const wrenchHandle = makeMesh('zither_wrench_handle', makeRoundedBox(0.016 * S, 0.016 * S, 0.068 * S, 0.005 * S, 1, 2.6), matDarkWood);
  wrenchHandle.position.set(L.tuningCenterX + 0.056 * S, cavityFloorY + 0.010 * S, 0.012 * S);
  wrenchHandle.rotation.y = (rand() - 0.5) * 0.14;
  const wrenchShaft = makeMesh('zither_wrench_shaft', new THREE.CylinderGeometry(0.0045 * S, 0.0045 * S, 0.042 * S, 6), matBrass);
  wrenchShaft.rotation.z = Math.PI / 2;
  wrenchShaft.position.set(L.tuningCenterX + 0.036 * S, cavityFloorY + 0.010 * S, 0.012 * S);
  animGroup.add(wrenchHandle, wrenchShaft);

  // Zeroed Rest Pose hinged lid_pivot at upper-rear rim of tuning box
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.tuningCenterX, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.tuningW + 0.006 * S, L.lidThick, L.tuningD + 0.006 * S, 0.005 * S, 2, smoothVal));
  const lidMesh = markNamedPart(makeMesh('zither_tuning_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidThick * 0.5, L.tuningD * 0.5);
  const lidInlay = makeMesh('zither_lid_inlay', makeRoundedBox(L.tuningW * 0.62, 0.005 * S, L.tuningD * 0.72, 0.002 * S, 1, 2.6), matSoundboard);
  lidInlay.position.set(0, L.lidThick + 0.002 * S, L.tuningD * 0.5);
  const lidPull = makeMesh('zither_lid_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.012 * S, 0.018 * S, 0.004 * S, 1, 2.6)), matBrass);
  lidPull.position.set(0, L.lidThick * 0.6, L.tuningD + 0.008 * S);
  lidOffset.add(lidMesh, lidInlay, lidPull);
  lidGeo.dispose();

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.007 * S, 0.007 * S, 0.026 * S, 8);
  for (const hx of [-L.tuningW * 0.30, L.tuningW * 0.30]) {
    const hKnuckle = makeMesh(`zither_lid_hinge_${hx > 0 ? 'r' : 'l'}`, hingeKnuckleGeo, matBrass);
    hKnuckle.rotation.z = Math.PI / 2;
    hKnuckle.position.set(L.tuningCenterX + hx, L.lidHingeY, L.lidHingeZ - 0.004 * S);
    animGroup.add(hKnuckle);
  }
  hingeKnuckleGeo.dispose();

  // 5. Rear (-Z) Acoustic Louver Panel, Sound Ports & Stage Preamp Indicator
  const rearPanel = markNamedPart(makeMesh(
    'zither_rear_panel',
    makeRecessedPanel(L.mainW * 0.68, mainH * 0.74, 0.018 * S, 0.016 * S, 0.010 * S, 0.004 * S),
    matDarkWood
  ));
  rearPanel.rotation.y = Math.PI;
  rearPanel.position.set(L.mainCenterX, L.bodyBaseY + L.basePlateH + mainH * 0.48, -L.bodyD * 0.5 - 0.002 * S);
  animGroup.add(rearPanel);

  const preampBox = markNamedPart(makeMesh('zither_stage_preamp', makeRoundedBox(0.11 * S, 0.044 * S, 0.018 * S, 0.004 * S, 1, 2.6), matDarkWood));
  preampBox.position.set(L.tuningCenterX, L.bodyBaseY + L.basePlateH + L.tuningH * 0.48, -L.tuningD * 0.5 - 0.006 * S);
  const preampLed = makeMesh('zither_preamp_led', makeRoundedBox(0.036 * S, 0.009 * S, 0.008 * S, 0.002 * S, 1, 2.4), matGlow, false);
  preampLed.position.set(L.tuningCenterX - 0.018 * S, L.bodyBaseY + L.basePlateH + L.tuningH * 0.56, -L.tuningD * 0.5 - 0.014 * S);
  const jackRing = makeMesh('zither_output_jack', new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.010 * S, 8), matBrass);
  jackRing.rotation.x = Math.PI / 2;
  jackRing.position.set(L.tuningCenterX + 0.028 * S, L.bodyBaseY + L.basePlateH + L.tuningH * 0.44, -L.tuningD * 0.5 - 0.014 * S);
  animGroup.add(preampBox, preampLed, jackRing);

  // Asymmetric artisan accent: decorative silk tassel & plectrum pick on left cheek
  const tasselCord = makeMesh('zither_tassel_cord', new THREE.TorusGeometry(0.018 * S, 0.004 * S, 6, 12), matFelt);
  tasselCord.position.set(-L.bodyW * 0.5 - 0.024 * S, L.bodyBaseY + L.bodyH * 0.42, L.bodyD * 0.34);
  tasselCord.rotation.y = Math.PI / 2;
  const tasselBodyGeo = makeLatheProfile([[0, 0], [0.014 * S, 0.006 * S], [0.011 * S, 0.048 * S], [0.005 * S, 0.062 * S], [0, 0.064 * S]], 10);
  const tasselBody = makeMesh('zither_silk_tassel', tasselBodyGeo, matFelt);
  tasselBody.position.set(-L.bodyW * 0.5 - 0.024 * S, L.bodyBaseY + L.bodyH * 0.42 - 0.072 * S, L.bodyD * 0.34);
  tasselBody.rotation.z = 0.06;
  const pickMesh = makeMesh('zither_plectrum_pick', makeRoundedBox(0.032 * S, 0.005 * S, 0.022 * S, 0.003 * S, 1, 2.5), matBone);
  pickMesh.position.set(L.mainCenterX - L.mainW * 0.36, L.soundboardY + 0.006 * S, L.bodyD * 0.32);
  pickMesh.rotation.y = 0.38;
  animGroup.add(tasselCord, tasselBody, pickMesh);
  tasselBodyGeo.dispose();

  // 6. Concert Trestle Stand (hasConcertStand === true) OR Low Turned Tabletop Feet
  if (L.hasConcertStand) {
    const legGeo = makeLatheProfile([
      [0, 0], [0.019 * S, 0], [0.022 * S, 0.045 * S], [0.030 * S, L.standH - 0.04 * S], [0.032 * S, L.standH + 0.012 * S], [0, L.standH + 0.012 * S]
    ], 12);
    const ferruleGeo = makeLatheProfile([
      [0, 0], [0.020 * S, 0], [0.024 * S, 0.052 * S], [0, 0.052 * S]
    ], 12);
    const bolsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.042 * S, L.bodyD + 0.04 * S, 0.008 * S, 2, smoothVal));
    const feltPadGeo = makeRoundedBox(0.056 * S, 0.014 * S, L.bodyD - 0.01 * S, 0.004 * S, 1, 2.6);
    const footBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.032 * S, L.bodyD + 0.10 * S, 0.008 * S, 2, smoothVal));

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'r' : 'l';
      const tx = sx * L.standSpanX;

      const bolster = markNamedPart(makeMesh(`zither_stand_bolster_${tag}`, bolsterGeo, matWood));
      bolster.position.set(tx, L.bodyBaseY - 0.016 * S, 0);
      const feltPad = makeMesh(`zither_stand_pad_${tag}`, feltPadGeo, matFelt);
      feltPad.position.set(tx, L.bodyBaseY + 0.002 * S, 0);
      const footBar = makeMesh(`zither_stand_footbar_${tag}`, footBarGeo, matDarkWood);
      footBar.position.set(tx, 0.085 * S, 0);
      animGroup.add(bolster, feltPad, footBar);

      for (const sz of [-1, 1]) {
        const lz = sz * (L.bodyD * 0.5 + 0.012 * S);
        const leg = markNamedPart(makeMesh(`zither_stand_leg_${tag}_${sz > 0 ? 'f' : 'b'}`, legGeo, matWood));
        leg.position.set(tx, 0, lz);
        const fer = makeMesh(`zither_stand_ferrule_${tag}_${sz > 0 ? 'f' : 'b'}`, ferruleGeo, matBrass);
        fer.position.set(tx, 0, lz);
        animGroup.add(leg, fer);
      }
    }

    // Central horizontal stretcher rail & decorative brass collar rings
    makeStrutBetween(
      'zither_stand_stretcher',
      [-L.standSpanX, 0.18 * S, 0],
      [L.standSpanX, 0.18 * S, 0],
      0.018 * S,
      matDarkWood,
      { embed: 0.025 * S, radialSeg: 10, parent: animGroup }
    );
    const collarGeo = new THREE.CylinderGeometry(0.024 * S, 0.024 * S, 0.026 * S, 10);
    for (const sx of [-1, 1]) {
      const col = makeMesh(`zither_stretcher_collar_${sx > 0 ? 'r' : 'l'}`, collarGeo, matBrass);
      col.rotation.z = Math.PI / 2;
      col.position.set(sx * (L.standSpanX - 0.026 * S), 0.18 * S, 0);
      animGroup.add(col);
    }
    legGeo.dispose(); ferruleGeo.dispose(); bolsterGeo.dispose(); feltPadGeo.dispose(); footBarGeo.dispose(); collarGeo.dispose();
  } else {
    const bunGeo = makeLatheProfile([
      [0, 0], [0.022 * S, 0], [0.032 * S, 0.016 * S], [0.028 * S, L.standH + 0.008 * S], [0, L.standH + 0.008 * S]
    ], 12);
    const bunFerGeo = makeLatheProfile([
      [0, 0], [0.023 * S, 0], [0.028 * S, 0.012 * S], [0, 0.012 * S]
    ], 12);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`;
        const fx = sx * (L.bodyW * 0.5 - 0.095 * S);
        const fz = sz * (L.bodyD * 0.5 - 0.055 * S);
        const foot = markNamedPart(makeMesh(`zither_bun_foot_${tag}`, bunGeo, matDarkWood));
        foot.position.set(fx, 0, fz);
        const fer = makeMesh(`zither_bun_ferrule_${tag}`, bunFerGeo, matBrass);
        fer.position.set(fx, 0, fz);
        animGroup.add(foot, fer);
      }
    }
    bunGeo.dispose(); bunFerGeo.dispose();
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('tabletop_center', animGroup, [L.mainCenterX, L.soundboardY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [L.tuningCenterX, cavityFloorY + 0.010 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick, L.tuningD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_zither_main',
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