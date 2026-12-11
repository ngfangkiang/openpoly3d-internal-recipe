// Asset: snowy_trail_sign | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Blueprint: Cozy artisan winter alpine trail signpost with stone cairn, snowdrifts,
// multi-tier directional arrow boards, double-sided decals, and hanging brass lantern.

export const meta = {
  id: 'snowy_trail_sign',
  name: 'Snowy Trail Sign',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'wayfinding_sign', 'night_light_source', 'customizable_colorway'],
  sceneTags: ['snow', 'winter', 'trail', 'sign', 'alpine', 'hiking', 'camping', 'outdoor', 'lantern', 'wayfinding'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top of post cap snow finial for perching birds or small trail markers',
    slot_1: 'Side iron bracket hook for hanging a trail lantern, bell, or gear pouch',
    front_entry: 'Ground-level front approach anchor facing the primary trail signage'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'alpine_pine',
      options: ['alpine_pine', 'frost_birch', 'nordic_cedar']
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
      max: 3.30,
      step: 0.05
    },
    signCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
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
      min: 0.80,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Alpine Pine Trailhead',
      values: { colorway: 'alpine_pine', accentColor: '', postHeight: 2.65, signCount: 3, hasLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Frost Marker',
      values: { colorway: 'frost_birch', accentColor: '', postHeight: 2.20, signCount: 2, hasLantern: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Nordic Crossroads',
      values: { colorway: 'nordic_cedar', accentColor: '', postHeight: 3.25, signCount: 4, hasLantern: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Lantern-Lit Winter Pass',
      values: { colorway: 'alpine_pine', accentColor: '#FF9E2C', postHeight: 2.75, signCount: 3, hasLantern: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Four-Way Post',
      values: { colorway: 'nordic_cedar', accentColor: '#00E5FF', postHeight: 2.95, signCount: 4, hasLantern: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'snowy_camp_lantern',
    'wooden_trail_bench',
    'alpine_milestone_cairn',
    'winter_campfire_ring'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeSmoothBlob, makeLatheProfile,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, wrapRibbonOnSurface,
    inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['alpine_pine', 'frost_birch', 'nordic_cedar'], 'alpine_pine');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const postHeight = clamp(options.postHeight, 2.20, 3.30, 2.65);
  const signCount = clampInt(options.signCount, 2, 4, 3);
  const hasLantern = options.hasLantern !== undefined ? Boolean(options.hasLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.20, 1.0);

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
    alpine_pine: {
      postWood: '#7D512D',
      plankWood: '#9C6B3F',
      plankTrim: '#5C3A1E',
      snow: '#EEF5FB',
      stone: '#737C88',
      iron: '#3A414A',
      brass: '#D4A24C',
      rope: '#B69569',
      blazeBg: '#2F6FD6',
      flame: '#FF9E2C',
      decalInk: '#FFF6E5'
    },
    frost_birch: {
      postWood: '#8E735B',
      plankWood: '#B59B80',
      plankTrim: '#635040',
      snow: '#F2F8FD',
      stone: '#838D9B',
      iron: '#424A56',
      brass: '#C9A86A',
      rope: '#9F8A72',
      blazeBg: '#3B8C5A',
      flame: '#FFB347',
      decalInk: '#2D241E'
    },
    nordic_cedar: {
      postWood: '#6B3D24',
      plankWood: '#8C4E2B',
      plankTrim: '#4A2816',
      snow: '#EBF3FA',
      stone: '#666E78',
      iron: '#323840',
      brass: '#E0AC48',
      rope: '#A88255',
      blazeBg: '#C93B4B',
      flame: '#FF8C24',
      decalInk: '#FFF6E5'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.alpine_pine;
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const postH = postHeight * S;
  const postW = 0.175 * S;
  const postHalf = postW * 0.5;
  const moundH = 0.24 * S;
  const rMound = 0.48 * S;
  const shoeH = 0.15 * S;
  const shoeY = moundH * 0.62;
  const capH = 0.085 * S;
  const capW = postW * 1.48;
  const capY = postH + capH * 0.44;
  const capTopY = postH + capH * 0.92;
  const signZoneTop = postH - 0.19 * S;
  const signSpacing = 0.275 * S;
  const plankH = 0.185 * S;
  const plankD = 0.044 * S;
  const lanternArmY = postH - 0.15 * S;
  const lanternArmLen = 0.44 * S;
  const lanternHookX = postHalf + lanternArmLen - 0.045 * S;
  const lanternHookY = lanternArmY - 0.04 * S;
  const smoothK = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);

  const L = strictLayout({
    S, postH, postW, postHalf, moundH, rMound, shoeH, shoeY,
    capH, capW, capY, capTopY, signZoneTop, signSpacing,
    plankH, plankD, lanternArmY, lanternArmLen, lanternHookX, lanternHookY,
    signCount, hasLantern, smoothK
  });

  const matPostWood = makeMat('mat_post_wood', 'wood_natural', {
    color: pal.postWood, roughness: 0.76, metalness: 0.02, microTexture: true, microKind: 'bark'
  });
  const matPlankWood = makeMat('mat_plank_wood', 'wood_natural', {
    color: pal.plankWood, roughness: 0.72, metalness: 0.02, microTexture: true, microKind: 'wood'
  });
  const matSnow = makeMat('mat_snow_drift', 'primary_surface', {
    color: pal.snow, roughness: 0.88, metalness: 0.0, aoMode: 'cool', aoBottom: 0.82, aoTop: 1.04
  });
  const matStone = makeMat('mat_cairn_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matIron = makeMat('mat_forged_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_lantern_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRope = makeMat('mat_rope_lash', 'cloth_accent', {
    color: pal.rope, roughness: 0.80, metalness: 0.02, microTexture: true, microKind: 'leather'
  });
  const matBlaze = makeMat('mat_trail_blaze', 'secondary_trim', {
    color: pal.blazeBg, roughness: 0.44, metalness: 0.14
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matFlame = makeMat('mat_lantern_flame', 'emissive_core', {
    color: flameHex, roughness: 0.14, metalness: 0.08,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.22,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.alpine_pine;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_post_wood) matByName.mat_post_wood.color.set(p.postWood);
    if (matByName.mat_plank_wood) matByName.mat_plank_wood.color.set(p.plankWood);
    if (matByName.mat_snow_drift) matByName.mat_snow_drift.color.set(p.snow);
    if (matByName.mat_cairn_stone) matByName.mat_cairn_stone.color.set(p.stone);
    if (matByName.mat_forged_iron) matByName.mat_forged_iron.color.set(p.iron);
    if (matByName.mat_lantern_brass) matByName.mat_lantern_brass.color.set(p.brass);
    if (matByName.mat_rope_lash) matByName.mat_rope_lash.color.set(p.rope);
    if (matByName.mat_trail_blaze) matByName.mat_trail_blaze.color.set(p.blazeBg);
    if (matByName.mat_lantern_flame) {
      matByName.mat_lantern_flame.color.set(fHex);
      setDayEmissive(matByName.mat_lantern_flame, fHex, 0.22);
      setNightEmissive(matByName.mat_lantern_flame, fHex, 1.65);
    }
  });

  // 1. Snow-blanketed stone cairn base
  const baseGroup = markNamedPart(makeGroup('cairn_base_group'));
  animGroup.add(baseGroup);

  const moundGeo = makeSmoothBlob(L.rMound, {
    wSeg: lodSeg(16, 10), hSeg: lodSeg(10, 6), amp: 0.08, freq: 2.6,
    scaleX: 1.12, scaleY: 0.42, scaleZ: 1.04, seed: 11
  });
  const moundMesh = markNamedPart(makeMesh('snow_base_mound', moundGeo, matSnow));
  moundMesh.position.set(0, L.moundH * 0.46, 0);
  baseGroup.add(moundMesh);
  moundGeo.dispose();

  const cairnSpecs = [
    { x: -0.24, z: 0.19, r: 0.145, sy: 0.68, seed: 21, hasSnow: true },
    { x: 0.25, z: 0.16, r: 0.135, sy: 0.64, seed: 22, hasSnow: true },
    { x: -0.22, z: -0.20, r: 0.155, sy: 0.72, seed: 23, hasSnow: false },
    { x: 0.21, z: -0.21, r: 0.140, sy: 0.66, seed: 24, hasSnow: true },
    { x: 0.02, z: 0.28, r: 0.115, sy: 0.58, seed: 25, hasSnow: false },
    { x: -0.04, z: -0.27, r: 0.125, sy: 0.62, seed: 26, hasSnow: false }
  ];
  for (const [idx, cs] of cairnSpecs.entries()) {
    const stoneRaw = makeSmoothBlob(cs.r * S, {
      wSeg: lodSeg(8, 6), hSeg: lodSeg(6, 5), amp: 0.14, freq: 3.1,
      scaleX: 1.15, scaleY: cs.sy, scaleZ: 1.02, seed: cs.seed
    });
    const stoneGeo = bakeConvexEdgeHighlight(makeFaceted(stoneRaw), 0.12, 0.35);
    const stoneMesh = makeMesh(`cairn_stone_${idx + 1}`, stoneGeo, matStone);
    const stoneY = cs.r * cs.sy * S * 0.78 + 0.015 * S;
    stoneMesh.position.set(cs.x * S, stoneY, cs.z * S);
    stoneMesh.rotation.set((rand() - 0.5) * 0.12, rand() * Math.PI * 2, (rand() - 0.5) * 0.12);
    baseGroup.add(stoneMesh);
    stoneGeo.dispose();

    if (cs.hasSnow) {
      const puffGeo = makeSmoothBlob(cs.r * S * 0.72, {
        wSeg: lodSeg(8, 6), hSeg: lodSeg(6, 5), amp: 0.09, freq: 2.8,
        scaleX: 1.08, scaleY: 0.34, scaleZ: 0.96, seed: cs.seed + 50
      });
      const puffMesh = makeMesh(`cairn_snow_puff_${idx + 1}`, puffGeo, matSnow);
      puffMesh.position.set(cs.x * S, stoneY + cs.r * cs.sy * S * 0.68, cs.z * S);
      baseGroup.add(puffMesh);
      puffGeo.dispose();
    }
  }

  // 2. Main sculpted timber post, iron shoe, reinforcement straps, rope lashing & finial cap
  const postGeo = makeRoundedBox(L.postW, L.postH, L.postW, 0.022 * S, {
    segments: 2, smoothness: L.smoothK, taper: 0.90, taperAnchor: 'bottom'
  });
  const postMesh = markNamedPart(makeMesh('trail_main_post', postGeo, matPostWood));
  postMesh.position.set(0, L.postH * 0.5 + 0.02 * S, 0);
  animGroup.add(postMesh);
  postGeo.dispose();

  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.036 * S, L.shoeH, L.postW + 0.036 * S, 0.014 * S, {
    segments: 1, smoothness: 2.5, taper: 0.94, taperAnchor: 'bottom'
  }));
  const shoeMesh = markNamedPart(makeMesh('post_iron_shoe', shoeGeo, matIron));
  shoeMesh.position.set(0, L.shoeY + L.shoeH * 0.5, 0);
  animGroup.add(shoeMesh);
  shoeGeo.dispose();

  const rRivet = 0.011 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`shoe_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      bolt.position.set(sx * (L.postHalf + 0.018 * S), L.shoeY + L.shoeH * 0.55, sz * (L.postHalf - 0.025 * S));
      animGroup.add(bolt);
    }
  }

  const strapHeights = [0.68 * S, L.postH - 0.10 * S];
  for (const [si, sy] of strapHeights.entries()) {
    const tNorm = clamp(sy / L.postH, 0, 1, 0.5);
    const localW = L.postW * (1.0 - 0.10 * tNorm) + 0.024 * S;
    const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(localW, 0.038 * S, localW, 0.008 * S, 1, 2.6));
    const strapMesh = makeMesh(`post_iron_strap_${si + 1}`, strapGeo, matIron);
    strapMesh.position.set(0, sy, 0);
    animGroup.add(strapMesh);
    strapGeo.dispose();

    for (const sz of [-1, 1]) {
      const sr = makeMesh(`strap_rivet_${si + 1}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      sr.position.set(0, sy, sz * (localW * 0.5 + 0.002 * S));
      animGroup.add(sr);
    }
  }

  const ropeY0 = 0.86 * S;
  const ropeY1 = 1.06 * S;
  const ropeGeo = wrapRibbonOnSurface(
    (y) => {
      const tNorm = clamp(y / L.postH, 0, 1, 0.35);
      return L.postHalf * (1.0 - 0.10 * tNorm) * 1.14;
    },
    ropeY0, ropeY1,
    { turns: 3.5, samples: lodSeg(48, 28), thickness: 0.016 * S, width: 0.022 * S, embed: 0.004 * S, profile: 'round' }
  );
  const ropeMesh = markNamedPart(makeMesh('post_rope_lashing', ropeGeo, matRope));
  animGroup.add(ropeMesh);
  ropeGeo.dispose();

  // Front trail blaze diamond badge & back elevation plaque (4-view polish)
  const blazeY = 1.24 * S;
  const blazeLocalHalf = L.postHalf * (1.0 - 0.10 * (blazeY / L.postH));
  const blazePts = [[0, 0.095 * S], [0.075 * S, 0], [0, -0.095 * S], [-0.075 * S, 0]];
  const blazeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(blazePts, 0.018 * S, 0.005 * S, {
    axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1
  }));
  const blazeMesh = markNamedPart(makeMesh('trail_blaze_badge', blazeGeo, matBlaze));
  blazeMesh.position.set(0, blazeY, blazeLocalHalf + 0.004 * S);
  animGroup.add(blazeMesh);
  blazeGeo.dispose();

  const matBlazeDecal = makeCanvasDecal('mat_trail_blaze_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, 14);
    ctx2d.lineTo(w - 16, h * 0.5);
    ctx2d.lineTo(w * 0.5, h - 14);
    ctx2d.lineTo(16, h * 0.5);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('07', w * 0.5, h * 0.44, w * 0.55);
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.fillText('PASS', w * 0.5, h * 0.65, w * 0.58);
  }, { width: 128, height: 128, roughness: 0.38, metalness: 0.12 });
  mountSurfaceDecal('trail_blaze_decal', blazeMesh, matBlazeDecal, [0.12 * S, 0.15 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const backPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.135 * S, 0.165 * S, 0.022 * S, 0.008 * S, 1, 2.5));
  const backPlaque = markNamedPart(makeMesh('back_elevation_plaque', backPlaqueGeo, matBrass));
  backPlaque.position.set(0, blazeY + 0.02 * S, -(blazeLocalHalf + 0.004 * S));
  animGroup.add(backPlaque);
  backPlaqueGeo.dispose();

  const matBackPlaqueDecal = makeCanvasDecal('mat_back_elevation_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2818';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0AC48';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ELEV', w * 0.5, h * 0.30, w - 28);
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('2410M', w * 0.5, h * 0.58, w - 24);
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillStyle = '#E0AC48';
    ctx2d.fillText('ALPINE', w * 0.5, h * 0.80, w - 28);
  }, { width: 192, height: 224, roughness: 0.36, metalness: 0.22 });
  mountSurfaceDecal('back_elevation_decal', backPlaque, matBackPlaqueDecal, [0.115 * S, 0.142 * S], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Post finial cap, snow pillow & icicles
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.capW, L.capH, L.capW, 0.016 * S, {
    segments: 2, smoothness: 2.4, taper: 0.86, taperAnchor: 'bottom'
  }));
  const capMesh = markNamedPart(makeMesh('post_finial_cap', capGeo, matPostWood));
  capMesh.position.set(0, L.capY, 0);
  animGroup.add(capMesh);
  capGeo.dispose();

  const capSnowGeo = makeSmoothBlob(L.capW * 0.56, {
    wSeg: lodSeg(12, 8), hSeg: lodSeg(8, 6), amp: 0.08, freq: 2.8,
    scaleX: 1.06, scaleY: 0.46, scaleZ: 1.04, seed: 41
  });
  const capSnowMesh = markNamedPart(makeMesh('post_cap_snow', capSnowGeo, matSnow));
  capSnowMesh.position.set(0, L.capTopY + 0.018 * S, 0);
  animGroup.add(capSnowMesh);
  capSnowGeo.dispose();

  const iciclePairs = [[0, 0], [0.004 * S, 0.012 * S], [0.009 * S, 0.055 * S], [0.014 * S, 0.095 * S], [0, 0.105 * S]];
  const icicleGeo = makeLatheProfile(iciclePairs, lodSeg(7, 6));
  const icicleOffsets = [
    [-L.capW * 0.36, L.capY - L.capH * 0.45, L.capW * 0.34, 1.0],
    [L.capW * 0.34, L.capY - L.capH * 0.45, L.capW * 0.32, 0.78],
    [-L.capW * 0.30, L.capY - L.capH * 0.45, -L.capW * 0.35, 0.85]
  ];
  for (const [ii, [ix, iy, iz, isc]] of icicleOffsets.entries()) {
    const icicle = makeMesh(`cap_icicle_${ii + 1}`, icicleGeo, matGlass, false);
    icicle.position.set(ix, iy - 0.085 * S * isc, iz);
    icicle.scale.set(1, isc, 1);
    animGroup.add(icicle);
  }
  icicleGeo.dispose();

  // 3. Directional wooden arrow signboards with iron brackets, snow caps & double-sided decals
  const SIGN_CATALOG = [
    { label: 'SUMMIT', dist: '2.4 KM', dir: 1, len: 0.84, yawDeg: -14 },
    { label: 'LODGE', dist: '0.8 KM', dir: -1, len: 0.78, yawDeg: 18 },
    { label: 'GLACIER', dist: '4.1 KM', dir: 1, len: 0.86, yawDeg: 22 },
    { label: 'CAMP', dist: '1.2 KM', dir: -1, len: 0.74, yawDeg: -20 }
  ];

  const makeArrowPlankGeo = (len, h, d, dir) => {
    const tip = 0.145 * S;
    const halfH = h * 0.5;
    const xTail = -dir * (len * 0.32);
    const xShoulder = dir * (len * 0.68 - tip);
    const xTip = dir * (len * 0.68);
    const pts = dir > 0
      ? [[xTail, -halfH], [xShoulder, -halfH], [xTip, 0], [xShoulder, halfH], [xTail, halfH]]
      : [[xTail, halfH], [xShoulder, halfH], [xTip, 0], [xShoulder, -halfH], [xTail, -halfH]];
    return makeBeveledExtrude(pts, d, 0.008 * S, {
      axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2
    });
  };

  for (let i = 0; i < L.signCount; i++) {
    const spec = SIGN_CATALOG[i % SIGN_CATALOG.length];
    const signY = L.signZoneTop - i * L.signSpacing;
    const plankLen = spec.len * S;
    const signGroup = markNamedPart(makeGroup(`trail_sign_${i + 1}_group`));
    signGroup.position.set(0, signY, 0);
    const microTiltZ = (rand() - 0.5) * 0.055;
    signGroup.rotation.set(0, THREE.MathUtils.degToRad(spec.yawDeg), microTiltZ);
    animGroup.add(signGroup);

    const plankGeo = makeArrowPlankGeo(plankLen, L.plankH, L.plankD, spec.dir);
    const plankMesh = markNamedPart(makeMesh(`trail_sign_plank_${i + 1}`, plankGeo, matPlankWood));
    plankMesh.position.set(0, 0, L.postHalf + L.plankD * 0.36);
    signGroup.add(plankMesh);
    plankGeo.dispose();

    const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.032 * S, L.plankH * 0.62, L.postW + 0.034 * S, 0.009 * S, 1, 2.6));
    const collarMesh = makeMesh(`sign_bracket_${i + 1}`, collarGeo, matIron);
    collarMesh.position.set(0, 0, 0);
    signGroup.add(collarMesh);
    collarGeo.dispose();

    for (const bx of [-0.045 * S, 0.045 * S]) {
      const fBolt = makeMesh(`sign_bolt_${i + 1}_f_${bx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
      fBolt.position.set(bx, 0, L.postHalf + L.plankD * 0.84);
      signGroup.add(fBolt);
      const bBolt = makeMesh(`sign_bolt_${i + 1}_b_${bx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
      bBolt.position.set(bx, 0, -(L.postHalf + 0.018 * S));
      signGroup.add(bBolt);
    }

    const signSnowGeo = makeSmoothBlob(0.14 * S, {
      wSeg: lodSeg(12, 8), hSeg: lodSeg(6, 5), amp: 0.08, freq: 3.0,
      scaleX: (plankLen * 0.39) / (0.14 * S), scaleY: 0.34, scaleZ: 0.42, seed: 60 + i * 7
    });
    const signSnowMesh = makeMesh(`sign_snow_cap_${i + 1}`, signSnowGeo, matSnow);
    signSnowMesh.position.set(spec.dir * plankLen * 0.14, L.plankH * 0.52, L.postHalf + L.plankD * 0.36);
    signGroup.add(signSnowMesh);
    signSnowGeo.dispose();

    const makeSignDecalMat = (matName, arrowDir) => makeCanvasDecal(matName, (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.plankTrim;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = pal.decalInk;
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      const txtShift = arrowDir > 0 ? -14 : 14;
      ctx2d.fillText(spec.label, w * 0.5 + txtShift, h * 0.38, w - 68);
      ctx2d.font = 'bold 22px sans-serif';
      ctx2d.fillStyle = pal.brass;
      ctx2d.fillText(spec.dist, w * 0.5 + txtShift, h * 0.70, w - 76);

      ctx2d.fillStyle = pal.decalInk;
      const cx = arrowDir > 0 ? w - 30 : 30;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + arrowDir * 14, h * 0.5);
      ctx2d.lineTo(cx - arrowDir * 8, h * 0.30);
      ctx2d.lineTo(cx - arrowDir * 8, h * 0.70);
      ctx2d.closePath();
      ctx2d.fill();
    }, { width: 256, height: 112, roughness: 0.58, metalness: 0.04 });

    const frontDecalMat = makeSignDecalMat(`mat_sign_front_${i + 1}`, spec.dir);
    mountSurfaceDecal(`sign_decal_front_${i + 1}`, plankMesh, frontDecalMat, [plankLen * 0.68, L.plankH * 0.74], {
      face: '+z',
      offsetUV: [spec.dir * plankLen * 0.06, 0],
      surfaceOffset: 0.0045 * S,
      parent: signGroup
    });

    const backDecalMat = makeSignDecalMat(`mat_sign_back_${i + 1}`, -spec.dir);
    mountSurfaceDecal(`sign_decal_back_${i + 1}`, plankMesh, backDecalMat, [plankLen * 0.68, L.plankH * 0.74], {
      face: '-z',
      offsetUV: [-spec.dir * plankLen * 0.06, 0],
      surfaceOffset: 0.0045 * S,
      parent: signGroup
    });
  }

  // 4. Optional cantilevered forged-iron arm & hanging brass trail lantern
  if (L.hasLantern) {
    const lanternGroup = markNamedPart(makeGroup('hanging_lantern_group'));
    animGroup.add(lanternGroup);

    const armStart = [L.postHalf * 0.65, L.lanternArmY, 0];
    const armEnd = [L.postHalf + L.lanternArmLen, L.lanternArmY, 0];
    makeStrutBetween('lantern_arm_beam', armStart, armEnd, 0.018 * S, matIron, {
      embed: 0.022 * S, radialSeg: 8, parent: lanternGroup
    });

    const braceStart = [L.postHalf * 0.65, L.lanternArmY - 0.24 * S, 0];
    const braceEnd = [L.postHalf + L.lanternArmLen * 0.66, L.lanternArmY - 0.008 * S, 0];
    makeStrutBetween('lantern_arm_brace', braceStart, braceEnd, 0.014 * S, matIron, {
      embed: 0.020 * S, radialSeg: 8, parent: lanternGroup
    });

    const scrollPts = [
      [L.postHalf + 0.02 * S, L.lanternArmY - 0.14 * S, 0],
      [L.postHalf + 0.10 * S, L.lanternArmY - 0.15 * S, 0],
      [L.postHalf + 0.16 * S, L.lanternArmY - 0.07 * S, 0],
      [L.postHalf + 0.13 * S, L.lanternArmY - 0.015 * S, 0]
    ];
    const scrollGeo = makeTaperedTube(scrollPts, 0.009 * S, lodSeg(14, 10), 6, { capEnds: true });
    const scrollMesh = makeMesh('lantern_arm_scroll', scrollGeo, matIron);
    lanternGroup.add(scrollMesh);
    scrollGeo.dispose();

    const hookRingGeo = new THREE.TorusGeometry(0.024 * S, 0.007 * S, 6, 12);
    const hookRing = makeMesh('lantern_hook_ring', hookRingGeo, matIron);
    hookRing.position.set(L.lanternHookX, L.lanternArmY - 0.024 * S, 0);
    lanternGroup.add(hookRing);
    hookRingGeo.dispose();

    const lanTopY = L.lanternArmY - 0.125 * S;
    makeStrutBetween(
      'lantern_chain_link',
      [L.lanternHookX, L.lanternArmY - 0.035 * S, 0],
      [L.lanternHookX, lanTopY, 0],
      0.008 * S, matIron,
      { embed: 0.010 * S, radialSeg: 6, parent: lanternGroup }
    );

    const hoodPairs = [
      [0, 0.088 * S],
      [0.028 * S, 0.082 * S],
      [0.056 * S, 0.052 * S],
      [0.105 * S, 0.016 * S],
      [0.118 * S, 0.004 * S],
      [0.102 * S, 0],
      [0, 0]
    ];
    const hoodGeo = bakeConvexEdgeHighlight(makeLatheProfile(hoodPairs, lodSeg(12, 8)));
    const hoodMesh = markNamedPart(makeMesh('lantern_brass_hood', hoodGeo, matBrass));
    hoodMesh.position.set(L.lanternHookX, lanTopY - 0.085 * S, 0);
    lanternGroup.add(hoodMesh);
    hoodGeo.dispose();

    const hoodSnowGeo = makeSmoothBlob(0.082 * S, {
      wSeg: lodSeg(10, 6), hSeg: lodSeg(6, 5), amp: 0.09, freq: 3.0,
      scaleX: 1.04, scaleY: 0.42, scaleZ: 1.04, seed: 91
    });
    const hoodSnow = makeMesh('lantern_hood_snow', hoodSnowGeo, matSnow);
    hoodSnow.position.set(L.lanternHookX, lanTopY - 0.018 * S, 0);
    lanternGroup.add(hoodSnow);
    hoodSnowGeo.dispose();

    const glassH = 0.165 * S;
    const glassMidY = lanTopY - 0.085 * S - glassH * 0.5;
    const glassPairs = [
      [0, 0],
      [0.062 * S, 0.004 * S],
      [0.074 * S, glassH * 0.48],
      [0.068 * S, glassH - 0.004 * S],
      [0, glassH]
    ];
    const glassGeo = makeLatheProfile(glassPairs, lodSeg(12, 8));
    const glassMesh = markNamedPart(makeMesh('lantern_glass_globe', glassGeo, matGlass, false));
    glassMesh.position.set(L.lanternHookX, lanTopY - 0.085 * S - glassH, 0);
    lanternGroup.add(glassMesh);
    glassGeo.dispose();

    const flamePairs = [
      [0, 0],
      [0.026 * S, 0.018 * S],
      [0.024 * S, 0.048 * S],
      [0.012 * S, 0.078 * S],
      [0, 0.098 * S]
    ];
    const flameGeo = makeLatheProfile(flamePairs, lodSeg(10, 6));
    const flameMesh = markNamedPart(makeMesh('lantern_flame_core', flameGeo, matFlame, false));
    flameMesh.position.set(L.lanternHookX, glassMidY - 0.048 * S, 0);
    lanternGroup.add(flameMesh);
    flameGeo.dispose();

    const lanBaseY = lanTopY - 0.085 * S - glassH;
    const basePairs = [
      [0, -0.056 * S],
      [0.016 * S, -0.042 * S],
      [0.072 * S, -0.022 * S],
      [0.088 * S, 0.004 * S],
      [0, 0.006 * S]
    ];
    const lanBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile(basePairs, lodSeg(12, 8)));
    const lanBaseMesh = markNamedPart(makeMesh('lantern_brass_base', lanBaseGeo, matBrass));
    lanBaseMesh.position.set(L.lanternHookX, lanBaseY, 0);
    lanternGroup.add(lanBaseMesh);
    lanBaseGeo.dispose();

    const rCage = 0.082 * S;
    for (let ci = 0; ci < 4; ci++) {
      const ang = (ci * Math.PI * 0.5) + Math.PI * 0.25;
      const cx = L.lanternHookX + Math.cos(ang) * rCage;
      const cz = Math.sin(ang) * rCage;
      makeStrutBetween(
        `lantern_cage_strut_${ci + 1}`,
        [cx, lanBaseY, cz],
        [cx, lanTopY - 0.082 * S, cz],
        0.007 * S, matBrass,
        { embed: 0.010 * S, radialSeg: 6, parent: lanternGroup }
      );
    }
  }

  rivetGeo.dispose();

  // 5. Standard sockets & analytical colliders
  addSocket('top_stack', animGroup, [0, L.capTopY + 0.068 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.lanternHookX, L.lanternHookY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, 0, L.rMound + 0.16 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(baseGroup, {
    name: 'col_cairn_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(animGroup, {
    name: 'col_signpost_envelope',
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