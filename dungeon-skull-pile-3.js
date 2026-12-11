// Asset: dungeon_skull_pile | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'dungeon_skull_pile',
  name: 'Dungeon Skull Pile',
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
  affordances: ['placeable_floor', 'environmental_storytelling', 'ambient_light_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'skull', 'bones', 'ossuary', 'crypt', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Apex of the skull pile for placing relics, candles, or glowing status orbs',
    front_entry: 'Front flagstone ledge for offerings, keys, or small dungeon pickups',
    slot_1: 'Side flagstone offering spot for potions or loot pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'aged_ivory',
      options: ['aged_ivory', 'mossy_catacomb', 'cursed_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pileRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.44,
      max: 0.72,
      step: 0.04
    },
    pileTiers: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    topRelic: {
      type: 'select',
      group: 'structure',
      default: 'candles',
      options: ['candles', 'rusted_crown', 'broken_sword', 'none']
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
      label: 'Crypt Ossuary Candles',
      values: { colorway: 'aged_ivory', accentColor: '', pileRadius: 0.56, pileTiers: 2, topRelic: 'candles', nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Low Catacomb Scatter',
      values: { colorway: 'mossy_catacomb', accentColor: '', pileRadius: 0.44, pileTiers: 1, topRelic: 'none', nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Fallen Knight Cairn',
      values: { colorway: 'aged_ivory', accentColor: '', pileRadius: 0.72, pileTiers: 3, topRelic: 'broken_sword', nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Cursed Soul Brazier',
      values: { colorway: 'cursed_obsidian', accentColor: '#00E5FF', pileRadius: 0.60, pileTiers: 2, topRelic: 'candles', nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Mossy Monarch Mound',
      values: { colorway: 'mossy_catacomb', accentColor: '#FF9E2C', pileRadius: 0.64, pileTiers: 3, topRelic: 'rusted_crown', nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'dungeon_iron_brazier',
    'wall_mounted_torch',
    'stylized_treasure_chest',
    'dungeon_stone_sarcophagus'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeSmoothBlob, makeLatheProfile, makeTaperedTube, makeDiamondBlade,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['aged_ivory', 'mossy_catacomb', 'cursed_obsidian'], 'aged_ivory');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pileRadius = clamp(options.pileRadius, 0.44, 0.72, 0.56);
  const pileTiers = clampInt(options.pileTiers, 1, 3, 2);
  const topRelic = pick(options.topRelic, ['candles', 'rusted_crown', 'broken_sword', 'none'], 'candles');
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, pileRadius, pileTiers, topRelic, nightMode, scale: scaleVal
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
    aged_ivory: {
      bone: '#E6DCC8', boneWarm: '#D4C3A3', cavity: '#352A26',
      stone: '#6B727E', soil: '#463C38', iron: '#4A515C',
      gold: '#D4A24C', wax: '#F2E5C9', moss: '#4C7A46', glow: '#FF9E2C'
    },
    mossy_catacomb: {
      bone: '#D9D6BE', boneWarm: '#BFC2A4', cavity: '#2A302B',
      stone: '#5E6B64', soil: '#3C463B', iron: '#424B4D',
      gold: '#C49A48', wax: '#EAE4CE', moss: '#4E8748', glow: '#66FF88'
    },
    cursed_obsidian: {
      bone: '#C7CCD6', boneWarm: '#9DA5B4', cavity: '#1B1926',
      stone: '#3D3E4D', soil: '#262433', iron: '#343848',
      gold: '#B89458', wax: '#D6D2E6', moss: '#4B4478', glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.aged_ivory;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rPlinth = pileRadius * S;
  const plinthH = 0.072 * S;
  const rMound = rPlinth * 0.78;
  const moundH = (0.14 + pileTiers * 0.085) * S;
  const rSkull = 0.112 * S;
  const topY = plinthH + moundH + rSkull * 1.42;

  const L = strictLayout({
    S, rPlinth, plinthH, rMound, moundH, rSkull, pileTiers, topY
  });

  const matBone = makeMat('mat_skull_bone', 'primary_surface', {
    color: pal.bone, roughness: 0.52, metalness: 0.02,
    microTexture: true, microKind: 'horn_bone', weathering: roleProfile.weatheringPreset
  });
  const matBoneAged = makeMat('mat_bone_aged', 'primary_surface', {
    color: pal.boneWarm, roughness: 0.58, metalness: 0.02,
    microTexture: true, microKind: 'horn_bone', weathering: roleProfile.weatheringPreset
  });
  const matCavity = makeMat('mat_skull_cavity', 'secondary_trim', {
    color: pal.cavity, roughness: 0.90, metalness: 0.0
  });
  const matStone = makeMat('mat_dungeon_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matSoil = makeMat('mat_crypt_soil', 'stone_mineral', {
    color: pal.soil, roughness: 0.92, metalness: 0.0,
    microTexture: true, microKind: 'stone'
  });
  const matIron = makeMat('mat_rusted_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88,
    weathering: 'subtle'
  });
  const matGold = makeMat('mat_tarnished_gold', 'metal_hardware', {
    color: pal.gold, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matWax = makeMat('mat_candle_wax', 'cloth_accent', {
    color: pal.wax, roughness: 0.44, metalness: 0.02
  });
  const matMoss = makeMat('mat_crypt_moss', 'organic_skin', {
    color: pal.moss, roughness: 0.84, metalness: 0.0
  });
  const matGlow = makeMat('mat_soul_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.aged_ivory;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_skull_bone) matByName.mat_skull_bone.color.set(p.bone);
    if (matByName.mat_bone_aged) matByName.mat_bone_aged.color.set(p.boneWarm);
    if (matByName.mat_skull_cavity) matByName.mat_skull_cavity.color.set(p.cavity);
    if (matByName.mat_dungeon_stone) matByName.mat_dungeon_stone.color.set(p.stone);
    if (matByName.mat_crypt_soil) matByName.mat_crypt_soil.color.set(p.soil);
    if (matByName.mat_rusted_iron) matByName.mat_rusted_iron.color.set(p.iron);
    if (matByName.mat_tarnished_gold) matByName.mat_tarnished_gold.color.set(p.gold);
    if (matByName.mat_candle_wax) matByName.mat_candle_wax.color.set(p.wax);
    if (matByName.mat_crypt_moss) matByName.mat_crypt_moss.color.set(p.moss);
    if (matByName.mat_soul_glow) {
      matByName.mat_soul_glow.color.set(gHex);
      setDayEmissive(matByName.mat_soul_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_soul_glow, gHex, 1.55);
    }
  });

  const plinthGroup = makeGroup('plinth_group');
  animGroup.add(plinthGroup);

  const octPts = [];
  const octAngles = [0.22, 0.98, 1.76, 2.52, 3.34, 4.12, 4.92, 5.68];
  const octRadii = [1.02, 0.96, 1.04, 0.95, 1.01, 0.94, 1.03, 0.97];
  for (let i = 0; i < 8; i++) {
    octPts.push([Math.cos(octAngles[i]) * L.rPlinth * octRadii[i], Math.sin(octAngles[i]) * L.rPlinth * octRadii[i]]);
  }
  const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.plinthH, 0.014 * S, {
    axis: 'y', cornerRadius: 0.045 * S, bevelSegments: 2
  }));
  const plinthMesh = markNamedPart(makeMesh('flagstone_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  plinthGroup.add(plinthMesh);
  plinthGeo.dispose();

  const cobbleGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.16 * S, 0.042 * S, 0.13 * S, 0.016 * S, 1, 2.5)));
  const cobbleSpecs = [
    [-L.rPlinth * 0.72, 0.021 * S, L.rPlinth * 0.44, 0.35],
    [L.rPlinth * 0.68, 0.021 * S, -L.rPlinth * 0.48, -0.52],
    [-L.rPlinth * 0.58, 0.021 * S, -L.rPlinth * 0.64, 0.88]
  ];
  for (let i = 0; i < cobbleSpecs.length; i++) {
    const [cx, cy, cz, cry] = cobbleSpecs[i];
    const cob = makeMesh(`rubble_stone_${i + 1}`, cobbleGeo, matStone);
    cob.position.set(cx, cy, cz);
    cob.rotation.set(0.04 * (i - 1), cry, 0.03 * (1 - i));
    plinthGroup.add(cob);
  }
  cobbleGeo.dispose();

  const moundGeo = makeSmoothBlob(L.rMound, {
    wSeg: 14, hSeg: 10, amp: 0.08, freq: 2.6,
    scaleX: 1.0, scaleY: L.moundH / L.rMound, scaleZ: 0.96, seed: 19
  });
  const moundMesh = markNamedPart(makeMesh('crypt_ash_mound', moundGeo, matSoil));
  moundMesh.position.set(0, L.plinthH + L.moundH * 0.36, 0);
  plinthGroup.add(moundMesh);
  moundGeo.dispose();

  const plaqueGroup = makeGroup('rune_plaque_group');
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.125 * S, 0.038 * S, 0.010 * S, 1, 2.8));
  const plaqueMesh = markNamedPart(makeMesh('ossuary_rune_plaque', plaqueGeo, matStone));
  plaqueGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matRuneDecal = makeCanvasDecal('mat_ossuary_rune_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#31353E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9BA4B5';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.48, 22, 0, Math.PI * 2);
    ctx2d.moveTo(w * 0.5, h * 0.16);
    ctx2d.lineTo(w * 0.5, h * 0.80);
    ctx2d.moveTo(w * 0.34, h * 0.48);
    ctx2d.lineTo(w * 0.66, h * 0.48);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D8DFEB';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CRYPT IV', w * 0.5, h - 16, w - 28);
  }, {
    width: 256, height: 128, roughness: 0.62, metalness: 0.08,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.10,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });
  mountSurfaceDecal('plaque_rune_decal', plaqueMesh, matRuneDecal, [0.185 * S, 0.095 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: plaqueGroup
  });
  plaqueGroup.position.set(L.rPlinth * 0.34, L.plinthH + 0.052 * S, L.rPlinth * 0.68);
  plaqueGroup.rotation.set(-0.28, 0.34, -0.04);
  plinthGroup.add(plaqueGroup);

  const craniumGeo = makeSmoothBlob(L.rSkull, {
    wSeg: 12, hSeg: 9, amp: 0.035, freq: 2.2,
    scaleX: 0.94, scaleY: 0.92, scaleZ: 1.06, seed: 11
  });
  const jawGeo = makeRoundedBox(L.rSkull * 1.16, L.rSkull * 0.66, L.rSkull * 0.92, L.rSkull * 0.20, 1, 2.4, 0.86);
  const cheekGeo = makeRoundedBox(L.rSkull * 1.56, L.rSkull * 0.38, L.rSkull * 0.68, L.rSkull * 0.14, 1, 2.3);
  const socketGeo = new THREE.SphereGeometry(L.rSkull * 0.29, 8, 6);
  const pupilGlowGeo = new THREE.SphereGeometry(L.rSkull * 0.13, 8, 6);
  const noseGeo = makeFaceted(new THREE.ConeGeometry(L.rSkull * 0.14, L.rSkull * 0.24, 4));
  const toothGeo = makeRoundedBox(L.rSkull * 0.16, L.rSkull * 0.20, L.rSkull * 0.14, L.rSkull * 0.04, 1, 2.2);

  const skullsGroup = makeGroup('skulls_cluster');
  animGroup.add(skullsGroup);

  const buildStylizedSkull = (idx, pos, rot, kScale, useAged, hasGlowEyes) => {
    const g = makeGroup(`skull_${idx}`);
    g.position.set(pos[0], pos[1], pos[2]);
    g.rotation.set(rot[0], rot[1], rot[2]);
    const matMain = useAged ? matBoneAged : matBone;

    const cranium = makeMesh(`skull_${idx}_cranium`, craniumGeo, matMain);
    cranium.position.set(0, L.rSkull * 0.26 * kScale, -L.rSkull * 0.06 * kScale);
    cranium.scale.setScalar(kScale);
    g.add(cranium);

    const cheek = makeMesh(`skull_${idx}_cheek`, cheekGeo, matMain);
    cheek.position.set(0, -L.rSkull * 0.08 * kScale, L.rSkull * 0.34 * kScale);
    cheek.scale.setScalar(kScale);
    g.add(cheek);

    const jaw = makeMesh(`skull_${idx}_jaw`, jawGeo, matMain);
    jaw.position.set(0, -L.rSkull * 0.40 * kScale, L.rSkull * 0.36 * kScale);
    jaw.scale.setScalar(kScale);
    g.add(jaw);

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const sock = makeMesh(`skull_${idx}_eye_${tag}`, socketGeo, matCavity, false);
      sock.position.set(sx * L.rSkull * 0.38 * kScale, L.rSkull * 0.04 * kScale, L.rSkull * 0.72 * kScale);
      sock.scale.set(kScale * 1.05, kScale * 1.12, kScale * 0.56);
      g.add(sock);

      if (hasGlowEyes) {
        const orb = makeMesh(`skull_${idx}_soul_${tag}`, pupilGlowGeo, matGlow, false);
        orb.position.set(sx * L.rSkull * 0.38 * kScale, L.rSkull * 0.04 * kScale, L.rSkull * 0.82 * kScale);
        orb.scale.setScalar(kScale);
        g.add(orb);
      }
    }

    const nose = makeMesh(`skull_${idx}_nose`, noseGeo, matCavity, false);
    nose.position.set(0, -L.rSkull * 0.22 * kScale, L.rSkull * 0.84 * kScale);
    nose.scale.set(kScale, kScale, kScale * 0.55);
    g.add(nose);

    for (const [ti, tx] of [[-1, -0.26], [0, 0], [1, 0.26]]) {
      const tooth = makeMesh(`skull_${idx}_tooth_${ti + 2}`, toothGeo, matMain, false);
      tooth.position.set(tx * L.rSkull * kScale, -L.rSkull * 0.58 * kScale, L.rSkull * 0.75 * kScale);
      tooth.scale.setScalar(kScale);
      g.add(tooth);
    }

    skullsGroup.add(g);
    return g;
  };

  const baseRingR = L.rMound * 0.62;
  const baseY = L.plinthH + L.rSkull * 0.76;
  const baseSkulls = [
    { ang: 0.18, rMul: 1.02, yOff: 0.0, rot: [-0.14, 0.24, 0.08], sc: 1.04, aged: false },
    { ang: 1.38, rMul: 0.96, yOff: 0.01, rot: [-0.08, 1.52, -0.16], sc: 0.96, aged: true },
    { ang: 2.58, rMul: 1.00, yOff: -0.01, rot: [0.12, 2.74, 0.14], sc: 0.98, aged: false },
    { ang: 3.84, rMul: 0.98, yOff: 0.01, rot: [-0.10, 3.96, -0.12], sc: 0.95, aged: true },
    { ang: 5.08, rMul: 1.04, yOff: 0.0, rot: [-0.18, 5.18, 0.15], sc: 1.02, aged: false }
  ];

  let skullIdx = 1;
  for (const spec of baseSkulls) {
    const px = Math.sin(spec.ang) * baseRingR * spec.rMul;
    const pz = Math.cos(spec.ang) * baseRingR * spec.rMul;
    buildStylizedSkull(skullIdx++, [px, baseY + spec.yOff * S, pz], spec.rot, spec.sc, spec.aged, false);
  }

  let apexSkullPos = [0, L.plinthH + L.moundH * 0.78 + L.rSkull * 0.52, 0];
  let apexSkullScale = 1.12;

  if (L.pileTiers >= 2) {
    const midRingR = L.rMound * 0.34;
    const midY = L.plinthH + L.moundH * 0.54 + L.rSkull * 0.84;
    const midSkulls = [
      { ang: -0.52, rot: [-0.22, -0.45, 0.18], sc: 0.98, aged: true },
      { ang: 1.58, rot: [-0.16, 1.72, -0.20], sc: 0.94, aged: false },
      { ang: 3.65, rot: [-0.14, 3.55, 0.16], sc: 0.96, aged: true }
    ];
    for (const spec of midSkulls) {
      const px = Math.sin(spec.ang) * midRingR;
      const pz = Math.cos(spec.ang) * midRingR;
      buildStylizedSkull(skullIdx++, [px, midY, pz], spec.rot, spec.sc, spec.aged, false);
    }
    apexSkullPos = [0.01 * S, midY + L.rSkull * 1.18, 0.02 * S];
  }

  if (L.pileTiers >= 3) {
    const upperY = L.plinthH + L.moundH * 0.86 + L.rSkull * 0.96;
    buildStylizedSkull(skullIdx++, [-L.rSkull * 0.76, upperY, -L.rSkull * 0.28], [-0.18, -0.92, 0.22], 0.92, false, false);
    buildStylizedSkull(skullIdx++, [L.rSkull * 0.72, upperY, -L.rSkull * 0.34], [-0.15, 0.88, -0.18], 0.94, true, false);
    apexSkullPos = [0, upperY + L.rSkull * 1.14, L.rSkull * 0.08];
    apexSkullScale = 1.18;
  }

  const heroSkullGroup = markNamedPart(
    buildStylizedSkull(skullIdx++, apexSkullPos, [-0.12, 0.14, -0.06], apexSkullScale, false, true)
  );
  const heroCrownTopY = apexSkullPos[1] + L.rSkull * 1.18 * apexSkullScale;

  craniumGeo.dispose(); jawGeo.dispose(); cheekGeo.dispose();
  socketGeo.dispose(); pupilGlowGeo.dispose(); noseGeo.dispose(); toothGeo.dispose();

  const bonesGroup = makeGroup('femur_bones_group');
  animGroup.add(bonesGroup);

  const rBoneShaft = 0.022 * S;
  const femurGeo = makeTaperedTube(
    [[-0.17 * S, 0, 0], [-0.06 * S, 0.010 * S, 0], [0.06 * S, 0.010 * S, 0], [0.17 * S, 0, 0]],
    [rBoneShaft * 1.25, rBoneShaft * 0.85, rBoneShaft * 0.85, rBoneShaft * 1.25],
    10, 8, { capEnds: true }
  );
  const condyleGeo = makeSmoothBlob(rBoneShaft * 1.45, { wSeg: 8, hSeg: 6, amp: 0.04, freq: 2.0, scaleX: 1.0, scaleY: 0.9, scaleZ: 1.25, seed: 5 });

  const bonePlacements = [
    [-L.rPlinth * 0.48, L.plinthH + 0.036 * S, L.rPlinth * 0.42, [0.16, 0.62, 0.14]],
    [L.rPlinth * 0.52, L.plinthH + 0.042 * S, -L.rPlinth * 0.24, [-0.14, -0.84, -0.18]],
    [-L.rPlinth * 0.28, L.plinthH + 0.044 * S, -L.rPlinth * 0.56, [0.18, 2.25, 0.12]],
    [L.rPlinth * 0.22, L.plinthH + L.moundH * 0.62, L.rMound * 0.58, [0.34, 0.35, -0.42]]
  ];
  for (let bi = 0; bi < bonePlacements.length; bi++) {
    const [bx, by, bz, brot] = bonePlacements[bi];
    const bg = makeGroup(`femur_${bi + 1}`);
    bg.position.set(bx, by, bz);
    bg.rotation.set(brot[0], brot[1], brot[2]);
    const matB = bi % 2 === 0 ? matBoneAged : matBone;
    bg.add(makeMesh(`femur_shaft_${bi + 1}`, femurGeo, matB));
    for (const sx of [-1, 1]) {
      const knob = makeMesh(`femur_knob_${bi + 1}_${sx > 0 ? 'l' : 'r'}`, condyleGeo, matB, false);
      knob.position.set(sx * 0.165 * S, 0, 0);
      bg.add(knob);
    }
    bonesGroup.add(bg);
  }
  femurGeo.dispose(); condyleGeo.dispose();

  const shackleGroup = makeGroup('iron_shackle_group');
  const ringGeo = new THREE.TorusGeometry(0.056 * S, 0.013 * S, 8, 14);
  const shackleRing = markNamedPart(makeMesh('iron_shackle_ring', ringGeo, matIron));
  shackleRing.position.set(-L.rPlinth * 0.66, L.plinthH + 0.014 * S, L.rPlinth * 0.12);
  shackleRing.rotation.set(Math.PI * 0.44, 0.15, -0.22);
  shackleGroup.add(shackleRing);

  const linkGeo = new THREE.TorusGeometry(0.032 * S, 0.009 * S, 6, 12);
  const link1 = makeMesh('iron_chain_link_1', linkGeo, matIron);
  link1.position.set(-L.rPlinth * 0.56, L.plinthH + 0.028 * S, L.rPlinth * 0.18);
  link1.rotation.set(0.32, 0.85, 0.18);
  shackleGroup.add(link1);
  ringGeo.dispose(); linkGeo.dispose();
  animGroup.add(shackleGroup);

  if (colorway === 'mossy_catacomb') {
    const mossGeo = makeSmoothBlob(0.095 * S, { wSeg: 10, hSeg: 7, amp: 0.12, freq: 3.0, scaleX: 1.35, scaleY: 0.36, scaleZ: 1.1, seed: 31 });
    for (const [mi, mx, mz] of [[1, -L.rPlinth * 0.54, L.rPlinth * 0.32], [2, L.rPlinth * 0.46, -L.rPlinth * 0.38]]) {
      const m = makeMesh(`crypt_moss_patch_${mi}`, mossGeo, matMoss, false);
      m.position.set(mx, L.plinthH + 0.010 * S, mz);
      animGroup.add(m);
    }
    mossGeo.dispose();
  }

  let topSocketY = heroCrownTopY;

  if (topRelic === 'candles') {
    const candleSpecs = [
      { id: 'hero', pos: [apexSkullPos[0] - 0.015 * S, heroCrownTopY - 0.018 * S, apexSkullPos[2] - 0.01 * S], h: 0.145 * S, r: 0.032 * S },
      { id: 'front_l', pos: [-L.rPlinth * 0.42, L.plinthH - 0.008 * S, L.rPlinth * 0.56], h: 0.115 * S, r: 0.028 * S },
      { id: 'rear_r', pos: [L.rPlinth * 0.44, L.plinthH - 0.008 * S, -L.rPlinth * 0.46], h: 0.130 * S, r: 0.030 * S }
    ];
    const flameGeo = makeLatheProfile([
      [0, 0], [0.015 * S, 0.016 * S], [0.018 * S, 0.034 * S], [0.009 * S, 0.056 * S], [0, 0.072 * S]
    ], 10);
    const wickGeo = new THREE.CylinderGeometry(0.0035 * S, 0.0035 * S, 0.016 * S, 6);

    for (const cs of candleSpecs) {
      const cGeo = makeLatheProfile([
        [0, 0], [cs.r * 1.38, 0], [cs.r * 1.24, 0.016 * S], [cs.r * 1.05, cs.h * 0.45],
        [cs.r * 0.96, cs.h * 0.92], [cs.r * 1.08, cs.h], [cs.r * 0.65, cs.h - 0.008 * S], [0, cs.h - 0.008 * S]
      ], 12);
      const candleMesh = markNamedPart(makeMesh(`ritual_candle_${cs.id}`, cGeo, matWax));
      candleMesh.position.set(cs.pos[0], cs.pos[1], cs.pos[2]);
      animGroup.add(candleMesh);
      cGeo.dispose();

      const wick = makeMesh(`candle_wick_${cs.id}`, wickGeo, matCavity, false);
      wick.position.set(cs.pos[0], cs.pos[1] + cs.h, cs.pos[2]);
      animGroup.add(wick);

      const flame = makeMesh(`candle_flame_${cs.id}`, flameGeo, matGlow, false);
      flame.position.set(cs.pos[0], cs.pos[1] + cs.h + 0.006 * S, cs.pos[2]);
      animGroup.add(flame);
    }
    flameGeo.dispose(); wickGeo.dispose();
    topSocketY = heroCrownTopY + 0.18 * S;
  } else if (topRelic === 'rusted_crown') {
    const crownGroup = makeGroup('rusted_crown_group');
    const rCrown = L.rSkull * 0.86 * apexSkullScale;
    const crownBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [rCrown * 0.88, 0], [rCrown, 0], [rCrown * 1.06, 0.052 * S],
      [rCrown * 0.92, 0.052 * S], [rCrown * 0.88, 0]
    ], 16));
    const crownBand = markNamedPart(makeMesh('monarch_crown_band', crownBandGeo, matGold));
    crownGroup.add(crownBand);
    crownBandGeo.dispose();

    const prongGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(0.022 * S, 0.068 * S, 4)));
    for (let pi = 0; pi < 6; pi++) {
      const pang = (pi / 6) * Math.PI * 2;
      const prong = makeMesh(`crown_prong_${pi + 1}`, prongGeo, matGold);
      prong.position.set(Math.sin(pang) * rCrown * 0.96, 0.072 * S, Math.cos(pang) * rCrown * 0.96);
      crownGroup.add(prong);
    }
    prongGeo.dispose();

    const crownGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));
    const crownGem = makeMesh('crown_front_gem', crownGemGeo, matGlow, false);
    crownGem.position.set(0, 0.032 * S, rCrown * 1.05);
    crownGroup.add(crownGem);
    crownGemGeo.dispose();

    crownGroup.position.set(apexSkullPos[0], heroCrownTopY - 0.032 * S, apexSkullPos[2] - 0.008 * S);
    crownGroup.rotation.set(-0.16, 0.18, 0.22);
    animGroup.add(crownGroup);
    topSocketY = heroCrownTopY + 0.085 * S;
  } else if (topRelic === 'broken_sword') {
    const swordGroup = makeGroup('broken_sword_group');
    const bladeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(0.34 * S, 0.058 * S, 0.048 * S, 0.016 * S, 0.82));
    const blade = markNamedPart(makeMesh('relic_sword_blade', bladeGeo, matIron));
    blade.rotation.z = Math.PI;
    blade.position.set(0, 0.14 * S, 0);
    swordGroup.add(blade);
    bladeGeo.dispose();

    const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.032 * S, 0.044 * S, 0.008 * S, 1, 2.8));
    const guard = makeMesh('relic_sword_guard', guardGeo, matGold);
    guard.position.set(0, 0.15 * S, 0);
    swordGroup.add(guard);
    guardGeo.dispose();

    const gripGeo = makeLatheProfile([
      [0, 0], [0.022 * S, 0], [0.018 * S, 0.075 * S], [0.022 * S, 0.145 * S], [0, 0.145 * S]
    ], 10);
    const grip = makeMesh('relic_sword_grip', gripGeo, matCavity);
    grip.position.set(0, 0.16 * S, 0);
    swordGroup.add(grip);
    gripGeo.dispose();

    const pommelGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0)));
    const pommel = makeMesh('relic_sword_pommel', pommelGeo, matGold);
    pommel.position.set(0, 0.32 * S, 0);
    swordGroup.add(pommel);
    pommelGeo.dispose();

    const hiltGem = makeMesh('relic_sword_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0))), matGlow, false);
    hiltGem.position.set(0, 0.15 * S, 0.025 * S);
    swordGroup.add(hiltGem);

    swordGroup.position.set(apexSkullPos[0] + 0.095 * S, heroCrownTopY - 0.12 * S, apexSkullPos[2] - 0.04 * S);
    swordGroup.rotation.set(0.14, 0.32, -0.24);
    animGroup.add(swordGroup);
    topSocketY = heroCrownTopY + 0.22 * S;
  }

  addSocket('top_stack', animGroup, [apexSkullPos[0], topSocketY, apexSkullPos[2]], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.84], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.rPlinth * 0.56, L.plinthH, L.rPlinth * 0.50], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(plinthGroup, {
    name: 'col_skull_pile_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(skullsGroup, {
    name: 'col_skull_pile_mound',
    type: 'sphere',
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