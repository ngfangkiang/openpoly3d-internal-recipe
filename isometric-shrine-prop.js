// Asset: isometric_shrine_prop | Pack: feudal_japan | OpenPoly3D V1.0 Recipe
// Vinyl-chibi isometric roadside Hokora shrine diorama with flared roof, stone lantern, bonsai, and optional Torii gate.
export const meta = {
  id: 'isometric_shrine_prop',
  name: 'Isometric Roadside Shrine Prop',
  pack: 'feudal_japan',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'night_lantern_glow', 'equippable_sockets', 'customizable_colorway'],
  sceneTags: ['shrine', 'hokora', 'isometric', 'torii', 'lantern', 'feudal_japan', 'diorama', 'vinyl_chibi'],
  region: ['east_asia'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front stone step approach for placing offerings or small visitor props',
    roof_mount: 'Center of shrine ridge beam for spirit orbs, birds, or status VFX',
    slot_1: 'Top of the wooden saisen offering box for coins, charms, or talismans'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'vermilion_cedar',
      options: ['vermilion_cedar', 'moss_granite', 'golden_autumn']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    shrineWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.35,
      min: 1.10,
      max: 1.65,
      step: 0.05
    },
    hasToriiGate: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasLanternAndTree: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Vermilion Roadside Shrine',
      values: { colorway: 'vermilion_cedar', accentColor: '', shrineWidth: 1.35, hasToriiGate: true, hasLanternAndTree: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Minimal Stone Hokora',
      values: { colorway: 'moss_granite', accentColor: '', shrineWidth: 1.10, hasToriiGate: false, hasLanternAndTree: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Autumn Sanctuary',
      values: { colorway: 'golden_autumn', accentColor: '', shrineWidth: 1.65, hasToriiGate: true, hasLanternAndTree: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Lantern-Lit Spirit Shrine',
      values: { colorway: 'vermilion_cedar', accentColor: '#FF9E2C', shrineWidth: 1.40, hasToriiGate: true, hasLanternAndTree: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Mossy Forest Grove Shrine',
      values: { colorway: 'moss_granite', accentColor: '#00E5FF', shrineWidth: 1.50, hasToriiGate: false, hasLanternAndTree: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'feudal_stone_lantern',
    'wooden_ema_prayer_board',
    'vermilion_torii_arch',
    'stone_kitsune_statue'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeFlaredRoof, evalFlaredRoofY, makeTaperedTube,
    makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, addCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['vermilion_cedar', 'moss_granite', 'golden_autumn'], 'vermilion_cedar');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shrineWidth = clamp(options.shrineWidth, 1.10, 1.65, 1.35);
  const hasToriiGate = options.hasToriiGate !== undefined ? Boolean(options.hasToriiGate) : true;
  const hasLanternAndTree = options.hasLanternAndTree !== undefined ? Boolean(options.hasLanternAndTree) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, shrineWidth, hasToriiGate, hasLanternAndTree, nightMode, scale: scaleVal
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    vermilion_cedar: {
      stone: '#7E8690', deckStone: '#959DA6', plaster: '#F3EBDC', timber: '#8A5B36',
      vermilion: '#C83E3B', roof: '#34404E', brass: '#D9A648', foliage: '#E88DA8',
      moss: '#569A4B', rope: '#D8BE86', paper: '#FAF5EA', glow: '#FF9E2C'
    },
    moss_granite: {
      stone: '#6F7A74', deckStone: '#869188', plaster: '#EAE5D6', timber: '#6D4E34',
      vermilion: '#9E4B3E', roof: '#3B4D46', brass: '#C99B49', foliage: '#448A52',
      moss: '#4D8C46', rope: '#CBB585', paper: '#F6F2E8', glow: '#7FE6FF'
    },
    golden_autumn: {
      stone: '#837E78', deckStone: '#9A938A', plaster: '#F6ECE0', timber: '#7A4728',
      vermilion: '#B93A32', roof: '#46383E', brass: '#E6B64E', foliage: '#DF6E38',
      moss: '#6B8F3E', rope: '#DFC384', paper: '#FFF7EA', glow: '#FFB03A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.vermilion_cedar;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const plinthW = (shrineWidth + 1.15) * S;
  const plinthH = 0.22 * S;
  const plinthD = 2.35 * S;
  const subDeckH = 0.06 * S;
  const deckY = plinthH + subDeckH;
  const shrineZ = -0.22 * S;
  const chamberW = shrineWidth * 0.68 * S;
  const chamberH = 0.96 * S;
  const chamberD = 0.86 * S;
  const verandaW = chamberW + 0.44 * S;
  const verandaH = 0.12 * S;
  const verandaD = chamberD + 0.50 * S;
  const verandaZ = shrineZ + 0.14 * S;
  const verandaTopY = deckY + 0.16 * S + verandaH;
  const roofW = chamberW + 0.72 * S;
  const roofD = verandaD + 0.46 * S;
  const pitchH = 0.68 * S;
  const roofThick = 0.095 * S;
  const roofSag = Math.max(0.11, roleProfile.roofSag || 0.14) * S;
  const roofBaseY = verandaTopY + chamberH - 0.04 * S;

  const L = strictLayout({
    S, plinthW, plinthH, plinthD, subDeckH, deckY,
    shrineZ, chamberW, chamberH, chamberD,
    verandaW, verandaH, verandaD, verandaZ, verandaTopY,
    roofW, roofD, pitchH, roofThick, roofSag, roofBaseY,
    hasToriiGate, hasLanternAndTree
  });

  const matStone = makeMat('mat_shrine_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matDeckStone = makeMat('mat_shrine_deck_stone', 'stone_mineral', {
    color: pal.deckStone, roughness: 0.84, metalness: 0.02
  });
  const matPlaster = makeMat('mat_shrine_plaster', 'primary_surface', {
    color: pal.plaster, roughness: 0.82, metalness: 0.02
  });
  const matTimber = makeMat('mat_shrine_timber', 'wood_natural', {
    color: pal.timber, roughness: 0.72, metalness: 0.03
  });
  const matVermilion = makeMat('mat_shrine_vermilion', 'primary_surface', {
    color: pal.vermilion, roughness: 0.46, metalness: 0.05
  });
  const matRoof = makeMat('mat_shrine_roof', 'secondary_trim', {
    color: pal.roof, roughness: 0.60, metalness: 0.08, microKind: 'roof_tiles'
  });
  const matBrass = makeMat('mat_shrine_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRope = makeMat('mat_shrine_rope', 'cloth_accent', {
    color: pal.rope, roughness: 0.84, metalness: 0.0, microKind: 'woven_basket'
  });
  const matPaper = makeMat('mat_shrine_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.78, metalness: 0.0
  });
  const matFoliage = makeMat('mat_shrine_foliage', 'primary_surface', {
    color: pal.foliage, roughness: 0.74, metalness: 0.02
  });
  const matMoss = makeMat('mat_shrine_moss', 'primary_surface', {
    color: pal.moss, roughness: 0.86, metalness: 0.01
  });
  const matGlow = makeMat('mat_shrine_lantern_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.vermilion_cedar;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_shrine_stone) matByName.mat_shrine_stone.color.set(p.stone);
    if (matByName.mat_shrine_deck_stone) matByName.mat_shrine_deck_stone.color.set(p.deckStone);
    if (matByName.mat_shrine_plaster) matByName.mat_shrine_plaster.color.set(p.plaster);
    if (matByName.mat_shrine_timber) matByName.mat_shrine_timber.color.set(p.timber);
    if (matByName.mat_shrine_vermilion) matByName.mat_shrine_vermilion.color.set(p.vermilion);
    if (matByName.mat_shrine_roof) matByName.mat_shrine_roof.color.set(p.roof);
    if (matByName.mat_shrine_brass) matByName.mat_shrine_brass.color.set(p.brass);
    if (matByName.mat_shrine_foliage) matByName.mat_shrine_foliage.color.set(p.foliage);
    if (matByName.mat_shrine_moss) matByName.mat_shrine_moss.color.set(p.moss);
    if (matByName.mat_shrine_lantern_glow) {
      matByName.mat_shrine_lantern_glow.color.set(gHex);
      setDayEmissive(matByName.mat_shrine_lantern_glow, gHex, 0.24);
      setNightEmissive(matByName.mat_shrine_lantern_glow, gHex, 1.45);
    }
  });

  // 1. Stepped Miniature Diorama Plinth & Stone Path
  const plinth = markNamedPart(makeMesh(
    'shrine_plinth_base',
    makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.06 * S, 2, 2.45, 0.96),
    matStone
  ));
  plinth.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinth);

  const plinthDeck = makeMesh(
    'shrine_plinth_deck',
    makeRoundedBox(L.plinthW - 0.14 * S, L.subDeckH, L.plinthD - 0.14 * S, 0.025 * S, 2, 2.4),
    matDeckStone
  );
  plinthDeck.position.set(0, L.plinthH + L.subDeckH * 0.5 - 0.006 * S, 0);
  animGroup.add(plinthDeck);

  const stoneSlabGeo = makeRoundedBox(0.38 * S, 0.036 * S, 0.22 * S, 0.012 * S, 1, 2.4);
  for (const [si, sx, sz, ry] of [
    [1, 0.0, L.verandaZ + L.verandaD * 0.5 + 0.34 * S, 0.03],
    [2, -0.04 * S, L.verandaZ + L.verandaD * 0.5 + 0.62 * S, -0.05]
  ]) {
    const slab = makeMesh(`shrine_step_stone_${si}`, stoneSlabGeo, matStone);
    slab.position.set(sx, L.deckY + 0.010 * S, sz);
    slab.rotation.y = ry;
    animGroup.add(slab);
  }
  stoneSlabGeo.dispose();

  // 2. Raised Veranda (Engawa), Corner Piers, Steps & Balustrade
  const pierGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.20 * S, 0.14 * S, 0.02 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pier = makeMesh(`shrine_pier_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, pierGeo, matStone);
      pier.position.set(sx * (L.verandaW * 0.43), L.deckY + 0.08 * S, L.verandaZ + sz * (L.verandaD * 0.42));
      animGroup.add(pier);
    }
  }
  pierGeo.dispose();

  const verandaDeck = markNamedPart(makeMesh(
    'shrine_veranda_deck',
    makeRoundedBox(L.verandaW, L.verandaH, L.verandaD, 0.024 * S, 2, 2.5),
    matTimber
  ));
  verandaDeck.position.set(0, L.verandaTopY - L.verandaH * 0.5, L.verandaZ);
  animGroup.add(verandaDeck);

  const frontVerandaZ = L.verandaZ + L.verandaD * 0.5;
  const stepW = Math.min(0.64 * S, L.chamberW * 0.72);
  const step1 = makeMesh('shrine_front_step_low', makeRoundedBox(stepW, 0.11 * S, 0.22 * S, 0.018 * S, 1, 2.5), matTimber);
  step1.position.set(0, L.deckY + 0.055 * S, frontVerandaZ + 0.14 * S);
  const step2 = makeMesh('shrine_front_step_mid', makeRoundedBox(stepW - 0.04 * S, 0.11 * S, 0.18 * S, 0.018 * S, 1, 2.5), matTimber);
  step2.position.set(0, L.deckY + 0.16 * S, frontVerandaZ + 0.04 * S);
  animGroup.add(step1, step2);

  // Veranda Balustrade (left, right, and rear sides with vertical posts + brass giboshi finials)
  const railH = 0.24 * S;
  const railPostGeo = makeRoundedBox(0.055 * S, railH, 0.055 * S, 0.012 * S, 1, 2.5);
  const giboshiGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.032 * S, 0.022 * S], [0.024 * S, 0.048 * S],
    [0.030 * S, 0.068 * S], [0.016 * S, 0.095 * S], [0, 0.11 * S]
  ], 10);
  const sideRailLen = L.verandaD - 0.10 * S;
  const sideRailGeo = makeRoundedBox(0.048 * S, 0.044 * S, sideRailLen, 0.012 * S, 1, 2.5);
  for (const sgn of [-1, 1]) {
    const rx = sgn * (L.verandaW * 0.5 - 0.045 * S);
    const topRail = makeMesh(`balustrade_rail_${sgn > 0 ? 'l' : 'r'}`, sideRailGeo, matVermilion);
    topRail.position.set(rx, L.verandaTopY + railH - 0.02 * S, L.verandaZ);
    animGroup.add(topRail);

    for (const [pi, pz] of [[1, L.verandaZ + L.verandaD * 0.44], [2, L.verandaZ], [3, L.verandaZ - L.verandaD * 0.44]]) {
      const post = makeMesh(`balustrade_post_${sgn > 0 ? 'l' : 'r'}_${pi}`, railPostGeo, matVermilion);
      post.position.set(rx, L.verandaTopY + railH * 0.5 - 0.01 * S, pz);
      animGroup.add(post);
      if (pi !== 2) {
        const cap = makeMesh(`balustrade_cap_${sgn > 0 ? 'l' : 'r'}_${pi}`, giboshiGeo, matBrass);
        cap.position.set(rx, L.verandaTopY + railH - 0.008 * S, pz);
        animGroup.add(cap);
      }
    }
  }
  const rearRail = makeMesh(
    'balustrade_rail_rear',
    makeRoundedBox(L.verandaW - 0.12 * S, 0.044 * S, 0.048 * S, 0.012 * S, 1, 2.5),
    matVermilion
  );
  rearRail.position.set(0, L.verandaTopY + railH - 0.02 * S, L.verandaZ - L.verandaD * 0.44);
  const rearMidPost = makeMesh('balustrade_post_rear_mid', railPostGeo, matVermilion);
  rearMidPost.position.set(0, L.verandaTopY + railH * 0.5 - 0.01 * S, L.verandaZ - L.verandaD * 0.44);
  animGroup.add(rearRail, rearMidPost);
  railPostGeo.dispose(); giboshiGeo.dispose(); sideRailGeo.dispose();

  // 3. Main Sanctuary Chamber, Vermilion Columns, Shoji Doors & Rear Details
  const chamberMesh = markNamedPart(makeMesh(
    'shrine_sanctuary_body',
    makeRoundedBox(L.chamberW, L.chamberH, L.chamberD, 0.036 * S, 2, 2.45, 0.93),
    matPlaster
  ));
  chamberMesh.position.set(0, L.verandaTopY + L.chamberH * 0.5 - 0.015 * S, L.shrineZ);
  animGroup.add(chamberMesh);

  const dadoBand = makeMesh(
    'shrine_timber_dado',
    makeRoundedBox(L.chamberW + 0.04 * S, 0.24 * S, L.chamberD + 0.04 * S, 0.02 * S, 2, 2.5),
    matTimber
  );
  dadoBand.position.set(0, L.verandaTopY + 0.11 * S, L.shrineZ);
  animGroup.add(dadoBand);

  const rCol = 0.048 * S;
  const colGeo = makeLatheProfile([
    [0, 0], [rCol * 1.18, 0], [rCol * 1.12, 0.08 * S], [rCol, 0.14 * S],
    [rCol * 0.94, L.chamberH + 0.04 * S], [0, L.chamberH + 0.04 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const col = makeMesh(`shrine_col_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, colGeo, matVermilion);
      col.position.set(sx * (L.chamberW * 0.47), L.verandaTopY - 0.015 * S, L.shrineZ + sz * (L.chamberD * 0.47));
      animGroup.add(col);
    }
  }
  colGeo.dispose();

  // Front Recessed Shoji Doors with Glowing Paper Core
  const doorW = L.chamberW * 0.58;
  const doorH = L.chamberH * 0.70;
  const doorFrame = markNamedPart(makeMesh(
    'shrine_shoji_frame',
    makeRecessedPanel(doorW, doorH, 0.12 * S, 0.052 * S, 0.075 * S, 0.012 * S),
    matTimber
  ));
  doorFrame.position.set(0, L.verandaTopY + doorH * 0.5 + 0.04 * S, L.shrineZ + L.chamberD * 0.5 + 0.015 * S);
  animGroup.add(doorFrame);

  const shojiGlow = makeMesh(
    'shrine_shoji_glow',
    makeRoundedBox(doorW - 0.12 * S, doorH - 0.12 * S, 0.028 * S, 0.008 * S, 1, 2.5),
    matGlow,
    false
  );
  shojiGlow.position.set(0, L.verandaTopY + doorH * 0.5 + 0.04 * S, L.shrineZ + L.chamberD * 0.5 + 0.020 * S);
  animGroup.add(shojiGlow);

  const doorMullionV = makeMesh('shrine_door_mullion_v', makeRoundedBox(0.028 * S, doorH - 0.08 * S, 0.032 * S, 0.006 * S, 1, 2.5), matTimber);
  doorMullionV.position.set(0, L.verandaTopY + doorH * 0.5 + 0.04 * S, L.shrineZ + L.chamberD * 0.5 + 0.046 * S);
  const doorMullionH = makeMesh('shrine_door_mullion_h', makeRoundedBox(doorW - 0.08 * S, 0.026 * S, 0.030 * S, 0.006 * S, 1, 2.5), matTimber);
  doorMullionH.position.set(0, L.verandaTopY + doorH * 0.54 + 0.04 * S, L.shrineZ + L.chamberD * 0.5 + 0.042 * S);
  animGroup.add(doorMullionV, doorMullionH);

  // Rear & Side Lattice Windows for 4-view (back_34) polish
  const sideWinGeo = makeRecessedPanel(0.32 * S, 0.30 * S, 0.09 * S, 0.038 * S, 0.052 * S, 0.010 * S);
  const sideGlowGeo = makeRoundedBox(0.22 * S, 0.20 * S, 0.024 * S, 0.006 * S, 1, 2.5);
  const sideWinY = L.verandaTopY + L.chamberH * 0.58;
  for (const [wi, wx, wz, ry] of [
    ['l', L.chamberW * 0.48 + 0.012 * S, L.shrineZ, Math.PI * 0.5],
    ['r', -(L.chamberW * 0.48 + 0.012 * S), L.shrineZ, -Math.PI * 0.5],
    ['back', 0, L.shrineZ - L.chamberD * 0.48 - 0.012 * S, Math.PI]
  ]) {
    const sw = makeMesh(`shrine_win_${wi}`, sideWinGeo, matTimber);
    sw.position.set(wx, sideWinY, wz);
    sw.rotation.y = ry;
    const sg = makeMesh(`shrine_win_glow_${wi}`, sideGlowGeo, matGlow, false);
    sg.position.set(wx + Math.sin(ry) * 0.008 * S, sideWinY, wz + Math.cos(ry) * 0.008 * S);
    sg.rotation.y = ry;
    animGroup.add(sw, sg);
  }
  sideWinGeo.dispose(); sideGlowGeo.dispose();

  // Rear Sacred Wooden Plaque (Ofuda Shrine Board on Back Wall)
  const rearPlaque = makeMesh('shrine_rear_plaque', makeRoundedBox(0.34 * S, 0.16 * S, 0.036 * S, 0.008 * S, 1, 2.5), matVermilion);
  rearPlaque.position.set(0, L.verandaTopY + 0.28 * S, L.shrineZ - L.chamberD * 0.5 - 0.012 * S);
  animGroup.add(rearPlaque);

  // 4. Sweeping Flared Roof (ridgeAxis: 'x'), Gables, Ridge Beam, Finials & Eave Brackets
  const roofMesh = markNamedPart(makeMesh(
    'shrine_flared_roof',
    makeFlaredRoof(L.roofW, L.pitchH, L.roofD, L.roofThick, L.roofSag, { ridgeAxis: 'x' }),
    matRoof
  ));
  roofMesh.position.set(0, L.roofBaseY, L.verandaZ - 0.04 * S);
  animGroup.add(roofMesh);

  const gHalfD = L.chamberD * 0.46;
  const gablePts = [[-gHalfD, -0.02 * S]];
  for (let k = 0; k <= 8; k++) {
    const gz = -gHalfD + (k / 8) * gHalfD * 2;
    const gy = evalFlaredRoofY(L.chamberW * 0.44, gz - (L.verandaZ - 0.04 * S - L.shrineZ), L.roofW, L.pitchH, L.roofD, L.roofSag, 'x') + 0.03 * S;
    gablePts.push([gz, gy]);
  }
  gablePts.push([gHalfD, -0.02 * S]);
  const gableGeo = makeBeveledExtrude(gablePts, 0.10 * S, 0.014 * S, { axis: 'x', cornerRadius: 0.014 * S });
  for (const sgn of [-1, 1]) {
    const gable = makeMesh(`shrine_gable_${sgn > 0 ? 'l' : 'r'}`, gableGeo, matPlaster);
    gable.position.set(sgn * (L.chamberW * 0.44), L.roofBaseY, L.shrineZ);
    animGroup.add(gable);
  }
  gableGeo.dispose();

  const ridgeBeam = markNamedPart(makeMesh(
    'shrine_ridge_beam',
    bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.14 * S, 0.14 * S, 0.16 * S, 0.03 * S, 2, 2.5)),
    matRoof
  ));
  ridgeBeam.position.set(0, L.roofBaseY + L.pitchH + 0.045 * S, L.verandaZ - 0.04 * S);
  animGroup.add(ridgeBeam);

  const finialGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.06 * S, -0.06 * S], [0.07 * S, -0.06 * S], [0.09 * S, 0.08 * S], [0.02 * S, 0.15 * S], [-0.06 * S, 0.09 * S]],
    0.09 * S, 0.012 * S, { axis: 'z', cornerRadius: 0.012 * S }
  ));
  for (const sgn of [-1, 1]) {
    const finial = makeMesh(`shrine_ridge_finial_${sgn > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
    finial.position.set(sgn * (L.roofW * 0.5 + 0.05 * S), L.roofBaseY + L.pitchH + 0.09 * S, L.verandaZ - 0.04 * S);
    if (sgn < 0) finial.rotation.y = Math.PI;
    animGroup.add(finial);
  }
  finialGeo.dispose();

  // Front Eave Support Brackets
  for (const sgn of [-1, 1]) {
    const bx = sgn * (L.chamberW * 0.46);
    makeStrutBetween(
      `eave_bracket_${sgn > 0 ? 'l' : 'r'}`,
      [bx, L.verandaTopY + L.chamberH - 0.18 * S, L.shrineZ + L.chamberD * 0.47],
      [bx, L.roofBaseY + 0.02 * S, L.verandaZ + L.verandaD * 0.5 + 0.08 * S],
      0.032 * S, matVermilion, { parent: animGroup, embed: 0.02 * S }
    );
  }

  // Front Eave Plaque + 512px East Asian Wadang Medallion Decal
  const lintelPlaque = makeMesh(
    'shrine_lintel_plaque',
    bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.24 * S, 0.05 * S, 0.012 * S, 1, 2.5)),
    matTimber
  );
  lintelPlaque.position.set(0, L.roofBaseY + 0.06 * S, L.verandaZ + L.verandaD * 0.5 + 0.12 * S);
  animGroup.add(lintelPlaque);

  const wadangMat = makeCanvasDecal('mat_shrine_wadang', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
      bgColor: pal.vermilion, primaryColor: '#F3D27A', accentColor: '#FFF6E5'
    });
  }, { width: 512, height: 512, clipCircle: true, roughness: 0.34, metalness: 0.22 });
  mountSurfaceDecal('shrine_wadang_medallion', lintelPlaque, wadangMat, [0.18 * S, 0.18 * S], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 5. Shimenawa Rope, Zigzag Shide Paper Streamers, Brass Suzu Bell & Offering Box
  const ropeZ = L.shrineZ + L.chamberD * 0.5 + 0.24 * S;
  const ropeY = L.roofBaseY - 0.07 * S;
  const ropeSpan = L.chamberW * 0.44;
  const ropePts = [
    [-ropeSpan, ropeY + 0.04 * S, ropeZ],
    [-ropeSpan * 0.45, ropeY - 0.025 * S, ropeZ + 0.015 * S],
    [0, ropeY - 0.045 * S, ropeZ + 0.022 * S],
    [ropeSpan * 0.45, ropeY - 0.025 * S, ropeZ + 0.015 * S],
    [ropeSpan, ropeY + 0.04 * S, ropeZ]
  ];
  const shimenawa = markNamedPart(makeMesh(
    'shrine_shimenawa_rope',
    makeTaperedTube(ropePts, [0.024 * S, 0.042 * S, 0.052 * S, 0.042 * S, 0.024 * S], 18, 8),
    matRope
  ));
  animGroup.add(shimenawa);

  const shideGeo = makeBeveledExtrude(
    [[-0.022 * S, 0], [0.022 * S, 0], [0.032 * S, -0.055 * S], [0.004 * S, -0.068 * S], [0.026 * S, -0.125 * S], [-0.016 * S, -0.135 * S], [-0.028 * S, -0.078 * S], [-0.002 * S, -0.064 * S]],
    0.008 * S, 0.002 * S, { axis: 'z' }
  );
  for (const [si, sx, sy] of [[1, -ropeSpan * 0.52, ropeY - 0.02 * S], [2, 0, ropeY - 0.05 * S], [3, ropeSpan * 0.52, ropeY - 0.02 * S]]) {
    const shide = makeMesh(`shrine_shide_${si}`, shideGeo, matPaper);
    shide.position.set(sx, sy, ropeZ + 0.035 * S);
    animGroup.add(shide);
  }
  shideGeo.dispose();

  // Brass Suzu Bell + Cord
  const rBell = 0.068 * S;
  const bellGeo = makeLatheProfile([
    [0, 0], [rBell * 0.55, 0.012 * S], [rBell, rBell * 0.85], [rBell * 0.96, rBell * 1.35],
    [rBell * 0.50, rBell * 1.85], [rBell * 0.24, rBell * 2.05], [0, rBell * 2.10]
  ], 14);
  const bellMesh = markNamedPart(makeMesh('shrine_suzu_bell', bellGeo, matBrass));
  bellMesh.position.set(0, ropeY - 0.18 * S, ropeZ - 0.04 * S);
  animGroup.add(bellMesh);
  bellGeo.dispose();
  makeStrutBetween('shrine_bell_hanger', [0, L.roofBaseY + 0.01 * S, ropeZ - 0.04 * S], [0, ropeY - 0.04 * S, ropeZ - 0.04 * S], 0.014 * S, matBrass, { parent: animGroup, embed: 0.015 * S });

  // Saisen Offering Box on Front Veranda
  const saisenW = Math.min(0.56 * S, L.chamberW * 0.58);
  const saisenH = 0.24 * S;
  const saisenD = 0.28 * S;
  const saisenZ = L.shrineZ + L.chamberD * 0.5 + 0.22 * S;
  const saisenBox = markNamedPart(makeMesh(
    'shrine_saisen_box',
    makeRoundedBox(saisenW, saisenH, saisenD, 0.018 * S, 2, 2.5, 1.06),
    matTimber
  ));
  saisenBox.position.set(0, L.verandaTopY + saisenH * 0.5 - 0.008 * S, saisenZ);
  animGroup.add(saisenBox);

  const slatGeo = makeRoundedBox(saisenW - 0.08 * S, 0.022 * S, 0.032 * S, 0.005 * S, 1, 2.5);
  for (const [k, dz] of [[1, -0.065 * S], [2, 0], [3, 0.065 * S]]) {
    const slat = makeMesh(`saisen_slat_${k}`, slatGeo, matBrass);
    slat.position.set(0, L.verandaTopY + saisenH + 0.002 * S, saisenZ + dz);
    animGroup.add(slat);
  }
  slatGeo.dispose();

  // 6. Optional Asymmetric Stone Lantern (Ishidoro) & Sculpted Bonsai Tree (Clamped Inside Plinth)
  if (L.hasLanternAndTree) {
    // Left-front Stone Lantern (+X)
    const lx = L.plinthW * 0.5 - 0.34 * S;
    const lz = 0.62 * S;
    const lanternBase = markNamedPart(makeMesh(
      'shrine_lantern_base',
      makeRoundedBox(0.30 * S, 0.10 * S, 0.30 * S, 0.024 * S, 2, 2.5, 0.88),
      matStone
    ));
    lanternBase.position.set(lx, L.deckY + 0.045 * S, lz);

    const lanternShaft = makeMesh(
      'shrine_lantern_shaft',
      makeLatheProfile([
        [0, 0], [0.095 * S, 0], [0.072 * S, 0.14 * S], [0.068 * S, 0.36 * S],
        [0.105 * S, 0.44 * S], [0, 0.44 * S]
      ], 10),
      matStone
    );
    lanternShaft.position.set(lx, L.deckY + 0.085 * S, lz);

    const fireboxY = L.deckY + 0.52 * S;
    const lanternPlatform = makeMesh('shrine_lantern_tray', makeRoundedBox(0.28 * S, 0.06 * S, 0.28 * S, 0.016 * S, 1, 2.5), matStone);
    lanternPlatform.position.set(lx, fireboxY, lz);

    const lanternCore = makeMesh('shrine_lantern_glow_core', makeRoundedBox(0.14 * S, 0.18 * S, 0.14 * S, 0.018 * S, 1, 2.4), matGlow, false);
    lanternCore.position.set(lx, fireboxY + 0.11 * S, lz);

    const lPostGeo = makeRoundedBox(0.032 * S, 0.20 * S, 0.032 * S, 0.008 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const lp = makeMesh(`lantern_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lPostGeo, matStone);
        lp.position.set(lx + sx * 0.088 * S, fireboxY + 0.11 * S, lz + sz * 0.088 * S);
        animGroup.add(lp);
      }
    }
    lPostGeo.dispose();

    const lanternRoof = makeMesh(
      'shrine_lantern_cap',
      makeFlaredRoof(0.40 * S, 0.18 * S, 0.40 * S, 0.045 * S, 0.04 * S, { ridgeAxis: 'x' }),
      matStone
    );
    lanternRoof.position.set(lx, fireboxY + 0.20 * S, lz);

    const hojuGeo = makeLatheProfile([
      [0, 0], [0.042 * S, 0], [0.052 * S, 0.035 * S], [0.038 * S, 0.075 * S], [0.016 * S, 0.11 * S], [0, 0.135 * S]
    ], 10);
    const lanternFinial = makeMesh('shrine_lantern_finial', hojuGeo, matStone);
    lanternFinial.position.set(lx, fireboxY + 0.37 * S, lz);
    hojuGeo.dispose();

    animGroup.add(lanternBase, lanternShaft, lanternPlatform, lanternCore, lanternRoof, lanternFinial);

    // Right-rear Miniature Sakura/Pine Bonsai & Mossy Boulder (-X)
    const tx = -(L.plinthW * 0.5 - 0.36 * S);
    const tz = -0.58 * S;
    const trunkPts = [
      [tx, L.deckY - 0.01 * S, tz],
      [tx - 0.04 * S, L.deckY + 0.32 * S, tz + 0.03 * S],
      [tx + 0.05 * S, L.deckY + 0.72 * S, tz - 0.02 * S],
      [tx + 0.10 * S, L.deckY + 1.06 * S, tz + 0.04 * S]
    ];
    const bonsaiTrunk = markNamedPart(makeMesh(
      'shrine_bonsai_trunk',
      makeTaperedTube(trunkPts, [0.105 * S, 0.076 * S, 0.058 * S, 0.036 * S], 14, 10),
      matTimber
    ));
    animGroup.add(bonsaiTrunk);

    const puffSpecs = [
      [1, tx + 0.08 * S, L.deckY + 1.18 * S, tz + 0.04 * S, 0.34 * S, 1.25, 0.72, 1.15, 11],
      [2, tx - 0.14 * S, L.deckY + 0.98 * S, tz + 0.14 * S, 0.26 * S, 1.20, 0.75, 1.10, 23],
      [3, tx + 0.22 * S, L.deckY + 1.02 * S, tz - 0.12 * S, 0.24 * S, 1.18, 0.74, 1.12, 37]
    ];
    for (const [pi, px, py, pz, rPuff, sx, sy, sz, sd] of puffSpecs) {
      const puffGeo = makeSmoothBlob(rPuff, { wSeg: 10, hSeg: 8, amp: 0.10, freq: 2.6, scaleX: sx, scaleY: sy, scaleZ: sz, seed: sd });
      const puff = makeMesh(`shrine_bonsai_canopy_${pi}`, puffGeo, matFoliage);
      puff.position.set(px, py, pz);
      animGroup.add(puff);
      puffGeo.dispose();
    }

    const boulderGeo = makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.4, scaleX: 1.3, scaleY: 0.75, scaleZ: 1.1, seed: 5 });
    const boulder = makeMesh('shrine_moss_boulder', boulderGeo, matMoss);
    boulder.position.set(tx + 0.22 * S, L.deckY + 0.08 * S, tz + 0.28 * S);
    animGroup.add(boulder);
    boulderGeo.dispose();
  }

  // 7. Optional Front Miniature Torii Gate (Flanking Front Approach Steps)
  if (L.hasToriiGate) {
    const toriiZ = L.plinthD * 0.5 - 0.24 * S;
    const toriiSpan = Math.min(0.54 * S, L.plinthW * 0.30);
    const toriiH = 1.48 * S;
    const rToriiCol = 0.056 * S;

    const toriiFootGeo = makeRoundedBox(0.16 * S, 0.18 * S, 0.16 * S, 0.022 * S, 1, 2.5, 0.86);
    const toriiColGeo = makeLatheProfile([
      [0, 0], [rToriiCol * 1.12, 0], [rToriiCol, 0.20 * S], [rToriiCol * 0.90, toriiH], [0, toriiH]
    ], 12);

    for (const sgn of [-1, 1]) {
      const px = sgn * toriiSpan;
      const foot = makeMesh(`torii_foot_${sgn > 0 ? 'l' : 'r'}`, toriiFootGeo, matRoof);
      foot.position.set(px, L.deckY + 0.08 * S, toriiZ);
      const col = makeMesh(`torii_pillar_${sgn > 0 ? 'l' : 'r'}`, toriiColGeo, matVermilion);
      col.position.set(px, L.deckY + 0.06 * S, toriiZ);
      col.rotation.z = sgn * 0.035;
      animGroup.add(foot, col);
    }
    toriiFootGeo.dispose(); toriiColGeo.dispose();

    const nukiBeam = makeMesh(
      'torii_nuki_beam',
      bakeConvexEdgeHighlight(makeRoundedBox(toriiSpan * 2.55, 0.085 * S, 0.085 * S, 0.018 * S, 1, 2.5)),
      matVermilion
    );
    nukiBeam.position.set(0, L.deckY + toriiH - 0.22 * S, toriiZ);
    animGroup.add(nukiBeam);

    const kasagiW = toriiSpan * 2.85;
    const kasagiPts = [
      [-kasagiW * 0.52, 0.075 * S], [-kasagiW * 0.28, 0.015 * S], [0, 0.0],
      [kasagiW * 0.28, 0.015 * S], [kasagiW * 0.52, 0.075 * S],
      [kasagiW * 0.48, 0.165 * S], [kasagiW * 0.24, 0.115 * S], [0, 0.105 * S],
      [-kasagiW * 0.24, 0.115 * S], [-kasagiW * 0.48, 0.165 * S]
    ];
    const kasagiGeo = makeBeveledExtrude(kasagiPts, 0.13 * S, 0.016 * S, { axis: 'z', cornerRadius: 0.012 * S });
    const kasagiBeam = markNamedPart(makeMesh('torii_kasagi_lintel', kasagiGeo, matVermilion));
    kasagiBeam.position.set(0, L.deckY + toriiH - 0.02 * S, toriiZ);
    animGroup.add(kasagiBeam);
    kasagiGeo.dispose();

    const kasagiCap = makeMesh(
      'torii_kasagi_cap',
      makeRoundedBox(kasagiW * 0.96, 0.048 * S, 0.15 * S, 0.014 * S, 1, 2.5),
      matRoof
    );
    kasagiCap.position.set(0, L.deckY + toriiH + 0.10 * S, toriiZ);
    animGroup.add(kasagiCap);

    const toriiTablet = makeMesh(
      'torii_center_tablet',
      bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.24 * S, 0.056 * S, 0.012 * S, 1, 2.5)),
      matRoof
    );
    toriiTablet.position.set(0, L.deckY + toriiH - 0.10 * S, toriiZ);
    animGroup.add(toriiTablet);

    const tabletDecalMat = makeCanvasDecal('mat_torii_tablet_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#242A32';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E6B64E';
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(12, 12, w - 24, h - 24);
      ctx2d.fillStyle = '#F3D27A';
      ctx2d.font = 'bold 76px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('神社', w * 0.5, h * 0.52, w - 48);
    }, { width: 256, height: 256, roughness: 0.36, metalness: 0.24 });
    mountSurfaceDecal('torii_tablet_sign', toriiTablet, tabletDecalMat, [0.13 * S, 0.19 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('front_entry', animGroup, [0, L.deckY + 0.02 * S, L.plinthD * 0.5 - 0.12 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('roof_mount', animGroup, [0, L.roofBaseY + L.pitchH + 0.12 * S, L.verandaZ - 0.04 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.verandaTopY + saisenH + 0.015 * S, saisenZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(plinth, {
    name: 'col_shrine_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'terrain'
  });
  addCollider({
    name: 'col_shrine_sanctuary',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.verandaTopY + (L.chamberH + L.pitchH) * 0.45, L.verandaZ],
    halfExtents: [L.roofW * 0.46, (L.chamberH + L.pitchH) * 0.48, L.roofD * 0.46],
    layer: 'architecture'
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