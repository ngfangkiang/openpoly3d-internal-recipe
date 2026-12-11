// Asset: arena_axe_rack | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism (hinged iron locking crossbar)
// Features: A-frame timber & forged-iron stand, 2-4 sculpted battle axes, heraldic crest, whetstone shelf

export const meta = {
  id: 'arena_axe_rack',
  name: 'Arena Axe Rack',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'weapon_storage', 'hinged_lock_bar', 'customizable_colorway'],
  sceneTags: ['arena', 'gladiator', 'dungeon', 'weapon_rack', 'axe', 'armory', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    slot_1: 'Primary weapon cradle slot 1 for melee axes or polearms',
    slot_2: 'Weapon cradle slot 2 for melee axes or polearms',
    slot_3: 'Weapon cradle slot 3 for melee axes or polearms',
    slot_4: 'Weapon cradle slot 4 for melee axes or polearms',
    interior_socket: 'Recessed base timber trough for whetstones, oil flasks, or small pickups',
    top_stack: 'Top center of upper beam for banners, lanterns, or arena trophies'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'gladiator_oak',
      options: ['gladiator_oak', 'iron_colosseum', 'nordic_ash']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.28,
      min: 0.96,
      max: 1.64,
      step: 0.04
    },
    axeCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasShieldCrest: {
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
      label: 'Gladiator Oak Rack',
      values: { colorway: 'gladiator_oak', accentColor: '', rackWidth: 1.28, axeCount: 3, hasShieldCrest: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Field Rack',
      values: { colorway: 'nordic_ash', accentColor: '', rackWidth: 0.96, axeCount: 2, hasShieldCrest: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Colosseum Armory',
      values: { colorway: 'iron_colosseum', accentColor: '', rackWidth: 1.64, axeCount: 4, hasShieldCrest: true, openAmount: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Torchlit Arena Rack',
      values: { colorway: 'iron_colosseum', accentColor: '#FF9E2C', rackWidth: 1.32, axeCount: 3, hasShieldCrest: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Nordic Four-Axe Stand',
      values: { colorway: 'nordic_ash', accentColor: '#00E5FF', rackWidth: 1.44, axeCount: 4, hasShieldCrest: false, openAmount: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'arena_gladiator_shield_stand',
    'forged_battle_axe',
    'arena_wall_brazier',
    'gladiator_armor_mannequin'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, wrapRibbonOnSurface,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['gladiator_oak', 'iron_colosseum', 'nordic_ash'], 'gladiator_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackWidth = clamp(options.rackWidth, 0.96, 1.64, 1.28);
  const axeCount = clampInt(options.axeCount, 2, 4, 3);
  const hasShieldCrest = options.hasShieldCrest !== undefined ? Boolean(options.hasShieldCrest) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, rackWidth, axeCount, hasShieldCrest, openAmount, nightMode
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
    gladiator_oak:  { wood: '#8E5C34', darkWood: '#5B3A20', iron: '#3A414A', steel: '#B8C4D0', brass: '#D4A24C', leather: '#5A3A22', stone: '#7A828E', ember: '#FF9E2C' },
    iron_colosseum: { wood: '#5E4636', darkWood: '#3D2B20', iron: '#2F3540', steel: '#C2CDD8', brass: '#C9963E', leather: '#472E1C', stone: '#68707C', ember: '#FF3B6B' },
    nordic_ash:     { wood: '#A37B52', darkWood: '#6A4B2E', iron: '#434C58', steel: '#C8D3DE', brass: '#DCA94F', leather: '#634127', stone: '#848C96', ember: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.gladiator_oak;
  const emberHex = resolveHex(accentColor, pal.ember);

  const footW = 0.11;
  const footH = 0.105;
  const footD = 0.72;
  const postW = 0.095;
  const postD = 0.095;
  const postH = 1.22;
  const postX = rackWidth * 0.5 - footW * 0.52;
  const innerSpan = Math.max(0.56, postX * 2 - postW);
  const trayW = innerSpan + 0.03;
  const trayH = 0.10;
  const trayD = 0.30;
  const trayY = 0.055;
  const trayFloorY = trayY + 0.032;
  const upperBeamY = 0.94;
  const lowerBeamY = 0.36;
  const lockBarY = 0.68;
  const lockBarZ = 0.175;
  const axeBaseZ = 0.05;
  const axeTopZ = 0.105;
  const rHaft = 0.022;
  const rRivet = 0.011;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.38);

  const L = strictLayout({
    rackWidth, axeCount, footW, footH, footD, postW, postD, postH,
    postX, innerSpan, trayW, trayH, trayD, trayY, trayFloorY,
    upperBeamY, lowerBeamY, lockBarY, lockBarZ, axeBaseZ, axeTopZ,
    rHaft, rRivet, smooth
  });

  const matWood = makeMat('mat_rack_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matDarkWood = makeMat('mat_rack_dark_wood', 'wood_natural', {
    color: pal.darkWood, roughness: 0.72, metalness: 0.03, microTexture: true, microKind: 'wood', weathering: 'subtle'
  });
  const matIron = makeMat('mat_rack_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86, weathering: 'subtle'
  });
  const matSteel = makeMat('mat_rack_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_rack_brass', 'secondary_trim', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLeather = makeMat('mat_rack_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.82, metalness: 0.02, microTexture: true, microKind: 'leather'
  });
  const matStone = makeMat('mat_rack_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'stone'
  });
  const matEmber = makeMat('mat_rack_ember', 'emissive_core', {
    color: emberHex, roughness: 0.12, metalness: 0.14,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.40 : 0.18,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.18,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.gladiator_oak;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
    if (matByName.mat_rack_dark_wood) matByName.mat_rack_dark_wood.color.set(p.darkWood);
    if (matByName.mat_rack_iron) matByName.mat_rack_iron.color.set(p.iron);
    if (matByName.mat_rack_steel) matByName.mat_rack_steel.color.set(p.steel);
    if (matByName.mat_rack_brass) matByName.mat_rack_brass.color.set(p.brass);
    if (matByName.mat_rack_leather) matByName.mat_rack_leather.color.set(p.leather);
    if (matByName.mat_rack_stone) matByName.mat_rack_stone.color.set(p.stone);
    if (matByName.mat_rack_ember) {
      matByName.mat_rack_ember.color.set(eHex);
      setDayEmissive(matByName.mat_rack_ember, eHex, 0.18);
      setNightEmissive(matByName.mat_rack_ember, eHex, 1.40);
    }
  });

  // 1. Primary A-Frame Sled Feet, Recessed Base Trough & Uprights
  const sledPts = [
    [-L.footD * 0.5, 0],
    [L.footD * 0.5, 0],
    [L.footD * 0.45, L.footH * 0.58],
    [L.footD * 0.24, L.footH],
    [-L.footD * 0.28, L.footH],
    [-L.footD * 0.46, L.footH * 0.58]
  ];
  const sledGeo = makeBeveledExtrude(sledPts, L.footW, 0.011, {
    axis: 'x', cornerRadius: 0.014, bevelSegments: 2
  });
  const toeCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.footW + 0.014, L.footH * 0.56, 0.085, 0.010, 2, L.smooth));
  const postGeo = makeRoundedBox(L.postW, L.postH, L.postD, 0.015, 2, L.smooth, 0.92);
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.022, 0.068, L.postD + 0.022, 0.010, 2, L.smooth));
  const finialGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.044, 0)));
  const finialGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.020, 0)));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.postX;

    const sled = markNamedPart(makeMesh(`rack_sled_${tag}`, sledGeo, matDarkWood));
    sled.position.set(px, 0, 0);
    animGroup.add(sled);

    for (const sz of [-1, 1]) {
      const cap = makeMesh(`rack_toecap_${tag}_${sz > 0 ? 'f' : 'b'}`, toeCapGeo, matIron);
      cap.position.set(px, L.footH * 0.29, sz * (L.footD * 0.5 - 0.044));
      animGroup.add(cap);

      const capRiv = makeMesh(`rack_toerivet_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      capRiv.position.set(px + sx * (L.footW * 0.5 + 0.008), L.footH * 0.34, sz * (L.footD * 0.5 - 0.044));
      animGroup.add(capRiv);
    }

    const post = markNamedPart(makeMesh(`rack_post_${tag}`, postGeo, matWood));
    post.position.set(px, L.footH * 0.72 + L.postH * 0.5, -0.02);
    animGroup.add(post);

    for (const cy of [L.footH + 0.05, L.upperBeamY, L.footH * 0.72 + L.postH - 0.045]) {
      const col = makeMesh(`rack_collar_${tag}_${Math.round(cy * 100)}`, collarGeo, matIron);
      col.position.set(px, cy, -0.02);
      animGroup.add(col);
    }

    const finial = makeMesh(`rack_finial_${tag}`, finialGeo, matBrass);
    finial.scale.set(0.95, 1.35, 0.95);
    finial.position.set(px, L.footH * 0.72 + L.postH + 0.036, -0.02);
    animGroup.add(finial);

    const fGem = makeMesh(`rack_finial_gem_${tag}`, finialGemGeo, matEmber, false);
    fGem.position.set(px, L.footH * 0.72 + L.postH + 0.098, -0.02);
    animGroup.add(fGem);

    // Rear diagonal buttress strut & front short knee gusset
    makeStrutBetween(
      `rack_rear_brace_${tag}`,
      [px, L.footH * 0.65, -L.footD * 0.38],
      [px, L.upperBeamY - 0.04, -0.02],
      [0.034, 0.030],
      matDarkWood,
      { embed: 0.022, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      `rack_front_gusset_${tag}`,
      [px, L.footH * 0.65, L.footD * 0.36],
      [px, L.lowerBeamY + 0.02, 0.01],
      [0.028, 0.024],
      matIron,
      { embed: 0.020, radialSeg: 8, parent: animGroup }
    );
  }
  sledGeo.dispose(); toeCapGeo.dispose(); postGeo.dispose();
  collarGeo.dispose(); finialGeo.dispose(); finialGemGeo.dispose();

  // Recessed base timber trough for axe butts
  const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.034, L.trayH * 0.68, 0.010, { upAxis: '+y' });
  const trayMesh = markNamedPart(makeMesh('rack_base_tray', trayGeo, matWood));
  trayMesh.position.set(0, L.trayY + L.trayH * 0.5, L.axeBaseZ);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const trayRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.trayW + 0.012, 0.028, 0.018, 0.006, 2, L.smooth));
  for (const sz of [-1, 1]) {
    const rim = makeMesh(`rack_tray_rim_${sz > 0 ? 'f' : 'b'}`, trayRimGeo, matIron);
    rim.position.set(0, L.trayY + L.trayH - 0.018, L.axeBaseZ + sz * (L.trayD * 0.5 + 0.004));
    animGroup.add(rim);
  }
  trayRimGeo.dispose();

  // Upper & lower horizontal crossbeams + rear structural X-bracing (back_34 detail)
  const upperBeamGeo = makeRoundedBox(L.innerSpan + 0.06, 0.13, 0.088, 0.014, 2, L.smooth, 0.96);
  const upperBeam = markNamedPart(makeMesh('rack_upper_beam', upperBeamGeo, matWood));
  upperBeam.position.set(0, L.upperBeamY, -0.015);
  animGroup.add(upperBeam);
  upperBeamGeo.dispose();

  const lowerBeamGeo = makeRoundedBox(L.innerSpan + 0.06, 0.095, 0.072, 0.012, 2, L.smooth);
  const lowerBeam = markNamedPart(makeMesh('rack_lower_beam', lowerBeamGeo, matDarkWood));
  lowerBeam.position.set(0, L.lowerBeamY, -0.025);
  animGroup.add(lowerBeam);
  lowerBeamGeo.dispose();

  // Rear iron X-straps & center boss for crisp back_34 silhouette
  makeStrutBetween(
    'rack_back_x_1',
    [-L.postX + 0.04, L.lowerBeamY, -0.068],
    [L.postX - 0.04, L.upperBeamY, -0.068],
    0.013, matIron, { embed: 0.015, radialSeg: 6, parent: animGroup }
  );
  makeStrutBetween(
    'rack_back_x_2',
    [L.postX - 0.04, L.lowerBeamY, -0.068],
    [-L.postX + 0.04, L.upperBeamY, -0.068],
    0.013, matIron, { embed: 0.015, radialSeg: 6, parent: animGroup }
  );
  const backBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.11, 0.026, 0.012, 2, L.smooth));
  const backBoss = makeMesh('rack_back_boss', backBossGeo, matIron);
  backBoss.position.set(0, (L.lowerBeamY + L.upperBeamY) * 0.5, -0.072);
  animGroup.add(backBoss);
  backBossGeo.dispose();

  const backBossRiv = makeMesh('rack_back_boss_rivet', rivetGeo, matBrass);
  backBossRiv.position.set(0, (L.lowerBeamY + L.upperBeamY) * 0.5, -0.088);
  animGroup.add(backBossRiv);

  // Iron strap brackets & 1.5x brass rivets on crossbeam joints
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.145, 0.104, 0.008, 2, L.smooth));
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const sxPos = sx * (L.postX - L.postW * 0.68);
    const strap = makeMesh(`rack_beam_strap_${tag}`, strapGeo, matIron);
    strap.position.set(sxPos, L.upperBeamY, -0.015);
    animGroup.add(strap);

    for (const sz of [-1, 1]) {
      for (const ry of [-0.036, 0.036]) {
        const riv = makeMesh(`rack_strap_riv_${tag}_${sz > 0 ? 'f' : 'b'}_${ry > 0 ? 't' : 'b'}`, rivetGeo, matBrass);
        riv.position.set(sxPos, L.upperBeamY + ry, -0.015 + sz * 0.055);
        animGroup.add(riv);
      }
    }
  }
  strapGeo.dispose();

  // 2. Sculpted Battle Axes & Forged Iron Y-Cradles (axeCount = 2..4)
  const doubleBitPts = [
    [-0.145, 0.115], [-0.065, 0.055], [0.065, 0.055], [0.145, 0.115],
    [0.165, 0.045], [0.165, -0.045], [0.145, -0.115],
    [0.065, -0.055], [-0.065, -0.055], [-0.145, -0.115],
    [-0.165, -0.045], [-0.165, 0.045]
  ];
  const doubleBitGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(doubleBitPts, 0.028, 0.009, {
    axis: 'z', cornerRadius: 0.010, bevelSegments: 2
  }));

  const beardedPts = [
    [-0.055, 0.062], [0.045, 0.068], [0.145, 0.105], [0.158, 0.015],
    [0.132, -0.115], [0.055, -0.125], [0.032, -0.042], [-0.055, -0.048],
    [-0.082, -0.025], [-0.082, 0.035]
  ];
  const beardedGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(beardedPts, 0.026, 0.008, {
    axis: 'z', cornerRadius: 0.010, bevelSegments: 2
  }));

  const cradleBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082, 0.076, 0.024, 0.008, 2, L.smooth));
  const cradleProngGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022, 0.038, 0.095, 0.006, 2, L.smooth));
  const cradlePadGeo = makeRoundedBox(0.056, 0.044, 0.018, 0.005, 2, L.smooth);
  const axeCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064, 0.095, 0.062, 0.010, 2, L.smooth));
  const pommelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056, 0.052, 0.056, 0.012, 2, L.smooth));

  const usableSpan = L.innerSpan - 0.16;
  for (let i = 0; i < L.axeCount; i++) {
    const slotNum = i + 1;
    const u = L.axeCount === 1 ? 0.5 : i / (L.axeCount - 1);
    const sx = -usableSpan * 0.5 + u * usableSpan;
    const isDoubleBit = (L.axeCount % 2 === 1 && i === Math.floor(L.axeCount / 2)) || (L.axeCount === 4 && (i === 1 || i === 2));

    // Iron Y-cradle hook mounted on upper beam
    const cradleBase = makeMesh(`rack_cradle_base_${slotNum}`, cradleBackGeo, matIron);
    cradleBase.position.set(sx, L.upperBeamY, 0.032);
    animGroup.add(cradleBase);

    const pad = makeMesh(`rack_cradle_pad_${slotNum}`, cradlePadGeo, matLeather);
    pad.position.set(sx, L.upperBeamY, 0.048);
    animGroup.add(pad);

    for (const ps of [-1, 1]) {
      const prong = makeMesh(`rack_cradle_prong_${slotNum}_${ps > 0 ? 'l' : 'r'}`, cradleProngGeo, matIron);
      prong.position.set(sx + ps * 0.034, L.upperBeamY - 0.006, 0.082);
      animGroup.add(prong);
    }

    // Battle axe assembly resting cleanly from base trough through Y-cradle
    const axeGrp = makeGroup(`arena_axe_${slotNum}`);
    const tiltYaw = (rand() - 0.5) * 0.07;
    const tiltRoll = (rand() - 0.5) * 0.035;
    axeGrp.position.set(sx, L.trayFloorY + 0.022, L.axeBaseZ + 0.032);
    axeGrp.rotation.set(-0.045, tiltYaw, tiltRoll);
    animGroup.add(axeGrp);

    const haftLen = isDoubleBit ? 1.08 : 1.00;
    const haftPts = [
      [0, 0, 0],
      [0, haftLen * 0.35, 0.008],
      [0, haftLen * 0.72, -0.004],
      [0, haftLen, 0]
    ];
    const haftGeo = makeTaperedTube(haftPts, [L.rHaft * 1.12, L.rHaft, L.rHaft * 0.96, L.rHaft * 1.08], 14, 10);
    const haftMesh = markNamedPart(makeMesh(`axe_haft_${slotNum}`, haftGeo, matDarkWood));
    axeGrp.add(haftMesh);
    haftGeo.dispose();

    const wrapGeo = wrapRibbonOnSurface(L.rHaft + 0.003, 0.14, 0.44, {
      turns: 5, samples: 36, thickness: 0.006, width: 0.026, embed: 0.002, profile: 'strap'
    });
    const wrapMesh = makeMesh(`axe_grip_${slotNum}`, wrapGeo, matLeather);
    axeGrp.add(wrapMesh);
    wrapGeo.dispose();

    const pommel = makeMesh(`axe_pommel_${slotNum}`, pommelGeo, matBrass);
    pommel.position.set(0, 0.015, 0);
    axeGrp.add(pommel);

    const headY = haftLen - 0.11;
    const collar = makeMesh(`axe_collar_${slotNum}`, axeCollarGeo, matIron);
    collar.position.set(0, headY, 0);
    axeGrp.add(collar);

    const bladeMesh = markNamedPart(makeMesh(`axe_blade_${slotNum}`, isDoubleBit ? doubleBitGeo : beardedGeo, matSteel));
    bladeMesh.position.set(0, headY, 0);
    if (!isDoubleBit && i < L.axeCount * 0.5) {
      bladeMesh.rotation.y = Math.PI;
    }
    axeGrp.add(bladeMesh);

    const cheekRiv = makeMesh(`axe_cheek_riv_${slotNum}`, rivetGeo, matBrass);
    cheekRiv.position.set(0, headY, 0.032);
    axeGrp.add(cheekRiv);

    addSocket(`slot_${slotNum}`, animGroup, [sx, L.upperBeamY, L.axeTopZ], [0, 0, 0], {
      accepts: ['weapon_melee', 'tool']
    });
  }
  doubleBitGeo.dispose(); beardedGeo.dispose(); cradleBackGeo.dispose();
  cradleProngGeo.dispose(); cradlePadGeo.dispose(); axeCollarGeo.dispose(); pommelGeo.dispose();

  // 3. Hinged Iron Security Locking Crossbar (hinge_mechanism: lever_pivot)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.postX, L.lockBarY, L.lockBarZ], {
    role: 'lock_bar_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [0, 0, -openAmount * 1.35] });

  // Hinge bracket bridging left post (+X) to leverPivot
  makeStrutBetween(
    'rack_hinge_arm_l',
    [L.postX, L.lockBarY, 0.02],
    [L.postX, L.lockBarY, L.lockBarZ],
    0.024, matIron, { embed: 0.016, radialSeg: 8, parent: animGroup }
  );
  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.088, 0.064, 0.012, 2, L.smooth));
  const hingeKnuckle = makeMesh('rack_hinge_knuckle', hingeKnuckleGeo, matBrass);
  hingeKnuckle.position.set(0, 0, 0);
  leverOffset.add(hingeKnuckle);
  hingeKnuckleGeo.dispose();

  const barLen = L.postX * 2 + 0.06;
  const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(barLen, 0.046, 0.034, 0.009, 2, L.smooth));
  const barMesh = markNamedPart(makeMesh('rack_lock_bar', barGeo, matIron));
  barMesh.position.set(-barLen * 0.5 + 0.03, 0, 0);
  leverOffset.add(barMesh);
  barGeo.dispose();

  const handleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11, 0.066, 0.056, 0.012, 2, L.smooth));
  const handleMesh = makeMesh('rack_lock_handle', handleGeo, matBrass);
  handleMesh.position.set(-L.postX * 2 - 0.035, 0, 0.016);
  leverOffset.add(handleMesh);
  handleGeo.dispose();

  const lockGem = makeMesh('rack_lock_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.019, 0))), matEmber, false);
  lockGem.position.set(-L.postX * 2 - 0.035, 0, 0.048);
  leverOffset.add(lockGem);

  // Right-side catch staple & heavy brass arena padlock on -X upright
  makeStrutBetween(
    'rack_catch_arm_r',
    [-L.postX, L.lockBarY, 0.02],
    [-L.postX, L.lockBarY, L.lockBarZ - 0.026],
    0.022, matIron, { embed: 0.016, radialSeg: 8, parent: animGroup }
  );
  const catchPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.066, 0.11, 0.046, 0.010, 2, L.smooth));
  const catchPlate = makeMesh('rack_catch_plate', catchPlateGeo, matIron);
  catchPlate.position.set(-L.postX, L.lockBarY, L.lockBarZ - 0.036);
  animGroup.add(catchPlate);
  catchPlateGeo.dispose();

  const padlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062, 0.072, 0.038, 0.010, 2, L.smooth));
  const padlock = markNamedPart(makeMesh('rack_padlock', padlockGeo, matBrass));
  padlock.position.set(-L.postX - 0.012, L.lockBarY - 0.078, L.lockBarZ - 0.012);
  animGroup.add(padlock);
  padlockGeo.dispose();

  // 4. Optional Arena Heraldic Crest Shield & Side Whetstone Shelf (hasShieldCrest)
  if (hasShieldCrest) {
    const crestPts = [
      [-0.155, 0.145], [0.155, 0.145], [0.145, -0.025], [0.095, -0.115],
      [0, -0.175], [-0.095, -0.115], [-0.145, -0.025]
    ];
    const crestGeo = makeBeveledExtrude(crestPts, 0.042, 0.010, {
      axis: 'z', cornerRadius: 0.014, bevelSegments: 2
    });
    const crestMesh = markNamedPart(makeMesh('rack_arena_crest', crestGeo, matDarkWood));
    crestMesh.position.set(0, L.upperBeamY + 0.24, -0.015);
    animGroup.add(crestMesh);
    crestGeo.dispose();

    // Mounting stanchions bridging upper beam to crest shield
    for (const cx of [-0.085, 0.085]) {
      makeStrutBetween(
        `rack_crest_strut_${cx > 0 ? 'l' : 'r'}`,
        [cx, L.upperBeamY + 0.04, -0.015],
        [cx, L.upperBeamY + 0.15, -0.015],
        0.018, matIron, { embed: 0.018, radialSeg: 8, parent: animGroup }
      );
    }

    const crestRimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.024, 0.008, {
      axis: 'z', cornerRadius: 0.014, bevelSegments: 2
    }));
    const crestRim = makeMesh('rack_crest_rim', crestRimGeo, matBrass);
    crestRim.scale.set(1.07, 1.07, 0.82);
    crestRim.position.set(0, L.upperBeamY + 0.24, -0.026);
    animGroup.add(crestRim);
    crestRimGeo.dispose();

    // Arena emblem decal on front face of crest
    const matCrestDecal = makeCanvasDecal('mat_arena_crest_decal', (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.fillStyle = '#3B2314';
      ctx2d.fillRect(14, 14, w - 28, h - 28);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(18, 18, w - 36, h - 36);
      ctx2d.strokeStyle = '#E6B84C';
      ctx2d.lineWidth = 14;
      ctx2d.beginPath();
      ctx2d.moveTo(58, 58); ctx2d.lineTo(w - 58, h - 78);
      ctx2d.moveTo(w - 58, 58); ctx2d.lineTo(58, h - 78);
      ctx2d.stroke();
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('ARENA', w * 0.5, h - 36, w - 56);
    }, { width: 256, height: 256, roughness: 0.36, metalness: 0.22 });
    mountSurfaceDecal('rack_crest_emblem', crestMesh, matCrestDecal, [0.22, 0.22], {
      face: '+z',
      offsetUV: [0, 0.01],
      surfaceOffset: 0.0045,
      parent: animGroup
    });

    const crestGem = makeMesh('rack_crest_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032, 0))), matEmber, false);
    crestGem.position.set(0, L.upperBeamY + 0.385, 0.012);
    animGroup.add(crestGem);

    // Asymmetric side whetstone shelf on -X upright
    const shelfW = 0.16;
    const shelfY = L.lowerBeamY + 0.05;
    const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(shelfW, 0.032, 0.20, 0.007, 2, L.smooth));
    const shelfMesh = markNamedPart(makeMesh('rack_whetstone_shelf', shelfGeo, matIron));
    shelfMesh.position.set(-L.postX - L.postW * 0.5 - shelfW * 0.44, shelfY, -0.02);
    animGroup.add(shelfMesh);
    shelfGeo.dispose();

    makeStrutBetween(
      'rack_shelf_brace',
      [-L.postX - 0.02, shelfY - 0.13, -0.02],
      [-L.postX - L.postW * 0.5 - shelfW * 0.72, shelfY - 0.005, -0.02],
      0.014, matIron, { embed: 0.015, radialSeg: 6, parent: animGroup }
    );

    const whetGeo = makeRoundedBox(0.11, 0.052, 0.15, 0.010, 2, 2.2);
    const whetMesh = markNamedPart(makeMesh('rack_whetstone', whetGeo, matStone));
    whetMesh.position.set(-L.postX - L.postW * 0.5 - shelfW * 0.44, shelfY + 0.036, -0.02);
    whetMesh.rotation.y = 0.08;
    animGroup.add(whetMesh);
    whetGeo.dispose();
  }

  rivetGeo.dispose();

  // 5. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.trayFloorY + 0.03, L.axeBaseZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, hasShieldCrest ? L.upperBeamY + 0.42 : L.upperBeamY + 0.075, -0.015], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_rack_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(leverOffset, {
    name: 'col_lock_bar',
    type: 'box',
    parentNode: leverOffset,
    layer: 'mechanism'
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