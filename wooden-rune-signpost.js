// Asset: wooden_rune_signpost | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'wooden_rune_signpost',
  name: 'Wooden Rune Signpost',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.75,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'wayfinding_signage', 'ambient_light_source', 'customizable_colorway'],
  sceneTags: ['signpost', 'rune', 'wooden', 'fantasy', 'waypost', 'lantern', 'trail', 'signage'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Apex above the peaked rooflet for small perched birds, wisps, or status VFX',
    slot_1: 'Lantern hook or upper post mounting point for hanging charms, lanterns, or trail props',
    front_entry: 'Ground-level waypoint anchor in front of the stone cairn plinth'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'ancient_oak',
      options: ['ancient_oak', 'mossy_birch', 'charred_elder']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    postHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.65,
      min: 2.20,
      max: 3.40,
      step: 0.15
    },
    signCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 1,
      max: 3,
      step: 1
    },
    hasLantern: {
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
      label: 'Ancient Oak Waypost',
      values: { colorway: 'ancient_oak', accentColor: '', postHeight: 2.65, signCount: 3, hasLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Trailhead Single Marker',
      values: { colorway: 'mossy_birch', accentColor: '', postHeight: 2.20, signCount: 1, hasLantern: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Crossroads Spire',
      values: { colorway: 'ancient_oak', accentColor: '#FF9E2C', postHeight: 3.40, signCount: 3, hasLantern: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Moonlit Rune Waypost',
      values: { colorway: 'charred_elder', accentColor: '#00E5FF', postHeight: 2.80, signCount: 2, hasLantern: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Mossy Twin-Sign Post',
      values: { colorway: 'mossy_birch', accentColor: '#7CFF6B', postHeight: 2.50, signCount: 2, hasLantern: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'runic_stone_milestone',
    'wooden_notice_board',
    'wrought_iron_trail_lantern',
    'carved_village_archway'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, rand,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFlaredRoof, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeGroundFoliageClump, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, addCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['ancient_oak', 'mossy_birch', 'charred_elder'], 'ancient_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 2.20, 3.40, 2.65);
  const signCount = clampInt(options.signCount, 1, 3, 3);
  const hasLantern = options.hasLantern !== undefined ? Boolean(options.hasLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, postHeight, signCount, hasLantern, nightMode, scale: scaleVal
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
    ancient_oak: {
      wood: '#946339',
      woodDark: '#643E20',
      stone: '#7C8490',
      iron: '#39404A',
      brass: '#D4A24C',
      moss: '#4E8F43',
      rope: '#C4A472',
      leather: '#5B3A24',
      rune: '#00E5FF',
      lantern: '#FF9E2C'
    },
    mossy_birch: {
      wood: '#BFA582',
      woodDark: '#7C6548',
      stone: '#73827C',
      iron: '#424A4F',
      brass: '#C9A45A',
      moss: '#56A846',
      rope: '#B89B6C',
      leather: '#6A472E',
      rune: '#6BFF8E',
      lantern: '#FFB84D'
    },
    charred_elder: {
      wood: '#4B3C36',
      woodDark: '#2E2522',
      stone: '#5B626E',
      iron: '#2C323B',
      brass: '#B88940',
      moss: '#3A6B4C',
      rope: '#8A765A',
      leather: '#3E2B23',
      rune: '#FF4FD8',
      lantern: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.ancient_oak;
  const runeHex = resolveHex(accentColor, pal.rune);
  const lanternHex = resolveHex(accentColor, pal.lantern);

  const S = scaleVal;
  const postH = postHeight * S;
  const plinthH = 0.26 * S;
  const rPlinthBot = 0.34 * S;
  const rPlinthTop = 0.25 * S;
  const collarH = 0.085 * S;
  const rCollarBot = 0.205 * S;
  const rCollarTop = 0.165 * S;
  const postW = 0.195 * S;
  const postD = 0.195 * S;
  const postBaseY = plinthH * 0.45;
  const postLen = postH - postBaseY;
  const postTaper = 0.84;
  const capY = postH - 0.03 * S;
  const roofW = 0.48 * S;
  const roofD = 0.44 * S;
  const roofPitchH = 0.16 * S;
  const roofBaseY = capY + 0.04 * S;
  const crystalY = roofBaseY + roofPitchH + 0.085 * S;
  const armY = postH * 0.86;
  const armReach = 0.56 * S;

  const L = strictLayout({
    S, postH, plinthH, rPlinthBot, rPlinthTop, collarH, rCollarBot, rCollarTop,
    postW, postD, postBaseY, postLen, postTaper, capY, roofW, roofD, roofPitchH,
    roofBaseY, crystalY, armY, armReach, signCount
  });

  const postHalfAt = (y) => {
    const t = Math.max(0, Math.min(1, (y - L.postBaseY) / L.postLen));
    return (L.postW * 0.5) * (1 - (1 - L.postTaper) * t);
  };

  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const matWood = makeMat('mat_signpost_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
  });
  const matWoodDark = makeMat('mat_signpost_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.02, microKind: 'bark', weathering: 'subtle'
  });
  const matStone = makeMat('mat_signpost_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
  });
  const matIron = makeMat('mat_signpost_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.88, microKind: 'metal'
  });
  const matBrass = makeMat('mat_signpost_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matMoss = makeMat('mat_signpost_moss', 'cloth_accent', {
    color: pal.moss, roughness: 0.86, metalness: 0.0
  });
  const matRope = makeMat('mat_signpost_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.82, metalness: 0.0, microKind: 'woven_basket'
  });
  const matLeather = makeMat('mat_signpost_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.66, metalness: 0.04, microKind: 'leather'
  });
  const matGlass = makeMat('mat_signpost_glass', 'glass_clear', {
    color: '#AEE4FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matRune = makeMat('mat_signpost_rune', 'emissive_core', {
    color: runeHex, roughness: 0.14, metalness: 0.15,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.22,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matLanternCore = makeMat('mat_signpost_lantern_core', 'emissive_core', {
    color: lanternHex, roughness: 0.16, metalness: 0.08,
    emissive: lanternHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
    dayEmissive: lanternHex, dayEmissiveIntensity: 0.32,
    nightEmissive: lanternHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  const makeRuneSignDecal = (matName, labelText, glyphSeed) => makeCanvasDecal(matName, (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(42, 24, 12, 0.75)';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);

    ctx2d.strokeStyle = runeHex;
    ctx2d.lineWidth = 6;
    ctx2d.lineCap = 'round';
    ctx2d.lineJoin = 'round';
    const gx = 78;
    const cy = h * 0.5;
    ctx2d.beginPath();
    ctx2d.moveTo(gx, cy - 42);
    ctx2d.lineTo(gx, cy + 42);
    if (glyphSeed % 3 === 0) {
      ctx2d.moveTo(gx, cy - 28);
      ctx2d.lineTo(gx + 26, cy - 6);
      ctx2d.lineTo(gx, cy + 16);
      ctx2d.moveTo(gx - 22, cy - 8);
      ctx2d.lineTo(gx + 22, cy + 28);
    } else if (glyphSeed % 3 === 1) {
      ctx2d.moveTo(gx - 22, cy - 32);
      ctx2d.lineTo(gx + 22, cy);
      ctx2d.lineTo(gx - 22, cy + 32);
      ctx2d.moveTo(gx, cy - 42);
      ctx2d.lineTo(gx + 22, cy - 22);
    } else {
      ctx2d.moveTo(gx - 22, cy + 20);
      ctx2d.lineTo(gx, cy - 38);
      ctx2d.lineTo(gx + 22, cy + 20);
      ctx2d.moveTo(gx - 18, cy - 4);
      ctx2d.lineTo(gx + 18, cy - 4);
    }
    ctx2d.stroke();

    ctx2d.fillStyle = '#FFF4DC';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(labelText, 136, cy, w - 196);

    ctx2d.strokeStyle = runeHex;
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(w - 64, cy - 22);
    ctx2d.lineTo(w - 38, cy);
    ctx2d.lineTo(w - 64, cy + 22);
    ctx2d.stroke();
  }, {
    width: 512,
    height: 160,
    roughness: 0.42,
    metalness: 0.08,
    emissive: runeHex,
    emissiveIntensity: nightMode ? 1.05 : 0.14,
    dayEmissive: runeHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: runeHex,
    nightEmissiveIntensity: 1.05,
    nightUseAccent: true
  });

  const signDecalMats = [
    makeRuneSignDecal('mat_sign_decal_1', 'RUNE VALE', 0),
    makeRuneSignDecal('mat_sign_decal_2', 'IRON KEEP', 1),
    makeRuneSignDecal('mat_sign_decal_3', 'ELDER WOOD', 2)
  ];

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.ancient_oak;
    const rCol = rHex(applied.accentColor, p.rune);
    const lCol = rHex(applied.accentColor, p.lantern);
    if (matByName.mat_signpost_wood) matByName.mat_signpost_wood.color.set(p.wood);
    if (matByName.mat_signpost_wood_dark) matByName.mat_signpost_wood_dark.color.set(p.woodDark);
    if (matByName.mat_signpost_stone) matByName.mat_signpost_stone.color.set(p.stone);
    if (matByName.mat_signpost_iron) matByName.mat_signpost_iron.color.set(p.iron);
    if (matByName.mat_signpost_brass) matByName.mat_signpost_brass.color.set(p.brass);
    if (matByName.mat_signpost_moss) matByName.mat_signpost_moss.color.set(p.moss);
    if (matByName.mat_signpost_rope) matByName.mat_signpost_rope.color.set(p.rope);
    if (matByName.mat_signpost_leather) matByName.mat_signpost_leather.color.set(p.leather);
    if (matByName.mat_signpost_rune) {
      matByName.mat_signpost_rune.color.set(rCol);
      setDayEmissive(matByName.mat_signpost_rune, rCol, 0.22);
      setNightEmissive(matByName.mat_signpost_rune, rCol, 1.45);
    }
    if (matByName.mat_signpost_lantern_core) {
      matByName.mat_signpost_lantern_core.color.set(lCol);
      setDayEmissive(matByName.mat_signpost_lantern_core, lCol, 0.32);
      setNightEmissive(matByName.mat_signpost_lantern_core, lCol, 1.65);
    }
    for (const dName of ['mat_sign_decal_1', 'mat_sign_decal_2', 'mat_sign_decal_3']) {
      if (matByName[dName]) {
        setDayEmissive(matByName[dName], rCol, 0.14);
        setNightEmissive(matByName[dName], rCol, 1.05);
      }
    }
  });

  // 1. Stone Plinth, Collar & Cairn Base Cluster
  const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rPlinthBot, 0],
    [L.rPlinthBot * 1.02, L.plinthH * 0.28],
    [L.rPlinthTop, L.plinthH * 0.88],
    [L.rPlinthTop * 0.90, L.plinthH],
    [0, L.plinthH]
  ], 8)));
  const plinthMesh = markNamedPart(makeMesh('signpost_stone_plinth', plinthGeo, matStone));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [L.rCollarBot, 0],
    [L.rCollarTop, L.collarH * 0.85],
    [L.rCollarTop * 0.88, L.collarH],
    [0, L.collarH]
  ], 8)));
  const collarMesh = markNamedPart(makeMesh('signpost_stone_collar', collarGeo, matStone));
  collarMesh.position.set(0, L.plinthH - 0.015 * S, 0);
  collarMesh.rotation.y = Math.PI / 8;
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const cairnSpecs = [
    { ang: 0.55, dist: L.rPlinthBot + 0.04 * S, r: 0.105 * S, sy: 0.62, seed: 11 },
    { ang: 2.15, dist: L.rPlinthBot + 0.03 * S, r: 0.095 * S, sy: 0.58, seed: 17 },
    { ang: 3.75, dist: L.rPlinthBot + 0.05 * S, r: 0.115 * S, sy: 0.65, seed: 23 },
    { ang: 5.25, dist: L.rPlinthBot + 0.02 * S, r: 0.088 * S, sy: 0.55, seed: 29 }
  ];
  for (const [ci, cs] of cairnSpecs.entries()) {
    const rockGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(cs.r, {
      wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.6, scaleX: 1.18, scaleY: cs.sy, scaleZ: 0.96, seed: cs.seed
    })));
    const rock = makeMesh(`signpost_cairn_stone_${ci + 1}`, rockGeo, matStone);
    rock.position.set(Math.cos(cs.ang) * cs.dist, cs.r * cs.sy * 0.72, Math.sin(cs.ang) * cs.dist);
    rock.rotation.set(0, cs.ang + 0.4, (rand() - 0.5) * 0.08);
    animGroup.add(rock);
    rockGeo.dispose();
  }

  for (const [mi, ma] of [[1, 1.35], [2, 4.45]]) {
    const tuft = makeGroundFoliageClump(`signpost_moss_tuft_${mi}`, matMoss, {
      blades: 7, width: 0.042 * S, height: 0.15 * S, tiltDeg: 28
    });
    tuft.position.set(Math.cos(ma) * (L.rPlinthBot + 0.03 * S), 0.01 * S, Math.sin(ma) * (L.rPlinthBot + 0.03 * S));
    tuft.rotation.y = ma;
    animGroup.add(tuft);
  }

  // 2. Main Timber Post, Base Iron Straps, Rune Collar & Coiled Rope
  const postGeo = makeRoundedBox(L.postW, L.postLen, L.postD, 0.026 * S, {
    segments: 2, smoothness: smooth, taper: L.postTaper, taperAnchor: 'bottom'
  });
  const postMesh = markNamedPart(makeMesh('signpost_main_post', postGeo, matWood));
  postMesh.position.set(0, L.postBaseY + L.postLen * 0.5, 0);
  animGroup.add(postMesh);
  postGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.18 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  const baseHalfW = postHalfAt(L.plinthH + 0.10 * S);
  for (const [si, sx, sz, ry] of [
    [1, 0, baseHalfW + 0.008 * S, 0],
    [2, 0, -(baseHalfW + 0.008 * S), Math.PI],
    [3, baseHalfW + 0.008 * S, 0, Math.PI * 0.5],
    [4, -(baseHalfW + 0.008 * S), 0, -Math.PI * 0.5]
  ]) {
    const strap = makeMesh(`signpost_base_strap_${si}`, strapGeo, matIron);
    strap.position.set(sx, L.plinthH + 0.11 * S, sz);
    strap.rotation.y = ry;
    animGroup.add(strap);

    const rvt = makeMesh(`signpost_base_rivet_${si}`, rivetGeo, matBrass);
    rvt.position.set(sx * 1.12, L.plinthH + 0.16 * S, sz * 1.12);
    animGroup.add(rvt);
  }
  strapGeo.dispose();

  for (const [bi, by] of [[1, L.plinthH + 0.24 * S], [2, L.postH - 0.18 * S]]) {
    const bw = postHalfAt(by) * 2 + 0.026 * S;
    const bandGeo = bakeConvexEdgeHighlight(makeRoundedBox(bw, 0.048 * S, bw, 0.010 * S, 1, 2.8));
    const band = makeMesh(`signpost_iron_band_${bi}`, bandGeo, matIron);
    band.position.set(0, by, 0);
    animGroup.add(band);
    bandGeo.dispose();
  }

  const ropeY0 = L.plinthH + 0.34 * S;
  const ropeY1 = L.plinthH + 0.52 * S;
  const ropeGeo = wrapRibbonOnSurface((y) => postHalfAt(y) * 1.16, ropeY0, ropeY1, {
    turns: 4.5, samples: 72, thickness: 0.015 * S, width: 0.024 * S, embed: 0.004 * S, profile: 'round'
  });
  const ropeMesh = markNamedPart(makeMesh('signpost_rope_wrap', ropeGeo, matRope));
  animGroup.add(ropeMesh);
  ropeGeo.dispose();

  // Back-3/4 Detail: Trail Leather Scroll Pouch Strapped to Lower-Back Post
  const pouchGroup = makeGroup('signpost_trail_pouch_group');
  const pouchY = L.plinthH + 0.58 * S;
  pouchGroup.position.set(postHalfAt(pouchY) * 0.35, pouchY, -(postHalfAt(pouchY) + 0.048 * S));
  pouchGroup.rotation.set(0.06, 0.12, -0.10);
  animGroup.add(pouchGroup);

  const pouchBodyGeo = makeRoundedBox(0.11 * S, 0.16 * S, 0.065 * S, 0.018 * S, 2, 2.3);
  const pouchBody = markNamedPart(makeMesh('signpost_trail_pouch', pouchBodyGeo, matLeather));
  pouchGroup.add(pouchBody);
  pouchBodyGeo.dispose();

  const pouchFlapGeo = makeRoundedBox(0.116 * S, 0.068 * S, 0.072 * S, 0.014 * S, 1, 2.4);
  const pouchFlap = makeMesh('signpost_pouch_flap', pouchFlapGeo, matWoodDark);
  pouchFlap.position.set(0, 0.048 * S, -0.006 * S);
  pouchGroup.add(pouchFlap);
  pouchFlapGeo.dispose();

  const pouchClasp = makeMesh('signpost_pouch_clasp', bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.032 * S, 0.018 * S, 0.004 * S, 1, 2.8)), matBrass);
  pouchClasp.position.set(0, 0.018 * S, -0.038 * S);
  pouchGroup.add(pouchClasp);

  // 3. Peaked Timber Rooflet Capital & Apex Rune Waystone Crystal
  const capBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.08 * S, 0.24 * S, 0.016 * S, 1, 2.6));
  const capBlock = markNamedPart(makeMesh('signpost_capital_block', capBlockGeo, matWoodDark));
  capBlock.position.set(0, L.capY, 0);
  animGroup.add(capBlock);
  capBlockGeo.dispose();

  const roofGeo = makeFlaredRoof(L.roofW, L.roofPitchH, L.roofD, 0.034 * S, 0.024 * S, { ridgeAxis: 'x' });
  const roofMesh = markNamedPart(makeMesh('signpost_roof_cap', roofGeo, matWoodDark));
  roofMesh.position.set(0, L.roofBaseY, 0);
  animGroup.add(roofMesh);
  roofGeo.dispose();

  const ridgeBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.04 * S, 0.048 * S, 0.056 * S, 0.010 * S, 1, 2.8));
  const ridgeBeam = makeMesh('signpost_roof_ridge', ridgeBeamGeo, matIron);
  ridgeBeam.position.set(0, L.roofBaseY + L.roofPitchH + 0.008 * S, 0);
  animGroup.add(ridgeBeam);
  ridgeBeamGeo.dispose();

  const cradleBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.068 * S, 0],
    [0.056 * S, 0.036 * S],
    [0.044 * S, 0.048 * S],
    [0, 0.048 * S]
  ], 8));
  const cradleBase = makeMesh('signpost_crystal_cradle', cradleBaseGeo, matBrass);
  cradleBase.position.set(0, L.roofBaseY + L.roofPitchH + 0.018 * S, 0);
  animGroup.add(cradleBase);
  cradleBaseGeo.dispose();

  for (let pi = 0; pi < 4; pi++) {
    const a = (pi * Math.PI) / 2 + Math.PI / 4;
    makeStrutBetween(
      `signpost_crystal_prong_${pi + 1}`,
      [Math.cos(a) * 0.048 * S, L.roofBaseY + L.roofPitchH + 0.03 * S, Math.sin(a) * 0.048 * S],
      [Math.cos(a) * 0.058 * S, L.crystalY + 0.015 * S, Math.sin(a) * 0.058 * S],
      [0.010 * S, 0.007 * S],
      matBrass,
      { embed: 0.01 * S, parent: animGroup }
    );
  }

  const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * S, 0)));
  crystalGeo.scale(0.76, 1.38, 0.76);
  const crystalMesh = markNamedPart(makeMesh('signpost_apex_crystal', crystalGeo, matRune, false));
  crystalMesh.position.set(0, L.crystalY + 0.025 * S, 0);
  animGroup.add(crystalMesh);
  crystalGeo.dispose();

  // 4. Directional Carved Wooden Rune Signboards (1..3)
  const SIGN_SPECS = [
    { yFrac: 0.76, dir: 1, len: 0.78 * S, h: 0.19 * S, yaw: 0.16, roll: 0.032 },
    { yFrac: 0.61, dir: -1, len: 0.72 * S, h: 0.18 * S, yaw: -0.36, roll: -0.036 },
    { yFrac: 0.46, dir: 1, len: 0.66 * S, h: 0.17 * S, yaw: 0.42, roll: -0.024 }
  ];

  for (let si = 0; si < L.signCount; si++) {
    const cfg = SIGN_SPECS[si];
    const sy = L.postH * cfg.yFrac;
    const halfPost = postHalfAt(sy);
    const signThick = 0.042 * S;
    const halfLen = cfg.len * 0.5;
    const halfH = cfg.h * 0.5;
    const tipInset = 0.13 * S;

    const signGroup = makeGroup(`signboard_${si + 1}_group`);
    signGroup.position.set(0, sy, 0);
    signGroup.rotation.set(0, cfg.yaw, cfg.roll);
    animGroup.add(signGroup);

    const arrowPts = cfg.dir > 0
      ? [
          [-halfLen, -halfH],
          [halfLen - tipInset, -halfH],
          [halfLen, 0],
          [halfLen - tipInset, halfH],
          [-halfLen, halfH]
        ]
      : [
          [halfLen, -halfH],
          [-(halfLen - tipInset), -halfH],
          [-halfLen, 0],
          [-(halfLen - tipInset), halfH],
          [halfLen, halfH]
        ];

    const plankGeo = makeBeveledExtrude(arrowPts, signThick, 0.008 * S, {
      axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
    });
    const plankOffsetX = cfg.dir * (halfLen - 0.13 * S);
    const plankZ = halfPost + signThick * 0.5 - 0.008 * S;
    const plankMesh = markNamedPart(makeMesh(`signboard_plank_${si + 1}`, plankGeo, si === 1 ? matWoodDark : matWood));
    plankMesh.position.set(plankOffsetX, 0, plankZ);
    signGroup.add(plankMesh);
    plankGeo.dispose();

    const mountCollarW = halfPost * 2 + 0.024 * S;
    const mountCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(mountCollarW, cfg.h * 0.64, mountCollarW, 0.008 * S, 1, 2.8));
    const mountCollar = makeMesh(`signboard_collar_${si + 1}`, mountCollarGeo, matIron);
    mountCollar.position.set(0, 0, 0);
    signGroup.add(mountCollar);
    mountCollarGeo.dispose();

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, cfg.h + 0.018 * S, 0.020 * S, 0.005 * S, 1, 2.8));
    const clampPlate = makeMesh(`signboard_clamp_${si + 1}`, clampGeo, matIron);
    clampPlate.position.set(0, 0, plankZ + signThick * 0.5 + 0.004 * S);
    signGroup.add(clampPlate);
    clampGeo.dispose();

    for (const [ri, ry] of [[1, cfg.h * 0.28], [2, -cfg.h * 0.28]]) {
      const bolt = makeMesh(`signboard_bolt_${si + 1}_${ri}`, rivetGeo, matBrass);
      bolt.position.set(0, ry, plankZ + signThick * 0.5 + 0.016 * S);
      signGroup.add(bolt);
    }

    const decalW = cfg.len * 0.62;
    const decalH = cfg.h * 0.72;
    mountSurfaceDecal(`signboard_decal_front_${si + 1}`, plankMesh, signDecalMats[si], [decalW, decalH], {
      face: '+z',
      offsetUV: [cfg.dir * 0.02 * S, 0],
      surfaceOffset: 0.0045 * S,
      parent: signGroup
    });
    mountSurfaceDecal(`signboard_decal_back_${si + 1}`, plankMesh, signDecalMats[si], [decalW, decalH], {
      face: '-z',
      offsetUV: [-cfg.dir * 0.02 * S, 0],
      surfaceOffset: 0.0045 * S,
      parent: signGroup
    });
  }

  // 5. Cantilevered Iron Lantern Arm & Hanging Rune Lantern (Optional)
  let lanternHookWorld = [0, L.armY, 0];
  if (hasLantern) {
    const armGroup = makeGroup('signpost_lantern_arm_group');
    armGroup.position.set(0, L.armY, 0);
    armGroup.rotation.y = -0.22;
    animGroup.add(armGroup);

    const armHalfPost = postHalfAt(L.armY);
    const armCollarW = armHalfPost * 2 + 0.028 * S;
    const armCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(armCollarW, 0.075 * S, armCollarW, 0.010 * S, 1, 2.8));
    const armCollar = makeMesh('signpost_arm_collar', armCollarGeo, matIron);
    armGroup.add(armCollar);
    armCollarGeo.dispose();

    const armPts = [
      [-armHalfPost * 0.6, 0, 0],
      [-L.armReach * 0.35, 0.02 * S, 0],
      [-L.armReach * 0.75, 0.055 * S, 0],
      [-L.armReach, 0.01 * S, 0],
      [-L.armReach - 0.015 * S, -0.045 * S, 0]
    ];
    const armGeo = bakeConvexEdgeHighlight(makeTaperedTube(armPts, [0.022 * S, 0.019 * S, 0.017 * S, 0.015 * S, 0.012 * S], 16, 8));
    const armMesh = markNamedPart(makeMesh('signpost_lantern_arm', armGeo, matIron));
    armGroup.add(armMesh);
    armGeo.dispose();

    makeStrutBetween(
      'signpost_arm_brace',
      [-armHalfPost * 0.85, -0.22 * S, 0],
      [-L.armReach * 0.58, 0.03 * S, 0],
      [0.014 * S, 0.012 * S],
      matIron,
      { embed: 0.014 * S, parent: armGroup }
    );

    const hookX = -L.armReach - 0.01 * S;
    const hookY = -0.045 * S;
    const bailRing = makeMesh('signpost_lantern_bail', new THREE.TorusGeometry(0.028 * S, 0.007 * S, 8, 12), matBrass);
    bailRing.position.set(hookX, hookY - 0.022 * S, 0);
    armGroup.add(bailRing);

    const lanternCenterY = hookY - 0.21 * S;
    const lanCapY = lanternCenterY + 0.085 * S;
    const lanBaseY = lanternCenterY - 0.095 * S;

    makeStrutBetween(
      'signpost_lantern_chain',
      [hookX, hookY - 0.035 * S, 0],
      [hookX, lanCapY + 0.082 * S, 0],
      [0.008 * S, 0.008 * S],
      matIron,
      { embed: 0.008 * S, parent: armGroup }
    );

    const lanCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.105 * S, 0],
      [0.082 * S, 0.038 * S],
      [0.036 * S, 0.072 * S],
      [0.016 * S, 0.095 * S],
      [0, 0.095 * S]
    ], 6));
    const lanCap = markNamedPart(makeMesh('signpost_lantern_cap', lanCapGeo, matIron));
    lanCap.position.set(hookX, lanCapY, 0);
    armGroup.add(lanCap);
    lanCapGeo.dispose();

    const lanBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -0.045 * S],
      [0.018 * S, -0.032 * S],
      [0.068 * S, -0.010 * S],
      [0.088 * S, 0.018 * S],
      [0, 0.018 * S]
    ], 6));
    const lanBase = makeMesh('signpost_lantern_base', lanBaseGeo, matIron);
    lanBase.position.set(hookX, lanBaseY, 0);
    armGroup.add(lanBase);
    lanBaseGeo.dispose();

    for (let li = 0; li < 4; li++) {
      const a = (li * Math.PI) / 2 + Math.PI / 4;
      makeStrutBetween(
        `signpost_lantern_bar_${li + 1}`,
        [hookX + Math.cos(a) * 0.082 * S, lanCapY + 0.008 * S, Math.sin(a) * 0.082 * S],
        [hookX + Math.cos(a) * 0.070 * S, lanBaseY + 0.010 * S, Math.sin(a) * 0.070 * S],
        [0.008 * S, 0.008 * S],
        matBrass,
        { embed: 0.010 * S, parent: armGroup }
      );
    }

    const lanGlassGeo = makeLatheProfile([
      [0, 0],
      [0.064 * S, 0],
      [0.076 * S, 0.165 * S],
      [0, 0.165 * S]
    ], 6);
    const lanGlass = markNamedPart(makeMesh('signpost_lantern_glass', lanGlassGeo, matGlass, false));
    lanGlass.position.set(hookX, lanBaseY + 0.015 * S, 0);
    armGroup.add(lanGlass);
    lanGlassGeo.dispose();

    const lanCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.040 * S, 0)));
    lanCoreGeo.scale(0.85, 1.35, 0.85);
    const lanCore = markNamedPart(makeMesh('signpost_lantern_core', lanCoreGeo, matLanternCore, false));
    lanCore.position.set(hookX, lanternCenterY, 0);
    armGroup.add(lanCore);
    lanCoreGeo.dispose();

    lanternHookWorld = [
      hookX * Math.cos(-0.22),
      L.armY + hookY,
      -hookX * Math.sin(-0.22)
    ];
  } else {
    lanternHookWorld = [-(postHalfAt(L.armY) + 0.04 * S), L.armY, 0];
  }

  rivetGeo.dispose();

  // 6. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.crystalY + 0.11 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, lanternHookWorld, [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, 0, L.rPlinthBot + 0.18 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(plinthMesh, {
    name: 'col_signpost_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addCollider({
    name: 'col_signpost_post',
    type: 'capsule',
    parentNode: animGroup,
    center: [0, L.postH * 0.52, 0],
    radius: L.postW * 0.85,
    height: L.postH,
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