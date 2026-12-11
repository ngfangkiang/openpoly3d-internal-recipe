// Asset: coastal_fish_drying_rack | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Cozy coastal A-frame timber fish drying rack with sculpted hanging catch, slatted shelf,
// weathered signboard, wicker basket, salt keg, and warm night-lit brass dock lantern.

export const meta = {
  id: 'coastal_fish_drying_rack',
  name: 'Coastal Fish Drying Rack',
  pack: 'fishing_cozy',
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
  affordances: ['placeable_floor', 'crafting_station', 'light_source', 'customizable_colorway'],
  sceneTags: ['fishing', 'cozy', 'fish', 'rack', 'coastal', 'dock', 'drying', 'wood', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Left drying crossbar hook for hanging fish or nets',
    slot_2: 'Center drying crossbar hook for hanging fish or catch',
    slot_3: 'Right drying crossbar hook for hanging fish or buoys',
    top_stack: 'Lower slatted wooden shelf for baskets, salt jars, or tackle'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'weathered_cedar',
      options: ['weathered_cedar', 'harbor_pine', 'nordic_birch']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.48,
      min: 1.15,
      max: 1.85,
      step: 0.05
    },
    fishCount: {
      type: 'integer',
      group: 'structure',
      default: 5,
      min: 3,
      max: 6,
      step: 1
    },
    hasSideBasketAndLantern: {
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
      label: 'Harbor Cedar Drying Rack',
      values: { colorway: 'weathered_cedar', accentColor: '', rackWidth: 1.48, fishCount: 5, hasSideBasketAndLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Pine Rack',
      values: { colorway: 'harbor_pine', accentColor: '', rackWidth: 1.15, fishCount: 3, hasSideBasketAndLantern: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Nordic Catch Rack',
      values: { colorway: 'nordic_birch', accentColor: '', rackWidth: 1.85, fishCount: 6, hasSideBasketAndLantern: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Dock Lantern Rack',
      values: { colorway: 'weathered_cedar', accentColor: '#FF9E2C', rackWidth: 1.55, fishCount: 5, hasSideBasketAndLantern: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open-Frame Rack',
      values: { colorway: 'harbor_pine', accentColor: '#00E5FF', rackWidth: 1.70, fishCount: 4, hasSideBasketAndLantern: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_fishing_rod',
    'cozy_tackle_box',
    'harbor_dock_lantern',
    'wicker_fish_basket'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['weathered_cedar', 'harbor_pine', 'nordic_birch'], 'weathered_cedar');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackWidth = clamp(options.rackWidth, 1.15, 1.85, 1.48);
  const fishCount = clampInt(options.fishCount, 3, 6, 5);
  const hasSideBasketAndLantern = options.hasSideBasketAndLantern !== undefined ? Boolean(options.hasSideBasketAndLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, rackWidth, fishCount, hasSideBasketAndLantern, nightMode, scale: scaleVal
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
    weathered_cedar: {
      wood: '#9A6B42',
      woodDark: '#6B4728',
      rope: '#D7C098',
      wicker: '#C59A5B',
      iron: '#3E4652',
      brass: '#D4A24C',
      fishA: '#7FA6C4',
      fishB: '#E08B5A',
      fishC: '#6BA39B',
      glow: '#FF9E2C'
    },
    harbor_pine: {
      wood: '#88684A',
      woodDark: '#5A4330',
      rope: '#DFCFA8',
      wicker: '#B98E52',
      iron: '#353D47',
      brass: '#C99642',
      fishA: '#6E98BD',
      fishB: '#D97B59',
      fishC: '#5E988E',
      glow: '#FFB347'
    },
    nordic_birch: {
      wood: '#B79268',
      woodDark: '#7C5D3D',
      rope: '#E5D7B8',
      wicker: '#CFA86E',
      iron: '#454E5A',
      brass: '#DEAF58',
      fishA: '#8AB2CE',
      fishB: '#E69A6B',
      fishC: '#77AEA6',
      glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.weathered_cedar;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rackW = rackWidth * S;
  const halfSpan = rackW * 0.44;
  const rackD = 0.84 * S;
  const skidH = 0.085 * S;
  const skidW = 0.105 * S;
  const apexY = 1.50 * S;
  const legTopY = apexY + 0.12 * S;
  const legBotY = skidH * 0.62;
  const legBotZ = rackD * 0.37;
  const legTopZ = -0.055 * S;
  const rLeg = 0.036 * S;
  const rRidge = 0.042 * S;
  const ridgeY = apexY + 0.045 * S;
  const ridgeLeftX = -halfSpan - 0.18 * S;
  const ridgeRightX = halfSpan + (hasSideBasketAndLantern ? 0.30 * S : 0.18 * S);
  const shelfY = 0.36 * S;
  const slatH = 0.026 * S;
  const shelfTopY = shelfY + 0.026 * S + slatH;
  const signY = 1.18 * S;
  const rBasket = 0.20 * S;
  const basketH = 0.31 * S;
  const rLantern = 0.078 * S;
  const lanternH = 0.22 * S;
  const rKeg = 0.115 * S;
  const kegH = 0.24 * S;

  const L = strictLayout({
    S, rackW, halfSpan, rackD, skidH, skidW, apexY, legTopY, legBotY, legBotZ, legTopZ,
    rLeg, rRidge, ridgeY, ridgeLeftX, ridgeRightX, shelfY, slatH, shelfTopY, signY,
    rBasket, basketH, rLantern, lanternH, rKeg, kegH, fishCount, hasSideBasketAndLantern
  });

  const smooth = roleProfile.smoothness || 2.35;
  const weather = roleProfile.weatheringPreset || 'subtle';

  const matWood = makeMat('mat_rack_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.78, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: weather
  });
  const matWoodDark = makeMat('mat_rack_wood_dark', 'secondary_trim', {
    color: pal.woodDark, roughness: 0.74, metalness: 0.03, microTexture: true, microKind: 'wood', weathering: weather
  });
  const matRope = makeMat('mat_rack_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'woven_basket'
  });
  const matWicker = makeMat('mat_rack_wicker', 'wood_natural', {
    color: pal.wicker, roughness: 0.82, metalness: 0.02, microTexture: true, microKind: 'woven_basket'
  });
  const matIron = makeMat('mat_rack_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_rack_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matFishA = makeMat('mat_fish_blue', 'organic_skin', {
    color: pal.fishA, roughness: 0.42, metalness: 0.14, microTexture: true, microKind: 'scales'
  });
  const matFishB = makeMat('mat_fish_coral', 'organic_skin', {
    color: pal.fishB, roughness: 0.44, metalness: 0.12, microTexture: true, microKind: 'scales'
  });
  const matFishC = makeMat('mat_fish_teal', 'organic_skin', {
    color: pal.fishC, roughness: 0.42, metalness: 0.14, microTexture: true, microKind: 'scales'
  });
  const matFishEye = makeMat('mat_fish_eye', 'glass_clear', {
    color: '#1C222B', roughness: 0.10, metalness: 0.12
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#D8F1FF', roughness: 0.10, metalness: 0.10, transparent: true, opacity: 0.34, depthWrite: false
  });
  const matFlame = makeMat('mat_lantern_flame', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.04,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.weathered_cedar;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
    if (matByName.mat_rack_wood_dark) matByName.mat_rack_wood_dark.color.set(p.woodDark);
    if (matByName.mat_rack_rope) matByName.mat_rack_rope.color.set(p.rope);
    if (matByName.mat_rack_wicker) matByName.mat_rack_wicker.color.set(p.wicker);
    if (matByName.mat_rack_iron) matByName.mat_rack_iron.color.set(p.iron);
    if (matByName.mat_rack_brass) matByName.mat_rack_brass.color.set(p.brass);
    if (matByName.mat_fish_blue) matByName.mat_fish_blue.color.set(p.fishA);
    if (matByName.mat_fish_coral) matByName.mat_fish_coral.color.set(p.fishB);
    if (matByName.mat_fish_teal) matByName.mat_fish_teal.color.set(p.fishC);
    if (matByName.mat_lantern_flame) {
      matByName.mat_lantern_flame.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_flame, gHex, 0.18);
      setNightEmissive(matByName.mat_lantern_flame, gHex, 1.55);
    }
  });

  const evalLegZ = (yVal) => {
    const t = (yVal - L.legBotY) / (L.legTopY - L.legBotY);
    return L.legBotZ * (1 - t) + L.legTopZ * t;
  };

  // ---- Primary: A-Frame Timber Skids, Crossed Legs & Apex Ridge Pole ----
  const skidGeo = makeRoundedBox(L.skidW, L.skidH, L.rackD, 0.016 * S, 2, smooth);
  const footCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW + 0.016 * S, L.skidH * 0.72, 0.075 * S, 0.010 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  const pegGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, L.skidW + 0.032 * S, 8);
  pegGeo.rotateZ(Math.PI / 2);

  for (const [si, sx] of [-1, 1].entries()) {
    const tag = sx > 0 ? 'l' : 'r';
    const baseX = sx * L.halfSpan;

    const skid = markNamedPart(makeMesh(`rack_skid_${tag}`, skidGeo, matWoodDark));
    skid.position.set(baseX, L.skidH * 0.5, 0);
    animGroup.add(skid);

    for (const sz of [-1, 1]) {
      const cap = makeMesh(`skid_iron_cap_${tag}_${sz > 0 ? 'f' : 'b'}`, footCapGeo, matIron);
      cap.position.set(baseX, L.skidH * 0.44, sz * (L.rackD * 0.5 - 0.045 * S));
      animGroup.add(cap);

      const rv = makeMesh(`skid_rivet_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      rv.position.set(baseX + sx * (L.skidW * 0.5 + 0.010 * S), L.skidH * 0.52, sz * (L.rackD * 0.5 - 0.045 * S));
      animGroup.add(rv);
    }

    const frontLegX = baseX - sx * 0.015 * S;
    const rearLegX = baseX + sx * 0.015 * S;

    const legF = makeStrutBetween(
      `aframe_leg_f_${tag}`,
      [frontLegX, L.legBotY, L.legBotZ],
      [frontLegX, L.legTopY, L.legTopZ],
      [L.rLeg * 1.06, L.rLeg * 0.88],
      matWood,
      { embedA: 0.025 * S, embedB: 0.0, radialSeg: 10, parent: animGroup }
    );
    markNamedPart(legF);

    const legB = makeStrutBetween(
      `aframe_leg_b_${tag}`,
      [rearLegX, L.legBotY, -L.legBotZ],
      [rearLegX, L.legTopY, -L.legTopZ],
      [L.rLeg * 1.06, L.rLeg * 0.88],
      matWood,
      { embedA: 0.025 * S, embedB: 0.0, radialSeg: 10, parent: animGroup }
    );
    markNamedPart(legB);

    const zShelf = evalLegZ(L.shelfY);
    makeStrutBetween(
      `aframe_side_tie_${tag}`,
      [baseX, L.shelfY, -zShelf - 0.03 * S],
      [baseX, L.shelfY, zShelf + 0.03 * S],
      [0.028 * S, 0.028 * S],
      matWoodDark,
      { embed: 0.015 * S, radialSeg: 10, parent: animGroup }
    );

    const zMid = evalLegZ(L.signY * 0.72);
    makeStrutBetween(
      `aframe_upper_tie_${tag}`,
      [baseX, L.signY * 0.72, -zMid - 0.02 * S],
      [baseX, L.signY * 0.72, zMid + 0.02 * S],
      [0.022 * S, 0.022 * S],
      matWoodDark,
      { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );

    // Rope lashing wrap around the A-frame apex X-joint
    for (let li = 0; li < 3; li++) {
      const lashRing = makeMesh(
        `apex_lashing_${tag}_${li + 1}`,
        new THREE.TorusGeometry(0.056 * S, 0.012 * S, 7, 14),
        matRope
      );
      lashRing.position.set(baseX, L.apexY - 0.018 * S + li * 0.019 * S, 0);
      lashRing.rotation.set(Math.PI * 0.5 + (li - 1) * 0.14, (si === 0 ? 1 : -1) * 0.18, 0);
      animGroup.add(lashRing);
    }

    const bolt = makeMesh(`apex_peg_${tag}`, pegGeo, matIron);
    bolt.position.set(baseX, L.apexY - 0.005 * S, 0);
    animGroup.add(bolt);
  }
  skidGeo.dispose();
  footCapGeo.dispose();
  rivetGeo.dispose();
  pegGeo.dispose();

  // Ridge pole spanning across both A-frames with right overhang
  const ridgeLen = L.ridgeRightX - L.ridgeLeftX;
  const ridgeCenterX = (L.ridgeLeftX + L.ridgeRightX) * 0.5;
  const ridgeGeo = makeLatheProfile([
    [0, -ridgeLen * 0.5],
    [L.rRidge * 0.82, -ridgeLen * 0.5 + 0.022 * S],
    [L.rRidge, -ridgeLen * 0.42],
    [L.rRidge * 0.96, 0],
    [L.rRidge * 1.02, ridgeLen * 0.42],
    [L.rRidge * 0.80, ridgeLen * 0.5 - 0.022 * S],
    [0, ridgeLen * 0.5]
  ], 12);
  ridgeGeo.rotateZ(-Math.PI / 2);
  const ridgeMesh = markNamedPart(makeMesh('rack_ridge_pole', ridgeGeo, matWood));
  ridgeMesh.position.set(ridgeCenterX, L.ridgeY, 0);
  animGroup.add(ridgeMesh);
  ridgeGeo.dispose();

  // Iron end bands on the ridge pole
  const ridgeBandGeo = new THREE.TorusGeometry(L.rRidge * 0.98, 0.009 * S, 7, 14);
  ridgeBandGeo.rotateY(Math.PI / 2);
  for (const [bi, bx] of [[1, L.ridgeLeftX + 0.06 * S], [2, L.ridgeRightX - 0.06 * S]]) {
    const band = makeMesh(`ridge_iron_band_${bi}`, ridgeBandGeo, matIron);
    band.position.set(bx, L.ridgeY, 0);
    animGroup.add(band);
  }
  ridgeBandGeo.dispose();

  // ---- Secondary: Slatted Lower Shelf, Rear Rope Coil & Front Signboard ----
  const zShelfSpan = evalLegZ(L.shelfY) - 0.06 * S;
  const slatCount = 4;
  const slatD = (zShelfSpan * 1.85) / slatCount - 0.018 * S;
  const slatGeo = makeRoundedBox(L.halfSpan * 2.0 + 0.08 * S, L.slatH, slatD, 0.006 * S, 1, 2.6);
  for (let i = 0; i < slatCount; i++) {
    const u = slatCount > 1 ? i / (slatCount - 1) : 0.5;
    const sz = -zShelfSpan * 0.82 + u * (zShelfSpan * 1.64);
    const slat = makeMesh(`shelf_slat_${i + 1}`, slatGeo, i % 2 === 0 ? matWood : matWoodDark);
    slat.position.set(0, L.shelfTopY - L.slatH * 0.5, sz);
    slat.rotation.y = (rand() - 0.5) * 0.015;
    animGroup.add(slat);
  }
  slatGeo.dispose();

  // Upper front & rear cross braces for structural rigidity and 4-view detail
  const zSign = evalLegZ(L.signY);
  const frontBrace = makeStrutBetween(
    'front_sign_brace',
    [-L.halfSpan, L.signY, zSign],
    [L.halfSpan, L.signY, zSign],
    [0.022 * S, 0.022 * S],
    matWoodDark,
    { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
  );
  markNamedPart(frontBrace);

  const rearBraceY = L.shelfY + 0.44 * S;
  const zRearBrace = -evalLegZ(rearBraceY);
  makeStrutBetween(
    'rear_cross_brace',
    [-L.halfSpan, rearBraceY, zRearBrace],
    [L.halfSpan, rearBraceY, zRearBrace],
    [0.022 * S, 0.022 * S],
    matWoodDark,
    { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
  );

  // Back-3/4 visual storytelling: coiled hemp fishing rope draped on rear brace
  const coilGroup = makeGroup('rear_rope_coil');
  coilGroup.position.set(-L.halfSpan * 0.42, rearBraceY - 0.095 * S, zRearBrace - 0.018 * S);
  for (let ci = 0; ci < 3; ci++) {
    const cRing = makeMesh(`rope_coil_loop_${ci + 1}`, new THREE.TorusGeometry(0.105 * S, 0.014 * S, 8, 16), matRope);
    cRing.position.set(0, 0, -ci * 0.018 * S);
    cRing.rotation.set(0.08 * ci, 0.14 * (ci - 1), 0);
    coilGroup.add(cRing);
  }
  animGroup.add(coilGroup);

  // Weathered timber signboard on front upper brace with crisp 256px canvas decal
  const signW = Math.min(L.halfSpan * 1.15, 0.62 * S);
  const signH = 0.155 * S;
  const signD = 0.028 * S;
  const signGeo = makeRoundedBox(signW, signH, signD, 0.008 * S, 1, 2.6);
  const signMesh = markNamedPart(makeMesh('catch_signboard', signGeo, matWoodDark));
  signMesh.position.set(0, L.signY + 0.01 * S, zSign + 0.032 * S);
  signMesh.rotation.z = -0.025;
  animGroup.add(signMesh);
  signGeo.dispose();

  const matSignDecal = makeCanvasDecal('mat_catch_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4B321C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D9B06C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF3D6';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FRESH CATCH', w * 0.5, h * 0.52, w - 44);
  }, { width: 256, height: 96, roughness: 0.62, metalness: 0.04 });

  mountSurfaceDecal('catch_sign_decal', signMesh, matSignDecal, [signW * 0.88, signH * 0.80], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: signMesh
  });

  // ---- Hero Focal Point: Sculpted Hanging Fish Row (Swaying Pivot) ----
  const fishRowPivot = markNamedPart(mountPivotAtLocal('fish_row_pivot', animGroup, [0, L.ridgeY, 0], {
    role: 'hanging_sway',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-12, 12], z: [-6, 6] },
    idleMotion: { swayAmpDeg: 2.5, swayHz: 0.45 }
  }));

  const fishMats = [matFishA, matFishB, matFishC];
  const makeSculptedFish = (name, len, rBody, bodyMat) => {
    const fg = makeGroup(name);
    // Plump stylized fish body oriented head-down (-Y) to tail-up (0)
    const bodyGeo = makeLatheProfile([
      [0, -len],
      [rBody * 0.55, -len * 0.90],
      [rBody * 0.96, -len * 0.66],
      [rBody * 1.0, -len * 0.44],
      [rBody * 0.72, -len * 0.22],
      [rBody * 0.30, -len * 0.08],
      [0, 0]
    ], 12, [0.58, 1.0, 1.08]);
    const bodyMesh = makeMesh(`${name}_body`, bodyGeo, bodyMat);
    fg.add(bodyMesh);
    bodyGeo.dispose();

    // Forked tail fin at top (y = 0)
    const tailPts = [
      [0, -0.015 * S],
      [rBody * 1.15, 0.075 * S],
      [rBody * 0.32, 0.032 * S],
      [0, 0.018 * S],
      [-rBody * 0.32, 0.032 * S],
      [-rBody * 1.15, 0.075 * S]
    ];
    const tailGeo = makeBeveledExtrude(tailPts, 0.012 * S, 0.003 * S, { axis: 'x', bevelSegments: 1 });
    const tailMesh = makeMesh(`${name}_tail`, tailGeo, bodyMat);
    tailMesh.position.set(0, 0.01 * S, 0);
    fg.add(tailMesh);
    tailGeo.dispose();

    // Dorsal fin along +Z spine
    const dorsalPts = [
      [0, -len * 0.28],
      [rBody * 0.78, -len * 0.46],
      [rBody * 0.55, -len * 0.68],
      [0, -len * 0.74]
    ];
    const dorsalGeo = makeBeveledExtrude(dorsalPts, 0.010 * S, 0.0025 * S, { axis: 'x', bevelSegments: 1 });
    const dorsalMesh = makeMesh(`${name}_dorsal`, dorsalGeo, bodyMat);
    dorsalMesh.position.set(0, 0, rBody * 0.68);
    fg.add(dorsalMesh);
    dorsalGeo.dispose();

    // Twin glossy eyes near head
    const eyeGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
    for (const ex of [-1, 1]) {
      const eye = makeMesh(`${name}_eye_${ex > 0 ? 'l' : 'r'}`, eyeGeo, matFishEye, false);
      eye.position.set(ex * rBody * 0.44, -len * 0.80, rBody * 0.34);
      fg.add(eye);
    }
    eyeGeo.dispose();
    return fg;
  };

  const spanFish = L.halfSpan * 1.54;
  for (let i = 0; i < L.fishCount; i++) {
    const u = L.fishCount > 1 ? i / (L.fishCount - 1) : 0.5;
    const fx = -spanFish * 0.5 + u * spanFish;
    const dropLen = (0.21 + (i % 3) * 0.032 + (rand() - 0.5) * 0.018) * S;
    const fLen = (0.33 + ((i + 1) % 3) * 0.038) * S;
    const rFish = (0.058 + (i % 2) * 0.010) * S;

    // Hemp loop wrapped around ridge pole
    const hookLoop = makeMesh(`fish_loop_${i + 1}`, new THREE.TorusGeometry(L.rRidge * 1.05, 0.008 * S, 6, 12), matRope);
    hookLoop.rotation.y = Math.PI / 2;
    hookLoop.position.set(fx, 0, 0);
    fishRowPivot.add(hookLoop);

    // Twine cord bridging ridge pole to fish tail
    makeStrutBetween(
      `fish_twine_${i + 1}`,
      [fx, -L.rRidge * 0.5, 0],
      [fx, -dropLen - 0.02 * S, 0],
      [0.006 * S, 0.006 * S],
      matRope,
      { embed: 0.012 * S, radialSeg: 6, parent: fishRowPivot }
    );

    const fishObj = makeSculptedFish(`drying_fish_${i + 1}`, fLen, rFish, fishMats[i % fishMats.length]);
    fishObj.position.set(fx, -dropLen, 0);
    fishObj.rotation.set((rand() - 0.5) * 0.08, (i % 2 === 0 ? 0.35 : -0.35) + (rand() - 0.5) * 0.25, (rand() - 0.5) * 0.06);
    fishRowPivot.add(fishObj);
  }

  // ---- Shelf Props: Wooden Salt Keg & Filleting Board ----
  const kegGroup = makeGroup('shelf_salt_keg');
  kegGroup.position.set(L.halfSpan * 0.46, L.shelfTopY - 0.004 * S, 0.02 * S);
  const kegGeo = makeLatheProfile([
    [0, 0],
    [L.rKeg * 0.86, 0],
    [L.rKeg, L.kegH * 0.48],
    [L.rKeg * 0.88, L.kegH],
    [0, L.kegH]
  ], 12);
  const kegMesh = markNamedPart(makeMesh('salt_keg_body', kegGeo, matWood));
  kegGroup.add(kegMesh);
  kegGeo.dispose();

  const hoopGeo = new THREE.TorusGeometry(L.rKeg * 0.94, 0.009 * S, 6, 14);
  hoopGeo.rotateX(Math.PI / 2);
  for (const [hi, hy] of [[1, L.kegH * 0.22], [2, L.kegH * 0.78]]) {
    const hoop = makeMesh(`salt_keg_hoop_${hi}`, hoopGeo, matIron);
    hoop.position.set(0, hy, 0);
    kegGroup.add(hoop);
  }
  hoopGeo.dispose();
  animGroup.add(kegGroup);

  const boardGeo = makeRoundedBox(0.32 * S, 0.022 * S, 0.19 * S, 0.007 * S, 1, 2.4);
  const boardMesh = makeMesh('fillet_board', boardGeo, matWood);
  boardMesh.position.set(-L.halfSpan * 0.26, L.shelfTopY + 0.009 * S, 0.03 * S);
  boardMesh.rotation.y = 0.18;
  animGroup.add(boardMesh);
  boardGeo.dispose();

  // ---- Conditional Asymmetric Props: Wicker Catch Basket & Hanging Brass Lantern ----
  if (L.hasSideBasketAndLantern) {
    // 1. Hollow Wicker Catch Basket on floor outside left skid (sum-of-radii spaced)
    const basketX = -(L.halfSpan + L.skidW * 0.5 + L.rBasket + 0.055 * S);
    const basketZ = 0.08 * S;
    const basketGroup = markNamedPart(makeGroup('wicker_catch_basket'));
    basketGroup.position.set(basketX, 0, basketZ);

    const basketGeo = makeLatheProfile([
      [0, 0],
      [L.rBasket * 0.78, 0],
      [L.rBasket * 0.98, L.basketH * 0.45],
      [L.rBasket * 1.04, L.basketH * 0.92],
      [L.rBasket * 0.98, L.basketH],
      [L.rBasket * 0.86, L.basketH],
      [L.rBasket * 0.80, L.basketH * 0.28],
      [0, L.basketH * 0.24]
    ], 14);
    const basketMesh = makeMesh('wicker_basket_shell', basketGeo, matWicker);
    basketGroup.add(basketMesh);
    basketGeo.dispose();

    const rimRopeGeo = new THREE.TorusGeometry(L.rBasket * 0.96, 0.016 * S, 8, 16);
    rimRopeGeo.rotateX(Math.PI / 2);
    const rimRope = makeMesh('wicker_basket_rim', rimRopeGeo, matRope);
    rimRope.position.set(0, L.basketH - 0.008 * S, 0);
    basketGroup.add(rimRope);
    rimRopeGeo.dispose();

    // Two freshly caught fish peeking out of the basket
    const bFish1 = makeSculptedFish('basket_fish_1', 0.30 * S, 0.056 * S, matFishA);
    bFish1.position.set(-0.04 * S, L.basketH * 1.08, 0.02 * S);
    bFish1.rotation.set(0.28, 0.6, 0.42);
    basketGroup.add(bFish1);

    const bFish2 = makeSculptedFish('basket_fish_2', 0.28 * S, 0.052 * S, matFishB);
    bFish2.position.set(0.05 * S, L.basketH * 1.02, -0.03 * S);
    bFish2.rotation.set(-0.22, -0.5, -0.35);
    basketGroup.add(bFish2);

    animGroup.add(basketGroup);

    // 2. Hanging Brass Dock Lantern on right overhang
    const lanternX = L.halfSpan + 0.20 * S;
    const lanternPivot = markNamedPart(mountPivotAtLocal('lantern_pivot', animGroup, [lanternX, L.ridgeY - L.rRidge * 0.5, 0], {
      role: 'lantern_sway',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-15, 15], z: [-15, 15] },
      idleMotion: { swayAmpDeg: 3.5, swayHz: 0.55 }
    }));

    const hangerLoop = makeMesh('lantern_pole_loop', new THREE.TorusGeometry(L.rRidge * 1.08, 0.009 * S, 6, 12), matIron);
    hangerLoop.rotation.y = Math.PI / 2;
    hangerLoop.position.set(0, L.rRidge * 0.5, 0);
    lanternPivot.add(hangerLoop);

    const chainDrop = 0.16 * S;
    makeStrutBetween(
      'lantern_chain_rod',
      [0, 0, 0],
      [0, -chainDrop, 0],
      [0.008 * S, 0.008 * S],
      matIron,
      { embed: 0.012 * S, radialSeg: 6, parent: lanternPivot }
    );

    const lanternTopY = -chainDrop;
    const capGeo = makeLatheProfile([
      [0, 0.025 * S],
      [L.rLantern * 0.45, 0.018 * S],
      [L.rLantern * 1.18, -0.032 * S],
      [L.rLantern * 0.92, -0.044 * S],
      [0, -0.044 * S]
    ], 12);
    const capMesh = makeMesh('lantern_brass_cap', capGeo, matBrass);
    capMesh.position.set(0, lanternTopY, 0);
    lanternPivot.add(capMesh);
    capGeo.dispose();

    const baseGeo = makeLatheProfile([
      [0, -L.lanternH],
      [L.rLantern * 1.05, -L.lanternH],
      [L.rLantern * 0.96, -L.lanternH + 0.040 * S],
      [0, -L.lanternH + 0.040 * S]
    ], 12);
    const baseMesh = makeMesh('lantern_brass_base', baseGeo, matBrass);
    baseMesh.position.set(0, lanternTopY, 0);
    lanternPivot.add(baseMesh);
    baseGeo.dispose();

    const glassGeo = new THREE.CylinderGeometry(L.rLantern * 0.78, L.rLantern * 0.72, L.lanternH - 0.075 * S, 12);
    const glassMesh = makeMesh('lantern_glass_globe', glassGeo, matGlass, false);
    glassMesh.position.set(0, lanternTopY - L.lanternH * 0.5, 0);
    lanternPivot.add(glassMesh);
    glassGeo.dispose();

    const flameGeo = makeLatheProfile([
      [0, -0.032 * S],
      [0.026 * S, -0.012 * S],
      [0.020 * S, 0.022 * S],
      [0, 0.048 * S]
    ], 10);
    const flameMesh = markNamedPart(makeMesh('lantern_flame_core', flameGeo, matFlame, false));
    flameMesh.position.set(0, lanternTopY - L.lanternH * 0.54, 0);
    lanternPivot.add(flameMesh);
    flameGeo.dispose();

    for (let gi = 0; gi < 4; gi++) {
      const ang = (gi / 4) * Math.PI * 2 + Math.PI * 0.25;
      const gx = Math.cos(ang) * L.rLantern * 0.88;
      const gz = Math.sin(ang) * L.rLantern * 0.88;
      makeStrutBetween(
        `lantern_guard_${gi + 1}`,
        [gx, lanternTopY - 0.038 * S, gz],
        [gx, lanternTopY - L.lanternH + 0.034 * S, gz],
        [0.006 * S, 0.006 * S],
        matIron,
        { embed: 0.008 * S, radialSeg: 6, parent: lanternPivot }
      );
    }
  }

  // ---- Standard Sockets & Colliders ----
  addSocket('slot_1', fishRowPivot, [-L.halfSpan * 0.55, -L.rRidge, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', fishRowPivot, [0, -L.rRidge, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_3', fishRowPivot, [L.halfSpan * 0.55, -L.rRidge, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, L.shelfTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_fish_rack_frame',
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