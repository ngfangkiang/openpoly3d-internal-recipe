// Asset: tribal_fire_pit_stones | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Sculpted vinyl-chibi tribal stone fire pit with charred firewood, glowing embers, carved totem stele, and optional cooking tripod.

export const meta = {
  id: 'tribal_fire_pit_stones',
  name: 'Tribal Fire Pit Stones',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'cooking_station', 'customizable_colorway'],
  sceneTags: ['camping', 'tribal', 'fire_pit', 'campfire', 'stones', 'outdoor', 'hearth', 'survival'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of hearth above glowing embers for dynamic flame or smoke VFX',
    top_stack: 'Cooking suspension point or hearth center for pots, skewers, or ritual items',
    slot_1: 'Ground staging spot beside the firewood stack for tools or camping props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'basalt_ochre',
      options: ['basalt_ochre', 'sandstone_sun', 'obsidian_ash']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pitRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.55,
      max: 0.95,
      step: 0.05
    },
    stoneCount: {
      type: 'integer',
      group: 'structure',
      default: 9,
      min: 7,
      max: 12,
      step: 1
    },
    hasCookingTripod: {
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
      label: 'Tribal Camp Hearth',
      values: { colorway: 'basalt_ochre', accentColor: '', pitRadius: 0.72, stoneCount: 9, hasCookingTripod: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Scout Stone Ring',
      values: { colorway: 'sandstone_sun', accentColor: '', pitRadius: 0.55, stoneCount: 7, hasCookingTripod: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Chieftain Feast Fire Pit',
      values: { colorway: 'basalt_ochre', accentColor: '', pitRadius: 0.95, stoneCount: 12, hasCookingTripod: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Ritual Hearth',
      values: { colorway: 'obsidian_ash', accentColor: '#FF6B2B', pitRadius: 0.78, stoneCount: 10, hasCookingTripod: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Spirit Flame Circle',
      values: { colorway: 'sandstone_sun', accentColor: '#00E5FF', pitRadius: 0.85, stoneCount: 8, hasCookingTripod: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'tribal_carved_log_bench',
    'camping_wooden_totem_torch',
    'tribal_woven_hide_tent',
    'camping_cast_iron_kettle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, rand, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['basalt_ochre', 'sandstone_sun', 'obsidian_ash'], 'basalt_ochre');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pitRadius = clamp(options.pitRadius, 0.55, 0.95, 0.72);
  const stoneCount = clampInt(options.stoneCount, 7, 12, 9);
  const hasCookingTripod = options.hasCookingTripod !== undefined ? Boolean(options.hasCookingTripod) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, pitRadius, stoneCount, hasCookingTripod, nightMode, scale: scaleVal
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
    basalt_ochre: {
      stone: '#6D727A', stoneAlt: '#82766B', dirt: '#7B5C43', ash: '#36353A',
      wood: '#8C5E38', charred: '#2E2623', leather: '#6B3E26', bone: '#E8DFC8',
      iron: '#3B4048', brass: '#D4A24C', stew: '#C86D2D',
      ember: '#FF7B24', flame: '#FFB338', motif: '#E69F3E'
    },
    sandstone_sun: {
      stone: '#B68F66', stoneAlt: '#9C734F', dirt: '#98724E', ash: '#463F3B',
      wood: '#9A6B40', charred: '#382B24', leather: '#7A482B', bone: '#F2E7D3',
      iron: '#4A4744', brass: '#DFAC4E', stew: '#B85A2A',
      ember: '#FF6E1F', flame: '#FFC247', motif: '#D95B38'
    },
    obsidian_ash: {
      stone: '#484D57', stoneAlt: '#5C5863', dirt: '#4E4440', ash: '#25242A',
      wood: '#684A36', charred: '#201D21', leather: '#523428', bone: '#DDD5C4',
      iron: '#2E343D', brass: '#C89B4B', stew: '#9E4B2B',
      ember: '#FF5E2B', flame: '#FF9E2C', motif: '#FF7B38'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.basalt_ochre;
  const emberHex = resolveHex(accentColor, pal.ember);
  const flameHex = resolveHex(accentColor, pal.flame);
  const motifHex = resolveHex(accentColor, pal.motif);

  const S = scaleVal;
  const rPit = pitRadius * S;
  const dirtOuterR = rPit + 0.24 * S;
  const dirtH = 0.045 * S;
  const ashR = rPit * 0.78;
  const ashRimH = 0.095 * S;
  const ashBowlY = 0.055 * S;
  const rStoneBase = Math.max(0.11 * S, (2 * Math.PI * rPit) / (stoneCount * 2.05));
  const stoneH = rStoneBase * 1.18;
  const steleW = Math.max(0.24 * S, rStoneBase * 1.45);
  const steleH = Math.max(0.42 * S, stoneH * 1.95);
  const steleD = Math.max(0.13 * S, rStoneBase * 0.85);
  const tripodFootR = rPit + rStoneBase * 0.95 + 0.14 * S;
  const tripodApexY = 1.28 * S + (pitRadius - 0.72) * 0.35 * S;
  const potY = ashBowlY + 0.44 * S;
  const rPot = Math.min(0.24 * S, rPit * 0.34);
  const potH = rPot * 1.05;
  const stakeX = -(rPit + rStoneBase + 0.14 * S);
  const stakeZ = 0.18 * S;
  const stakeH = 0.66 * S;
  const logBundleX = rPit + rStoneBase + 0.16 * S;
  const logBundleZ = 0.24 * S;

  const L = strictLayout({
    S, rPit, dirtOuterR, dirtH, ashR, ashRimH, ashBowlY,
    rStoneBase, stoneH, steleW, steleH, steleD,
    tripodFootR, tripodApexY, potY, rPot, potH,
    stakeX, stakeZ, stakeH, logBundleX, logBundleZ,
    stoneCount, hasCookingTripod: hasCookingTripod ? 1 : 0
  });

  const matStone = makeMat('mat_pit_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matStoneAlt = makeMat('mat_pit_stone_alt', 'stone_mineral', {
    color: pal.stoneAlt, roughness: 0.86, metalness: 0.03, microTexture: true, microKind: 'stone'
  });
  const matDirt = makeMat('mat_pit_dirt', 'stone_mineral', {
    color: pal.dirt, roughness: 0.92, metalness: 0.0, microTexture: true, microKind: 'stone'
  });
  const matAsh = makeMat('mat_pit_ash', 'stone_mineral', {
    color: pal.ash, roughness: 0.92, metalness: 0.0
  });
  const matWood = makeMat('mat_pit_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, microTexture: true, microKind: 'bark'
  });
  const matCharred = makeMat('mat_pit_charred', 'wood_natural', {
    color: pal.charred, roughness: 0.84, metalness: 0.04, microTexture: true, microKind: 'bark'
  });
  const matLeather = makeMat('mat_pit_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.68, metalness: 0.03, microTexture: true, microKind: 'leather'
  });
  const matBone = makeMat('mat_pit_bone', 'organic_skin', {
    color: pal.bone, roughness: 0.48, metalness: 0.04, microTexture: true, microKind: 'horn_bone'
  });
  const matIron = makeMat('mat_pit_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_pit_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
  });
  const matStew = makeMat('mat_pit_stew', 'primary_surface', {
    color: pal.stew, roughness: 0.14, metalness: 0.06
  });
  const matEmber = makeMat('mat_pit_ember', 'emissive_core', {
    color: emberHex, roughness: 0.42, metalness: 0.04,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.32,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_pit_flame', 'emissive_core', {
    color: flameHex, roughness: 0.16, metalness: 0.05,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.60 : 0.62,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.62,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.60,
    nightUseAccent: true
  });

  const matTribalDecal = makeCanvasDecal('mat_tribal_stele_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = Math.min(w, h) * 0.42;
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = motifHex;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter * 0.62, 0, Math.PI * 2);
    ctx2d.stroke();

    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rOuter * 0.66, cy + Math.sin(a) * rOuter * 0.66);
      ctx2d.lineTo(cx + Math.cos(a) * rOuter * 0.96, cy + Math.sin(a) * rOuter * 0.96);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = motifHex;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - rOuter * 0.44);
    ctx2d.quadraticCurveTo(cx + rOuter * 0.34, cy + rOuter * 0.06, cx, cy + rOuter * 0.38);
    ctx2d.quadraticCurveTo(cx - rOuter * 0.34, cy + rOuter * 0.06, cx, cy - rOuter * 0.44);
    ctx2d.fill();
  }, {
    size: 256,
    clipCircle: true,
    roughness: 0.52,
    metalness: 0.08,
    emissive: motifHex,
    emissiveIntensity: nightMode ? 1.15 : 0.12,
    dayEmissive: motifHex,
    dayEmissiveIntensity: 0.12,
    nightEmissive: motifHex,
    nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.basalt_ochre;
    const eHex = rHex(applied.accentColor, p.ember);
    const fHex = rHex(applied.accentColor, p.flame);
    const mHex = rHex(applied.accentColor, p.motif);
    if (matByName.mat_pit_stone) matByName.mat_pit_stone.color.set(p.stone);
    if (matByName.mat_pit_stone_alt) matByName.mat_pit_stone_alt.color.set(p.stoneAlt);
    if (matByName.mat_pit_dirt) matByName.mat_pit_dirt.color.set(p.dirt);
    if (matByName.mat_pit_ash) matByName.mat_pit_ash.color.set(p.ash);
    if (matByName.mat_pit_wood) matByName.mat_pit_wood.color.set(p.wood);
    if (matByName.mat_pit_charred) matByName.mat_pit_charred.color.set(p.charred);
    if (matByName.mat_pit_leather) matByName.mat_pit_leather.color.set(p.leather);
    if (matByName.mat_pit_bone) matByName.mat_pit_bone.color.set(p.bone);
    if (matByName.mat_pit_iron) matByName.mat_pit_iron.color.set(p.iron);
    if (matByName.mat_pit_brass) matByName.mat_pit_brass.color.set(p.brass);
    if (matByName.mat_pit_stew) matByName.mat_pit_stew.color.set(p.stew);
    if (matByName.mat_pit_ember) {
      matByName.mat_pit_ember.color.set(eHex);
      setDayEmissive(matByName.mat_pit_ember, eHex, 0.32);
      setNightEmissive(matByName.mat_pit_ember, eHex, 1.45);
    }
    if (matByName.mat_pit_flame) {
      matByName.mat_pit_flame.color.set(fHex);
      setDayEmissive(matByName.mat_pit_flame, fHex, 0.62);
      setNightEmissive(matByName.mat_pit_flame, fHex, 1.60);
    }
    if (matByName.mat_tribal_stele_decal) {
      setDayEmissive(matByName.mat_tribal_stele_decal, mHex, 0.12);
      setNightEmissive(matByName.mat_tribal_stele_decal, mHex, 1.15);
    }
  });

  // 1. Primary Base: Compacted Earth Mound & Concave Ash Bed
  const pitBaseGroup = makeGroup('fire_pit_base_group');
  animGroup.add(pitBaseGroup);

  const dirtGeo = makeLatheProfile([
    [0, 0],
    [L.dirtOuterR, 0],
    [L.dirtOuterR * 0.94, L.dirtH * 0.65],
    [L.rPit * 0.92, L.dirtH],
    [0, L.dirtH * 0.92]
  ], 22);
  const dirtMesh = markNamedPart(makeMesh('fire_pit_dirt_plinth', dirtGeo, matDirt));
  pitBaseGroup.add(dirtMesh);
  dirtGeo.dispose();

  const ashGeo = makeLatheProfile([
    [0, L.dirtH * 0.45],
    [L.ashR, L.dirtH * 0.55],
    [L.ashR * 0.92, L.ashRimH],
    [L.ashR * 0.62, L.ashBowlY + 0.025 * S],
    [L.ashR * 0.25, L.ashBowlY + 0.042 * S],
    [0, L.ashBowlY + 0.048 * S]
  ], 20);
  const ashMesh = markNamedPart(makeMesh('fire_pit_ash_bed', ashGeo, matAsh));
  pitBaseGroup.add(ashMesh);
  ashGeo.dispose();

  // 2. Sculpted Tribal Hearth Stone Ring + Carved Hero Marker Stele
  const ringGroup = makeGroup('hearth_stone_ring');
  animGroup.add(ringGroup);

  for (let i = 0; i < L.stoneCount; i++) {
    const theta = (i / L.stoneCount) * Math.PI * 2 + Math.PI * 0.5;
    const isRearHeroSlot = i === 0;
    const jitterR = (rand() - 0.5) * 0.03 * S;
    const sx = Math.cos(theta) * (L.rPit + jitterR);
    const sz = Math.sin(theta) * (L.rPit + jitterR);

    if (isRearHeroSlot) {
      const steleGeo = bakeConvexEdgeHighlight(makeRoundedBox(
        L.steleW, L.steleH, L.steleD, 0.026 * S,
        { segments: 2, smoothness: roleProfile.smoothness, taper: 0.84, taperAnchor: 'bottom' }
      ));
      const steleMesh = markNamedPart(makeMesh('tribal_marker_stele', steleGeo, matStone));
      steleMesh.position.set(0, L.steleH * 0.46, -(L.rPit + 0.03 * S));
      steleMesh.rotation.set(-0.06, 0, 0);
      ringGroup.add(steleMesh);
      steleGeo.dispose();

      const decalSize = Math.min(L.steleW * 0.68, L.steleH * 0.46);
      mountSurfaceDecal('tribal_stele_sun_sigil', steleMesh, matTribalDecal, [decalSize, decalSize], {
        face: '+z',
        shape: 'circle',
        offsetUV: [0, 0.04 * S],
        surfaceOffset: 0.006 * S,
        conformToSurface: 'auto',
        parent: ringGroup
      });

      const capStoneGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rStoneBase * 0.62, {
        wSeg: 9, hSeg: 6, amp: 0.12, freq: 2.8, scaleX: 1.25, scaleY: 0.55, scaleZ: 0.92, seed: 31
      })));
      const capStone = makeMesh('tribal_stele_cap_stone', capStoneGeo, matStoneAlt);
      capStone.position.set(0, L.steleH * 0.90, -(L.rPit + 0.042 * S));
      capStone.rotation.set(-0.04, 0.15, 0.03);
      ringGroup.add(capStone);
      capStoneGeo.dispose();
      continue;
    }

    const rVar = L.rStoneBase * (0.86 + rand() * 0.28);
    const hVar = 0.72 + rand() * 0.42;
    const stoneGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rVar, {
      wSeg: 10,
      hSeg: 7,
      amp: 0.13,
      freq: 2.6,
      scaleX: 1.18 + rand() * 0.22,
      scaleY: hVar,
      scaleZ: 0.88 + rand() * 0.20,
      seed: 100 + i * 17
    })));
    const stoneMesh = makeMesh(`hearth_stone_${i}`, stoneGeo, i % 3 === 0 ? matStoneAlt : matStone);
    stoneMesh.position.set(sx, rVar * hVar * 0.56 + 0.008 * S, sz);
    stoneMesh.rotation.set((rand() - 0.5) * 0.10, -theta + Math.PI * 0.5 + (rand() - 0.5) * 0.22, (rand() - 0.5) * 0.10);
    ringGroup.add(stoneMesh);
    stoneGeo.dispose();
  }

  // Secondary Accent Pebbles wedged around outer stone base for grounded diorama detail
  const pebbleGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.052 * S, {
    wSeg: 8, hSeg: 5, amp: 0.14, freq: 2.4, scaleX: 1.3, scaleY: 0.65, scaleZ: 0.95, seed: 53
  })));
  for (let p = 0; p < 5; p++) {
    const pa = (p / 5) * Math.PI * 2 + 0.45;
    const pr = L.rPit + L.rStoneBase * 0.92;
    const peb = makeMesh(`hearth_wedge_pebble_${p + 1}`, pebbleGeo, p % 2 === 0 ? matStoneAlt : matStone);
    peb.position.set(Math.cos(pa) * pr, 0.030 * S, Math.sin(pa) * pr);
    peb.rotation.set(0.08 * p, pa, -0.05 * p);
    ringGroup.add(peb);
  }
  pebbleGeo.dispose();

  // 3. Crossed Split Firewood Logs & Glowing Ember Core
  const logCount = 5;
  for (let i = 0; i < logCount; i++) {
    const ang = (i / logCount) * Math.PI * 2 + 0.28;
    const outerR = L.ashR * 0.86;
    const innerR = 0.06 * S;
    const pOuter = [Math.cos(ang) * outerR, L.ashBowlY + 0.032 * S, Math.sin(ang) * outerR];
    const pMid = [Math.cos(ang) * outerR * 0.46, L.ashBowlY + 0.105 * S + (i % 2) * 0.022 * S, Math.sin(ang) * outerR * 0.46];
    const pInner = [Math.cos(ang) * innerR, L.ashBowlY + 0.185 * S + (i % 2) * 0.018 * S, Math.sin(ang) * innerR];
    const rLog = (0.044 + (i % 2) * 0.008) * S;
    const logGeo = makeTaperedTube([pOuter, pMid, pInner], [rLog, rLog * 0.92, rLog * 0.72], 8, 7, { capEnds: true });
    const logMesh = markNamedPart(makeMesh(`firewood_log_${i + 1}`, logGeo, i % 2 === 0 ? matWood : matCharred));
    animGroup.add(logMesh);
    logGeo.dispose();
  }

  const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.056 * S, 1)));
  const emberCoords = [
    [0.0, 0.068, 0.0, 1.15],
    [0.11, 0.056, 0.07, 0.92],
    [-0.12, 0.054, 0.06, 0.96],
    [0.08, 0.052, -0.11, 0.88],
    [-0.09, 0.058, -0.10, 0.95],
    [0.02, 0.050, 0.15, 0.82],
    [-0.15, 0.048, -0.02, 0.78]
  ];
  for (let i = 0; i < emberCoords.length; i++) {
    const [ex, ey, ez, es] = emberCoords[i];
    const coal = makeMesh(`glowing_ember_${i + 1}`, emberGeo, matEmber, false);
    coal.position.set(ex * S, L.ashBowlY + ey * S, ez * S);
    coal.scale.set(es * 1.15, es * 0.68, es);
    coal.rotation.set(0.4 * i, 0.9 * i, 0.25 * i);
    animGroup.add(coal);
  }
  emberGeo.dispose();

  // Sculpted Stylized Flame Tongues seated into the ember core
  const flameSpecs = [
    { name: 'flame_core_main', x: 0, z: 0, r: 0.115 * S, h: 0.34 * S, tiltX: 0.04, tiltZ: -0.05 },
    { name: 'flame_tongue_1', x: 0.08 * S, z: 0.05 * S, r: 0.068 * S, h: 0.24 * S, tiltX: 0.16, tiltZ: -0.18 },
    { name: 'flame_tongue_2', x: -0.075 * S, z: 0.04 * S, r: 0.064 * S, h: 0.22 * S, tiltX: 0.14, tiltZ: 0.20 },
    { name: 'flame_tongue_3', x: -0.01 * S, z: -0.075 * S, r: 0.072 * S, h: 0.26 * S, tiltX: -0.18, tiltZ: 0.08 }
  ];
  for (const fs of flameSpecs) {
    const fGeo = makeLatheProfile([
      [0, 0],
      [fs.r * 0.78, fs.h * 0.12],
      [fs.r, fs.h * 0.32],
      [fs.r * 0.66, fs.h * 0.62],
      [fs.r * 0.24, fs.h * 0.86],
      [0, fs.h]
    ], 10);
    const flameMesh = makeMesh(fs.name, fGeo, matFlame, false);
    flameMesh.position.set(fs.x, L.ashBowlY + 0.06 * S, fs.z);
    flameMesh.rotation.set(fs.tiltX, 0, fs.tiltZ);
    animGroup.add(flameMesh);
    fGeo.dispose();
  }

  // 4. Optional Structure: Tribal Lashed Cooking Tripod & Hanging Pot
  let tripodGroup = null;
  if (hasCookingTripod) {
    tripodGroup = makeGroup('tribal_cooking_tripod');
    animGroup.add(tripodGroup);

    const poleAngles = [Math.PI * 0.18, Math.PI * 0.82, Math.PI * 1.50];
    const apexPoint = [0, L.tripodApexY, 0];
    for (let i = 0; i < poleAngles.length; i++) {
      const a = poleAngles[i];
      const footX = Math.cos(a) * L.tripodFootR;
      const footZ = Math.sin(a) * L.tripodFootR;
      const overX = -Math.cos(a) * 0.14 * S;
      const overZ = -Math.sin(a) * 0.14 * S;
      const topPoint = [overX, L.tripodApexY + 0.18 * S, overZ];
      const pole = markNamedPart(makeStrutBetween(
        `tripod_pole_${i + 1}`,
        [footX, 0, footZ],
        topPoint,
        [0.036 * S, 0.025 * S],
        matWood,
        { embedA: 0.0, embedB: 0.0, radialSeg: 8, parent: tripodGroup }
      ));
      pole.castShadow = true;
    }

    const lashGeo = makeLatheProfile([
      [0, -0.055 * S],
      [0.068 * S, -0.048 * S],
      [0.076 * S, 0],
      [0.068 * S, 0.048 * S],
      [0, 0.055 * S]
    ], 12);
    const lashMesh = markNamedPart(makeMesh('tripod_leather_lashing', lashGeo, matLeather));
    lashMesh.position.set(apexPoint[0], apexPoint[1], apexPoint[2]);
    tripodGroup.add(lashMesh);
    lashGeo.dispose();

    const chainTopY = L.tripodApexY - 0.04 * S;
    const potTopY = L.potY + L.potH * 0.88;
    makeStrutBetween(
      'tripod_hanging_chain',
      [0, chainTopY, 0],
      [0, potTopY + 0.09 * S, 0],
      0.012 * S,
      matIron,
      { embed: 0.015 * S, radialSeg: 7, parent: tripodGroup }
    );

    const bailGeo = new THREE.TorusGeometry(L.rPot * 0.86, 0.013 * S, 7, 16, Math.PI);
    const bailMesh = makeMesh('pot_hanging_bail', bailGeo, matIron);
    bailMesh.position.set(0, potTopY - 0.01 * S, 0);
    tripodGroup.add(bailMesh);
    bailGeo.dispose();

    const potGeo = makeLatheProfile([
      [0, 0],
      [L.rPot * 0.62, L.potH * 0.06],
      [L.rPot * 0.96, L.potH * 0.34],
      [L.rPot, L.potH * 0.56],
      [L.rPot * 0.86, L.potH * 0.82],
      [L.rPot * 0.96, L.potH * 0.92],
      [L.rPot * 0.82, L.potH],
      [L.rPot * 0.72, L.potH * 0.86],
      [0, L.potH * 0.82]
    ], 18);
    const potMesh = markNamedPart(makeMesh('tribal_cooking_pot', potGeo, matIron));
    potMesh.position.set(0, L.potY, 0);
    tripodGroup.add(potMesh);
    potGeo.dispose();

    const stewGeo = makeLatheProfile([
      [0, 0],
      [L.rPot * 0.76, 0],
      [L.rPot * 0.72, 0.022 * S],
      [0, 0.028 * S]
    ], 14);
    const stewMesh = makeMesh('cooking_pot_stew', stewGeo, matStew);
    stewMesh.position.set(0, L.potY + L.potH * 0.78, 0);
    tripodGroup.add(stewMesh);
    stewGeo.dispose();

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.036 * S, 0.042 * S, 0.008 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
      const lug = makeMesh(`pot_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matBrass);
      lug.position.set(sx * L.rPot * 0.88, potTopY - 0.02 * S, 0);
      tripodGroup.add(lug);
    }
    lugGeo.dispose();
  }

  // 5. Hero Asymmetry & Tertiary Props: Tribal Totem Stake (-X) + Spare Firewood Bundle (+X)
  const stakeGeo = makeTaperedTube(
    [[L.stakeX, 0, L.stakeZ], [L.stakeX - 0.02 * S, L.stakeH * 0.55, L.stakeZ - 0.01 * S], [L.stakeX - 0.03 * S, L.stakeH, L.stakeZ - 0.015 * S]],
    [0.038 * S, 0.034 * S, 0.024 * S],
    8, 7, { capEnds: true }
  );
  const stakeMesh = markNamedPart(makeMesh('tribal_totem_stake', stakeGeo, matWood));
  animGroup.add(stakeMesh);
  stakeGeo.dispose();

  const stakeWrapGeo = makeLatheProfile([
    [0, -0.04 * S],
    [0.044 * S, -0.036 * S],
    [0.048 * S, 0],
    [0.044 * S, 0.036 * S],
    [0, 0.04 * S]
  ], 10);
  const stakeWrap = makeMesh('totem_stake_lashing', stakeWrapGeo, matLeather);
  stakeWrap.position.set(L.stakeX - 0.026 * S, L.stakeH * 0.78, L.stakeZ - 0.012 * S);
  animGroup.add(stakeWrap);
  stakeWrapGeo.dispose();

  const charmRingGeo = new THREE.TorusGeometry(0.036 * S, 0.009 * S, 7, 12);
  const charmRing = makeMesh('totem_bone_ring', charmRingGeo, matBone);
  charmRing.position.set(L.stakeX - 0.026 * S, L.stakeH * 0.78, L.stakeZ + 0.038 * S);
  animGroup.add(charmRing);
  charmRingGeo.dispose();

  const beadGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
  const charmBead = makeMesh('totem_brass_bead', beadGeo, matBrass);
  charmBead.position.set(L.stakeX - 0.026 * S, L.stakeH * 0.70, L.stakeZ + 0.042 * S);
  animGroup.add(charmBead);
  beadGeo.dispose();

  const spareLogR = 0.042 * S;
  const spareLogLen = 0.36 * S;
  const spareLogGeo = makeTaperedTube(
    [[0, 0, -spareLogLen * 0.5], [0, 0, spareLogLen * 0.5]],
    [spareLogR, spareLogR * 0.92],
    6, 7, { capEnds: true }
  );
  const spareCoords = [
    [L.logBundleX - spareLogR * 1.05, spareLogR, L.logBundleZ],
    [L.logBundleX + spareLogR * 1.05, spareLogR, L.logBundleZ],
    [L.logBundleX, spareLogR + spareLogR * 1.732, L.logBundleZ]
  ];
  for (let i = 0; i < spareCoords.length; i++) {
    const [lx, ly, lz] = spareCoords[i];
    const slog = makeMesh(`spare_firewood_${i + 1}`, spareLogGeo, matWood);
    slog.position.set(lx, ly, lz);
    slog.rotation.y = -0.42;
    animGroup.add(slog);
  }
  spareLogGeo.dispose();

  // 6. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.ashBowlY + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, hasCookingTripod ? L.potY + L.potH : L.ashBowlY + 0.24 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.logBundleX, spareLogR * 3.1, L.logBundleZ], [0, 0, 0], {
    accepts: ['prop_small', 'tool', 'pickup']
  });

  addAutoCollider([pitBaseGroup, ringGroup], {
    name: 'col_fire_pit_ring',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (tripodGroup) {
    addAutoCollider(tripodGroup, {
      name: 'col_cooking_tripod',
      type: 'box',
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