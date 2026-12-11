// Asset: heraldic_shield_crest | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Wall-mounted medieval heraldic heater shield crest with oak plaque, crossed broadswords, royal coronet & motto scroll.
// Interactive Prop (#11) | Rig: static_diorama | Pivot: wall-back (+Z forward)

export const meta = {
  id: 'heraldic_shield_crest',
  name: 'Heraldic Shield Crest',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.62,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'emissive_night_accent', 'customizable_colorway', 'dungeon_decor'],
  sceneTags: ['dungeon', 'medieval', 'heraldic', 'shield', 'crest', 'wall', 'royal', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear wall anchor point flush with the mounting wall (+Z outward)',
    slot_1: 'Front crest emblem mount for arcane status VFX or hanging relic'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_crimson',
      options: ['royal_crimson', 'azure_paladin', 'obsidian_warden']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    shieldWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.56,
      max: 0.94,
      step: 0.04
    },
    hasCrossedSwords: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCrownCrest: {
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Crimson Crest',
      values: { colorway: 'royal_crimson', accentColor: '', shieldWidth: 0.72, hasCrossedSwords: true, hasCrownCrest: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Warden Wall Buckler',
      values: { colorway: 'obsidian_warden', accentColor: '', shieldWidth: 0.56, hasCrossedSwords: false, hasCrownCrest: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Paladin Coat of Arms',
      values: { colorway: 'azure_paladin', accentColor: '', shieldWidth: 0.92, hasCrossedSwords: true, hasCrownCrest: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Arcane Citadel Crest',
      values: { colorway: 'obsidian_warden', accentColor: '#00E5FF', shieldWidth: 0.76, hasCrossedSwords: true, hasCrownCrest: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Crowned Banner Shield',
      values: { colorway: 'azure_paladin', accentColor: '#FF9E2C', shieldWidth: 0.80, hasCrossedSwords: false, hasCrownCrest: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wall_mounted_torch',
    'medieval_wall_banner',
    'dungeon_weapon_rack',
    'stylized_treasure_chest'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeDiamondBlade, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_crimson', 'azure_paladin', 'obsidian_warden'], 'royal_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shieldWidth = clamp(options.shieldWidth, 0.56, 0.94, 0.72);
  const hasCrossedSwords = options.hasCrossedSwords !== undefined ? Boolean(options.hasCrossedSwords) : true;
  const hasCrownCrest = options.hasCrownCrest !== undefined ? Boolean(options.hasCrownCrest) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, shieldWidth, hasCrossedSwords, hasCrownCrest, nightMode, scale: scaleVal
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
      wood: '#7A4B2A',
      enamel: '#A82638',
      enamelAlt: '#FFF3D6',
      brass: '#D8A648',
      steel: '#B4C0CE',
      iron: '#3B424D',
      cloth: '#C93B4B',
      leather: '#52321D',
      gem: '#FF3B6B'
    },
    azure_paladin: {
      wood: '#6B4428',
      enamel: '#2558B0',
      enamelAlt: '#EEF4FC',
      brass: '#E0B554',
      steel: '#C2CEDB',
      iron: '#38414F',
      cloth: '#2F6FD6',
      leather: '#4A3122',
      gem: '#00E5FF'
    },
    obsidian_warden: {
      wood: '#4B372B',
      enamel: '#323A46',
      enamelAlt: '#D8C5A0',
      brass: '#C49A4A',
      steel: '#9AA6B5',
      iron: '#282E38',
      cloth: '#5E2B3E',
      leather: '#3A2820',
      gem: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_crimson;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = scaleVal;
  const shieldW = shieldWidth * S;
  const shieldH = shieldW * 1.24;
  const plaqueW = shieldW * 1.24;
  const plaqueH = shieldH * 1.22;
  const centerY = plaqueH * 0.56;
  const cleatD = 0.026 * S;
  const plaqueD = 0.044 * S;
  const plaqueZ = 0.036 * S;
  const inlayD = 0.018 * S;
  const inlayZ = 0.062 * S;
  const swordLeftZ = 0.086 * S;
  const swordRightZ = 0.104 * S;
  const rimD = 0.036 * S;
  const rimZ = 0.132 * S;
  const faceD = 0.032 * S;
  const faceZ = 0.144 * S;
  const shieldTopY = centerY + shieldH * 0.48;
  const shieldBotY = centerY - shieldH * 0.52;
  const crownBaseY = shieldTopY + 0.024 * S;
  const rCrown = shieldW * 0.19;
  const rRivet = 0.011 * S;
  const rGem = 0.028 * S;
  const scrollY = shieldBotY - 0.038 * S;
  const scrollW = shieldW * 0.74;
  const L = strictLayout({
    S, shieldW, shieldH, plaqueW, plaqueH, centerY,
    cleatD, plaqueD, plaqueZ, inlayD, inlayZ,
    swordLeftZ, swordRightZ, rimD, rimZ, faceD, faceZ,
    shieldTopY, shieldBotY, crownBaseY, rCrown, rRivet, rGem,
    scrollY, scrollW, hasCrossedSwords, hasCrownCrest
  });

  const matWood = makeMat('mat_crest_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matEnamel = makeMat('mat_crest_enamel', 'primary_surface', {
    color: pal.enamel, roughness: 0.42, metalness: 0.08, clearcoat: 0.25, clearcoatRoughness: 0.35
  });
  const matBrass = makeMat('mat_crest_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_crest_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matIron = makeMat('mat_crest_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.82
  });
  const matCloth = makeMat('mat_crest_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.82, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matLeather = makeMat('mat_crest_leather', 'secondary_trim', {
    color: pal.leather, roughness: 0.72, metalness: 0.03, microTexture: true, microKind: 'leather'
  });
  const matGem = makeMat('mat_crest_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.18,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_crimson;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_crest_wood) matByName.mat_crest_wood.color.set(p.wood);
    if (matByName.mat_crest_enamel) matByName.mat_crest_enamel.color.set(p.enamel);
    if (matByName.mat_crest_brass) matByName.mat_crest_brass.color.set(p.brass);
    if (matByName.mat_crest_steel) matByName.mat_crest_steel.color.set(p.steel);
    if (matByName.mat_crest_iron) matByName.mat_crest_iron.color.set(p.iron);
    if (matByName.mat_crest_cloth) matByName.mat_crest_cloth.color.set(p.cloth);
    if (matByName.mat_crest_leather) matByName.mat_crest_leather.color.set(p.leather);
    if (matByName.mat_crest_gem) {
      matByName.mat_crest_gem.color.set(gHex);
      setDayEmissive(matByName.mat_crest_gem, gHex, 0.18);
      setNightEmissive(matByName.mat_crest_gem, gHex, 1.35);
    }
  });

  const makeHeaterPoints = (w, h) => {
    const hw = w * 0.5;
    const topY = h * 0.48;
    const midY = h * 0.10;
    const lowY = -h * 0.24;
    const botY = -h * 0.52;
    return [
      [-hw * 0.94, topY],
      [0, topY + h * 0.035],
      [hw * 0.94, topY],
      [hw, topY - h * 0.06],
      [hw * 0.98, midY],
      [hw * 0.72, lowY],
      [hw * 0.34, -h * 0.42],
      [0, botY],
      [-hw * 0.34, -h * 0.42],
      [-hw * 0.72, lowY],
      [-hw * 0.98, midY],
      [-hw, topY - h * 0.06]
    ];
  };

  const makePlaquePoints = (w, h) => {
    const hw = w * 0.5;
    const topY = h * 0.50;
    const botY = -h * 0.50;
    return [
      [-hw * 0.52, topY],
      [0, topY + h * 0.05],
      [hw * 0.52, topY],
      [hw * 0.88, h * 0.36],
      [hw, h * 0.14],
      [hw * 0.92, -h * 0.18],
      [hw * 0.58, -h * 0.40],
      [0, botY - h * 0.03],
      [-hw * 0.58, -h * 0.40],
      [-hw * 0.92, -h * 0.18],
      [-hw, h * 0.14],
      [-hw * 0.88, h * 0.36]
    ];
  };

  // 1. Rear wall cleat & iron mounting brackets (Back-3/4 engineering polish)
  const cleatGeo = makeRoundedBox(L.plaqueW * 0.56, L.plaqueH * 0.62, L.cleatD, 0.008 * S, 2, 2.5);
  const cleatMesh = markNamedPart(makeMesh('crest_rear_cleat', cleatGeo, matIron));
  cleatMesh.position.set(0, L.centerY, L.cleatD * 0.5);
  animGroup.add(cleatMesh);
  cleatGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.11 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const bracket = makeMesh(`crest_wall_bracket_${sx > 0 ? 'l' : 'r'}`, bracketGeo, matIron);
    bracket.position.set(sx * L.plaqueW * 0.30, L.centerY + L.plaqueH * 0.24, 0.011 * S);
    animGroup.add(bracket);
  }
  bracketGeo.dispose();

  const topRingGeo = new THREE.TorusGeometry(0.036 * S, 0.009 * S, 8, 16);
  const topRing = markNamedPart(makeMesh('crest_top_ring', topRingGeo, matIron));
  topRing.position.set(0, L.centerY + L.plaqueH * 0.52, L.plaqueZ - 0.006 * S);
  animGroup.add(topRing);
  topRingGeo.dispose();

  // 2. Carved wooden wall plaque & stepped inner bevel
  const plaqueGeo = makeBeveledExtrude(makePlaquePoints(L.plaqueW, L.plaqueH), L.plaqueD, 0.014 * S, {
    axis: 'z', cornerRadius: 0.024 * S, bevelSegments: 2, smoothBevel: true
  });
  const plaqueMesh = markNamedPart(makeMesh('crest_plaque_base', plaqueGeo, matWood));
  plaqueMesh.position.set(0, L.centerY, L.plaqueZ);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const inlayGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makePlaquePoints(L.plaqueW * 0.86, L.plaqueH * 0.86), L.inlayD, 0.007 * S, {
    axis: 'z', cornerRadius: 0.020 * S, bevelSegments: 1
  }));
  const inlayMesh = markNamedPart(makeMesh('crest_plaque_inlay', inlayGeo, matIron));
  inlayMesh.position.set(0, L.centerY, L.inlayZ);
  animGroup.add(inlayMesh);
  inlayGeo.dispose();

  const studGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const stud = makeMesh(`crest_plaque_stud_${sx > 0 ? 'l' : 'r'}`, studGeo, matBrass);
    stud.position.set(sx * L.plaqueW * 0.38, L.centerY + L.plaqueH * 0.30, L.inlayZ + L.inlayD * 0.5 + 0.004 * S);
    animGroup.add(stud);
  }
  studGeo.dispose();

  // 3. Solid central hub bridging plaque -> crossed swords -> shield
  const hubGeo = makeRoundedBox(L.shieldW * 0.36, L.shieldH * 0.38, L.rimZ - L.plaqueZ, 0.014 * S, 2, 2.4);
  const hubMesh = markNamedPart(makeMesh('crest_shield_mount_hub', hubGeo, matIron));
  hubMesh.position.set(0, L.centerY, (L.plaqueZ + L.rimZ) * 0.5);
  animGroup.add(hubMesh);
  hubGeo.dispose();

  // 4. Optional Crossed Ceremonial Broadswords (Structure Knob 1)
  if (L.hasCrossedSwords) {
    const swordLen = L.shieldH * 1.32;
    const bladeLen = swordLen * 0.74;
    const gripLen = swordLen * 0.20;
    const guardW = 0.24 * S;

    const bladeGeo = bakeConvexEdgeHighlight(makeDiamondBlade(bladeLen, 0.068 * S, 0.056 * S, 0.016 * S, 0.16));
    const guardGeo = bakeConvexEdgeHighlight(makeRoundedBox(guardW, 0.028 * S, 0.026 * S, 0.007 * S, 2, 2.5));
    const finialGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
    const rGrip = 0.016 * S;
    const gripGeo = makeLatheProfile([
      [0, 0],
      [rGrip * 1.05, 0],
      [rGrip * 0.92, gripLen * 0.25],
      [rGrip * 1.12, gripLen * 0.50],
      [rGrip * 0.90, gripLen * 0.78],
      [rGrip * 1.02, gripLen],
      [0, gripLen]
    ], 10);
    const rPommel = 0.028 * S;
    const pommelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [rPommel * 0.55, 0.006 * S],
      [rPommel, 0.024 * S],
      [rPommel * 0.72, 0.044 * S],
      [0, 0.052 * S]
    ], 8));

    const swordConfigs = [
      { tag: 'l', tilt: 0.62, zPos: L.swordLeftZ },
      { tag: 'r', tilt: -0.62, zPos: L.swordRightZ }
    ];
    for (const sc of swordConfigs) {
      const swGroup = makeGroup(`crest_sword_${sc.tag}`);
      swGroup.position.set(0, L.centerY + 0.02 * S, sc.zPos);
      swGroup.rotation.z = sc.tilt;
      animGroup.add(swGroup);

      const blade = markNamedPart(makeMesh(`crest_sword_blade_${sc.tag}`, bladeGeo, matSteel));
      blade.rotation.y = Math.PI * 0.5;
      blade.position.set(0, -bladeLen * 0.36, 0);
      swGroup.add(blade);

      const guard = makeMesh(`crest_sword_guard_${sc.tag}`, guardGeo, matBrass);
      guard.position.set(0, -bladeLen * 0.36 - 0.008 * S, 0);
      swGroup.add(guard);

      for (const fx of [-1, 1]) {
        const fin = makeMesh(`crest_sword_finial_${sc.tag}_${fx > 0 ? 'l' : 'r'}`, finialGeo, matBrass);
        fin.position.set(fx * (guardW * 0.5 + 0.004 * S), -bladeLen * 0.36 - 0.008 * S, 0);
        swGroup.add(fin);
      }

      const grip = makeMesh(`crest_sword_grip_${sc.tag}`, gripGeo, matLeather);
      grip.position.set(0, -bladeLen * 0.36 - 0.018 * S - gripLen, 0);
      swGroup.add(grip);

      const pommel = makeMesh(`crest_sword_pommel_${sc.tag}`, pommelGeo, matBrass);
      pommel.position.set(0, -bladeLen * 0.36 - 0.018 * S - gripLen - 0.046 * S, 0);
      swGroup.add(pommel);
    }

    bladeGeo.dispose(); guardGeo.dispose(); finialGeo.dispose(); gripGeo.dispose(); pommelGeo.dispose();
  }

  // 5. Hero Heater Shield: Gilded Outer Rim + Proud Painted Heraldic Face
  const rimGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeHeaterPoints(L.shieldW, L.shieldH), L.rimD, 0.012 * S, {
    axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2, smoothBevel: true
  }));
  const rimMesh = markNamedPart(makeMesh('crest_shield_rim', rimGeo, matBrass));
  rimMesh.position.set(0, L.centerY, L.rimZ);
  animGroup.add(rimMesh);
  rimGeo.dispose();

  const faceGeo = makeBeveledExtrude(makeHeaterPoints(L.shieldW - 0.072 * S, L.shieldH - 0.072 * S), L.faceD, 0.009 * S, {
    axis: 'z', cornerRadius: 0.014 * S, bevelSegments: 2, smoothBevel: true
  });
  const faceMesh = markNamedPart(makeMesh('crest_shield_body', faceGeo, matEnamel));
  faceMesh.position.set(0, L.centerY, L.faceZ);
  animGroup.add(faceMesh);
  faceGeo.dispose();

  // 512px Heraldic Coat-of-Arms Decal on unobstructed front shield face
  const matHeraldryDecal = makeCanvasDecal('mat_crest_heraldry_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: pal.enamel,
      primaryColor: pal.brass,
      accentColor: pal.enamelAlt,
      transparentBg: true
    });
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.08);
    ctx2d.lineTo(w * 0.5, h * 0.90);
    ctx2d.moveTo(w * 0.14, h * 0.42);
    ctx2d.lineTo(w * 0.86, h * 0.42);
    ctx2d.stroke();

    ctx2d.fillStyle = pal.enamelAlt;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.42, w * 0.11, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 6;
    ctx2d.stroke();
  }, { width: 512, height: 512, roughness: 0.34, metalness: 0.24 });

  mountSurfaceDecal('crest_heraldry_decal', faceMesh, matHeraldryDecal, [L.shieldW * 0.62, L.shieldH * 0.62], {
    face: '+z',
    offsetUV: [0, 0.02 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 8 Chunky 1.5x Perimeter Brass Rivets along outer rim (clear of decal)
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  const rimPts = [
    [-0.45, 0.43], [0.45, 0.43],
    [-0.47, 0.16], [0.47, 0.16],
    [-0.41, -0.12], [0.41, -0.12],
    [-0.24, -0.34], [0.24, -0.34]
  ];
  for (const [idx, pt] of rimPts.entries()) {
    const rv = makeMesh(`crest_rim_rivet_${idx + 1}`, rivetGeo, matBrass);
    rv.position.set(pt[0] * L.shieldW, L.centerY + pt[1] * L.shieldH, L.rimZ + L.rimD * 0.5 + 0.003 * S);
    animGroup.add(rv);
  }
  rivetGeo.dispose();

  // 6. Optional Royal Coronet & Draped Mantling (Structure Knob 2) + Standard Energy Core Pivot
  const gemHostY = L.hasCrownCrest ? L.crownBaseY + 0.042 * S : L.shieldTopY - 0.022 * S;
  const gemHostZ = L.hasCrownCrest ? L.rimZ + L.rCrown * 0.72 : L.faceZ + L.faceD * 0.5 + 0.012 * S;

  if (L.hasCrownCrest) {
    const crownBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rCrown * 0.88, 0],
      [L.rCrown * 0.96, 0.022 * S],
      [L.rCrown * 1.06, 0.072 * S],
      [L.rCrown * 0.86, 0.080 * S],
      [0, 0.076 * S]
    ], 16, [1.0, 1.0, 0.62]));
    const crownBand = markNamedPart(makeMesh('crest_crown_band', crownBandGeo, matBrass));
    crownBand.position.set(0, L.crownBaseY - 0.014 * S, L.rimZ + 0.008 * S);
    animGroup.add(crownBand);
    crownBandGeo.dispose();

    const velvetCapGeo = makeLatheProfile([
      [0, 0],
      [L.rCrown * 0.82, 0.008 * S],
      [L.rCrown * 0.72, 0.068 * S],
      [L.rCrown * 0.42, 0.105 * S],
      [0, 0.116 * S]
    ], 14, [1.0, 1.0, 0.58]);
    const velvetCap = markNamedPart(makeMesh('crest_crown_cap', velvetCapGeo, matCloth));
    velvetCap.position.set(0, L.crownBaseY + 0.012 * S, L.rimZ + 0.006 * S);
    animGroup.add(velvetCap);
    velvetCapGeo.dispose();

    const tineGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [-0.022 * S, 0], [0.022 * S, 0], [0.014 * S, 0.064 * S], [0, 0.088 * S], [-0.014 * S, 0.064 * S]
    ], 0.018 * S, 0.005 * S, { axis: 'z', bevelSegments: 1 }));
    const pearlGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);

    for (const [tIdx, angDeg] of [-58, -28, 0, 28, 58].entries()) {
      const ang = (angDeg * Math.PI) / 180;
      const tx = Math.sin(ang) * L.rCrown * 0.94;
      const tz = L.rimZ + 0.008 * S + Math.cos(ang) * L.rCrown * 0.56;
      const tine = makeMesh(`crest_crown_tine_${tIdx + 1}`, tineGeo, matBrass);
      tine.position.set(tx, L.crownBaseY + 0.056 * S, tz);
      tine.rotation.y = ang;
      animGroup.add(tine);

      const pearl = makeMesh(`crest_crown_pearl_${tIdx + 1}`, pearlGeo, matBrass);
      pearl.position.set(tx, L.crownBaseY + 0.148 * S, tz);
      animGroup.add(pearl);
    }
    tineGeo.dispose(); pearlGeo.dispose();

    for (const sx of [-1, 1]) {
      const mantlingGeo = makeTaperedTube([
        [sx * L.rCrown * 0.72, L.crownBaseY + 0.012 * S, L.rimZ - 0.012 * S],
        [sx * L.shieldW * 0.44, L.shieldTopY + 0.018 * S, L.rimZ - 0.010 * S],
        [sx * L.shieldW * 0.54, L.centerY + L.shieldH * 0.22, L.inlayZ + 0.024 * S],
        [sx * L.shieldW * 0.48, L.centerY - L.shieldH * 0.06, L.inlayZ + 0.018 * S]
      ], [0.036 * S, 0.044 * S, 0.034 * S, 0.018 * S], 14, 8, {
        profile: 'ribbon', aspect: 1.85, normalHint: [0, 0, 1], capEnds: true
      });
      const mantling = markNamedPart(makeMesh(`crest_mantling_${sx > 0 ? 'l' : 'r'}`, mantlingGeo, matCloth));
      animGroup.add(mantling);
      mantlingGeo.dispose();
    }
  }

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, gemHostY, gemHostZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-15, 15] }
  }));

  const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.014 * S],
    [L.rGem * 1.16, -0.014 * S],
    [L.rGem * 1.24, 0.004 * S],
    [L.rGem * 0.96, 0.012 * S],
    [0, 0.008 * S]
  ], 10));
  const bezelMesh = markNamedPart(makeMesh('crest_gem_bezel', bezelGeo, matBrass));
  bezelMesh.rotation.x = Math.PI * 0.5;
  corePivot.add(bezelMesh);
  bezelGeo.dispose();

  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0)));
  const gemMesh = markNamedPart(makeMesh('crest_center_gem', gemGeo, matGem, false));
  gemMesh.scale.set(0.92, 1.16, 0.72);
  gemMesh.position.set(0, 0, 0.010 * S);
  corePivot.add(gemMesh);
  gemGeo.dispose();

  // 7. Lower Heraldic Motto Scroll Ribbon & Decal
  const scrollBracketGeo = makeRoundedBox(L.scrollW * 0.52, 0.056 * S, 0.072 * S, 0.010 * S, 1, 2.6);
  const scrollBracket = markNamedPart(makeMesh('crest_motto_bracket', scrollBracketGeo, matIron));
  scrollBracket.position.set(0, L.scrollY + 0.014 * S, (L.plaqueZ + L.rimZ) * 0.5);
  animGroup.add(scrollBracket);
  scrollBracketGeo.dispose();

  const mottoPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.scrollW, 0.088 * S, 0.026 * S, 0.009 * S, 2, 2.4));
  const mottoPlate = markNamedPart(makeMesh('crest_motto_scroll', mottoPlateGeo, matCloth));
  mottoPlate.position.set(0, L.scrollY, L.rimZ + 0.002 * S);
  animGroup.add(mottoPlate);
  mottoPlateGeo.dispose();

  const rScroll = 0.020 * S;
  const scrollCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.054 * S],
    [rScroll, -0.054 * S],
    [rScroll * 1.15, -0.042 * S],
    [rScroll * 0.92, 0],
    [rScroll * 1.15, 0.042 * S],
    [rScroll, 0.054 * S],
    [0, 0.054 * S]
  ], 12));
  for (const sx of [-1, 1]) {
    const cap = makeMesh(`crest_scroll_cap_${sx > 0 ? 'l' : 'r'}`, scrollCapGeo, matBrass);
    cap.position.set(sx * (L.scrollW * 0.5 + 0.008 * S), L.scrollY, L.rimZ - 0.002 * S);
    animGroup.add(cap);
  }
  scrollCapGeo.dispose();

  const matMottoDecal = makeCanvasDecal('mat_crest_motto_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F5E7C6';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#3B2514';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HONOR ET VIRTUS', w * 0.5, h * 0.52, w - 36);
  }, { width: 320, height: 80, roughness: 0.56, metalness: 0.08 });

  mountSurfaceDecal('crest_motto_decal', mottoPlate, matMottoDecal, [L.scrollW * 0.88, 0.068 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 8. Standard Hardware Sockets & Analytical Physics Collider
  addSocket('wall_mount', animGroup, [0, L.centerY, 0], [0, 0, 0], {
    provides: 'prop_small',
    accepts: ['prop_small']
  });
  addSocket('slot_1', corePivot, [0, 0, 0.036 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_heraldic_crest',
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