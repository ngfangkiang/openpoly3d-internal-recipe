// Asset: crystal_skull_curio | Pack: detective_mystery_pack | OpenPoly3D V1.0 Recipe
// Sculpted faceted crystal skull curio on stepped octagonal plinth with velvet cushion, brass cradle claws, cranial reliquary core, and optional orbiting armillary ring.

export const meta = {
  id: 'crystal_skull_curio',
  name: 'Crystal Skull Curio',
  pack: 'detective_mystery_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'mystery_artifact', 'display_curio', 'customizable_colorway'],
  sceneTags: ['crystal', 'skull', 'curio', 'relic', 'mystery', 'detective', 'artifact', 'loot', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center grip and pickup anchor for collecting or displaying the crystal skull curio'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'amethyst_quartz',
      options: ['amethyst_quartz', 'clear_rock_crystal', 'emerald_jade']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plinthHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.11,
      min: 0.07,
      max: 0.16,
      step: 0.015
    },
    hasArmillaryRing: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Amethyst Quartz Curio',
      values: { colorway: 'amethyst_quartz', accentColor: '', plinthHeight: 0.11, hasArmillaryRing: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Rock Crystal',
      values: { colorway: 'clear_rock_crystal', accentColor: '', plinthHeight: 0.07, hasArmillaryRing: false, nightMode: false, scale: 0.78 }
    },
    grand_max: {
      label: 'Grand Jade Reliquary',
      values: { colorway: 'emerald_jade', accentColor: '', plinthHeight: 0.16, hasArmillaryRing: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Awakened Astral Skull',
      values: { colorway: 'amethyst_quartz', accentColor: '#00E5FF', plinthHeight: 0.125, hasArmillaryRing: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Bare Obsidian Pedestal',
      values: { colorway: 'emerald_jade', accentColor: '#FF9E2C', plinthHeight: 0.085, hasArmillaryRing: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'detective_magnifying_glass',
    'antique_brass_compass',
    'sealed_evidence_dossier',
    'curio_velvet_display_tray'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    makeOffsetGroup, mountPivotAtLocal, inferPropVfxRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight, makeBeveledExtrude,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['amethyst_quartz', 'clear_rock_crystal', 'emerald_jade'], 'amethyst_quartz');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plinthHeight = clamp(options.plinthHeight, 0.07, 0.16, 0.11);
  const hasArmillaryRing = options.hasArmillaryRing !== undefined ? Boolean(options.hasArmillaryRing) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, plinthHeight, hasArmillaryRing, nightMode, scale: S
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    rarity: colorway === 'emerald_jade' ? 'legendary' : colorway === 'amethyst_quartz' ? 'epic' : 'rare'
  });

  const PALETTES = {
    amethyst_quartz: {
      crystal: '#9D7CE8',
      dome: '#D6C6FF',
      wood: '#5A3825',
      velvet: '#7E243A',
      brass: '#D4A24C',
      cavity: '#231C30',
      glow: '#C77DFF'
    },
    clear_rock_crystal: {
      crystal: '#C4E4F7',
      dome: '#E8F7FF',
      wood: '#4B3A2E',
      velvet: '#27466E',
      brass: '#C9B182',
      cavity: '#1F2936',
      glow: '#00E5FF'
    },
    emerald_jade: {
      crystal: '#49B886',
      dome: '#BFF5DA',
      wood: '#3D2B22',
      velvet: '#5C2232',
      brass: '#E2B44F',
      cavity: '#172922',
      glow: '#38F29A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.amethyst_quartz;
  const glowHex = resolveHex(accentColor, pal.glow);

  const plinthH = plinthHeight * S;
  const rPlinth = 0.145 * S;
  const velvetH = 0.018 * S;
  const skullBotY = plinthH + velvetH - 0.006 * S;
  const rCranium = 0.104 * S;
  const craniumCenterY = skullBotY + 0.142 * S;
  const craniumCenterZ = -0.010 * S;
  const skullCenterY = skullBotY + 0.128 * S;
  const rMaxSkull = 0.142 * S;
  const rRing = rMaxSkull + 0.038 * S;
  const crownTopY = craniumCenterY + rCranium * 1.04;

  const L = strictLayout({
    S, plinthH, rPlinth, velvetH, skullBotY,
    rCranium, craniumCenterY, craniumCenterZ, skullCenterY, rMaxSkull, rRing, crownTopY
  });

  const matWood = makeMat('mat_curio_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.03,
    microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matVelvet = makeMat('mat_curio_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0,
    microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_curio_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    weathering: roleProfile.weatheringPreset
  });
  const matRing = makeMat('mat_curio_armillary', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
    aoAxis: 'radial_y'
  });
  const matCrystal = makeMat('mat_skull_crystal', 'stone_mineral', {
    color: pal.crystal, roughness: 0.14, metalness: 0.16,
    aoMode: 'cool', aoBottom: 0.78, aoTop: 1.0
  });
  const matDome = makeMat('mat_skull_crown_dome', 'glass_clear', {
    color: pal.dome, roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.44, side: THREE.FrontSide, depthWrite: false
  });
  const matCavity = makeMat('mat_skull_cavity', 'secondary_trim', {
    color: pal.cavity, roughness: 0.82, metalness: 0.04
  });
  const matCore = makeMat('mat_skull_core', 'emissive_core', {
    color: glowHex, roughness: 0.10, metalness: 0.18,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.amethyst_quartz;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_curio_wood) matByName.mat_curio_wood.color.set(p.wood);
    if (matByName.mat_curio_velvet) matByName.mat_curio_velvet.color.set(p.velvet);
    if (matByName.mat_curio_brass) matByName.mat_curio_brass.color.set(p.brass);
    if (matByName.mat_curio_armillary) matByName.mat_curio_armillary.color.set(p.brass);
    if (matByName.mat_skull_crystal) matByName.mat_skull_crystal.color.set(p.crystal);
    if (matByName.mat_skull_crown_dome) matByName.mat_skull_crown_dome.color.set(p.dome);
    if (matByName.mat_skull_cavity) matByName.mat_skull_cavity.color.set(p.cavity);
    if (matByName.mat_skull_core) {
      matByName.mat_skull_core.color.set(gHex);
      setDayEmissive(matByName.mat_skull_core, gHex, 0.28);
      setNightEmissive(matByName.mat_skull_core, gHex, 1.50);
    }
  });

  // --- 1. Stepped Octagonal Curio Plinth & Velvet Cushion ---
  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlinth, 0],
    [L.rPlinth, L.plinthH * 0.24],
    [L.rPlinth * 0.90, L.plinthH * 0.34],
    [L.rPlinth * 0.85, L.plinthH * 0.78],
    [L.rPlinth * 0.93, L.plinthH * 0.90],
    [L.rPlinth * 0.88, L.plinthH],
    [0, L.plinthH]
  ], 8));
  const plinthMesh = markNamedPart(makeMesh('curio_plinth_base', plinthGeo, matWood));
  plinthMesh.rotation.y = Math.PI / 8;
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const trimBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthH * 0.74],
    [L.rPlinth * 0.89, L.plinthH * 0.74],
    [L.rPlinth * 0.955, L.plinthH * 0.85],
    [L.rPlinth * 0.91, L.plinthH + 0.004 * S],
    [L.rPlinth * 0.78, L.plinthH + 0.004 * S],
    [0, L.plinthH * 0.95]
  ], 8));
  const trimBand = markNamedPart(makeMesh('curio_plinth_bezel', trimBandGeo, matBrass));
  trimBand.rotation.y = Math.PI / 8;
  animGroup.add(trimBand);
  trimBandGeo.dispose();

  const velvetGeo = makeLatheProfile([
    [0, L.plinthH - 0.002 * S],
    [L.rPlinth * 0.74, L.plinthH - 0.002 * S],
    [L.rPlinth * 0.72, L.plinthH + L.velvetH * 0.65],
    [L.rPlinth * 0.54, L.plinthH + L.velvetH],
    [0, L.plinthH + L.velvetH * 1.05]
  ], lodSeg(16, 10));
  const velvetMesh = markNamedPart(makeMesh('curio_velvet_cushion', velvetGeo, matVelvet));
  animGroup.add(velvetMesh);
  velvetGeo.dispose();

  // Plinth corner brass feet studs & rear registry medallion (back_34 detail)
  const footStudGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4 + Math.PI / 8;
    const stud = makeMesh(`plinth_bezel_rivet_${i + 1}`, footStudGeo, matBrass);
    stud.position.set(Math.cos(a) * L.rPlinth * 0.91, L.plinthH * 0.84, Math.sin(a) * L.rPlinth * 0.91);
    animGroup.add(stud);
  }
  footStudGeo.dispose();

  // Front beveled museum plaque + engraved decal
  const plaqueW = 0.098 * S;
  const plaqueH = Math.min(0.044 * S, L.plinthH * 0.44);
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.014 * S, 0.004 * S, 1, 2.8));
  const plaqueMesh = markNamedPart(makeMesh('curio_front_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, L.plinthH * 0.52, L.rPlinth * 0.85);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_curio_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#332512';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E5BE67';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F8E3A3';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CURIO #047', w * 0.5, h * 0.44, w - 34);
    ctx2d.fillStyle = '#C79B42';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('CRYSTAL RELIC', w * 0.5, h * 0.74, w - 36);
  }, { width: 256, height: 112, roughness: 0.34, metalness: 0.24 });
  mountSurfaceDecal('curio_plaque_label', plaqueMesh, matPlaqueDecal, [plaqueW * 0.88, plaqueH * 0.80], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  // Back-3/4 brass wind-key / wax-seal emblem on rear face of plinth
  const rearMedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.024 * S, 0.007 * S], [0.017 * S, 0.012 * S], [0, 0.012 * S]
  ], 10));
  const rearMed = makeMesh('curio_rear_seal', rearMedGeo, matBrass);
  rearMed.rotation.x = -Math.PI * 0.5;
  rearMed.position.set(0, L.plinthH * 0.52, -L.rPlinth * 0.85);
  animGroup.add(rearMed);
  rearMedGeo.dispose();

  // --- 2. Four Curved Brass Cradle Claws Supporting the Skull ---
  const clawAngles = [0.24 * Math.PI, 0.76 * Math.PI, -0.24 * Math.PI, -0.76 * Math.PI];
  for (let i = 0; i < 4; i++) {
    const a = clawAngles[i];
    const ca = Math.cos(a), sa = Math.sin(a);
    const rFoot = L.rPlinth * 0.72;
    const rMid = L.rCranium * 0.96;
    const rTip = L.rCranium * 0.76;
    const clawGeo = makeTaperedTube([
      [ca * rFoot, L.plinthH - 0.006 * S, sa * rFoot],
      [ca * (rFoot * 0.96), L.plinthH + 0.038 * S, sa * (rFoot * 0.96)],
      [ca * rMid, L.skullBotY + 0.068 * S, sa * rMid + (sa > 0 ? 0.008 * S : -0.004 * S)],
      [ca * rTip, L.skullBotY + 0.092 * S, sa * rTip + (sa > 0 ? 0.006 * S : -0.004 * S)]
    ], [0.011 * S, 0.010 * S, 0.008 * S, 0.005 * S], 10, 6, { profile: 'strap', aspect: 1.4 });
    animGroup.add(makeMesh(`curio_cradle_claw_${i + 1}`, clawGeo, matBrass));
    clawGeo.dispose();
  }

  // --- 3. Sculpted Faceted Crystal Skull (Primary + Secondary + Tertiary) ---
  // Main faceted cranium dome
  const craniumGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(L.rCranium, {
    wSeg: lodSeg(12, 8), hSeg: lodSeg(10, 7),
    amp: 0.035, freq: 2.2, scaleX: 0.94, scaleY: 1.02, scaleZ: 1.12, seed: 19
  })));
  const craniumMesh = markNamedPart(makeMesh('skull_cranium', craniumGeo, matCrystal));
  craniumMesh.position.set(0, L.craniumCenterY, L.craniumCenterZ);
  animGroup.add(craniumMesh);
  craniumGeo.dispose();

  // Occipital faceted crest on back of skull (back_34 sculptural detail)
  const occiputGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(
    L.rCranium * 1.18, L.rCranium * 0.92, L.rCranium * 0.72, 0.028 * S, 1, 2.3, 0.88
  )));
  const occiputMesh = makeMesh('skull_occipital_dome', occiputGeo, matCrystal);
  occiputMesh.position.set(0, L.craniumCenterY - 0.018 * S, L.craniumCenterZ - L.rCranium * 0.56);
  occiputMesh.rotation.x = 0.24;
  animGroup.add(occiputMesh);
  occiputGeo.dispose();

  // Cranial sagittal suture ridge (top_down & back_34 detail)
  const sutureGeo = makeTaperedTube([
    [0, L.craniumCenterY + L.rCranium * 0.78, L.craniumCenterZ + L.rCranium * 0.62],
    [0, L.craniumCenterY + L.rCranium * 1.00, L.craniumCenterZ + 0.008 * S],
    [0, L.craniumCenterY + L.rCranium * 0.84, L.craniumCenterZ - L.rCranium * 0.74],
    [0, L.craniumCenterY + L.rCranium * 0.22, L.craniumCenterZ - L.rCranium * 1.06]
  ], [0.005 * S, 0.007 * S, 0.006 * S, 0.004 * S], 10, 5, { profile: 'd_trim' });
  animGroup.add(makeMesh('skull_cranial_suture', sutureGeo, matBrass));
  sutureGeo.dispose();

  // Prominent faceted brow ridge
  const browGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(
    L.rCranium * 1.56, 0.036 * S, 0.056 * S, 0.012 * S, 1, 2.4
  )));
  const browMesh = markNamedPart(makeMesh('skull_brow_ridge', browGeo, matCrystal));
  browMesh.position.set(0, L.craniumCenterY + 0.016 * S, L.craniumCenterZ + L.rCranium * 0.86);
  browMesh.rotation.x = -0.14;
  animGroup.add(browMesh);
  browGeo.dispose();

  // Zygomatic cheekbones, temporal ridges, deep dark eye sockets, and glowing eye embers
  const cheekGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(
    0.052 * S, 0.048 * S, 0.088 * S, 0.014 * S, 1, 2.3
  )));
  const orbitBackGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.026 * S, 0.018 * S], [0, 0.022 * S]
  ], 8);
  const orbitRimGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.TorusGeometry(0.029 * S, 0.009 * S, 6, 8)));
  const eyeEmberGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)));

  for (const [side, sx] of [['l', 1], ['r', -1]]) {
    const cheek = makeMesh(`skull_cheekbone_${side}`, cheekGeo, matCrystal);
    cheek.position.set(sx * 0.072 * S, L.craniumCenterY - 0.044 * S, L.craniumCenterZ + L.rCranium * 0.66);
    cheek.rotation.set(0.10, sx * 0.28, sx * -0.18);
    animGroup.add(cheek);

    const orbitBack = makeMesh(`skull_eye_socket_${side}`, orbitBackGeo, matCavity);
    orbitBack.rotation.x = Math.PI * 0.5;
    orbitBack.position.set(sx * 0.042 * S, L.craniumCenterY - 0.018 * S, L.craniumCenterZ + L.rCranium * 0.88);
    orbitBack.rotation.z = sx * -0.18;
    animGroup.add(orbitBack);

    const orbitRim = makeMesh(`skull_orbit_rim_${side}`, orbitRimGeo, matCrystal);
    orbitRim.position.set(sx * 0.043 * S, L.craniumCenterY - 0.018 * S, L.craniumCenterZ + L.rCranium * 0.96);
    orbitRim.rotation.set(0.08, sx * 0.20, 0);
    animGroup.add(orbitRim);

    const eyeEmber = markNamedPart(makeMesh(`skull_eye_ember_${side}`, eyeEmberGeo, matCore, false));
    eyeEmber.position.set(sx * 0.042 * S, L.craniumCenterY - 0.018 * S, L.craniumCenterZ + L.rCranium * 0.97);
    eyeEmber.rotation.set(0.4, sx * 0.5, 0.3);
    animGroup.add(eyeEmber);
  }
  cheekGeo.dispose();
  orbitBackGeo.dispose();
  orbitRimGeo.dispose();
  eyeEmberGeo.dispose();

  // Triangular recessed nasal bridge & cavity
  const noseBridgeGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(
    0.024 * S, 0.042 * S, 0.036 * S, 0.007 * S, 1, 2.5, 0.72
  )));
  const noseBridge = makeMesh('skull_nasal_bridge', noseBridgeGeo, matCrystal);
  noseBridge.position.set(0, L.craniumCenterY - 0.024 * S, L.craniumCenterZ + L.rCranium * 0.99);
  noseBridge.rotation.x = -0.22;
  animGroup.add(noseBridge);
  noseBridgeGeo.dispose();

  const nasalCavityGeo = makeBeveledExtrude(
    [[0, 0.018 * S], [0.015 * S, -0.016 * S], [-0.015 * S, -0.016 * S]],
    0.016 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.003 * S, bevelSegments: 1 }
  );
  const nasalCavity = markNamedPart(makeMesh('skull_nasal_cavity', nasalCavityGeo, matCavity));
  nasalCavity.position.set(0, L.craniumCenterY - 0.052 * S, L.craniumCenterZ + L.rCranium * 1.00);
  animGroup.add(nasalCavity);
  nasalCavityGeo.dispose();

  // Upper maxilla + 6 chunky faceted stylized teeth
  const maxillaGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(
    0.112 * S, 0.044 * S, 0.074 * S, 0.014 * S, 1, 2.4, 0.86
  )));
  const maxillaMesh = markNamedPart(makeMesh('skull_maxilla', maxillaGeo, matCrystal));
  maxillaMesh.position.set(0, L.craniumCenterY - 0.084 * S, L.craniumCenterZ + L.rCranium * 0.76);
  animGroup.add(maxillaMesh);
  maxillaGeo.dispose();

  const toothGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(
    0.014 * S, 0.024 * S, 0.016 * S, 0.004 * S, 1, 2.5
  )));
  for (let i = 0; i < 6; i++) {
    const u = (i - 2.5) / 2.5;
    const tx = u * 0.040 * S;
    const tz = L.craniumCenterZ + L.rCranium * 1.04 - u * u * 0.018 * S;
    const tooth = makeMesh(`skull_tooth_${i + 1}`, toothGeo, matCrystal);
    tooth.position.set(tx, L.craniumCenterY - 0.106 * S, tz);
    tooth.rotation.y = u * 0.42;
    animGroup.add(tooth);
  }
  toothGeo.dispose();

  // Sculpted lower mandible / jaw resting on velvet cushion
  const jawGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(
    0.106 * S, 0.044 * S, 0.118 * S, 0.016 * S, 1, 2.3, 0.84
  )));
  const jawMesh = markNamedPart(makeMesh('skull_mandible', jawGeo, matCrystal));
  jawMesh.position.set(0, L.skullBotY + 0.022 * S, L.craniumCenterZ + 0.040 * S);
  animGroup.add(jawMesh);
  jawGeo.dispose();

  // Recessed mouth line shadow between maxilla & mandible
  const mouthLineGeo = makeRoundedBox(0.088 * S, 0.012 * S, 0.030 * S, 0.004 * S, 1, 2.4);
  const mouthLine = makeMesh('skull_mouth_recess', mouthLineGeo, matCavity);
  mouthLine.position.set(0, L.craniumCenterY - 0.108 * S, L.craniumCenterZ + L.rCranium * 0.92);
  animGroup.add(mouthLine);
  mouthLineGeo.dispose();

  // --- 4. Cranial Reliquary Crown Aperture, Floating Energy Core & Translucent Quartz Dome ---
  const crownBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0.036 * S, 0], [0.052 * S, 0], [0.055 * S, 0.012 * S], [0.042 * S, 0.018 * S], [0.034 * S, 0.010 * S], [0.036 * S, 0]
  ], 10));
  const crownBezel = markNamedPart(makeMesh('skull_crown_bezel', crownBezelGeo, matBrass));
  crownBezel.position.set(0, L.crownTopY - 0.012 * S, L.craniumCenterZ + 0.004 * S);
  animGroup.add(crownBezel);
  crownBezelGeo.dispose();

  // Core pivot (standard energy_core node)
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.crownTopY + 0.012 * S, L.craniumCenterZ + 0.004 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: {
      spinRpm: roleProfile.idleMotion?.spinRpm || 16,
      spinAxis: 'y',
      bobAmpMeters: 0.006 * S,
      bobHz: 0.75
    }
  }));
  const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
  const coreMesh = markNamedPart(makeMesh('skull_arcane_core', coreGeo, matCore, false));
  coreMesh.scale.set(0.85, 1.32, 0.85);
  coreMesh.userData.allowFloat = true;
  corePivot.add(coreMesh);
  coreGeo.dispose();

  // Translucent faceted quartz reliquary dome covering the core
  const domeGeo = makeFaceted(makeLatheProfile([
    [0, 0],
    [0.044 * S, 0],
    [0.042 * S, 0.022 * S],
    [0.028 * S, 0.044 * S],
    [0, 0.054 * S]
  ], 8));
  const domeMesh = markNamedPart(makeMesh('skull_crown_dome', domeGeo, matDome, false));
  domeMesh.position.set(0, L.crownTopY - 0.004 * S, L.craniumCenterZ + 0.004 * S);
  animGroup.add(domeMesh);
  domeGeo.dispose();

  // --- 5. Optional Orbiting Brass Armillary Ring (Structure Knob) ---
  if (hasArmillaryRing) {
    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.skullCenterY, L.craniumCenterZ], {
      role: 'vfx_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const ringOffset = makeOffsetGroup(ringPivot, 'ring_1_tilt_offset', { rot: [0.30, 0, -0.20] });

    const ringGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rRing, 0.0075 * S, 8, lodSeg(28, 18)));
    const ringMesh = markNamedPart(makeMesh('curio_armillary_ring', ringGeo, matRing));
    ringMesh.rotation.x = Math.PI * 0.5;
    ringMesh.userData.allowFloat = true;
    ringOffset.add(ringMesh);
    ringGeo.dispose();

    const innerBandGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rRing - 0.011 * S, 0.0032 * S, 6, lodSeg(24, 16)));
    const innerBand = makeMesh('curio_armillary_filigree', innerBandGeo, matRing);
    innerBand.rotation.x = Math.PI * 0.5;
    innerBand.userData.allowFloat = true;
    ringOffset.add(innerBand);
    innerBandGeo.dispose();

    const nodeGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)));
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) * 0.5;
      const isCardinal = i % 2 === 0;
      const node = makeMesh(`curio_armillary_node_${i + 1}`, nodeGeo, isCardinal ? matCore : matRing, !isCardinal);
      node.position.set(Math.cos(a) * L.rRing, 0, Math.sin(a) * L.rRing);
      node.userData.allowFloat = true;
      ringOffset.add(node);
    }
    nodeGeo.dispose();
  }

  // --- 6. Sockets & Analytical Collider ---
  addSocket('pickup_center', animGroup, [0, L.skullCenterY, 0], [0, 0, 0], {
    provides: 'pickup'
  });
  addAutoCollider(animGroup, {
    name: 'col_crystal_skull_curio',
    type: 'capsule',
    axis: 'y',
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