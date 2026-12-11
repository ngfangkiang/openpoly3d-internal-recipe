// Asset: dungeon_femur_pile | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Stylized Dungeon Ossuary Scatter

export const meta = {
  id: 'dungeon_femur_pile',
  name: 'Dungeon Femur Pile',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'dungeon_scatter', 'loot_anchor', 'customizable_colorway'],
  sceneTags: ['dungeon', 'bones', 'femur', 'crypt', 'ossuary', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Apex of the femur pile for placing candles, lanterns, or cursed relics',
    front_entry: 'Front flagstone lip for scattered coins, keys, or quest clues',
    slot_1: 'Side flagstone pocket beside the iron shackle for small loot drops'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crypt_ivory',
      options: ['crypt_ivory', 'charred_catacomb', 'mossy_barrow']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pileRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.58,
      min: 0.42,
      max: 0.78,
      step: 0.04
    },
    femurCount: {
      type: 'number',
      group: 'structure',
      default: 10,
      min: 6,
      max: 14,
      step: 1
    },
    hasRelicSkull: {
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
      label: 'Crypt Ivory Femur Pile',
      values: { colorway: 'crypt_ivory', accentColor: '', pileRadius: 0.58, femurCount: 10, hasRelicSkull: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Charred Bone Cluster',
      values: { colorway: 'charred_catacomb', accentColor: '', pileRadius: 0.44, femurCount: 6, hasRelicSkull: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Mossy Barrow Hoard',
      values: { colorway: 'mossy_barrow', accentColor: '', pileRadius: 0.76, femurCount: 14, hasRelicSkull: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Cursed Arcane Ossuary',
      values: { colorway: 'crypt_ivory', accentColor: '#00E5FF', pileRadius: 0.60, femurCount: 10, hasRelicSkull: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Uncrowned Barrow Mound',
      values: { colorway: 'mossy_barrow', accentColor: '#FF9E2C', pileRadius: 0.68, femurCount: 12, hasRelicSkull: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'dungeon_skull_brazier',
    'rusted_iron_shackle_post',
    'crypt_stone_sarcophagus',
    'dungeon_ribcage_scatter'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crypt_ivory', 'charred_catacomb', 'mossy_barrow'], 'crypt_ivory');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pileRadius = clamp(options.pileRadius, 0.42, 0.78, 0.58);
  const femurCount = clampInt(options.femurCount, 6, 14, 10);
  const hasRelicSkull = options.hasRelicSkull !== undefined ? Boolean(options.hasRelicSkull) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, pileRadius, femurCount, hasRelicSkull, nightMode, scale: scaleVal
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
    crypt_ivory: {
      bone: '#E6DBC4',
      boneAged: '#C4B393',
      stone: '#6F7782',
      ash: '#4E5259',
      iron: '#3A414A',
      brass: '#C99742',
      moss: '#4C6E44',
      rune: '#00E5FF'
    },
    charred_catacomb: {
      bone: '#C7B8A1',
      boneAged: '#8C7A65',
      stone: '#525761',
      ash: '#363940',
      iron: '#2E333B',
      brass: '#B87E3C',
      moss: '#5D5642',
      rune: '#FF9E2C'
    },
    mossy_barrow: {
      bone: '#DDD6BD',
      boneAged: '#ACA88B',
      stone: '#64706B',
      ash: '#47524A',
      iron: '#3E4644',
      brass: '#BFA054',
      moss: '#3E7A47',
      rune: '#3FB950'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.crypt_ivory;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = scaleVal;
  const rPile = pileRadius * S;
  const plinthH = 0.056 * S;
  const moundH = 0.145 * S;
  const femurLen = (0.34 + (pileRadius - 0.42) * 0.24) * S;
  const rShaft = 0.028 * S;
  const rCondyle = 0.046 * S;
  const tier1Y = plinthH + moundH * 0.46;
  const tier2Y = tier1Y + rShaft * 2.15;
  const tier3Y = tier2Y + rShaft * 1.95;
  const rSkull = 0.105 * S;
  const apexY = hasRelicSkull ? tier3Y + rSkull * 1.65 : tier3Y + rCondyle * 1.15;

  const L = strictLayout({
    S, rPile, plinthH, moundH, femurLen, rShaft, rCondyle,
    tier1Y, tier2Y, tier3Y, rSkull, apexY
  });

  const matBone = makeMat('mat_bone_primary', 'primary_surface', {
    color: pal.bone, roughness: 0.56, metalness: 0.02,
    microTexture: true, microKind: 'horn_bone', aoMode: 'warm'
  });
  const matBoneAged = makeMat('mat_bone_aged', 'secondary_trim', {
    color: pal.boneAged, roughness: 0.68, metalness: 0.02,
    microTexture: true, microKind: 'horn_bone', aoMode: 'warm'
  });
  const matStone = makeMat('mat_stone_plinth', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matAsh = makeMat('mat_ash_mound', 'stone_mineral', {
    color: pal.ash, roughness: 0.92, metalness: 0.0,
    microTexture: true, microKind: 'stone'
  });
  const matIron = makeMat('mat_iron_shackle', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_brass_accent', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
  });
  const matMoss = makeMat('mat_moss_tuft', 'cloth_accent', {
    color: pal.moss, roughness: 0.84, metalness: 0.02
  });
  const matRune = makeMat('mat_rune_emissive', 'emissive_core', {
    color: runeHex, roughness: 0.14, metalness: 0.15,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.16,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crypt_ivory;
    const eHex = rHex(applied.accentColor, p.rune);
    if (matByName.mat_bone_primary) matByName.mat_bone_primary.color.set(p.bone);
    if (matByName.mat_bone_aged) matByName.mat_bone_aged.color.set(p.boneAged);
    if (matByName.mat_stone_plinth) matByName.mat_stone_plinth.color.set(p.stone);
    if (matByName.mat_ash_mound) matByName.mat_ash_mound.color.set(p.ash);
    if (matByName.mat_iron_shackle) matByName.mat_iron_shackle.color.set(p.iron);
    if (matByName.mat_brass_accent) matByName.mat_brass_accent.color.set(p.brass);
    if (matByName.mat_moss_tuft) matByName.mat_moss_tuft.color.set(p.moss);
    if (matByName.mat_rune_emissive) {
      matByName.mat_rune_emissive.color.set(eHex);
      setDayEmissive(matByName.mat_rune_emissive, eHex, 0.16);
      setNightEmissive(matByName.mat_rune_emissive, eHex, 1.45);
    }
  });

  const slabPts = [
    [-L.rPile * 0.94, -L.rPile * 0.36],
    [-L.rPile * 0.42, -L.rPile * 0.92],
    [L.rPile * 0.46, -L.rPile * 0.88],
    [L.rPile * 0.96, -L.rPile * 0.28],
    [L.rPile * 0.88, L.rPile * 0.44],
    [L.rPile * 0.34, L.rPile * 0.94],
    [-L.rPile * 0.48, L.rPile * 0.86],
    [-L.rPile * 0.96, L.rPile * 0.32]
  ];
  const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(slabPts, L.plinthH, 0.012 * S, {
    axis: 'y', cornerRadius: 0.045 * S, bevelSegments: 2
  }));
  const plinthMesh = markNamedPart(makeMesh('flagstone_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const shardSpecs = [
    { name: 'flagstone_shard_fl', w: L.rPile * 0.44, h: L.plinthH * 0.72, d: L.rPile * 0.34, pos: [-L.rPile * 0.68, L.plinthH * 0.36, L.rPile * 0.64], yaw: 0.42 },
    { name: 'flagstone_shard_br', w: L.rPile * 0.48, h: L.plinthH * 0.66, d: L.rPile * 0.38, pos: [L.rPile * 0.66, L.plinthH * 0.33, -L.rPile * 0.62], yaw: -0.58 }
  ];
  for (const sh of shardSpecs) {
    const sg = bakeConvexEdgeHighlight(makeRoundedBox(sh.w, sh.h, sh.d, 0.012 * S, 1, 2.4, 0.94));
    const sm = makeMesh(sh.name, sg, matStone);
    sm.position.set(sh.pos[0], sh.pos[1], sh.pos[2]);
    sm.rotation.y = sh.yaw;
    animGroup.add(sm);
    sg.dispose();
  }

  const moundGeo = makeSmoothBlob(L.rPile * 0.64, {
    wSeg: lodSeg(14, 10), hSeg: lodSeg(10, 6), amp: 0.09, freq: 2.8,
    scaleX: 1.06, scaleY: 0.36, scaleZ: 0.98, seed: 19
  });
  const moundMesh = markNamedPart(makeMesh('ossuary_ash_mound', moundGeo, matAsh));
  moundMesh.position.set(0, L.plinthH + L.moundH * 0.24, -0.02 * S);
  animGroup.add(moundMesh);
  moundGeo.dispose();

  const matWardDecal = makeCanvasDecal('mat_flagstone_ward_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9BA4B0';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.26, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.26, h * 0.5 + Math.sin(a) * h * 0.26);
      ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.40, h * 0.5 + Math.sin(a) * h * 0.40);
      ctx2d.stroke();
    }
  }, { width: 128, height: 128, clipCircle: true, roughness: 0.82, metalness: 0.05 });
  mountSurfaceDecal('flagstone_ward_sigil', plinthMesh, matWardDecal, [L.rPile * 0.42, L.rPile * 0.42], {
    face: '+y',
    shape: 'circle',
    offsetUV: [L.rPile * 0.28, -L.rPile * 0.56],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const condyleGeo = makeSmoothBlob(L.rCondyle, {
    wSeg: lodSeg(8, 6), hSeg: lodSeg(6, 5), amp: 0.06, freq: 2.2,
    scaleX: 1.08, scaleY: 0.88, scaleZ: 0.92, seed: 31
  });
  const bandGeo = new THREE.TorusGeometry(L.rShaft * 1.08, 0.007 * S, 6, lodSeg(10, 6));
  const rShaftSeg = lodSeg(8, 6);
  const tShaftSeg = lodSeg(8, 5);

  const buildFemur = (idx, len, rad, mat, hasBand) => {
    const grp = makeGroup(`femur_${idx}`);
    const halfL = len * 0.5;
    const arch = (0.014 + (idx % 3) * 0.004) * S;
    const pts = [
      [-halfL, 0, 0],
      [-halfL * 0.48, arch * 0.75, arch * 0.25],
      [0, arch, 0],
      [halfL * 0.48, arch * 0.72, -arch * 0.22],
      [halfL, 0, 0]
    ];
    const radii = [rad * 1.24, rad * 0.94, rad * 0.86, rad * 0.96, rad * 1.28];
    const shaftGeo = makeTaperedTube(pts, radii, tShaftSeg, rShaftSeg, { capEnds: true });
    const shaft = makeMesh(`femur_shaft_${idx}`, shaftGeo, mat);
    grp.add(shaft);
    shaftGeo.dispose();

    const kOffset = L.rCondyle * 0.62;
    const ends = [
      [-halfL - rad * 0.32, kOffset, 'l_a'],
      [-halfL - rad * 0.28, -kOffset, 'l_b'],
      [halfL + rad * 0.34, kOffset * 1.05, 'r_a'],
      [halfL + rad * 0.30, -kOffset * 0.96, 'r_b']
    ];
    for (const [ex, ez, tag] of ends) {
      const knob = makeMesh(`femur_condyle_${idx}_${tag}`, condyleGeo, mat);
      knob.position.set(ex, 0, ez);
      grp.add(knob);
    }

    if (hasBand) {
      const band = makeMesh(`femur_band_${idx}`, bandGeo, matIron);
      band.rotation.y = Math.PI * 0.5;
      band.position.set(halfL * 0.26, arch * 0.88, 0);
      grp.add(band);
    }
    return grp;
  };

  const tier1Count = Math.max(4, Math.round(femurCount * 0.5));
  const tier2Count = Math.max(2, Math.round(femurCount * 0.35));
  const tier3Count = Math.max(1, femurCount - tier1Count - tier2Count);

  const pileGroup = markNamedPart(makeGroup('femur_stack_group'));
  animGroup.add(pileGroup);

  let fIdx = 1;
  for (let i = 0; i < tier1Count; i++) {
    const ang = (i / tier1Count) * Math.PI * 2 + (rand() - 0.5) * 0.35;
    const dist = L.rPile * (0.28 + (i % 2) * 0.14);
    const lenMul = 0.92 + (i % 3) * 0.08;
    const mat = i % 2 === 0 ? matBone : matBoneAged;
    const femur = buildFemur(fIdx, L.femurLen * lenMul, L.rShaft * (0.94 + (i % 2) * 0.1), mat, i === 0);
    femur.position.set(
      Math.cos(ang) * dist,
      L.tier1Y + (i % 2) * 0.014 * S,
      Math.sin(ang) * dist
    );
    femur.rotation.set(
      (rand() - 0.5) * 0.16,
      ang + Math.PI * 0.5 + (rand() - 0.5) * 0.42,
      (rand() - 0.5) * 0.14
    );
    pileGroup.add(femur);
    fIdx++;
  }

  for (let i = 0; i < tier2Count; i++) {
    const ang = (i / tier2Count) * Math.PI * 2 + 0.55 + (rand() - 0.5) * 0.28;
    const dist = L.rPile * 0.19;
    const lenMul = 0.88 + (i % 2) * 0.12;
    const mat = i % 2 === 0 ? matBoneAged : matBone;
    const femur = buildFemur(fIdx, L.femurLen * lenMul, L.rShaft * 0.96, mat, i === 1);
    femur.position.set(
      Math.cos(ang) * dist,
      L.tier2Y + (i % 2) * 0.016 * S,
      Math.sin(ang) * dist
    );
    femur.rotation.set(
      (rand() - 0.5) * 0.22,
      ang + 0.82,
      (i % 2 === 0 ? 1 : -1) * (0.12 + rand() * 0.08)
    );
    pileGroup.add(femur);
    fIdx++;
  }

  for (let i = 0; i < tier3Count; i++) {
    const ang = (i / Math.max(1, tier3Count)) * Math.PI + 0.35;
    const dist = tier3Count > 1 ? L.rPile * 0.09 : 0;
    const femur = buildFemur(fIdx, L.femurLen * 0.95, L.rShaft * 1.02, matBone, false);
    femur.position.set(
      Math.cos(ang) * dist,
      L.tier3Y + i * 0.018 * S,
      Math.sin(ang) * dist
    );
    femur.rotation.set(
      0.10 * (i % 2 === 0 ? 1 : -1),
      ang + 0.48,
      -0.14 + i * 0.18
    );
    pileGroup.add(femur);
    fIdx++;
  }
  condyleGeo.dispose();
  bandGeo.dispose();

  if (hasRelicSkull) {
    const skullGrp = markNamedPart(makeGroup('relic_skull_assembly'));
    skullGrp.position.set(-0.04 * S, L.tier3Y + L.rSkull * 0.72, 0.03 * S);
    skullGrp.rotation.set(-0.14, 0.32, 0.11);
    animGroup.add(skullGrp);

    const craniumGeo = makeSmoothBlob(L.rSkull, {
      wSeg: lodSeg(14, 10), hSeg: lodSeg(10, 8), amp: 0.045, freq: 2.4,
      scaleX: 0.94, scaleY: 1.02, scaleZ: 1.08, seed: 42
    });
    const cranium = makeMesh('skull_cranium', craniumGeo, matBone);
    skullGrp.add(cranium);
    craniumGeo.dispose();

    const jawGeo = makeRoundedBox(L.rSkull * 1.12, L.rSkull * 0.62, L.rSkull * 0.86, 0.018 * S, 2, 2.3, 0.84);
    const jaw = makeMesh('skull_maxilla', jawGeo, matBoneAged);
    jaw.position.set(0, -L.rSkull * 0.56, L.rSkull * 0.34);
    skullGrp.add(jaw);
    jawGeo.dispose();

    const socketGeo = new THREE.SphereGeometry(L.rSkull * 0.28, 8, 6);
    const eyeCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rSkull * 0.13, 0)));
    for (const [side, sx] of [['l', 1], ['r', -1]]) {
      const sock = makeMesh(`skull_socket_${side}`, socketGeo, matAsh);
      sock.position.set(sx * L.rSkull * 0.36, -L.rSkull * 0.08, L.rSkull * 0.84);
      sock.scale.set(1.0, 0.92, 0.55);
      skullGrp.add(sock);

      const eye = makeMesh(`skull_eye_rune_${side}`, eyeCoreGeo, matRune, false);
      eye.position.set(sx * L.rSkull * 0.36, -L.rSkull * 0.08, L.rSkull * 0.93);
      skullGrp.add(eye);
    }
    socketGeo.dispose();
    eyeCoreGeo.dispose();

    const noseGeo = makeFaceted(new THREE.ConeGeometry(L.rSkull * 0.14, L.rSkull * 0.24, 4));
    const nose = makeMesh('skull_nasal_cavity', noseGeo, matAsh);
    nose.position.set(0, -L.rSkull * 0.32, L.rSkull * 0.92);
    skullGrp.add(nose);
    noseGeo.dispose();

    const crownGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rSkull * 0.82, 0.012 * S, 6, lodSeg(14, 10)));
    const crown = makeMesh('skull_brass_circlet', crownGeo, matBrass);
    crown.rotation.x = Math.PI * 0.5 - 0.12;
    crown.position.set(0, L.rSkull * 0.44, 0.02 * S);
    skullGrp.add(crown);
    crownGeo.dispose();
  }

  const shackleGrp = markNamedPart(makeGroup('iron_shackle_assembly'));
  animGroup.add(shackleGrp);

  const cuffGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(0.056 * S, 0.014 * S, 8, lodSeg(14, 10)));
  const cuff = makeMesh('shackle_cuff', cuffGeo, matIron);
  cuff.position.set(L.rPile * 0.42, L.plinthH + 0.038 * S, L.rPile * 0.34);
  cuff.rotation.set(Math.PI * 0.36, 0.45, 0.24);
  shackleGrp.add(cuff);
  cuffGeo.dispose();

  const linkGeo = new THREE.TorusGeometry(0.026 * S, 0.008 * S, 6, lodSeg(10, 6));
  const chainPts = [
    [L.rPile * 0.50, L.plinthH + 0.026 * S, L.rPile * 0.42, [Math.PI * 0.48, 0.2, 0.4]],
    [L.rPile * 0.56, L.plinthH + 0.018 * S, L.rPile * 0.48, [0.22, 0.78, 0.12]],
    [L.rPile * 0.62, L.plinthH + 0.014 * S, L.rPile * 0.54, [Math.PI * 0.5, 0.35, 0.0]]
  ];
  for (let i = 0; i < chainPts.length; i++) {
    const [cx, cy, cz, crot] = chainPts[i];
    const link = makeMesh(`shackle_link_${i + 1}`, linkGeo, matIron);
    link.position.set(cx, cy, cz);
    link.rotation.set(crot[0], crot[1], crot[2]);
    shackleGrp.add(link);
  }
  linkGeo.dispose();

  const gratePostA = [-L.rPile * 0.56, L.plinthH * 0.65, -L.rPile * 0.44];
  const gratePostB = [-L.rPile * 0.26, L.plinthH + 0.16 * S, -L.rPile * 0.58];
  makeStrutBetween('broken_grate_bar', gratePostA, gratePostB, [0.016 * S, 0.013 * S], matIron, {
    embed: 0.018 * S, radialSeg: 8, parent: animGroup
  });

  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
  const crystalSpots = [
    [L.rPile * 0.34, L.plinthH + 0.016 * S, L.rPile * 0.58, 1.0, 0.25],
    [-L.rPile * 0.48, L.plinthH + 0.014 * S, L.rPile * 0.32, 0.78, -0.32],
    [L.rPile * 0.18, L.plinthH + 0.015 * S, -L.rPile * 0.62, 0.85, 0.42]
  ];
  for (let i = 0; i < crystalSpots.length; i++) {
    const [rx, ry, rz, sc, tilt] = crystalSpots[i];
    const crys = makeMesh(`arcane_rune_shard_${i + 1}`, crystalGeo, matRune, false);
    crys.position.set(rx, ry, rz);
    crys.scale.set(sc * 0.75, sc * 1.45, sc * 0.75);
    crys.rotation.set(tilt, i * 1.1, -tilt * 0.6);
    animGroup.add(crys);
  }
  crystalGeo.dispose();

  const pebbleGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.036 * S, {
    wSeg: 6, hSeg: 5, amp: 0.14, freq: 2.5, scaleX: 1.25, scaleY: 0.65, scaleZ: 0.95, seed: 73
  })));
  const mossGeo = makeSmoothBlob(0.048 * S, {
    wSeg: 8, hSeg: 6, amp: 0.16, freq: 3.1, scaleX: 1.35, scaleY: 0.45, scaleZ: 1.1, seed: 89
  });
  const scatterSpots = [
    [-L.rPile * 0.66, L.plinthH + 0.012 * S, -L.rPile * 0.18, 1.1, matStone],
    [L.rPile * 0.64, L.plinthH + 0.010 * S, -L.rPile * 0.12, 0.9, matStone],
    [-L.rPile * 0.24, L.plinthH + 0.012 * S, L.rPile * 0.66, 0.85, matBoneAged],
    [L.rPile * 0.08, L.plinthH + 0.011 * S, -L.rPile * 0.74, 1.0, matStone]
  ];
  for (let i = 0; i < scatterSpots.length; i++) {
    const [px, py, pz, sc, m] = scatterSpots[i];
    const peb = makeMesh(`dungeon_pebble_${i + 1}`, pebbleGeo, m);
    peb.position.set(px, py, pz);
    peb.scale.setScalar(sc);
    peb.rotation.y = i * 1.35;
    animGroup.add(peb);
  }
  for (let i = 0; i < 3; i++) {
    const ang = i * 2.15 + 0.8;
    const moss = makeMesh(`dungeon_moss_patch_${i + 1}`, mossGeo, matMoss);
    moss.position.set(Math.cos(ang) * L.rPile * 0.62, L.plinthH + 0.010 * S, Math.sin(ang) * L.rPile * 0.62);
    moss.rotation.y = ang;
    animGroup.add(moss);
  }
  pebbleGeo.dispose();
  mossGeo.dispose();

  addSocket('top_stack', animGroup, [0, L.apexY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, L.plinthH, L.rPile * 0.82], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.rPile * 0.44, L.plinthH + 0.015 * S, L.rPile * 0.42], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_dungeon_femur_pile',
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