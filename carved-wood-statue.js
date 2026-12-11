// Asset: carved_wood_statue | Pack: southeast_asia | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center
// Sculpted vinyl-chibi carved guardian wood statue on stepped stone-and-teak plinth with brass trim & optional offering lanterns.

export const meta = {
  id: 'carved_wood_statue',
  name: 'Carved Wood Statue',
  pack: 'southeast_asia',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'landmark_prop', 'night_illuminated', 'customizable_colorway'],
  sceneTags: ['statue', 'carved', 'wood', 'totem', 'sculpture', 'shrine', 'southeast_asia', 'artisan'],
  region: ['southeast_asia'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front ceremonial ground point facing +Z for visitors or offerings',
    roof_mount: 'Top crown finial anchor for perched birds, spirit halos, or VFX',
    offering_slot: 'Front plinth ledge for incense bowls, candles, or small relic props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_teak',
      options: ['warm_teak', 'ebony_gilt', 'weathered_cedar']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    statueHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.85,
      min: 1.35,
      max: 2.45,
      step: 0.05
    },
    crownTier: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasOfferingLanterns: {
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
      label: 'Warm Teak Guardian',
      values: { colorway: 'warm_teak', accentColor: '', statueHeight: 1.85, crownTier: 2, hasOfferingLanterns: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Weathered Shrine Idol',
      values: { colorway: 'weathered_cedar', accentColor: '', statueHeight: 1.35, crownTier: 1, hasOfferingLanterns: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Ebony Temple Totem',
      values: { colorway: 'ebony_gilt', accentColor: '', statueHeight: 2.45, crownTier: 3, hasOfferingLanterns: true, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Moonlit Spirit Guardian',
      values: { colorway: 'ebony_gilt', accentColor: '#00E5FF', statueHeight: 1.95, crownTier: 2, hasOfferingLanterns: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Crowned Halo Totem',
      values: { colorway: 'warm_teak', accentColor: '#FF9E2C', statueHeight: 2.15, crownTier: 3, hasOfferingLanterns: false, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'carved_timber_archway',
    'stone_lotus_lantern',
    'woven_bamboo_pavilion',
    'brass_incense_brazier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_teak', 'ebony_gilt', 'weathered_cedar'], 'warm_teak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const statueHeight = clamp(options.statueHeight, 1.35, 2.45, 1.85);
  const crownTier = clampInt(options.crownTier, 1, 3, 2);
  const hasOfferingLanterns = options.hasOfferingLanterns !== undefined ? Boolean(options.hasOfferingLanterns) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, statueHeight, crownTier, hasOfferingLanterns, nightMode, scale: scaleVal
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    warm_teak: {
      woodMain: '#9C6B3F',
      woodDark: '#6B4323',
      woodTrim: '#B88352',
      stone: '#7C848F',
      brass: '#D4A24C',
      sash: '#C93B4B',
      emissive: '#FF9E2C'
    },
    ebony_gilt: {
      woodMain: '#4A362A',
      woodDark: '#2E211A',
      woodTrim: '#6E503C',
      stone: '#5E6570',
      brass: '#E6B84C',
      sash: '#2F6FD6',
      emissive: '#00E5FF'
    },
    weathered_cedar: {
      woodMain: '#8A6C52',
      woodDark: '#5A4738',
      woodTrim: '#A4876C',
      stone: '#878E88',
      brass: '#B89458',
      sash: '#3B8C5A',
      emissive: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_teak;
  const glowHex = resolveHex(accentColor, pal.emissive);

  const S = scaleVal;
  const totalH = statueHeight * S;
  const plinthW = 0.88 * S;
  const plinthD = 0.80 * S;
  const plinthH = 0.14 * S;
  const tier2W = plinthW * 0.76;
  const tier2D = plinthD * 0.74;
  const tier2H = 0.11 * S;
  const tier2TopY = plinthH + tier2H - 0.014 * S;
  const lotusH = 0.10 * S;
  const statueBaseY = tier2TopY + lotusH - 0.022 * S;
  const figH = Math.max(0.95 * S, totalH - statueBaseY);
  const robeH = figH * 0.34;
  const torsoH = figH * 0.25;
  const neckH = figH * 0.05;
  const headH = figH * 0.23;
  const robeTopY = statueBaseY + robeH - 0.020 * S;
  const torsoBaseY = robeTopY - 0.016 * S;
  const torsoTopY = torsoBaseY + torsoH;
  const torsoW = 0.42 * S;
  const torsoD = 0.28 * S;
  const headCenterY = torsoTopY + neckH + headH * 0.44;
  const headW = 0.34 * S;
  const headD = 0.30 * S;
  const headTopY = headCenterY + headH * 0.50;
  const crownTopY = headTopY + (crownTier === 1 ? 0.14 : crownTier === 2 ? 0.28 : 0.36) * S;
  const rOrb = 0.068 * S;
  const rNeck = 0.095 * S;
  const rLantern = 0.062 * S;
  const rBead = 0.016 * S;

  const L = strictLayout({
    S, totalH, plinthW, plinthD, plinthH, tier2W, tier2D, tier2H, tier2TopY,
    lotusH, statueBaseY, figH, robeH, torsoH, neckH, headH, robeTopY,
    torsoBaseY, torsoTopY, torsoW, torsoD, headCenterY, headW, headD,
    headTopY, crownTopY, rOrb, rNeck, rLantern, rBead, crownTier, hasOfferingLanterns
  });

  const smooth = roleProfile.smoothness || 2.35;
  const weather = roleProfile.weatheringPreset || 'subtle';

  const matStone = makeMat('mat_statue_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: weather
  });
  const matWoodMain = makeMat('mat_statue_wood_main', 'wood_natural', {
    color: pal.woodMain, roughness: 0.72, metalness: 0.03, microKind: 'wood', weathering: weather
  });
  const matWoodDark = makeMat('mat_statue_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.78, metalness: 0.03, microKind: 'bark', weathering: weather
  });
  const matWoodTrim = makeMat('mat_statue_wood_trim', 'secondary_trim', {
    color: pal.woodTrim, roughness: 0.66, metalness: 0.04, microKind: 'wood', weathering: 'none'
  });
  const matSash = makeMat('mat_statue_sash', 'cloth_accent', {
    color: pal.sash, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_statue_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matEmissive = makeMat('mat_statue_emissive', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.14,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_teak;
    const gHex = rHex(applied.accentColor, p.emissive);
    if (matByName.mat_statue_stone) matByName.mat_statue_stone.color.set(p.stone);
    if (matByName.mat_statue_wood_main) matByName.mat_statue_wood_main.color.set(p.woodMain);
    if (matByName.mat_statue_wood_dark) matByName.mat_statue_wood_dark.color.set(p.woodDark);
    if (matByName.mat_statue_wood_trim) matByName.mat_statue_wood_trim.color.set(p.woodTrim);
    if (matByName.mat_statue_sash) matByName.mat_statue_sash.color.set(p.sash);
    if (matByName.mat_statue_brass) matByName.mat_statue_brass.color.set(p.brass);
    if (matByName.mat_statue_emissive) {
      matByName.mat_statue_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_statue_emissive, gHex, 0.22);
      setNightEmissive(matByName.mat_statue_emissive, gHex, 1.45);
    }
  });

  // 1. Stepped Stone & Carved Timber Plinth
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, 2, smooth, 0.96));
  const plinthMesh = markNamedPart(makeMesh('statue_plinth_base', plinthGeo, matStone));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const tier2Geo = bakeConvexEdgeHighlight(makeRoundedBox(L.tier2W, L.tier2H, L.tier2D, 0.018 * S, 2, smooth, 0.94));
  const tier2Mesh = markNamedPart(makeMesh('statue_plinth_tier', tier2Geo, matWoodDark));
  tier2Mesh.position.set(0, L.plinthH - 0.014 * S + L.tier2H * 0.5, 0);
  animGroup.add(tier2Mesh);
  tier2Geo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.plinthH * 0.78, 0.068 * S, 0.010 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const brk = makeMesh(`plinth_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, bracketGeo, matBrass);
      brk.position.set(sx * (L.plinthW * 0.5 - 0.028 * S), L.plinthH * 0.44, sz * (L.plinthD * 0.5 - 0.028 * S));
      animGroup.add(brk);
    }
  }
  bracketGeo.dispose();

  const plaqueGeo = makeRecessedPanel(0.28 * S, 0.088 * S, 0.032 * S, 0.014 * S, 0.012 * S, 0.005 * S, { upAxis: '+z' });
  const plaqueMesh = markNamedPart(makeMesh('plinth_front_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, L.plinthH + L.tier2H * 0.44, L.tier2D * 0.5 + 0.006 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_statue_plaque_decal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
      bgColor: '#3A2516',
      primaryColor: '#D4A24C',
      accentColor: '#F5D38A'
    });
    ctx2d.fillStyle = '#3A2516';
    ctx2d.fillRect(w * 0.12, h * 0.28, w * 0.76, h * 0.44);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(w * 0.12, h * 0.28, w * 0.76, h * 0.44);
    ctx2d.fillStyle = '#F7E2B3';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SPIRIT GUARDIAN', w * 0.5, h * 0.51, w * 0.68);
  }, { width: 512, height: 192, roughness: 0.42, metalness: 0.22 });
  mountSurfaceDecal('plinth_plaque_decal', plaqueMesh, matPlaqueDecal, [0.23 * S, 0.056 * S], {
    face: '+z',
    insideRecess: true,
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 2. Sculpted Lotus Pedestal Collar
  const lotusPts = [
    [0, 0],
    [0.24 * S, 0],
    [0.26 * S, L.lotusH * 0.35],
    [0.21 * S, L.lotusH * 0.72],
    [0.23 * S, L.lotusH * 0.94],
    [0.19 * S, L.lotusH],
    [0, L.lotusH]
  ];
  const lotusGeo = makeLatheProfile(lotusPts, 16, [1.0, 1.0, 0.88], 38);
  const lotusMesh = markNamedPart(makeMesh('statue_lotus_collar', lotusGeo, matWoodTrim));
  lotusMesh.position.set(0, L.tier2TopY - 0.012 * S, 0);
  animGroup.add(lotusMesh);
  lotusGeo.dispose();

  // 3. Carved Lower Robe / Totem Pillar & Waist Belt
  const robePts = [
    [0, 0],
    [0.205 * S, 0],
    [0.215 * S, L.robeH * 0.16],
    [0.185 * S, L.robeH * 0.52],
    [0.162 * S, L.robeH * 0.84],
    [0.175 * S, L.robeH],
    [0, L.robeH]
  ];
  const robeGeo = makeLatheProfile(robePts, 18, [1.0, 1.0, 0.82], 42);
  const robeMesh = markNamedPart(makeMesh('statue_carved_robe', robeGeo, matWoodMain));
  robeMesh.position.set(0, L.statueBaseY - 0.018 * S, 0);
  animGroup.add(robeMesh);
  robeGeo.dispose();

  const apronPts = [
    [-0.085 * S, L.robeH * 0.42],
    [0.085 * S, L.robeH * 0.42],
    [0.072 * S, -L.robeH * 0.34],
    [0, -L.robeH * 0.44],
    [-0.072 * S, -L.robeH * 0.34]
  ];
  const apronGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(apronPts, 0.036 * S, 0.008 * S, {
    axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1
  }));
  const apronMesh = markNamedPart(makeMesh('statue_front_apron', apronGeo, matWoodTrim));
  apronMesh.position.set(0, L.statueBaseY + L.robeH * 0.46, 0.155 * S);
  animGroup.add(apronMesh);
  apronGeo.dispose();

  const beltPts = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    beltPts.push([Math.cos(a) * 0.182 * S, L.robeTopY - 0.025 * S, Math.sin(a) * 0.152 * S]);
  }
  const beltGeo = makeTaperedTube(beltPts, 0.026 * S, 18, 8, { closed: true, profile: 'strap', aspect: 1.45 });
  const beltMesh = markNamedPart(makeMesh('statue_waist_belt', beltGeo, matBrass));
  animGroup.add(beltMesh);
  beltGeo.dispose();

  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.068 * S, 0.034 * S, 0.012 * S, 1, 2.6));
  const buckleMesh = makeMesh('statue_belt_buckle', buckleGeo, matBrass);
  buckleMesh.position.set(0, L.robeTopY - 0.025 * S, 0.168 * S);
  animGroup.add(buckleMesh);
  buckleGeo.dispose();

  // 4. Broad Carved Torso, Backplate Relief & Medallion
  const torsoGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW, L.torsoH, L.torsoD, 0.048 * S, 2, smooth, 1.08));
  const torsoMesh = markNamedPart(makeMesh('statue_torso', torsoGeo, matWoodMain));
  torsoMesh.position.set(0, L.torsoBaseY + L.torsoH * 0.5, 0);
  animGroup.add(torsoMesh);
  torsoGeo.dispose();

  const chestMedallionGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.085 * S, 0.065 * S], [0.085 * S, 0.065 * S], [0.105 * S, 0], [0, -0.095 * S], [-0.105 * S, 0]],
    0.028 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 }
  ));
  const chestPlate = makeMesh('statue_chest_collar', chestMedallionGeo, matWoodTrim);
  chestPlate.position.set(0, L.torsoBaseY + L.torsoH * 0.64, L.torsoD * 0.5 + 0.004 * S);
  animGroup.add(chestPlate);
  chestMedallionGeo.dispose();

  const backPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.torsoW * 0.72, L.torsoH * 0.88, 0.056 * S, 0.016 * S, 1, 2.5, 0.90));
  const backPlate = markNamedPart(makeMesh('statue_back_relief', backPlateGeo, matWoodDark));
  backPlate.position.set(0, L.torsoBaseY + L.torsoH * 0.48, -L.torsoD * 0.5 - 0.008 * S);
  animGroup.add(backPlate);
  backPlateGeo.dispose();

  const matBackSeal = makeCanvasDecal('mat_statue_back_seal', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'east_asian_wadang', {
      bgColor: '#4A2F1C',
      primaryColor: '#D4A24C',
      accentColor: '#FF9E2C'
    });
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.46, metalness: 0.20 });
  mountSurfaceDecal('statue_back_medallion', backPlate, matBackSeal, [0.15 * S, 0.15 * S], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const spineBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.044 * S, 0.044 * S, 0.009 * S, 1, 2.6));
  for (let si = 0; si < 3; si++) {
    const sb = makeMesh(`statue_spine_notch_${si + 1}`, spineBlockGeo, matWoodTrim);
    sb.position.set(0, L.statueBaseY + L.robeH * (0.28 + si * 0.24), -0.155 * S);
    animGroup.add(sb);
  }
  spineBlockGeo.dispose();

  // 5. Carved Folded Arms & Ritual Spirit Orb
  const orbPosY = L.torsoBaseY + L.torsoH * 0.36;
  const orbPosZ = L.torsoD * 0.5 + 0.115 * S;
  const cuffGeo = new THREE.TorusGeometry(0.046 * S, 0.012 * S, 8, 14);
  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const armPts = [
      [sx * (L.torsoW * 0.46), L.torsoTopY - 0.055 * S, 0.01 * S],
      [sx * (L.torsoW * 0.62), L.torsoBaseY + L.torsoH * 0.46, 0.06 * S],
      [sx * (L.torsoW * 0.44), orbPosY - 0.015 * S, orbPosZ - 0.015 * S],
      [sx * (L.rOrb * 0.95), orbPosY, orbPosZ]
    ];
    const armGeo = makeTaperedTube(armPts, [0.062 * S, 0.056 * S, 0.046 * S, 0.038 * S], 14, 10, { capEnds: true });
    const armMesh = markNamedPart(makeMesh(`statue_arm_${side}`, armGeo, matWoodMain));
    animGroup.add(armMesh);
    armGeo.dispose();

    const pauldronGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.082 * S, 0.13 * S, 0.022 * S, 1, 2.4));
    const pauldron = makeMesh(`statue_shoulder_${side}`, pauldronGeo, matWoodTrim);
    pauldron.position.set(sx * (L.torsoW * 0.52), L.torsoTopY - 0.035 * S, 0.005 * S);
    pauldron.rotation.z = -sx * 0.24;
    animGroup.add(pauldron);
    pauldronGeo.dispose();

    const cuff = makeMesh(`statue_wrist_cuff_${side}`, cuffGeo, matBrass);
    cuff.position.set(sx * (L.rOrb * 1.45), orbPosY - 0.006 * S, orbPosZ - 0.008 * S);
    cuff.rotation.y = sx * 0.95;
    animGroup.add(cuff);
  }
  cuffGeo.dispose();

  const orbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rOrb, 1)));
  const orbMesh = markNamedPart(makeMesh('statue_spirit_orb', orbGeo, matEmissive, false));
  orbMesh.position.set(0, orbPosY, orbPosZ);
  animGroup.add(orbMesh);
  orbGeo.dispose();

  const orbRingGeo = new THREE.TorusGeometry(L.rOrb * 1.08, 0.010 * S, 8, 16);
  const orbRing = makeMesh('statue_orb_ring', orbRingGeo, matBrass);
  orbRing.position.set(0, orbPosY, orbPosZ);
  orbRing.rotation.set(Math.PI * 0.35, 0.25, 0.15);
  animGroup.add(orbRing);
  orbRingGeo.dispose();

  // 6. Hero Asymmetry #1: Draped Ritual Sash (Left Shoulder -> Right Hip)
  const sashPts = [
    [L.torsoW * 0.34, L.torsoTopY + 0.008 * S, -0.02 * S],
    [L.torsoW * 0.26, L.torsoBaseY + L.torsoH * 0.72, L.torsoD * 0.5 + 0.022 * S],
    [0.02 * S, L.torsoBaseY + L.torsoH * 0.44, L.torsoD * 0.5 + 0.024 * S],
    [-L.torsoW * 0.34, L.robeTopY - 0.020 * S, L.torsoD * 0.36],
    [-L.torsoW * 0.44, L.robeTopY - 0.032 * S, -0.02 * S],
    [-L.torsoW * 0.22, L.torsoBaseY + L.torsoH * 0.36, -L.torsoD * 0.5 - 0.038 * S],
    [L.torsoW * 0.24, L.torsoBaseY + L.torsoH * 0.82, -L.torsoD * 0.5 - 0.032 * S]
  ];
  const sashGeo = makeTaperedTube(sashPts, 0.022 * S, 20, 8, { closed: true, profile: 'strap', aspect: 1.7 });
  const sashMesh = markNamedPart(makeMesh('statue_ritual_sash', sashGeo, matSash));
  animGroup.add(sashMesh);
  sashGeo.dispose();

  const tasselPts = [
    [-L.torsoW * 0.44, L.robeTopY - 0.036 * S, 0.04 * S],
    [-L.torsoW * 0.48, L.robeTopY - 0.13 * S, 0.055 * S],
    [-L.torsoW * 0.46, L.robeTopY - 0.22 * S, 0.045 * S]
  ];
  const tasselGeo = makeTaperedTube(tasselPts, [0.026 * S, 0.020 * S, 0.012 * S], 8, 8, { capEnds: true });
  const tasselMesh = makeMesh('statue_sash_tassel', tasselGeo, matSash);
  animGroup.add(tasselMesh);
  tasselGeo.dispose();

  // 7. Carved Neck & Guardian Totem Head
  const neckPts = [
    [0, 0],
    [L.rNeck * 1.18, 0],
    [L.rNeck, L.neckH * 0.55],
    [L.rNeck * 1.06, L.neckH + 0.03 * S],
    [0, L.neckH + 0.03 * S]
  ];
  const neckGeo = makeLatheProfile(neckPts, 14, [1.0, 1.0, 0.92], 36);
  const neckMesh = makeMesh('statue_neck', neckGeo, matWoodDark);
  neckMesh.position.set(0, L.torsoTopY - 0.018 * S, 0);
  animGroup.add(neckMesh);
  neckGeo.dispose();

  const headGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW, L.headH, L.headD, 0.052 * S, 2, 2.15, 0.94));
  const headMesh = markNamedPart(makeMesh('statue_head', headGeo, matWoodMain));
  headMesh.position.set(0, L.headCenterY, 0);
  animGroup.add(headMesh);
  headGeo.dispose();

  const browPts = [
    [-L.headW * 0.42, L.headCenterY + L.headH * 0.16, L.headD * 0.44],
    [-L.headW * 0.18, L.headCenterY + L.headH * 0.22, L.headD * 0.52],
    [0, L.headCenterY + L.headH * 0.15, L.headD * 0.53],
    [L.headW * 0.18, L.headCenterY + L.headH * 0.22, L.headD * 0.52],
    [L.headW * 0.42, L.headCenterY + L.headH * 0.16, L.headD * 0.44]
  ];
  const browGeo = makeTaperedTube(browPts, [0.018 * S, 0.026 * S, 0.022 * S, 0.026 * S, 0.018 * S], 12, 8, { capEnds: true });
  const browMesh = markNamedPart(makeMesh('statue_carved_brow', browGeo, matWoodDark));
  animGroup.add(browMesh);
  browGeo.dispose();

  const eyeRimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.052 * S, 0.032 * S, 0.012 * S, 1, 2.4));
  const eyeGeo = new THREE.SphereGeometry(0.028 * S, 12, 10);
  const earGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.024 * S, 0.068 * S], [0.034 * S, 0.048 * S], [0.038 * S, -0.048 * S], [-0.018 * S, -0.068 * S]],
    0.030 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 }
  ));
  const earPlugGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.038 * S, 10);

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const eyeRim = makeMesh(`statue_eye_rim_${side}`, eyeRimGeo, matWoodDark);
    eyeRim.position.set(sx * 0.074 * S, L.headCenterY + L.headH * 0.04, L.headD * 0.48);
    eyeRim.rotation.z = -sx * 0.12;
    animGroup.add(eyeRim);

    const eye = makeMesh(`statue_eye_${side}`, eyeGeo, matEmissive, false);
    eye.position.set(sx * 0.074 * S, L.headCenterY + L.headH * 0.04, L.headD * 0.515);
    eye.scale.set(1.22, 0.72, 0.58);
    eye.rotation.z = -sx * 0.12;
    animGroup.add(eye);

    const ear = makeMesh(`statue_ear_${side}`, earGeo, matWoodTrim);
    ear.position.set(sx * (L.headW * 0.50 + 0.012 * S), L.headCenterY - 0.008 * S, -0.01 * S);
    ear.rotation.y = sx > 0 ? 0 : Math.PI;
    animGroup.add(ear);

    const plug = makeMesh(`statue_ear_plug_${side}`, earPlugGeo, matBrass);
    plug.position.set(sx * (L.headW * 0.50 + 0.026 * S), L.headCenterY - 0.036 * S, -0.01 * S);
    plug.rotation.z = Math.PI * 0.5;
    animGroup.add(plug);
  }
  eyeRimGeo.dispose(); eyeGeo.dispose(); earGeo.dispose(); earPlugGeo.dispose();

  const noseGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.022 * S, 0.056 * S], [0.022 * S, 0.056 * S], [0.038 * S, -0.042 * S], [0, -0.052 * S], [-0.038 * S, -0.042 * S]],
    0.044 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const noseMesh = markNamedPart(makeMesh('statue_carved_nose', noseGeo, matWoodTrim));
  noseMesh.position.set(0, L.headCenterY - L.headH * 0.04, L.headD * 0.50);
  animGroup.add(noseMesh);
  noseGeo.dispose();

  const mouthGeo = makeRecessedPanel(0.155 * S, 0.058 * S, 0.032 * S, 0.012 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' });
  const mouthMesh = markNamedPart(makeMesh('statue_carved_mouth', mouthGeo, matWoodDark));
  mouthMesh.position.set(0, L.headCenterY - L.headH * 0.24, L.headD * 0.49);
  animGroup.add(mouthMesh);
  mouthGeo.dispose();

  const fangGeo = new THREE.ConeGeometry(0.013 * S, 0.034 * S, 6);
  for (const sx of [-1, 1]) {
    const fang = makeMesh(`statue_fang_${sx > 0 ? 'l' : 'r'}`, fangGeo, matBrass);
    fang.position.set(sx * 0.046 * S, L.headCenterY - L.headH * 0.22, L.headD * 0.515);
    fang.rotation.x = Math.PI;
    animGroup.add(fang);
  }
  fangGeo.dispose();

  const beardGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.058 * S, 0.022 * S], [0.058 * S, 0.022 * S], [0.038 * S, -0.052 * S], [0, -0.072 * S], [-0.038 * S, -0.052 * S]],
    0.034 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 }
  ));
  const beardMesh = makeMesh('statue_chin_carving', beardGeo, matWoodDark);
  beardMesh.position.set(0, L.headCenterY - L.headH * 0.42, L.headD * 0.44);
  animGroup.add(beardMesh);
  beardGeo.dispose();

  // 8. Layered Carved Headdress / Crown (Driven by crownTier = 1..3)
  const diademGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW * 1.06, 0.056 * S, L.headD * 1.04, 0.014 * S, 1, 2.4));
  const diademMesh = markNamedPart(makeMesh('statue_crown_diadem', diademGeo, matBrass));
  diademMesh.position.set(0, L.headTopY - 0.016 * S, 0);
  animGroup.add(diademMesh);
  diademGeo.dispose();

  const crestPts = [
    [-0.072 * S, 0],
    [0.072 * S, 0],
    [0.054 * S, 0.078 * S],
    [0, 0.145 * S],
    [-0.054 * S, 0.078 * S]
  ];
  const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crestPts, 0.036 * S, 0.008 * S, {
    axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1
  }));
  const crestMesh = markNamedPart(makeMesh('statue_crown_crest', crestGeo, matWoodTrim));
  crestMesh.position.set(0, L.headTopY - 0.008 * S, L.headD * 0.42);
  animGroup.add(crestMesh);
  crestGeo.dispose();

  if (L.crownTier >= 2) {
    const spirePts = [
      [0, 0],
      [0.145 * S, 0],
      [0.125 * S, 0.065 * S],
      [0.105 * S, 0.115 * S],
      [0.068 * S, 0.175 * S],
      [0.032 * S, 0.245 * S],
      [0, 0.285 * S]
    ];
    const spireGeo = makeLatheProfile(spirePts, 14, [1.0, 1.0, 0.92], 36);
    const spireMesh = markNamedPart(makeMesh('statue_crown_spire', spireGeo, matWoodDark));
    spireMesh.position.set(0, L.headTopY - 0.006 * S, -0.01 * S);
    animGroup.add(spireMesh);
    spireGeo.dispose();

    const wingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, -0.02 * S], [0.135 * S, 0.035 * S], [0.155 * S, 0.125 * S], [0.065 * S, 0.105 * S], [0, 0.052 * S]],
      0.028 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.009 * S, bevelSegments: 1 }
    ));
    for (const sx of [-1, 1]) {
      const wing = makeMesh(`statue_crown_flange_${sx > 0 ? 'l' : 'r'}`, wingGeo, matBrass);
      wing.position.set(sx * (L.headW * 0.46), L.headTopY - 0.010 * S, 0.01 * S);
      if (sx < 0) wing.rotation.y = Math.PI;
      animGroup.add(wing);
    }
    wingGeo.dispose();
  }

  if (L.crownTier >= 3) {
    const haloPts = [];
    for (let hi = 0; hi <= 12; hi++) {
      const a = -Math.PI * 0.12 + (hi / 12) * Math.PI * 1.24;
      haloPts.push([
        Math.cos(a) * 0.36 * S,
        L.headCenterY + 0.04 * S + Math.sin(a) * 0.34 * S,
        -L.headD * 0.48 - 0.028 * S
      ]);
    }
    const haloGeo = makeTaperedTube(haloPts, 0.026 * S, 20, 8, { capEnds: true, profile: 'strap', aspect: 1.5 });
    const haloMesh = markNamedPart(makeMesh('statue_spirit_halo', haloGeo, matWoodTrim));
    animGroup.add(haloMesh);
    haloGeo.dispose();

    const beadGeo = new THREE.SphereGeometry(L.rBead, 8, 6);
    for (let bi = 0; bi < 7; bi++) {
      const a = Math.PI * 0.12 + (bi / 6) * Math.PI * 0.76;
      const bead = makeMesh(`statue_halo_bead_${bi + 1}`, beadGeo, matBrass);
      bead.position.set(
        Math.cos(a) * 0.39 * S,
        L.headCenterY + 0.04 * S + Math.sin(a) * 0.37 * S,
        -L.headD * 0.48 - 0.028 * S
      );
      animGroup.add(bead);
    }
    beadGeo.dispose();
  }

  // 9. Plinth Ancillaries: Offering Lanterns + Asymmetric Incense Bowl
  if (L.hasOfferingLanterns) {
    const lantBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rLantern * 2.0, 0.044 * S, L.rLantern * 2.0, 0.009 * S, 1, 2.5));
    const lantPostGeo = makeLatheProfile([
      [0, 0], [0.032 * S, 0], [0.024 * S, 0.15 * S], [0.042 * S, 0.17 * S], [0, 0.17 * S]
    ], 10, null, 34);
    const lantCoreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.034 * S, 0)));
    const lantRoofGeo = makeLatheProfile([
      [0, 0], [0.072 * S, 0], [0.052 * S, 0.034 * S], [0.018 * S, 0.068 * S], [0, 0.082 * S]
    ], 10, null, 32);

    const lantX = L.plinthW * 0.5 - L.rLantern - 0.022 * S;
    const lantZ = L.plinthD * 0.5 - L.rLantern - 0.022 * S;
    for (const sx of [-1, 1]) {
      const side = sx > 0 ? 'l' : 'r';
      const lx = sx * lantX;

      const lBase = makeMesh(`offering_lantern_base_${side}`, lantBaseGeo, matStone);
      lBase.position.set(lx, L.plinthH + 0.014 * S, lantZ);
      animGroup.add(lBase);

      const lPost = makeMesh(`offering_lantern_post_${side}`, lantPostGeo, matWoodDark);
      lPost.position.set(lx, L.plinthH + 0.026 * S, lantZ);
      animGroup.add(lPost);

      const lCore = markNamedPart(makeMesh(`offering_lantern_core_${side}`, lantCoreGeo, matEmissive, false));
      lCore.position.set(lx, L.plinthH + 0.228 * S, lantZ);
      animGroup.add(lCore);

      const lRoof = makeMesh(`offering_lantern_roof_${side}`, lantRoofGeo, matBrass);
      lRoof.position.set(lx, L.plinthH + 0.264 * S, lantZ);
      animGroup.add(lRoof);
    }
    lantBaseGeo.dispose(); lantPostGeo.dispose(); lantCoreGeo.dispose(); lantRoofGeo.dispose();

    // Hero Asymmetry #2: Off-center Brass Incense Bowl with Tilted Sticks
    const bowlGeo = makeLatheProfile([
      [0, 0], [0.044 * S, 0], [0.064 * S, 0.028 * S], [0.056 * S, 0.056 * S], [0.042 * S, 0.056 * S], [0, 0.044 * S]
    ], 14, null, 34);
    const bowlX = -0.15 * S;
    const bowlZ = L.plinthD * 0.5 - 0.072 * S;
    const bowlMesh = markNamedPart(makeMesh('offering_incense_bowl', bowlGeo, matBrass));
    bowlMesh.position.set(bowlX, L.plinthH - 0.006 * S, bowlZ);
    animGroup.add(bowlMesh);
    bowlGeo.dispose();

    const stickGeo = new THREE.CylinderGeometry(0.0032 * S, 0.0032 * S, 0.088 * S, 6);
    for (let si = 0; si < 3; si++) {
      const stick = makeMesh(`offering_incense_stick_${si + 1}`, stickGeo, matWoodDark);
      stick.position.set(bowlX + (si - 1) * 0.012 * S, L.plinthH + 0.068 * S, bowlZ + (si === 1 ? 0.008 * S : -0.004 * S));
      stick.rotation.set((rand() - 0.5) * 0.22, 0, (si - 1) * 0.14 + (rand() - 0.5) * 0.08);
      animGroup.add(stick);
    }
    stickGeo.dispose();
  } else {
    // Compact asymmetric carved wood scroll resting on front-left plinth corner
    const scrollGeo = makeLatheProfile([
      [0, 0], [0.026 * S, 0], [0.026 * S, 0.15 * S], [0, 0.15 * S]
    ], 10, null, 34);
    const scrollMesh = markNamedPart(makeMesh('plinth_offering_scroll', scrollGeo, matWoodTrim));
    scrollMesh.position.set(0.22 * S, L.plinthH + 0.020 * S, L.plinthD * 0.5 - 0.062 * S);
    scrollMesh.rotation.set(0, 0.42, Math.PI * 0.5);
    animGroup.add(scrollMesh);
    scrollGeo.dispose();
  }

  // 10. Sockets & Analytical Colliders
  addSocket('front_entry', animGroup, [0, 0, L.plinthD * 0.5 + 0.12 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('roof_mount', animGroup, [0, L.crownTopY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('offering_slot', animGroup, [0.14 * S, L.plinthH, L.plinthD * 0.5 - 0.065 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(plinthMesh, {
    name: 'col_statue_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'architecture'
  });
  addAutoCollider([robeMesh, torsoMesh, headMesh], {
    name: 'col_statue_body',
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