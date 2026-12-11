// Asset: wooden_go_stones_bowl | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Traditional turned wooden Go stones bowl (goke) with hollow cavity, biconvex stones, brass inlay, and optional upturned capture lid on a woven mat.

export const meta = {
  id: 'wooden_go_stones_bowl',
  name: 'Wooden Go Stones Bowl',
  pack: 'boardgame_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.30,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'boardgame_piece', 'tabletop_prop', 'customizable_colorway'],
  sceneTags: ['go', 'weiqi', 'baduk', 'goke', 'bowl', 'boardgame', 'wooden', 'stones', 'tabletop', 'vinyl_chibi'],
  region: ['east_asia'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grip anchor for carrying or placing the wooden Go bowl set'
  },
  parameters: {
    woodFinish: {
      type: 'select',
      group: 'style',
      default: 'kaya_amber',
      options: ['kaya_amber', 'zelkova_walnut', 'ebony_lacquer']
    },
    stoneColor: {
      type: 'select',
      group: 'style',
      default: 'black_slate',
      options: ['black_slate', 'white_shell', 'mixed_match']
    },
    fillRatio: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.40,
      max: 0.95,
      step: 0.05
    },
    hasUpturnedLidAndTray: {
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
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Kaya Bowl & Capture Lid',
      values: { woodFinish: 'kaya_amber', stoneColor: 'black_slate', fillRatio: 0.78, hasUpturnedLidAndTray: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Closed Walnut Bowl',
      values: { woodFinish: 'zelkova_walnut', stoneColor: 'white_shell', fillRatio: 0.40, hasUpturnedLidAndTray: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Match Set',
      values: { woodFinish: 'kaya_amber', stoneColor: 'mixed_match', fillRatio: 0.95, hasUpturnedLidAndTray: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Ebony Lacquer Lantern Seal',
      values: { woodFinish: 'ebony_lacquer', stoneColor: 'white_shell', fillRatio: 0.85, hasUpturnedLidAndTray: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Sealed Ebony Vessel',
      values: { woodFinish: 'ebony_lacquer', stoneColor: 'black_slate', fillRatio: 0.65, hasUpturnedLidAndTray: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_goban_board',
    'lacquered_shogi_box',
    'bamboo_tea_tray_set',
    'carved_chess_piece_set'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, strictLayout,
    makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferPropVfxRoleProfile, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const woodFinish = pick(options.woodFinish, ['kaya_amber', 'zelkova_walnut', 'ebony_lacquer'], 'kaya_amber');
  const stoneColor = pick(options.stoneColor, ['black_slate', 'white_shell', 'mixed_match'], 'black_slate');
  const fillRatio = clamp(options.fillRatio, 0.40, 0.95, 0.78);
  const hasUpturnedLidAndTray = options.hasUpturnedLidAndTray !== undefined ? Boolean(options.hasUpturnedLidAndTray) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    woodFinish, stoneColor, fillRatio, hasUpturnedLidAndTray, nightMode, scale: scaleVal
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags
  });

  const WOOD_PALETTES = {
    kaya_amber: {
      wood: '#B67B3E',
      woodDark: '#8A5628',
      trim: '#D4A24C',
      matBase: '#C8A978',
      matBorder: '#6B4626',
      felt: '#3D5A45',
      cord: '#B83A3A',
      sealGlow: '#FF9E2C'
    },
    zelkova_walnut: {
      wood: '#7E4D2B',
      woodDark: '#56311A',
      trim: '#CFA052',
      matBase: '#B4956A',
      matBorder: '#4A2D1B',
      felt: '#5A3A2E',
      cord: '#D4A24C',
      sealGlow: '#FFAE42'
    },
    ebony_lacquer: {
      wood: '#2F2C33',
      woodDark: '#1E1C22',
      trim: '#E2B454',
      matBase: '#4A3C36',
      matBorder: '#241E22',
      felt: '#6E242E',
      cord: '#D64550',
      sealGlow: '#00E5FF'
    }
  };
  const pal = WOOD_PALETTES[woodFinish] || WOOD_PALETTES.kaya_amber;
  const S = scaleVal;

  const matH = hasUpturnedLidAndTray ? 0.020 * S : 0;
  const bowlX = hasUpturnedLidAndTray ? -0.085 * S : 0;
  const bowlZ = hasUpturnedLidAndTray ? -0.008 * S : 0;
  const lidX = 0.165 * S;
  const lidZ = 0.020 * S;

  const L = strictLayout({
    S,
    matW: 0.56 * S,
    matD: 0.34 * S,
    matH,
    bowlX,
    bowlZ,
    bowlBaseY: matH,
    bowlH: 0.200 * S,
    rFoot: 0.086 * S,
    rBelly: 0.140 * S,
    rRim: 0.104 * S,
    rInnerRim: 0.088 * S,
    rLid: 0.094 * S,
    lidH: 0.042 * S,
    lidX,
    lidZ,
    rStone: 0.020 * S,
    hStone: 0.0095 * S,
    rMedallion: 0.024 * S,
    stoneLevelY: matH + (0.075 + 0.092 * fillRatio) * S,
    hasUpturnedLidAndTray
  });

  const isEbony = woodFinish === 'ebony_lacquer';
  const matWood = makeMat('mat_goke_wood', 'wood_natural', {
    color: pal.wood,
    roughness: isEbony ? 0.44 : 0.68,
    metalness: 0.03,
    weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_goke_wood_dark', 'wood_natural', {
    color: pal.woodDark,
    roughness: isEbony ? 0.48 : 0.74,
    metalness: 0.03
  });
  const matBrass = makeMat('mat_goke_brass', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matTrayMat = makeMat('mat_goke_bamboo_mat', 'cloth_accent', {
    color: pal.matBase,
    roughness: 0.84,
    metalness: 0.0,
    microKind: 'woven_basket'
  });
  const matFelt = makeMat('mat_goke_felt', 'cloth_accent', {
    color: pal.felt,
    roughness: 0.88,
    metalness: 0.0,
    microKind: 'cloth_fold'
  });
  const matCord = makeMat('mat_goke_cord', 'cloth_accent', {
    color: pal.cord,
    roughness: 0.78,
    metalness: 0.0,
    microKind: 'cloth_fold'
  });
  const matStoneBlack = makeMat('mat_go_stone_black', 'stone_mineral', {
    color: '#23262C',
    roughness: 0.40,
    metalness: 0.05,
    surfaceFinish: 'satin'
  });
  const matStoneWhite = makeMat('mat_go_stone_white', 'primary_surface', {
    color: '#F5F0E4',
    roughness: 0.14,
    metalness: 0.06,
    surfaceFinish: 'glossy'
  });
  const matSealGlow = makeMat('mat_goke_seal_glow', 'emissive_core', {
    color: pal.sealGlow,
    roughness: 0.16,
    metalness: 0.12,
    emissive: pal.sealGlow,
    emissiveIntensity: nightMode ? 1.30 : 0.12,
    dayEmissive: pal.sealGlow,
    dayEmissiveIntensity: 0.12,
    nightEmissive: pal.sealGlow,
    nightEmissiveIntensity: 1.30
  });

  const primaryStoneMat = stoneColor === 'white_shell' ? matStoneWhite : matStoneBlack;
  const capturedStoneMat = stoneColor === 'white_shell' ? matStoneBlack : matStoneWhite;

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = WOOD_PALETTES[applied.woodFinish] || WOOD_PALETTES.kaya_amber;
    const ebony = applied.woodFinish === 'ebony_lacquer';
    if (matByName.mat_goke_wood) {
      matByName.mat_goke_wood.color.set(p.wood);
      matByName.mat_goke_wood.roughness = ebony ? 0.44 : 0.68;
    }
    if (matByName.mat_goke_wood_dark) {
      matByName.mat_goke_wood_dark.color.set(p.woodDark);
      matByName.mat_goke_wood_dark.roughness = ebony ? 0.48 : 0.74;
    }
    if (matByName.mat_goke_brass) matByName.mat_goke_brass.color.set(p.trim);
    if (matByName.mat_goke_bamboo_mat) matByName.mat_goke_bamboo_mat.color.set(p.matBase);
    if (matByName.mat_goke_felt) matByName.mat_goke_felt.color.set(p.felt);
    if (matByName.mat_goke_cord) matByName.mat_goke_cord.color.set(p.cord);
    if (matByName.mat_goke_seal_glow) {
      matByName.mat_goke_seal_glow.color.set(p.sealGlow);
      setDayEmissive(matByName.mat_goke_seal_glow, p.sealGlow, 0.12);
      setNightEmissive(matByName.mat_goke_seal_glow, p.sealGlow, 1.30);
    }
  });

  // 1. Optional woven bamboo presentation mat & brass corner clasps
  if (L.hasUpturnedLidAndTray) {
    const matGeo = makeRoundedBox(L.matW, L.matH, L.matD, 0.008 * S, 2, 2.5);
    const matMesh = markNamedPart(makeMesh('goke_display_mat', matGeo, matTrayMat));
    matMesh.position.set(0, L.matH * 0.5, 0);
    animGroup.add(matMesh);
    matGeo.dispose();

    const trimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.matW + 0.008 * S, L.matH * 0.72, 0.016 * S, 0.004 * S, 1, 2.8));
    for (const [ti, tz] of [[1, L.matD * 0.5 - 0.004 * S], [2, -L.matD * 0.5 + 0.004 * S]]) {
      const trimBar = makeMesh(`goke_mat_trim_${ti}`, trimGeo, matWoodDark);
      trimBar.position.set(0, L.matH * 0.48, tz);
      animGroup.add(trimBar);
    }
    trimGeo.dispose();

    const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, L.matH + 0.005 * S, 0.026 * S, 0.004 * S, 1, 3.0));
    let ci = 1;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const clasp = makeMesh(`goke_mat_clasp_${ci++}`, claspGeo, matBrass);
        clasp.position.set(sx * (L.matW * 0.5 - 0.018 * S), L.matH * 0.52, sz * (L.matD * 0.5 - 0.014 * S));
        animGroup.add(clasp);
      }
    }
    claspGeo.dispose();
  }

  // 2. Turned wooden Go bowl body (watertight hollow lathe profile)
  const bowlGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.92, 0],
    [L.rFoot, 0.010 * S],
    [L.rFoot * 1.06, 0.022 * S],
    [L.rBelly * 0.84, 0.048 * S],
    [L.rBelly * 0.97, 0.082 * S],
    [L.rBelly, 0.112 * S],
    [L.rBelly * 0.94, 0.146 * S],
    [L.rBelly * 0.82, 0.174 * S],
    [L.rRim * 1.04, 0.190 * S],
    [L.rRim, L.bowlH],
    [L.rInnerRim, L.bowlH],
    [L.rInnerRim * 0.96, 0.176 * S],
    [L.rBelly * 0.78, 0.116 * S],
    [L.rBelly * 0.62, 0.056 * S],
    [0, 0.042 * S]
  ], 24);
  const bowlMesh = markNamedPart(makeMesh('goke_bowl_body', bowlGeo, matWood));
  bowlMesh.position.set(L.bowlX, L.bowlBaseY, L.bowlZ);
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  // Interior felt liner disc at bottom of cavity
  const feltGeo = makeLatheProfile([
    [0, 0.041 * S],
    [L.rBelly * 0.58, 0.041 * S],
    [L.rBelly * 0.56, 0.047 * S],
    [0, 0.047 * S]
  ], 16);
  const feltMesh = makeMesh('goke_felt_liner', feltGeo, matFelt);
  feltMesh.position.set(L.bowlX, L.bowlBaseY, L.bowlZ);
  animGroup.add(feltMesh);
  feltGeo.dispose();

  // Foot brass ring, mid belly inlay band, and rim collar
  const footRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rFoot * 0.94, 0.004 * S],
    [L.rFoot * 1.06, 0.004 * S],
    [L.rFoot * 1.09, 0.018 * S],
    [L.rFoot * 0.96, 0.018 * S],
    [L.rFoot * 0.94, 0.004 * S]
  ], 22));
  const footRing = makeMesh('goke_foot_ring', footRingGeo, matBrass);
  footRing.position.set(L.bowlX, L.bowlBaseY, L.bowlZ);
  animGroup.add(footRing);
  footRingGeo.dispose();

  const bellyBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rBelly * 0.97, 0.104 * S],
    [L.rBelly + 0.005 * S, 0.106 * S],
    [L.rBelly + 0.005 * S, 0.118 * S],
    [L.rBelly * 0.97, 0.120 * S],
    [L.rBelly * 0.97, 0.104 * S]
  ], 24));
  const bellyBand = markNamedPart(makeMesh('goke_belly_band', bellyBandGeo, matBrass));
  bellyBand.position.set(L.bowlX, L.bowlBaseY, L.bowlZ);
  animGroup.add(bellyBand);
  bellyBandGeo.dispose();

  const rimCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rRim * 0.98, 0.186 * S],
    [L.rRim * 1.07, 0.188 * S],
    [L.rRim * 1.05, 0.198 * S],
    [L.rRim * 0.98, 0.198 * S],
    [L.rRim * 0.98, 0.186 * S]
  ], 22));
  const rimCollar = makeMesh('goke_rim_collar', rimCollarGeo, matBrass);
  rimCollar.position.set(L.bowlX, L.bowlBaseY, L.bowlZ);
  animGroup.add(rimCollar);
  rimCollarGeo.dispose();

  // Decorative silk cord loop tied around the upper shoulder
  const cordPts = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const r = L.rBelly * 0.855 + 0.004 * S;
    cordPts.push([L.bowlX + Math.cos(a) * r, L.bowlBaseY + 0.172 * S, L.bowlZ + Math.sin(a) * r]);
  }
  const cordGeo = makeTaperedTube(cordPts, 0.0055 * S, 24, 6, { closed: true });
  animGroup.add(makeMesh('goke_shoulder_cord', cordGeo, matCord));
  cordGeo.dispose();

  // Front brass crest medallion + circular Go-grid emblem decal + localized night seal gem
  const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rMedallion, 0], [L.rMedallion * 1.04, 0.006 * S], [L.rMedallion * 0.94, 0.011 * S], [0, 0.011 * S]
  ], 16));
  const frontMed = markNamedPart(makeMesh('goke_front_medallion', medGeo, matBrass));
  frontMed.rotation.x = Math.PI * 0.5;
  frontMed.position.set(L.bowlX, L.bowlBaseY + 0.112 * S, L.bowlZ + L.rBelly + 0.002 * S);
  animGroup.add(frontMed);

  const backMed = makeMesh('goke_back_seal', medGeo, matBrass);
  backMed.rotation.x = -Math.PI * 0.5;
  backMed.position.set(L.bowlX, L.bowlBaseY + 0.112 * S, L.bowlZ - L.rBelly - 0.002 * S);
  animGroup.add(backMed);
  medGeo.dispose();

  const sealGemGeo = makeLatheProfile([
    [0, 0], [L.rMedallion * 0.34, 0], [L.rMedallion * 0.28, 0.006 * S], [0, 0.008 * S]
  ], 12);
  const frontSealGem = makeMesh('goke_front_seal_gem', sealGemGeo, matSealGlow, false);
  frontSealGem.rotation.x = Math.PI * 0.5;
  frontSealGem.position.set(L.bowlX, L.bowlBaseY + 0.148 * S, L.bowlZ + L.rBelly * 0.935);
  animGroup.add(frontSealGem);

  const backSealGem = makeMesh('goke_back_seal_gem', sealGemGeo, matSealGlow, false);
  backSealGem.rotation.x = -Math.PI * 0.5;
  backSealGem.position.set(L.bowlX, L.bowlBaseY + 0.148 * S, L.bowlZ - L.rBelly * 0.935);
  animGroup.add(backSealGem);
  sealGemGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_goke_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
    ctx2d.fillStyle = '#2B1F16';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();
    ctx2d.strokeStyle = '#C49A45';
    ctx2d.lineWidth = 4;
    for (const o of [-34, 0, 34]) {
      ctx2d.beginPath();
      ctx2d.moveTo(cx + o, cy - 52);
      ctx2d.lineTo(cx + o, cy + 52);
      ctx2d.stroke();
      ctx2d.beginPath();
      ctx2d.moveTo(cx - 52, cy + o);
      ctx2d.lineTo(cx + 52, cy + o);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#F7F2E8';
    ctx2d.beginPath();
    ctx2d.arc(cx - 24, cy - 22, 16, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#14171D';
    ctx2d.beginPath();
    ctx2d.arc(cx + 24, cy + 22, 16, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 3;
    ctx2d.stroke();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.20 });

  mountSurfaceDecal('goke_front_crest_decal', frontMed, matCrestDecal, [L.rMedallion * 1.65, L.rMedallion * 1.65], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  // 3. Sculpted biconvex Go stone geometry & interior stone bed
  const stoneGeo = makeLatheProfile([
    [0, -L.hStone],
    [L.rStone * 0.56, -L.hStone * 0.84],
    [L.rStone * 0.94, -L.hStone * 0.34],
    [L.rStone, 0],
    [L.rStone * 0.94, L.hStone * 0.34],
    [L.rStone * 0.56, L.hStone * 0.84],
    [0, L.hStone]
  ], 12);

  const bedR = 0.080 * S;
  const bedGeo = makeLatheProfile([
    [0, 0.048 * S],
    [bedR, 0.048 * S],
    [bedR, L.stoneLevelY - L.bowlBaseY - 0.005 * S],
    [bedR * 0.55, L.stoneLevelY - L.bowlBaseY + 0.004 * S],
    [0, L.stoneLevelY - L.bowlBaseY + 0.008 * S]
  ], 18);
  const bedMesh = markNamedPart(makeMesh('goke_stone_bed', bedGeo, primaryStoneMat));
  bedMesh.position.set(L.bowlX, L.bowlBaseY, L.bowlZ);
  animGroup.add(bedMesh);
  bedGeo.dispose();

  // Outer ring of 7 stones + inner ring of 4 stones + 1 crown stone inside the bowl
  const outerStoneCount = 7;
  for (let i = 0; i < outerStoneCount; i++) {
    const a = (i / outerStoneCount) * Math.PI * 2 + 0.18;
    const rad = 0.052 * S;
    const st = makeMesh(`goke_bowl_stone_o${i + 1}`, stoneGeo, primaryStoneMat);
    st.position.set(
      L.bowlX + Math.cos(a) * rad,
      L.stoneLevelY + (rand() - 0.5) * 0.003 * S,
      L.bowlZ + Math.sin(a) * rad
    );
    st.rotation.set((rand() - 0.5) * 0.24, rand() * Math.PI, (rand() - 0.5) * 0.24);
    animGroup.add(st);
  }

  for (let i = 0; i < 4; i++) {
    const a = (i * 0.5 + 0.25) * Math.PI;
    const rad = 0.025 * S;
    const st = makeMesh(`goke_bowl_stone_i${i + 1}`, stoneGeo, primaryStoneMat);
    st.position.set(
      L.bowlX + Math.cos(a) * rad,
      L.stoneLevelY + 0.009 * S + (rand() - 0.5) * 0.002 * S,
      L.bowlZ + Math.sin(a) * rad
    );
    st.rotation.set((rand() - 0.5) * 0.28, rand() * Math.PI, (rand() - 0.5) * 0.28);
    animGroup.add(st);
  }

  const crownStone = markNamedPart(makeMesh('goke_bowl_stone_crown', stoneGeo, primaryStoneMat));
  crownStone.position.set(L.bowlX + 0.003 * S, L.stoneLevelY + 0.017 * S, L.bowlZ - 0.002 * S);
  crownStone.rotation.set(0.12, 0.6, -0.09);
  animGroup.add(crownStone);

  // 4. Lid configuration: upturned capture dish beside bowl OR fitted domed lid on top
  if (L.hasUpturnedLidAndTray) {
    const upturnedLidGeo = makeLatheProfile([
      [0, 0],
      [L.rLid * 0.62, 0],
      [L.rLid * 0.90, 0.014 * S],
      [L.rLid, 0.032 * S],
      [L.rLid * 0.96, L.lidH],
      [L.rLid * 0.84, L.lidH],
      [L.rLid * 0.82, 0.022 * S],
      [L.rLid * 0.52, 0.012 * S],
      [0, 0.010 * S]
    ], 22);
    const upturnedLid = markNamedPart(makeMesh('goke_lid_upturned', upturnedLidGeo, matWood));
    upturnedLid.position.set(L.lidX, L.matH, L.lidZ);
    animGroup.add(upturnedLid);
    upturnedLidGeo.dispose();

    const lidRimBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rLid * 0.95, 0.028 * S],
      [L.rLid * 1.03, 0.030 * S],
      [L.rLid * 1.01, 0.040 * S],
      [L.rLid * 0.94, 0.040 * S],
      [L.rLid * 0.95, 0.028 * S]
    ], 22));
    const lidRimBand = makeMesh('goke_lid_rim_band', lidRimBandGeo, matBrass);
    lidRimBand.position.set(L.lidX, L.matH, L.lidZ);
    animGroup.add(lidRimBand);
    lidRimBandGeo.dispose();

    const capMat = stoneColor === 'mixed_match' ? matStoneWhite : capturedStoneMat;
    const capOffsets = [
      [-0.030, 0.020, -0.014],
      [0.028, 0.020, -0.016],
      [-0.010, 0.020, 0.030],
      [0.018, 0.027, 0.014]
    ];
    for (let i = 0; i < capOffsets.length; i++) {
      const [ox, oy, oz] = capOffsets[i];
      const capStone = makeMesh(`goke_captured_stone_${i + 1}`, stoneGeo, capMat);
      capStone.position.set(L.lidX + ox * S, L.matH + oy * S, L.lidZ + oz * S);
      capStone.rotation.set((rand() - 0.5) * 0.22, rand() * Math.PI, (rand() - 0.5) * 0.22);
      animGroup.add(capStone);
    }

    const looseStone = markNamedPart(makeMesh('goke_loose_stone', stoneGeo, primaryStoneMat));
    looseStone.position.set(L.bowlX - 0.155 * S, L.matH + L.hStone * 0.92, 0.118 * S);
    looseStone.rotation.set(0.02, 0.45, -0.03);
    animGroup.add(looseStone);
  } else {
    const seatedLidGeo = makeLatheProfile([
      [0, -0.008 * S],
      [L.rInnerRim * 0.95, -0.008 * S],
      [L.rInnerRim * 0.95, 0.004 * S],
      [L.rRim * 1.03, 0.004 * S],
      [L.rRim * 1.05, 0.018 * S],
      [L.rRim * 0.78, 0.034 * S],
      [L.rRim * 0.36, 0.042 * S],
      [0, 0.044 * S]
    ], 22);
    const seatedLid = markNamedPart(makeMesh('goke_lid_seated', seatedLidGeo, matWood));
    seatedLid.position.set(L.bowlX, L.bowlBaseY + L.bowlH - 0.004 * S, L.bowlZ);
    animGroup.add(seatedLid);
    seatedLidGeo.dispose();

    const lidTrimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rRim * 0.98, 0.006 * S],
      [L.rRim * 1.07, 0.008 * S],
      [L.rRim * 1.06, 0.018 * S],
      [L.rRim * 0.98, 0.018 * S],
      [L.rRim * 0.98, 0.006 * S]
    ], 22));
    const lidTrim = makeMesh('goke_lid_trim_ring', lidTrimGeo, matBrass);
    lidTrim.position.set(L.bowlX, L.bowlBaseY + L.bowlH - 0.004 * S, L.bowlZ);
    animGroup.add(lidTrim);
    lidTrimGeo.dispose();

    const finialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [0.026 * S, 0],
      [0.028 * S, 0.008 * S],
      [0.022 * S, 0.014 * S],
      [0, 0.015 * S]
    ], 16));
    const lidFinial = markNamedPart(makeMesh('goke_lid_finial', finialGeo, matBrass));
    lidFinial.position.set(L.bowlX, L.bowlBaseY + L.bowlH + 0.036 * S, L.bowlZ);
    animGroup.add(lidFinial);
    finialGeo.dispose();

    mountSurfaceDecal('goke_lid_top_decal', lidFinial, matCrestDecal, [0.036 * S, 0.036 * S], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.003 * S,
      parent: animGroup
    });
  }

  stoneGeo.dispose();

  addSocket('pickup_center', animGroup, [L.bowlX, L.bowlBaseY + L.bowlH * 0.5, L.bowlZ], [0, 0, 0], {
    provides: 'pickup'
  });
  addAutoCollider(animGroup, {
    name: 'col_go_bowl_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'pickup'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}