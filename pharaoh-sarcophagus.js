// Asset: pharaoh_sarcophagus | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'pharaoh_sarcophagus',
  name: 'Pharaoh Sarcophagus',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.35,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'customizable_colorway'],
  sceneTags: ['dungeon', 'egypt', 'pharaoh', 'sarcophagus', 'tomb', 'treasure', 'crypt', 'relic'],
  region: ['ancient_egypt'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside stone sarcophagus cavity for royal relics, scrolls, or arcane VFX',
    top_stack: 'Atop the closed sarcophagus lid for offerings, candles, or small dungeon props',
    slot_1: 'Front-left plinth offering ledge for canopic jars or small pickups',
    slot_2: 'Front-right plinth offering ledge for canopic jars or small pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_gold_lapis',
      options: ['royal_gold_lapis', 'obsidian_anubis', 'limestone_temple']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    sarcophagusLength: {
      type: 'number',
      group: 'proportion',
      default: 1.90,
      min: 1.55,
      max: 2.25,
      step: 0.05
    },
    hasMummyAndRelics: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCornerBraziers: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Pharaoh Sarcophagus',
      values: {
        colorway: 'royal_gold_lapis',
        accentColor: '',
        sarcophagusLength: 1.90,
        hasMummyAndRelics: true,
        hasCornerBraziers: true,
        openAmount: 0.0,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Sealed Crypt Coffin',
      values: {
        colorway: 'limestone_temple',
        accentColor: '',
        sarcophagusLength: 1.55,
        hasMummyAndRelics: false,
        hasCornerBraziers: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Open Tomb',
      values: {
        colorway: 'royal_gold_lapis',
        accentColor: '#FF9E2C',
        sarcophagusLength: 2.25,
        hasMummyAndRelics: true,
        hasCornerBraziers: true,
        openAmount: 0.6,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Awakened Obsidian Vault',
      values: {
        colorway: 'obsidian_anubis',
        accentColor: '#00E5FF',
        sarcophagusLength: 1.95,
        hasMummyAndRelics: true,
        hasCornerBraziers: true,
        openAmount: 0.5,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Unsealed Reliquary',
      values: {
        colorway: 'limestone_temple',
        accentColor: '#FF3B6B',
        sarcophagusLength: 1.75,
        hasMummyAndRelics: true,
        hasCornerBraziers: false,
        openAmount: 0.4,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'egyptian_canopic_jar',
    'anubis_guardian_statue',
    'golden_scarab_amulet',
    'sandstone_tomb_brazier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_gold_lapis', 'obsidian_anubis', 'limestone_temple'], 'royal_gold_lapis');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const sarcophagusLength = clamp(options.sarcophagusLength, 1.55, 2.25, 1.90);
  const hasMummyAndRelics = options.hasMummyAndRelics !== undefined ? Boolean(options.hasMummyAndRelics) : true;
  const hasCornerBraziers = options.hasCornerBraziers !== undefined ? Boolean(options.hasCornerBraziers) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, sarcophagusLength, hasMummyAndRelics, hasCornerBraziers, openAmount, nightMode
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
    royal_gold_lapis: {
      stone: '#D4B483', stoneDark: '#73604B', gold: '#E5B54A',
      lapis: '#1E4B8F', turquoise: '#28968C', linen: '#C9B38D',
      bronze: '#664B2E', rune: '#FF9E2C'
    },
    obsidian_anubis: {
      stone: '#363B48', stoneDark: '#232730', gold: '#D9A441',
      lapis: '#1D3968', turquoise: '#1F7A8C', linen: '#6E6359',
      bronze: '#494038', rune: '#00E5FF'
    },
    limestone_temple: {
      stone: '#C9BEA8', stoneDark: '#877C68', gold: '#C89848',
      lapis: '#2A5578', turquoise: '#478B7C', linen: '#B8AA92',
      bronze: '#5C4A39', rune: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_gold_lapis;
  const runeHex = resolveHex(accentColor, pal.rune);

  const S = sarcophagusLength / 1.90;
  const baseW = sarcophagusLength;
  const baseD = 0.78 * S;
  const plinthBotH = 0.085 * S;
  const plinthTopH = 0.065 * S;
  const plinthH = plinthBotH + plinthTopH;
  const plinthBotW = baseW + 0.38 * S;
  const plinthBotD = baseD + 0.34 * S;
  const plinthTopW = baseW + 0.16 * S;
  const plinthTopD = baseD + 0.16 * S;
  const basinH = 0.44 * S;
  const wallThick = 0.085 * S;
  const cavityDepth = basinH * 0.78;
  const cavityFloorY = plinthH + basinH - cavityDepth;
  const lidH = 0.12 * S;
  const archH = 0.11 * S;
  const lidHingeY = plinthH + basinH - 0.006 * S;
  const lidHingeZ = -baseD * 0.5;
  const lidTopY = lidH + archH;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.8, 2.45);

  const L = strictLayout({
    S, baseW, baseD, plinthBotH, plinthTopH, plinthH,
    plinthBotW, plinthBotD, plinthTopW, plinthTopD,
    basinH, wallThick, cavityDepth, cavityFloorY,
    lidH, archH, lidHingeY, lidHingeZ, lidTopY, smooth
  });

  const matStone = makeMat('mat_sarc_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matStoneDark = makeMat('mat_sarc_stone_dark', 'stone_mineral', {
    color: pal.stoneDark, roughness: 0.88, metalness: 0.03,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset
  });
  const matGold = makeMat('mat_sarc_gold', 'metal_hardware', {
    color: pal.gold, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBronze = makeMat('mat_sarc_bronze', 'metal_hardware', {
    color: pal.bronze, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matLapis = makeMat('mat_sarc_lapis', 'secondary_trim', {
    color: pal.lapis, roughness: 0.32, metalness: 0.14
  });
  const matTurquoise = makeMat('mat_sarc_turquoise', 'secondary_trim', {
    color: pal.turquoise, roughness: 0.30, metalness: 0.10
  });
  const matLinen = makeMat('mat_sarc_linen', 'cloth_accent', {
    color: pal.linen, roughness: 0.82, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matRune = makeMat('mat_sarc_rune', 'emissive_core', {
    color: runeHex, roughness: 0.12, metalness: 0.15,
    emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: runeHex, dayEmissiveIntensity: 0.20,
    nightEmissive: runeHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_gold_lapis;
    const gHex = rHex(applied.accentColor, p.rune);
    if (matByName.mat_sarc_stone) matByName.mat_sarc_stone.color.set(p.stone);
    if (matByName.mat_sarc_stone_dark) matByName.mat_sarc_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_sarc_gold) matByName.mat_sarc_gold.color.set(p.gold);
    if (matByName.mat_sarc_bronze) matByName.mat_sarc_bronze.color.set(p.bronze);
    if (matByName.mat_sarc_lapis) matByName.mat_sarc_lapis.color.set(p.lapis);
    if (matByName.mat_sarc_turquoise) matByName.mat_sarc_turquoise.color.set(p.turquoise);
    if (matByName.mat_sarc_linen) matByName.mat_sarc_linen.color.set(p.linen);
    if (matByName.mat_sarc_rune) {
      matByName.mat_sarc_rune.color.set(gHex);
      setDayEmissive(matByName.mat_sarc_rune, gHex, 0.20);
      setNightEmissive(matByName.mat_sarc_rune, gHex, 1.45);
    }
  });

  // 1. Stepped Sandstone Plinth (non-overlapping tiers)
  const plinthBotGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthBotW, L.plinthBotH, L.plinthBotD, 0.016 * S, 2, L.smooth, 0.97));
  const plinthBot = markNamedPart(makeMesh('sarc_plinth_lower', plinthBotGeo, matStoneDark));
  plinthBot.position.set(0, L.plinthBotH * 0.5, 0);
  animGroup.add(plinthBot);
  plinthBotGeo.dispose();

  const plinthTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthTopW, L.plinthTopH, L.plinthTopD, 0.014 * S, 2, L.smooth, 0.98));
  const plinthTop = markNamedPart(makeMesh('sarc_plinth_upper', plinthTopGeo, matStone));
  plinthTop.position.set(0, L.plinthBotH + L.plinthTopH * 0.5, 0);
  animGroup.add(plinthTop);
  plinthTopGeo.dispose();

  // 2. Hollow Stone Sarcophagus Basin
  const basinGeo = makeRecessedPanel(L.baseW, L.basinH, L.baseD, L.wallThick, L.cavityDepth, 0.018 * S, { upAxis: '+y' });
  const basinMesh = markNamedPart(makeMesh('sarcophagus_basin', basinGeo, matStone));
  basinMesh.position.set(0, L.plinthH + L.basinH * 0.5 - 0.006 * S, 0);
  animGroup.add(basinMesh);
  basinGeo.dispose();

  // Basin Lower Molding & Upper Cornice Rim (stepped proudly outside walls)
  const moldingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.044 * S, 0.042 * S, L.baseD + 0.044 * S, 0.010 * S, 1, 2.8));
  const molding = makeMesh('sarc_basin_molding', moldingGeo, matGold);
  molding.position.set(0, L.plinthH + 0.018 * S, 0);
  animGroup.add(molding);
  moldingGeo.dispose();

  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.basinH + 0.012 * S, 0.088 * S, 0.014 * S, 2, 2.6));
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.106 * S, 0.036 * S, 0.106 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'h' : 'f'}_${sz > 0 ? 'front' : 'back'}`;
      const pilaster = makeMesh(`sarc_pilaster_${tag}`, cornerGeo, matStoneDark);
      pilaster.position.set(sx * (L.baseW * 0.5 - 0.024 * S), L.plinthH + L.basinH * 0.5 - 0.004 * S, sz * (L.baseD * 0.5 - 0.024 * S));
      animGroup.add(pilaster);

      const cap = makeMesh(`sarc_pilaster_cap_${tag}`, capGeo, matGold);
      cap.position.set(sx * (L.baseW * 0.5 - 0.024 * S), L.lidHingeY - 0.018 * S, sz * (L.baseD * 0.5 - 0.024 * S));
      animGroup.add(cap);
    }
  }
  cornerGeo.dispose();
  capGeo.dispose();

  // Gold Lapis Trim Strips on Front & Back Basin Walls
  const wallTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW - 0.16 * S, 0.024 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  for (const sz of [-1, 1]) {
    const topStrip = makeMesh(`sarc_wall_trim_top_${sz > 0 ? 'f' : 'b'}`, wallTrimGeo, matGold);
    topStrip.position.set(0, L.lidHingeY - 0.024 * S, sz * (L.baseD * 0.5 + 0.006 * S));
    animGroup.add(topStrip);

    const botStrip = makeMesh(`sarc_wall_trim_bot_${sz > 0 ? 'f' : 'b'}`, wallTrimGeo, matLapis);
    botStrip.position.set(0, L.plinthH + 0.068 * S, sz * (L.baseD * 0.5 + 0.006 * S));
    animGroup.add(botStrip);
  }
  wallTrimGeo.dispose();

  // Hieroglyphic Frieze Decals (Front +Z & Back -Z)
  const matFriezeDecal = makeCanvasDecal('mat_sarc_frieze_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
      bgColor: '#2A2218',
      primaryColor: '#E5B54A',
      accentColor: '#28968C'
    });
    ctx2d.strokeStyle = '#E5B54A';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    // Central Eye of Horus / Winged Cartouche Accent
    ctx2d.fillStyle = '#1E4B8F';
    ctx2d.beginPath();
    ctx2d.roundRect(w * 0.36, h * 0.20, w * 0.28, h * 0.60, 18);
    ctx2d.fill();
    ctx2d.strokeStyle = '#F2C957';
    ctx2d.lineWidth = 5;
    ctx2d.stroke();
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.50, h * 0.50, h * 0.14, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 512, height: 128, roughness: 0.38, metalness: 0.28 });

  mountSurfaceDecal('sarc_frieze_front', basinMesh, matFriezeDecal, [L.baseW * 0.76, L.basinH * 0.52], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });
  mountSurfaceDecal('sarc_frieze_back', basinMesh, matFriezeDecal, [L.baseW * 0.76, L.basinH * 0.52], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // End-Wall Relief Cartouche Plaques (+X Head End & -X Foot End)
  const endPlaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.14 * S, 0.095 * S], [0.14 * S, 0.095 * S], [0.16 * S, 0], [0.14 * S, -0.095 * S], [-0.14 * S, -0.095 * S], [-0.16 * S, 0]],
    0.022 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1 }
  ));
  const endGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.028 * S, 0)));
  for (const sx of [-1, 1]) {
    const plaque = makeMesh(`sarc_end_plaque_${sx > 0 ? 'head' : 'foot'}`, endPlaqueGeo, matGold);
    plaque.rotation.y = sx > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
    plaque.position.set(sx * (L.baseW * 0.5 + 0.008 * S), L.plinthH + L.basinH * 0.5, 0);
    animGroup.add(plaque);

    const endGem = makeMesh(`sarc_end_gem_${sx > 0 ? 'head' : 'foot'}`, endGemGeo, matTurquoise);
    endGem.position.set(sx * (L.baseW * 0.5 + 0.026 * S), L.plinthH + L.basinH * 0.5, 0);
    animGroup.add(endGem);
  }
  endPlaqueGeo.dispose();
  endGemGeo.dispose();

  // Front Winged Scarab Lock Clasp + Glowing Focal Gem
  const claspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.13 * S, 0.048 * S], [0.13 * S, 0.048 * S], [0.09 * S, -0.055 * S], [0, -0.088 * S], [-0.09 * S, -0.055 * S]],
    0.024 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.009 * S, bevelSegments: 1 }
  ));
  const lockClasp = markNamedPart(makeMesh('sarc_lock_clasp', claspGeo, matGold));
  lockClasp.position.set(0, L.lidHingeY - 0.042 * S, L.baseD * 0.5 + 0.012 * S);
  animGroup.add(lockClasp);
  claspGeo.dispose();

  const lockGem = makeMesh('sarc_lock_scarab_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0))), matRune, false);
  lockGem.scale.set(1.25, 0.85, 0.72);
  lockGem.position.set(0, L.lidHingeY - 0.038 * S, L.baseD * 0.5 + 0.030 * S);
  animGroup.add(lockGem);

  // Rear Heavy Bronze Hinge Straps & Knuckles
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.11 * S, 0.026 * S, 0.007 * S, 1, 2.8));
  const hingePinGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.095 * S, 10);
  hingePinGeo.rotateZ(Math.PI * 0.5);
  for (const [hi, hx] of [[1, -L.baseW * 0.30], [2, 0], [3, L.baseW * 0.30]]) {
    const strap = makeMesh(`sarc_hinge_strap_${hi}`, hingeStrapGeo, matBronze);
    strap.position.set(hx, L.lidHingeY - 0.048 * S, L.lidHingeZ - 0.010 * S);
    animGroup.add(strap);

    const pin = makeMesh(`sarc_hinge_knuckle_${hi}`, hingePinGeo, matGold);
    pin.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.008 * S);
    animGroup.add(pin);
  }
  hingeStrapGeo.dispose();
  hingePinGeo.dispose();

  // 3. Optional 4 Corner Offering Braziers (strictly outside lid sweep width!)
  if (hasCornerBraziers) {
    const pedProfile = [
      [0, 0], [0.068 * S, 0], [0.064 * S, 0.03 * S], [0.040 * S, 0.07 * S],
      [0.034 * S, 0.19 * S], [0.066 * S, 0.25 * S], [0.074 * S, 0.28 * S],
      [0.056 * S, 0.285 * S], [0.042 * S, 0.245 * S], [0, 0.240 * S]
    ];
    const brazierGeo = makeLatheProfile(pedProfile, 14, null, 35);
    const emberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0)));
    const bx = L.baseW * 0.5 + 0.11 * S;
    const bz = L.baseD * 0.5 + 0.08 * S;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const bTag = `${sx > 0 ? 'h' : 'f'}_${sz > 0 ? 'front' : 'back'}`;
        const brazier = markNamedPart(makeMesh(`sarc_brazier_${bTag}`, brazierGeo, matBronze));
        brazier.position.set(sx * bx, L.plinthBotH - 0.005 * S, sz * bz);
        animGroup.add(brazier);

        const ember = makeMesh(`sarc_brazier_ember_${bTag}`, emberGeo, matRune, false);
        ember.scale.set(1.0, 1.35, 1.0);
        ember.position.set(sx * bx, L.plinthBotH + 0.285 * S, sz * bz);
        animGroup.add(ember);
      }
    }
    brazierGeo.dispose();
    emberGeo.dispose();
  }

  // 4. Interior Linen Lining + Optional Wrapped Mummy Effigy & Burial Relics
  const innerW = L.baseW - L.wallThick * 2 - 0.03 * S;
  const innerD = L.baseD - L.wallThick * 2 - 0.03 * S;
  const liningGeo = makeRoundedBox(innerW, 0.028 * S, innerD, 0.008 * S, 1, 2.4);
  const lining = makeMesh('sarc_interior_lining', liningGeo, matLinen);
  lining.position.set(0, L.cavityFloorY + 0.012 * S, 0);
  animGroup.add(lining);
  liningGeo.dispose();

  if (hasMummyAndRelics) {
    const mummyY = L.cavityFloorY + 0.125 * S;
    const mummyTorsoGeo = makeRoundedBox(innerW * 0.56, 0.175 * S, innerD * 0.58, 0.055 * S, 2, 2.2, 0.90);
    const mummyBody = markNamedPart(makeMesh('sarc_mummy_body', mummyTorsoGeo, matLinen));
    mummyBody.position.set(-innerW * 0.06, mummyY, 0);
    animGroup.add(mummyBody);
    mummyTorsoGeo.dispose();

    // Mummy Linen Wrapping Bands
    const wrapGeo = makeRoundedBox(0.048 * S, 0.186 * S, innerD * 0.60, 0.018 * S, 1, 2.4);
    for (let wi = 0; wi < 5; wi++) {
      const wx = -innerW * 0.28 + wi * (innerW * 0.11);
      const wrap = makeMesh(`sarc_mummy_wrap_${wi + 1}`, wrapGeo, wi % 2 === 0 ? matLinen : matGold);
      wrap.position.set(wx, mummyY + 0.002 * S, 0);
      wrap.rotation.x = (wi % 2 === 0 ? 1 : -1) * 0.04;
      animGroup.add(wrap);
    }
    wrapGeo.dispose();

    // Inner Golden Burial Mask on Mummy Head (+X)
    const innerHeadGeo = makeSmoothBlob(0.115 * S, {
      wSeg: 14, hSeg: 10, amp: 0.04, freq: 2.2, scaleX: 1.15, scaleY: 0.85, scaleZ: 0.95, seed: 11
    });
    const innerHead = markNamedPart(makeMesh('sarc_mummy_mask', innerHeadGeo, matGold));
    innerHead.position.set(innerW * 0.30, mummyY + 0.015 * S, 0);
    animGroup.add(innerHead);
    innerHeadGeo.dispose();

    // Inner Royal Ankh Relic on Mummy Chest
    const ankhShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, 0.022 * S, 0.026 * S, 0.006 * S, 1, 2.6));
    const ankhShaft = makeMesh('sarc_relic_ankh_shaft', ankhShaftGeo, matGold);
    ankhShaft.position.set(innerW * 0.08, mummyY + 0.095 * S, 0);
    animGroup.add(ankhShaft);
    ankhShaftGeo.dispose();

    const ankhLoop = makeMesh('sarc_relic_ankh_loop', new THREE.TorusGeometry(0.036 * S, 0.010 * S, 8, 16), matGold);
    ankhLoop.rotation.x = Math.PI * 0.5;
    ankhLoop.position.set(innerW * 0.16, mummyY + 0.098 * S, 0);
    animGroup.add(ankhLoop);

    const ankhBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.022 * S, 0.11 * S, 0.006 * S, 1, 2.6));
    const ankhBar = makeMesh('sarc_relic_ankh_bar', ankhBarGeo, matGold);
    ankhBar.position.set(innerW * 0.10, mummyY + 0.096 * S, 0);
    animGroup.add(ankhBar);
    ankhBarGeo.dispose();

    // Burial Offerings (Gold Hoard & Relic Gems beside Lower Legs)
    const hoardGeo = makeSmoothBlob(0.095 * S, {
      wSeg: 10, hSeg: 8, amp: 0.08, freq: 3.0, scaleX: 1.35, scaleY: 0.45, scaleZ: 0.80, seed: 23
    });
    const hoard = makeMesh('sarc_burial_gold_hoard', hoardGeo, matGold);
    hoard.position.set(-innerW * 0.34, L.cavityFloorY + 0.055 * S, innerD * 0.24);
    animGroup.add(hoard);
    hoardGeo.dispose();

    const relicGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0)));
    for (const [gi, gx, gz] of [[1, -0.35, -0.22], [2, -0.26, 0.28], [3, 0.28, -0.26]]) {
      const rg = makeMesh(`sarc_relic_gem_${gi}`, relicGemGeo, gi === 1 ? matRune : matTurquoise, false);
      rg.position.set(innerW * gx, L.cavityFloorY + 0.062 * S, innerD * gz);
      rg.rotation.set(0.3 * gi, 0.8 * gi, 0.2 * gi);
      animGroup.add(rg);
    }
    relicGemGeo.dispose();
  }

  // 5. Articulated Hinged Sarcophagus Lid (lid_pivot at upper-rear rim, opens around -X)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.38, 0, 0] });

  // Hollow Vaulted Lid Shell (guarantees zero clipping with mummy/relics)
  const lidGeo = makeVaultedChestBox(L.baseW, L.baseW * 0.98, L.lidH, L.baseD, L.baseD * 0.96, L.archH, {
    hollow: true,
    wallThickness: 0.045 * S
  });
  const lidMesh = markNamedPart(makeMesh('sarcophagus_lid', lidGeo, matStone));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Gilded Hollow Vaulted Lid Bands
  const bandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.072 * S, 0.076 * S, L.lidH + 0.016 * S,
    L.baseD + 0.024 * S, L.baseD + 0.026 * S, L.archH + 0.014 * S,
    { hollow: true, wallThickness: 0.030 * S }
  ));
  for (const [bi, bx] of [[1, -L.baseW * 0.34], [2, L.baseW * 0.14]]) {
    const band = makeMesh(`sarc_lid_band_${bi}`, bandGeo, matGold);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);
  }
  bandGeo.dispose();

  // Front Lid Hasp
  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.088 * S, 0.026 * S, 0.008 * S, 1, 2.8));
  const hasp = makeMesh('sarc_lid_hasp', haspGeo, matGold);
  hasp.position.set(0, -0.010 * S, L.baseD + 0.015 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  // 6. Sculpted Royal Pharaoh Effigy atop Lid (Head at +X, Feet at -X)
  const lidCenterZ = L.baseD * 0.5;
  const effigyY = L.lidTopY - 0.014 * S;

  // Anthropoid Effigy Body Slab & Foot Pedestal
  const effigyBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.52, 0.068 * S, L.baseD * 0.52, 0.022 * S, 2, 2.4, 0.88));
  const effigyBody = markNamedPart(makeMesh('sarc_effigy_body', effigyBodyGeo, matGold));
  effigyBody.position.set(-L.baseW * 0.10, effigyY + 0.024 * S, lidCenterZ);
  lidOffset.add(effigyBody);
  effigyBodyGeo.dispose();

  const footBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.125 * S, L.baseD * 0.44, 0.018 * S, 2, 2.5));
  const footBlock = makeMesh('sarc_effigy_feet', footBlockGeo, matLapis);
  footBlock.position.set(-L.baseW * 0.38, effigyY + 0.048 * S, lidCenterZ);
  lidOffset.add(footBlock);
  footBlockGeo.dispose();

  // Broad Usekh Pectoral Collar (3 concentric gold/turquoise/lapis arcs)
  const collarGeo1 = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.046 * S, L.baseD * 0.56, 0.018 * S, 2, 2.4));
  const collar1 = makeMesh('sarc_pectoral_outer', collarGeo1, matTurquoise);
  collar1.position.set(L.baseW * 0.14, effigyY + 0.036 * S, lidCenterZ);
  lidOffset.add(collar1);
  collarGeo1.dispose();

  const collarGeo2 = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.052 * S, L.baseD * 0.42, 0.014 * S, 2, 2.4));
  const collar2 = makeMesh('sarc_pectoral_inner', collarGeo2, matLapis);
  collar2.position.set(L.baseW * 0.17, effigyY + 0.044 * S, lidCenterZ);
  lidOffset.add(collar2);
  collarGeo2.dispose();

  // Sculpted Golden Pharaoh Face Mask (+X end, looking skyward +Y)
  const maskX = L.baseW * 0.32;
  const maskY = effigyY + 0.072 * S;
  const faceGeo = makeSmoothBlob(0.125 * S, {
    wSeg: 16, hSeg: 12, amp: 0.03, freq: 2.0, scaleX: 1.25, scaleY: 0.72, scaleZ: 0.92, seed: 5
  });
  const pharaohFace = markNamedPart(makeMesh('sarc_pharaoh_mask', faceGeo, matGold));
  pharaohFace.position.set(maskX, maskY, lidCenterZ);
  lidOffset.add(pharaohFace);
  faceGeo.dispose();

  // Nemes Headdress (Winged Lappets + Crown)
  const nemesPts = [
    [-0.14 * S, -0.25 * S], [0.15 * S, -0.22 * S], [0.19 * S, -0.10 * S],
    [0.19 * S, 0.10 * S], [0.15 * S, 0.22 * S], [-0.14 * S, 0.25 * S],
    [-0.19 * S, 0.16 * S], [-0.12 * S, 0.12 * S], [-0.12 * S, -0.12 * S], [-0.19 * S, -0.16 * S]
  ];
  const nemesGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(nemesPts, 0.078 * S, 0.014 * S, {
    axis: 'y', cornerRadius: 0.016 * S, bevelSegments: 2
  }));
  const nemes = markNamedPart(makeMesh('sarc_nemes_headdress', nemesGeo, matLapis));
  nemes.position.set(maskX - 0.01 * S, effigyY + 0.048 * S, lidCenterZ);
  lidOffset.add(nemes);
  nemesGeo.dispose();

  // Alternating Gold Stripes across Nemes Wings
  const stripeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.088 * S, 0.095 * S, 0.005 * S, 1, 2.6));
  for (const sz of [-1, 1]) {
    for (let si = 0; si < 3; si++) {
      const stripe = makeMesh(`sarc_nemes_stripe_${sz > 0 ? 'l' : 'r'}_${si + 1}`, stripeGeo, matGold);
      stripe.position.set(maskX - 0.10 * S + si * 0.085 * S, effigyY + 0.052 * S, lidCenterZ + sz * 0.185 * S);
      lidOffset.add(stripe);
    }
  }
  stripeGeo.dispose();

  // Kohl Eyes, Nose Bridge & Ceremonial Braided Beard
  const eyeSocketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.020 * S, 0.046 * S, 0.006 * S, 1, 2.4));
  const eyePupilGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const sz of [-1, 1]) {
    const eyeSocket = makeMesh(`sarc_mask_eye_${sz > 0 ? 'l' : 'r'}`, eyeSocketGeo, matLapis);
    eyeSocket.position.set(maskX + 0.036 * S, maskY + 0.072 * S, lidCenterZ + sz * 0.048 * S);
    lidOffset.add(eyeSocket);

    const pupil = makeMesh(`sarc_mask_pupil_${sz > 0 ? 'l' : 'r'}`, eyePupilGeo, matRune, false);
    pupil.position.set(maskX + 0.036 * S, maskY + 0.082 * S, lidCenterZ + sz * 0.048 * S);
    lidOffset.add(pupil);
  }
  eyeSocketGeo.dispose();
  eyePupilGeo.dispose();

  const noseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.034 * S, 0.024 * S, 0.008 * S, 1, 2.4));
  const nose = makeMesh('sarc_mask_nose', noseGeo, matGold);
  nose.position.set(maskX - 0.008 * S, maskY + 0.082 * S, lidCenterZ);
  lidOffset.add(nose);
  noseGeo.dispose();

  const beardPts = [
    [maskX - 0.10 * S, maskY + 0.045 * S, lidCenterZ],
    [maskX - 0.16 * S, maskY + 0.055 * S, lidCenterZ],
    [maskX - 0.22 * S, maskY + 0.082 * S, lidCenterZ]
  ];
  const beardGeo = makeTaperedTube(beardPts, [0.024 * S, 0.020 * S, 0.015 * S], 10, 8, { profile: 'round' });
  const beard = markNamedPart(makeMesh('sarc_pharaoh_beard', beardGeo, matLapis));
  lidOffset.add(beard);
  beardGeo.dispose();

  // Cobra Uraeus Crest on Forehead
  const uraeusPts = [
    [maskX + 0.105 * S, maskY + 0.055 * S, lidCenterZ],
    [maskX + 0.135 * S, maskY + 0.115 * S, lidCenterZ],
    [maskX + 0.115 * S, maskY + 0.148 * S, lidCenterZ]
  ];
  const uraeusGeo = makeTaperedTube(uraeusPts, [0.016 * S, 0.026 * S, 0.012 * S], 10, 8, { profile: 'round' });
  const uraeus = markNamedPart(makeMesh('sarc_cobra_uraeus', uraeusGeo, matGold));
  lidOffset.add(uraeus);
  uraeusGeo.dispose();

  const uraeusGem = makeMesh('sarc_uraeus_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0))), matRune, false);
  uraeusGem.position.set(maskX + 0.122 * S, maskY + 0.142 * S, lidCenterZ);
  lidOffset.add(uraeusGem);

  // Crossed Royal Arms, Crook (Heka) & Flail (Nekhakha)
  const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.036 * S, 0.062 * S, 0.012 * S, 1, 2.4));
  const armL = makeMesh('sarc_effigy_arm_l', armGeo, matGold);
  armL.position.set(L.baseW * 0.04, effigyY + 0.068 * S, lidCenterZ + 0.08 * S);
  armL.rotation.y = 0.52;
  lidOffset.add(armL);

  const armR = makeMesh('sarc_effigy_arm_r', armGeo, matGold);
  armR.position.set(L.baseW * 0.04, effigyY + 0.072 * S, lidCenterZ - 0.08 * S);
  armR.rotation.y = -0.52;
  lidOffset.add(armR);
  armGeo.dispose();

  const crookPts = [
    [L.baseW * 0.02, effigyY + 0.095 * S, lidCenterZ - 0.05 * S],
    [L.baseW * 0.13, effigyY + 0.102 * S, lidCenterZ + 0.09 * S],
    [L.baseW * 0.16, effigyY + 0.104 * S, lidCenterZ + 0.14 * S],
    [L.baseW * 0.12, effigyY + 0.104 * S, lidCenterZ + 0.17 * S]
  ];
  const crookGeo = makeTaperedTube(crookPts, [0.013 * S, 0.014 * S, 0.013 * S, 0.011 * S], 12, 8);
  const crook = makeMesh('sarc_royal_crook', crookGeo, matLapis);
  lidOffset.add(crook);
  crookGeo.dispose();

  const flailPts = [
    [L.baseW * 0.02, effigyY + 0.098 * S, lidCenterZ + 0.05 * S],
    [L.baseW * 0.13, effigyY + 0.105 * S, lidCenterZ - 0.10 * S]
  ];
  const flailGeo = makeTaperedTube(flailPts, [0.013 * S, 0.013 * S], 8, 8);
  const flail = makeMesh('sarc_royal_flail', flailGeo, matGold);
  lidOffset.add(flail);
  flailGeo.dispose();

  // Winged Scarab Medallion & Top Hieroglyphic Column on Lower Lid
  const scarabPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.06 * S, -0.17 * S], [0.06 * S, -0.17 * S], [0.09 * S, 0], [0.06 * S, 0.17 * S], [-0.06 * S, 0.17 * S], [-0.09 * S, 0]],
    0.022 * S, 0.005 * S, { axis: 'y', cornerRadius: 0.010 * S, bevelSegments: 1 }
  ));
  const scarabPlate = makeMesh('sarc_lid_winged_scarab', scarabPlateGeo, matTurquoise);
  scarabPlate.position.set(-L.baseW * 0.10, effigyY + 0.062 * S, lidCenterZ);
  lidOffset.add(scarabPlate);
  scarabPlateGeo.dispose();

  const scarabGem = makeMesh('sarc_lid_scarab_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0))), matRune, false);
  scarabGem.scale.set(1.25, 0.65, 1.0);
  scarabGem.position.set(-L.baseW * 0.10, effigyY + 0.082 * S, lidCenterZ);
  lidOffset.add(scarabGem);

  const matLidCartouche = makeCanvasDecal('mat_sarc_lid_cartouche', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
      bgColor: '#1E355E',
      primaryColor: '#E5B54A',
      accentColor: '#FF9E2C'
    });
    ctx2d.strokeStyle = '#F2C957';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.25 });

  mountSurfaceDecal('sarc_lid_cartouche_decal', effigyBody, matLidCartouche, [L.baseW * 0.20, L.baseD * 0.20], {
    face: '+y',
    offsetUV: [-L.baseW * 0.14, 0],
    surfaceOffset: 0.005 * S,
    parent: lidOffset
  });

  // 7. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [-L.baseW * 0.22, effigyY + 0.070 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.baseW * 0.30, L.plinthH, L.baseD * 0.5 + 0.085 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.baseW * 0.30, L.plinthH, L.baseD * 0.5 + 0.085 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_sarcophagus_body',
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