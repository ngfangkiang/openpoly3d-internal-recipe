// Asset: planted_sword_grave | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Fallen knight's memorial mound with a planted greatsword, carved headstone, optional gear & banner.
// Rig: static_diorama (zeroed core_pivot + optional skinned flag_* cloth chain).

export const meta = {
  id: 'planted_sword_grave',
  name: 'Planted Sword Grave',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'lore_marker', 'checkpoint_shrine', 'customizable_colorway'],
  sceneTags: ['dungeon', 'grave', 'sword', 'memorial', 'fantasy', 'knight', 'shrine', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Sword pommel crest for resting a knight helmet, laurel wreath, or spirit wisp',
    slot_1: 'Front offering slab ledge for candles, potions, or small memorial tributes',
    interior_socket: 'Crossguard runic focus for checkpoint aura or shrine status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mossy_knight',
      options: ['mossy_knight', 'ashen_paladin', 'cursed_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    swordHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.35,
      min: 1.05,
      max: 1.70,
      step: 0.05
    },
    hasMemorialGear: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBannerCloth: {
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
      label: 'Fallen Knight Grave',
      values: { colorway: 'mossy_knight', accentColor: '', swordHeight: 1.35, hasMemorialGear: true, hasBannerCloth: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Humble Cairn Blade',
      values: { colorway: 'ashen_paladin', accentColor: '', swordHeight: 1.05, hasMemorialGear: false, hasBannerCloth: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Champion Memorial',
      values: { colorway: 'ashen_paladin', accentColor: '#FF9E2C', swordHeight: 1.70, hasMemorialGear: true, hasBannerCloth: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Cursed Spirit Shrine',
      values: { colorway: 'cursed_obsidian', accentColor: '#00E5FF', swordHeight: 1.45, hasMemorialGear: true, hasBannerCloth: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Lone Banner Greatsword',
      values: { colorway: 'mossy_knight', accentColor: '#FF3B6B', swordHeight: 1.55, hasMemorialGear: false, hasBannerCloth: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'weathered_stone_gravestone',
    'iron_cemetery_lantern',
    'cracked_knight_shield',
    'dungeon_brazier_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal, makeBonePivot,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeSmoothBlob,
    makeDiamondBlade, makeTaperedTube, makeSubdividedSheet,
    makeFaceted, bakeConvexEdgeHighlight,
    buildSculptedWeaponGrip, makeGroundFoliageClump,
    makeCanvasDecal, mountSurfaceDecal, bindAutoSkinByAxis,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mossy_knight', 'ashen_paladin', 'cursed_obsidian'], 'mossy_knight');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const swordHeight = clamp(options.swordHeight, 1.05, 1.70, 1.35);
  const hasMemorialGear = options.hasMemorialGear !== undefined ? Boolean(options.hasMemorialGear) : true;
  const hasBannerCloth = options.hasBannerCloth !== undefined ? Boolean(options.hasBannerCloth) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, swordHeight, hasMemorialGear, hasBannerCloth, nightMode, scale: scaleVal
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
    mossy_knight: {
      soil: '#5E4B3C', stone: '#7C8490', stoneDark: '#59606B',
      steel: '#BCC8D4', iron: '#3A424C', brass: '#D4A24C',
      leather: '#5A3A22', cloth: '#B83948', foliage: '#4E9444',
      gem: '#00E5FF', flame: '#FF9E2C'
    },
    ashen_paladin: {
      soil: '#524D4A', stone: '#9AA2AE', stoneDark: '#6C737E',
      steel: '#CFD9E4', iron: '#434B57', brass: '#E2B456',
      leather: '#4E3524', cloth: '#2F6FD6', foliage: '#628B56',
      gem: '#FF9E2C', flame: '#FFB347'
    },
    cursed_obsidian: {
      soil: '#3B3640', stone: '#4E5261', stoneDark: '#353845',
      steel: '#8A96A8', iron: '#2A2D38', brass: '#A68854',
      leather: '#3B2B2E', cloth: '#7A3268', foliage: '#3B6E5C',
      gem: '#00E5FF', flame: '#38E8FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.mossy_knight;
  const gemHex = resolveHex(accentColor, pal.gem);
  const flameHex = colorway === 'cursed_obsidian' ? resolveHex(accentColor, pal.flame) : pal.flame;

  const S = scaleVal;
  const rMound = 0.56 * S;
  const moundH = 0.24 * S;
  const slabW = 0.48 * S;
  const slabH = 0.068 * S;
  const slabD = 0.26 * S;
  const slabZ = 0.44 * S;
  const steleW = 0.44 * S;
  const steleH = 0.78 * S;
  const steleD = 0.11 * S;
  const steleX = -0.07 * S;
  const steleZ = -0.32 * S;
  const totalSwordH = swordHeight * S;
  const swordBaseY = moundH * 0.72;
  const exposedBladeH = Math.max(0.42 * S, totalSwordH * 0.56);
  const buriedBladeH = 0.22 * S;
  const guardY = swordBaseY + exposedBladeH;
  const guardW = 0.46 * S;
  const guardH = 0.058 * S;
  const guardD = 0.064 * S;
  const gripLen = Math.max(0.24 * S, totalSwordH * 0.22);
  const smoothVal = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, rMound, moundH, slabW, slabH, slabD, slabZ,
    steleW, steleH, steleD, steleX, steleZ,
    totalSwordH, swordBaseY, exposedBladeH, buriedBladeH,
    guardY, guardW, guardH, guardD, gripLen, smoothVal
  });

  const matSoil = makeMat('mat_grave_soil', 'stone_mineral', {
    color: pal.soil, roughness: 0.90, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matStone = makeMat('mat_grave_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.86, metalness: 0.03, microTexture: true, microKind: 'stone'
  });
  const matStoneDark = makeMat('mat_grave_stone_dark', 'stone_mineral', {
    color: pal.stoneDark, roughness: 0.88, metalness: 0.04, microTexture: true, microKind: 'stone'
  });
  const matSteel = makeMat('mat_sword_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_grave_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
  });
  const matBrass = makeMat('mat_grave_brass', 'secondary_trim', {
    color: pal.brass, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88
  });
  const matLeather = makeMat('mat_sword_leather', 'wood_natural', {
    color: pal.leather, roughness: 0.72, metalness: 0.04, microTexture: true, microKind: 'leather'
  });
  const matCloth = makeMat('mat_banner_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', side: THREE.DoubleSide
  });
  const matFoliage = makeMat('mat_grave_foliage', 'primary_surface', {
    color: pal.foliage, roughness: 0.82, metalness: 0.02
  });
  const matGem = makeMat('mat_rune_core', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.18,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_lantern_flame', 'emissive_core', {
    color: flameHex, roughness: 0.14, metalness: 0.05,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.24,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.55
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mossy_knight;
    const gHex = rHex(applied.accentColor, p.gem);
    const fHex = applied.colorway === 'cursed_obsidian' ? rHex(applied.accentColor, p.flame) : p.flame;
    if (matByName.mat_grave_soil) matByName.mat_grave_soil.color.set(p.soil);
    if (matByName.mat_grave_stone) matByName.mat_grave_stone.color.set(p.stone);
    if (matByName.mat_grave_stone_dark) matByName.mat_grave_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_sword_steel) matByName.mat_sword_steel.color.set(p.steel);
    if (matByName.mat_grave_iron) matByName.mat_grave_iron.color.set(p.iron);
    if (matByName.mat_grave_brass) matByName.mat_grave_brass.color.set(p.brass);
    if (matByName.mat_sword_leather) matByName.mat_sword_leather.color.set(p.leather);
    if (matByName.mat_banner_cloth) matByName.mat_banner_cloth.color.set(p.cloth);
    if (matByName.mat_grave_foliage) matByName.mat_grave_foliage.color.set(p.foliage);
    if (matByName.mat_rune_core) {
      matByName.mat_rune_core.color.set(gHex);
      setDayEmissive(matByName.mat_rune_core, gHex, 0.18);
      setNightEmissive(matByName.mat_rune_core, gHex, 1.45);
    }
    if (matByName.mat_lantern_flame) {
      matByName.mat_lantern_flame.color.set(fHex);
      setDayEmissive(matByName.mat_lantern_flame, fHex, 0.24);
      setNightEmissive(matByName.mat_lantern_flame, fHex, 1.55);
    }
  });

  // 1. Primary Massing: Ground Skirt, Earth Mound, Cairn Stones & Offering Slab
  const moundGroup = makeGroup('grave_mound_group');
  animGroup.add(moundGroup);

  const skirtGeo = makeLatheProfile([
    [0, 0],
    [L.rMound * 1.12, 0],
    [L.rMound * 1.06, 0.045 * S],
    [L.rMound * 0.92, 0.085 * S],
    [0, 0.085 * S]
  ], 18, [1.08, 1.0, 1.04], 38);
  const skirtMesh = markNamedPart(makeMesh('grave_earth_skirt', skirtGeo, matSoil));
  moundGroup.add(skirtMesh);
  skirtGeo.dispose();

  const moundGeo = makeSmoothBlob(L.rMound * 0.92, {
    wSeg: 14, hSeg: 10, amp: 0.06, freq: 2.6, scaleX: 1.08, scaleY: 0.44, scaleZ: 1.04, seed: 11
  });
  const moundMesh = markNamedPart(makeMesh('grave_earth_mound', moundGeo, matSoil));
  moundMesh.position.set(0, L.moundH * 0.42, -0.02 * S);
  moundGroup.add(moundMesh);
  moundGeo.dispose();

  const cairnSpecs = [
    [-0.46, 0.05, 0.20, 0.125, 0.09, 0.11],
    [-0.50, 0.05, -0.14, 0.135, 0.10, 0.12],
    [-0.24, 0.05, -0.50, 0.140, 0.11, 0.11],
    [0.24, 0.05, -0.48, 0.130, 0.10, 0.12],
    [0.50, 0.05, -0.12, 0.145, 0.11, 0.12],
    [0.44, 0.05, 0.24, 0.120, 0.085, 0.105],
    [0.02, 0.04, -0.56, 0.115, 0.09, 0.10]
  ];
  for (let i = 0; i < cairnSpecs.length; i++) {
    const [cx, cy, cz, rx, ry, rz] = cairnSpecs[i];
    const rockGeo = bakeConvexEdgeHighlight(makeFaceted(
      makeSmoothBlob(1.0, {
        wSeg: 7, hSeg: 6, amp: 0.14, freq: 2.2,
        scaleX: rx * S, scaleY: ry * S, scaleZ: rz * S, seed: 31 + i * 7
      })
    ));
    const rock = makeMesh(`cairn_stone_${i + 1}`, rockGeo, i % 2 === 0 ? matStone : matStoneDark);
    rock.position.set(cx * S, Math.max(ry * 0.52 * S, cy * S), cz * S);
    rock.rotation.set((rand() - 0.5) * 0.10, rand() * Math.PI * 2, (rand() - 0.5) * 0.10);
    moundGroup.add(rock);
    rockGeo.dispose();
  }

  const slabGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.slabW, L.slabH, L.slabD, 0.016 * S, 2, L.smoothVal, 0.94));
  const slabMesh = markNamedPart(makeMesh('grave_offering_slab', slabGeo, matStone));
  slabMesh.position.set(0.02 * S, L.slabH * 0.5, L.slabZ);
  moundGroup.add(slabMesh);
  slabGeo.dispose();

  const matSlabDecal = makeCanvasDecal('mat_slab_rune_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#4B5360';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = '#6A7586';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);
    ctx2d.fillStyle = '#4B5360';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('REQUIESCAT', w * 0.5, h * 0.5, w - 64);
  }, { width: 256, height: 128, roughness: 0.82, metalness: 0.04 });
  mountSurfaceDecal('offering_slab_inscription', slabMesh, matSlabDecal, [L.slabW * 0.78, L.slabD * 0.70], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: moundGroup
  });

  // 2. Weathered Headstone Stele (Asymmetric Rear Anchor with Back Detail)
  const steleCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.steleW + 0.09 * S, 0.09 * S, L.steleD + 0.08 * S, 0.018 * S, 2, L.smoothVal, 0.92));
  const steleCollar = makeMesh('headstone_base_collar', steleCollarGeo, matStoneDark);
  steleCollar.position.set(L.steleX, L.moundH * 0.58, L.steleZ);
  moundGroup.add(steleCollar);
  steleCollarGeo.dispose();

  const halfSteleW = L.steleW * 0.5;
  const stelePts = [
    [-halfSteleW, 0],
    [halfSteleW, 0],
    [halfSteleW * 0.94, L.steleH * 0.74],
    [halfSteleW * 0.62, L.steleH * 0.92],
    [0, L.steleH],
    [-halfSteleW * 0.62, L.steleH * 0.92],
    [-halfSteleW * 0.94, L.steleH * 0.74]
  ];
  const steleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stelePts, L.steleD, 0.018 * S, {
    axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
  }));
  const steleMesh = markNamedPart(makeMesh('grave_headstone', steleGeo, matStone));
  steleMesh.position.set(L.steleX, L.moundH * 0.52, L.steleZ);
  steleMesh.rotation.set(-0.07, 0.08, 0.03);
  moundGroup.add(steleMesh);
  steleGeo.dispose();

  const matSteleDecal = makeCanvasDecal('mat_headstone_crest_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3E4550';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(20, 22, w - 40, h - 44);
    ctx2d.fillStyle = '#4B5362';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 48);
    ctx2d.lineTo(w * 0.72, 72);
    ctx2d.lineTo(w * 0.66, 148);
    ctx2d.lineTo(w * 0.5, 178);
    ctx2d.lineTo(w * 0.34, 148);
    ctx2d.lineTo(w * 0.28, 72);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.strokeStyle = '#C9A258';
    ctx2d.lineWidth = 5;
    ctx2d.stroke();
    ctx2d.fillStyle = '#3A414D';
    for (let li = 0; li < 4; li++) {
      const ly = 216 + li * 30;
      const lw = li === 3 ? w * 0.36 : w * 0.58;
      ctx2d.fillRect((w - lw) * 0.5, ly, lw, 10);
    }
    ctx2d.fillStyle = '#3A414D';
    ctx2d.font = 'bold 22px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('VIGIL', w * 0.5, 360, w - 64);
  }, { width: 256, height: 384, roughness: 0.84, metalness: 0.04 });
  mountSurfaceDecal('headstone_front_epitaph', steleMesh, matSteleDecal, [L.steleW * 0.68, L.steleH * 0.62], {
    face: '+z',
    offsetUV: [0, -0.02 * S],
    surfaceOffset: 0.0045 * S,
    parent: steleMesh
  });

  // Back-3/4 relief detail on rear of headstone
  const backCrossVGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, L.steleH * 0.42, 0.022 * S, 0.006 * S, 1, 2.5));
  const backCrossHGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.042 * S, 0.022 * S, 0.006 * S, 1, 2.5));
  const backCrossV = makeMesh('headstone_back_cross_v', backCrossVGeo, matStoneDark);
  backCrossV.position.set(0, L.steleH * 0.50, -L.steleD * 0.5 - 0.008 * S);
  steleMesh.add(backCrossV);
  const backCrossH = makeMesh('headstone_back_cross_h', backCrossHGeo, matStoneDark);
  backCrossH.position.set(0, L.steleH * 0.58, -L.steleD * 0.5 - 0.010 * S);
  steleMesh.add(backCrossH);
  backCrossVGeo.dispose();
  backCrossHGeo.dispose();

  // 3. Hero Centerpiece: Planted Greatsword + Split Impact Stones
  const swordHost = makeGroup('planted_sword_group');
  swordHost.position.set(0.04 * S, 0, 0.06 * S);
  swordHost.rotation.set(0.08, -0.14, -0.05);
  animGroup.add(swordHost);

  const impactStoneGeoL = bakeConvexEdgeHighlight(makeFaceted(
    makeSmoothBlob(1.0, { wSeg: 6, hSeg: 5, amp: 0.16, freq: 2.5, scaleX: 0.11 * S, scaleY: 0.075 * S, scaleZ: 0.12 * S, seed: 88 })
  ));
  const impactStoneGeoR = bakeConvexEdgeHighlight(makeFaceted(
    makeSmoothBlob(1.0, { wSeg: 6, hSeg: 5, amp: 0.16, freq: 2.5, scaleX: 0.10 * S, scaleY: 0.068 * S, scaleZ: 0.11 * S, seed: 94 })
  ));
  const impactL = makeMesh('sword_impact_stone_l', impactStoneGeoL, matStone);
  impactL.position.set(-0.075 * S, L.swordBaseY + 0.02 * S, 0.01 * S);
  impactL.rotation.set(0.12, 0.25, 0.22);
  swordHost.add(impactL);
  const impactR = makeMesh('sword_impact_stone_r', impactStoneGeoR, matStoneDark);
  impactR.position.set(0.078 * S, L.swordBaseY + 0.015 * S, -0.015 * S);
  impactR.rotation.set(-0.10, -0.35, -0.24);
  swordHost.add(impactR);
  impactStoneGeoL.dispose();
  impactStoneGeoR.dispose();

  const bladeLen = L.exposedBladeH + L.buriedBladeH;
  const bladeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(bladeLen, 0.105 * S, 0.082 * S, 0.032 * S, 0.26));
  const bladeMesh = markNamedPart(makeMesh('sword_blade', bladeGeo, matSteel));
  bladeMesh.position.set(0, L.guardY, 0);
  bladeMesh.rotation.z = Math.PI;
  swordHost.add(bladeMesh);
  bladeGeo.dispose();

  const ricassoGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.095 * S, 0.042 * S, 0.008 * S, 2, 2.4));
  const ricassoMesh = markNamedPart(makeMesh('sword_ricasso', ricassoGeo, matIron));
  ricassoMesh.position.set(0, L.guardY - 0.055 * S, 0);
  swordHost.add(ricassoMesh);
  ricassoGeo.dispose();

  const fullerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.exposedBladeH * 0.62, 0.038 * S, 0.005 * S, 1, 2.4));
  const fullerMesh = makeMesh('sword_fuller_spine', fullerGeo, matIron);
  fullerMesh.position.set(0, L.guardY - 0.08 * S - L.exposedBladeH * 0.31, 0);
  swordHost.add(fullerMesh);
  fullerGeo.dispose();

  // Crossguard & Runic Core Pivot
  const halfGuardW = L.guardW * 0.5;
  const guardPts = [
    [-halfGuardW, 0.032 * S],
    [-halfGuardW * 0.62, 0.014 * S],
    [-0.075 * S, 0.038 * S],
    [0, 0.052 * S],
    [0.075 * S, 0.038 * S],
    [halfGuardW * 0.62, 0.014 * S],
    [halfGuardW, 0.032 * S],
    [halfGuardW * 0.92, -0.022 * S],
    [halfGuardW * 0.55, -0.028 * S],
    [0.068 * S, -0.044 * S],
    [0, -0.052 * S],
    [-0.068 * S, -0.044 * S],
    [-halfGuardW * 0.55, -0.028 * S],
    [-halfGuardW * 0.92, -0.022 * S]
  ];
  const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(guardPts, L.guardD, 0.010 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2
  }));
  const guardMesh = markNamedPart(makeMesh('sword_crossguard', guardGeo, matBrass));
  guardMesh.position.set(0, L.guardY, 0);
  swordHost.add(guardMesh);
  guardGeo.dispose();

  const quillionCapGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
  for (const [qTag, sx] of [['l', 1], ['r', -1]]) {
    const cap = makeMesh(`sword_quillion_cap_${qTag}`, quillionCapGeo, matIron);
    cap.position.set(sx * (halfGuardW + 0.012 * S), L.guardY + 0.006 * S, 0);
    cap.scale.set(1.15, 0.85, 0.90);
    swordHost.add(cap);
  }
  quillionCapGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', swordHost, [0, L.guardY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y']
  }));
  const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.030 * S, 0)));
  for (const [fTag, sz] of [['front', 1], ['back', -1]]) {
    const gem = makeMesh(`sword_core_gem_${fTag}`, coreGemGeo, matGem, false);
    gem.position.set(0, 0, sz * (L.guardD * 0.5 + 0.012 * S));
    gem.scale.set(0.85, 1.25, 0.55);
    corePivot.add(gem);
  }
  coreGemGeo.dispose();

  // Sculpted Leather Grip & Pommel (flipped upright so pommel crowns the planted sword)
  const gripRes = buildSculptedWeaponGrip(
    { grip: matLeather, metal: matBrass, hardware: matIron, gem: matGem },
    { scale: S, length: L.gripLen, radius: 0.028 * S, wrapStyle: 'leather_spiral', name: 'sword_hilt' }
  );
  gripRes.group.rotation.z = Math.PI;
  gripRes.group.position.set(0, L.guardY + gripRes.topY - 0.012 * S, 0);
  swordHost.add(gripRes.group);
  const pommelTopY = L.guardY + (gripRes.topY - gripRes.pommelBottomY);

  // 4. Optional Tattered Memorial Banner Cloth (Skinned flag_* Chain)
  if (hasBannerCloth) {
    const knotPts = [];
    const rKnot = 0.036 * S;
    for (let k = 0; k < 10; k++) {
      const ang = (k / 10) * Math.PI * 2;
      knotPts.push([
        halfGuardW * 0.52 + Math.sin(ang) * 0.014 * S,
        L.guardY + Math.cos(ang) * rKnot,
        Math.sin(ang) * rKnot
      ]);
    }
    const knotGeo = makeTaperedTube(knotPts, 0.018 * S, 16, 8, { closed: true, profile: 'strap' });
    const knotMesh = markNamedPart(makeMesh('banner_knot_wrap', knotGeo, matCloth));
    swordHost.add(knotMesh);
    knotGeo.dispose();

    const flagPivot = markNamedPart(makeBonePivot('flag_pivot', swordHost, [halfGuardW * 0.52, L.guardY - 0.018 * S, 0.022 * S], {
      role: 'banner_cloth',
      kind: 'skinned_bone',
      order: 'XYZ',
      axes: ['x', 'y', 'z'],
      limitsDeg: { x: [-25, 25], y: [-35, 35], z: [-25, 25] }
    }));
    const bannerH = Math.min(0.46 * S, L.exposedBladeH * 0.72);
    const bannerGeo = makeSubdividedSheet(0.11 * S, bannerH, 0.008 * S, {
      segX: 4, segY: 10,
      topWidthRatio: 0.72, bottomWidthRatio: 1.05,
      curveZ: 0.045 * S, slopeZ: 0.03 * S,
      pleatAmp: 0.012 * S, pleatCount: 2,
      centered: false
    });
    const flagRig = bindAutoSkinByAxis('memorial_banner_cloth', bannerGeo, matCloth, {
      boneCount: 3,
      bonePrefix: 'flag',
      axis: 'y',
      invert: true,
      pinRoot: true,
      parent: flagPivot,
      shadow: true
    });
    if (flagRig && flagRig.mesh) {
      flagRig.mesh.receiveShadow = false;
    }
    bannerGeo.dispose();
  }

  // 5. Optional Fallen Knight Memorial Gear (Helmet, Cracked Shield & Shrine Lantern)
  if (hasMemorialGear) {
    // 5a. Resting Knight Greathelm (right-front of mound)
    const helmGroup = makeGroup('memorial_helmet_group');
    helmGroup.position.set(0.32 * S, L.moundH * 0.56, 0.16 * S);
    helmGroup.rotation.set(0.16, -0.55, -0.24);
    animGroup.add(helmGroup);

    const rHelm = 0.115 * S;
    const helmDomeGeo = makeLatheProfile([
      [0, 0],
      [rHelm * 0.96, 0],
      [rHelm * 1.02, 0.04 * S],
      [rHelm * 1.00, 0.13 * S],
      [rHelm * 0.88, 0.19 * S],
      [rHelm * 0.45, 0.22 * S],
      [0, 0.23 * S]
    ], 14, [0.96, 1.0, 1.06], 34);
    const helmDome = markNamedPart(makeMesh('memorial_helmet_dome', helmDomeGeo, matSteel));
    helmGroup.add(helmDome);
    helmDomeGeo.dispose();

    const helmBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0.095 * S],
      [rHelm * 1.08, 0.095 * S],
      [rHelm * 1.08, 0.132 * S],
      [0, 0.132 * S]
    ], 14, [0.97, 1.0, 1.07], 30));
    const helmBand = makeMesh('memorial_helmet_visor_band', helmBandGeo, matBrass);
    helmGroup.add(helmBand);
    helmBandGeo.dispose();

    const helmCrossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.135 * S, 0.022 * S, 0.005 * S, 1, 2.5));
    const helmCross = makeMesh('memorial_helmet_face_bar', helmCrossGeo, matBrass);
    helmCross.position.set(0, 0.088 * S, rHelm * 1.06);
    helmGroup.add(helmCross);
    helmCrossGeo.dispose();

    // 5b. Propped Heater Shield (left side resting against headstone & mound)
    const shieldGroup = makeGroup('memorial_shield_group');
    shieldGroup.position.set(-0.34 * S, 0.21 * S, -0.02 * S);
    shieldGroup.rotation.set(-0.22, 0.62, 0.14);
    animGroup.add(shieldGroup);

    const shieldPts = [
      [-0.145 * S, 0.18 * S],
      [0.145 * S, 0.18 * S],
      [0.138 * S, -0.02 * S],
      [0.085 * S, -0.14 * S],
      [0, -0.21 * S],
      [-0.085 * S, -0.14 * S],
      [-0.138 * S, -0.02 * S]
    ];
    const shieldBodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.032 * S, 0.008 * S, {
      axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2
    }));
    const shieldMesh = markNamedPart(makeMesh('memorial_heater_shield', shieldBodyGeo, matIron));
    shieldGroup.add(shieldMesh);
    shieldBodyGeo.dispose();

    const shieldBossGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.052 * S, 0],
      [0.044 * S, 0.022 * S],
      [0, 0.036 * S]
    ], 12, null, 30));
    const shieldBoss = makeMesh('memorial_shield_boss', shieldBossGeo, matBrass);
    shieldBoss.rotation.x = Math.PI * 0.5;
    shieldBoss.position.set(0, 0.02 * S, 0.018 * S);
    shieldGroup.add(shieldBoss);
    shieldBossGeo.dispose();

    // 5c. Iron Shrine Candle Lantern (on front-right corner of offering slab)
    const lanternGroup = makeGroup('shrine_lantern_group');
    lanternGroup.position.set(0.24 * S, L.slabH - 0.004 * S, L.slabZ + 0.02 * S);
    lanternGroup.rotation.y = -0.35;
    animGroup.add(lanternGroup);

    const rLantern = 0.058 * S;
    const lanternBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(rLantern * 2.1, 0.032 * S, rLantern * 2.1, 0.006 * S, 1, 2.5));
    const lanternBase = markNamedPart(makeMesh('shrine_lantern_base', lanternBaseGeo, matIron));
    lanternBase.position.set(0, 0.016 * S, 0);
    lanternGroup.add(lanternBase);
    lanternBaseGeo.dispose();

    const lanternGlassGeo = makeRoundedBox(rLantern * 1.48, 0.118 * S, rLantern * 1.48, 0.010 * S, 1, 2.2);
    const lanternGlass = makeMesh('shrine_lantern_glass', lanternGlassGeo, matGlass, false);
    lanternGlass.position.set(0, 0.088 * S, 0);
    lanternGroup.add(lanternGlass);
    lanternGlassGeo.dispose();

    const flameGeo = makeLatheProfile([
      [0, 0],
      [0.018 * S, 0.012 * S],
      [0.015 * S, 0.036 * S],
      [0, 0.062 * S]
    ], 8);
    const flameMesh = makeMesh('shrine_lantern_flame', flameGeo, matFlame, false);
    flameMesh.position.set(0, 0.044 * S, 0);
    lanternGroup.add(flameMesh);
    flameGeo.dispose();

    for (const [ci, sx, sz] of [[1, -1, -1], [2, 1, -1], [3, 1, 1], [4, -1, 1]]) {
      makeStrutBetween(
        `shrine_lantern_post_${ci}`,
        [sx * rLantern * 0.84, 0.026 * S, sz * rLantern * 0.84],
        [sx * rLantern * 0.84, 0.152 * S, sz * rLantern * 0.84],
        0.008 * S, matIron, { embed: 0.008 * S, radialSeg: 6, parent: lanternGroup }
      );
    }

    const lanternCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [rLantern * 1.24, 0],
      [rLantern * 1.12, 0.024 * S],
      [rLantern * 0.54, 0.068 * S],
      [0.016 * S, 0.082 * S],
      [0, 0.086 * S]
    ], 8, null, 25));
    const lanternCap = makeMesh('shrine_lantern_cap', lanternCapGeo, matIron);
    lanternCap.position.set(0, 0.148 * S, 0);
    lanternGroup.add(lanternCap);
    lanternCapGeo.dispose();

    const lanternRingGeo = new THREE.TorusGeometry(0.024 * S, 0.005 * S, 6, 12);
    const lanternRing = makeMesh('shrine_lantern_ring', lanternRingGeo, matBrass);
    lanternRing.position.set(0, 0.244 * S, 0);
    lanternGroup.add(lanternRing);
    lanternRingGeo.dispose();
  }

  // 6. Tertiary Diorama Details: Moss Cushions & Ground Foliage Tufts
  const mossSpecs = [
    [-0.18, L.moundH * 0.72, -0.22, 0.11, 0.045, 0.09],
    [0.22, L.moundH * 0.60, -0.26, 0.095, 0.040, 0.085],
    [-0.26, L.moundH * 0.34, 0.32, 0.085, 0.036, 0.075]
  ];
  for (let mi = 0; mi < mossSpecs.length; mi++) {
    const [mx, my, mz, rx, ry, rz] = mossSpecs[mi];
    const mossGeo = makeSmoothBlob(1.0, {
      wSeg: 8, hSeg: 6, amp: 0.12, freq: 3.0,
      scaleX: rx * S, scaleY: ry * S, scaleZ: rz * S, seed: 52 + mi * 9
    });
    const moss = makeMesh(`grave_moss_patch_${mi + 1}`, mossGeo, matFoliage);
    moss.position.set(mx * S, my, mz * S);
    moundGroup.add(moss);
    mossGeo.dispose();
  }

  const tuftSpecs = [
    [-0.36, 0.01, 0.36, 0.11],
    [0.42, 0.01, 0.08, 0.12],
    [-0.44, 0.01, -0.32, 0.13],
    [0.34, 0.01, -0.38, 0.12]
  ];
  for (let ti = 0; ti < tuftSpecs.length; ti++) {
    const [tx, ty, tz, th] = tuftSpecs[ti];
    const tuft = makeGroundFoliageClump(`grave_grass_tuft_${ti + 1}`, matFoliage, {
      blades: 5, width: 0.028 * S, height: th * S, tiltDeg: 24, shadow: false
    });
    tuft.position.set(tx * S, ty * S, tz * S);
    tuft.rotation.y = rand() * Math.PI * 2;
    moundGroup.add(tuft);
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('top_stack', swordHost, [0, pommelTopY + 0.01 * S, 0], [0, 0, 0], {
    accepts: ['helmet', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-0.10 * S, L.slabH, L.slabZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', corePivot, [0, 0, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact']
  });

  addAutoCollider(moundGroup, {
    name: 'col_grave_mound',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(swordHost, {
    name: 'col_planted_sword',
    type: 'capsule',
    parentNode: swordHost,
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
    alignMode: 'bottom-only',
    rigMetrics: {}
  });
}