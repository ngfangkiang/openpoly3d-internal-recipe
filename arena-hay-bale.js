// Asset: arena_hay_bale | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Stylized Arena Cover Prop
export const meta = {
  id: 'arena_hay_bale',
  name: 'Arena Hay Bale',
  pack: 'destructible_debris',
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
  affordances: ['placeable_floor', 'destructible_cover', 'stackable_prop', 'customizable_colorway'],
  sceneTags: ['arena', 'hay', 'bale', 'cover', 'barricade', 'destructible', 'medieval', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of highest hay bale for stacking small crates, pickups, or status VFX',
    front_entry: 'Front barricade face for impact VFX or mounted arena signage',
    slot_1: 'Side bracing stake mount for resting polearms, flags, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'golden_harvest',
      options: ['golden_harvest', 'weathered_arena', 'royal_tourney']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    baleWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.15,
      min: 0.90,
      max: 1.45,
      step: 0.05
    },
    baleLayout: {
      type: 'select',
      group: 'structure',
      default: 'stacked_twin',
      options: ['single', 'stacked_twin', 'barricade_trio']
    },
    hasArenaProps: {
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
      label: 'Stacked Arena Hay Bale',
      values: { colorway: 'golden_harvest', accentColor: '', baleWidth: 1.15, baleLayout: 'stacked_twin', hasArenaProps: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Single Field Bale',
      values: { colorway: 'weathered_arena', accentColor: '', baleWidth: 0.90, baleLayout: 'single', hasArenaProps: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Tourney Barricade',
      values: { colorway: 'royal_tourney', accentColor: '', baleWidth: 1.40, baleLayout: 'barricade_trio', hasArenaProps: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Arena Lantern Bale',
      values: { colorway: 'royal_tourney', accentColor: '#FF9E2C', baleWidth: 1.20, baleLayout: 'stacked_twin', hasArenaProps: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Unadorned Trio',
      values: { colorway: 'weathered_arena', accentColor: '#C93B4B', baleWidth: 1.30, baleLayout: 'barricade_trio', hasArenaProps: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'arena_wooden_barricade',
    'tourney_weapon_rack',
    'destructible_supply_crate',
    'arena_brazier_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['golden_harvest', 'weathered_arena', 'royal_tourney'], 'golden_harvest');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const baleWidth = clamp(options.baleWidth, 0.90, 1.45, 1.15);
  const baleLayout = pick(options.baleLayout, ['single', 'stacked_twin', 'barricade_trio'], 'stacked_twin');
  const hasArenaProps = options.hasArenaProps !== undefined ? Boolean(options.hasArenaProps) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, baleWidth, baleLayout, hasArenaProps, nightMode, scale: scaleVal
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
    golden_harvest:  { hay: '#D9A74A', hayDeep: '#B58330', wood: '#8C5A32', rope: '#8E6B45', cloth: '#C93B4B', iron: '#3A414A', brass: '#D4A24C', glow: '#FF9E2C' },
    weathered_arena: { hay: '#C49B54', hayDeep: '#99743A', wood: '#6E4C32', rope: '#70583E', cloth: '#3B6E8C', iron: '#343A42', brass: '#B8925A', glow: '#FFAE42' },
    royal_tourney:   { hay: '#E0B456', hayDeep: '#BA8B36', wood: '#7A4628', rope: '#9C784E', cloth: '#2F5FD6', iron: '#383E4A', brass: '#E6B84C', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.golden_harvest;
  const glowHex = resolveHex(accentColor, pal.glow);
  const clothHex = resolveHex(accentColor, pal.cloth);

  const S = scaleVal;
  const baleW = baleWidth * S;
  const baleH = 0.50 * S;
  const baleD = 0.62 * S;
  const isTrio = baleLayout === 'barricade_trio';
  const isTwin = baleLayout === 'stacked_twin';
  const subW = isTrio ? baleW * 0.76 : baleW;
  const lowerSpanW = isTrio ? subW * 2 + 0.04 * S : baleW;
  const runnerH = 0.052 * S;
  const slatH = 0.028 * S;
  const skidH = runnerH + slatH;
  const skidW = lowerSpanW + 0.14 * S;
  const skidD = baleD + 0.12 * S;
  const upperH = isTrio ? baleH * 0.94 : (isTwin ? baleH * 0.92 : 0);
  const topY = skidH + baleH + (upperH > 0 ? upperH - 0.016 * S : 0);
  const stakeH = skidH + baleH + (isTrio || isTwin ? 0.34 * S : 0.24 * S);
  const rStake = 0.036 * S;
  const rRope = 0.017 * S;
  const rShield = 0.22 * S;
  const rLantern = 0.072 * S;

  const L = strictLayout({
    S, baleW, baleH, baleD, subW, lowerSpanW,
    runnerH, slatH, skidH, skidW, skidD,
    upperH, topY, stakeH, rStake, rRope, rShield, rLantern
  });

  const matHay = makeMat('mat_hay_main', 'primary_surface', {
    color: pal.hay, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'woven_basket', normalScale: 0.85,
    aoMode: 'warm', weathering: roleProfile.weatheringPreset
  });
  const matHayDeep = makeMat('mat_hay_deep', 'primary_surface', {
    color: pal.hayDeep, roughness: 0.91, metalness: 0.0,
    microTexture: true, microKind: 'woven_basket', normalScale: 0.95,
    aoMode: 'warm'
  });
  const matWood = makeMat('mat_skid_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'wood', normalScale: 0.75,
    aoMode: 'warm'
  });
  const matRope = makeMat('mat_hemp_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.80
  });
  const matCloth = makeMat('mat_arena_cloth', 'cloth_accent', {
    color: clothHex, roughness: 0.62, metalness: 0.04,
    microTexture: true, microKind: 'cloth_fold', normalScale: 0.55
  });
  const matIron = makeMat('mat_forged_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#FFF2DC', roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.18, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.golden_harvest;
    const gHex = rHex(applied.accentColor, p.glow);
    const cHex = rHex(applied.accentColor, p.cloth);
    if (matByName.mat_hay_main) matByName.mat_hay_main.color.set(p.hay);
    if (matByName.mat_hay_deep) matByName.mat_hay_deep.color.set(p.hayDeep);
    if (matByName.mat_skid_wood) matByName.mat_skid_wood.color.set(p.wood);
    if (matByName.mat_hemp_rope) matByName.mat_hemp_rope.color.set(p.rope);
    if (matByName.mat_arena_cloth) matByName.mat_arena_cloth.color.set(cHex);
    if (matByName.mat_forged_iron) matByName.mat_forged_iron.color.set(p.iron);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
    if (matByName.mat_lantern_glow) {
      matByName.mat_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_lantern_glow, gHex, 0.20);
      setNightEmissive(matByName.mat_lantern_glow, gHex, 1.45);
    }
  });

  // 1. Timber Pallet / Skid Base (grounded plinth, zero floor float)
  const skidGroup = markNamedPart(makeGroup('timber_skid_base'));
  animGroup.add(skidGroup);

  const runnerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, L.runnerH, L.skidD - 0.04 * S, 0.010 * S, { segments: 1, smoothness: 2.6 }));
  for (const [ri, rx] of [-L.skidW * 0.40, 0, L.skidW * 0.40].entries()) {
    const runner = makeMesh(`skid_runner_${ri + 1}`, runnerGeo, matWood);
    runner.position.set(rx, L.runnerH * 0.5, 0);
    skidGroup.add(runner);
  }
  runnerGeo.dispose();

  const slatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW, L.slatH, L.skidD * 0.175, 0.008 * S, { segments: 1, smoothness: 2.6 }));
  for (const [si, sz] of [-L.skidD * 0.36, -L.skidD * 0.12, L.skidD * 0.12, L.skidD * 0.36].entries()) {
    const slat = makeMesh(`skid_slat_${si + 1}`, slatGeo, matWood);
    slat.position.set(0, L.runnerH + L.slatH * 0.5 - 0.003 * S, sz);
    slat.rotation.y = (rand() - 0.5) * 0.016;
    skidGroup.add(slat);
  }
  slatGeo.dispose();

  // Helper: Sculpted Compressed Hay Bale with layered ends, perimeter hemp ropes, knots & organic tufts
  function buildHayBale(prefix, w, h, d, cx, baseY, cz, yawRad) {
    const baleGroup = markNamedPart(makeGroup(prefix));
    baleGroup.position.set(cx, baseY + h * 0.5 - 0.008 * S, cz);
    baleGroup.rotation.y = yawRad;
    animGroup.add(baleGroup);

    const bodyGeo = makeRoundedBox(w, h, d, 0.082 * S, { segments: 2, smoothness: 2.35, taper: 0.97 });
    const bodyMesh = makeMesh(`${prefix}_body`, bodyGeo, matHay);
    baleGroup.add(bodyMesh);
    bodyGeo.dispose();

    const endGeo = makeRoundedBox(0.048 * S, h * 0.78, d * 0.80, 0.018 * S, { segments: 1, smoothness: 2.2 });
    for (const sx of [-1, 1]) {
      const endSlab = makeMesh(`${prefix}_end_${sx > 0 ? 'l' : 'r'}`, endGeo, matHayDeep);
      endSlab.position.set(sx * (w * 0.5 - 0.010 * S), 0, 0);
      baleGroup.add(endSlab);
    }
    endGeo.dispose();

    const ry = h * 0.5 + 0.004 * S;
    const rz = d * 0.5 + 0.004 * S;
    const cr = 0.068 * S;
    const loopPts = [
      [0, -ry, -rz + cr], [0, -ry, rz - cr],
      [0, -ry + cr, rz], [0, ry - cr, rz],
      [0, ry, rz - cr], [0, ry, -rz + cr],
      [0, ry - cr, -rz], [0, -ry + cr, -rz]
    ];
    const ropeGeo = makeTaperedTube(loopPts, L.rRope, 22, 7, { closed: true, profile: 'round' });
    const knotGeo = makeSmoothBlob(0.032 * S, { wSeg: 8, hSeg: 6, amp: 0.10, freq: 3.0, scaleX: 1.15, scaleY: 0.85, scaleZ: 0.85, seed: 11 });

    for (const [bi, bx] of [-w * 0.27, w * 0.27].entries()) {
      const rope = makeMesh(`${prefix}_rope_${bi + 1}`, ropeGeo, matRope);
      rope.position.set(bx, 0, 0);
      baleGroup.add(rope);

      const knot = makeMesh(`${prefix}_knot_${bi + 1}`, knotGeo, matRope);
      knot.position.set(bx, 0.02 * S, rz + 0.008 * S);
      baleGroup.add(knot);
    }
    ropeGeo.dispose();
    knotGeo.dispose();

    const tuftGeo = makeSmoothBlob(0.062 * S, { wSeg: 8, hSeg: 6, amp: 0.16, freq: 3.2, scaleX: 1.35, scaleY: 0.55, scaleZ: 0.72, seed: 19 });
    const tuftSlots = [
      [w * 0.44, h * 0.34, d * 0.28, 0.22, 0.35, -0.25],
      [-w * 0.42, h * 0.36, -d * 0.26, -0.18, -0.42, 0.28],
      [w * 0.38, -h * 0.24, -d * 0.36, 0.15, 0.55, 0.18],
      [-w * 0.44, -h * 0.20, d * 0.34, -0.20, -0.30, -0.22]
    ];
    for (const [ti, [tx, ty, tz, rx, ryA, rzA]] of tuftSlots.entries()) {
      const tuft = makeMesh(`${prefix}_tuft_${ti + 1}`, tuftGeo, ti % 2 === 0 ? matHay : matHayDeep);
      tuft.position.set(tx, ty, tz);
      tuft.rotation.set(rx, ryA, rzA);
      baleGroup.add(tuft);
    }
    tuftGeo.dispose();

    return { baleGroup, bodyMesh };
  }

  // 2. Primary Hay Bale Massing (single / stacked_twin / barricade_trio)
  let frontHeroBody = null;
  if (isTrio) {
    const leftRes = buildHayBale('hay_bale_lower_l', L.subW, L.baleH, L.baleD, -(L.subW * 0.5 + 0.02 * S), L.skidH, 0, 0.022);
    buildHayBale('hay_bale_lower_r', L.subW, L.baleH, L.baleD, L.subW * 0.5 + 0.02 * S, L.skidH, 0, -0.024);
    const topRes = buildHayBale('hay_bale_upper', L.baleW * 0.94, L.upperH, L.baleD * 0.94, 0, L.skidH + L.baleH - 0.016 * S, 0, 0.036);
    frontHeroBody = topRes.bodyMesh;
    void leftRes;
  } else if (isTwin) {
    const lowerRes = buildHayBale('hay_bale_lower', L.baleW, L.baleH, L.baleD, 0, L.skidH, 0, 0);
    buildHayBale('hay_bale_upper', L.baleW * 0.90, L.upperH, L.baleD * 0.92, 0.018 * S, L.skidH + L.baleH - 0.016 * S, -0.010 * S, 0.058);
    frontHeroBody = lowerRes.bodyMesh;
  } else {
    const singleRes = buildHayBale('hay_bale_main', L.baleW, L.baleH, L.baleD, 0, L.skidH, 0, 0);
    frontHeroBody = singleRes.bodyMesh;
  }

  // 3. Rear-Side Timber Bracing Stakes + Forged Iron Caps (back_34 & top_down structural polish)
  const stakeGeoShort = makeLatheProfile([
    [0, 0], [L.rStake, 0], [L.rStake * 0.96, L.stakeH * 0.86], [L.rStake * 0.72, L.stakeH], [0, L.stakeH]
  ], 10);
  const stakeHLeft = hasArenaProps ? L.stakeH + 0.34 * S : L.stakeH;
  const stakeGeoTall = makeLatheProfile([
    [0, 0], [L.rStake, 0], [L.rStake * 0.96, stakeHLeft * 0.90], [L.rStake * 0.75, stakeHLeft], [0, stakeHLeft]
  ], 10);
  const ringGeo = makeLatheProfile([
    [L.rStake * 0.84, 0], [L.rStake * 1.12, 0], [L.rStake * 1.12, 0.045 * S], [L.rStake * 0.84, 0.045 * S], [L.rStake * 0.84, 0]
  ], 10);
  const capRivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);

  const stakeX = L.skidW * 0.5 - 0.048 * S;
  const stakeZ = -L.baleD * 0.30;

  const stakeL = markNamedPart(makeMesh('brace_stake_l', stakeGeoTall, matWood));
  stakeL.position.set(stakeX, L.runnerH * 0.65, stakeZ);
  animGroup.add(stakeL);

  const stakeR = markNamedPart(makeMesh('brace_stake_r', stakeGeoShort, matWood));
  stakeR.position.set(-stakeX, L.runnerH * 0.65, stakeZ);
  animGroup.add(stakeR);

  for (const [si, sx, sy] of [[1, stakeX, stakeHLeft - 0.09 * S], [2, -stakeX, L.stakeH - 0.09 * S]]) {
    const band = makeMesh(`stake_iron_band_${si}`, ringGeo, matIron);
    band.position.set(sx, L.runnerH * 0.65 + sy, stakeZ);
    animGroup.add(band);

    const rivet = makeMesh(`stake_cap_rivet_${si}`, capRivetGeo, matBrass);
    rivet.position.set(sx, L.runnerH * 0.65 + sy + 0.022 * S, stakeZ + L.rStake * 1.12);
    animGroup.add(rivet);
  }
  stakeGeoShort.dispose();
  stakeGeoTall.dispose();
  ringGeo.dispose();
  capRivetGeo.dispose();

  // Rear horizontal timber cross-rail connecting both bracing stakes
  const rearRail = makeStrutBetween(
    'rear_brace_rail',
    [-stakeX, L.skidH + L.baleH * 0.58, stakeZ - L.rStake * 0.65],
    [stakeX, L.skidH + L.baleH * 0.58, stakeZ - L.rStake * 0.65],
    0.026 * S,
    matWood,
    { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
  );
  markNamedPart(rearRail);

  // 4. Arena Storytelling Props (Target Shield + Hanging Arena Lantern + Resting Practice Spear) OR Compact Number Plaque
  if (hasArenaProps) {
    // 4a. Front Round Arena Target Shield (mounted cleanly on front +Z face)
    const shieldGroup = markNamedPart(makeGroup('arena_target_shield'));
    const shieldY = isTrio ? L.skidH + L.baleH + L.upperH * 0.44 : L.skidH + L.baleH * 0.52;
    const shieldZ = (isTrio ? L.baleD * 0.94 : L.baleD) * 0.5 + 0.022 * S;
    shieldGroup.position.set(0, shieldY, shieldZ);
    shieldGroup.rotation.z = -0.05;
    animGroup.add(shieldGroup);

    const shieldBoardGeo = makeLatheProfile([
      [0, -0.018 * S], [L.rShield, -0.018 * S], [L.rShield, 0.016 * S], [0, 0.022 * S]
    ], 18);
    shieldBoardGeo.rotateX(Math.PI / 2);
    const shieldBoard = makeMesh('target_shield_board', shieldBoardGeo, matWood);
    shieldGroup.add(shieldBoard);
    shieldBoardGeo.dispose();

    const shieldRim = makeMesh('target_shield_rim', new THREE.TorusGeometry(L.rShield, 0.016 * S, 8, 22), matIron);
    shieldGroup.add(shieldRim);

    const shieldBoss = makeMesh('target_shield_boss', new THREE.SphereGeometry(0.036 * S, 10, 8), matBrass);
    shieldBoss.scale.set(1, 1, 0.55);
    shieldBoss.position.set(0, 0, 0.024 * S);
    shieldGroup.add(shieldBoss);

    const matTargetDecal = makeCanvasDecal('mat_arena_target_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const rMax = w * 0.47;
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.beginPath(); ctx2d.arc(cx, cy, rMax, 0, Math.PI * 2); ctx2d.fill();
      ctx2d.fillStyle = '#C93B4B';
      ctx2d.beginPath(); ctx2d.arc(cx, cy, rMax * 0.76, 0, Math.PI * 2); ctx2d.fill();
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.beginPath(); ctx2d.arc(cx, cy, rMax * 0.50, 0, Math.PI * 2); ctx2d.fill();
      ctx2d.fillStyle = '#D4A24C';
      ctx2d.beginPath(); ctx2d.arc(cx, cy, rMax * 0.24, 0, Math.PI * 2); ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.52, metalness: 0.04 });

    mountSurfaceDecal('target_bullseye_decal', shieldBoard, matTargetDecal, [L.rShield * 1.82, L.rShield * 1.82], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: shieldGroup
    });

    // 4b. Hanging Arena Lantern on Left Bracing Stake (localized <= 10% nightEmissive)
    const lanternGroup = markNamedPart(makeGroup('arena_lantern_assembly'));
    animGroup.add(lanternGroup);

    const armBaseY = L.runnerH * 0.65 + stakeHLeft - 0.12 * S;
    const armPts = [
      [stakeX - 0.01 * S, armBaseY, stakeZ],
      [stakeX + 0.08 * S, armBaseY + 0.07 * S, stakeZ + 0.04 * S],
      [stakeX + 0.19 * S, armBaseY + 0.06 * S, stakeZ + 0.12 * S],
      [stakeX + 0.21 * S, armBaseY - 0.02 * S, stakeZ + 0.14 * S]
    ];
    const armGeo = makeTaperedTube(armPts, [0.016 * S, 0.013 * S, 0.012 * S, 0.010 * S], 14, 7);
    const armMesh = makeMesh('lantern_iron_arm', armGeo, matIron);
    lanternGroup.add(armMesh);
    armGeo.dispose();

    const lx = stakeX + 0.21 * S;
    const lyTop = armBaseY - 0.02 * S;
    const lz = stakeZ + 0.14 * S;
    const lanH = 0.17 * S;

    const lanCapGeo = makeLatheProfile([
      [0, 0], [L.rLantern * 1.15, 0], [L.rLantern * 0.72, 0.045 * S], [L.rLantern * 0.24, 0.070 * S], [0, 0.075 * S]
    ], 10);
    const lanCap = makeMesh('lantern_cap', lanCapGeo, matBrass);
    lanCap.position.set(lx, lyTop - 0.075 * S, lz);
    lanternGroup.add(lanCap);
    lanCapGeo.dispose();

    const lanBaseGeo = makeLatheProfile([
      [0, 0], [L.rLantern * 0.85, 0], [L.rLantern * 1.08, 0.032 * S], [0, 0.032 * S]
    ], 10);
    const lanBase = makeMesh('lantern_base', lanBaseGeo, matIron);
    lanBase.position.set(lx, lyTop - 0.075 * S - lanH, lz);
    lanternGroup.add(lanBase);
    lanBaseGeo.dispose();

    const lanGlassGeo = makeLatheProfile([
      [0, 0], [L.rLantern * 0.78, 0], [L.rLantern * 0.84, lanH * 0.5], [L.rLantern * 0.78, lanH], [0, lanH]
    ], 10);
    const lanGlass = makeMesh('lantern_glass_housing', lanGlassGeo, matGlass, false);
    lanGlass.position.set(lx, lyTop - 0.075 * S - lanH + 0.020 * S, lz);
    lanternGroup.add(lanGlass);
    lanGlassGeo.dispose();

    const flameGeo = makeSmoothBlob(L.rLantern * 0.42, { wSeg: 8, hSeg: 8, amp: 0.08, freq: 2.6, scaleX: 0.82, scaleY: 1.35, scaleZ: 0.82, seed: 5 });
    const flameCore = makeMesh('lantern_ember_core', flameGeo, matGlow, false);
    flameCore.position.set(lx, lyTop - 0.075 * S - lanH * 0.46, lz);
    lanternGroup.add(flameCore);
    flameGeo.dispose();

    for (const [ci, ang] of [0.6, 2.2, 3.8, 5.4].entries()) {
      const ox = Math.cos(ang) * L.rLantern * 0.90;
      const oz = Math.sin(ang) * L.rLantern * 0.90;
      makeStrutBetween(
        `lantern_cage_bar_${ci + 1}`,
        [lx + ox, lyTop - 0.075 * S - lanH + 0.022 * S, lz + oz],
        [lx + ox, lyTop - 0.075 * S, lz + oz],
        0.0065 * S,
        matIron,
        { embed: 0.010 * S, radialSeg: 6, parent: lanternGroup }
      );
    }

    // 4c. Resting Arena Practice Spear & Cloth Pennant on Right Rear Stake (hero asymmetry)
    const spearBase = [-stakeX - 0.07 * S, L.runnerH + 0.01 * S, stakeZ - 0.08 * S];
    const spearTip = [-stakeX + 0.06 * S, L.stakeH + 0.48 * S, stakeZ + 0.05 * S];
    markNamedPart(makeStrutBetween('arena_practice_spear', spearBase, spearTip, [0.016 * S, 0.013 * S], matWood, {
      embed: 0.015 * S, radialSeg: 8, parent: animGroup
    }));

    const spearHeadGeo = makeLatheProfile([
      [0, 0], [0.024 * S, 0.03 * S], [0.016 * S, 0.14 * S], [0, 0.21 * S]
    ], 8);
    const spearHead = makeMesh('practice_spear_head', spearHeadGeo, matIron);
    spearHead.position.set(spearTip[0], spearTip[1] - 0.015 * S, spearTip[2]);
    spearHead.rotation.set(0.08, 0, -0.09);
    animGroup.add(spearHead);
    spearHeadGeo.dispose();

    const pennantGeo = makeRoundedBox(0.16 * S, 0.085 * S, 0.010 * S, 0.004 * S, { segments: 1, smoothness: 2.2, taper: 0.85 });
    const pennant = makeMesh('arena_spear_pennant', pennantGeo, matCloth);
    pennant.position.set(spearTip[0] - 0.085 * S, spearTip[1] - 0.06 * S, spearTip[2] - 0.01 * S);
    pennant.rotation.set(0.06, 0.25, -0.14);
    animGroup.add(pennant);
    pennantGeo.dispose();
  } else {
    // Compact Front Wooden Arena Zone Plaque + Stencil Decal
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.12 * S, 0.024 * S, 0.008 * S, { segments: 1, smoothness: 2.8 }));
    const plaque = markNamedPart(makeMesh('arena_zone_plaque', plaqueGeo, matWood));
    plaque.position.set(0, L.skidH + L.baleH * 0.50, L.baleD * 0.5 + 0.014 * S);
    animGroup.add(plaque);
    plaqueGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_arena_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#3B2616';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('ARENA 04', w * 0.5, h * 0.52, w - 36);
    }, { width: 256, height: 112, roughness: 0.45, metalness: 0.08 });

    mountSurfaceDecal('arena_plaque_stencil', plaque, matPlaqueDecal, [0.24 * S, 0.095 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  void frontHeroBody;

  addSocket('top_stack', animGroup, [0, L.topY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, L.skidH + L.baleH * 0.50, L.baleD * 0.5 + 0.06 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_impact']
  });
  addSocket('slot_1', animGroup, [stakeX, L.runnerH * 0.65 + stakeHLeft, stakeZ], [0, 0, 0], {
    accepts: ['weapon_melee', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_arena_hay_bale',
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