// Asset: pinata | Pack: holiday | OpenPoly3D V1.0 Recipe
// Festive Donkey Pinata with tiered paper fringe, hollow candy chamber, hinged saddle hatch, and party hat.
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'pinata',
  name: 'Festive Donkey Pinata',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['holiday', 'fiesta', 'pinata', 'party', 'candy', 'celebration', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow pinata back cavity for candy bursts or small gift pickups',
    top_stack: 'Top center of closed saddle hatch for hanging hooks or small festive props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'fiesta_rainbow',
      options: ['fiesta_rainbow', 'pastel_confetti', 'midnight_neon']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyLength: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.62,
      max: 1.02,
      step: 0.04
    },
    hasPartyHat: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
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
      label: 'Fiesta Rainbow Pinata',
      values: { colorway: 'fiesta_rainbow', accentColor: '', bodyLength: 0.78, hasPartyHat: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Mini Pastel Burro',
      values: { colorway: 'pastel_confetti', accentColor: '', bodyLength: 0.64, hasPartyHat: false, openAmount: 0.0, nightMode: false, scale: 0.78 }
    },
    grand_max: {
      label: 'Grand Bursting Pinata',
      values: { colorway: 'fiesta_rainbow', accentColor: '', bodyLength: 0.98, hasPartyHat: true, openAmount: 0.7, nightMode: false, scale: 1.24 }
    },
    night_or_state: {
      label: 'Midnight Neon Fiesta',
      values: { colorway: 'midnight_neon', accentColor: '#00E5FF', bodyLength: 0.82, hasPartyHat: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Long Hatless Pinata',
      values: { colorway: 'pastel_confetti', accentColor: '#FF9E2C', bodyLength: 0.90, hasPartyHat: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'fiesta_bunting_garland',
    'pinata_wooden_bat',
    'wrapped_candy_bowl',
    'paper_lantern_pole'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight, buildStylizedEye,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['fiesta_rainbow', 'pastel_confetti', 'midnight_neon'], 'fiesta_rainbow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyLength = clamp(options.bodyLength, 0.62, 1.02, 0.78);
  const hasPartyHat = options.hasPartyHat !== undefined ? Boolean(options.hasPartyHat) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyLength, hasPartyHat, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    fiesta_rainbow: {
      primary: '#E63B7A',
      bandA: '#1EB8C8',
      bandB: '#FFB71B',
      bandC: '#49C25B',
      muzzle: '#FFF3DC',
      hoof: '#4C335A',
      brass: '#E2B248',
      rope: '#D7AE6D',
      glow: '#FF9E2C',
      iris: '#3A2348'
    },
    pastel_confetti: {
      primary: '#F48FB1',
      bandA: '#80DEEA',
      bandB: '#FFE082',
      bandC: '#A5D6A7',
      muzzle: '#FFF8EC',
      hoof: '#6A5678',
      brass: '#E6C26E',
      rope: '#DFC496',
      glow: '#FF6B9D',
      iris: '#4A385C'
    },
    midnight_neon: {
      primary: '#6D35B8',
      bandA: '#00C8E6',
      bandB: '#FF3B7F',
      bandC: '#3EE67A',
      muzzle: '#E7E2F8',
      hoof: '#262338',
      brass: '#D8B35B',
      rope: '#9C8CC4',
      glow: '#00E5FF',
      iris: '#1F1633'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.fiesta_rainbow;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const bodyW = 0.36 * S;
  const bodyH = 0.28 * S;
  const bodyL = bodyLength * S;
  const chamberL = bodyL * 0.54;
  const capL = (bodyL - chamberL) * 0.5 + 0.048 * S;
  const legH = 0.27 * S;
  const hoofH = 0.056 * S;
  const rLegTop = 0.068 * S;
  const rLegBot = 0.052 * S;
  const legX = bodyW * 0.30;
  const legZ = bodyL * 0.29;
  const bellyY = legH;
  const torsoCenterY = bellyY + bodyH * 0.5;
  const torsoTopY = bellyY + bodyH;
  const hatchW = bodyW + 0.014 * S;
  const hatchD = chamberL + 0.014 * S;
  const hatchH = 0.044 * S;
  const archH = 0.034 * S;
  const lidHingeY = torsoTopY;
  const lidHingeZ = -hatchD * 0.5;
  const neckBaseZ = bodyL * 0.32;
  const neckBaseY = torsoTopY - 0.055 * S;
  const headZ = bodyL * 0.47;
  const headY = torsoTopY + 0.21 * S;
  const headW = 0.24 * S;
  const headH = 0.22 * S;
  const headD = 0.24 * S;
  const rEye = 0.032 * S;
  const rCandy = 0.030 * S;
  const rHatBase = 0.088 * S;

  const L = strictLayout({
    S, bodyW, bodyH, bodyL, chamberL, capL,
    legH, hoofH, rLegTop, rLegBot, legX, legZ,
    bellyY, torsoCenterY, torsoTopY,
    hatchW, hatchD, hatchH, archH, lidHingeY, lidHingeZ,
    neckBaseZ, neckBaseY, headZ, headY, headW, headH, headD,
    rEye, rCandy, rHatBase
  });

  const smooth = clamp(roleProfile.smoothness, 2.15, 2.55, 2.25);

  const matPrimary = makeMat('mat_pinata_primary', 'primary_surface', {
    color: pal.primary, roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matBandA = makeMat('mat_pinata_band_a', 'cloth_accent', {
    color: pal.bandA, roughness: 0.84, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matBandB = makeMat('mat_pinata_band_b', 'secondary_trim', {
    color: pal.bandB, roughness: 0.82, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matBandC = makeMat('mat_pinata_band_c', 'cloth_accent', {
    color: pal.bandC, roughness: 0.84, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matMuzzle = makeMat('mat_pinata_muzzle', 'organic_skin', {
    color: pal.muzzle, roughness: 0.72, metalness: 0.02
  });
  const matHoof = makeMat('mat_pinata_hoof', 'stone_mineral', {
    color: pal.hoof, roughness: 0.68, metalness: 0.04
  });
  const matRope = makeMat('mat_pinata_rope', 'wood_natural', {
    color: pal.rope, roughness: 0.80, metalness: 0.02, microTexture: true, microKind: 'woven_basket'
  });
  const matBrass = makeMat('mat_pinata_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCandyGloss = makeMat('mat_pinata_candy_gloss', 'glass_clear', {
    color: '#FF4F8B', roughness: 0.14, metalness: 0.16, clearcoat: 0.6
  });
  const matStarGlow = makeMat('mat_pinata_star_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.fiesta_rainbow;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pinata_primary) matByName.mat_pinata_primary.color.set(p.primary);
    if (matByName.mat_pinata_band_a) matByName.mat_pinata_band_a.color.set(p.bandA);
    if (matByName.mat_pinata_band_b) matByName.mat_pinata_band_b.color.set(p.bandB);
    if (matByName.mat_pinata_band_c) matByName.mat_pinata_band_c.color.set(p.bandC);
    if (matByName.mat_pinata_muzzle) matByName.mat_pinata_muzzle.color.set(p.muzzle);
    if (matByName.mat_pinata_hoof) matByName.mat_pinata_hoof.color.set(p.hoof);
    if (matByName.mat_pinata_rope) matByName.mat_pinata_rope.color.set(p.rope);
    if (matByName.mat_pinata_brass) matByName.mat_pinata_brass.color.set(p.brass);
    if (matByName.mat_pinata_star_glow) {
      matByName.mat_pinata_star_glow.color.set(gHex);
      setDayEmissive(matByName.mat_pinata_star_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_pinata_star_glow, gHex, 1.35);
    }
  });

  // 1. Four Chunky Burro Legs with Layered Fringe Cuffs (Grounded at y = 0)
  const hoofGeo = makeLatheProfile([
    [0, 0],
    [L.rLegBot * 1.06, 0],
    [L.rLegBot * 1.08, L.hoofH * 0.45],
    [L.rLegBot * 0.96, L.hoofH],
    [0, L.hoofH]
  ], 14);
  const legShaftGeo = makeLatheProfile([
    [0, L.hoofH - 0.015 * S],
    [L.rLegBot * 0.94, L.hoofH - 0.015 * S],
    [L.rLegBot * 1.02, L.legH * 0.52],
    [L.rLegTop, L.legH + 0.055 * S],
    [0, L.legH + 0.055 * S]
  ], 14);
  const legRuffleLowGeo = makeLatheProfile([
    [0, 0],
    [L.rLegBot * 1.34, 0],
    [L.rLegBot * 1.24, 0.022 * S],
    [L.rLegBot * 1.04, 0.056 * S],
    [0, 0.056 * S]
  ], 14);
  const legRuffleMidGeo = makeLatheProfile([
    [0, 0],
    [L.rLegTop * 1.26, 0],
    [L.rLegTop * 1.18, 0.024 * S],
    [L.rLegTop * 0.98, 0.058 * S],
    [0, 0.058 * S]
  ], 14);

  const legCoords = [
    ['fl', 1, 1, matBandA, matBandB],
    ['fr', -1, 1, matBandA, matBandB],
    ['bl', 1, -1, matBandC, matBandA],
    ['br', -1, -1, matBandC, matBandA]
  ];
  for (const [tag, sx, sz, matLow, matMid] of legCoords) {
    const lx = sx * L.legX;
    const lz = sz * L.legZ;
    const hoof = makeMesh(`pinata_hoof_${tag}`, hoofGeo, matHoof);
    hoof.position.set(lx, 0, lz);
    animGroup.add(hoof);

    const shaft = markNamedPart(makeMesh(`pinata_leg_${tag}`, legShaftGeo, matPrimary));
    shaft.position.set(lx, 0, lz);
    animGroup.add(shaft);

    const rufLow = makeMesh(`pinata_leg_ruffle_low_${tag}`, legRuffleLowGeo, matLow);
    rufLow.position.set(lx, L.hoofH + 0.012 * S, lz);
    rufLow.rotation.z = (rand() - 0.5) * 0.05;
    animGroup.add(rufLow);

    const rufMid = makeMesh(`pinata_leg_ruffle_mid_${tag}`, legRuffleMidGeo, matMid);
    rufMid.position.set(lx, L.hoofH + 0.095 * S, lz);
    rufMid.rotation.z = (rand() - 0.5) * 0.05;
    animGroup.add(rufMid);
  }
  hoofGeo.dispose(); legShaftGeo.dispose(); legRuffleLowGeo.dispose(); legRuffleMidGeo.dispose();

  // 2. Hollow Candy Chamber Torso + Rounded Chest & Rump Caps + Fringe Bands
  const baseGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.chamberL, 0.044 * S, L.bodyH * 0.72, 0.024 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('pinata_body_chamber', baseGeo, matPrimary));
  baseMesh.position.set(0, L.torsoCenterY, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const capGeo = makeRoundedBox(L.bodyW - 0.012 * S, L.bodyH - 0.012 * S, L.capL, 0.072 * S, 2, smooth);
  const chestZ = L.chamberL * 0.5 + L.capL * 0.5 - 0.044 * S;
  const chestMesh = markNamedPart(makeMesh('pinata_chest_cap', capGeo, matBandA));
  chestMesh.position.set(0, L.torsoCenterY, chestZ);
  animGroup.add(chestMesh);

  const rumpMesh = markNamedPart(makeMesh('pinata_rump_cap', capGeo, matBandC));
  rumpMesh.position.set(0, L.torsoCenterY, -chestZ);
  animGroup.add(rumpMesh);
  capGeo.dispose();

  const fringeBandGeo = makeRoundedBox(L.bodyW + 0.024 * S, L.bodyH + 0.016 * S, 0.052 * S, 0.024 * S, 2, 2.3);
  const bandSpecs = [
    ['front_1', chestZ - 0.022 * S, matBandB],
    ['front_2', chestZ + 0.048 * S, matBandC],
    ['rear_1', -chestZ + 0.022 * S, matBandB],
    ['rear_2', -chestZ - 0.048 * S, matBandA]
  ];
  for (const [bTag, bz, bMat] of bandSpecs) {
    const band = makeMesh(`pinata_fringe_band_${bTag}`, fringeBandGeo, bMat);
    band.position.set(0, L.torsoCenterY - 0.006 * S, bz);
    animGroup.add(band);
  }
  fringeBandGeo.dispose();

  // Side Fiesta Crest Decals on unobstructed chamber flanks
  const matFiestaDecal = makeCanvasDecal('mat_pinata_fiesta_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B143D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFB71B';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#1EB8C8';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.fillStyle = '#FFF3DC';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FIESTA!', w * 0.5, h * 0.54, w - 48);
  }, { width: 256, height: 128, roughness: 0.44, metalness: 0.10 });

  mountSurfaceDecal('pinata_flank_decal_l', baseMesh, matFiestaDecal, [L.chamberL * 0.62, L.bodyH * 0.46], {
    face: '+x', offsetUV: [0, 0], surfaceOffset: 0.0045 * S, parent: animGroup
  });
  mountSurfaceDecal('pinata_flank_decal_r', baseMesh, matFiestaDecal, [L.chamberL * 0.62, L.bodyH * 0.46], {
    face: '-x', offsetUV: [0, 0], surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 3. Hollow Interior Candy Hoard (Packed below torsoTopY for zero closed-lid clipping)
  const cavityFloorY = L.torsoTopY - L.bodyH * 0.72;
  const candyMoundGeo = makeSmoothBlob(L.bodyW * 0.28, {
    wSeg: 12, hSeg: 8, amp: 0.09, freq: 3.2, scaleX: 1.05, scaleY: 0.44, scaleZ: 1.25, seed: 19
  });
  const candyMound = markNamedPart(makeMesh('pinata_candy_mound', candyMoundGeo, matBandB));
  candyMound.position.set(0, cavityFloorY + 0.055 * S, 0);
  animGroup.add(candyMound);
  candyMoundGeo.dispose();

  const wrapperCandyGeo = makeLatheProfile([
    [0, -0.044 * S],
    [0.018 * S, -0.044 * S],
    [0.008 * S, -0.028 * S],
    [L.rCandy * 0.85, -0.016 * S],
    [L.rCandy, 0],
    [L.rCandy * 0.85, 0.016 * S],
    [0.008 * S, 0.028 * S],
    [0.018 * S, 0.044 * S],
    [0, 0.044 * S]
  ], 10);
  const candyPlacements = [
    [1, -0.068, 0.115, 0.065, 0.4, 0.8, 1.2, matCandyGloss],
    [2, 0.065, 0.122, -0.055, -0.5, 1.1, 0.9, matBandA],
    [3, -0.055, 0.118, -0.078, 0.7, 0.4, 1.4, matBandC],
    [4, 0.072, 0.116, 0.075, -0.3, 1.5, 1.1, matPrimary],
    [5, 0.005, 0.132, 0.012, 0.2, 0.6, 1.55, matCandyGloss]
  ];
  for (const [ci, cx, cy, cz, rx, ry, rz, cMat] of candyPlacements) {
    const candy = makeMesh(`pinata_wrapped_candy_${ci}`, wrapperCandyGeo, cMat);
    candy.position.set(cx * S, cavityFloorY + cy * S, cz * S);
    candy.rotation.set(rx, ry, rz);
    animGroup.add(candy);
  }
  wrapperCandyGeo.dispose();

  const starGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0)));
  for (const [gi, gx, gy, gz] of [[1, -0.04, 0.145, 0.04], [2, 0.045, 0.148, -0.03], [3, 0.0, 0.152, -0.08]]) {
    const gem = makeMesh(`pinata_sugar_star_${gi}`, starGemGeo, matStarGlow, false);
    gem.position.set(gx * S, cavityFloorY + gy * S, gz * S);
    gem.rotation.set(0.4 * gi, 0.9 * gi, 0.3 * gi);
    animGroup.add(gem);
  }
  starGemGeo.dispose();

  // 4. Hinged Saddle Hatch (lid_pivot at upper-rear rim, hollow vaulted shell + hanging loop + star clasp)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.hatchW, L.hatchW * 0.96, L.hatchH, L.hatchD, L.hatchD * 0.96, L.archH, {
    hollow: true, wallThickness: 0.022 * S
  });
  const lidMesh = markNamedPart(makeMesh('pinata_saddle_lid', lidGeo, matBandB));
  lidMesh.position.set(0, L.hatchH * 0.5, L.hatchD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidStrapGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.046 * S, 0.048 * S, L.hatchH + 0.010 * S, L.hatchD + 0.016 * S, L.hatchD + 0.018 * S, L.archH + 0.009 * S,
    { hollow: true, wallThickness: 0.018 * S }
  ));
  for (const [si, sx] of [[1, -L.hatchW * 0.28], [2, L.hatchW * 0.28]]) {
    const strap = makeMesh(`pinata_lid_strap_${si}`, lidStrapGeo, matBrass);
    strap.position.set(sx, L.hatchH * 0.5, L.hatchD * 0.5);
    lidOffset.add(strap);
  }
  lidStrapGeo.dispose();

  // Rear Brass Hinge Knuckle on lid back edge
  const hingeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.026 * S, 0.026 * S, 0.008 * S, 1, 2.8));
  const hingeBar = makeMesh('pinata_rear_hinge', hingeGeo, matBrass);
  hingeBar.position.set(0, 0.006 * S, -0.004 * S);
  lidOffset.add(hingeBar);
  hingeGeo.dispose();

  // Front Glowing 5-Point Fiesta Star Clasp (Interactive Focal Affordance)
  const starPts = [];
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2 + Math.PI * 0.5;
    const rad = (i % 2 === 0 ? 0.044 : 0.020) * S;
    starPts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
  }
  const starClaspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, 0.018 * S, 0.005 * S, {
    axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1
  }));
  const starClasp = markNamedPart(makeMesh('pinata_star_clasp', starClaspGeo, matStarGlow, false));
  starClasp.position.set(0, L.hatchH * 0.35, L.hatchD + 0.010 * S);
  lidOffset.add(starClasp);
  starClaspGeo.dispose();

  // Golden Braided Hanging Rope Loop + Brass Grommet on Saddle Top
  const grommetMesh = makeMesh('pinata_rope_grommet', new THREE.TorusGeometry(0.026 * S, 0.008 * S, 8, 16), matBrass);
  grommetMesh.rotation.x = Math.PI * 0.5;
  grommetMesh.position.set(0, L.hatchH + L.archH - 0.002 * S, L.hatchD * 0.5);
  lidOffset.add(grommetMesh);

  const ropeLoopGeo = makeTaperedTube([
    [-0.022 * S, L.hatchH + L.archH - 0.012 * S, L.hatchD * 0.5],
    [-0.048 * S, L.hatchH + L.archH + 0.068 * S, L.hatchD * 0.5],
    [0, L.hatchH + L.archH + 0.135 * S, L.hatchD * 0.5],
    [0.048 * S, L.hatchH + L.archH + 0.068 * S, L.hatchD * 0.5],
    [0.022 * S, L.hatchH + L.archH - 0.012 * S, L.hatchD * 0.5]
  ], 0.011 * S, 18, 8);
  const ropeLoop = markNamedPart(makeMesh('pinata_hanging_loop', ropeLoopGeo, matRope));
  lidOffset.add(ropeLoop);
  ropeLoopGeo.dispose();

  // 5. Swept Neck, Fringe Ruff Collar, Garland Beads & Burro Head
  const neckGeo = makeTaperedTube([
    [0, L.neckBaseY - 0.04 * S, L.neckBaseZ - 0.03 * S],
    [0, L.neckBaseY + 0.07 * S, L.neckBaseZ + 0.05 * S],
    [0, L.headY - 0.02 * S, L.headZ - 0.04 * S]
  ], [0.095 * S, 0.082 * S, 0.076 * S], 12, 12);
  const neckMesh = markNamedPart(makeMesh('pinata_neck', neckGeo, matPrimary));
  animGroup.add(neckMesh);
  neckGeo.dispose();

  const neckRuffGeo = makeLatheProfile([
    [0, 0],
    [0.132 * S, 0],
    [0.122 * S, 0.026 * S],
    [0.092 * S, 0.066 * S],
    [0, 0.066 * S]
  ], 16);
  const neckRuff = makeMesh('pinata_neck_ruff', neckRuffGeo, matBandC);
  neckRuff.position.set(0, L.neckBaseY + 0.035 * S, L.neckBaseZ + 0.025 * S);
  neckRuff.rotation.x = 0.42;
  animGroup.add(neckRuff);
  neckRuffGeo.dispose();

  const beadGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
  for (let bi = 0; bi < 5; bi++) {
    const ba = -0.95 + (bi / 4) * 1.9;
    const bead = makeMesh(`pinata_garland_star_${bi + 1}`, beadGeo, matStarGlow, false);
    bead.position.set(
      Math.sin(ba) * 0.118 * S,
      L.neckBaseY + 0.048 * S - Math.cos(ba) * 0.025 * S,
      L.neckBaseZ + 0.045 * S + Math.cos(ba) * 0.095 * S
    );
    animGroup.add(bead);
  }
  beadGeo.dispose();

  // Burro Cranium + Rounded Muzzle
  const headGeo = makeRoundedBox(L.headW, L.headH, L.headD, 0.062 * S, 2, smooth, 0.94);
  const headMesh = markNamedPart(makeMesh('pinata_head', headGeo, matBandA));
  headMesh.position.set(0, L.headY, L.headZ);
  animGroup.add(headMesh);
  headGeo.dispose();

  const muzzleGeo = makeRoundedBox(L.headW * 0.78, L.headH * 0.64, 0.145 * S, 0.046 * S, 2, smooth, 0.92);
  const muzzleMesh = markNamedPart(makeMesh('pinata_muzzle', muzzleGeo, matMuzzle));
  muzzleMesh.position.set(0, L.headY - 0.032 * S, L.headZ + L.headD * 0.52);
  animGroup.add(muzzleMesh);
  muzzleGeo.dispose();

  // Cute Nostrils & Happy Smile
  const nostrilGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  for (const [nTag, sx] of [['l', 1], ['r', -1]]) {
    const nos = makeMesh(`pinata_nostril_${nTag}`, nostrilGeo, matHoof);
    nos.position.set(sx * 0.036 * S, L.headY - 0.014 * S, L.headZ + L.headD * 0.52 + 0.066 * S);
    animGroup.add(nos);
  }
  nostrilGeo.dispose();

  const smileGeo = makeTaperedTube([
    [-0.044 * S, L.headY - 0.056 * S, L.headZ + L.headD * 0.52 + 0.056 * S],
    [0, L.headY - 0.072 * S, L.headZ + L.headD * 0.52 + 0.068 * S],
    [0.044 * S, L.headY - 0.056 * S, L.headZ + L.headD * 0.52 + 0.056 * S]
  ], 0.007 * S, 10, 6);
  animGroup.add(makeMesh('pinata_smile', smileGeo, matHoof));
  smileGeo.dispose();

  // Stylized Glossy Vinyl Eyes
  for (const [eTag, sx] of [['l', 1], ['r', -1]]) {
    const eye = buildStylizedEye(`pinata_eye_${eTag}`, {
      radius: L.rEye,
      irisColor: pal.iris,
      scleraColor: '#FFFFFF',
      pupilShape: 'round',
      highlightStyle: 'anime_dual',
      depthScale: 0.65,
      showLash: true,
      showEyelid: false
    });
    eye.group.position.set(sx * L.headW * 0.44, L.headY + 0.028 * S, L.headZ + L.headD * 0.25);
    eye.group.rotation.y = sx * 0.58;
    animGroup.add(eye.group);
  }

  // Long Asymmetric Burro Ears with Inner Paper Lining
  const earOuterGeo = makeBeveledExtrude([
    [-0.036 * S, 0],
    [0.036 * S, 0],
    [0.044 * S, 0.11 * S],
    [0.022 * S, 0.21 * S],
    [0, 0.24 * S],
    [-0.022 * S, 0.21 * S],
    [-0.044 * S, 0.11 * S]
  ], 0.024 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1 });
  const earInnerGeo = makeBeveledExtrude([
    [-0.020 * S, 0.03 * S],
    [0.020 * S, 0.03 * S],
    [0.024 * S, 0.11 * S],
    [0, 0.195 * S],
    [-0.024 * S, 0.11 * S]
  ], 0.010 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 });

  const earSpecs = [
    ['l', 1, 0.20, -0.08, -0.18],
    ['r', -1, -0.34, 0.12, 0.22]
  ];
  for (const [eTag, sx, rz, rx, ry] of earSpecs) {
    const earGroup = makeOffsetGroup(animGroup, `pinata_ear_${eTag}_group`, {
      pos: [sx * L.headW * 0.34, L.headY + L.headH * 0.38, L.headZ - 0.02 * S],
      rot: [rx, ry, rz]
    });
    const outer = markNamedPart(makeMesh(`pinata_ear_outer_${eTag}`, earOuterGeo, matPrimary));
    earGroup.add(outer);
    const inner = makeMesh(`pinata_ear_inner_${eTag}`, earInnerGeo, matBandB);
    inner.position.set(0, 0, 0.014 * S);
    earGroup.add(inner);
  }
  earOuterGeo.dispose(); earInnerGeo.dispose();

  // Colorful Tufted Paper Mane along Rear of Neck
  const maneTuftGeo = makeBeveledExtrude([
    [-0.020 * S, 0],
    [0.020 * S, 0],
    [0.028 * S, 0.055 * S],
    [0, 0.095 * S],
    [-0.028 * S, 0.055 * S]
  ], 0.030 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 });
  const maneMats = [matBandB, matPrimary, matBandC, matBandA];
  for (let mi = 0; mi < 4; mi++) {
    const t = mi / 3;
    const tuft = makeMesh(`pinata_mane_tuft_${mi + 1}`, maneTuftGeo, maneMats[mi]);
    tuft.position.set(
      0,
      L.headY + 0.03 * S - t * 0.17 * S,
      L.headZ - L.headD * 0.44 - t * 0.095 * S
    );
    tuft.rotation.x = -0.65 - t * 0.22;
    animGroup.add(tuft);
  }
  maneTuftGeo.dispose();

  // 6. Braided Tail + Multi-Tiered Fringe Pom-Pom (Back 3/4 Focal Detail)
  const tailRootZ = -L.bodyL * 0.44;
  const tailGeo = makeTaperedTube([
    [0, L.torsoCenterY + 0.02 * S, tailRootZ + 0.04 * S],
    [0.018 * S, L.torsoCenterY - 0.02 * S, tailRootZ - 0.05 * S],
    [0.042 * S, L.torsoCenterY - 0.12 * S, tailRootZ - 0.085 * S],
    [0.055 * S, L.torsoCenterY - 0.21 * S, tailRootZ - 0.075 * S]
  ], [0.024 * S, 0.018 * S, 0.015 * S, 0.013 * S], 12, 8);
  const tailMesh = markNamedPart(makeMesh('pinata_tail', tailGeo, matRope));
  animGroup.add(tailMesh);
  tailGeo.dispose();

  const tasselGeo = makeLatheProfile([
    [0, 0],
    [0.046 * S, 0],
    [0.036 * S, 0.034 * S],
    [0.016 * S, 0.068 * S],
    [0, 0.068 * S]
  ], 12);
  const tailTassel = markNamedPart(makeMesh('pinata_tail_tassel', tasselGeo, matBandB));
  tailTassel.position.set(0.056 * S, L.torsoCenterY - 0.265 * S, tailRootZ - 0.074 * S);
  tailTassel.rotation.z = 0.14;
  animGroup.add(tailTassel);
  tasselGeo.dispose();

  // 7. Optional Jaunty Asymmetric Party Hat & Paper Streamers (Structure Knob)
  if (hasPartyHat) {
    const hatGroup = makeOffsetGroup(animGroup, 'pinata_party_hat_group', {
      pos: [0.020 * S, L.headY + L.headH * 0.44, L.headZ + 0.015 * S],
      rot: [0.09, 0, -0.22]
    });

    const hatConeGeo = makeLatheProfile([
      [0, 0],
      [L.rHatBase, 0],
      [L.rHatBase * 0.62, 0.085 * S],
      [L.rHatBase * 0.22, 0.165 * S],
      [0, 0.205 * S]
    ], 16);
    const hatCone = markNamedPart(makeMesh('pinata_party_hat_cone', hatConeGeo, matBandB));
    hatGroup.add(hatCone);
    hatConeGeo.dispose();

    const hatStripeGeo = makeLatheProfile([
      [0, 0.052 * S],
      [L.rHatBase * 0.79, 0.052 * S],
      [L.rHatBase * 0.61, 0.098 * S],
      [0, 0.098 * S]
    ], 16);
    hatGroup.add(makeMesh('pinata_party_hat_stripe', hatStripeGeo, matPrimary));
    hatStripeGeo.dispose();

    const hatBrim = makeMesh('pinata_party_hat_brim', new THREE.TorusGeometry(L.rHatBase * 0.98, 0.017 * S, 8, 18), matBandC);
    hatBrim.rotation.x = Math.PI * 0.5;
    hatBrim.position.y = 0.008 * S;
    hatGroup.add(hatBrim);

    const pomGeo = makeSmoothBlob(0.032 * S, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.5, seed: 31 });
    const pomMesh = markNamedPart(makeMesh('pinata_party_hat_pom', pomGeo, matPrimary));
    pomMesh.position.y = 0.212 * S;
    hatGroup.add(pomMesh);
    pomGeo.dispose();

    const streamerGeoL = makeTaperedTube([
      [0, 0.195 * S, 0],
      [0.055 * S, 0.16 * S, -0.055 * S],
      [0.082 * S, 0.075 * S, -0.105 * S]
    ], [0.010 * S, 0.012 * S, 0.009 * S], 10, 6, { profile: 'ribbon', aspect: 0.35 });
    hatGroup.add(makeMesh('pinata_hat_streamer_l', streamerGeoL, matBandA));
    streamerGeoL.dispose();

    const streamerGeoR = makeTaperedTube([
      [0, 0.195 * S, 0],
      [-0.048 * S, 0.15 * S, -0.065 * S],
      [-0.072 * S, 0.065 * S, -0.115 * S]
    ], [0.010 * S, 0.012 * S, 0.009 * S], 10, 6, { profile: 'ribbon', aspect: 0.35 });
    hatGroup.add(makeMesh('pinata_hat_streamer_r', streamerGeoR, matBandC));
    streamerGeoR.dispose();
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, cavityFloorY + 0.12 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.hatchH + L.archH, L.hatchD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_pinata_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_pinata_lid',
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