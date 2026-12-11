// Asset: crystal_ceiling_chandelier | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Royal multi-tier faceted crystal chandelier with S-scroll brass arms, wax candles & day/night glow.
// Archetype: interactive_prop (luminaire_signage) | Rig: static_diorama | Align: auto-bottom

export const meta = {
  id: 'crystal_ceiling_chandelier',
  name: 'Crystal Ceiling Chandelier',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'ceiling',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_ceiling', 'light_source', 'day_night_emissive', 'customizable_colorway'],
  sceneTags: ['chandelier', 'crystal', 'lamp', 'lighting', 'royal', 'interior', 'luxury'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top ceiling canopy rose anchor for mounting to ceiling beams or architectural domes',
    interior_socket: 'Central chandelier core anchor for ambient light or sparkle VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_gilded',
      options: ['royal_gilded', 'antique_bronze', 'silver_ice']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    armCount: {
      type: 'number',
      group: 'structure',
      default: 6,
      min: 4,
      max: 8,
      step: 2
    },
    hasUpperTier: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    chainLength: {
      type: 'number',
      group: 'proportion',
      default: 0.42,
      min: 0.24,
      max: 0.72,
      step: 0.08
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
      label: 'Royal Gilded Ballroom',
      values: { colorway: 'royal_gilded', accentColor: '', armCount: 6, hasUpperTier: true, chainLength: 0.42, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Silver Parlor',
      values: { colorway: 'silver_ice', accentColor: '', armCount: 4, hasUpperTier: false, chainLength: 0.24, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Palace 8-Arm',
      values: { colorway: 'royal_gilded', accentColor: '', armCount: 8, hasUpperTier: true, chainLength: 0.64, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Candlelit Bronze Evening',
      values: { colorway: 'antique_bronze', accentColor: '#FF9E2C', armCount: 6, hasUpperTier: true, chainLength: 0.48, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Single-Tier Frost',
      values: { colorway: 'silver_ice', accentColor: '#00E5FF', armCount: 8, hasUpperTier: false, chainLength: 0.32, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'ornate_wall_sconce',
    'standing_brass_candelabra',
    'stained_glass_pendant_lamp',
    'velvet_banquet_drape'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeLatheProfile, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_gilded', 'antique_bronze', 'silver_ice'], 'royal_gilded');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const armCountRaw = clampInt(options.armCount, 4, 8, 6);
  const armCount = armCountRaw % 2 === 0 ? armCountRaw : Math.min(8, armCountRaw + 1);
  const hasUpperTier = options.hasUpperTier !== undefined ? Boolean(options.hasUpperTier) : true;
  const chainLength = clamp(options.chainLength, 0.24, 0.72, 0.42);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, armCount, hasUpperTier, chainLength, nightMode, scale: scaleVal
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
    royal_gilded:   { metal: '#D4A24C', dark: '#5A4020', velvet: '#7C1F32', wax: '#FFF5E1', crystal: '#CFEFFF', flame: '#FF9E2C' },
    antique_bronze: { metal: '#9E7342', dark: '#3D2E22', velvet: '#3A4636', wax: '#F4E6C8', crystal: '#DFEEF7', flame: '#FFB347' },
    silver_ice:     { metal: '#BCC8D6', dark: '#4C5666', velvet: '#2E3F6B', wax: '#F7FAFF', crystal: '#B8EAFF', flame: '#7BE8FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_gilded;
  const flameHex = resolveHex(accentColor, pal.flame);

  const S = scaleVal;
  const finialH = 0.16 * S;
  const hubBotY = finialH - 0.015 * S;
  const hubTopY = hubBotY + 0.22 * S;
  const hubMidY = (hubBotY + hubTopY) * 0.5;
  const rHub = 0.135 * S;
  const balusterBotY = hubTopY - 0.018 * S;
  const balusterTopY = balusterBotY + 0.52 * S;
  const crownY = balusterBotY + 0.34 * S;
  const rCrown = 0.24 * S;
  const rArm = 0.46 * S;
  const armTipY = hubMidY + 0.15 * S;
  const rBobeche = 0.068 * S;
  const candleH = 0.165 * S;
  const rCandle = 0.019 * S;
  const chainLen = chainLength * S;
  const chainStartY = balusterTopY + 0.035 * S;
  const canopyBotY = chainStartY + chainLen - 0.015 * S;
  const canopyH = 0.095 * S;
  const canopyTopY = canopyBotY + canopyH;
  const rCanopy = 0.15 * S;

  const L = strictLayout({
    S, armCount, hasUpperTier, finialH, hubBotY, hubTopY, hubMidY, rHub,
    balusterBotY, balusterTopY, crownY, rCrown, rArm, armTipY, rBobeche,
    candleH, rCandle, chainLen, chainStartY, canopyBotY, canopyH, canopyTopY, rCanopy
  });

  const matMetal = makeMat('mat_chandelier_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: Math.min(0.28, roleProfile.roughnessLadder.metal || 0.26),
    metalness: 0.56,
    hdrMetalness: 0.90,
    weathering: roleProfile.weatheringPreset
  });
  const matDark = makeMat('mat_chandelier_dark', 'secondary_trim', {
    color: pal.dark,
    roughness: 0.38,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matVelvet = makeMat('mat_chandelier_velvet', 'cloth_accent', {
    color: pal.velvet,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matWax = makeMat('mat_chandelier_wax', 'primary_surface', {
    color: pal.wax,
    roughness: 0.68,
    metalness: 0.02
  });
  const matCrystal = makeMat('mat_chandelier_crystal', 'glass_clear', {
    color: pal.crystal,
    roughness: 0.10,
    metalness: 0.18,
    transparent: true,
    opacity: 0.84,
    depthWrite: false,
    side: THREE.FrontSide,
    hdrClearcoat: 0.85,
    hdrClearcoatRoughness: 0.08
  });
  const matFlame = makeMat('mat_chandelier_flame', 'emissive_core', {
    color: flameHex,
    roughness: 0.14,
    metalness: 0.05,
    emissive: flameHex,
    emissiveIntensity: nightMode ? 2.15 : 0.45,
    dayEmissive: flameHex,
    dayEmissiveIntensity: 0.45,
    nightEmissive: flameHex,
    nightEmissiveIntensity: 2.15,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_gilded;
    const fHex = rHex(applied.accentColor, p.flame);
    if (matByName.mat_chandelier_metal) matByName.mat_chandelier_metal.color.set(p.metal);
    if (matByName.mat_chandelier_dark) matByName.mat_chandelier_dark.color.set(p.dark);
    if (matByName.mat_chandelier_velvet) matByName.mat_chandelier_velvet.color.set(p.velvet);
    if (matByName.mat_chandelier_wax) matByName.mat_chandelier_wax.color.set(p.wax);
    if (matByName.mat_chandelier_crystal) matByName.mat_chandelier_crystal.color.set(p.crystal);
    if (matByName.mat_chandelier_flame) {
      matByName.mat_chandelier_flame.color.set(fHex);
      setDayEmissive(matByName.mat_chandelier_flame, fHex, 0.45);
      setNightEmissive(matByName.mat_chandelier_flame, fHex, 2.15);
    }
  });

  const latheSeg = lodSeg(16, 10);
  const prismSeg = lodSeg(8, 6);

  // 1. Bottom Crystal Finial Pendant + Brass Calyx
  const finialGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, 0],
    [0.022 * S, 0.028 * S],
    [0.056 * S, 0.072 * S],
    [0.044 * S, 0.118 * S],
    [0.020 * S, 0.148 * S],
    [0, 0.155 * S]
  ], prismSeg)));
  const finialMesh = markNamedPart(makeMesh('chandelier_finial_crystal', finialGeo, matCrystal));
  finialMesh.position.set(0, 0, 0);
  animGroup.add(finialMesh);
  finialGeo.dispose();

  const calyxGeo = makeLatheProfile([
    [0, L.finialH - 0.032 * S],
    [0.046 * S, L.finialH - 0.024 * S],
    [0.064 * S, L.finialH - 0.004 * S],
    [0.048 * S, L.finialH + 0.022 * S],
    [0, L.finialH + 0.025 * S]
  ], latheSeg);
  const calyxMesh = markNamedPart(makeMesh('chandelier_finial_calyx', calyxGeo, matDark));
  animGroup.add(calyxMesh);
  calyxGeo.dispose();

  // 2. Lower Main Hub Bowl + Equatorial Rim & Studs
  const hubGeo = makeLatheProfile([
    [0, L.hubBotY],
    [0.055 * S, L.hubBotY + 0.012 * S],
    [0.112 * S, L.hubBotY + 0.055 * S],
    [L.rHub, L.hubMidY - 0.012 * S],
    [L.rHub + 0.012 * S, L.hubMidY + 0.010 * S],
    [L.rHub * 0.92, L.hubMidY + 0.042 * S],
    [0.088 * S, L.hubTopY - 0.020 * S],
    [0.062 * S, L.hubTopY],
    [0, L.hubTopY]
  ], latheSeg);
  const hubMesh = markNamedPart(makeMesh('chandelier_lower_hub', hubGeo, matMetal));
  animGroup.add(hubMesh);
  hubGeo.dispose();

  const hubBandGeo = makeLatheProfile([
    [0, L.hubMidY - 0.018 * S],
    [L.rHub + 0.018 * S, L.hubMidY - 0.014 * S],
    [L.rHub + 0.022 * S, L.hubMidY + 0.004 * S],
    [L.rHub + 0.016 * S, L.hubMidY + 0.018 * S],
    [0, L.hubMidY + 0.020 * S]
  ], latheSeg);
  const hubBand = makeMesh('chandelier_hub_collar', hubBandGeo, matDark);
  animGroup.add(hubBand);
  hubBandGeo.dispose();

  // 3. Turned Central Baluster Column + Velvet Accent Sleeve
  const balusterGeo = makeLatheProfile([
    [0, L.balusterBotY],
    [0.068 * S, L.balusterBotY + 0.018 * S],
    [0.044 * S, L.balusterBotY + 0.075 * S],
    [0.082 * S, L.balusterBotY + 0.145 * S],
    [0.058 * S, L.balusterBotY + 0.210 * S],
    [0.036 * S, L.balusterBotY + 0.285 * S],
    [0.066 * S, L.balusterBotY + 0.365 * S],
    [0.042 * S, L.balusterBotY + 0.445 * S],
    [0.054 * S, L.balusterTopY - 0.018 * S],
    [0.028 * S, L.balusterTopY],
    [0, L.balusterTopY]
  ], latheSeg);
  const balusterMesh = markNamedPart(makeMesh('chandelier_central_baluster', balusterGeo, matMetal));
  animGroup.add(balusterMesh);
  balusterGeo.dispose();

  const velvetSleeveGeo = makeLatheProfile([
    [0, L.balusterBotY + 0.220 * S],
    [0.056 * S, L.balusterBotY + 0.228 * S],
    [0.048 * S, L.balusterBotY + 0.280 * S],
    [0.058 * S, L.balusterBotY + 0.330 * S],
    [0, L.balusterBotY + 0.338 * S]
  ], latheSeg);
  const velvetSleeve = markNamedPart(makeMesh('chandelier_velvet_sleeve', velvetSleeveGeo, matVelvet));
  animGroup.add(velvetSleeve);
  velvetSleeveGeo.dispose();

  const crystalOrbGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * S, 1)));
  const crystalOrb = markNamedPart(makeMesh('chandelier_center_crystal_orb', crystalOrbGeo, matCrystal));
  crystalOrb.position.set(0, L.balusterBotY + 0.145 * S, 0);
  crystalOrb.scale.set(1.28, 0.86, 1.28);
  animGroup.add(crystalOrb);
  crystalOrbGeo.dispose();

  // 4. Shared Sub-Part Geometries for Radial Arms, Bobeches, Candles, Flames & Prisms
  const bobecheGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
    [0, -0.020 * S],
    [0.026 * S, -0.016 * S],
    [L.rBobeche, 0.008 * S],
    [L.rBobeche * 0.94, 0.018 * S],
    [0.028 * S, 0.006 * S],
    [0, 0.004 * S]
  ], prismSeg)));

  const cupGeo = makeLatheProfile([
    [0, -0.026 * S],
    [0.032 * S, -0.020 * S],
    [0.036 * S, 0.012 * S],
    [0.026 * S, 0.022 * S],
    [0, 0.022 * S]
  ], lodSeg(12, 8));

  const candleGeo = makeLatheProfile([
    [0, 0],
    [L.rCandle, 0.004 * S],
    [L.rCandle * 0.96, L.candleH * 0.78],
    [L.rCandle * 1.08, L.candleH * 0.90],
    [L.rCandle * 0.88, L.candleH],
    [0, L.candleH]
  ], lodSeg(12, 8));

  const flameGeo = makeLatheProfile([
    [0, 0],
    [0.011 * S, 0.012 * S],
    [0.014 * S, 0.028 * S],
    [0.008 * S, 0.052 * S],
    [0, 0.068 * S]
  ], lodSeg(10, 8));

  const dropPrismGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.019 * S, 0)));
  const studGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);

  const armTipPositions = [];
  const armMidPositions = [];

  // 5. Radial S-Scroll Arms, Candles, Bobeches & Hanging Crystal Prisms
  for (let i = 0; i < L.armCount; i++) {
    const ang = (i / L.armCount) * Math.PI * 2;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);

    const p0 = [ca * (L.rHub - 0.022 * S), L.hubMidY - 0.010 * S, sa * (L.rHub - 0.022 * S)];
    const p1 = [ca * (L.rHub + 0.085 * S), L.hubMidY - 0.078 * S, sa * (L.rHub + 0.085 * S)];
    const p2 = [ca * (L.rArm * 0.64), L.hubMidY - 0.086 * S, sa * (L.rArm * 0.64)];
    const p3 = [ca * (L.rArm * 0.92), L.armTipY - 0.075 * S, sa * (L.rArm * 0.92)];
    const p4 = [ca * L.rArm, L.armTipY - 0.012 * S, sa * L.rArm];

    const armGeo = makeTaperedTube(
      [p0, p1, p2, p3, p4],
      [0.020 * S, 0.016 * S, 0.014 * S, 0.012 * S, 0.015 * S],
      lodSeg(14, 10),
      lodSeg(8, 6),
      { profile: 'round' }
    );
    const armMesh = makeMesh(`chandelier_arm_${i + 1}`, armGeo, matMetal);
    animGroup.add(armMesh);
    armGeo.dispose();

    // Lower scroll structural brace connecting hub underside to arm belly
    makeStrutBetween(
      `chandelier_arm_brace_${i + 1}`,
      [ca * (L.rHub * 0.65), L.hubBotY + 0.032 * S, sa * (L.rHub * 0.65)],
      [ca * (L.rArm * 0.44), L.hubMidY - 0.078 * S, sa * (L.rArm * 0.44)],
      [0.009 * S, 0.008 * S],
      matDark,
      { embed: 0.014 * S, radialSeg: 6, parent: animGroup }
    );

    // Hub perimeter rosette stud
    const stud = makeMesh(`chandelier_hub_stud_${i + 1}`, studGeo, matMetal);
    stud.position.set(ca * (L.rHub + 0.022 * S), L.hubMidY + 0.002 * S, sa * (L.rHub + 0.022 * S));
    animGroup.add(stud);

    const tipX = ca * L.rArm;
    const tipZ = sa * L.rArm;
    armTipPositions.push([tipX, L.armTipY, tipZ]);
    armMidPositions.push([ca * (L.rArm * 0.84), L.armTipY - 0.068 * S, sa * (L.rArm * 0.84)]);

    // Brass drip cup & faceted crystal bobeche
    const cup = makeMesh(`chandelier_cup_${i + 1}`, cupGeo, matDark);
    cup.position.set(tipX, L.armTipY, tipZ);
    animGroup.add(cup);

    const bobeche = makeMesh(`chandelier_bobeche_${i + 1}`, bobecheGeo, matCrystal);
    bobeche.position.set(tipX, L.armTipY + 0.006 * S, tipZ);
    animGroup.add(bobeche);

    // Beeswax candle & glowing flame
    const candle = makeMesh(`chandelier_candle_${i + 1}`, candleGeo, matWax);
    candle.position.set(tipX, L.armTipY + 0.012 * S, tipZ);
    animGroup.add(candle);

    const flame = makeMesh(`chandelier_flame_${i + 1}`, flameGeo, matFlame, false);
    flame.position.set(tipX, L.armTipY + L.candleH + 0.004 * S, tipZ);
    animGroup.add(flame);

    // Twin hanging crystal prism drops suspended from each bobeche rim
    for (let dIdx = 0; dIdx < 2; dIdx++) {
      const dAng = ang + (dIdx === 0 ? -0.58 : 0.58);
      const px = tipX + Math.cos(dAng) * (L.rBobeche * 0.78);
      const pz = tipZ + Math.sin(dAng) * (L.rBobeche * 0.78);
      const pinTopY = L.armTipY + 0.004 * S;
      const dropY = L.armTipY - 0.064 * S;

      makeStrutBetween(
        `chandelier_drop_pin_${i + 1}_${dIdx + 1}`,
        [px, pinTopY, pz],
        [px, dropY + 0.022 * S, pz],
        0.0038 * S,
        matMetal,
        { embed: 0.008 * S, radialSeg: 5, parent: animGroup }
      );

      const drop = makeMesh(`chandelier_drop_${i + 1}_${dIdx + 1}`, dropPrismGeo, matCrystal);
      drop.position.set(px, dropY, pz);
      drop.scale.set(0.85, 1.75, 0.85);
      animGroup.add(drop);
    }
  }

  // 6. Lower Perimeter Crystal Garland Festoons (Catenary Swags between Arms)
  for (let i = 0; i < L.armCount; i++) {
    const a = armTipPositions[i];
    const b = armTipPositions[(i + 1) % L.armCount];
    const midX = (a[0] + b[0]) * 0.5 * 0.95;
    const midZ = (a[2] + b[2]) * 0.5 * 0.95;
    const q1X = a[0] * 0.75 + b[0] * 0.25;
    const q1Z = a[2] * 0.75 + b[2] * 0.25;
    const q3X = a[0] * 0.25 + b[0] * 0.75;
    const q3Z = a[2] * 0.25 + b[2] * 0.75;

    const swagGeo = makeTaperedTube(
      [
        [a[0], a[1] - 0.004 * S, a[2]],
        [q1X, a[1] - 0.062 * S, q1Z],
        [midX, a[1] - 0.092 * S, midZ],
        [q3X, b[1] - 0.062 * S, q3Z],
        [b[0], b[1] - 0.004 * S, b[2]]
      ],
      [0.008 * S, 0.010 * S, 0.012 * S, 0.010 * S, 0.008 * S],
      lodSeg(10, 8),
      lodSeg(6, 5),
      { profile: 'round' }
    );
    const swagMesh = makeMesh(`chandelier_lower_festoon_${i + 1}`, swagGeo, matCrystal);
    animGroup.add(swagMesh);
    swagGeo.dispose();
  }

  // 7. Optional Upper Crystal Crown Tier & Sweeping Upper-to-Lower Swags
  if (L.hasUpperTier) {
    const crownRingGeo = new THREE.TorusGeometry(L.rCrown, 0.014 * S, lodSeg(8, 6), lodSeg(24, 16));
    const crownRing = markNamedPart(makeMesh('chandelier_upper_crown_ring', crownRingGeo, matMetal));
    crownRing.rotation.x = Math.PI / 2;
    crownRing.position.set(0, L.crownY, 0);
    animGroup.add(crownRing);
    crownRingGeo.dispose();

    const crownTrimGeo = new THREE.TorusGeometry(L.rCrown - 0.012 * S, 0.009 * S, 6, lodSeg(20, 14));
    const crownTrim = makeMesh('chandelier_upper_crown_trim', crownTrimGeo, matDark);
    crownTrim.rotation.x = Math.PI / 2;
    crownTrim.position.set(0, L.crownY - 0.014 * S, 0);
    animGroup.add(crownTrim);
    crownTrimGeo.dispose();

    for (let s = 0; s < 4; s++) {
      const sAng = (s / 4) * Math.PI * 2 + Math.PI / 4;
      makeStrutBetween(
        `chandelier_crown_spoke_${s + 1}`,
        [0, L.crownY - 0.025 * S, 0],
        [Math.cos(sAng) * L.rCrown, L.crownY, Math.sin(sAng) * L.rCrown],
        [0.010 * S, 0.008 * S],
        matDark,
        { embed: 0.016 * S, radialSeg: 6, parent: animGroup }
      );
    }

    const spireGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
    for (let i = 0; i < L.armCount; i++) {
      const ang = (i / L.armCount) * Math.PI * 2;
      const cx = Math.cos(ang) * L.rCrown;
      const cz = Math.sin(ang) * L.rCrown;

      const spire = makeMesh(`chandelier_crown_spire_${i + 1}`, spireGeo, matCrystal);
      spire.position.set(cx, L.crownY + 0.048 * S, cz);
      spire.scale.set(0.85, 2.35, 0.85);
      animGroup.add(spire);

      const midPt = armMidPositions[i];
      const upperSwagGeo = makeTaperedTube(
        [
          [cx, L.crownY - 0.006 * S, cz],
          [(cx * 0.65 + midPt[0] * 0.35), (L.crownY * 0.62 + midPt[1] * 0.38) - 0.055 * S, (cz * 0.65 + midPt[2] * 0.35)],
          [(cx * 0.30 + midPt[0] * 0.70), (L.crownY * 0.28 + midPt[1] * 0.72) - 0.045 * S, (cz * 0.30 + midPt[2] * 0.70)],
          [midPt[0], midPt[1] + 0.012 * S, midPt[2]]
        ],
        [0.007 * S, 0.010 * S, 0.010 * S, 0.007 * S],
        lodSeg(10, 8),
        lodSeg(6, 5),
        { profile: 'round' }
      );
      const upperSwag = makeMesh(`chandelier_upper_swag_${i + 1}`, upperSwagGeo, matCrystal);
      animGroup.add(upperSwag);
      upperSwagGeo.dispose();
    }
    spireGeo.dispose();
  }

  // 8. Suspension Loop, Interlocking Chain Links & Ceiling Canopy Rose
  const loopGeo = new THREE.TorusGeometry(0.032 * S, 0.010 * S, 7, 14);
  const lowerLoop = markNamedPart(makeMesh('chandelier_suspension_loop', loopGeo, matDark));
  lowerLoop.position.set(0, L.balusterTopY + 0.016 * S, 0);
  animGroup.add(lowerLoop);
  loopGeo.dispose();

  const linkStep = 0.052 * S;
  const linkCount = Math.max(3, Math.round(L.chainLen / linkStep));
  const actualStep = L.chainLen / linkCount;
  const chainLinkGeo = new THREE.TorusGeometry(0.022 * S, 0.0075 * S, 6, 10);
  for (let c = 0; c < linkCount; c++) {
    const link = makeMesh(`chandelier_chain_link_${c + 1}`, chainLinkGeo, c % 2 === 0 ? matMetal : matDark);
    link.scale.set(0.76, 1.45, 0.76);
    link.rotation.y = (c % 2) * (Math.PI / 2);
    link.position.set(0, L.chainStartY + actualStep * (c + 0.5), 0);
    animGroup.add(link);
  }
  chainLinkGeo.dispose();

  const canopyGeo = makeLatheProfile([
    [0, L.canopyBotY - 0.012 * S],
    [0.034 * S, L.canopyBotY],
    [0.068 * S, L.canopyBotY + L.canopyH * 0.35],
    [L.rCanopy * 0.88, L.canopyBotY + L.canopyH * 0.72],
    [L.rCanopy, L.canopyTopY - 0.014 * S],
    [L.rCanopy * 0.96, L.canopyTopY],
    [0, L.canopyTopY]
  ], latheSeg);
  const canopyMesh = markNamedPart(makeMesh('chandelier_ceiling_canopy', canopyGeo, matMetal));
  animGroup.add(canopyMesh);
  canopyGeo.dispose();

  const canopyRimGeo = new THREE.TorusGeometry(L.rCanopy * 0.96, 0.011 * S, 7, lodSeg(20, 14));
  const canopyRim = makeMesh('chandelier_canopy_rim', canopyRimGeo, matDark);
  canopyRim.rotation.x = Math.PI / 2;
  canopyRim.position.set(0, L.canopyTopY - 0.012 * S, 0);
  animGroup.add(canopyRim);
  canopyRimGeo.dispose();

  // Baroque Rosette Crest Decal on Canopy Top Face (Top-Down Polish)
  const matRosetteDecal = makeCanvasDecal('mat_chandelier_rosette_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#3E2B14';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#D4A24C';
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.ellipse(cx + Math.cos(a) * w * 0.24, cy + Math.sin(a) * w * 0.24, w * 0.11, w * 0.045, a, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#FFF5E1';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.10, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.30 });

  mountSurfaceDecal('chandelier_canopy_rosette', canopyMesh, matRosetteDecal, [L.rCanopy * 1.65, L.rCanopy * 1.65], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  bobecheGeo.dispose();
  cupGeo.dispose();
  candleGeo.dispose();
  flameGeo.dispose();
  dropPrismGeo.dispose();
  studGeo.dispose();

  // 9. Sockets & Analytical Physics Collider
  addSocket('top_stack', animGroup, [0, L.canopyTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pipe_port']
  });
  addSocket('interior_socket', animGroup, [0, L.hubMidY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_chandelier_body',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}