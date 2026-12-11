// Asset: wooden_mortar_pestle | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Artisan hollow lathe mortar + zeroed pestle pivot
export const meta = {
  id: 'wooden_mortar_pestle',
  name: 'Wooden Mortar & Pestle',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_surface', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['crafting', 'alchemy', 'kitchen', 'apothecary', 'wood', 'mortar', 'pestle', 'herbs'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside mortar grinding bowl for crushed herbs, powders, or alchemical VFX',
    top_stack: 'Rim-level anchor for stacking lids or small crafting reagents',
    pestle_grip: 'Ergonomic upper handle grip on the wooden pestle'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_walnut',
      options: ['warm_walnut', 'olive_apothecary', 'charred_ebony']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bowlRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.17,
      min: 0.13,
      max: 0.22,
      step: 0.01
    },
    hasBrassHoops: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasHerbContents: {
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
      min: 0.6,
      max: 1.5,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Artisan Walnut Apothecary',
      values: { colorway: 'warm_walnut', accentColor: '', bowlRadius: 0.17, hasBrassHoops: true, hasHerbContents: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Simple Carved Bowl',
      values: { colorway: 'olive_apothecary', accentColor: '', bowlRadius: 0.13, hasBrassHoops: false, hasHerbContents: false, nightMode: false, scale: 0.7 }
    },
    grand_max: {
      label: 'Grand Alchemist Mortar',
      values: { colorway: 'warm_walnut', accentColor: '#FF9E2C', bowlRadius: 0.22, hasBrassHoops: true, hasHerbContents: true, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'Glowing Essence Mortar',
      values: { colorway: 'charred_ebony', accentColor: '#00E5FF', bowlRadius: 0.18, hasBrassHoops: true, hasHerbContents: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Rustic Herb Bowl',
      values: { colorway: 'olive_apothecary', accentColor: '#56A846', bowlRadius: 0.20, hasBrassHoops: false, hasHerbContents: true, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'apothecary_herb_bundle',
    'glass_alchemy_vial_rack',
    'wooden_spice_scoop',
    'iron_cauldron_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_walnut', 'olive_apothecary', 'charred_ebony'], 'warm_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bowlRadius = clamp(options.bowlRadius, 0.13, 0.22, 0.17);
  const hasBrassHoops = options.hasBrassHoops !== undefined ? Boolean(options.hasBrassHoops) : true;
  const hasHerbContents = options.hasHerbContents !== undefined ? Boolean(options.hasHerbContents) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.6, 1.5, 1.0);

  setAppliedOptions({
    colorway, accentColor, bowlRadius, hasBrassHoops, hasHerbContents, nightMode, scale: scaleVal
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
    warm_walnut:      { wood: '#8D5A34', woodDark: '#5C381E', woodInner: '#A87449', brass: '#D4A24C', iron: '#3E4550', herb: '#4F8A42', leaf: '#5FA84D', essence: '#FF9E2C' },
    olive_apothecary: { wood: '#A67C4E', woodDark: '#6E4F2C', woodInner: '#BF9566', brass: '#C99746', iron: '#444A52', herb: '#3F7D4A', leaf: '#58A35C', essence: '#56E39F' },
    charred_ebony:    { wood: '#4A3A32', woodDark: '#2E231E', woodInner: '#634E43', brass: '#C49A52', iron: '#2F353F', herb: '#386B58', leaf: '#4D8E74', essence: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_walnut;
  const essenceHex = resolveHex(accentColor, pal.essence);

  const S = scaleVal;
  const rBowl = bowlRadius * S;
  const bowlH = rBowl * 1.12;
  const footH = bowlH * 0.18;
  const rFoot = rBowl * 0.74;
  const rWaist = rBowl * 0.68;
  const rBelly = rBowl * 1.02;
  const bellyY = bowlH * 0.56;
  const rLipOuter = rBowl * 0.96;
  const wallT = rBowl * 0.19;
  const rInnerTop = rLipOuter - wallT;
  const rInnerMid = rInnerTop * 0.80;
  const cavityFloorY = bowlH * 0.26;
  const pestleLen = rBowl * 1.98;
  const rPestleHead = rBowl * 0.23;
  const rPestleWaist = rBowl * 0.125;
  const rPestlePommel = rBowl * 0.175;
  const rMedallion = rBowl * 0.24;

  const L = strictLayout({
    S, rBowl, bowlH, footH, rFoot, rWaist, rBelly, bellyY, rLipOuter, wallT,
    rInnerTop, rInnerMid, cavityFloorY, pestleLen, rPestleHead, rPestleWaist,
    rPestlePommel, rMedallion, hasBrassHoops, hasHerbContents
  });

  const matWood = makeMat('mat_mortar_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_mortar_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matWoodInner = makeMat('mat_mortar_wood_inner', 'wood_natural', {
    color: pal.woodInner, roughness: 0.84, metalness: 0.01,
    microTexture: true, microKind: 'wood'
  });
  const matBrass = makeMat('mat_mortar_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_mortar_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matHerb = makeMat('mat_mortar_herb', 'cloth_accent', {
    color: pal.herb, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'bark'
  });
  const matLeaf = makeMat('mat_mortar_leaf', 'cloth_accent', {
    color: pal.leaf, roughness: 0.64, metalness: 0.0
  });
  const matEssence = makeMat('mat_mortar_essence', 'emissive_core', {
    color: essenceHex, roughness: 0.12, metalness: 0.14,
    emissive: essenceHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: essenceHex, dayEmissiveIntensity: 0.16,
    nightEmissive: essenceHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matCrestDecal = makeCanvasDecal('mat_mortar_crest_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2414';
    ctx2d.fillRect(0, 0, w, h);
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.42;
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#F2C96B';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.84, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E6B84C';
    ctx2d.beginPath();
    ctx2d.ellipse(cx, cy + rad * 0.18, rad * 0.42, rad * 0.24, 0, 0, Math.PI);
    ctx2d.fill();
    ctx2d.fillRect(cx - rad * 0.34, cy + rad * 0.38, rad * 0.68, rad * 0.10);
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 14;
    ctx2d.lineCap = 'round';
    ctx2d.beginPath();
    ctx2d.moveTo(cx + rad * 0.02, cy + rad * 0.14);
    ctx2d.lineTo(cx + rad * 0.28, cy - rad * 0.44);
    ctx2d.stroke();
    ctx2d.fillStyle = '#6CC264';
    ctx2d.beginPath();
    ctx2d.ellipse(cx - rad * 0.20, cy - rad * 0.12, rad * 0.16, rad * 0.08, -0.6, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.22,
    dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
    nightEmissive: essenceHex, nightEmissiveIntensity: 0.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_walnut;
    const eHex = rHex(applied.accentColor, p.essence);
    if (matByName.mat_mortar_wood) matByName.mat_mortar_wood.color.set(p.wood);
    if (matByName.mat_mortar_wood_dark) matByName.mat_mortar_wood_dark.color.set(p.woodDark);
    if (matByName.mat_mortar_wood_inner) matByName.mat_mortar_wood_inner.color.set(p.woodInner);
    if (matByName.mat_mortar_brass) matByName.mat_mortar_brass.color.set(p.brass);
    if (matByName.mat_mortar_iron) matByName.mat_mortar_iron.color.set(p.iron);
    if (matByName.mat_mortar_herb) matByName.mat_mortar_herb.color.set(p.herb);
    if (matByName.mat_mortar_leaf) matByName.mat_mortar_leaf.color.set(p.leaf);
    if (matByName.mat_mortar_essence) {
      matByName.mat_mortar_essence.color.set(eHex);
      setDayEmissive(matByName.mat_mortar_essence, eHex, 0.16);
      setNightEmissive(matByName.mat_mortar_essence, eHex, 1.35);
    }
    if (matByName.mat_mortar_crest_decal) {
      setDayEmissive(matByName.mat_mortar_crest_decal, '#000000', 0.0);
      setNightEmissive(matByName.mat_mortar_crest_decal, eHex, 0.45);
    }
  });

  const segLathe = lodSeg(28, 16);
  const mortarProfile = [
    [0, 0],
    [L.rFoot * 0.94, 0],
    [L.rFoot, L.footH * 0.35],
    [L.rFoot * 0.96, L.footH * 0.72],
    [L.rWaist, L.footH],
    [L.rBowl * 0.86, L.bowlH * 0.30],
    [L.rBelly, L.bellyY],
    [L.rBowl * 0.99, L.bowlH * 0.78],
    [L.rLipOuter, L.bowlH * 0.94],
    [L.rLipOuter * 0.985, L.bowlH],
    [L.rLipOuter - L.wallT * 0.48, L.bowlH + 0.008 * S],
    [L.rInnerTop, L.bowlH * 0.97],
    [L.rInnerTop * 0.94, L.bowlH * 0.76],
    [L.rInnerMid, L.bowlH * 0.48],
    [L.rInnerMid * 0.56, L.cavityFloorY + 0.012 * S],
    [0, L.cavityFloorY]
  ];
  const bowlGeo = makeLatheProfile(mortarProfile, segLathe, null, 42);
  const bowlMesh = markNamedPart(makeMesh('mortar_bowl', bowlGeo, matWood));
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  const footRingGeo = makeLatheProfile([
    [0, 0.001 * S],
    [L.rFoot * 1.03, 0.001 * S],
    [L.rFoot * 1.04, L.footH * 0.42],
    [L.rFoot * 0.96, L.footH * 0.62],
    [0, L.footH * 0.62]
  ], segLathe, null, 35);
  const footRing = markNamedPart(makeMesh('mortar_foot_collar', footRingGeo, matWoodDark));
  animGroup.add(footRing);
  footRingGeo.dispose();

  const rimGeo = new THREE.TorusGeometry(L.rLipOuter - L.wallT * 0.48, L.wallT * 0.46, 10, segLathe);
  const rimMesh = markNamedPart(makeMesh('mortar_rim_lip', rimGeo, matWoodDark));
  rimMesh.rotation.x = Math.PI * 0.5;
  rimMesh.position.set(0, L.bowlH * 0.985, 0);
  animGroup.add(rimMesh);
  rimGeo.dispose();

  const linerGeo = makeLatheProfile([
    [0, L.cavityFloorY - 0.003 * S],
    [L.rInnerMid * 0.58, L.cavityFloorY + 0.009 * S],
    [L.rInnerMid * 0.82, L.cavityFloorY + 0.024 * S],
    [L.rInnerMid * 0.78, L.cavityFloorY + 0.028 * S],
    [L.rInnerMid * 0.52, L.cavityFloorY + 0.013 * S],
    [0, L.cavityFloorY + 0.003 * S]
  ], lodSeg(20, 12), null, 38);
  const linerMesh = makeMesh('mortar_inner_liner', linerGeo, matWoodInner);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, L.bowlH * 0.44, 0.022 * S, 0.006 * S, 2, 2.35, 1.06));
  const ribCount = 8;
  for (let i = 0; i < ribCount; i++) {
    const ang = (i + 0.5) * (Math.PI * 2 / ribCount);
    const rx = Math.sin(ang) * (L.rBelly - 0.006 * S);
    const rz = Math.cos(ang) * (L.rBelly - 0.006 * S);
    const rib = makeMesh(`mortar_carved_rib_${i + 1}`, ribGeo, matWoodDark);
    rib.position.set(rx, L.bellyY, rz);
    rib.rotation.y = ang;
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const lugPts = [
    [-0.022 * S, 0.026 * S], [0.022 * S, 0.026 * S],
    [0.030 * S, -0.006 * S], [0.018 * S, -0.028 * S],
    [-0.018 * S, -0.028 * S], [-0.030 * S, -0.006 * S]
  ];
  const lugGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lugPts, 0.036 * S, 0.006 * S, {
    axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
  }));
  for (const sx of [-1, 1]) {
    const lug = markNamedPart(makeMesh(`mortar_grip_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matWoodDark));
    lug.position.set(sx * (L.rBelly + 0.002 * S), L.bowlH * 0.68, 0);
    animGroup.add(lug);
  }
  lugGeo.dispose();

  const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.008 * S],
    [L.rMedallion, -0.008 * S],
    [L.rMedallion * 1.04, 0.002 * S],
    [L.rMedallion * 0.94, 0.012 * S],
    [0, 0.012 * S]
  ], lodSeg(18, 12), null, 35));
  const frontMed = markNamedPart(makeMesh('mortar_front_medallion', medGeo, L.hasBrassHoops ? matBrass : matWoodDark));
  frontMed.rotation.x = Math.PI * 0.5;
  frontMed.position.set(0, L.bellyY + 0.006 * S, L.rBelly - 0.002 * S);
  animGroup.add(frontMed);

  const backStamp = makeMesh('mortar_back_stamp', medGeo, matWoodDark);
  backStamp.rotation.x = -Math.PI * 0.5;
  backStamp.scale.set(0.76, 0.76, 0.76);
  backStamp.position.set(0, L.bellyY + 0.004 * S, -(L.rBelly - 0.003 * S));
  animGroup.add(backStamp);
  medGeo.dispose();

  mountSurfaceDecal('mortar_front_crest_decal', frontMed, matCrestDecal, [L.rMedallion * 1.68, L.rMedallion * 1.68], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  if (L.hasBrassHoops) {
    const hoopConfigs = [
      { name: 'mortar_hoop_lower', y: L.bowlH * 0.34, rOuter: L.rBowl * 0.925, h: 0.022 * S },
      { name: 'mortar_hoop_upper', y: L.bowlH * 0.80, rOuter: L.rBowl * 1.002, h: 0.024 * S }
    ];
    const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
    for (const [hIdx, hc] of hoopConfigs.entries()) {
      const hoopGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [hc.rOuter - 0.014 * S, -hc.h * 0.5],
        [hc.rOuter, -hc.h * 0.5],
        [hc.rOuter + 0.005 * S, -hc.h * 0.32],
        [hc.rOuter + 0.005 * S, hc.h * 0.32],
        [hc.rOuter, hc.h * 0.5],
        [hc.rOuter - 0.014 * S, hc.h * 0.5],
        [hc.rOuter - 0.014 * S, -hc.h * 0.5]
      ], segLathe, null, 30));
      const hoopMesh = markNamedPart(makeMesh(hc.name, hoopGeo, matBrass));
      hoopMesh.position.set(0, hc.y, 0);
      animGroup.add(hoopMesh);
      hoopGeo.dispose();

      for (let ri = 0; ri < 4; ri++) {
        const ang = (ri * Math.PI * 0.5) + (hIdx === 0 ? Math.PI * 0.25 : Math.PI * 0.125);
        const rRivet = hc.rOuter + 0.0045 * S;
        const rivet = makeMesh(`mortar_hoop_${hIdx + 1}_rivet_${ri + 1}`, rivetGeo, matBrass);
        rivet.position.set(Math.sin(ang) * rRivet, hc.y, Math.cos(ang) * rRivet);
        animGroup.add(rivet);
      }
    }
    rivetGeo.dispose();

    const dropRingGeo = new THREE.TorusGeometry(0.026 * S, 0.0065 * S, 8, 16);
    for (const sx of [-1, 1]) {
      const ring = markNamedPart(makeMesh(`mortar_handle_ring_${sx > 0 ? 'l' : 'r'}`, dropRingGeo, matIron));
      ring.rotation.y = Math.PI * 0.5;
      ring.rotation.z = sx * 0.14;
      ring.position.set(sx * (L.rBelly + 0.022 * S), L.bowlH * 0.58, 0);
      animGroup.add(ring);
    }
    dropRingGeo.dispose();
  }

  if (L.hasHerbContents) {
    const moundGeo = makeSmoothBlob(L.rInnerMid * 0.78, {
      wSeg: 14, hSeg: 10, amp: 0.10, freq: 3.4, scaleX: 1.0, scaleY: 0.44, scaleZ: 0.96, seed: 19
    });
    const mound = markNamedPart(makeMesh('mortar_herb_mound', moundGeo, matHerb));
    mound.position.set(-0.006 * S, L.cavityFloorY + L.rInnerMid * 0.22, 0.005 * S);
    animGroup.add(mound);
    moundGeo.dispose();

    const leafPts = [
      [0, 0], [0.014 * S, 0.016 * S], [0.018 * S, 0.040 * S],
      [0, 0.062 * S], [-0.018 * S, 0.040 * S], [-0.014 * S, 0.016 * S]
    ];
    const leafGeo = makeBeveledExtrude(leafPts, 0.004 * S, 0.0015 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 });
    const leafPlacements = [
      { pos: [-L.rInnerTop * 0.52, L.cavityFloorY + 0.036 * S, 0.032 * S], rot: [-0.85, 0.45, 0.35], sc: 1.05 },
      { pos: [-L.rInnerTop * 0.68, L.bowlH * 0.96, 0.044 * S], rot: [-1.18, 0.62, 0.48], sc: 1.15 },
      { pos: [0.032 * S, L.cavityFloorY + 0.034 * S, -0.038 * S], rot: [0.78, -0.52, -0.25], sc: 0.92 },
      { pos: [-0.022 * S, L.cavityFloorY + 0.038 * S, -0.046 * S], rot: [0.92, 0.38, 0.22], sc: 0.88 },
      { pos: [0.018 * S, L.cavityFloorY + 0.035 * S, 0.045 * S], rot: [-0.74, -0.28, -0.32], sc: 0.95 }
    ];
    for (const [li, lp] of leafPlacements.entries()) {
      const leaf = makeMesh(`mortar_herb_leaf_${li + 1}`, leafGeo, matLeaf);
      leaf.position.set(lp.pos[0], lp.pos[1], lp.pos[2]);
      leaf.rotation.set(lp.rot[0] + (rand() - 0.5) * 0.08, lp.rot[1], lp.rot[2]);
      leaf.scale.setScalar(lp.sc);
      animGroup.add(leaf);
    }
    leafGeo.dispose();

    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));
    const crystalOffsets = [
      [-0.032 * S, 0.036 * S, 0.024 * S, 1.05],
      [0.024 * S, 0.034 * S, 0.030 * S, 0.85],
      [-0.016 * S, 0.038 * S, -0.028 * S, 0.95],
      [0.034 * S, 0.031 * S, -0.014 * S, 0.78]
    ];
    for (const [ci, co] of crystalOffsets.entries()) {
      const shard = makeMesh(`mortar_essence_crystal_${ci + 1}`, crystalGeo, matEssence, false);
      shard.position.set(co[0], L.cavityFloorY + co[1], co[2]);
      shard.rotation.set(0.4 * ci, 0.9 * ci, 0.3 * ci);
      shard.scale.set(co[3], co[3] * 1.25, co[3]);
      animGroup.add(shard);
    }
    crystalGeo.dispose();

    const crumbGeo = makeSmoothBlob(0.0085 * S, { wSeg: 8, hSeg: 6, amp: 0.16, freq: 2.8, seed: 31 });
    for (let pi = 0; pi < 4; pi++) {
      const ang = pi * 1.55 + 0.4;
      const dist = L.rInnerMid * (0.28 + 0.16 * (pi % 2));
      const crumb = makeMesh(`mortar_spice_crumb_${pi + 1}`, crumbGeo, matWoodDark);
      crumb.position.set(Math.cos(ang) * dist, L.cavityFloorY + 0.034 * S, Math.sin(ang) * dist);
      animGroup.add(crumb);
    }
    crumbGeo.dispose();
  }

  const pestlePivot = markNamedPart(mountPivotAtLocal(
    'pestle_pivot',
    animGroup,
    [0.012 * S, L.cavityFloorY + L.rPestleHead * 0.78, -0.008 * S],
    {
      role: 'grinding_pestle',
      kind: 'rigid_pivot',
      order: 'YXZ',
      axes: ['x', 'y', 'z'],
      limitsDeg: { x: [-26, 26], y: [-180, 180], z: [-26, 26] }
    }
  ));
  const pestleOffset = makeOffsetGroup(pestlePivot, 'pestle_rest_offset', {
    rot: [0.16, 0.32, -0.44]
  });

  const pestleProfile = [
    [0, -L.rPestleHead * 0.78],
    [L.rPestleHead * 0.68, -L.rPestleHead * 0.68],
    [L.rPestleHead, -L.rPestleHead * 0.20],
    [L.rPestleHead * 0.94, L.pestleLen * 0.12],
    [L.rPestleWaist * 1.18, L.pestleLen * 0.34],
    [L.rPestleWaist, L.pestleLen * 0.50],
    [L.rPestlePommel * 0.88, L.pestleLen * 0.76],
    [L.rPestlePommel, L.pestleLen * 0.88],
    [L.rPestlePommel * 0.72, L.pestleLen * 0.97],
    [0, L.pestleLen]
  ];
  const pestleGeo = makeLatheProfile(pestleProfile, lodSeg(22, 14), null, 40);
  const pestleMesh = markNamedPart(makeMesh('pestle_shaft', pestleGeo, matWood));
  pestleOffset.add(pestleMesh);
  pestleGeo.dispose();

  const collarGeo = new THREE.TorusGeometry(L.rPestleWaist * 1.06, 0.0055 * S, 8, lodSeg(18, 12));
  const collarMesh = markNamedPart(makeMesh('pestle_collar_ring', collarGeo, L.hasBrassHoops ? matBrass : matWoodDark));
  collarMesh.rotation.x = Math.PI * 0.5;
  collarMesh.position.set(0, L.pestleLen * 0.50, 0);
  pestleOffset.add(collarMesh);
  collarGeo.dispose();

  for (const [gi, gy] of [[1, L.pestleLen * 0.64], [2, L.pestleLen * 0.72]]) {
    const rGroove = L.rPestleWaist + (L.rPestlePommel * 0.88 - L.rPestleWaist) * ((gi === 1 ? 0.54 : 0.84));
    const gGeo = new THREE.TorusGeometry(rGroove * 1.02, 0.0042 * S, 8, lodSeg(16, 10));
    const groove = makeMesh(`pestle_grip_groove_${gi}`, gGeo, matWoodDark);
    groove.rotation.x = Math.PI * 0.5;
    groove.position.set(0, gy, 0);
    pestleOffset.add(groove);
    gGeo.dispose();
  }

  const pommelCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPestlePommel * 0.56, 0],
    [L.rPestlePommel * 0.48, 0.010 * S],
    [0, 0.015 * S]
  ], lodSeg(16, 10), null, 34));
  const pommelCap = makeMesh('pestle_pommel_cap', pommelCapGeo, L.hasBrassHoops ? matBrass : matWoodDark);
  pommelCap.position.set(0, L.pestleLen - 0.003 * S, 0);
  pestleOffset.add(pommelCap);
  pommelCapGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.032 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.bowlH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('pestle_grip', pestleOffset, [0, L.pestleLen * 0.64, 0], [0, 0, 0], {
    provides: 'tool'
  });

  addAutoCollider(animGroup, {
    name: 'col_mortar_pestle_body',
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