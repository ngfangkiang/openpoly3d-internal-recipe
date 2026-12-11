// Asset: vampire_stone_sarcophagus | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Gothic vampire stone sarcophagus with hollow velvet-lined crypt cavity, articulated vaulted stone lid, bat-wing relief crest & twin wrought-iron candelabras.

export const meta = {
  id: 'vampire_stone_sarcophagus',
  name: 'Vampire Stone Sarcophagus',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.25,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'loot_source', 'night_emissive', 'customizable_colorway'],
  sceneTags: ['dungeon', 'vampire', 'sarcophagus', 'gothic', 'tomb', 'crypt', 'stone', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of velvet-lined crypt cavity for vampire relics or loot',
    slot_1: 'Head-side interior slot inside the sarcophagus cavity',
    slot_2: 'Foot-side interior slot inside the sarcophagus cavity',
    top_stack: 'Top crown of the stone lid for stacking candles, skulls, or grimoires'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_crypt',
      options: ['crimson_crypt', 'obsidian_nosferatu', 'mossy_catacomb']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    sarcophagusLength: {
      type: 'number',
      group: 'proportion',
      default: 1.86,
      min: 1.50,
      max: 2.20,
      step: 0.05
    },
    hasCornerCandelabra: {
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
      label: 'Crimson Crypt Sarcophagus',
      values: { colorway: 'crimson_crypt', accentColor: '', sarcophagusLength: 1.86, hasCornerCandelabra: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Sealed Catacomb Tomb',
      values: { colorway: 'mossy_catacomb', accentColor: '', sarcophagusLength: 1.50, hasCornerCandelabra: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Nosferatu Bier',
      values: { colorway: 'obsidian_nosferatu', accentColor: '', sarcophagusLength: 2.20, hasCornerCandelabra: true, openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Blood Moon Awakening',
      values: { colorway: 'crimson_crypt', accentColor: '#FF2A55', sarcophagusLength: 1.95, hasCornerCandelabra: true, openAmount: 0.55, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Unlit Bare Ossuary',
      values: { colorway: 'mossy_catacomb', accentColor: '#8B5CF6', sarcophagusLength: 1.75, hasCornerCandelabra: false, openAmount: 0.35, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'gothic_iron_candelabra',
    'vampire_blood_chalice',
    'crypt_stone_gargoyle',
    'wall_mounted_crypt_sconce'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_crypt', 'obsidian_nosferatu', 'mossy_catacomb'], 'crimson_crypt');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const sarcophagusLength = clamp(options.sarcophagusLength, 1.50, 2.20, 1.86);
  const hasCornerCandelabra = options.hasCornerCandelabra !== undefined ? Boolean(options.hasCornerCandelabra) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, sarcophagusLength, hasCornerCandelabra, openAmount, nightMode, scale: scaleVal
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
    crimson_crypt:      { stone: '#686D78', stoneTrim: '#484D57', iron: '#343942', brass: '#CFA049', velvet: '#7A1C2A', wax: '#F2E8D5', gem: '#E62248', flame: '#FF9E2C' },
    obsidian_nosferatu: { stone: '#424552', stoneTrim: '#2D303B', iron: '#282C34', brass: '#BFA16A', velvet: '#5C1636', wax: '#E5DCCB', gem: '#C026D3', flame: '#FF7A29' },
    mossy_catacomb:     { stone: '#6F7770', stoneTrim: '#4E564F', iron: '#3A403C', brass: '#B6944B', velvet: '#2F4F44', wax: '#EDE3CC', gem: '#38BDF8', flame: '#FFB347' }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_crypt;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const baseW = sarcophagusLength * S;
  const baseD = 0.88 * S;
  const baseH = 0.52 * S;
  const plinthLowerH = 0.085 * S;
  const plinthUpperH = 0.068 * S;
  const plinthH = plinthLowerH + plinthUpperH;
  const wallThick = 0.088 * S;
  const cavityDepth = baseH * 0.74;
  const lidH = 0.145 * S;
  const archH = 0.115 * S;
  const lidHingeY = plinthH + baseH - 0.006 * S;
  const lidHingeZ = -baseD * 0.5;
  const cavityFloorY = plinthH + baseH - cavityDepth;
  const smoothK = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, baseW, baseD, baseH, plinthLowerH, plinthUpperH, plinthH,
    wallThick, cavityDepth, lidH, archH, lidHingeY, lidHingeZ,
    cavityFloorY, smoothK, hasCornerCandelabra
  });

  const matStone = makeMat('mat_sarc_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matStoneTrim = makeMat('mat_sarc_trim', 'secondary_trim', {
    color: pal.stoneTrim, roughness: 0.82, metalness: 0.04,
    microTexture: true, microKind: 'stone', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matIron = makeMat('mat_sarc_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_sarc_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matVelvet = makeMat('mat_sarc_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.78, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matWax = makeMat('mat_sarc_wax', 'primary_surface', {
    color: pal.wax, roughness: 0.46, metalness: 0.02
  });
  const matRune = makeMat('mat_sarc_rune', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.15,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_sarc_flame', 'emissive_core', {
    color: pal.flame, roughness: 0.14, metalness: 0.04,
    emissive: pal.flame, emissiveIntensity: nightMode ? 1.85 : 0.48,
    dayEmissive: pal.flame, dayEmissiveIntensity: 0.48,
    nightEmissive: pal.flame, nightEmissiveIntensity: 1.85
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_crypt;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_sarc_stone) matByName.mat_sarc_stone.color.set(p.stone);
    if (matByName.mat_sarc_trim) matByName.mat_sarc_trim.color.set(p.stoneTrim);
    if (matByName.mat_sarc_iron) matByName.mat_sarc_iron.color.set(p.iron);
    if (matByName.mat_sarc_brass) matByName.mat_sarc_brass.color.set(p.brass);
    if (matByName.mat_sarc_velvet) matByName.mat_sarc_velvet.color.set(p.velvet);
    if (matByName.mat_sarc_wax) matByName.mat_sarc_wax.color.set(p.wax);
    if (matByName.mat_sarc_rune) {
      matByName.mat_sarc_rune.color.set(gHex);
      setDayEmissive(matByName.mat_sarc_rune, gHex, 0.22);
      setNightEmissive(matByName.mat_sarc_rune, gHex, 1.55);
    }
    if (matByName.mat_sarc_flame) {
      matByName.mat_sarc_flame.color.set(p.flame);
      setDayEmissive(matByName.mat_sarc_flame, p.flame, 0.48);
      setNightEmissive(matByName.mat_sarc_flame, p.flame, 1.85);
    }
  });

  // ---- 1. Stepped Gothic Stone Plinth ----
  const plinthLowGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.baseW + 0.24 * S, L.plinthLowerH, L.baseD + 0.24 * S,
    0.018 * S, { segments: 2, smoothness: L.smoothK, taper: 0.96 }
  ));
  const plinthLow = markNamedPart(makeMesh('sarcophagus_plinth_lower', plinthLowGeo, matStoneTrim));
  plinthLow.position.set(0, L.plinthLowerH * 0.5, 0);
  animGroup.add(plinthLow);
  plinthLowGeo.dispose();

  const plinthUpGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.baseW + 0.11 * S, L.plinthUpperH + 0.010 * S, L.baseD + 0.11 * S,
    0.016 * S, { segments: 2, smoothness: L.smoothK, taper: 0.97 }
  ));
  const plinthUp = markNamedPart(makeMesh('sarcophagus_plinth_upper', plinthUpGeo, matStone));
  plinthUp.position.set(0, L.plinthLowerH + L.plinthUpperH * 0.5 - 0.005 * S, 0);
  animGroup.add(plinthUp);
  plinthUpGeo.dispose();

  // ---- 2. Hollow Sarcophagus Stone Base ----
  const baseGeo = makeRecessedPanel(
    L.baseW, L.baseH, L.baseD, L.wallThick, L.cavityDepth, 0.022 * S, { upAxis: '+y' }
  );
  const baseMesh = markNamedPart(makeMesh('sarcophagus_body', baseGeo, matStone));
  baseMesh.position.set(0, L.plinthH + L.baseH * 0.5 - 0.006 * S, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  // Rim cornice bars (staggered heights/widths at corners for zero Z-fighting)
  const rimLongGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.056 * S, 0.044 * S, 0.046 * S, 0.010 * S, 2, L.smoothK));
  const rimShortGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, 0.036 * S, L.baseD - 0.036 * S, 0.010 * S, 2, L.smoothK));
  for (const sz of [-1, 1]) {
    const rimBar = makeMesh(`sarcophagus_rim_${sz > 0 ? 'front' : 'back'}`, rimLongGeo, matStoneTrim);
    rimBar.position.set(0, L.lidHingeY - 0.018 * S, sz * (L.baseD * 0.5 + 0.010 * S));
    animGroup.add(rimBar);
  }
  for (const sx of [-1, 1]) {
    const endBar = makeMesh(`sarcophagus_rim_${sx > 0 ? 'l' : 'r'}`, rimShortGeo, matStoneTrim);
    endBar.position.set(sx * (L.baseW * 0.5 + 0.010 * S), L.lidHingeY - 0.022 * S, 0);
    animGroup.add(endBar);
  }
  rimLongGeo.dispose();
  rimShortGeo.dispose();

  // Corner stone buttresses, iron straps & brass rivets
  const pilasterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.baseH - 0.036 * S, 0.088 * S, 0.014 * S, 2, L.smoothK));
  const ironBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.102 * S, 0.048 * S, 0.102 * S, 0.008 * S, 1, 2.8));
  const rRivet = 0.012 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cx = sx * (L.baseW * 0.5 - 0.022 * S);
      const cz = sz * (L.baseD * 0.5 - 0.022 * S);

      const pil = makeMesh(`sarcophagus_corner_${tag}`, pilasterGeo, matStoneTrim);
      pil.position.set(cx, L.plinthH + L.baseH * 0.48, cz);
      animGroup.add(pil);

      const brkBot = makeMesh(`sarcophagus_iron_bot_${tag}`, ironBracketGeo, matIron);
      brkBot.position.set(cx, L.plinthH + 0.055 * S, cz);
      animGroup.add(brkBot);

      const brkTop = makeMesh(`sarcophagus_iron_top_${tag}`, ironBracketGeo, matIron);
      brkTop.position.set(cx, L.lidHingeY - 0.072 * S, cz);
      animGroup.add(brkTop);

      const riv = makeMesh(`sarcophagus_rivet_${tag}`, rivetGeo, matBrass);
      riv.position.set(cx, L.lidHingeY - 0.072 * S, sz * (L.baseD * 0.5 + 0.028 * S));
      animGroup.add(riv);
    }
  }
  pilasterGeo.dispose();
  ironBracketGeo.dispose();
  rivetGeo.dispose();

  // Front (+Z) & Back (-Z) Gothic pointed-arch relief arcades
  const archPts = [
    [-0.16 * S, -0.14 * S], [0.16 * S, -0.14 * S],
    [0.16 * S, 0.04 * S], [0.09 * S, 0.12 * S],
    [0, 0.175 * S], [-0.09 * S, 0.12 * S], [-0.16 * S, 0.04 * S]
  ];
  const archHole = [
    [-0.105 * S, -0.105 * S], [0.105 * S, -0.105 * S],
    [0.105 * S, 0.025 * S], [0.055 * S, 0.085 * S],
    [0, 0.12 * S], [-0.055 * S, 0.085 * S], [-0.105 * S, 0.025 * S]
  ];
  const archGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(archPts, 0.024 * S, 0.006 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1, holes: [archHole]
  }));
  const archXOffsets = [-L.baseW * 0.28, 0, L.baseW * 0.28];
  for (const sz of [-1, 1]) {
    const faceTag = sz > 0 ? 'front' : 'back';
    for (const [idx, ax] of archXOffsets.entries()) {
      const arch = makeMesh(`sarcophagus_arch_${faceTag}_${idx + 1}`, archGeo, matStoneTrim);
      arch.position.set(ax, L.plinthH + L.baseH * 0.45, sz * (L.baseD * 0.5 + 0.008 * S));
      animGroup.add(arch);
    }
  }
  archGeo.dispose();

  // Engraved heraldic plaque decals on front (+Z) and back (-Z)
  const matPlaqueDecal = makeCanvasDecal('mat_sarc_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2C2F38';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#CFA049';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = '#8F6B2C';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(16, 16, w - 32, h - 32);
    ctx2d.fillStyle = '#E6D6B8';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NOCTIS AETERNA', w * 0.5, h * 0.5, w - 48);
  }, { width: 256, height: 96, roughness: 0.52, metalness: 0.18 });

  mountSurfaceDecal('sarcophagus_plaque_front', baseMesh, matPlaqueDecal, [0.34 * S, 0.10 * S], {
    face: '+z', offsetUV: [0, -0.145 * S], surfaceOffset: 0.005 * S, parent: animGroup
  });
  mountSurfaceDecal('sarcophagus_plaque_back', baseMesh, matPlaqueDecal, [0.34 * S, 0.10 * S], {
    face: '-z', offsetUV: [0, -0.145 * S], surfaceOffset: 0.005 * S, parent: animGroup
  });

  // Left & Right side iron pull rings and mounting plates
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.14 * S, 0.16 * S, 0.006 * S, 1, 2.8));
  const rPullRing = 0.068 * S;
  const ringGeo = new THREE.TorusGeometry(rPullRing, 0.013 * S, 8, 14);
  const stapleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.036 * S, 0.036 * S, 0.006 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const plate = makeMesh(`sarcophagus_side_plate_${sideTag}`, plateGeo, matIron);
    plate.position.set(sx * (L.baseW * 0.5 + 0.006 * S), L.plinthH + L.baseH * 0.48, 0);
    animGroup.add(plate);

    const staple = makeMesh(`sarcophagus_side_staple_${sideTag}`, stapleGeo, matBrass);
    staple.position.set(sx * (L.baseW * 0.5 + 0.022 * S), L.plinthH + L.baseH * 0.51, 0);
    animGroup.add(staple);

    const ring = makeMesh(`sarcophagus_side_ring_${sideTag}`, ringGeo, matIron);
    ring.rotation.y = Math.PI / 2;
    ring.position.set(sx * (L.baseW * 0.5 + 0.028 * S), L.plinthH + L.baseH * 0.44, 0);
    animGroup.add(ring);
  }
  plateGeo.dispose();
  ringGeo.dispose();
  stapleGeo.dispose();

  // Rear forged-iron hinge knuckles along lid_pivot axis (-Z)
  const knuckleGeo = new THREE.CylinderGeometry(0.024 * S, 0.024 * S, 0.11 * S, 10);
  for (const [kIdx, kx] of [-L.baseW * 0.30, 0, L.baseW * 0.30].entries()) {
    const kn = makeMesh(`sarcophagus_hinge_knuckle_${kIdx + 1}`, knuckleGeo, matIron);
    kn.rotation.z = Math.PI / 2;
    kn.position.set(kx, L.lidHingeY, L.lidHingeZ - 0.014 * S);
    animGroup.add(kn);
  }
  knuckleGeo.dispose();

  // Front gothic lock escutcheon + blood-ruby affordance gem
  const escGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.085 * S, 0.055 * S], [0.085 * S, 0.055 * S], [0.068 * S, -0.055 * S], [0, -0.105 * S], [-0.068 * S, -0.055 * S]],
    0.026 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const lockPlate = markNamedPart(makeMesh('sarcophagus_lock_plate', escGeo, matIron));
  lockPlate.position.set(0, L.lidHingeY - 0.055 * S, L.baseD * 0.5 + 0.018 * S);
  animGroup.add(lockPlate);
  escGeo.dispose();

  const lockGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
  const lockGem = markNamedPart(makeMesh('sarcophagus_lock_gem', lockGemGeo, matRune, false));
  lockGem.position.set(0, L.lidHingeY - 0.048 * S, L.baseD * 0.5 + 0.036 * S);
  lockGem.scale.set(0.88, 1.25, 0.72);
  animGroup.add(lockGem);
  lockGemGeo.dispose();

  // ---- 3. Interior Velvet Lining & Vampire Relics ----
  const innerW = L.baseW - L.wallThick * 2 - 0.020 * S;
  const innerD = L.baseD - L.wallThick * 2 - 0.020 * S;
  const mattressH = 0.082 * S;
  const mattressGeo = makeRoundedBox(innerW, mattressH, innerD, 0.024 * S, 2, 2.2);
  const mattress = markNamedPart(makeMesh('sarcophagus_velvet_lining', mattressGeo, matVelvet));
  mattress.position.set(0, L.cavityFloorY + mattressH * 0.5 - 0.006 * S, 0);
  animGroup.add(mattress);
  mattressGeo.dispose();

  const pillowGeo = makeSmoothBlob(0.16 * S, {
    wSeg: 12, hSeg: 8, amp: 0.05, freq: 2.6, scaleX: 0.92, scaleY: 0.44, scaleZ: 1.55, seed: 11
  });
  const pillow = markNamedPart(makeMesh('sarcophagus_velvet_pillow', pillowGeo, matVelvet));
  pillow.position.set(-innerW * 0.34, L.cavityFloorY + mattressH + 0.035 * S, 0);
  animGroup.add(pillow);
  pillowGeo.dispose();

  // Gilded blood chalice + blood-ruby talisman inside cavity
  const chaliceGeo = makeLatheProfile([
    [0, 0], [0.052 * S, 0], [0.048 * S, 0.014 * S], [0.015 * S, 0.032 * S],
    [0.013 * S, 0.095 * S], [0.024 * S, 0.112 * S], [0.058 * S, 0.135 * S],
    [0.064 * S, 0.195 * S], [0.054 * S, 0.195 * S], [0.044 * S, 0.145 * S], [0, 0.138 * S]
  ], 14, null, 38);
  const chalice = markNamedPart(makeMesh('sarcophagus_blood_chalice', chaliceGeo, matBrass));
  chalice.position.set(innerW * 0.16, L.cavityFloorY + mattressH + 0.048 * S, -0.05 * S);
  chalice.rotation.set(Math.PI * 0.48, 0.35 + (rand() - 0.5) * 0.08, 0.22);
  animGroup.add(chalice);
  chaliceGeo.dispose();

  const relicGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0)));
  const relicGem = makeMesh('sarcophagus_relic_gem', relicGemGeo, matRune, false);
  relicGem.position.set(innerW * 0.02, L.cavityFloorY + mattressH + 0.036 * S, 0.09 * S);
  relicGem.rotation.set(0.38, 0.65, 0.25);
  animGroup.add(relicGem);
  relicGemGeo.dispose();

  const scrollGeo = makeTaperedTube(
    [[-0.14 * S, 0, 0], [0, 0.008 * S, 0.006 * S], [0.14 * S, 0, 0]],
    [0.026 * S, 0.024 * S, 0.026 * S], 10, 10, { capEnds: true }
  );
  const scrollMesh = makeMesh('sarcophagus_ancient_scroll', scrollGeo, matWax);
  scrollMesh.position.set(innerW * 0.26, L.cavityFloorY + mattressH + 0.018 * S, 0.11 * S);
  scrollMesh.rotation.y = -0.35 + (rand() - 0.5) * 0.06;
  animGroup.add(scrollMesh);
  scrollGeo.dispose();

  // ---- 4. Articulated Hollow Vaulted Stone Lid (lid_pivot -> lid_open_offset) ----
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-92, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = makeVaultedChestBox(
    L.baseW + 0.036 * S, L.baseW * 0.94, L.lidH,
    L.baseD + 0.036 * S, L.baseD * 0.88, L.archH,
    { hollow: true, wallThickness: 0.044 * S }
  );
  const lidMesh = markNamedPart(makeMesh('sarcophagus_lid', lidGeo, matStone));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Twin hollow forged-iron reinforcing lid bands
  const bandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.088 * S, 0.092 * S, L.lidH + 0.016 * S,
    L.baseD + 0.058 * S, L.baseD * 0.88 + 0.028 * S, L.archH + 0.015 * S,
    { hollow: true, wallThickness: 0.030 * S }
  ));
  for (const [bIdx, bx] of [-L.baseW * 0.30, L.baseW * 0.30].entries()) {
    const band = makeMesh(`sarcophagus_lid_band_${bIdx + 1}`, bandGeo, matIron);
    band.position.set(bx, L.lidH * 0.5, L.baseD * 0.5);
    lidOffset.add(band);
  }
  bandGeo.dispose();

  // Crown stone spine molding & sculpted vampire bat-wing relief crest (top_down focal detail)
  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW * 0.78, 0.038 * S, 0.14 * S, 0.010 * S, 2, L.smoothK));
  const spineMesh = markNamedPart(makeMesh('sarcophagus_lid_spine', spineGeo, matStoneTrim));
  spineMesh.position.set(0, L.lidH + L.archH - 0.008 * S, L.baseD * 0.5);
  lidOffset.add(spineMesh);
  spineGeo.dispose();

  const batWingPts = [
    [0, 0.095 * S], [0.06 * S, 0.055 * S], [0.16 * S, 0.115 * S], [0.28 * S, 0.095 * S],
    [0.34 * S, 0.015 * S], [0.24 * S, -0.025 * S], [0.18 * S, -0.075 * S], [0.09 * S, -0.045 * S],
    [0, -0.115 * S], [-0.09 * S, -0.045 * S], [-0.18 * S, -0.075 * S], [-0.24 * S, -0.025 * S],
    [-0.34 * S, 0.015 * S], [-0.28 * S, 0.095 * S], [-0.16 * S, 0.115 * S], [-0.06 * S, 0.055 * S]
  ];
  const batCrestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(batWingPts, 0.032 * S, 0.006 * S, {
    axis: 'y', cornerRadius: 0.006 * S, bevelSegments: 1
  }));
  const batCrest = markNamedPart(makeMesh('sarcophagus_bat_crest', batCrestGeo, matBrass));
  batCrest.position.set(0, L.lidH + L.archH + 0.018 * S, L.baseD * 0.5);
  lidOffset.add(batCrest);
  batCrestGeo.dispose();

  const crestGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.038 * S, 0)));
  const crestGem = makeMesh('sarcophagus_crest_gem', crestGemGeo, matRune, false);
  crestGem.position.set(0, L.lidH + L.archH + 0.042 * S, L.baseD * 0.5);
  crestGem.scale.set(1.15, 0.65, 1.45);
  lidOffset.add(crestGem);
  crestGemGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.105 * S, 0.028 * S, 0.008 * S, 1, 2.8));
  const hasp = makeMesh('sarcophagus_lid_hasp', haspGeo, matBrass);
  hasp.position.set(0, -0.010 * S, L.baseD + 0.024 * S);
  lidOffset.add(hasp);
  haspGeo.dispose();

  // ---- 5. Toggleable Twin Gothic Wrought-Iron Corner Candelabras (Outside Lid Sweep Arc) ----
  if (L.hasCornerCandelabra) {
    const wingBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, L.plinthLowerH + 0.018 * S, 0.24 * S, 0.014 * S, 2, L.smoothK));
    const stemGeo = makeLatheProfile([
      [0, 0], [0.088 * S, 0], [0.072 * S, 0.028 * S], [0.032 * S, 0.065 * S],
      [0.018 * S, 0.34 * S], [0.034 * S, 0.39 * S], [0.016 * S, 0.44 * S],
      [0.018 * S, 0.64 * S], [0.062 * S, 0.67 * S], [0.056 * S, 0.688 * S], [0, 0.682 * S]
    ], 12, null, 38);
    const cupGeo = makeLatheProfile([
      [0, 0], [0.044 * S, 0], [0.048 * S, 0.018 * S], [0.036 * S, 0.018 * S], [0, 0.012 * S]
    ], 10, null, 38);
    const flameGeo = makeLatheProfile([
      [0, 0], [0.014 * S, 0.016 * S], [0.011 * S, 0.042 * S], [0, 0.068 * S]
    ], 8, null, 45);

    const candX = L.baseW * 0.5 + 0.18 * S;
    const candZ = 0.14 * S;

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const wingPad = makeMesh(`sarcophagus_candelabra_pad_${sideTag}`, wingBaseGeo, matStoneTrim);
      wingPad.position.set(sx * candX, (L.plinthLowerH + 0.018 * S) * 0.5, candZ);
      animGroup.add(wingPad);

      const stemY0 = L.plinthLowerH + 0.010 * S;
      const stem = markNamedPart(makeMesh(`sarcophagus_candelabra_${sideTag}`, stemGeo, matIron));
      stem.position.set(sx * candX, stemY0, candZ);
      animGroup.add(stem);

      // Center candle + twin scrolled branch arms
      const branchOffsets = [
        { dx: 0, dy: 0.682 * S, dz: 0, ch: 0.155 * S, rC: 0.022 * S },
        { dx: 0, dy: 0.605 * S, dz: 0.105 * S, ch: 0.115 * S, rC: 0.019 * S },
        { dx: 0, dy: 0.605 * S, dz: -0.105 * S, ch: 0.125 * S, rC: 0.019 * S }
      ];

      for (const [bIdx, br] of branchOffsets.entries()) {
        if (br.dz !== 0) {
          const armGeo = makeTaperedTube([
            [sx * candX, stemY0 + 0.54 * S, candZ],
            [sx * candX, stemY0 + 0.525 * S, candZ + br.dz * 0.62],
            [sx * candX, stemY0 + br.dy + 0.004 * S, candZ + br.dz]
          ], [0.011 * S, 0.009 * S, 0.008 * S], 8, 6, { capEnds: true });
          const arm = makeMesh(`sarcophagus_cand_arm_${sideTag}_${bIdx}`, armGeo, matIron);
          animGroup.add(arm);
          armGeo.dispose();

          const cup = makeMesh(`sarcophagus_cand_cup_${sideTag}_${bIdx}`, cupGeo, matBrass);
          cup.position.set(sx * candX, stemY0 + br.dy, candZ + br.dz);
          animGroup.add(cup);
        }

        const cGeo = makeLatheProfile([
          [0, 0], [br.rC, 0], [br.rC * 0.96, br.ch * 0.85], [br.rC * 0.82, br.ch], [0, br.ch - 0.008 * S]
        ], 10, null, 40);
        const candle = makeMesh(`sarcophagus_candle_${sideTag}_${bIdx + 1}`, cGeo, matWax);
        candle.position.set(sx * candX, stemY0 + br.dy + 0.008 * S, candZ + br.dz);
        candle.rotation.set((rand() - 0.5) * 0.05, 0, (rand() - 0.5) * 0.05);
        animGroup.add(candle);
        cGeo.dispose();

        const flame = makeMesh(`sarcophagus_flame_${sideTag}_${bIdx + 1}`, flameGeo, matFlame, false);
        flame.position.set(sx * candX, stemY0 + br.dy + br.ch + 0.006 * S, candZ + br.dz);
        animGroup.add(flame);
      }
    }
    wingBaseGeo.dispose();
    stemGeo.dispose();
    cupGeo.dispose();
    flameGeo.dispose();
  }

  // ---- 6. Sockets & Analytical Colliders ----
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + mattressH + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-innerW * 0.26, L.cavityFloorY + mattressH + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_2', animGroup, [innerW * 0.26, L.cavityFloorY + mattressH + 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.archH + 0.048 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_sarcophagus_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_sarcophagus_lid',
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