// Asset: tailor_dress_form | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Sculpted Parisian linen dress form on a turned wood & brass cabriole tripod stand
// Features swiveling bust, optional crinoline wire skirt cage, tailor accents & boutique night uplight

export const meta = {
  id: 'tailor_dress_form',
  name: 'Tailor Dress Form',
  pack: 'retail_shop',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'display_mannequin', 'customizable_colorway', 'swivel_bust'],
  sceneTags: ['dress_form', 'mannequin', 'tailor', 'boutique', 'fashion', 'retail_shop', 'sewing', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    neck_collar: 'Top neck finial and collar mount for necklaces, scarves, or hats',
    shoulder_drape: 'Upper bust shoulder anchor for hanging garments, shawls, or capes',
    base_tray: 'Lower tripod hub collar for small tailor tools, pincushions, or thread spools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cream_linen',
      options: ['cream_linen', 'velvet_noir', 'atelier_blush']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bustHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.56,
      min: 1.38,
      max: 1.72,
      step: 0.04
    },
    hasWireSkirtCage: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasTailorAccents: {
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Parisian Atelier Form',
      values: {
        colorway: 'cream_linen',
        accentColor: '',
        bustHeight: 1.56,
        hasWireSkirtCage: true,
        hasTailorAccents: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Studio Stand',
      values: {
        colorway: 'atelier_blush',
        accentColor: '',
        bustHeight: 1.38,
        hasWireSkirtCage: false,
        hasTailorAccents: false,
        nightMode: false,
        scale: 0.85
      }
    },
    grand_max: {
      label: 'Grand Couture Display',
      values: {
        colorway: 'velvet_noir',
        accentColor: '',
        bustHeight: 1.72,
        hasWireSkirtCage: true,
        hasTailorAccents: true,
        nightMode: false,
        scale: 1.15
      }
    },
    night_or_state: {
      label: 'Evening Boutique Window',
      values: {
        colorway: 'velvet_noir',
        accentColor: '#FF9E2C',
        bustHeight: 1.60,
        hasWireSkirtCage: true,
        hasTailorAccents: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Minimalist Tailor Torso',
      values: {
        colorway: 'cream_linen',
        accentColor: '#C93B4B',
        bustHeight: 1.52,
        hasWireSkirtCage: false,
        hasTailorAccents: true,
        nightMode: false,
        scale: 1.0
      }
    }
  },
  relatedAssets: [
    'vintage_sewing_machine',
    'boutique_fabric_rack',
    'tailor_cutting_table',
    'ornate_fitting_mirror'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeGroup, mountPivotAtLocal,
    makeLatheProfile, makeTaperedTube, makeRoundedBox, makeSmoothBlob,
    makeStrutBetween, bakeConvexEdgeHighlight,
    createHumanoidTorsoSpec,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cream_linen', 'velvet_noir', 'atelier_blush'], 'cream_linen');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bustHeight = clamp(options.bustHeight, 1.38, 1.72, 1.56);
  const hasWireSkirtCage = options.hasWireSkirtCage !== undefined ? Boolean(options.hasWireSkirtCage) : true;
  const hasTailorAccents = options.hasTailorAccents !== undefined ? Boolean(options.hasTailorAccents) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, bustHeight, hasWireSkirtCage, hasTailorAccents, nightMode, scale: scaleVal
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
    cream_linen: {
      linen: '#EFE4CE',
      wood: '#7A4F2B',
      brass: '#D4A24C',
      seam: '#3D352E',
      ribbon: '#B83344',
      tape: '#E8C55A',
      cage: '#3B3734',
      glow: '#FFAE42'
    },
    velvet_noir: {
      linen: '#2D2B33',
      wood: '#262124',
      brass: '#DFB668',
      seam: '#C7A05A',
      ribbon: '#9E2A3B',
      tape: '#F2E5C6',
      cage: '#C9A252',
      glow: '#FF9E2C'
    },
    atelier_blush: {
      linen: '#E6C7C2',
      wood: '#C49A6C',
      brass: '#D99B78',
      seam: '#5E4644',
      ribbon: '#8F3D52',
      tape: '#F4DF9B',
      cage: '#5A4947',
      glow: '#FFC178'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cream_linen;
  const accentHex = resolveHex(accentColor, pal.ribbon);
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = bustHeight * S;
  const finialH = 0.115 * S;
  const neckCuffH = 0.055 * S;
  const torsoH = 0.65 * S;
  const hipBaseY = totalH - finialH - neckCuffH - torsoH;
  const hubBotY = 0.085 * S;
  const hubTopY = 0.255 * S;
  const clutchY = Math.min(hipBaseY - 0.14 * S, 0.54 * S);
  const footRadius = 0.265 * S;
  const chestRx = 0.172 * S;
  const chestRz = 0.124 * S;

  const L = strictLayout({
    S,
    totalH,
    finialH,
    neckCuffH,
    torsoH,
    hipBaseY,
    hubBotY,
    hubTopY,
    clutchY,
    footRadius,
    chestRx,
    chestRz,
    rPoleWood: 0.024 * S,
    rPoleBrass: 0.015 * S,
    rFootCap: 0.022 * S,
    cageDrop: 0.34 * S,
    hasWireSkirtCage,
    hasTailorAccents
  });

  const rLinen = clamp(roleProfile.roughnessLadder?.fabricOrWood, 0.80, 0.90, 0.86);
  const rBrass = clamp(roleProfile.roughnessLadder?.metal, 0.22, 0.30, 0.26);

  const matLinen = makeMat('mat_form_linen', 'cloth_accent', {
    color: pal.linen, roughness: rLinen, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matWood = makeMat('mat_stand_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.68, metalness: 0.03, microKind: 'wood'
  });
  const matBrass = makeMat('mat_brass_hardware', 'metal_hardware', {
    color: pal.brass, roughness: rBrass, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
  });
  const matCage = makeMat('mat_wire_cage', 'metal_hardware', {
    color: pal.cage, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86, microKind: 'metal'
  });
  const matSeam = makeMat('mat_seam_piping', 'secondary_trim', {
    color: pal.seam, roughness: 0.78, metalness: 0.02, microKind: 'cloth'
  });
  const matRibbon = makeMat('mat_accent_ribbon', 'cloth_accent', {
    color: accentHex, roughness: 0.52, metalness: 0.04, microKind: 'cloth'
  });
  const matTape = makeMat('mat_tape_measure', 'secondary_trim', {
    color: pal.tape, roughness: 0.60, metalness: 0.02, microKind: 'leather'
  });
  const matPearl = makeMat('mat_pearl_pin', 'glass_clear', {
    color: '#FFF8EC', roughness: 0.12, metalness: 0.14
  });
  const matGlow = makeMat('mat_boutique_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.16,
    metalness: 0.05,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.10,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.10,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cream_linen;
    const aHex = rHex(applied.accentColor, p.ribbon);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_form_linen) matByName.mat_form_linen.color.set(p.linen);
    if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
    if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.brass);
    if (matByName.mat_wire_cage) matByName.mat_wire_cage.color.set(p.cage);
    if (matByName.mat_seam_piping) matByName.mat_seam_piping.color.set(p.seam);
    if (matByName.mat_accent_ribbon) matByName.mat_accent_ribbon.color.set(aHex);
    if (matByName.mat_tape_measure) matByName.mat_tape_measure.color.set(p.tape);
    if (matByName.mat_boutique_glow) {
      matByName.mat_boutique_glow.color.set(gHex);
      setDayEmissive(matByName.mat_boutique_glow, gHex, 0.10);
      setNightEmissive(matByName.mat_boutique_glow, gHex, 1.45);
    }
  });

  const standGroup = makeGroup('stand_assembly');
  animGroup.add(standGroup);

  const hubGeo = makeLatheProfile([
    [0, L.hubBotY - 0.015 * S],
    [0.018 * S, L.hubBotY - 0.012 * S],
    [0.036 * S, L.hubBotY + 0.015 * S],
    [0.048 * S, L.hubBotY + 0.055 * S],
    [0.042 * S, L.hubBotY + 0.105 * S],
    [0.052 * S, L.hubTopY - 0.030 * S],
    [0.044 * S, L.hubTopY],
    [0, L.hubTopY]
  ], lodSeg(16, 10));
  const hubMesh = markNamedPart(makeMesh('tripod_center_hub', hubGeo, matWood));
  standGroup.add(hubMesh);
  hubGeo.dispose();

  const uplightBezelGeo = makeLatheProfile([
    [0.032 * S, L.hubTopY - 0.004 * S],
    [0.050 * S, L.hubTopY - 0.004 * S],
    [0.052 * S, L.hubTopY + 0.014 * S],
    [0.030 * S, L.hubTopY + 0.014 * S],
    [0.032 * S, L.hubTopY - 0.004 * S]
  ], lodSeg(16, 10));
  const uplightBezel = makeMesh('tripod_uplight_bezel', uplightBezelGeo, matBrass);
  standGroup.add(uplightBezel);
  uplightBezelGeo.dispose();

  const uplightRing = makeMesh(
    'tripod_uplight_ring',
    new THREE.TorusGeometry(0.041 * S, 0.0055 * S, 8, lodSeg(20, 12)),
    matGlow,
    false
  );
  uplightRing.rotation.x = Math.PI * 0.5;
  uplightRing.position.set(0, L.hubTopY + 0.013 * S, 0);
  standGroup.add(uplightRing);

  const ferruleGeo = makeLatheProfile([
    [0, 0],
    [L.rFootCap, 0],
    [L.rFootCap * 1.06, 0.014 * S],
    [L.rFootCap * 0.82, 0.034 * S],
    [L.rFootCap * 0.72, 0.048 * S],
    [0, 0.048 * S]
  ], lodSeg(12, 8));

  const legAngles = [Math.PI / 6, Math.PI * 5 / 6, Math.PI * 3 / 2];
  for (let i = 0; i < 3; i++) {
    const ang = legAngles[i];
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const legPts = [
      [ca * 0.032 * S, L.hubTopY - 0.035 * S, sa * 0.032 * S],
      [ca * 0.105 * S, L.hubTopY - 0.022 * S, sa * 0.105 * S],
      [ca * 0.195 * S, 0.155 * S, sa * 0.195 * S],
      [ca * (L.footRadius - 0.012 * S), 0.072 * S, sa * (L.footRadius - 0.012 * S)],
      [ca * L.footRadius, 0.032 * S, sa * L.footRadius]
    ];
    const legGeo = makeTaperedTube(
      legPts,
      [0.022 * S, 0.020 * S, 0.018 * S, 0.016 * S, 0.015 * S],
      lodSeg(14, 10),
      lodSeg(10, 6),
      { profile: 'round', capEnds: true }
    );
    const legMesh = markNamedPart(makeMesh(`tripod_leg_${i + 1}`, legGeo, matWood));
    standGroup.add(legMesh);
    legGeo.dispose();

    const ferrule = makeMesh(`tripod_ferrule_${i + 1}`, ferruleGeo, matBrass);
    ferrule.position.set(ca * L.footRadius, 0, sa * L.footRadius);
    standGroup.add(ferrule);

    makeStrutBetween(
      `tripod_scroll_strut_${i + 1}`,
      [ca * 0.032 * S, L.hubBotY + 0.022 * S, sa * 0.032 * S],
      [ca * 0.165 * S, 0.125 * S, sa * 0.165 * S],
      0.0075 * S,
      matBrass,
      { parent: standGroup, embed: 0.012 * S }
    );
  }
  ferruleGeo.dispose();

  const stabRing = makeMesh(
    'tripod_stabilizer_ring',
    new THREE.TorusGeometry(0.118 * S, 0.0065 * S, 8, lodSeg(24, 14)),
    matBrass
  );
  stabRing.rotation.x = Math.PI * 0.5;
  stabRing.position.set(0, 0.116 * S, 0);
  standGroup.add(stabRing);

  const lowerPoleGeo = makeLatheProfile([
    [0, L.hubTopY - 0.015 * S],
    [L.rPoleWood * 1.15, L.hubTopY],
    [L.rPoleWood, L.hubTopY + 0.045 * S],
    [L.rPoleWood * 1.12, (L.hubTopY + L.clutchY) * 0.5],
    [L.rPoleWood * 0.96, L.clutchY],
    [0, L.clutchY]
  ], lodSeg(14, 10));
  const lowerPole = markNamedPart(makeMesh('stand_lower_column', lowerPoleGeo, matWood));
  standGroup.add(lowerPole);
  lowerPoleGeo.dispose();

  const clutchGeo = makeLatheProfile([
    [0, L.clutchY - 0.012 * S],
    [L.rPoleWood * 1.25, L.clutchY - 0.012 * S],
    [L.rPoleWood * 1.32, L.clutchY + 0.016 * S],
    [L.rPoleWood * 1.15, L.clutchY + 0.042 * S],
    [L.rPoleBrass * 1.25, L.clutchY + 0.056 * S],
    [0, L.clutchY + 0.056 * S]
  ], lodSeg(14, 10));
  const clutchMesh = markNamedPart(makeMesh('stand_height_clutch', clutchGeo, matBrass));
  standGroup.add(clutchMesh);
  clutchGeo.dispose();

  const screwStemGeo = makeLatheProfile([
    [0, 0],
    [0.006 * S, 0],
    [0.006 * S, 0.032 * S],
    [0.011 * S, 0.036 * S],
    [0.011 * S, 0.048 * S],
    [0, 0.048 * S]
  ], 10);
  const screwStem = makeMesh('stand_clutch_thumbscrew', screwStemGeo, matBrass);
  screwStem.rotation.z = -Math.PI * 0.5;
  screwStem.position.set(L.rPoleWood * 1.1, L.clutchY + 0.020 * S, 0);
  standGroup.add(screwStem);
  screwStemGeo.dispose();

  const screwWing = makeMesh(
    'stand_clutch_wing',
    bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.036 * S, 0.010 * S, 0.004 * S, 1, 2.5)),
    matBrass
  );
  screwWing.position.set(L.rPoleWood * 1.1 + 0.048 * S, L.clutchY + 0.020 * S, 0);
  standGroup.add(screwWing);

  const upperRodGeo = makeLatheProfile([
    [0, L.clutchY + 0.02 * S],
    [L.rPoleBrass, L.clutchY + 0.02 * S],
    [L.rPoleBrass, L.hipBaseY + 0.05 * S],
    [0, L.hipBaseY + 0.05 * S]
  ], lodSeg(12, 8));
  const upperRod = markNamedPart(makeMesh('stand_extension_rod', upperRodGeo, matBrass));
  standGroup.add(upperRod);
  upperRodGeo.dispose();

  const bustPivot = markNamedPart(mountPivotAtLocal('bust_swivel_pivot', animGroup, [0, L.hipBaseY, 0], {
    role: 'turntable_swivel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));

  const torsoSpec = createHumanoidTorsoSpec({
    torsoH: L.torsoH,
    chestRx: L.chestRx,
    chestRz: L.chestRz,
    waistTuck: 0.30,
    hipFlare: 1.15,
    lordosisArch: 0.016 * S
  });

  const torsoGeo = torsoSpec.makeTorsoGeo({
    tubularSeg: lodSeg(22, 14),
    radialSeg: lodSeg(24, 16),
    smoothCapNormals: true
  });
  const torsoMesh = markNamedPart(makeMesh('dress_form_torso', torsoGeo, matLinen));
  bustPivot.add(torsoMesh);
  torsoGeo.dispose();

  const hipSlice = torsoSpec.evalAtY(0.01 * L.torsoH);
  const hipCapGeo = makeLatheProfile([
    [0, -0.024 * S],
    [0.88, -0.024 * S],
    [1.02, -0.010 * S],
    [1.02, 0.012 * S],
    [0, 0.012 * S]
  ], lodSeg(22, 14), [hipSlice.rx, 1, hipSlice.rz]);
  const hipCap = markNamedPart(makeMesh('torso_hip_base_cap', hipCapGeo, matWood));
  hipCap.position.set(0, 0.004 * S, hipSlice.cz);
  bustPivot.add(hipCap);
  hipCapGeo.dispose();

  const hipPoleCollarGeo = makeLatheProfile([
    [0, -0.044 * S],
    [L.rPoleBrass * 1.45, -0.044 * S],
    [L.rPoleBrass * 1.75, -0.022 * S],
    [0, -0.022 * S]
  ], 12);
  const hipPoleCollar = makeMesh('torso_pole_collar', hipPoleCollarGeo, matBrass);
  hipPoleCollar.position.set(0, 0, hipSlice.cz);
  bustPivot.add(hipPoleCollar);
  hipPoleCollarGeo.dispose();

  const neckSlice = torsoSpec.evalAtY(L.torsoH * 0.96);
  const rNeck = Math.max(0.056 * S, neckSlice.rx * 0.72);
  const neckCuffGeo = makeLatheProfile([
    [0, -0.016 * S],
    [rNeck * 1.10, -0.016 * S],
    [rNeck * 1.02, L.neckCuffH * 0.45],
    [rNeck * 0.96, L.neckCuffH],
    [0, L.neckCuffH]
  ], lodSeg(16, 10));
  const neckCuff = markNamedPart(makeMesh('torso_neck_cuff', neckCuffGeo, matLinen));
  neckCuff.position.set(0, L.torsoH - 0.014 * S, neckSlice.cz);
  bustPivot.add(neckCuff);
  neckCuffGeo.dispose();

  const finialBaseY = L.torsoH + L.neckCuffH - 0.018 * S;
  const finialCollarGeo = makeLatheProfile([
    [0, 0],
    [rNeck * 1.05, 0],
    [rNeck * 1.08, 0.014 * S],
    [rNeck * 0.94, 0.022 * S],
    [0, 0.022 * S]
  ], lodSeg(16, 10));
  const finialCollar = makeMesh('neck_brass_collar', finialCollarGeo, matBrass);
  finialCollar.position.set(0, finialBaseY, neckSlice.cz);
  bustPivot.add(finialCollar);
  finialCollarGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0.016 * S],
    [rNeck * 0.88, 0.018 * S],
    [rNeck * 0.68, 0.036 * S],
    [rNeck * 0.82, 0.058 * S],
    [rNeck * 0.56, 0.088 * S],
    [rNeck * 0.24, L.finialH - 0.012 * S],
    [0.008 * S, L.finialH],
    [0, L.finialH]
  ], lodSeg(16, 10));
  const finialMesh = markNamedPart(makeMesh('neck_wood_finial', finialGeo, matWood));
  finialMesh.position.set(0, finialBaseY, neckSlice.cz);
  bustPivot.add(finialMesh);
  finialGeo.dispose();

  const shoulderY = L.torsoH * 0.78;
  const shSlice = torsoSpec.evalAtY(shoulderY);
  const armCapGeo = makeLatheProfile([
    [0, -0.012 * S],
    [0.052 * S, -0.012 * S],
    [0.056 * S, 0.006 * S],
    [0.044 * S, 0.014 * S],
    [0, 0.016 * S]
  ], lodSeg(14, 10), [1.0, 1.0, 1.24]);
  const armRingGeo = new THREE.TorusGeometry(0.054 * S, 0.005 * S, 8, lodSeg(16, 10));
  for (const sgn of [-1, 1]) {
    const sideTag = sgn > 0 ? 'l' : 'r';
    const cap = makeMesh(`shoulder_armhole_cap_${sideTag}`, armCapGeo, matWood);
    cap.rotation.z = -sgn * Math.PI * 0.5;
    cap.position.set(sgn * (shSlice.rx - 0.006 * S), shoulderY, shSlice.cz);
    const ring = makeMesh(`shoulder_armhole_ring_${sideTag}`, armRingGeo, matBrass);
    ring.rotation.y = Math.PI * 0.5;
    ring.scale.set(1.22, 1.0, 1.0);
    ring.position.set(sgn * (shSlice.rx - 0.002 * S), shoulderY, shSlice.cz);
    bustPivot.add(cap, ring);
  }
  armCapGeo.dispose();
  armRingGeo.dispose();

  const seamAngles = [0, 0.58, -0.58, Math.PI, Math.PI + 0.58, Math.PI - 0.58];
  for (let sIdx = 0; sIdx < seamAngles.length; sIdx++) {
    const ang = seamAngles[sIdx];
    const pts = [];
    for (let k = 0; k <= 10; k++) {
      const yVal = L.torsoH * (0.03 + 0.90 * (k / 10));
      pts.push(torsoSpec.evalSurfaceAt(yVal, ang, 0.0028 * S));
    }
    const seamGeo = makeTaperedTube(pts, 0.0036 * S, lodSeg(14, 10), 6, { profile: 'round', capEnds: true });
    const seamMesh = makeMesh(`torso_princess_seam_${sIdx + 1}`, seamGeo, matSeam);
    bustPivot.add(seamMesh);
    seamGeo.dispose();
  }

  const waistY = L.torsoH * 0.36;
  const waistPts = [];
  const waistSteps = 28;
  for (let k = 0; k < waistSteps; k++) {
    const ang = (k / waistSteps) * Math.PI * 2;
    waistPts.push(torsoSpec.evalSurfaceAt(waistY, ang, 0.0055 * S));
  }
  const waistTapeGeo = makeTaperedTube(waistPts, 0.011 * S, lodSeg(28, 18), 8, {
    profile: 'strap', aspect: 0.42, closed: true, normalHint: [0, 1, 0]
  });
  const waistTape = markNamedPart(makeMesh('torso_waist_ribbon', waistTapeGeo, matRibbon));
  bustPivot.add(waistTape);
  waistTapeGeo.dispose();

  const bowPos = torsoSpec.evalSurfaceAt(waistY, 0.24, 0.012 * S);
  const bowCenter = makeMesh(
    'waist_ribbon_knot',
    bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.022 * S, 0.016 * S, 0.006 * S, 1, 2.4)),
    matRibbon
  );
  bowCenter.position.set(bowPos[0], bowPos[1], bowPos[2]);
  bowCenter.rotation.y = 0.24;
  bustPivot.add(bowCenter);

  for (const bSgn of [-1, 1]) {
    const loopGeo = makeRoundedBox(0.036 * S, 0.020 * S, 0.012 * S, 0.007 * S, 1, 2.3);
    const loopMesh = makeMesh(`waist_ribbon_loop_${bSgn > 0 ? 'l' : 'r'}`, loopGeo, matRibbon);
    loopMesh.position.set(
      bowPos[0] + bSgn * 0.022 * S,
      bowPos[1] + 0.003 * S,
      bowPos[2] + 0.003 * S
    );
    loopMesh.rotation.set(0, 0.24, bSgn * 0.22);
    bustPivot.add(loopMesh);
    loopGeo.dispose();
  }

  const plaquePos = torsoSpec.evalSurfaceAt(L.torsoH * 0.09, 0, 0.007 * S);
  const plaqueFrame = markNamedPart(makeMesh(
    'atelier_size_plaque',
    bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.042 * S, 0.010 * S, 0.003 * S, 1, 2.6)),
    matBrass
  ));
  plaqueFrame.position.set(plaquePos[0], plaquePos[1], plaquePos[2]);
  bustPivot.add(plaqueFrame);

  const matLabelDecal = makeCanvasDecal('mat_atelier_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FBF4E4';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9C7330';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#2B221B';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ATELIER', w * 0.5, h * 0.38, w - 28);
    ctx2d.font = 'bold 24px Georgia, serif';
    ctx2d.fillStyle = '#8F3344';
    ctx2d.fillText('NO. 38', w * 0.5, h * 0.72, w - 28);
  }, { width: 256, height: 128, roughness: 0.48, metalness: 0.05 });

  mountSurfaceDecal('atelier_label_decal', plaqueFrame, matLabelDecal, [0.068 * S, 0.034 * S], {
    face: '+z',
    surfaceOffset: 0.0035 * S,
    parent: bustPivot
  });

  if (L.hasWireSkirtCage) {
    const cageGroup = makeGroup('wire_skirt_cage');
    bustPivot.add(cageGroup);

    const hoopSpecs = [
      { y: -0.095 * S, rx: hipSlice.rx * 1.12, rz: hipSlice.rz * 1.14 },
      { y: -0.215 * S, rx: hipSlice.rx * 1.30, rz: hipSlice.rz * 1.32 },
      { y: -L.cageDrop, rx: hipSlice.rx * 1.46, rz: hipSlice.rz * 1.48 }
    ];

    for (let hIdx = 0; hIdx < hoopSpecs.length; hIdx++) {
      const hs = hoopSpecs[hIdx];
      const hPts = [];
      for (let k = 0; k < 24; k++) {
        const a = (k / 24) * Math.PI * 2;
        hPts.push([Math.sin(a) * hs.rx, hs.y, hipSlice.cz + Math.cos(a) * hs.rz]);
      }
      const hoopGeo = makeTaperedTube(hPts, 0.0052 * S, lodSeg(24, 16), 6, { profile: 'round', closed: true });
      const hoopMesh = markNamedPart(makeMesh(`crinoline_hoop_${hIdx + 1}`, hoopGeo, matCage));
      cageGroup.add(hoopMesh);
      hoopGeo.dispose();
    }

    const ribCount = 8;
    for (let rIdx = 0; rIdx < ribCount; rIdx++) {
      const a = (rIdx / ribCount) * Math.PI * 2;
      const sa = Math.sin(a);
      const ca = Math.cos(a);
      const ribPts = [
        [sa * hipSlice.rx * 0.94, 0.002 * S, hipSlice.cz + ca * hipSlice.rz * 0.94],
        [sa * hoopSpecs[0].rx, hoopSpecs[0].y, hipSlice.cz + ca * hoopSpecs[0].rz],
        [sa * hoopSpecs[1].rx, hoopSpecs[1].y, hipSlice.cz + ca * hoopSpecs[1].rz],
        [sa * hoopSpecs[2].rx, hoopSpecs[2].y, hipSlice.cz + ca * hoopSpecs[2].rz]
      ];
      const ribGeo = makeTaperedTube(ribPts, 0.0046 * S, lodSeg(12, 8), 6, { profile: 'round', capEnds: true });
      const ribMesh = makeMesh(`crinoline_rib_${rIdx + 1}`, ribGeo, matCage);
      cageGroup.add(ribMesh);
      ribGeo.dispose();
    }

    for (let sIdx = 0; sIdx < 4; sIdx++) {
      const a = (sIdx / 4) * Math.PI * 2 + Math.PI * 0.25;
      makeStrutBetween(
        `crinoline_spoke_${sIdx + 1}`,
        [0, hoopSpecs[1].y, hipSlice.cz],
        [Math.sin(a) * hoopSpecs[1].rx, hoopSpecs[1].y, hipSlice.cz + Math.cos(a) * hoopSpecs[1].rz],
        0.0042 * S,
        matBrass,
        { parent: cageGroup, embed: 0.008 * S }
      );
    }
  }

  if (L.hasTailorAccents) {
    const tapePts = [
      torsoSpec.evalSurfaceAt(L.torsoH * 0.44, 0.48, 0.011 * S),
      torsoSpec.evalSurfaceAt(L.torsoH * 0.66, 0.56, 0.011 * S),
      torsoSpec.evalSurfaceAt(L.torsoH * 0.88, 0.72, 0.011 * S),
      [rNeck * 0.86, L.torsoH + 0.012 * S, neckSlice.cz - rNeck * 0.52],
      [0, L.torsoH + 0.016 * S, neckSlice.cz - rNeck * 1.06],
      [-rNeck * 0.86, L.torsoH + 0.012 * S, neckSlice.cz - rNeck * 0.52],
      torsoSpec.evalSurfaceAt(L.torsoH * 0.88, -0.74, 0.011 * S),
      torsoSpec.evalSurfaceAt(L.torsoH * 0.64, -0.58, 0.011 * S),
      torsoSpec.evalSurfaceAt(L.torsoH * 0.30, -0.46, 0.012 * S)
    ];
    const tapeGeo = makeTaperedTube(tapePts, 0.013 * S, lodSeg(26, 16), 6, {
      profile: 'strap', aspect: 0.22, capEnds: true
    });
    const tapeMesh = markNamedPart(makeMesh('tailor_measuring_tape', tapeGeo, matTape));
    bustPivot.add(tapeMesh);
    tapeGeo.dispose();

    const agletGeo = makeRoundedBox(0.016 * S, 0.014 * S, 0.006 * S, 0.002 * S, 1, 2.5);
    const agletL = makeMesh('tape_aglet_l', agletGeo, matBrass);
    agletL.position.set(tapePts[0][0], tapePts[0][1] - 0.006 * S, tapePts[0][2]);
    const agletR = makeMesh('tape_aglet_r', agletGeo, matBrass);
    agletR.position.set(tapePts[tapePts.length - 1][0], tapePts[tapePts.length - 1][1] - 0.006 * S, tapePts[tapePts.length - 1][2]);
    bustPivot.add(agletL, agletR);
    agletGeo.dispose();

    const pinPos = torsoSpec.evalSurfaceAt(waistY + 0.015 * S, -1.25, 0.010 * S);
    const pinGroup = makeGroup('tailor_pincushion_group');
    pinGroup.position.set(pinPos[0], pinPos[1], pinPos[2]);
    pinGroup.rotation.set(0, -1.25, 0.18);
    bustPivot.add(pinGroup);

    const pinCupGeo = makeLatheProfile([
      [0, -0.010 * S],
      [0.024 * S, -0.010 * S],
      [0.032 * S, 0.004 * S],
      [0.030 * S, 0.012 * S],
      [0, 0.012 * S]
    ], 12);
    const pinCup = makeMesh('pincushion_brass_cup', pinCupGeo, matBrass);
    pinCup.rotation.x = Math.PI * 0.5;
    pinGroup.add(pinCup);
    pinCupGeo.dispose();

    const cushionGeo = makeSmoothBlob(0.031 * S, {
      wSeg: 10, hSeg: 8, amp: 0.06, freq: 4.0, scaleX: 1.0, scaleY: 1.0, scaleZ: 0.72, seed: 11
    });
    const cushion = markNamedPart(makeMesh('pincushion_velvet_dome', cushionGeo, matRibbon));
    cushion.position.set(0, 0, 0.016 * S);
    pinGroup.add(cushion);
    cushionGeo.dispose();

    const pinHeadGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
    const pinDirs = [
      [0.012, 0.014, 0.044],
      [-0.014, 0.010, 0.042],
      [0.004, -0.015, 0.043],
      [-0.008, -0.012, 0.040],
      [0.016, -0.004, 0.038]
    ];
    for (let pIdx = 0; pIdx < pinDirs.length; pIdx++) {
      const [px, py, pz] = pinDirs[pIdx];
      makeStrutBetween(
        `sewing_pin_shaft_${pIdx + 1}`,
        [px * 0.25 * S, py * 0.25 * S, 0.014 * S],
        [px * S, py * S, pz * S],
        0.0014 * S,
        matBrass,
        { parent: pinGroup, embed: 0.004 * S }
      );
      const head = makeMesh(`sewing_pin_head_${pIdx + 1}`, pinHeadGeo, matPearl, false);
      head.position.set(px * S, py * S, pz * S);
      pinGroup.add(head);
    }
    pinHeadGeo.dispose();

    const spoolGeo = makeLatheProfile([
      [0, 0],
      [0.022 * S, 0],
      [0.022 * S, 0.008 * S],
      [0.014 * S, 0.010 * S],
      [0.014 * S, 0.044 * S],
      [0.022 * S, 0.046 * S],
      [0.022 * S, 0.054 * S],
      [0, 0.054 * S]
    ], 12);
    const spool = makeMesh('base_thread_spool', spoolGeo, matWood);
    spool.position.set(0.088 * S, 0.118 * S, 0.052 * S);
    spool.rotation.set(0.08, 0.4, -0.06);
    const threadWrapGeo = makeLatheProfile([
      [0, 0.010 * S],
      [0.0185 * S, 0.011 * S],
      [0.0195 * S, 0.027 * S],
      [0.0185 * S, 0.043 * S],
      [0, 0.044 * S]
    ], 12);
    const threadWrap = makeMesh('base_thread_wrap', threadWrapGeo, matRibbon);
    spool.add(threadWrap);
    standGroup.add(spool);
    spoolGeo.dispose();
    threadWrapGeo.dispose();
  }

  addSocket('neck_collar', bustPivot, [0, finialBaseY + L.finialH, neckSlice.cz], [0, 0, 0], {
    accepts: ['hat', 'prop_small']
  });
  addSocket('shoulder_drape', bustPivot, [0, L.torsoH * 0.88, neckSlice.cz], [0, 0, 0], {
    accepts: ['cape_gear', 'prop_small']
  });
  addSocket('base_tray', standGroup, [0, L.hubTopY + 0.015 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(standGroup, {
    name: 'col_dress_form_stand',
    type: 'box',
    parentNode: standGroup,
    layer: 'prop'
  });
  addAutoCollider(bustPivot, {
    name: 'col_dress_form_bust',
    type: 'capsule',
    parentNode: bustPivot,
    axis: 'y',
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