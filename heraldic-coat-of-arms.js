// Asset: heraldic_coat_of_arms | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Wall-mounted royal heraldic coat of arms with beveled heater shield, crossed broadswords, interchangeable crest, and motto scroll.
// Archetype: interactive_prop | Rig: static_diorama | Pivot: wall-back

export const meta = {
  id: 'heraldic_coat_of_arms',
  name: 'Heraldic Coat of Arms',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'decorative_heraldry', 'customizable_colorway', 'night_accent_glow'],
  sceneTags: ['dungeon', 'medieval', 'coat_of_arms', 'heraldry', 'shield', 'wall_plaque', 'castle', 'royal'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear mounting cleat anchor on wall surface facing -Z',
    top_stack: 'Top crest mount for status VFX or banner attachments',
    slot_1: 'Front shield centerpiece socket for magical seal or emblem VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_crimson',
      options: ['royal_crimson', 'azure_paladin', 'emerald_warden', 'obsidian_house']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    shieldWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.58,
      max: 1.04,
      step: 0.04
    },
    crestStyle: {
      type: 'select',
      group: 'structure',
      default: 'royal_crown',
      options: ['royal_crown', 'knight_helm', 'none']
    },
    hasCrossedSwords: {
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
      min: 0.7,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Crimson Arms',
      values: {
        colorway: 'royal_crimson',
        accentColor: '',
        shieldWidth: 0.78,
        crestStyle: 'royal_crown',
        hasCrossedSwords: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Squire Shield',
      values: {
        colorway: 'azure_paladin',
        accentColor: '',
        shieldWidth: 0.58,
        crestStyle: 'none',
        hasCrossedSwords: false,
        nightMode: false,
        scale: 0.75
      }
    },
    grand_max: {
      label: 'Grand Sovereign Crest',
      values: {
        colorway: 'royal_crimson',
        accentColor: '#FFCA3A',
        shieldWidth: 1.04,
        crestStyle: 'royal_crown',
        hasCrossedSwords: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Arcane Obsidian Keep',
      values: {
        colorway: 'obsidian_house',
        accentColor: '#00E5FF',
        shieldWidth: 0.82,
        crestStyle: 'knight_helm',
        hasCrossedSwords: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Warden Tournament Helm',
      values: {
        colorway: 'emerald_warden',
        accentColor: '#FF9E2C',
        shieldWidth: 0.74,
        crestStyle: 'knight_helm',
        hasCrossedSwords: false,
        nightMode: false,
        scale: 0.95
      }
    }
  },
  relatedAssets: [
    'castle_wall_banner',
    'medieval_torch_sconce',
    'ceremonial_weapon_rack',
    'royal_throne_chair'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_crimson', 'azure_paladin', 'emerald_warden', 'obsidian_house'], 'royal_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shieldWidth = clamp(options.shieldWidth, 0.58, 1.04, 0.78);
  const crestStyle = pick(options.crestStyle, ['royal_crown', 'knight_helm', 'none'], 'royal_crown');
  const hasCrossedSwords = options.hasCrossedSwords !== undefined ? Boolean(options.hasCrossedSwords) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, shieldWidth, crestStyle, hasCrossedSwords, nightMode, scale: scaleVal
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
    royal_crimson: {
      wood: '#6E4528',
      shieldMain: '#A62838',
      shieldAlt: '#24457A',
      velvet: '#7D1D2B',
      gold: '#D8A648',
      steel: '#B9C5D2',
      iron: '#3B424D',
      leather: '#52341E',
      parchment: '#EFE3C8',
      gem: '#FF3B6B',
      motto: 'HONOR ET FIDES'
    },
    azure_paladin: {
      wood: '#7A5132',
      shieldMain: '#2858A8',
      shieldAlt: '#EEF3F9',
      velvet: '#1E3F7A',
      gold: '#DFB354',
      steel: '#C4D0DC',
      iron: '#3D4654',
      leather: '#4E3622',
      parchment: '#F2E9D5',
      gem: '#38B6FF',
      motto: 'LUX IN TENEBRIS'
    },
    emerald_warden: {
      wood: '#64442A',
      shieldMain: '#2E6F46',
      shieldAlt: '#C9963B',
      velvet: '#214F34',
      gold: '#CFA046',
      steel: '#B4C0CA',
      iron: '#384048',
      leather: '#4B321C',
      parchment: '#EAE0C6',
      gem: '#FF9E2C',
      motto: 'CUSTOS REGNI'
    },
    obsidian_house: {
      wood: '#3E322C',
      shieldMain: '#2B303A',
      shieldAlt: '#6A2E52',
      velvet: '#3F1F36',
      gold: '#C4A86B',
      steel: '#9DAAB8',
      iron: '#262B34',
      leather: '#352720',
      parchment: '#DDD4C2',
      gem: '#00E5FF',
      motto: 'NOCTE INVICTUS'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_crimson;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const shieldW = shieldWidth * S;
  const shieldH = shieldW * 1.18;
  const plaqueW = shieldW * 1.24;
  const plaqueH = shieldH * 1.22;
  const plaqueD = 0.044 * S;
  const cleatD = 0.016 * S;
  const plaqueBackZ = cleatD * 0.5;
  const plaqueCenterZ = plaqueBackZ + plaqueD * 0.5;
  const plaqueFrontZ = plaqueBackZ + plaqueD;
  const swordBaseZ = plaqueFrontZ + 0.020 * S;
  const shieldD = 0.046 * S;
  const shieldCenterZ = (hasCrossedSwords ? swordBaseZ + 0.032 * S : plaqueFrontZ + 0.016 * S) + shieldD * 0.5;
  const shieldFrontZ = shieldCenterZ + shieldD * 0.5;
  const centerY = 0.72 * S;
  const plaqueTopY = centerY + plaqueH * 0.5;
  const plaqueBotY = centerY - plaqueH * 0.5;
  const shieldTopY = centerY + shieldH * 0.5;
  const shieldBotY = centerY - shieldH * 0.5;
  const rRivet = 0.013 * S;
  const rGem = 0.028 * S;
  const rMantle = 0.017 * S;
  const rScroll = 0.024 * S;

  const L = strictLayout({
    S, shieldW, shieldH, plaqueW, plaqueH, plaqueD, cleatD,
    plaqueBackZ, plaqueCenterZ, plaqueFrontZ, swordBaseZ,
    shieldD, shieldCenterZ, shieldFrontZ,
    centerY, plaqueTopY, plaqueBotY, shieldTopY, shieldBotY,
    rRivet, rGem, rMantle, rScroll
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matWood = makeMat('mat_coa_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
  });
  const matShield = makeMat('mat_coa_shield', 'primary_surface', {
    color: pal.shieldMain, roughness: 0.44, metalness: 0.08, weathering: 'subtle'
  });
  const matVelvet = makeMat('mat_coa_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matGold = makeMat('mat_coa_gold', 'metal_hardware', {
    color: pal.gold, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, weathering: 'subtle'
  });
  const matSteel = makeMat('mat_coa_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_coa_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matLeather = makeMat('mat_coa_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather'
  });
  const matParchment = makeMat('mat_coa_parchment', 'secondary_trim', {
    color: pal.parchment, roughness: 0.80, metalness: 0.0, microKind: 'cloth'
  });
  const matGem = makeMat('mat_coa_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.16,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_crimson;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_coa_wood) matByName.mat_coa_wood.color.set(p.wood);
    if (matByName.mat_coa_shield) matByName.mat_coa_shield.color.set(p.shieldMain);
    if (matByName.mat_coa_velvet) matByName.mat_coa_velvet.color.set(p.velvet);
    if (matByName.mat_coa_gold) matByName.mat_coa_gold.color.set(p.gold);
    if (matByName.mat_coa_steel) matByName.mat_coa_steel.color.set(p.steel);
    if (matByName.mat_coa_iron) matByName.mat_coa_iron.color.set(p.iron);
    if (matByName.mat_coa_leather) matByName.mat_coa_leather.color.set(p.leather);
    if (matByName.mat_coa_parchment) matByName.mat_coa_parchment.color.set(p.parchment);
    if (matByName.mat_coa_gem) {
      matByName.mat_coa_gem.color.set(gHex);
      setDayEmissive(matByName.mat_coa_gem, gHex, 0.18);
      setNightEmissive(matByName.mat_coa_gem, gHex, 1.45);
    }
  });

  const makeHeaterPts = (w, h) => {
    const hw = w * 0.5;
    const hh = h * 0.5;
    return [
      [-hw * 0.96, hh],
      [0, hh * 1.03],
      [hw * 0.96, hh],
      [hw, hh * 0.42],
      [hw * 0.92, -hh * 0.14],
      [hw * 0.68, -hh * 0.58],
      [hw * 0.34, -hh * 0.86],
      [0, -hh],
      [-hw * 0.34, -hh * 0.86],
      [-hw * 0.68, -hh * 0.58],
      [-hw * 0.92, -hh * 0.14],
      [-hw, hh * 0.42]
    ];
  };

  // 1. Rear Wall Mounting Cleat & Iron Hang Brackets (detailed back_34 view)
  const cleatGeo = makeRoundedBox(L.plaqueW * 0.54, 0.08 * S, L.cleatD + 0.012 * S, 0.008 * S, 1, smoothVal);
  const cleatTop = markNamedPart(makeMesh('wall_cleat_top', cleatGeo, matWood));
  cleatTop.position.set(0, L.centerY + L.plaqueH * 0.24, L.cleatD * 0.5 + 0.004 * S);
  animGroup.add(cleatTop);

  const cleatBot = makeMesh('wall_cleat_bot', cleatGeo, matWood);
  cleatBot.position.set(0, L.centerY - L.plaqueH * 0.22, L.cleatD * 0.5 + 0.004 * S);
  animGroup.add(cleatBot);
  cleatGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.12 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const brk = makeMesh(`rear_iron_bracket_${sx > 0 ? 'l' : 'r'}`, bracketGeo, matIron);
    brk.position.set(sx * L.plaqueW * 0.22, L.centerY + L.plaqueH * 0.24, L.cleatD * 0.5 + 0.006 * S);
    animGroup.add(brk);
  }
  bracketGeo.dispose();

  // 2. Sculpted Gothic-Shield Oak Backing Plaque + Gilded Edge Trim
  const plaquePts = [
    [-L.plaqueW * 0.44, L.plaqueH * 0.48],
    [-L.plaqueW * 0.22, L.plaqueH * 0.50],
    [0, L.plaqueH * 0.54],
    [L.plaqueW * 0.22, L.plaqueH * 0.50],
    [L.plaqueW * 0.44, L.plaqueH * 0.48],
    [L.plaqueW * 0.50, L.plaqueH * 0.22],
    [L.plaqueW * 0.47, -L.plaqueH * 0.14],
    [L.plaqueW * 0.34, -L.plaqueH * 0.38],
    [0, -L.plaqueH * 0.52],
    [-L.plaqueW * 0.34, -L.plaqueH * 0.38],
    [-L.plaqueW * 0.47, -L.plaqueH * 0.14],
    [-L.plaqueW * 0.50, L.plaqueH * 0.22]
  ];
  const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(plaquePts, L.plaqueD, 0.012 * S, {
    axis: 'z', cornerRadius: 0.022 * S, bevelSegments: 2, smoothBevel: true
  }));
  const plaqueMesh = markNamedPart(makeMesh('oak_backing_plaque', plaqueGeo, matWood));
  plaqueMesh.position.set(0, L.centerY, L.plaqueCenterZ);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const plaqueRimOuter = plaquePts.map(([x, y]) => [x * 0.94, y * 0.94]);
  const plaqueRimInner = plaquePts.map(([x, y]) => [x * 0.87, y * 0.87]).reverse();
  const plaqueRimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(plaqueRimOuter, 0.016 * S, 0.004 * S, {
    axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 1, holes: [plaqueRimInner]
  }));
  const plaqueRim = markNamedPart(makeMesh('plaque_gilded_inlay', plaqueRimGeo, matGold));
  plaqueRim.position.set(0, L.centerY, L.plaqueFrontZ + 0.004 * S);
  animGroup.add(plaqueRim);
  plaqueRimGeo.dispose();

  // 3. Crossed Ceremonial Broadswords (Structure Knob)
  if (hasCrossedSwords) {
    const swordLen = L.shieldH * 1.24;
    const bladeLen = swordLen * 0.76;
    const gripLen = swordLen * 0.22;
    const bladePts = [
      [-0.038 * S, 0],
      [0.038 * S, 0],
      [0.032 * S, bladeLen * 0.78],
      [0, bladeLen],
      [-0.032 * S, bladeLen * 0.78]
    ];
    const bladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bladePts, 0.011 * S, 0.004 * S, {
      axis: 'z', bevelSegments: 2, smoothBevel: false
    }));
    const fullerGeo = makeRoundedBox(0.014 * S, bladeLen * 0.68, 0.015 * S, 0.003 * S, 1, 2.5);
    const guardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.145 * S, 0.016 * S],
      [-0.045 * S, 0.024 * S],
      [0.045 * S, 0.024 * S],
      [0.145 * S, 0.016 * S],
      [0.160 * S, -0.012 * S],
      [0.042 * S, -0.018 * S],
      [-0.042 * S, -0.018 * S],
      [-0.160 * S, -0.012 * S]
    ], 0.026 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }));
    const rGrip = 0.019 * S;
    const gripGeo = makeLatheProfile([
      [0, -gripLen],
      [rGrip * 0.95, -gripLen],
      [rGrip * 1.12, -gripLen * 0.52],
      [rGrip * 0.98, 0],
      [0, 0]
    ], lodSeg(12, 8));
    const pommelGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.032 * S, 0.026 * S, 0.006 * S, 1, 2.8));

    for (const [idx, sgn] of [[-1, -1], [1, 1]].entries()) {
      const swordGrp = new THREE.Group();
      swordGrp.name = `crossed_sword_${idx === 0 ? 'l' : 'r'}`;
      const zOff = L.swordBaseZ + idx * 0.018 * S;
      swordGrp.position.set(0, L.centerY + 0.02 * S, zOff);
      swordGrp.rotation.z = sgn * 0.64;
      animGroup.add(swordGrp);

      const blade = markNamedPart(makeMesh(`sword_blade_${idx + 1}`, bladeGeo, matSteel));
      blade.position.set(0, -bladeLen * 0.34, 0);
      swordGrp.add(blade);

      const fuller = makeMesh(`sword_fuller_${idx + 1}`, fullerGeo, matIron);
      fuller.position.set(0, bladeLen * 0.02, 0);
      swordGrp.add(fuller);

      const guard = markNamedPart(makeMesh(`sword_guard_${idx + 1}`, guardGeo, matGold));
      guard.position.set(0, -bladeLen * 0.34, 0);
      swordGrp.add(guard);

      const grip = makeMesh(`sword_grip_${idx + 1}`, gripGeo, matLeather);
      grip.position.set(0, -bladeLen * 0.35, 0);
      swordGrp.add(grip);

      const pommel = makeMesh(`sword_pommel_${idx + 1}`, pommelGeo, matGold);
      pommel.position.set(0, -bladeLen * 0.35 - gripLen - 0.018 * S, 0);
      swordGrp.add(pommel);

      const clampBracket = makeMesh(`sword_mount_clamp_${idx + 1}`, clampGeo, matIron);
      clampBracket.position.set(0, bladeLen * 0.16, -0.012 * S);
      swordGrp.add(clampBracket);
    }
    bladeGeo.dispose(); fullerGeo.dispose(); guardGeo.dispose();
    gripGeo.dispose(); pommelGeo.dispose(); clampGeo.dispose();
  }

  // 4. Solid Spacer Boss & Sculpted Heater Shield
  const bossDepth = L.shieldCenterZ - L.plaqueFrontZ + 0.024 * S;
  const bossGeo = makeRoundedBox(L.shieldW * 0.42, L.shieldH * 0.46, bossDepth, 0.016 * S, 1, smoothVal);
  const bossMesh = makeMesh('shield_mount_boss', bossGeo, matIron);
  bossMesh.position.set(0, L.centerY, L.plaqueFrontZ + bossDepth * 0.5 - 0.012 * S);
  animGroup.add(bossMesh);
  bossGeo.dispose();

  const shieldPts = makeHeaterPts(L.shieldW, L.shieldH);
  const shieldGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, L.shieldD, 0.012 * S, {
    axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2, smoothBevel: true
  }));
  const shieldMesh = markNamedPart(makeMesh('heraldic_shield_body', shieldGeo, matShield));
  shieldMesh.position.set(0, L.centerY, L.shieldCenterZ);
  animGroup.add(shieldMesh);
  shieldGeo.dispose();

  const rimInnerPts = makeHeaterPts(L.shieldW * 0.84, L.shieldH * 0.84).reverse();
  const rimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.020 * S, 0.006 * S, {
    axis: 'z', cornerRadius: 0.016 * S, bevelSegments: 2, smoothBevel: true, holes: [rimInnerPts]
  }));
  const rimMesh = markNamedPart(makeMesh('shield_gilded_rim', rimGeo, matGold));
  rimMesh.position.set(0, L.centerY, L.shieldFrontZ + 0.004 * S);
  animGroup.add(rimMesh);
  rimGeo.dispose();

  // Chunky 1.5x Domed Brass Rivets around Shield Rim
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const rivetCoords = [
    [-0.44, 0.45], [0, 0.47], [0.44, 0.45],
    [-0.46, 0.16], [0.46, 0.16],
    [-0.41, -0.14], [0.41, -0.14],
    [-0.28, -0.35], [0.28, -0.35],
    [0, -0.46]
  ];
  for (const [rIdx, [rx, ry]] of rivetCoords.entries()) {
    const rv = makeMesh(`shield_rim_rivet_${rIdx + 1}`, rivetGeo, matGold);
    rv.scale.set(1, 1, 0.65);
    rv.position.set(rx * L.shieldW, L.centerY + ry * L.shieldH, L.shieldFrontZ + 0.014 * S);
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  // 512x512 Quartered Heraldic Emblem Canvas Decal
  const matHeraldryDecal = makeCanvasDecal('mat_heraldry_emblem', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.save();
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.06, h * 0.04);
    ctx2d.lineTo(w * 0.94, h * 0.04);
    ctx2d.lineTo(w * 0.94, h * 0.50);
    ctx2d.quadraticCurveTo(w * 0.90, h * 0.80, w * 0.50, h * 0.96);
    ctx2d.quadraticCurveTo(w * 0.10, h * 0.80, w * 0.06, h * 0.50);
    ctx2d.closePath();
    ctx2d.clip();

    // Quartered field
    ctx2d.fillStyle = pal.shieldMain;
    ctx2d.fillRect(0, 0, w * 0.5, h * 0.5);
    ctx2d.fillRect(w * 0.5, h * 0.5, w * 0.5, h * 0.5);
    ctx2d.fillStyle = pal.shieldAlt;
    ctx2d.fillRect(w * 0.5, 0, w * 0.5, h * 0.5);
    ctx2d.fillRect(0, h * 0.5, w * 0.5, h * 0.5);

    // Subtle civilization heraldry filigree
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: pal.shieldMain,
      primaryColor: pal.gold,
      accentColor: pal.parchment,
      transparentBg: true
    });

    // Golden cross divider
    ctx2d.fillStyle = pal.gold;
    ctx2d.fillRect(w * 0.46, 0, w * 0.08, h);
    ctx2d.fillRect(0, h * 0.45, w, h * 0.08);
    ctx2d.strokeStyle = '#3B2810';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(w * 0.46, -4, w * 0.08, h + 8);
    ctx2d.strokeRect(-4, h * 0.45, w + 8, h * 0.08);

    // Stylized Heraldic Fleur / Crown Medallion Center
    ctx2d.beginPath();
    ctx2d.arc(w * 0.50, h * 0.49, w * 0.16, 0, Math.PI * 2);
    ctx2d.fillStyle = pal.velvet;
    ctx2d.fill();
    ctx2d.lineWidth = 10;
    ctx2d.strokeStyle = pal.gold;
    ctx2d.stroke();

    // Mini Crown Emblem in Center
    ctx2d.fillStyle = pal.gold;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.41, h * 0.54);
    ctx2d.lineTo(w * 0.40, h * 0.44);
    ctx2d.lineTo(w * 0.45, h * 0.49);
    ctx2d.lineTo(w * 0.50, h * 0.41);
    ctx2d.lineTo(w * 0.55, h * 0.49);
    ctx2d.lineTo(w * 0.60, h * 0.44);
    ctx2d.lineTo(w * 0.59, h * 0.54);
    ctx2d.closePath();
    ctx2d.fill();

    // Corner diagonal chevrons
    ctx2d.strokeStyle = pal.gold;
    ctx2d.lineWidth = 8;
    for (const [cx, cy] of [[w * 0.25, h * 0.24], [w * 0.75, h * 0.72]]) {
      ctx2d.beginPath();
      ctx2d.moveTo(cx - 28, cy + 12);
      ctx2d.lineTo(cx, cy - 18);
      ctx2d.lineTo(cx + 28, cy + 12);
      ctx2d.stroke();
    }
    ctx2d.restore();
  }, { width: 512, height: 512, roughness: 0.38, metalness: 0.22 });

  mountSurfaceDecal('shield_heraldry_decal', shieldMesh, matHeraldryDecal, [L.shieldW * 0.78, L.shieldH * 0.76], {
    face: '+z',
    offsetUV: [0, 0.02 * S],
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 5. Top Crest Assembly (Structure Knob: royal_crown | knight_helm | none)
  const crestBaseY = L.shieldTopY + 0.012 * S;
  const crestBaseZ = L.shieldCenterZ - 0.004 * S;

  if (crestStyle === 'royal_crown') {
    const rCrown = L.shieldW * 0.19;
    const crownBandGeo = makeLatheProfile([
      [0, 0],
      [rCrown * 0.92, 0],
      [rCrown * 1.02, 0.022 * S],
      [rCrown * 1.12, 0.068 * S],
      [rCrown * 1.04, 0.082 * S],
      [0, 0.082 * S]
    ], lodSeg(18, 12));
    const crownBand = markNamedPart(makeMesh('crest_royal_crown_band', crownBandGeo, matGold));
    crownBand.position.set(0, crestBaseY, crestBaseZ);
    animGroup.add(crownBand);
    crownBandGeo.dispose();

    const capGeo = makeLatheProfile([
      [0, 0.04 * S],
      [rCrown * 0.94, 0.04 * S],
      [rCrown * 1.06, 0.11 * S],
      [rCrown * 0.72, 0.165 * S],
      [0, 0.185 * S]
    ], lodSeg(16, 10));
    const crownCap = makeMesh('crest_crown_velvet_cap', capGeo, matVelvet);
    crownCap.position.set(0, crestBaseY, crestBaseZ);
    animGroup.add(crownCap);
    capGeo.dispose();

    const spireGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.020 * S, 0], [0.020 * S, 0], [0.026 * S, 0.042 * S], [0, 0.074 * S], [-0.026 * S, 0.042 * S]
    ], 0.014 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 }));
    const pearlGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
    for (let i = 0; i < 5; i++) {
      const ang = -1.15 + i * 0.575;
      const sx = Math.sin(ang) * rCrown * 1.05;
      const sz = Math.cos(ang) * rCrown * 1.05;
      const spire = makeMesh(`crest_crown_spire_${i + 1}`, spireGeo, matGold);
      spire.position.set(sx, crestBaseY + 0.072 * S, crestBaseZ + sz);
      spire.rotation.y = ang;
      animGroup.add(spire);

      const pearl = makeMesh(`crest_crown_pearl_${i + 1}`, pearlGeo, matParchment);
      pearl.position.set(sx, crestBaseY + 0.152 * S, crestBaseZ + sz);
      animGroup.add(pearl);
    }
    spireGeo.dispose(); pearlGeo.dispose();

    const crownGem = markNamedPart(makeMesh('crest_crown_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0))), matGem, false));
    crownGem.position.set(0, crestBaseY + 0.045 * S, crestBaseZ + rCrown * 1.06);
    animGroup.add(crownGem);

    const orbGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
    const crownOrb = makeMesh('crest_crown_orb', orbGeo, matGold);
    crownOrb.position.set(0, crestBaseY + 0.195 * S, crestBaseZ);
    animGroup.add(crownOrb);
    orbGeo.dispose();
  } else if (crestStyle === 'knight_helm') {
    const rHelm = L.shieldW * 0.17;
    const helmGeo = makeLatheProfile([
      [0, 0],
      [rHelm * 1.08, 0],
      [rHelm * 1.02, 0.09 * S],
      [rHelm * 0.96, 0.19 * S],
      [rHelm * 0.72, 0.25 * S],
      [0, 0.27 * S]
    ], lodSeg(16, 10));
    const helmMesh = markNamedPart(makeMesh('crest_knight_helm', helmGeo, matSteel));
    helmMesh.position.set(0, crestBaseY - 0.01 * S, crestBaseZ);
    animGroup.add(helmMesh);
    helmGeo.dispose();

    const torseGeo = new THREE.TorusGeometry(rHelm * 0.98, 0.022 * S, 8, 18);
    const torse = makeMesh('crest_helm_torse', torseGeo, matGold);
    torse.rotation.x = Math.PI * 0.5;
    torse.position.set(0, crestBaseY + 0.008 * S, crestBaseZ);
    animGroup.add(torse);
    torseGeo.dispose();

    const visorGeo = bakeConvexEdgeHighlight(makeRoundedBox(rHelm * 1.48, 0.042 * S, 0.036 * S, 0.008 * S, 1, 2.8));
    const visor = makeMesh('crest_helm_visor_trim', visorGeo, matGold);
    visor.position.set(0, crestBaseY + 0.125 * S, crestBaseZ + rHelm * 0.94);
    animGroup.add(visor);
    visorGeo.dispose();

    const visorGlow = markNamedPart(makeMesh('crest_helm_visor_glow', makeRoundedBox(rHelm * 1.24, 0.016 * S, 0.020 * S, 0.004 * S, 1, 2.4), matGem, false));
    visorGlow.position.set(0, crestBaseY + 0.125 * S, crestBaseZ + rHelm * 1.04);
    animGroup.add(visorGlow);

    const plumeGeo = makeTaperedTube([
      [0, crestBaseY + 0.24 * S, crestBaseZ],
      [0, crestBaseY + 0.34 * S, crestBaseZ - 0.03 * S],
      [0, crestBaseY + 0.36 * S, crestBaseZ - 0.12 * S],
      [0, crestBaseY + 0.26 * S, crestBaseZ - 0.18 * S]
    ], [0.028 * S, 0.052 * S, 0.046 * S, 0.014 * S], 14, 10, {
      profile: 'ribbon', aspect: 1.5, normalHint: [0, 1, 0], capEnds: true
    });
    const plume = markNamedPart(makeMesh('crest_helm_plume', plumeGeo, matVelvet));
    animGroup.add(plume);
    plumeGeo.dispose();
  } else {
    const claspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.065 * S, 0], [0.065 * S, 0], [0.048 * S, 0.068 * S], [0, 0.095 * S], [-0.048 * S, 0.068 * S]
    ], 0.024 * S, 0.006 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }));
    const clasp = markNamedPart(makeMesh('crest_minimal_clasp', claspGeo, matGold));
    clasp.position.set(0, crestBaseY - 0.015 * S, crestBaseZ + 0.01 * S);
    animGroup.add(clasp);
    claspGeo.dispose();

    const claspGem = makeMesh('crest_clasp_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem * 0.85, 0))), matGem, false);
    claspGem.position.set(0, crestBaseY + 0.032 * S, crestBaseZ + 0.028 * S);
    animGroup.add(claspGem);
  }

  // 6. Sculpted Side Acanthus / Mantling Scroll Flourishes (framing left & right)
  for (const sx of [-1, 1]) {
    const mantleGeo = makeTaperedTube([
      [sx * L.shieldW * 0.44, L.shieldTopY - 0.05 * S, L.plaqueFrontZ + 0.008 * S],
      [sx * L.shieldW * 0.59, L.centerY + L.shieldH * 0.18, L.plaqueFrontZ + 0.024 * S],
      [sx * L.shieldW * 0.56, L.centerY - L.shieldH * 0.16, L.plaqueFrontZ + 0.026 * S],
      [sx * L.shieldW * 0.34, L.shieldBotY + 0.08 * S, L.plaqueFrontZ + 0.016 * S]
    ], [L.rMantle * 0.75, L.rMantle * 1.15, L.rMantle * 0.95, L.rMantle * 0.55], 14, 8, {
      profile: 'd_trim', capEnds: true
    });
    const mantle = markNamedPart(makeMesh(`mantling_scroll_${sx > 0 ? 'l' : 'r'}`, mantleGeo, matGold));
    animGroup.add(mantle);
    mantleGeo.dispose();
  }

  // 7. Bottom Heraldic Motto Banner Scroll + 512x128 Motto Decal
  const bannerW = L.shieldW * 0.86;
  const bannerH = 0.125 * S;
  const bannerY = L.shieldBotY - 0.055 * S;
  const bannerZ = L.shieldFrontZ - 0.006 * S;
  const bannerPts = [
    [-bannerW * 0.5, bannerH * 0.44],
    [0, bannerH * 0.54],
    [bannerW * 0.5, bannerH * 0.44],
    [bannerW * 0.44, 0],
    [bannerW * 0.5, -bannerH * 0.46],
    [0, -bannerH * 0.36],
    [-bannerW * 0.5, -bannerH * 0.46],
    [-bannerW * 0.44, 0]
  ];
  const bannerGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(bannerPts, 0.022 * S, 0.005 * S, {
    axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1
  }));
  const bannerMesh = markNamedPart(makeMesh('motto_banner_ribbon', bannerGeo, matParchment));
  bannerMesh.position.set(0, bannerY, bannerZ);
  animGroup.add(bannerMesh);
  bannerGeo.dispose();

  const curlGeo = makeLatheProfile([
    [0, -bannerH * 0.48],
    [L.rScroll, -bannerH * 0.48],
    [L.rScroll, bannerH * 0.48],
    [0, bannerH * 0.48]
  ], lodSeg(12, 8));
  for (const sx of [-1, 1]) {
    const curl = makeMesh(`banner_scroll_curl_${sx > 0 ? 'l' : 'r'}`, curlGeo, matGold);
    curl.position.set(sx * bannerW * 0.48, bannerY, bannerZ - 0.012 * S);
    animGroup.add(curl);

    const pin = makeStrutBetween(
      `banner_mount_pin_${sx > 0 ? 'l' : 'r'}`,
      [sx * bannerW * 0.28, bannerY + 0.01 * S, L.plaqueFrontZ - 0.012 * S],
      [sx * bannerW * 0.28, bannerY + 0.01 * S, bannerZ],
      0.011 * S,
      matIron,
      { embed: 0.008 * S, parent: animGroup }
    );
    if (pin) pin.castShadow = true;
  }
  curlGeo.dispose();

  const matMottoDecal = makeCanvasDecal('mat_motto_banner_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = pal.parchment;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.gold;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#3B2414';
    ctx2d.font = 'bold 42px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.motto, w * 0.5, h * 0.52, w - 64);
  }, { width: 512, height: 128, roughness: 0.72, metalness: 0.02 });

  mountSurfaceDecal('motto_banner_decal', bannerMesh, matMottoDecal, [bannerW * 0.76, bannerH * 0.68], {
    face: '+z',
    offsetUV: [0, 0.004 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 8. Standard Sockets & Analytical Collider
  addSocket('wall_mount', animGroup, [0, L.centerY, 0], [0, Math.PI, 0], {
    provides: 'prop_small'
  });
  addSocket('top_stack', animGroup, [0, L.plaqueTopY, L.plaqueFrontZ * 0.5], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_1', animGroup, [0, L.centerY, L.shieldFrontZ + 0.012 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_coat_of_arms',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}