// Asset: dungeon_cranium_pile | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Stylized dungeon cranium pile diorama with tiered sculpted skulls, long bones, forged iron accents, and ritual candles.

export const meta = {
  id: 'dungeon_cranium_pile',
  name: 'Dungeon Cranium Pile',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'dungeon_scatter', 'ritual_beacon', 'customizable_colorway'],
  sceneTags: ['dungeon', 'cranium', 'skull', 'bones', 'pile', 'catacomb', 'prop', 'fantasy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Apex crest of the cranium pile for placing candles, relics, or ritual effects',
    slot_1: 'Front-left stone ledge alcove for small pickups, keys, or potions',
    slot_2: 'Front-right stone ledge alcove for scrolls, coins, or dungeon relics'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'aged_ivory',
      options: ['aged_ivory', 'ashen_crypt', 'gilded_ossuary']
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
      min: 0.42,
      max: 0.74,
      step: 0.04
    },
    skullTierCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasRitualCandles: {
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
      label: 'Aged Ivory Ossuary',
      values: { colorway: 'aged_ivory', accentColor: '', pileRadius: 0.56, skullTierCount: 2, hasRitualCandles: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Low Crypt Scatter',
      values: { colorway: 'ashen_crypt', accentColor: '', pileRadius: 0.42, skullTierCount: 1, hasRitualCandles: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Gilded Cairn',
      values: { colorway: 'gilded_ossuary', accentColor: '', pileRadius: 0.74, skullTierCount: 3, hasRitualCandles: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Cursed Soul Beacon',
      values: { colorway: 'ashen_crypt', accentColor: '#00E5FF', pileRadius: 0.58, skullTierCount: 2, hasRitualCandles: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Unlit Ossuary Spire',
      values: { colorway: 'gilded_ossuary', accentColor: '#FF3B6B', pileRadius: 0.66, skullTierCount: 3, hasRitualCandles: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'dungeon_iron_candelabra',
    'catacomb_bone_altar',
    'dungeon_stone_brazier',
    'crypt_stone_sarcophagus'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeSmoothBlob,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['aged_ivory', 'ashen_crypt', 'gilded_ossuary'], 'aged_ivory');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pileRadius = clamp(options.pileRadius, 0.42, 0.74, 0.56);
  const skullTierCount = clampInt(options.skullTierCount, 1, 3, 2);
  const hasRitualCandles = options.hasRitualCandles !== undefined ? Boolean(options.hasRitualCandles) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, pileRadius, skullTierCount, hasRitualCandles, nightMode, scale: scaleVal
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
      bone: '#E6DBC5',
      boneAlt: '#D5C6A8',
      stone: '#6B727E',
      ash: '#464952',
      iron: '#3A414A',
      brass: '#C99642',
      wax: '#F2E4C6',
      socket: '#232026',
      glow: '#FF9E2C'
    },
    ashen_crypt: {
      bone: '#C8CDD4',
      boneAlt: '#A8B0BA',
      stone: '#525964',
      ash: '#343942',
      iron: '#2D333C',
      brass: '#8E9AA8',
      wax: '#D6DBE0',
      socket: '#181B22',
      glow: '#00E5FF'
    },
    gilded_ossuary: {
      bone: '#EFE2C6',
      boneAlt: '#DEC9A0',
      stone: '#736B63',
      ash: '#4B433C',
      iron: '#3D3532',
      brass: '#E2B149',
      wax: '#FFF0D0',
      socket: '#261D1C',
      glow: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.aged_ivory;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rPile = pileRadius * S;
  const plinthH = 0.068 * S;
  const rPlinth = rPile * 1.12;
  const moundH = (0.14 + skullTierCount * 0.095) * S;
  const rSkullBase = 0.112 * S;
  const tierStepY = 0.145 * S;
  const apexY = plinthH + 0.08 * S + skullTierCount * tierStepY;
  const apexTopY = apexY + rSkullBase * 1.38;

  const L = strictLayout({
    S, rPile, plinthH, rPlinth, moundH, rSkullBase, tierStepY, apexY, apexTopY,
    skullTierCount, hasRitualCandles: hasRitualCandles ? 1 : 0
  });

  const matStone = makeMat('mat_pile_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: roleProfile.weatheringPreset
  });
  const matAsh = makeMat('mat_pile_ash', 'stone_mineral', {
    color: pal.ash,
    roughness: 0.92,
    metalness: 0.0,
    microTexture: true,
    microKind: 'stone'
  });
  const matBone = makeMat('mat_cranium_bone', 'organic_skin', {
    color: pal.bone,
    roughness: 0.72,
    metalness: 0.02,
    aoMode: 'warm',
    microTexture: true,
    microKind: 'horn_bone',
    weathering: 'subtle'
  });
  const matBoneAlt = makeMat('mat_cranium_bone_alt', 'organic_skin', {
    color: pal.boneAlt,
    roughness: 0.76,
    metalness: 0.02,
    aoMode: 'warm',
    microTexture: true,
    microKind: 'horn_bone'
  });
  const matSocket = makeMat('mat_cranium_socket', 'secondary_trim', {
    color: pal.socket,
    roughness: 0.90,
    metalness: 0.02
  });
  const matIron = makeMat('mat_pile_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.32,
    metalness: 0.54,
    hdrMetalness: 0.86,
    microTexture: true,
    microKind: 'metal'
  });
  const matBrass = makeMat('mat_pile_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matWax = makeMat('mat_candle_wax', 'cloth_accent', {
    color: pal.wax,
    roughness: 0.46,
    metalness: 0.02,
    aoMode: 'warm'
  });
  const matGlow = makeMat('mat_ritual_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.55 : 0.32,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matRuneDecal = makeCanvasDecal('mat_rune_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2F37';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9BA4B2';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.22, h * 0.50);
    ctx2d.lineTo(w * 0.50, h * 0.20);
    ctx2d.lineTo(w * 0.78, h * 0.50);
    ctx2d.lineTo(w * 0.50, h * 0.80);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.beginPath();
    ctx2d.arc(w * 0.50, h * 0.50, h * 0.14, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('IX', w * 0.14, h * 0.50, w * 0.14);
    ctx2d.fillText('IX', w * 0.86, h * 0.50, w * 0.14);
  }, {
    width: 256,
    height: 128,
    roughness: 0.55,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 0.85 : 0.12,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.12,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.aged_ivory;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pile_stone) matByName.mat_pile_stone.color.set(p.stone);
    if (matByName.mat_pile_ash) matByName.mat_pile_ash.color.set(p.ash);
    if (matByName.mat_cranium_bone) matByName.mat_cranium_bone.color.set(p.bone);
    if (matByName.mat_cranium_bone_alt) matByName.mat_cranium_bone_alt.color.set(p.boneAlt);
    if (matByName.mat_cranium_socket) matByName.mat_cranium_socket.color.set(p.socket);
    if (matByName.mat_pile_iron) matByName.mat_pile_iron.color.set(p.iron);
    if (matByName.mat_pile_brass) matByName.mat_pile_brass.color.set(p.brass);
    if (matByName.mat_candle_wax) matByName.mat_candle_wax.color.set(p.wax);
    if (matByName.mat_ritual_glow) {
      matByName.mat_ritual_glow.color.set(gHex);
      setDayEmissive(matByName.mat_ritual_glow, gHex, 0.32);
      setNightEmissive(matByName.mat_ritual_glow, gHex, 1.55);
    }
    if (matByName.mat_rune_plaque_decal) {
      setDayEmissive(matByName.mat_rune_plaque_decal, gHex, 0.12);
      setNightEmissive(matByName.mat_rune_plaque_decal, gHex, 0.85);
    }
  });

  const plinthGroup = markNamedPart(makeGroup('stone_plinth_group'));
  animGroup.add(plinthGroup);

  const octPts = [];
  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const jitter = 0.94 + (i % 2 === 0 ? 0.08 : -0.02);
    octPts.push([Math.cos(ang) * L.rPlinth * jitter, Math.sin(ang) * L.rPlinth * jitter]);
  }
  const plinthGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.plinthH, 0.014 * S, {
    axis: 'y',
    cornerRadius: 0.032 * S,
    bevelSegments: 2
  }));
  const plinthMesh = markNamedPart(makeMesh('crypt_flagstone_base', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  plinthGroup.add(plinthMesh);
  plinthGeo.dispose();

  const innerRingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPile * 1.16, 0.024 * S, L.rPile * 1.16, 0.010 * S, 1, 2.6, 0.92));
  const innerRingMesh = makeMesh('crypt_plinth_step', innerRingGeo, matStone);
  innerRingMesh.position.set(0, L.plinthH + 0.008 * S, 0);
  innerRingMesh.rotation.y = Math.PI / 4;
  plinthGroup.add(innerRingMesh);
  innerRingGeo.dispose();

  const plaqueW = 0.24 * S;
  const plaqueH = 0.095 * S;
  const plaqueD = 0.038 * S;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, plaqueD, 0.008 * S, 1, 2.8, 0.94));
  const plaqueMesh = markNamedPart(makeMesh('front_rune_plaque', plaqueGeo, matStone));
  plaqueMesh.position.set(0, L.plinthH * 0.68, L.rPlinth * 0.94);
  plaqueMesh.rotation.x = -0.22;
  plinthGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  mountSurfaceDecal('front_rune_sigil', plaqueMesh, matRuneDecal, [plaqueW * 0.82, plaqueH * 0.72], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: plaqueMesh
  });

  const cobbleGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.085 * S, {
    wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.6, scaleX: 1.25, scaleY: 0.48, scaleZ: 0.95, seed: 11
  })));
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + 0.35;
    const dist = L.rPlinth * (0.94 + (i % 2) * 0.06);
    const cobble = makeMesh(`perimeter_cobble_${i + 1}`, cobbleGeo, matStone);
    cobble.position.set(Math.cos(ang) * dist, 0.028 * S, Math.sin(ang) * dist);
    cobble.rotation.set(0, ang + rand() * 0.5, 0);
    const cs = 0.82 + (i % 3) * 0.16;
    cobble.scale.set(cs, 0.85 + (i % 2) * 0.2, cs * 0.92);
    plinthGroup.add(cobble);
  }
  cobbleGeo.dispose();

  const moundGeo = makeSmoothBlob(L.rPile * 0.82, {
    wSeg: 14, hSeg: 10, amp: 0.07, freq: 2.8, scaleX: 1.04, scaleY: (L.moundH / (L.rPile * 0.82)), scaleZ: 0.98, seed: 23
  });
  const moundMesh = markNamedPart(makeMesh('ash_and_bone_mound', moundGeo, matAsh));
  moundMesh.position.set(0, L.plinthH + L.moundH * 0.36, 0);
  animGroup.add(moundMesh);
  moundGeo.dispose();

  const beaconCore = markNamedPart(makeGroup('beacon_core'));
  animGroup.add(beaconCore);

  const craniumVaultGeo = makeSmoothBlob(L.rSkullBase, {
    wSeg: 10, hSeg: 8, amp: 0.04, freq: 2.2, scaleX: 0.92, scaleY: 0.98, scaleZ: 1.06, seed: 31
  });
  const maxillaGeo = makeRoundedBox(L.rSkullBase * 1.18, L.rSkullBase * 0.72, L.rSkullBase * 0.78, L.rSkullBase * 0.18, 1, 2.4, 0.86);
  const teethBarGeo = makeRoundedBox(L.rSkullBase * 0.82, L.rSkullBase * 0.24, L.rSkullBase * 0.26, L.rSkullBase * 0.05, 1, 2.8);
  const orbitGeo = new THREE.SphereGeometry(L.rSkullBase * 0.26, 8, 6);
  const eyeWispGeo = new THREE.SphereGeometry(L.rSkullBase * 0.11, 8, 6);
  const nasalGeo = makeBeveledExtrude(
    [[0, L.rSkullBase * 0.18], [L.rSkullBase * 0.12, -L.rSkullBase * 0.12], [-L.rSkullBase * 0.12, -L.rSkullBase * 0.12]],
    L.rSkullBase * 0.10, L.rSkullBase * 0.02, { axis: 'z', cornerRadius: L.rSkullBase * 0.03, bevelSegments: 1 }
  );

  const pileGroup = markNamedPart(makeGroup('cranium_pile_stack'));
  animGroup.add(pileGroup);

  const buildCranium = (prefix, pos, rot, sc, opts = {}) => {
    const g = makeGroup(prefix);
    g.position.set(pos[0], pos[1], pos[2]);
    g.rotation.set(rot[0], rot[1], rot[2]);
    g.scale.set(sc, sc, sc);
    pileGroup.add(g);

    const bMat = opts.altBone ? matBoneAlt : matBone;
    const vault = makeMesh(`${prefix}_vault`, craniumVaultGeo, bMat);
    vault.position.set(0, L.rSkullBase * 0.22, -L.rSkullBase * 0.06);
    g.add(vault);

    const jaw = makeMesh(`${prefix}_maxilla`, maxillaGeo, bMat);
    jaw.position.set(0, -L.rSkullBase * 0.28, L.rSkullBase * 0.42);
    g.add(jaw);

    const teeth = makeMesh(`${prefix}_teeth`, teethBarGeo, matBone);
    teeth.position.set(0, -L.rSkullBase * 0.56, L.rSkullBase * 0.66);
    g.add(teeth);

    for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
      const orbit = makeMesh(`${prefix}_orbit_${sideTag}`, orbitGeo, matSocket, false);
      orbit.scale.set(1.02, 0.92, 0.55);
      orbit.position.set(sx * L.rSkullBase * 0.34, -L.rSkullBase * 0.02, L.rSkullBase * 0.78);
      g.add(orbit);

      if (opts.glowEyes) {
        const wisp = makeMesh(`${prefix}_eye_wisp_${sideTag}`, eyeWispGeo, matGlow, false);
        wisp.position.set(sx * L.rSkullBase * 0.34, -L.rSkullBase * 0.02, L.rSkullBase * 0.86);
        g.add(wisp);
      }
    }

    const nasal = makeMesh(`${prefix}_nasal`, nasalGeo, matSocket, false);
    nasal.position.set(0, -L.rSkullBase * 0.24, L.rSkullBase * 0.80);
    g.add(nasal);

    if (opts.crowned) {
      const crownPts = [];
      for (let i = 0; i <= 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        crownPts.push([
          Math.cos(a) * L.rSkullBase * 0.92,
          L.rSkullBase * 0.68 + Math.cos(a * 4) * L.rSkullBase * 0.08,
          Math.sin(a) * L.rSkullBase * 1.00 - L.rSkullBase * 0.05
        ]);
      }
      const crownGeo = bakeConvexEdgeHighlight(makeTaperedTube(crownPts, L.rSkullBase * 0.11, 18, 6, {
        profile: 'strap',
        closed: true
      }));
      const crownMesh = markNamedPart(makeMesh(`${prefix}_iron_circlet`, crownGeo, matBrass));
      g.add(crownMesh);
      crownGeo.dispose();

      const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rSkullBase * 0.16, 0)));
      const gemMesh = makeMesh(`${prefix}_crown_gem`, gemGeo, matGlow, false);
      gemMesh.position.set(0, L.rSkullBase * 0.76, L.rSkullBase * 0.96);
      g.add(gemMesh);
      gemGeo.dispose();
    }
    return g;
  };

  const tier1Count = L.skullTierCount === 1 ? 5 : (L.skullTierCount === 2 ? 6 : 7);
  const rRing1 = L.rPile * 0.56;
  for (let i = 0; i < tier1Count; i++) {
    const ang = (i / tier1Count) * Math.PI * 2 + 0.18;
    const x = Math.cos(ang) * rRing1;
    const z = Math.sin(ang) * rRing1;
    const y = L.plinthH + L.rSkullBase * 0.78 + (i % 2) * 0.016 * S;
    const yaw = Math.atan2(x, z) + (rand() - 0.5) * 0.45;
    const pitch = -0.14 + (rand() - 0.5) * 0.18;
    const roll = (rand() - 0.5) * 0.24;
    buildCranium(`tier1_cranium_${i + 1}`, [x, y, z], [pitch, yaw, roll], 0.94 + (i % 3) * 0.07, {
      altBone: i % 2 === 1
    });
  }

  if (L.skullTierCount >= 2) {
    const tier2Count = L.skullTierCount === 2 ? 4 : 5;
    const rRing2 = L.rPile * 0.30;
    for (let i = 0; i < tier2Count; i++) {
      const ang = (i / tier2Count) * Math.PI * 2 + Math.PI / tier2Count;
      const x = Math.cos(ang) * rRing2;
      const z = Math.sin(ang) * rRing2;
      const y = L.plinthH + L.rSkullBase * 0.78 + L.tierStepY + (i % 2) * 0.014 * S;
      const yaw = Math.atan2(x, z) + (rand() - 0.5) * 0.35;
      const pitch = -0.18 + (rand() - 0.5) * 0.14;
      const roll = (rand() - 0.5) * 0.20;
      buildCranium(`tier2_cranium_${i + 1}`, [x, y, z], [pitch, yaw, roll], 0.90 + (i % 2) * 0.08, {
        altBone: i % 2 === 0
      });
    }
  }

  if (L.skullTierCount >= 3) {
    const rRing3 = L.rPile * 0.16;
    for (let i = 0; i < 3; i++) {
      const ang = (i / 3) * Math.PI * 2 + 0.45;
      const x = Math.cos(ang) * rRing3;
      const z = Math.sin(ang) * rRing3;
      const y = L.plinthH + L.rSkullBase * 0.78 + L.tierStepY * 1.95;
      const yaw = Math.atan2(x, z) + (rand() - 0.5) * 0.25;
      buildCranium(`tier3_cranium_${i + 1}`, [x, y, z], [-0.15, yaw, (rand() - 0.5) * 0.18], 0.88, {
        altBone: i === 1
      });
    }
  }

  markNamedPart(buildCranium('apex_hero_cranium', [0, L.apexY, 0.015 * S], [-0.12, 0.10, -0.04], 1.18, {
    crowned: true,
    glowEyes: true
  }));

  craniumVaultGeo.dispose();
  maxillaGeo.dispose();
  teethBarGeo.dispose();
  orbitGeo.dispose();
  eyeWispGeo.dispose();
  nasalGeo.dispose();

  const femurLen = 0.28 * S;
  const rBoneShaft = 0.018 * S;
  const femurGeo = makeLatheProfile([
    [0, -femurLen * 0.5],
    [rBoneShaft * 1.75, -femurLen * 0.44],
    [rBoneShaft * 1.65, -femurLen * 0.34],
    [rBoneShaft * 0.95, -femurLen * 0.22],
    [rBoneShaft * 0.86, 0],
    [rBoneShaft * 0.95, femurLen * 0.22],
    [rBoneShaft * 1.65, femurLen * 0.34],
    [rBoneShaft * 1.75, femurLen * 0.44],
    [0, femurLen * 0.5]
  ], 8);

  const boneConfigs = [
    { ang: 0.72, dist: L.rPile * 0.76, y: L.plinthH + 0.036 * S, pitch: 1.38, roll: 0.25 },
    { ang: 2.35, dist: L.rPile * 0.72, y: L.plinthH + 0.042 * S, pitch: 1.42, roll: -0.30 },
    { ang: 3.92, dist: L.rPile * 0.74, y: L.plinthH + 0.038 * S, pitch: 1.36, roll: 0.18 },
    { ang: 5.38, dist: L.rPile * 0.70, y: L.plinthH + 0.046 * S, pitch: 1.32, roll: -0.22 }
  ];
  boneConfigs.forEach((bc, idx) => {
    const bone = makeMesh(`scattered_femur_${idx + 1}`, femurGeo, idx % 2 === 0 ? matBone : matBoneAlt);
    bone.position.set(Math.cos(bc.ang) * bc.dist, bc.y, Math.sin(bc.ang) * bc.dist);
    bone.rotation.set(bc.pitch, bc.ang, bc.roll);
    pileGroup.add(bone);
  });
  femurGeo.dispose();

  const anchorPost = makeStrutBetween(
    'iron_chain_anchor',
    [L.rPile * 0.78, L.plinthH * 0.3, L.rPile * 0.36],
    [L.rPile * 0.78, L.plinthH + 0.055 * S, L.rPile * 0.36],
    [0.018 * S, 0.016 * S],
    matIron,
    { parent: animGroup }
  );
  markNamedPart(anchorPost);

  const chainRingGeo = new THREE.TorusGeometry(0.036 * S, 0.009 * S, 8, 12);
  for (let i = 0; i < 4; i++) {
    const link = makeMesh(`iron_chain_link_${i + 1}`, chainRingGeo, matIron);
    link.position.set(
      L.rPile * 0.76 - i * 0.044 * S,
      L.plinthH + 0.032 * S + i * 0.012 * S,
      L.rPile * 0.36 - i * 0.030 * S
    );
    link.rotation.set(i % 2 === 0 ? Math.PI / 2 : 0.25, 0.65, 0.35);
    animGroup.add(link);
  }
  chainRingGeo.dispose();

  const hiltGroup = markNamedPart(makeGroup('embedded_relic_hilt'));
  hiltGroup.position.set(-L.rPile * 0.56, L.plinthH + 0.16 * S, -L.rPile * 0.38);
  hiltGroup.rotation.set(0.32, 0.65, 0.42);
  animGroup.add(hiltGroup);

  const bladeStubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.16 * S, 0.014 * S, 0.004 * S, 1, 2.8, 0.72));
  const bladeStub = makeMesh('relic_blade_stub', bladeStubGeo, matIron);
  bladeStub.position.set(0, -0.04 * S, 0);
  hiltGroup.add(bladeStub);
  bladeStubGeo.dispose();

  const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.024 * S, 0.032 * S, 0.006 * S, 1, 2.8));
  const guardMesh = makeMesh('relic_crossguard', guardGeo, matBrass);
  guardMesh.position.set(0, 0.04 * S, 0);
  hiltGroup.add(guardMesh);
  guardGeo.dispose();

  const gripGeo = makeLatheProfile([
    [0, 0.04 * S],
    [0.015 * S, 0.045 * S],
    [0.013 * S, 0.135 * S],
    [0.024 * S, 0.155 * S],
    [0, 0.175 * S]
  ], 8);
  const gripMesh = makeMesh('relic_grip_pommel', gripGeo, matIron);
  hiltGroup.add(gripMesh);
  gripGeo.dispose();

  if (hasRitualCandles) {
    const saucerGeo = makeLatheProfile([
      [0, 0],
      [0.056 * S, 0.004 * S],
      [0.062 * S, 0.020 * S],
      [0.050 * S, 0.022 * S],
      [0.042 * S, 0.009 * S],
      [0, 0.009 * S]
    ], 10);
    const flameGeo = makeLatheProfile([
      [0, 0],
      [0.013 * S, 0.014 * S],
      [0.015 * S, 0.028 * S],
      [0.009 * S, 0.050 * S],
      [0, 0.068 * S]
    ], 8);
    const waxPuddleGeo = makeSmoothBlob(0.038 * S, {
      wSeg: 8, hSeg: 6, amp: 0.14, freq: 3.0, scaleX: 1.0, scaleY: 0.34, scaleZ: 1.0, seed: 47
    });

    const candles = [
      { name: 'candle_front_l', x: -L.rPile * 0.72, y: L.plinthH, z: L.rPile * 0.56, h: 0.16 * S, r: 0.026 * S },
      { name: 'candle_front_r', x: L.rPile * 0.68, y: L.plinthH, z: L.rPile * 0.62, h: 0.11 * S, r: 0.024 * S },
      { name: 'candle_back_l', x: -L.rPile * 0.32, y: L.plinthH + 0.02 * S, z: -L.rPile * 0.76, h: 0.14 * S, r: 0.025 * S }
    ];

    candles.forEach((c) => {
      const cg = makeGroup(c.name);
      cg.position.set(c.x, c.y - 0.004 * S, c.z);
      animGroup.add(cg);

      const saucer = makeMesh(`${c.name}_saucer`, saucerGeo, matIron);
      cg.add(saucer);

      const puddle = makeMesh(`${c.name}_wax_pool`, waxPuddleGeo, matWax);
      puddle.position.set(0, 0.016 * S, 0);
      cg.add(puddle);

      const bodyGeo = makeLatheProfile([
        [0, 0.008 * S],
        [c.r * 1.06, 0.012 * S],
        [c.r * 0.96, c.h * 0.55],
        [c.r * 1.02, c.h * 0.96],
        [c.r * 0.78, c.h],
        [0, c.h - 0.008 * S]
      ], 10);
      const body = makeMesh(`${c.name}_pillar`, bodyGeo, matWax);
      cg.add(body);
      bodyGeo.dispose();

      const flame = makeMesh(`${c.name}_flame`, flameGeo, matGlow, false);
      flame.position.set(c.x, c.y + c.h - 0.002 * S, c.z);
      beaconCore.add(flame);
    });

    saucerGeo.dispose();
    flameGeo.dispose();
    waxPuddleGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.apexTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.rPile * 0.68, L.plinthH, L.rPile * 0.52], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.rPile * 0.68, L.plinthH, L.rPile * 0.52], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(plinthGroup, {
    name: 'col_plinth_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(pileGroup, {
    name: 'col_cranium_mound',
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