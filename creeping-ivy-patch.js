// Asset: creeping_ivy_patch | Pack: nature | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'creeping_ivy_patch',
  name: 'Creeping Ivy Patch',
  pack: 'nature',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'nature_scatter', 'customizable_colorway'],
  sceneTags: ['nature', 'foliage', 'ivy', 'plant', 'scatter', 'forest', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    center_anchor: 'Center socket of the patch for matching small insects or floating VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'lush_summer',
      options: ['lush_summer', 'autumn_amber', 'mossy_swamp']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    foliageSpread: {
      type: 'number',
      group: 'proportion',
      default: 0.95,
      min: 0.75,
      max: 1.25,
      step: 0.05
    },
    hasMicroFlowers: {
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
      min: 0.8,
      max: 1.2,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Lush Summer Ivy',
      values: { colorway: 'lush_summer', accentColor: '', foliageSpread: 0.95, hasMicroFlowers: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sprout',
      values: { colorway: 'lush_summer', accentColor: '', foliageSpread: 0.75, hasMicroFlowers: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Overgrown Canopy Patch',
      values: { colorway: 'mossy_swamp', accentColor: '', foliageSpread: 1.25, hasMicroFlowers: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Bioluminescent Bloom',
      values: { colorway: 'mossy_swamp', accentColor: '#00E5FF', foliageSpread: 1.00, hasMicroFlowers: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Golden Autumn Patch',
      values: { colorway: 'autumn_amber', accentColor: '#FF9E2C', foliageSpread: 1.10, hasMicroFlowers: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'mossy_forest_boulder',
    'stylized_shroom_cluster',
    'ancient_stone_ruin_pillar',
    'hollow_log_decayed'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    makeMat, makeMesh, makeRoundedBox, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['lush_summer', 'autumn_amber', 'mossy_swamp'], 'lush_summer');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const foliageSpread = clamp(options.foliageSpread, 0.75, 1.25, 0.95);
  const hasMicroFlowers = options.hasMicroFlowers !== undefined ? Boolean(options.hasMicroFlowers) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.2, 1.0);

  setAppliedOptions({
    colorway, accentColor, foliageSpread, hasMicroFlowers, nightMode, scale: scaleVal
  });

  const PALETTES = {
    lush_summer: { leaf: '#449C38', stem: '#5C4033', soil: '#3E2723', flower: '#FF8A80', glow: '#FFD54F' },
    autumn_amber: { leaf: '#D47A22', stem: '#4E2E1D', soil: '#2D1E18', flower: '#FFF59D', glow: '#FF9E2C' },
    mossy_swamp: { leaf: '#2E6640', stem: '#323E2A', soil: '#1E251C', flower: '#B2EBF2', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.lush_summer;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const spread = foliageSpread * S;
  const plinthW = 1.0 * spread;
  const plinthH = 0.08 * S;
  const plinthD = 1.0 * spread;
  
  const L = strictLayout({ S, spread, plinthW, plinthH, plinthD });

  const matSoil = makeMat('mat_ivy_soil', 'stone_mineral', { color: pal.soil, roughness: 0.92, metalness: 0.02 });
  const matStem = makeMat('mat_ivy_stem', 'wood_natural', { color: pal.stem, roughness: 0.82, metalness: 0.05 });
  const matLeaf = makeMat('mat_ivy_leaf', 'primary_surface', { color: pal.leaf, roughness: 0.45, metalness: 0.03, surfaceFinish: 'satin' });
  const matFlower = makeMat('mat_ivy_flower', 'primary_surface', { color: pal.flower, roughness: 0.55, metalness: 0.02 });
  const matGlow = makeMat('mat_ivy_glow', 'emissive_core', {
    color: glowHex, roughness: 0.15, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.15,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.lush_summer;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_ivy_soil) matByName.mat_ivy_soil.color.set(p.soil);
    if (matByName.mat_ivy_stem) matByName.mat_ivy_stem.color.set(p.stem);
    if (matByName.mat_ivy_leaf) matByName.mat_ivy_leaf.color.set(p.leaf);
    if (matByName.mat_ivy_flower) matByName.mat_ivy_flower.color.set(p.flower);
    if (matByName.mat_ivy_glow) {
      matByName.mat_ivy_glow.color.set(gHex);
      setDayEmissive(matByName.mat_ivy_glow, gHex, 0.15);
      setNightEmissive(matByName.mat_ivy_glow, gHex, 1.45);
    }
  });

  // Plinth Dasar Tanah / Mound Bulat Diorama
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.04 * S, 1, 2.5, { taper: 0.92 }));
  const plinthMesh = markNamedPart(makeMesh('ivy_plinth', plinthGeo, matSoil));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // Decal Urat Daun (Leaf Vein) untuk meningkatkan perincian
  const leafDecalMat = makeCanvasDecal('mat_leaf_vein_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.9);
    ctx2d.lineTo(w * 0.5, h * 0.1);
    ctx2d.stroke();
    // Cabang urat daun
    ctx2d.lineWidth = 2;
    for (const [y, dx, dy] of [[0.7, -0.3, -0.15], [0.7, 0.3, -0.15], [0.5, -0.25, -0.1], [0.5, 0.25, -0.1]]) {
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * y);
      ctx2d.lineTo(w * (0.5 + dx), h * (y + dy));
      ctx2d.stroke();
    }
  }, { width: 128, height: 128, roughness: 0.5, transparent: true });

  // Struktur Batang Menjalar Utama (Ivy Vine Trunks)
  const stemPathA = [
    [-0.38 * L.spread, L.plinthH - 0.01 * S, -0.32 * L.spread],
    [-0.15 * L.spread, L.plinthH + 0.03 * S, -0.12 * L.spread],
    [0.10 * L.spread, L.plinthH + 0.05 * S, 0.08 * L.spread],
    [0.35 * L.spread, L.plinthH + 0.02 * S, 0.28 * L.spread]
  ];
  const stemGeoA = makeTaperedTube(stemPathA, [0.016 * S, 0.012 * S, 0.009 * S, 0.006 * S], 8, 6);
  const stemMeshA = markNamedPart(makeMesh('ivy_stem_a', stemGeoA, matStem));
  animGroup.add(stemMeshA);
  stemGeoA.dispose();

  const stemPathB = [
    [-0.28 * L.spread, L.plinthH - 0.01 * S, 0.35 * L.spread],
    [-0.05 * L.spread, L.plinthH + 0.04 * S, 0.12 * L.spread],
    [0.18 * L.spread, L.plinthH + 0.03 * S, -0.18 * L.spread],
    [0.32 * L.spread, L.plinthH + 0.01 * S, -0.38 * L.spread]
  ];
  const stemGeoB = makeTaperedTube(stemPathB, [0.014 * S, 0.011 * S, 0.008 * S, 0.005 * S], 8, 6);
  const stemMeshB = markNamedPart(makeMesh('ivy_stem_b', stemGeoB, matStem));
  animGroup.add(stemMeshB);
  stemGeoB.dispose();

  // Daun Ivy (3-tier Big, Medium, Small massing)
  const leafGeoBig = makeSmoothBlob(0.082 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleX: 1.25, scaleY: 0.22, scaleZ: 1.1, seed: 12 });
  const leafGeoMid = makeSmoothBlob(0.062 * S, { wSeg: 8, hSeg: 6, amp: 0.015, scaleX: 1.25, scaleY: 0.22, scaleZ: 1.1, seed: 13 });
  const leafGeoSmall = makeSmoothBlob(0.045 * S, { wSeg: 8, hSeg: 6, amp: 0.01, scaleX: 1.25, scaleY: 0.22, scaleZ: 1.1, seed: 14 });

  // Penempatan Daun secara Asimetrik dan Rawak Terkawal
  const leafData = [
    // Daun Besar
    { name: 'leaf_b1', geo: leafGeoBig, pos: [-0.18, 0.04, -0.14], rot: [0.15, 0.42, 0.22] },
    { name: 'leaf_b2', geo: leafGeoBig, pos: [0.12, 0.05, 0.10], rot: [-0.12, -0.32, -0.18] },
    { name: 'leaf_b3', geo: leafGeoBig, pos: [-0.08, 0.04, 0.14], rot: [0.22, 1.22, -0.12] },
    { name: 'leaf_b4', geo: leafGeoBig, pos: [0.18, 0.04, -0.16], rot: [-0.18, -1.02, 0.15] },
    // Daun Sederhana
    { name: 'leaf_m1', geo: leafGeoMid, pos: [-0.32, 0.02, -0.28], rot: [0.10, 0.22, 0.12] },
    { name: 'leaf_m2', geo: leafGeoMid, pos: [0.28, 0.03, 0.22], rot: [-0.08, -0.18, -0.10] },
    { name: 'leaf_m3', geo: leafGeoMid, pos: [-0.22, 0.03, 0.28], rot: [0.12, 0.88, -0.08] },
    { name: 'leaf_m4', geo: leafGeoMid, pos: [0.26, 0.02, -0.32], rot: [-0.14, -0.88, 0.12] },
    { name: 'leaf_m5', geo: leafGeoMid, pos: [0.02, 0.06, 0.02], rot: [0.05, 0.52, -0.05] },
    // Daun Kecil
    { name: 'leaf_s1', geo: leafGeoSmall, pos: [-0.42, 0.01, -0.36], rot: [0.08, 0.12, 0.05] },
    { name: 'leaf_s2', geo: leafGeoSmall, pos: [0.38, 0.01, 0.34], rot: [-0.05, -0.12, -0.08] },
    { name: 'leaf_s3', geo: leafGeoSmall, pos: [-0.34, 0.01, 0.38], rot: [0.10, 0.62, -0.05] },
    { name: 'leaf_s4', geo: leafGeoSmall, pos: [0.36, 0.01, -0.42], rot: [-0.10, -0.62, 0.08] }
  ];

  leafData.forEach((ld, idx) => {
    const leaf = makeMesh(ld.name, ld.geo, matLeaf);
    const px = ld.pos[0] * L.spread;
    const py = L.plinthH + ld.pos[1] * S;
    const pz = ld.pos[2] * L.spread;
    leaf.position.set(px, py, pz);
    leaf.rotation.set(ld.rot[0], ld.rot[1], ld.rot[2]);
    animGroup.add(leaf);

    // Tampalkan Decal urat daun ke atas permukaan daun
    const sizeFactor = ld.geo === leafGeoBig ? 0.15 : (ld.geo === leafGeoMid ? 0.11 : 0.08);
    mountSurfaceDecal(`decal_${ld.name}`, leaf, leafDecalMat, [sizeFactor * S, sizeFactor * S], {
      face: '+y',
      surfaceOffset: 0.002 * S,
      parent: animGroup
    });
  });

  leafGeoBig.dispose();
  leafGeoMid.dispose();
  leafGeoSmall.dispose();

  // Bunga Bioluminescent Mikro / Cendawan Hiasan (Pilihan Struktur)
  if (hasMicroFlowers) {
    const flowerGeo = makeSmoothBlob(0.024 * S, { wSeg: 6, hSeg: 6, amp: 0.005, scaleX: 1.0, scaleY: 1.3, scaleZ: 1.0 });
    const stemGeo = makeTaperedTube([[0, 0, 0], [0, 0.04 * S, 0]], 0.006 * S, 4, 4);

    const flowerPositions = [
      { name: 'fl_1', pos: [-0.12 * L.spread, L.plinthH, -0.08 * L.spread], rot: [0.15, 0.3, -0.1] },
      { name: 'fl_2', pos: [0.15 * L.spread, L.plinthH, 0.14 * L.spread], rot: [-0.1, -0.4, 0.12] },
      { name: 'fl_3', pos: [0.04 * L.spread, L.plinthH, -0.22 * L.spread], rot: [0.2, -0.1, 0.15] }
    ];

    flowerPositions.forEach((fp) => {
      const flGroup = makeGroup(`grp_${fp.name}`);
      flGroup.position.set(fp.pos[0], fp.pos[1], fp.pos[2]);
      flGroup.rotation.set(fp.rot[0], fp.rot[1], fp.rot[2]);

      // Batang Bunga
      const flStem = makeMesh(`stem_${fp.name}`, stemGeo, matStem);
      flStem.position.set(0, 0.02 * S, 0);
      flGroup.add(flStem);

      // Kelopak Bunga (Emissive Glow Core)
      const flPetal = makeMesh(`petal_${fp.name}`, flowerGeo, matGlow);
      flPetal.position.set(0, 0.04 * S, 0);
      flGroup.add(flPetal);

      // Kelopak Luar Pelindung
      const flShieldGeo = makeSmoothBlob(0.028 * S, { wSeg: 5, hSeg: 4, amp: 0.003, scaleY: 0.4 });
      const flShield = makeMesh(`shield_${fp.name}`, flShieldGeo, matFlower);
      flShield.position.set(0, 0.032 * S, 0);
      flGroup.add(flShield);
      flShieldGeo.dispose();

      animGroup.add(flGroup);
    });

    flowerGeo.dispose();
    stemGeo.dispose();
  }

  // Integrasi Sockets untuk VFX dan Makhluk Kecil (cth: Serangga Hutan)
  addSocket('center_anchor', animGroup, [0, L.plinthH + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status', 'character_npc']
  });

  // Collider Autonomi untuk Interaksi Fizikal
  addAutoCollider(animGroup, {
    name: 'col_ivy_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'foliage'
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