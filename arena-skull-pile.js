// Asset: arena_skull_pile | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Sculpted octagonal arena plinth + ash mound + tiered stylized skulls + bones + optional impaled gladiator sword
// Static diorama with localized night embers, arena crest decal, and 3 gameplay sockets

export const meta = {
  id: 'arena_skull_pile',
  name: 'Arena Skull Pile',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'environmental_prop', 'vfx_anchor', 'customizable_colorway'],
  sceneTags: ['dungeon', 'arena', 'skull', 'pile', 'bones', 'gladiator', 'dark_fantasy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Crown apex above the boss skull for floating runes, flames, or trophy pickups',
    vfx_emitter: 'Apex skull eye-line anchor for cursed mist or ember particle effects',
    slot_1: 'Front-right stone plinth ledge for a lantern, weapon drop, or coin pouch'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'bleached_arena',
      options: ['bleached_arena', 'charred_obsidian', 'gilded_catacomb']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pileRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.62,
      max: 0.98,
      step: 0.04
    },
    skullCount: {
      type: 'number',
      group: 'structure',
      default: 8,
      min: 5,
      max: 11,
      step: 1
    },
    hasImpaledSword: {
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
      label: 'Bleached Arena Trophy',
      values: { colorway: 'bleached_arena', accentColor: '', pileRadius: 0.78, skullCount: 8, hasImpaledSword: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Crypt Cairn',
      values: { colorway: 'bleached_arena', accentColor: '', pileRadius: 0.62, skullCount: 5, hasImpaledSword: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Champion Mound',
      values: { colorway: 'gilded_catacomb', accentColor: '', pileRadius: 0.98, skullCount: 11, hasImpaledSword: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Cursed Obsidian Pile',
      values: { colorway: 'charred_obsidian', accentColor: '#00E5FF', pileRadius: 0.82, skullCount: 9, hasImpaledSword: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Gilded Reliquary Mound',
      values: { colorway: 'gilded_catacomb', accentColor: '#FF9E2C', pileRadius: 0.90, skullCount: 10, hasImpaledSword: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'arena_iron_brazier',
    'gladiator_weapon_rack',
    'cracked_arena_pillar',
    'dungeon_chain_shackles'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeSmoothBlob, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    buildSculptedWeaponGrip, buildHeroBlade,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['bleached_arena', 'charred_obsidian', 'gilded_catacomb'], 'bleached_arena');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pileRadius = clamp(options.pileRadius, 0.62, 0.98, 0.78);
  const skullCount = clampInt(options.skullCount, 5, 11, 8);
  const hasImpaledSword = options.hasImpaledSword !== undefined ? Boolean(options.hasImpaledSword) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, pileRadius, skullCount, hasImpaledSword, nightMode, scale: scaleVal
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
    bleached_arena: {
      bone: '#E6DAC3', agedBone: '#C8B696', stone: '#767E8A', ash: '#5A4E43',
      iron: '#424A56', brass: '#D4A24C', leather: '#6B342E', ember: '#FF6B2B'
    },
    charred_obsidian: {
      bone: '#C7BDB2', agedBone: '#968B82', stone: '#464B56', ash: '#2F2E36',
      iron: '#303642', brass: '#8E99A8', leather: '#47314A', ember: '#00E5FF'
    },
    gilded_catacomb: {
      bone: '#EFE2C6', agedBone: '#D4BC8E', stone: '#867B6A', ash: '#685947',
      iron: '#524438', brass: '#E6B84C', leather: '#8A2E39', ember: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.bleached_arena;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const rPlinth = pileRadius * S;
  const plinthH = 0.11 * S;
  const rMound = rPlinth * 0.78;
  const moundPeakY = plinthH + rMound * 0.44 + 0.03 * S;
  const rSkullBase = 0.115 * S;
  const rRing1 = rPlinth * 0.46;
  const rRing2 = rPlinth * 0.24;
  const apexY = moundPeakY + 0.06 * S;
  const swordGuardY = apexY + 0.19 * S;

  const L = strictLayout({
    S, rPlinth, plinthH, rMound, moundPeakY, rSkullBase, rRing1, rRing2,
    apexY, swordGuardY, skullCount, hasImpaledSword
  });

  const matBone = makeMat('mat_skull_bone', 'organic_skin', {
    color: pal.bone, roughness: 0.54, metalness: 0.02, microTexture: true, microKind: 'horn_bone'
  });
  const matAgedBone = makeMat('mat_skull_aged', 'organic_skin', {
    color: pal.agedBone, roughness: 0.66, metalness: 0.02, microTexture: true, microKind: 'horn_bone'
  });
  const matSocket = makeMat('mat_socket_dark', 'secondary_trim', {
    color: '#221E24', roughness: 0.92, metalness: 0.0
  });
  const matStone = makeMat('mat_arena_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matAsh = makeMat('mat_ash_mound', 'stone_mineral', {
    color: pal.ash, roughness: 0.92, metalness: 0.0
  });
  const matIron = makeMat('mat_iron_gear', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLeather = makeMat('mat_leather_wrap', 'cloth_accent', {
    color: pal.leather, roughness: 0.74, metalness: 0.02, microTexture: true, microKind: 'leather'
  });
  const matEmber = makeMat('mat_cursed_ember', 'emissive_core', {
    color: emberHex, roughness: 0.14, metalness: 0.12,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.16,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matCrestDecal = makeCanvasDecal('mat_arena_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B262C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.28, h * 0.25);
    ctx2d.lineTo(w * 0.72, h * 0.75);
    ctx2d.moveTo(w * 0.72, h * 0.25);
    ctx2d.lineTo(w * 0.28, h * 0.75);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFE2B0';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('XIII', w * 0.5, h * 0.52, w * 0.62);
  }, {
    width: 256, height: 128, roughness: 0.42, metalness: 0.18,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.06,
    nightEmissive: emberHex, nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.bleached_arena;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_skull_bone) matByName.mat_skull_bone.color.set(p.bone);
    if (matByName.mat_skull_aged) matByName.mat_skull_aged.color.set(p.agedBone);
    if (matByName.mat_arena_stone) matByName.mat_arena_stone.color.set(p.stone);
    if (matByName.mat_ash_mound) matByName.mat_ash_mound.color.set(p.ash);
    if (matByName.mat_iron_gear) matByName.mat_iron_gear.color.set(p.iron);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
    if (matByName.mat_leather_wrap) matByName.mat_leather_wrap.color.set(p.leather);
    if (matByName.mat_cursed_ember) {
      matByName.mat_cursed_ember.color.set(eHex);
      setDayEmissive(matByName.mat_cursed_ember, eHex, 0.16);
      setNightEmissive(matByName.mat_cursed_ember, eHex, 1.45);
    }
    if (matByName.mat_arena_crest_decal) {
      setDayEmissive(matByName.mat_arena_crest_decal, eHex, 0.06);
      setNightEmissive(matByName.mat_arena_crest_decal, eHex, 0.85);
    }
  });

  // 1. Primary Base: Octagonal Arena Flagstone Plinth + Stepped Trim Ring + Ash Mound
  const octPts = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    octPts.push([Math.cos(a) * L.rPlinth, Math.sin(a) * L.rPlinth]);
  }
  const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.plinthH, 0.016 * S, {
    axis: 'y', cornerRadius: 0.028 * S, bevelSegments: 2
  }));
  const plinthMesh = markNamedPart(makeMesh('arena_stone_plinth', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plaqueW = L.rPlinth * 0.42;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, L.plinthH * 0.72, 0.026 * S, 0.008 * S, 1, 2.8));
  const plaqueMesh = markNamedPart(makeMesh('arena_front_plaque', plaqueGeo, matIron));
  plaqueMesh.position.set(0, L.plinthH * 0.5, L.rPlinth * Math.cos(Math.PI / 8) + 0.006 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  mountSurfaceDecal('arena_crest_decal', plaqueMesh, matCrestDecal, [plaqueW * 0.84, L.plinthH * 0.58], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const moundGeo = makeSmoothBlob(L.rMound, {
    wSeg: 14, hSeg: 9, amp: 0.075, freq: 2.8, scaleX: 1.0, scaleY: 0.44, scaleZ: 0.96, seed: 11
  });
  const moundMesh = markNamedPart(makeMesh('arena_ash_mound', moundGeo, matAsh));
  moundMesh.position.set(0, L.plinthH + 0.03 * S, 0);
  animGroup.add(moundMesh);
  moundGeo.dispose();

  // Corner iron shackle rings & anchor bolts on plinth for 360-degree silhouette detail
  const boltGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.034 * S, 0.048 * S, 0.008 * S, 1, 3.0));
  const ringGeo = new THREE.TorusGeometry(0.052 * S, 0.012 * S, 8, 14);
  for (const [si, angDeg] of [[1, 135], [2, -45], [3, -135]]) {
    const a = (angDeg * Math.PI) / 180;
    const rEdge = L.rPlinth * 0.84;
    const bx = Math.sin(a) * rEdge;
    const bz = Math.cos(a) * rEdge;
    const bolt = makeMesh(`plinth_anchor_bolt_${si}`, boltGeo, matIron);
    bolt.position.set(bx, L.plinthH + 0.012 * S, bz);
    bolt.rotation.y = a;
    animGroup.add(bolt);

    const ring = makeMesh(`plinth_shackle_ring_${si}`, ringGeo, matBrass);
    ring.position.set(Math.sin(a) * (rEdge + 0.036 * S), L.plinthH + 0.022 * S, Math.cos(a) * (rEdge + 0.036 * S));
    ring.rotation.set(Math.PI * 0.42, a, 0);
    animGroup.add(ring);
  }
  boltGeo.dispose();
  ringGeo.dispose();

  // Reusable stylized skull builder (scoped strictly inside buildAsset)
  const sharedCraniumGeo = makeSmoothBlob(L.rSkullBase, {
    wSeg: 10, hSeg: 7, amp: 0.045, freq: 2.2, scaleX: 0.94, scaleY: 1.04, scaleZ: 1.06, seed: 3
  });
  const sharedJawGeo = makeRoundedBox(
    L.rSkullBase * 1.12, L.rSkullBase * 0.72, L.rSkullBase * 0.86, 0.024 * S, 1, 2.4, 0.88
  );
  const sharedTeethGeo = makeRoundedBox(
    L.rSkullBase * 0.76, L.rSkullBase * 0.24, L.rSkullBase * 0.22, 0.008 * S, 1, 2.6
  );
  const sharedEyeGeo = new THREE.SphereGeometry(L.rSkullBase * 0.28, 8, 6);
  const sharedEmberGeo = new THREE.SphereGeometry(L.rSkullBase * 0.14, 8, 6);
  const sharedNoseGeo = makeFaceted(new THREE.OctahedronGeometry(L.rSkullBase * 0.16, 0));

  function addStylizedSkull(name, pos, rot, kScale, useAgedMat, opts = {}) {
    const grp = makeGroup(name);
    grp.position.set(pos[0], pos[1], pos[2]);
    grp.rotation.set(rot[0], rot[1], rot[2]);
    grp.scale.set(kScale, kScale, kScale);

    const bMat = useAgedMat ? matAgedBone : matBone;
    const cranium = makeMesh(`${name}_cranium`, sharedCraniumGeo, bMat);
    cranium.position.set(0, L.rSkullBase * 0.28, -L.rSkullBase * 0.06);
    grp.add(cranium);

    const jaw = makeMesh(`${name}_maxilla`, sharedJawGeo, bMat);
    jaw.position.set(0, -L.rSkullBase * 0.34, L.rSkullBase * 0.28);
    grp.add(jaw);

    const teeth = makeMesh(`${name}_teeth`, sharedTeethGeo, matBone);
    teeth.position.set(0, -L.rSkullBase * 0.60, L.rSkullBase * 0.66);
    grp.add(teeth);

    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const eyeSock = makeMesh(`${name}_eye_${sideTag}`, sharedEyeGeo, matSocket, false);
      eyeSock.scale.set(1.0, 0.92, 0.62);
      eyeSock.position.set(sx * L.rSkullBase * 0.36, L.rSkullBase * 0.06, L.rSkullBase * 0.82);
      grp.add(eyeSock);

      if (opts.hasEmberEyes) {
        const orb = makeMesh(`${name}_ember_${sideTag}`, sharedEmberGeo, matEmber, false);
        orb.position.set(sx * L.rSkullBase * 0.36, L.rSkullBase * 0.06, L.rSkullBase * 0.94);
        grp.add(orb);
      }
    }

    const nose = makeMesh(`${name}_nose`, sharedNoseGeo, matSocket, false);
    nose.scale.set(0.8, 1.15, 0.55);
    nose.position.set(0, -L.rSkullBase * 0.20, L.rSkullBase * 0.88);
    grp.add(nose);

    if (opts.hasHorns) {
      for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
        const hornPts = [
          [sx * L.rSkullBase * 0.68, L.rSkullBase * 0.42, -L.rSkullBase * 0.04],
          [sx * L.rSkullBase * 1.28, L.rSkullBase * 0.62, L.rSkullBase * 0.08],
          [sx * L.rSkullBase * 1.56, L.rSkullBase * 1.10, L.rSkullBase * 0.46],
          [sx * L.rSkullBase * 1.32, L.rSkullBase * 1.52, L.rSkullBase * 0.82]
        ];
        const hornGeo = makeTaperedTube(hornPts, [0.038 * S, 0.030 * S, 0.018 * S, 0.006 * S], 10, 7);
        const horn = makeMesh(`${name}_horn_${sideTag}`, hornGeo, matAgedBone);
        grp.add(horn);
        hornGeo.dispose();

        const hornBandGeo = new THREE.TorusGeometry(0.034 * S, 0.008 * S, 6, 10);
        const hornBand = makeMesh(`${name}_horn_band_${sideTag}`, hornBandGeo, matBrass);
        hornBand.position.set(sx * L.rSkullBase * 1.06, L.rSkullBase * 0.54, L.rSkullBase * 0.04);
        hornBand.rotation.set(0.2, sx * 0.6, sx * 1.1);
        grp.add(hornBand);
        hornBandGeo.dispose();
      }
    }

    animGroup.add(grp);
    return grp;
  }

  // 2. Tiered Skull Pyramid (Base Ring -> Mid Ring -> Hero Horned Boss Skull)
  const baseRingCount = Math.min(6, Math.max(4, L.skullCount - 1));
  const midRingCount = Math.max(0, L.skullCount - 1 - baseRingCount);

  for (let i = 0; i < baseRingCount; i++) {
    const a = (i / baseRingCount) * Math.PI * 2 + 0.24 + (rand() - 0.5) * 0.16;
    const rad = L.rRing1 * (0.94 + rand() * 0.12);
    const sx = Math.sin(a) * rad;
    const sz = Math.cos(a) * rad;
    const sy = L.plinthH + 0.115 * S + (rand() - 0.5) * 0.02 * S;
    const yaw = a + (rand() - 0.5) * 0.48;
    const pitch = -0.18 + rand() * 0.36;
    const roll = (rand() - 0.5) * 0.38;
    const kScale = 0.88 + rand() * 0.18;
    addStylizedSkull(`skull_base_${i + 1}`, [sx, sy, sz], [pitch, yaw, roll], kScale, i % 2 === 1);
  }

  for (let j = 0; j < midRingCount; j++) {
    const a = (j / Math.max(1, midRingCount)) * Math.PI * 2 + 0.68 + (rand() - 0.5) * 0.18;
    const rad = L.rRing2 * (0.92 + rand() * 0.14);
    const sx = Math.sin(a) * rad;
    const sz = Math.cos(a) * rad;
    const sy = L.plinthH + 0.245 * S + (rand() - 0.5) * 0.02 * S;
    const yaw = a + (rand() - 0.5) * 0.42;
    const pitch = -0.22 + rand() * 0.28;
    const roll = (rand() - 0.5) * 0.32;
    const kScale = 0.90 + rand() * 0.14;
    addStylizedSkull(`skull_mid_${j + 1}`, [sx, sy, sz], [pitch, yaw, roll], kScale, j % 2 === 0);
  }

  const apexSkull = markNamedPart(addStylizedSkull(
    'skull_apex_champion',
    [0.03 * S, L.apexY, 0.04 * S],
    [-0.14, 0.14, -0.06],
    1.22,
    false,
    { hasHorns: true, hasEmberEyes: true }
  ));

  sharedCraniumGeo.dispose();
  sharedJawGeo.dispose();
  sharedTeethGeo.dispose();
  sharedEyeGeo.dispose();
  sharedEmberGeo.dispose();
  sharedNoseGeo.dispose();

  // 3. Scattered Stylized Femur Bones Embedded Along the Mound Slopes
  const boneShaftGeo = makeTaperedTube(
    [[-0.15 * S, 0, 0], [-0.06 * S, 0.008 * S, 0], [0.06 * S, 0.008 * S, 0], [0.15 * S, 0, 0]],
    [0.024 * S, 0.017 * S, 0.017 * S, 0.024 * S],
    8, 7
  );
  const boneKnobGeo = new THREE.SphereGeometry(0.025 * S, 7, 6);
  const bonePlacements = [
    [0.34, 0.12, 0.36, 0.25, 0.65, -0.32],
    [-0.38, 0.13, 0.28, -0.20, -0.85, 0.34],
    [0.36, 0.14, -0.32, -0.28, 2.35, -0.26],
    [-0.32, 0.14, -0.36, 0.22, -2.15, 0.28],
    [0.02, 0.13, -0.44, 0.34, 0.12, 0.06],
    [-0.18, 0.23, 0.24, 0.42, 0.45, -0.38]
  ];
  for (const [bi, [bx, by, bz, rx, ry, rz]] of bonePlacements.entries()) {
    const bGrp = makeGroup(`arena_bone_${bi + 1}`);
    const bMat = bi % 2 === 0 ? matBone : matAgedBone;
    bGrp.position.set(bx * L.rPlinth / 0.78, L.plinthH + by * S, bz * L.rPlinth / 0.78);
    bGrp.rotation.set(rx, ry, rz);
    bGrp.add(makeMesh(`arena_bone_shaft_${bi + 1}`, boneShaftGeo, bMat));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const knob = makeMesh(`arena_bone_knob_${bi + 1}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boneKnobGeo, bMat);
        knob.position.set(sx * 0.152 * S, 0, sz * 0.014 * S);
        bGrp.add(knob);
      }
    }
    animGroup.add(bGrp);
  }
  boneShaftGeo.dispose();
  boneKnobGeo.dispose();

  // 4. Optional Hero Structure: Impaled Gladiator Greatsword Driven into the Mound
  let swordGroup = null;
  if (L.hasImpaledSword) {
    swordGroup = markNamedPart(makeGroup('arena_impaled_sword'));
    swordGroup.position.set(-0.07 * S, L.swordGuardY, -0.05 * S);
    swordGroup.rotation.set(0.11, 0.32, -0.14);

    const bladeRes = buildHeroBlade(
      { blade: matIron, core: matEmber, frame: matBrass, emissive: matEmber },
      { scale: S, length: 0.48 * S, widthBase: 0.072 * S, widthShoulder: 0.088 * S, thickX: 0.022 * S, hasFuller: true, hasRunes: true, name: 'gladiator_blade' }
    );
    bladeRes.group.rotation.z = Math.PI;
    bladeRes.group.position.set(0, -0.01 * S, 0);
    swordGroup.add(bladeRes.group);

    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.145 * S, 0.026 * S], [0.145 * S, 0.026 * S], [0.125 * S, -0.022 * S], [0, -0.036 * S], [-0.125 * S, -0.022 * S]],
      0.044 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
    ));
    const guardMesh = makeMesh('gladiator_crossguard', guardGeo, matBrass);
    guardMesh.position.set(0, 0, 0);
    swordGroup.add(guardMesh);
    guardGeo.dispose();

    const gripRes = buildSculptedWeaponGrip(
      { grip: matLeather, leather: matLeather, metal: matBrass, hardware: matIron, gem: matEmber },
      { scale: S, length: 0.19 * S, radius: 0.022 * S, wrapStyle: 'leather_spiral', name: 'gladiator_grip' }
    );
    gripRes.group.position.set(0, 0.11 * S, 0);
    swordGroup.add(gripRes.group);

    // Tattered arena cloth strip tied below crossguard
    const ribbonPts = [
      [0.05 * S, -0.01 * S, 0.02 * S],
      [0.12 * S, -0.08 * S, 0.05 * S],
      [0.16 * S, -0.18 * S, 0.02 * S],
      [0.13 * S, -0.27 * S, -0.03 * S]
    ];
    const ribbonGeo = makeTaperedTube(ribbonPts, [0.022 * S, 0.028 * S, 0.024 * S, 0.010 * S], 10, 6, {
      profile: 'ribbon', aspect: 0.28, normalHint: [0, 0, 1]
    });
    const ribbonMesh = makeMesh('gladiator_sword_ribbon', ribbonGeo, matLeather);
    swordGroup.add(ribbonMesh);
    ribbonGeo.dispose();

    animGroup.add(swordGroup);
  }

  // Iron chain strut linking front-left plinth anchor into the mound for grounded storytelling
  makeStrutBetween(
    'arena_chain_link_bar',
    [-L.rPlinth * 0.62, L.plinthH + 0.025 * S, L.rPlinth * 0.56],
    [-L.rPlinth * 0.34, L.plinthH + 0.16 * S, L.rPlinth * 0.24],
    0.014 * S, matIron, { embed: 0.02 * S, radialSeg: 7, parent: animGroup }
  );

  // 5. Sockets & Analytical Colliders
  const topSocketY = L.hasImpaledSword ? L.swordGuardY + 0.26 * S : L.apexY + 0.19 * S;
  addSocket('top_stack', animGroup, [0, topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('vfx_emitter', animGroup, [0.03 * S, L.apexY + 0.02 * S, 0.16 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });
  addSocket('slot_1', animGroup, [L.rPlinth * 0.56, L.plinthH, L.rPlinth * 0.44], [0, -0.45, 0], {
    accepts: ['pickup', 'prop_small', 'weapon_melee']
  });

  addAutoCollider(animGroup, {
    name: 'col_arena_skull_pile',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (swordGroup) {
    addAutoCollider(swordGroup, {
      name: 'col_impaled_sword',
      type: 'capsule',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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