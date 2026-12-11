// Asset: waterproof_nylon_tarp | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Sculpted catenary waterproof ripstop nylon tarp shelter with telescoping poles, guylines, stakes, groundsheet & camp lantern.

export const meta = {
  id: 'waterproof_nylon_tarp',
  name: 'Waterproof Nylon Tarp',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'shelter_canopy', 'camp_station', 'customizable_colorway'],
  sceneTags: ['camping', 'outdoor', 'tarp', 'shelter', 'nylon', 'waterproof', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front shelter entrance threshold facing +Z',
    interior_socket: 'Sheltered floor center under the tarp for camp gear or backpacks',
    ridge_hook: 'Underside of the ridge line for hanging camp lanterns or small tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'alpine_orange',
      options: ['alpine_orange', 'ranger_olive', 'glacier_teal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tarpSpan: {
      type: 'number',
      group: 'proportion',
      default: 2.30,
      min: 1.80,
      max: 2.80,
      step: 0.10
    },
    hasGroundsheet: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCampLantern: {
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
      label: 'Alpine Orange Camp Tarp',
      values: { colorway: 'alpine_orange', accentColor: '', tarpSpan: 2.30, hasGroundsheet: true, hasCampLantern: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Ultralight Bivy Tarp',
      values: { colorway: 'ranger_olive', accentColor: '', tarpSpan: 1.80, hasGroundsheet: false, hasCampLantern: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Expedition Base Tarp',
      values: { colorway: 'glacier_teal', accentColor: '', tarpSpan: 2.80, hasGroundsheet: true, hasCampLantern: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Camp Lantern Tarp',
      values: { colorway: 'alpine_orange', accentColor: '#FF9E2C', tarpSpan: 2.30, hasGroundsheet: true, hasCampLantern: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Trail Shelter',
      values: { colorway: 'ranger_olive', accentColor: '#00E5FF', tarpSpan: 2.50, hasGroundsheet: true, hasCampLantern: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'camping_folding_chair',
    'portable_camp_stove',
    'brass_camping_lantern',
    'insulated_cooler_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeFlaredRoof, evalFlaredRoofY, makeLatheProfile,
    makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['alpine_orange', 'ranger_olive', 'glacier_teal'], 'alpine_orange');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tarpSpan = clamp(options.tarpSpan, 1.80, 2.80, 2.30);
  const hasGroundsheet = options.hasGroundsheet !== undefined ? Boolean(options.hasGroundsheet) : true;
  const hasCampLantern = options.hasCampLantern !== undefined ? Boolean(options.hasCampLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, tarpSpan, hasGroundsheet, hasCampLantern, nightMode, scale: scaleVal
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
    alpine_orange: { tarp: '#D9642B', trim: '#343B44', pole: '#B8C4D0', brass: '#D4A24C', sheet: '#3D4652', gear: '#3B6E52', glow: '#FF9E2C' },
    ranger_olive:  { tarp: '#4B6B47', trim: '#2E332B', pole: '#9AA5B1', brass: '#CFA049', sheet: '#383C36', gear: '#8C5E3C', glow: '#FFB347' },
    glacier_teal:  { tarp: '#2B7D8C', trim: '#2A3440', pole: '#C4D0DC', brass: '#D8A94F', sheet: '#34404D', gear: '#C9563C', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.alpine_orange;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const tarpW = tarpSpan * S;
  const tarpD = tarpSpan * 1.12 * S;
  const tarpThick = 0.022 * S;
  const eaveY = 0.72 * S;
  const ridgeRise = 0.74 * S;
  const ridgeY = eaveY + ridgeRise;
  const catenarySag = 0.14 * S;
  const poleZ = tarpD * 0.5 - 0.05 * S;
  const rPole = 0.024 * S;
  const rCollar = 0.035 * S;
  const rStake = 0.014 * S;
  const rGuy = 0.0065 * S;
  const guySpreadX = tarpW * 0.5 + 0.48 * S;
  const guySpreadZ = tarpD * 0.5 + 0.42 * S;
  const sheetW = tarpW * 0.72;
  const sheetD = tarpD * 0.76;
  const sheetH = 0.024 * S;
  const rPad = 0.095 * S;
  const padLen = 0.62 * S;
  const rBag = 0.13 * S;
  const bagH = 0.36 * S;
  const rLantern = 0.068 * S;

  const L = strictLayout({
    S, tarpW, tarpD, tarpThick, eaveY, ridgeRise, ridgeY, catenarySag,
    poleZ, rPole, rCollar, rStake, rGuy, guySpreadX, guySpreadZ,
    sheetW, sheetD, sheetH, rPad, padLen, rBag, bagH, rLantern
  });

  const matTarp = makeMat('mat_tarp_nylon', 'cloth_accent', {
    color: pal.tarp, roughness: 0.46, metalness: 0.04,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.45,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_tarp_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'cloth', normalScale: 0.4
  });
  const matPole = makeMat('mat_tarp_pole', 'metal_hardware', {
    color: pal.pole, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal', normalScale: 0.25
  });
  const matBrass = makeMat('mat_tarp_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90
  });
  const matSheet = makeMat('mat_tarp_groundsheet', 'primary_surface', {
    color: pal.sheet, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'rubber', normalScale: 0.45
  });
  const matGear = makeMat('mat_tarp_gear', 'cloth_accent', {
    color: pal.gear, roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: 'leather', normalScale: 0.5
  });
  const matGlass = makeMat('mat_tarp_glass', 'glass_clear', {
    color: '#DDF2FA', roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_tarp_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.alpine_orange;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_tarp_nylon) matByName.mat_tarp_nylon.color.set(p.tarp);
    if (matByName.mat_tarp_trim) matByName.mat_tarp_trim.color.set(p.trim);
    if (matByName.mat_tarp_pole) matByName.mat_tarp_pole.color.set(p.pole);
    if (matByName.mat_tarp_brass) matByName.mat_tarp_brass.color.set(p.brass);
    if (matByName.mat_tarp_groundsheet) matByName.mat_tarp_groundsheet.color.set(p.sheet);
    if (matByName.mat_tarp_gear) matByName.mat_tarp_gear.color.set(p.gear);
    if (matByName.mat_tarp_glow) {
      matByName.mat_tarp_glow.color.set(gHex);
      setDayEmissive(matByName.mat_tarp_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_tarp_glow, gHex, 1.55);
    }
  });

  // 1. Primary Sculpted Waterproof Ripstop Nylon Canopy
  const tarpGeo = makeFlaredRoof(L.tarpW, L.ridgeRise, L.tarpD, L.tarpThick, L.catenarySag, { ridgeAxis: 'z' });
  const tarpMesh = markNamedPart(makeMesh('tarp_canopy', tarpGeo, matTarp));
  tarpMesh.position.set(0, L.eaveY, 0);
  animGroup.add(tarpMesh);
  tarpGeo.dispose();

  const ridgeTapeGeo = makeRoundedBox(0.085 * S, 0.018 * S, L.tarpD + 0.025 * S, 0.006 * S, 2, 2.3);
  const ridgeTape = markNamedPart(makeMesh('tarp_ridge_tape', ridgeTapeGeo, matTrim));
  ridgeTape.position.set(0, L.ridgeY + L.tarpThick * 0.45, 0);
  animGroup.add(ridgeTape);
  ridgeTapeGeo.dispose();

  const yEaveEdge = evalFlaredRoofY(L.tarpW * 0.5, 0, L.tarpW, L.ridgeRise, L.tarpD, L.catenarySag, { ridgeAxis: 'z' });
  const yEaveIn = evalFlaredRoofY(L.tarpW * 0.5 - 0.12 * S, 0, L.tarpW, L.ridgeRise, L.tarpD, L.catenarySag, { ridgeAxis: 'z' });
  const eaveSlopeRad = Math.atan2(yEaveIn - yEaveEdge, 0.12 * S);

  const hemGeo = makeRoundedBox(0.055 * S, 0.016 * S, L.tarpD + 0.012 * S, 0.005 * S, 1, 2.4);
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const hem = makeMesh(`tarp_hem_${sideTag}`, hemGeo, matTrim);
    hem.position.set(sx * (L.tarpW * 0.5 - 0.015 * S), L.eaveY + yEaveEdge + 0.008 * S, 0);
    hem.rotation.z = -sx * eaveSlopeRad;
    animGroup.add(hem);
  }
  hemGeo.dispose();

  // 2. Reinforced Tie-Out Patches, Brass Grommets, Guylines, Tensioners & Stakes
  const patchGeo = makeRoundedBox(0.11 * S, 0.016 * S, 0.11 * S, 0.018 * S, 2, 2.3);
  const grommetGeo = new THREE.TorusGeometry(0.022 * S, 0.007 * S, 8, 14);
  const tensionerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.018 * S, 0.058 * S, 0.006 * S, 1, 2.4));
  const stakeCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.020 * S, 0.022 * S, 0.006 * S, 1, 2.5));

  const eaveZSlots = [
    ['f', L.tarpD * 0.5 - 0.02 * S, L.guySpreadZ],
    ['m', 0, 0],
    ['b', -L.tarpD * 0.5 + 0.02 * S, -L.guySpreadZ]
  ];
  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    for (const [zTag, pz, stakeZ] of eaveZSlots) {
      const ySurf = L.eaveY + evalFlaredRoofY(sx * (L.tarpW * 0.5 - 0.03 * S), pz, L.tarpW, L.ridgeRise, L.tarpD, L.catenarySag, { ridgeAxis: 'z' });
      const patch = makeMesh(`tarp_patch_${sideTag}_${zTag}`, patchGeo, matTrim);
      patch.position.set(sx * (L.tarpW * 0.5 - 0.035 * S), ySurf + 0.009 * S, pz);
      patch.rotation.z = -sx * eaveSlopeRad;
      animGroup.add(patch);

      const gx = sx * (L.tarpW * 0.5 + 0.014 * S);
      const gy = ySurf - 0.006 * S;
      const grommet = makeMesh(`tarp_grommet_${sideTag}_${zTag}`, grommetGeo, matBrass);
      grommet.position.set(gx, gy, pz);
      grommet.rotation.x = Math.PI * 0.5;
      grommet.rotation.y = sx * eaveSlopeRad;
      animGroup.add(grommet);

      const stBaseX = sx * (zTag === 'm' ? L.guySpreadX + 0.06 * S : L.guySpreadX);
      const stBaseZ = stakeZ;
      const leanX = sx * 0.055 * S;
      const leanZ = zTag === 'm' ? 0 : Math.sign(stakeZ) * 0.04 * S;
      const stTopY = 0.14 * S;
      const stTop = [stBaseX + leanX, stTopY, stBaseZ + leanZ];

      const stake = makeStrutBetween(`tarp_stake_${sideTag}_${zTag}`, [stBaseX, 0, stBaseZ], stTop, [L.rStake * 0.72, L.rStake], matPole, {
        embedA: 0, embedB: 0.006 * S, radialSeg: 8, parent: animGroup
      });
      stake.castShadow = true;

      const cap = makeMesh(`tarp_stake_cap_${sideTag}_${zTag}`, stakeCapGeo, matBrass);
      cap.position.set(stTop[0], stTop[1] + 0.004 * S, stTop[2]);
      cap.rotation.y = Math.atan2(gx - stBaseX, pz - stBaseZ);
      animGroup.add(cap);

      const hookPt = [stBaseX + leanX * 0.78, stTopY * 0.76, stBaseZ + leanZ * 0.78];
      makeStrutBetween(`tarp_guyline_${sideTag}_${zTag}`, [gx, gy, pz], hookPt, L.rGuy, matTrim, {
        embedA: 0.006 * S, embedB: 0.006 * S, radialSeg: 6, parent: animGroup
      });

      const tLerp = 0.62;
      const tx = gx + (hookPt[0] - gx) * tLerp;
      const ty = gy + (hookPt[1] - gy) * tLerp;
      const tz = pz + (hookPt[2] - pz) * tLerp;
      const tens = makeMesh(`tarp_tensioner_${sideTag}_${zTag}`, tensionerGeo, matGlow, false);
      tens.position.set(tx, ty, tz);
      tens.lookAt(hookPt[0], hookPt[1], hookPt[2]);
      animGroup.add(tens);
    }
  }
  patchGeo.dispose(); grommetGeo.dispose(); tensionerGeo.dispose();

  // 3. Telescoping Front & Rear Aluminum Support Poles + End Guylines
  const footGeo = makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.052 * S, 0.022 * S], [0.036 * S, 0.044 * S], [L.rPole * 1.12, 0.056 * S], [0, 0.056 * S]
  ], 12);
  const collarGeo = makeLatheProfile([
    [0, 0], [L.rPole * 1.05, 0], [L.rCollar, 0.014 * S], [L.rCollar, 0.064 * S], [L.rPole * 0.92, 0.078 * S], [0, 0.078 * S]
  ], 12);
  const topCapGeo = makeLatheProfile([
    [0, 0], [L.rPole * 1.1, 0], [L.rPole * 1.35, 0.024 * S], [0.012 * S, 0.048 * S], [0.010 * S, 0.075 * S], [0, 0.075 * S]
  ], 10);

  const poleFrontGroup = makeGroup('pole_front_group');
  const poleRearGroup = makeGroup('pole_rear_group');
  animGroup.add(poleFrontGroup, poleRearGroup);

  let specPlateMesh = null;
  for (const [endTag, sz, pGroup] of [['front', 1, poleFrontGroup], ['rear', -1, poleRearGroup]]) {
    const pz = sz * L.poleZ;
    const midY = L.ridgeY * 0.52;

    const foot = makeMesh(`pole_foot_${endTag}`, footGeo, matTrim);
    foot.position.set(0, 0, pz);
    pGroup.add(foot);

    makeStrutBetween(`pole_lower_${endTag}`, [0, 0.042 * S, pz], [0, midY, pz], [L.rPole, L.rPole], matPole, {
      embedA: 0.01 * S, embedB: 0.01 * S, radialSeg: 10, parent: pGroup
    });

    const collar = markNamedPart(makeMesh(`pole_collar_${endTag}`, collarGeo, matTrim));
    collar.position.set(0, midY - 0.035 * S, pz);
    pGroup.add(collar);

    makeStrutBetween(`pole_upper_${endTag}`, [0, midY, pz], [0, L.ridgeY - 0.01 * S, pz], [L.rPole * 0.82, L.rPole * 0.82], matPole, {
      embedA: 0.01 * S, embedB: 0.012 * S, radialSeg: 10, parent: pGroup
    });

    const cap = makeMesh(`pole_cap_${endTag}`, topCapGeo, matBrass);
    cap.position.set(0, L.ridgeY - 0.028 * S, pz);
    pGroup.add(cap);

    // End ridge guyline + stake
    const endStakeZ = sz * (L.guySpreadZ + 0.24 * S);
    const endStakeTop = [0, 0.145 * S, endStakeZ + sz * 0.055 * S];
    makeStrutBetween(`ridge_stake_${endTag}`, [0, 0, endStakeZ], endStakeTop, [L.rStake * 0.72, L.rStake], matPole, {
      embedA: 0, embedB: 0.006 * S, radialSeg: 8, parent: animGroup
    });
    const endCap = makeMesh(`ridge_stake_cap_${endTag}`, stakeCapGeo, matBrass);
    endCap.position.set(endStakeTop[0], endStakeTop[1] + 0.004 * S, endStakeTop[2]);
    animGroup.add(endCap);

    makeStrutBetween(`ridge_guyline_${endTag}`, [0, L.ridgeY - 0.012 * S, pz + sz * 0.015 * S], [0, 0.11 * S, endStakeZ + sz * 0.04 * S], L.rGuy, matTrim, {
      embedA: 0.006 * S, embedB: 0.006 * S, radialSeg: 6, parent: animGroup
    });

    if (endTag === 'front') {
      const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.072 * S, 0.022 * S, 0.006 * S, 1, 2.5));
      specPlateMesh = markNamedPart(makeMesh('tarp_spec_badge', badgeGeo, matTrim));
      specPlateMesh.position.set(0, midY + 0.004 * S, pz + L.rCollar + 0.006 * S);
      pGroup.add(specPlateMesh);
      badgeGeo.dispose();
    }
  }
  footGeo.dispose(); collarGeo.dispose(); topCapGeo.dispose(); stakeCapGeo.dispose();

  const matSpecDecal = makeCanvasDecal('mat_tarp_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242A32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('3000MM H2O', w * 0.5, h * 0.36, w - 36);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('RIPSTOP NYLON', w * 0.5, h * 0.70, w - 36);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.15 });

  if (specPlateMesh) {
    mountSurfaceDecal('tarp_spec_decal', specPlateMesh, matSpecDecal, [0.125 * S, 0.060 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: poleFrontGroup
    });
  }

  // 4. Optional Waterproof Groundsheet, Sleeping Pad & Roll-Top Drybag
  if (hasGroundsheet) {
    const sheetGeo = makeRoundedBox(L.sheetW, L.sheetH, L.sheetD, 0.012 * S, 2, 2.4);
    const sheetMesh = markNamedPart(makeMesh('tarp_groundsheet', sheetGeo, matSheet));
    sheetMesh.position.set(0, L.sheetH * 0.5, 0);
    animGroup.add(sheetMesh);
    sheetGeo.dispose();

    const rimXGeo = makeRoundedBox(L.sheetW - 0.02 * S, 0.022 * S, 0.028 * S, 0.008 * S, 1, 2.4);
    const rimZGeo = makeRoundedBox(0.028 * S, 0.022 * S, L.sheetD - 0.02 * S, 0.008 * S, 1, 2.4);
    for (const [tag, sz] of [['f', 1], ['b', -1]]) {
      const rim = makeMesh(`groundsheet_rim_${tag}`, rimXGeo, matTrim);
      rim.position.set(0, L.sheetH + 0.006 * S, sz * (L.sheetD * 0.5 - 0.022 * S));
      animGroup.add(rim);
    }
    for (const [tag, sx] of [['l', 1], ['r', -1]]) {
      const rim = makeMesh(`groundsheet_rim_${tag}`, rimZGeo, matTrim);
      rim.position.set(sx * (L.sheetW * 0.5 - 0.022 * S), L.sheetH + 0.006 * S, 0);
      animGroup.add(rim);
    }
    rimXGeo.dispose(); rimZGeo.dispose();

    // Rolled sleeping pad on rear-left of groundsheet
    const padX = -L.sheetW * 0.24;
    const padZ = -L.sheetD * 0.22;
    const padGeo = makeLatheProfile([
      [0, -L.padLen * 0.5], [L.rPad * 0.94, -L.padLen * 0.5], [L.rPad, -L.padLen * 0.44],
      [L.rPad * 0.98, 0], [L.rPad, L.padLen * 0.44], [L.rPad * 0.94, L.padLen * 0.5], [0, L.padLen * 0.5]
    ], 14);
    const padMesh = markNamedPart(makeMesh('camp_sleeping_pad', padGeo, matGear));
    padMesh.position.set(padX, L.sheetH + L.rPad - 0.006 * S, padZ);
    padMesh.rotation.set(0, 0.18 + (rand() - 0.5) * 0.08, Math.PI * 0.5);
    animGroup.add(padMesh);
    padGeo.dispose();

    const strapRingGeo = new THREE.TorusGeometry(L.rPad + 0.004 * S, 0.011 * S, 8, 16);
    for (const [si, sOff] of [[1, -L.padLen * 0.26], [2, L.padLen * 0.26]]) {
      const strap = makeMesh(`sleeping_pad_strap_${si}`, strapRingGeo, matTrim);
      strap.position.set(padX + Math.cos(0.18) * sOff, L.sheetH + L.rPad - 0.006 * S, padZ - Math.sin(0.18) * sOff);
      strap.rotation.y = Math.PI * 0.5 + 0.18;
      animGroup.add(strap);
    }
    strapRingGeo.dispose();

    // Waterproof roll-top drybag on rear-right (spaced analytically from pad & rear pole)
    const bagX = L.sheetW * 0.25;
    const bagZ = -L.sheetD * 0.16;
    const bagGeo = makeLatheProfile([
      [0, 0], [L.rBag * 0.95, 0], [L.rBag * 1.04, L.bagH * 0.18],
      [L.rBag * 0.96, L.bagH * 0.68], [L.rBag * 0.68, L.bagH * 0.88],
      [L.rBag * 0.52, L.bagH], [0, L.bagH]
    ], 14);
    const bagMesh = markNamedPart(makeMesh('camp_waterproof_drybag', bagGeo, matTarp));
    bagMesh.position.set(bagX, L.sheetH - 0.004 * S, bagZ);
    bagMesh.rotation.y = -0.35 + (rand() - 0.5) * 0.1;
    animGroup.add(bagMesh);
    bagGeo.dispose();

    const bagCollarGeo = makeRoundedBox(L.rBag * 1.35, 0.042 * S, 0.048 * S, 0.012 * S, 1, 2.4);
    const bagCollar = makeMesh('drybag_roll_collar', bagCollarGeo, matTrim);
    bagCollar.position.set(bagX, L.sheetH + L.bagH - 0.014 * S, bagZ);
    bagCollar.rotation.y = -0.35;
    animGroup.add(bagCollar);
    bagCollarGeo.dispose();
  }

  // 5. Optional Ridge Gear Line & Hanging Brass Camp Lantern
  if (hasCampLantern) {
    const lineY = L.ridgeY - 0.075 * S;
    makeStrutBetween('tarp_ridge_gearline', [0, lineY, -L.poleZ], [0, lineY, L.poleZ], L.rGuy * 1.15, matTrim, {
      embedA: 0.01 * S, embedB: 0.01 * S, radialSeg: 6, parent: animGroup
    });

    const lanternZ = L.poleZ * 0.34;
    const hookRing = makeMesh('lantern_carabiner', new THREE.TorusGeometry(0.022 * S, 0.006 * S, 8, 12), matBrass);
    hookRing.position.set(0, lineY - 0.022 * S, lanternZ);
    hookRing.rotation.y = Math.PI * 0.5;
    animGroup.add(hookRing);

    const lanternTopY = lineY - 0.042 * S;
    const lanternH = 0.21 * S;
    const lanternBaseY = lanternTopY - lanternH;

    const lCapGeo = makeLatheProfile([
      [0, 0], [L.rLantern * 1.12, 0], [L.rLantern * 0.92, 0.028 * S],
      [L.rLantern * 0.48, 0.048 * S], [0, 0.052 * S]
    ], 12);
    const lCap = markNamedPart(makeMesh('camp_lantern_cap', lCapGeo, matBrass));
    lCap.position.set(0, lanternTopY - 0.046 * S, lanternZ);
    animGroup.add(lCap);
    lCapGeo.dispose();

    const lBaseGeo = makeLatheProfile([
      [0, 0], [L.rLantern * 0.92, 0], [L.rLantern * 1.04, 0.018 * S],
      [L.rLantern * 0.88, 0.042 * S], [0, 0.042 * S]
    ], 12);
    const lBase = makeMesh('camp_lantern_base', lBaseGeo, matBrass);
    lBase.position.set(0, lanternBaseY, lanternZ);
    animGroup.add(lBase);
    lBaseGeo.dispose();

    const coreGeo = makeLatheProfile([
      [0, 0], [L.rLantern * 0.34, 0], [L.rLantern * 0.42, 0.045 * S],
      [L.rLantern * 0.30, 0.095 * S], [0, 0.105 * S]
    ], 10);
    const coreMesh = markNamedPart(makeMesh('camp_lantern_core', coreGeo, matGlow, false));
    coreMesh.position.set(0, lanternBaseY + 0.036 * S, lanternZ);
    animGroup.add(coreMesh);
    coreGeo.dispose();

    const globeGeo = makeLatheProfile([
      [0, 0], [L.rLantern * 0.72, 0], [L.rLantern * 0.86, 0.062 * S],
      [L.rLantern * 0.74, 0.125 * S], [0, 0.125 * S]
    ], 14);
    const globeMesh = makeMesh('camp_lantern_globe', globeGeo, matGlass, false);
    globeMesh.position.set(0, lanternBaseY + 0.038 * S, lanternZ);
    animGroup.add(globeMesh);
    globeGeo.dispose();

    for (let ci = 0; ci < 3; ci++) {
      const ang = (ci / 3) * Math.PI * 2 + 0.3;
      const cx = Math.cos(ang) * L.rLantern * 0.94;
      const cz = lanternZ + Math.sin(ang) * L.rLantern * 0.94;
      makeStrutBetween(`lantern_cage_bar_${ci + 1}`, [cx, lanternBaseY + 0.034 * S, cz], [cx, lanternTopY - 0.042 * S, cz], 0.005 * S, matTrim, {
        embedA: 0.006 * S, embedB: 0.006 * S, radialSeg: 6, parent: animGroup
      });
    }
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('front_entry', animGroup, [0, 0, L.tarpD * 0.52], [0, 0, 0], {
    accepts: ['prop_small']
  });
  addSocket('interior_socket', animGroup, [0, hasGroundsheet ? L.sheetH : 0, 0.18 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'backpack']
  });
  addSocket('ridge_hook', animGroup, [0, L.ridgeY - 0.14 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(tarpMesh, {
    name: 'col_tarp_canopy',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(poleFrontGroup, {
    name: 'col_pole_front',
    type: 'capsule',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(poleRearGroup, {
    name: 'col_pole_rear',
    type: 'capsule',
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