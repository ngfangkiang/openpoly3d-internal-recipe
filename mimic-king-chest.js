// Asset: mimic_king_chest | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Sculpted hollow mimic boss chest with interlocking fangs, skinned curling tongue, glowing slit eyes, and detachable royal crown.

export const meta = {
  id: 'mimic_king_chest',
  name: 'Mimic King Chest',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'boss_prop', 'customizable_colorway'],
  sceneTags: ['dungeon', 'mimic', 'chest', 'king', 'crown', 'boss', 'fantasy', 'loot'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside mimic maw cavity for loot drops or glowing relic pickups',
    top_stack: 'Top center of royal crown or closed lid for stacking small props or status VFX',
    mouth_fx: 'Front maw aperture for breath, arcane mist, or drool VFX emitters'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_crimson',
      options: ['royal_crimson', 'obsidian_cursed', 'gilded_abyss']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    chestWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.02,
      min: 0.80,
      max: 1.25,
      step: 0.05
    },
    hasRoyalCrown: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.55,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Mimic King Awake',
      values: { colorway: 'royal_crimson', accentColor: '', chestWidth: 1.02, hasRoyalCrown: true, openAmount: 0.55, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Dormant Crypt Ambush',
      values: { colorway: 'obsidian_cursed', accentColor: '', chestWidth: 0.80, hasRoyalCrown: false, openAmount: 0.0, nightMode: false, scale: 0.78 }
    },
    grand_max: {
      label: 'Grand Sovereign Maw',
      values: { colorway: 'gilded_abyss', accentColor: '', chestWidth: 1.24, hasRoyalCrown: true, openAmount: 0.75, nightMode: false, scale: 1.22 }
    },
    night_or_state: {
      label: 'Cursed Midnight Mimic',
      values: { colorway: 'obsidian_cursed', accentColor: '#00E5FF', chestWidth: 1.04, hasRoyalCrown: true, openAmount: 0.65, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Uncrowned Abyss Coffer',
      values: { colorway: 'gilded_abyss', accentColor: '#FF9E2C', chestWidth: 1.12, hasRoyalCrown: false, openAmount: 0.45, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'cursed_royal_key',
    'overflowing_gold_chalice',
    'dungeon_floor_spike_trap',
    'iron_wall_brazier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSkinnedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_crimson', 'obsidian_cursed', 'gilded_abyss'], 'royal_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const chestWidth = clamp(options.chestWidth, 0.80, 1.25, 1.02);
  const hasRoyalCrown = options.hasRoyalCrown !== undefined ? Boolean(options.hasRoyalCrown) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.55);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, chestWidth, hasRoyalCrown, openAmount, nightMode, scale: scaleVal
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
    royal_crimson: {
      wood: '#6B3424', gold: '#DFA944', iron: '#383E48',
      velvet: '#9E2336', tongue: '#D94E67', fang: '#F5EEDB',
      hoard: '#F5C142', glow: '#FF9E2C'
    },
    obsidian_cursed: {
      wood: '#3E3645', gold: '#9CA7B8', iron: '#262A33',
      velvet: '#5C2254', tongue: '#A3488F', fang: '#E6DFCE',
      hoard: '#D4A64A', glow: '#00E5FF'
    },
    gilded_abyss: {
      wood: '#563621', gold: '#F0BD46', iron: '#443930',
      velvet: '#7E1E2E', tongue: '#CF465C', fang: '#F7F1E1',
      hoard: '#FFD147', glow: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const baseW = chestWidth * S;
  const baseH = 0.40 * S;
  const baseD = 0.60 * S;
  const footH = 0.048 * S;
  const wallT = 0.056 * S;
  const lidH = 0.145 * S;
  const archH = 0.135 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const openRad = openAmount * 1.16;
  const crownBaseY = lidH + archH - 0.016 * S;
  const rCrown = Math.min(baseW * 0.21, 0.21 * S);
  const crownH = 0.19 * S;

  const L = strictLayout({
    S, baseW, baseH, baseD, footH, wallT, lidH, archH,
    lidHingeY, lidHingeZ, openRad, crownBaseY, rCrown, crownH,
    hasRoyalCrown
  });

  const matWood = makeMat('mat_mimic_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matGold = makeMat('mat_mimic_gold', 'metal_hardware', {
    color: pal.gold, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matIron = makeMat('mat_mimic_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matVelvet = makeMat('mat_mimic_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matTongue = makeMat('mat_mimic_tongue', 'organic_skin', {
    color: pal.tongue, roughness: 0.38, metalness: 0.04,
    clearcoat: 0.35, clearcoatRoughness: 0.26,
    microTexture: true, microKind: 'hide_wrinkle'
  });
  const matFang = makeMat('mat_mimic_fang', 'organic_skin', {
    color: pal.fang, roughness: 0.32, metalness: 0.04,
    microTexture: true, microKind: 'horn_bone'
  });
  const matHoard = makeMat('mat_mimic_hoard', 'metal_hardware', {
    color: pal.hoard, roughness: 0.20, metalness: 0.58, hdrMetalness: 0.94
  });
  const matGlow = makeMat('mat_mimic_glow', 'emissive_core', {
    color: glowHex, roughness: 0.10, metalness: 0.14,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matPupil = makeMat('mat_mimic_pupil', 'secondary_trim', {
    color: '#17121C', roughness: 0.10, metalness: 0.08
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_mimic_wood) matByName.mat_mimic_wood.color.set(p.wood);
    if (matByName.mat_mimic_gold) matByName.mat_mimic_gold.color.set(p.gold);
    if (matByName.mat_mimic_iron) matByName.mat_mimic_iron.color.set(p.iron);
    if (matByName.mat_mimic_velvet) matByName.mat_mimic_velvet.color.set(p.velvet);
    if (matByName.mat_mimic_tongue) matByName.mat_mimic_tongue.color.set(p.tongue);
    if (matByName.mat_mimic_fang) matByName.mat_mimic_fang.color.set(p.fang);
    if (matByName.mat_mimic_hoard) matByName.mat_mimic_hoard.color.set(p.hoard);
    if (matByName.mat_mimic_glow) {
      matByName.mat_mimic_glow.color.set(gHex);
      setDayEmissive(matByName.mat_mimic_glow, gHex, 0.42);
      setNightEmissive(matByName.mat_mimic_glow, gHex, 1.55);
    }
  });

  // 1. Hollow Base Chest + Plinth + Clawed Feet + Hardware
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallT, L.baseH * 0.76, 0.016 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('mimic_base', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.024 * S, 0.036 * S, L.baseD + 0.024 * S, 0.010 * S, 2, 2.5));
  const plinthMesh = makeMesh('mimic_base_plinth', plinthGeo, matIron);
  plinthMesh.position.set(0, L.footH + 0.018 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.footH + 0.012 * S, 0.115 * S, 0.014 * S, 2, 2.4, 0.86));
  const clawGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.018 * S, 0.004 * S], [0.014 * S, 0.026 * S], [0.004 * S, 0.048 * S], [0, 0.052 * S]
  ], 6));
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.baseH + 0.014 * S, 0.056 * S, 0.011 * S, 2, 2.6));
  const rRivet = 0.012 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fx = sx * (L.baseW * 0.5 - 0.052 * S);
      const fz = sz * (L.baseD * 0.5 - 0.052 * S);
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`mimic_foot_${tag}`, footGeo, matIron);
      foot.position.set(fx, L.footH * 0.5 + 0.004 * S, fz);
      animGroup.add(foot);

      const claw = makeMesh(`mimic_claw_${tag}`, clawGeo, matGold);
      claw.position.set(fx + sx * 0.048 * S, 0.014 * S, fz + sz * 0.048 * S);
      claw.rotation.set(sz * 1.18, sx * sz * 0.55, -sx * 0.45);
      animGroup.add(claw);

      const post = makeMesh(`mimic_corner_${tag}`, cornerPostGeo, matGold);
      post.position.set(sx * (L.baseW * 0.5 - 0.016 * S), L.footH + L.baseH * 0.5, sz * (L.baseD * 0.5 - 0.016 * S));
      animGroup.add(post);

      for (const ry of [0.24, 0.80]) {
        const riv = makeMesh(`mimic_corner_rivet_${tag}_${ry > 0.5 ? 't' : 'b'}`, rivetGeo, matGold);
        riv.position.set(sx * (L.baseW * 0.5 - 0.014 * S), L.footH + L.baseH * ry, sz * (L.baseD * 0.5 + 0.012 * S));
        animGroup.add(riv);
      }
    }

    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.11 * S, 0.11 * S, 0.008 * S, 2, 2.5));
    const sidePlate = makeMesh(`mimic_handle_plate_${sx > 0 ? 'l' : 'r'}`, plateGeo, matGold);
    sidePlate.position.set(sx * (L.baseW * 0.5 + 0.008 * S), L.footH + L.baseH * 0.54, 0);
    animGroup.add(sidePlate);
    plateGeo.dispose();

    const rHandle = 0.056 * S;
    const handleRing = makeMesh(`mimic_handle_${sx > 0 ? 'l' : 'r'}`, new THREE.TorusGeometry(rHandle, 0.012 * S, 8, 16), matIron);
    handleRing.rotation.y = Math.PI / 2;
    handleRing.position.set(sx * (L.baseW * 0.5 + 0.022 * S), L.footH + L.baseH * 0.49, 0);
    animGroup.add(handleRing);
  }

  // Front & Back Vertical Gold Straps + Rear Heavy Forged Hinges
  const vStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.baseH - 0.012 * S, 0.020 * S, 0.006 * S, 1, 2.8));
  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.092 * S, 10);
  hingeKnuckleGeo.rotateZ(Math.PI / 2);

  for (const [bIdx, bx] of [[1, -L.baseW * 0.29], [2, L.baseW * 0.29]]) {
    const fStrap = makeMesh(`mimic_front_strap_${bIdx}`, vStrapGeo, matGold);
    fStrap.position.set(bx, L.footH + L.baseH * 0.5, L.baseD * 0.5 + 0.008 * S);
    animGroup.add(fStrap);

    const bStrap = makeMesh(`mimic_back_strap_${bIdx}`, vStrapGeo, matGold);
    bStrap.position.set(bx, L.footH + L.baseH * 0.5, -L.baseD * 0.5 - 0.008 * S);
    animGroup.add(bStrap);

    const knuckle = makeMesh(`mimic_rear_hinge_${bIdx}`, hingeKnuckleGeo, matIron);
    knuckle.position.set(bx, L.lidHingeY, L.lidHingeZ - 0.014 * S);
    animGroup.add(knuckle);

    const bRiv = makeMesh(`mimic_back_rivet_${bIdx}`, rivetGeo, matIron);
    bRiv.position.set(bx, L.footH + L.baseH * 0.30, -L.baseD * 0.5 - 0.018 * S);
    animGroup.add(bRiv);
  }
  vStrapGeo.dispose(); hingeKnuckleGeo.dispose();

  // Front Royal Lock Escutcheon + Glowing Lock Gem + Heraldic Decal
  const lockPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-0.078 * S, 0.056 * S], [0.078 * S, 0.056 * S],
      [0.064 * S, -0.058 * S], [0, -0.105 * S], [-0.064 * S, -0.058 * S]
    ],
    0.024 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.009 * S, bevelSegments: 2 }
  ));
  const lockPlate = markNamedPart(makeMesh('mimic_lock_plate', lockPlateGeo, matGold));
  lockPlate.position.set(0, L.lidHingeY - 0.052 * S, L.baseD * 0.5 + 0.010 * S);
  animGroup.add(lockPlate);
  lockPlateGeo.dispose();

  const lockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
  const lockGem = markNamedPart(makeMesh('mimic_lock_gem', lockGemGeo, matGlow, false));
  lockGem.position.set(0, L.lidHingeY - 0.048 * S, L.baseD * 0.5 + 0.028 * S);
  animGroup.add(lockGem);
  lockGemGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_mimic_crest_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: '#3B1D14', primaryColor: '#DFA944', accentColor: '#FF9E2C', transparentBg: false
    });
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.24 });
  mountSurfaceDecal('mimic_front_crest', baseMesh, matCrestDecal, [0.23 * S, 0.095 * S], {
    face: '+z',
    offsetUV: [0, -0.115 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 2. Hollow Interior: Velvet Floor + Gold Hoard + Goblet + Lower Gums & Fangs
  const innerW = L.baseW - L.wallT * 2.1;
  const innerD = L.baseD - L.wallT * 2.1;
  const floorY = L.footH + L.baseH * 0.26;

  const velvetGeo = makeRoundedBox(innerW, 0.032 * S, innerD, 0.008 * S, 1, 2.4);
  const velvetLiner = makeMesh('mimic_velvet_liner', velvetGeo, matVelvet);
  velvetLiner.position.set(0, floorY + 0.016 * S, 0);
  animGroup.add(velvetLiner);
  velvetGeo.dispose();

  const moundGeo = makeSmoothBlob(innerW * 0.30, {
    wSeg: 12, hSeg: 8, amp: 0.09, freq: 3.2, scaleX: 1.38, scaleY: 0.42, scaleZ: 0.78, seed: 19
  });
  const coinMound = markNamedPart(makeMesh('mimic_coin_hoard', moundGeo, matHoard));
  coinMound.position.set(0, floorY + 0.085 * S, -0.02 * S);
  animGroup.add(coinMound);
  moundGeo.dispose();

  const chaliceGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.032 * S, 0.012 * S], [0.011 * S, 0.022 * S],
    [0.010 * S, 0.056 * S], [0.042 * S, 0.082 * S], [0.046 * S, 0.118 * S],
    [0.038 * S, 0.120 * S], [0.030 * S, 0.088 * S], [0, 0.078 * S]
  ], 10);
  const chalice = makeMesh('mimic_hoard_chalice', chaliceGeo, matHoard);
  chalice.position.set(-innerW * 0.28, floorY + 0.095 * S, -0.03 * S);
  chalice.rotation.set(0.28, 0.4, -0.45);
  animGroup.add(chalice);
  chaliceGeo.dispose();

  const hoardGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0)));
  for (const [gi, gx, gy, gz] of [[1, 0.18, 0.04, 0.03], [2, -0.10, 0.06, -0.06], [3, 0.05, 0.05, -0.08]]) {
    const hg = makeMesh(`mimic_hoard_gem_${gi}`, hoardGemGeo, matGlow, false);
    hg.position.set(gx * S, floorY + 0.105 * S + gy * S, gz * S);
    hg.rotation.set(0.4 * gi, 0.6 * gi, 0.25 * gi);
    animGroup.add(hg);
  }
  hoardGemGeo.dispose();

  // Lower Gum Ridge & Interlocking Lower Fangs
  const gumRimY = L.lidHingeY - 0.016 * S;
  const lowerGumFrontGeo = makeRoundedBox(innerW + 0.028 * S, 0.036 * S, 0.042 * S, 0.012 * S, 2, 2.2);
  const lowerGumFront = makeMesh('mimic_lower_gum_front', lowerGumFrontGeo, matVelvet);
  lowerGumFront.position.set(0, gumRimY, L.baseD * 0.5 - L.wallT * 0.68);
  animGroup.add(lowerGumFront);
  lowerGumFrontGeo.dispose();

  const makeFangGeo = (len, rBase) => makeTaperedTube(
    [[0, 0, 0], [0, len * 0.55, -len * 0.08], [0, len, -len * 0.24]],
    [rBase, rBase * 0.64, 0.002 * S],
    6, 6, { profile: 'round', capEnds: true }
  );

  const lowerFangCount = 7;
  for (let i = 0; i < lowerFangCount; i++) {
    const u = (i / (lowerFangCount - 1)) * 2 - 1;
    const isCanine = (i === 1 || i === lowerFangCount - 2);
    const fLen = (isCanine ? 0.095 : 0.064) * S * (0.92 + rand() * 0.16);
    const rFang = (isCanine ? 0.022 : 0.016) * S;
    const fGeo = makeFangGeo(fLen, rFang);
    const fang = makeMesh(`mimic_lower_fang_${i + 1}`, fGeo, matFang);
    fang.position.set(u * (innerW * 0.44), gumRimY + 0.006 * S, L.baseD * 0.5 - L.wallT * 0.62);
    fang.rotation.set(0.10 + (rand() - 0.5) * 0.08, 0, -u * 0.12);
    animGroup.add(fang);
    fGeo.dispose();
  }

  for (const sx of [-1, 1]) {
    for (let si = 0; si < 3; si++) {
      const fz = (0.28 - si * 0.24) * L.baseD;
      const fLen = (0.066 - si * 0.010) * S;
      const fGeo = makeFangGeo(fLen, 0.015 * S);
      const sFang = makeMesh(`mimic_lower_side_fang_${sx > 0 ? 'l' : 'r'}_${si + 1}`, fGeo, matFang);
      sFang.position.set(sx * (L.baseW * 0.5 - L.wallT * 0.66), gumRimY + 0.004 * S, fz);
      sFang.rotation.set(0, sx * Math.PI * 0.5, 0.12);
      animGroup.add(sFang);
      fGeo.dispose();
    }
  }

  // 3. Articulated Skinned Mimic Tongue (curls inside cavity when closed, lolls out when open)
  const tonguePivot = markNamedPart(mountPivotAtLocal('tongue_pivot', animGroup, [0, floorY + 0.13 * S, -L.baseD * 0.10], {
    role: 'mimic_tongue',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['x', 'y'],
    limitsDeg: { x: [-25, 35], y: [-35, 35] }
  }));

  let tonguePts;
  if (openAmount >= 0.20) {
    const reach = 0.65 + 0.35 * openAmount;
    tonguePts = [
      [0, 0, 0],
      [0.015 * S, 0.095 * S, 0.14 * S],
      [0.045 * S, 0.145 * S, 0.31 * S * reach],
      [0.085 * S, 0.065 * S, 0.48 * S * reach],
      [0.052 * S, -0.045 * S, 0.56 * S * reach],
      [0.018 * S, -0.018 * S, 0.61 * S * reach]
    ];
  } else {
    tonguePts = [
      [0, 0, 0],
      [0.03 * S, 0.04 * S, 0.08 * S],
      [0.07 * S, 0.05 * S, 0.14 * S],
      [0.02 * S, 0.04 * S, 0.18 * S],
      [-0.04 * S, 0.03 * S, 0.14 * S]
    ];
  }
  const tongueRadii = openAmount >= 0.20
    ? [0.068 * S, 0.062 * S, 0.056 * S, 0.046 * S, 0.032 * S, 0.014 * S]
    : [0.058 * S, 0.050 * S, 0.042 * S, 0.032 * S, 0.018 * S];

  makeSkinnedTube('mimic_tongue', tonguePts, tongueRadii, matTongue, {
    boneCount: 4,
    bonePrefix: 'tongue',
    parent: tonguePivot,
    profile: 'ribbon',
    aspect: 0.42,
    normalHint: [0, 1, 0],
    tubularSeg: 18,
    radialSeg: 10
  });

  // 4. Hinged Vaulted Lid (`lid_pivot` -> `lid_open_offset`)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-100, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-L.openRad, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.baseW, L.baseW * 1.03, L.lidH, L.baseD, L.baseD * 1.03, L.archH, {
    hollow: true, wallThickness: 0.038 * S
  });
  const lidMesh = markNamedPart(makeMesh('mimic_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const bandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.072 * S, 0.076 * S, L.lidH + 0.016 * S, L.baseD + 0.026 * S, L.baseD + 0.030 * S, L.archH + 0.016 * S,
    { hollow: true, wallThickness: 0.026 * S }
  ));
  for (const [bIdx, bx] of [[1, -L.baseW * 0.29], [2, L.baseW * 0.29]]) {
    const band = makeMesh(`mimic_lid_band_${bIdx}`, bandGeo, matGold);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);

    for (const [ri, rz, ry] of [[1, 0.08, 0.14], [2, 0.50, L.lidH + L.archH + 0.010], [3, 0.92, 0.14]]) {
      const lRiv = makeMesh(`mimic_lid_rivet_${bIdx}_${ri}`, rivetGeo, matGold);
      lRiv.position.set(bx, ry * (ri === 2 ? 1 : S), rz * L.baseD);
      lidOffset.add(lRiv);
    }
  }
  bandGeo.dispose();

  const endCapBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.044 * S, 0.048 * S, L.lidH + 0.012 * S, L.baseD + 0.020 * S, L.baseD + 0.024 * S, L.archH + 0.012 * S,
    { hollow: true, wallThickness: 0.024 * S }
  ));
  for (const sx of [-1, 1]) {
    const endBand = makeMesh(`mimic_lid_end_band_${sx > 0 ? 'l' : 'r'}`, endCapBandGeo, matIron);
    endBand.position.set(sx * (L.baseW * 0.5 - 0.018 * S), L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(endBand);
  }
  endCapBandGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.10 * S, 0.024 * S, 0.008 * S, 2, 2.8));
  const hasp = makeMesh('mimic_lid_hasp', haspGeo, matGold);
  hasp.position.set(0, -0.010 * S, L.baseD + 0.016 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  // Upper Gum Ridge & Staggered Upper Fangs
  const upperGumGeo = makeRoundedBox(innerW + 0.024 * S, 0.032 * S, 0.040 * S, 0.010 * S, 2, 2.2);
  const upperGum = makeMesh('mimic_upper_gum', upperGumGeo, matVelvet);
  upperGum.position.set(0, 0.018 * S, L.baseD - L.wallT * 0.68);
  lidOffset.add(upperGum);
  upperGumGeo.dispose();

  const upperFangCount = 6;
  for (let i = 0; i < upperFangCount; i++) {
    const u = ((i + 0.5) / upperFangCount) * 2 - 1;
    const isBig = (i === 0 || i === upperFangCount - 1);
    const fLen = (isBig ? 0.105 : 0.068) * S * (0.92 + rand() * 0.16);
    const rFang = (isBig ? 0.023 : 0.016) * S;
    const fGeo = makeFangGeo(fLen, rFang);
    const uFang = makeMesh(`mimic_upper_fang_${i + 1}`, fGeo, matFang);
    uFang.position.set(u * (innerW * 0.46), 0.012 * S, L.baseD - L.wallT * 0.62);
    uFang.rotation.set(Math.PI - 0.12 + (rand() - 0.5) * 0.08, 0, u * 0.10);
    lidOffset.add(uFang);
    fGeo.dispose();
  }

  // 5. Glowing Mimic Eyes & Armored Scowling Brows on Front Lid Arch
  const rEye = 0.044 * S;
  const eyeSocketGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(rEye * 1.12, 0.014 * S, 8, 16));
  const eyeBallGeo = new THREE.SphereGeometry(rEye, 12, 10);
  const pupilGeo = makeRoundedBox(0.012 * S, rEye * 1.42, 0.016 * S, 0.004 * S, 1, 2.4);
  const browGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.028 * S, 0.042 * S, 0.009 * S, 2, 2.4));

  for (const sx of [-1, 1]) {
    const eyeGroup = makeGroup(`mimic_eye_${sx > 0 ? 'l' : 'r'}`);
    const ex = sx * (L.baseW * 0.145);
    const ey = L.lidH * 0.72 + (sx > 0 ? 0.008 * S : 0);
    const ez = L.baseD - 0.006 * S;
    eyeGroup.position.set(ex, ey, ez);
    eyeGroup.rotation.set(-0.22, sx * 0.12, 0);

    const socketMesh = makeMesh(`mimic_eye_socket_${sx > 0 ? 'l' : 'r'}`, eyeSocketGeo, matIron);
    eyeGroup.add(socketMesh);

    const ball = markNamedPart(makeMesh(`mimic_eye_ball_${sx > 0 ? 'l' : 'r'}`, eyeBallGeo, matGlow, false));
    ball.scale.set(1.0, 0.92, 0.72);
    eyeGroup.add(ball);

    const pupil = makeMesh(`mimic_eye_pupil_${sx > 0 ? 'l' : 'r'}`, pupilGeo, matPupil, false);
    pupil.position.set(0, 0, rEye * 0.64);
    eyeGroup.add(pupil);

    const brow = makeMesh(`mimic_eye_brow_${sx > 0 ? 'l' : 'r'}`, browGeo, matGold);
    brow.position.set(-sx * 0.006 * S, rEye * 0.96, 0.012 * S);
    brow.rotation.set(0.18, 0, -sx * 0.34);
    eyeGroup.add(brow);

    lidOffset.add(eyeGroup);
  }
  eyeSocketGeo.dispose(); eyeBallGeo.dispose(); pupilGeo.dispose(); browGeo.dispose();

  // 6. Royal King's Crown (Structure Knob: `hasRoyalCrown`)
  if (L.hasRoyalCrown) {
    const crownGroup = markNamedPart(makeGroup('mimic_royal_crown'));
    crownGroup.position.set(0, L.crownBaseY, L.baseD * 0.5);
    crownGroup.rotation.set(0.05, 0.08, -0.07);
    lidOffset.add(crownGroup);

    const cushionGeo = makeLatheProfile([
      [0, 0], [L.rCrown * 0.88, 0], [L.rCrown * 0.96, L.crownH * 0.42],
      [L.rCrown * 0.72, L.crownH * 0.78], [0, L.crownH * 0.92]
    ], 14);
    const cushion = makeMesh('mimic_crown_cushion', cushionGeo, matVelvet);
    crownGroup.add(cushion);
    cushionGeo.dispose();

    const bandRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rCrown * 0.94, 0], [L.rCrown * 1.04, L.crownH * 0.14],
      [L.rCrown * 1.10, L.crownH * 0.38], [L.rCrown * 0.96, L.crownH * 0.38],
      [L.rCrown * 0.88, L.crownH * 0.08], [0, L.crownH * 0.08]
    ], 16));
    const crownRing = makeMesh('mimic_crown_circlet', bandRingGeo, matGold);
    crownGroup.add(crownRing);
    bandRingGeo.dispose();

    const prongGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.036 * S, 0], [0.036 * S, 0], [0.024 * S, L.crownH * 0.52], [0, L.crownH * 0.78], [-0.024 * S, L.crownH * 0.52]],
      0.018 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
    ));
    const rBead = 0.015 * S;
    const beadGeo = new THREE.SphereGeometry(rBead, 8, 6);
    const crownGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0)));

    const prongCount = 6;
    for (let pi = 0; pi < prongCount; pi++) {
      const ang = (pi / prongCount) * Math.PI * 2;
      const px = Math.sin(ang) * L.rCrown * 1.02;
      const pz = Math.cos(ang) * L.rCrown * 1.02;

      const prong = makeMesh(`mimic_crown_prong_${pi + 1}`, prongGeo, matGold);
      prong.position.set(px, L.crownH * 0.30, pz);
      prong.rotation.set(-0.18, ang, 0);
      crownGroup.add(prong);

      const bead = makeMesh(`mimic_crown_orb_${pi + 1}`, beadGeo, matGold);
      bead.position.set(Math.sin(ang) * L.rCrown * 1.14, L.crownH * 1.04, Math.cos(ang) * L.rCrown * 1.14);
      crownGroup.add(bead);

      if (pi % 2 === 0) {
        const cGem = makeMesh(`mimic_crown_gem_${pi + 1}`, crownGemGeo, matGlow, false);
        cGem.position.set(Math.sin(ang) * (L.rCrown * 1.08 + 0.008 * S), L.crownH * 0.22, Math.cos(ang) * (L.rCrown * 1.08 + 0.008 * S));
        crownGroup.add(cGem);
      }
    }
    prongGeo.dispose(); beadGeo.dispose(); crownGemGeo.dispose();

    const finialOrbGeo = new THREE.SphereGeometry(0.028 * S, 10, 8);
    const finialOrb = makeMesh('mimic_crown_finial_orb', finialOrbGeo, matGold);
    finialOrb.position.set(0, L.crownH * 0.98, 0);
    crownGroup.add(finialOrb);
    finialOrbGeo.dispose();

    const crossVGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.068 * S, 0.016 * S, 0.004 * S, 1, 2.6));
    const crossHGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.016 * S, 0.016 * S, 0.004 * S, 1, 2.6));
    const crossV = makeMesh('mimic_crown_cross_v', crossVGeo, matGold);
    crossV.position.set(0, L.crownH * 1.24, 0);
    crownGroup.add(crossV);
    const crossH = makeMesh('mimic_crown_cross_h', crossHGeo, matGold);
    crossH.position.set(0, L.crownH * 1.29, 0);
    crownGroup.add(crossH);
    crossVGeo.dispose(); crossHGeo.dispose();
  }

  footGeo.dispose(); clawGeo.dispose(); cornerPostGeo.dispose(); rivetGeo.dispose();

  // 7. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.footH + L.baseH * 0.58, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + (L.hasRoyalCrown ? L.crownH * 1.38 : 0.012 * S), L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('mouth_fx', animGroup, [0, L.lidHingeY + 0.04 * S, L.baseD * 0.36], [0, 0, 0], {
    accepts: ['vfx_breath', 'vfx_status']
  });

  addAutoCollider(baseMesh, {
    name: 'col_mimic_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidMesh, {
    name: 'col_mimic_lid',
    type: 'box',
    parentNode: lidOffset,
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