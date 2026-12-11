// Asset: dressmaker_dummy | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Boutique artisan dressmaker mannequin with turned tripod stand, sculpted hourglass torso,
// optional wire crinoline skirt cage, draped measuring tape, waist sash, and velvet pincushion.

export const meta = {
  id: 'dressmaker_dummy',
  name: 'Dressmaker Dummy',
  pack: 'retail_shop',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['boutique_display', 'atelier_prop', 'swivel_turntable', 'customizable_colorway'],
  sceneTags: ['dressmaker', 'mannequin', 'tailor', 'boutique', 'fashion', 'atelier', 'retail', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top of turned wooden neck finial for hats, fascinators, or display props',
    custom_drape_mount: 'Upper shoulder and collar anchor for draped capes, scarves, or shawls'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'linen_walnut',
      options: ['linen_walnut', 'velvet_brass', 'atelier_noir']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.60,
      min: 1.42,
      max: 1.78,
      step: 0.06
    },
    hasWireSkirtCage: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasAtelierAccessories: {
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
      label: 'Linen & Walnut Atelier',
      values: { colorway: 'linen_walnut', accentColor: '', standHeight: 1.60, hasWireSkirtCage: true, hasAtelierAccessories: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Minimalist Studio Form',
      values: { colorway: 'atelier_noir', accentColor: '', standHeight: 1.42, hasWireSkirtCage: false, hasAtelierAccessories: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Couture Mannequin',
      values: { colorway: 'velvet_brass', accentColor: '', standHeight: 1.78, hasWireSkirtCage: true, hasAtelierAccessories: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Evening Boutique Showcase',
      values: { colorway: 'atelier_noir', accentColor: '#00E5FF', standHeight: 1.66, hasWireSkirtCage: true, hasAtelierAccessories: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Classic Draped Bust Form',
      values: { colorway: 'velvet_brass', accentColor: '#FF9E2C', standHeight: 1.54, hasWireSkirtCage: false, hasAtelierAccessories: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'tailor_cutting_table',
    'vintage_sewing_machine',
    'boutique_garment_rack',
    'atelier_fabric_bolt_shelf'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeLatheProfile, makeTaperedTube, makeRoundedBox, makeBeveledExtrude,
    makeSmoothBlob, makeSubdividedSheet, makeStrutBetween,
    createHumanoidTorsoSpec, bakeConvexEdgeHighlight, makeFaceted,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['linen_walnut', 'velvet_brass', 'atelier_noir'], 'linen_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 1.42, 1.78, 1.60);
  const hasWireSkirtCage = options.hasWireSkirtCage !== undefined ? Boolean(options.hasWireSkirtCage) : true;
  const hasAtelierAccessories = options.hasAtelierAccessories !== undefined ? Boolean(options.hasAtelierAccessories) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, standHeight, hasWireSkirtCage, hasAtelierAccessories, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    linen_walnut: {
      canvas: '#E8DEC8', wood: '#6F4729', brass: '#D4A24C', iron: '#3A3E46',
      seam: '#3A322C', ribbon: '#C93B4B', tape: '#F2C94C', cushion: '#C93B4B', glow: '#FF9E2C'
    },
    velvet_brass: {
      canvas: '#8E354A', wood: '#4D2B1F', brass: '#E4B854', iron: '#3D3532',
      seam: '#D9B26F', ribbon: '#F4EAD5', tape: '#F7E7B4', cushion: '#D4A24C', glow: '#FFD166'
    },
    atelier_noir: {
      canvas: '#363C46', wood: '#23272F', brass: '#C2CDD8', iron: '#2A2F38',
      seam: '#98A4B3', ribbon: '#2F6FD6', tape: '#E8DFC5', cushion: '#2F6FD6', glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.linen_walnut;
  const ribbonHex = resolveHex(accentColor, pal.ribbon);
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const totalH = standHeight * S;
  const torsoH = 0.66 * S;
  const neckFinialH = 0.165 * S;
  const torsoBaseY = totalH - torsoH - neckFinialH;
  const hubBotY = 0.15 * S;
  const hubTopY = 0.34 * S;
  const rTripod = 0.255 * S;
  const rPoleLower = 0.021 * S;
  const rPoleUpper = 0.015 * S;
  const collarY = Math.min(torsoBaseY - 0.10 * S, 0.66 * S);
  const chestRx = 0.185 * S;
  const chestRz = 0.128 * S;
  const cageDropH = Math.min(0.42 * S, Math.max(0.24 * S, torsoBaseY - hubTopY - 0.12 * S));

  const L = strictLayout({
    S, totalH, torsoH, neckFinialH, torsoBaseY,
    hubBotY, hubTopY, rTripod, rPoleLower, rPoleUpper, collarY,
    chestRx, chestRz, cageDropH
  });

  const matCanvas = makeMat('mat_dummy_canvas', 'cloth_accent', {
    color: pal.canvas, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold', weathering: roleProfile.weatheringPreset
  });
  const matWood = makeMat('mat_dummy_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.70, metalness: 0.02,
    microTexture: true, microKind: 'wood'
  });
  const matBrass = makeMat('mat_dummy_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_dummy_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matSeam = makeMat('mat_dummy_seam', 'secondary_trim', {
    color: pal.seam, roughness: 0.78, metalness: 0.02
  });
  const matRibbon = makeMat('mat_dummy_ribbon', 'secondary_trim', {
    color: ribbonHex, roughness: 0.58, metalness: 0.04,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matTape = makeMat('mat_dummy_tape', 'primary_surface', {
    color: pal.tape, roughness: 0.52, metalness: 0.02
  });
  const matCushion = makeMat('mat_dummy_cushion', 'cloth_accent', {
    color: pal.cushion, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matGlow = makeMat('mat_dummy_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.linen_walnut;
    const rCol = rHex(applied.accentColor, p.ribbon);
    const gCol = rHex(applied.accentColor, p.glow);
    if (matByName.mat_dummy_canvas) matByName.mat_dummy_canvas.color.set(p.canvas);
    if (matByName.mat_dummy_wood) matByName.mat_dummy_wood.color.set(p.wood);
    if (matByName.mat_dummy_brass) matByName.mat_dummy_brass.color.set(p.brass);
    if (matByName.mat_dummy_iron) matByName.mat_dummy_iron.color.set(p.iron);
    if (matByName.mat_dummy_seam) matByName.mat_dummy_seam.color.set(p.seam);
    if (matByName.mat_dummy_ribbon) matByName.mat_dummy_ribbon.color.set(rCol);
    if (matByName.mat_dummy_tape) matByName.mat_dummy_tape.color.set(p.tape);
    if (matByName.mat_dummy_cushion) matByName.mat_dummy_cushion.color.set(p.cushion);
    if (matByName.mat_dummy_glow) {
      matByName.mat_dummy_glow.color.set(gCol);
      setDayEmissive(matByName.mat_dummy_glow, gCol, 0.14);
      setNightEmissive(matByName.mat_dummy_glow, gCol, 1.35);
    }
  });

  // 1. Turned Tripod Base & Telescoping Brass Stand
  const hubGeo = makeLatheProfile([
    [0, L.hubBotY - 0.015 * S],
    [0.022 * S, L.hubBotY - 0.012 * S],
    [0.044 * S, L.hubBotY + 0.018 * S],
    [0.056 * S, L.hubBotY + 0.055 * S],
    [0.046 * S, L.hubBotY + 0.105 * S],
    [0.052 * S, L.hubBotY + 0.145 * S],
    [0.036 * S, L.hubTopY],
    [0, L.hubTopY]
  ], 16);
  const hubMesh = markNamedPart(makeMesh('dummy_tripod_hub', hubGeo, matWood));
  animGroup.add(hubMesh);
  hubGeo.dispose();

  const hubCollarGeo = makeLatheProfile([
    [0, L.hubTopY - 0.008 * S],
    [0.040 * S, L.hubTopY - 0.006 * S],
    [0.042 * S, L.hubTopY + 0.016 * S],
    [0.030 * S, L.hubTopY + 0.036 * S],
    [0, L.hubTopY + 0.038 * S]
  ], 14);
  const hubCollar = markNamedPart(makeMesh('dummy_hub_collar', hubCollarGeo, matBrass));
  animGroup.add(hubCollar);
  hubCollarGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [0.024 * S, 0],
    [0.026 * S, 0.010 * S],
    [0.018 * S, 0.026 * S],
    [0.020 * S, 0.034 * S],
    [0, 0.034 * S]
  ], 12);

  const legAngles = [Math.PI / 3, Math.PI, (5 * Math.PI) / 3];
  const ringPts = [];
  for (let i = 0; i < 3; i++) {
    const a = legAngles[i];
    const cx = Math.sin(a);
    const cz = Math.cos(a);
    const legPts = [
      [cx * 0.032 * S, L.hubBotY + 0.12 * S, cz * 0.032 * S],
      [cx * 0.105 * S, L.hubBotY + 0.095 * S, cz * 0.105 * S],
      [cx * 0.185 * S, L.hubBotY + 0.015 * S, cz * 0.185 * S],
      [cx * 0.232 * S, 0.068 * S, cz * 0.232 * S],
      [cx * L.rTripod, 0.020 * S, cz * L.rTripod]
    ];
    const legGeo = makeTaperedTube(legPts, [0.024 * S, 0.021 * S, 0.018 * S, 0.016 * S, 0.015 * S], 14, 10);
    const legMesh = markNamedPart(makeMesh(`dummy_leg_${i + 1}`, legGeo, matWood));
    animGroup.add(legMesh);
    legGeo.dispose();

    const footMesh = makeMesh(`dummy_foot_${i + 1}`, footGeo, matBrass);
    footMesh.position.set(cx * L.rTripod, 0, cz * L.rTripod);
    animGroup.add(footMesh);
  }
  footGeo.dispose();

  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * Math.PI * 2;
    ringPts.push([Math.sin(a) * 0.175 * S, 0.145 * S, Math.cos(a) * 0.175 * S]);
  }
  const stretcherGeo = makeTaperedTube(ringPts, 0.0085 * S, 24, 8, { closed: true });
  const stretcherRing = makeMesh('dummy_stretcher_ring', stretcherGeo, matBrass);
  animGroup.add(stretcherRing);
  stretcherGeo.dispose();

  const lowerPoleGeo = makeLatheProfile([
    [0, L.hubTopY - 0.02 * S],
    [L.rPoleLower, L.hubTopY - 0.02 * S],
    [L.rPoleLower, L.collarY + 0.01 * S],
    [0, L.collarY + 0.01 * S]
  ], 12);
  const lowerPole = markNamedPart(makeMesh('dummy_pole_lower', lowerPoleGeo, matBrass));
  animGroup.add(lowerPole);
  lowerPoleGeo.dispose();

  const lockCollarGeo = makeLatheProfile([
    [0, L.collarY - 0.026 * S],
    [L.rPoleLower + 0.010 * S, L.collarY - 0.024 * S],
    [L.rPoleLower + 0.012 * S, L.collarY + 0.020 * S],
    [L.rPoleUpper + 0.008 * S, L.collarY + 0.032 * S],
    [0, L.collarY + 0.034 * S]
  ], 14);
  const lockCollar = markNamedPart(makeMesh('dummy_height_collar', lockCollarGeo, matIron));
  animGroup.add(lockCollar);
  lockCollarGeo.dispose();

  const collarAccentRing = makeMesh('dummy_collar_glow_ring', new THREE.TorusGeometry(L.rPoleLower + 0.011 * S, 0.004 * S, 8, 18), matGlow, false);
  collarAccentRing.rotation.x = Math.PI / 2;
  collarAccentRing.position.set(0, L.collarY, 0);
  animGroup.add(collarAccentRing);

  const knobStem = makeStrutBetween('dummy_height_knob_stem', [L.rPoleLower, L.collarY, 0], [L.rPoleLower + 0.042 * S, L.collarY, 0], 0.006 * S, matBrass, { parent: animGroup, embed: 0.006 * S });
  const knobWingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.012 * S, -0.022 * S], [0.012 * S, -0.022 * S], [0.018 * S, 0.0], [0.012 * S, 0.022 * S], [-0.012 * S, 0.022 * S], [-0.018 * S, 0.0]],
    0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));
  const knobWing = makeMesh('dummy_height_knob', knobWingGeo, matBrass);
  knobWing.position.set(L.rPoleLower + 0.046 * S, L.collarY, 0);
  knobWing.rotation.y = Math.PI / 2;
  animGroup.add(knobWing);
  knobWingGeo.dispose();

  const upperPoleGeo = makeLatheProfile([
    [0, L.collarY],
    [L.rPoleUpper, L.collarY],
    [L.rPoleUpper, L.torsoBaseY + 0.05 * S],
    [0, L.torsoBaseY + 0.05 * S]
  ], 12);
  const upperPole = markNamedPart(makeMesh('dummy_pole_upper', upperPoleGeo, matBrass));
  animGroup.add(upperPole);
  upperPoleGeo.dispose();

  // 2. Swiveling Dress Form Torso
  const torsoSwivelPivot = markNamedPart(mountPivotAtLocal('torso_swivel_pivot', animGroup, [0, L.torsoBaseY, 0], {
    role: 'turntable_swivel',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));
  const torsoHost = makeOffsetGroup(torsoSwivelPivot, 'torso_swivel_offset', { rot: [0, 0, 0] });

  const torsoSpec = createHumanoidTorsoSpec({
    torsoH: L.torsoH,
    chestRx: L.chestRx,
    chestRz: L.chestRz,
    waistTuck: 0.64,
    hipFlare: 1.08,
    lordosisArch: 0.016 * S
  });

  const torsoGeo = torsoSpec.makeTorsoGeo({ tubularSeg: 22, radialSeg: 24, smoothCapNormals: true });
  const torsoMesh = markNamedPart(makeMesh('dummy_torso_form', torsoGeo, matCanvas));
  torsoHost.add(torsoMesh);
  torsoGeo.dispose();

  const hipSlice = torsoSpec.evalAtY(0.015 * S);
  const hipCapScaleZ = hipSlice.rz / Math.max(0.01, hipSlice.rx);
  const hipCapGeo = makeLatheProfile([
    [0, -0.032 * S],
    [hipSlice.rx * 0.42, -0.030 * S],
    [hipSlice.rx * 0.96, -0.018 * S],
    [hipSlice.rx * 1.03, 0.004 * S],
    [hipSlice.rx * 0.99, 0.022 * S],
    [0, 0.022 * S]
  ], 22, [1.0, 1.0, hipCapScaleZ]);
  const hipCap = markNamedPart(makeMesh('dummy_hip_cap', hipCapGeo, matWood));
  hipCap.position.set(0, 0, hipSlice.cz);
  torsoHost.add(hipCap);
  hipCapGeo.dispose();

  const hipTrimPts = [];
  for (let i = 0; i < 24; i++) {
    const ang = (i / 24) * Math.PI * 2;
    hipTrimPts.push(torsoSpec.evalSurfaceAt(0.022 * S, ang, 0.004 * S));
  }
  const hipTrimGeo = makeTaperedTube(hipTrimPts, 0.006 * S, 28, 6, { closed: true });
  const hipTrimRing = makeMesh('dummy_hip_trim_ring', hipTrimGeo, matBrass);
  torsoHost.add(hipTrimRing);
  hipTrimGeo.dispose();

  // Sculpted Armhole End-Caps & Brass Trim Rings
  const shoulderY = L.torsoH * 0.80;
  const shoulderSlice = torsoSpec.evalAtY(shoulderY);
  const armCapGeo = makeLatheProfile([
    [0, 0],
    [0.056 * S, 0.002 * S],
    [0.058 * S, 0.014 * S],
    [0.044 * S, 0.024 * S],
    [0, 0.028 * S]
  ], 14, [1.0, 1.0, 1.18]);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const cap = markNamedPart(makeMesh(`dummy_shoulder_cap_${tag}`, armCapGeo, matWood));
    cap.position.set(sgn * (shoulderSlice.rx - 0.008 * S), shoulderY, shoulderSlice.cz);
    cap.rotation.z = sgn > 0 ? -Math.PI * 0.44 : Math.PI * 0.44;
    torsoHost.add(cap);

    const ring = makeMesh(`dummy_armhole_ring_${tag}`, new THREE.TorusGeometry(0.056 * S, 0.005 * S, 8, 16), matBrass);
    ring.scale.set(1.0, 1.18, 1.0);
    ring.position.set(sgn * (shoulderSlice.rx - 0.004 * S), shoulderY, shoulderSlice.cz);
    ring.rotation.y = Math.PI / 2;
    ring.rotation.x = sgn > 0 ? 0.14 : -0.14;
    torsoHost.add(ring);
  }
  armCapGeo.dispose();

  // Neck Stump, Brass Collar & Turned Wooden Finial
  const topSlice = torsoSpec.evalAtY(L.torsoH * 0.98);
  const neckGeo = makeLatheProfile([
    [0, L.torsoH - 0.025 * S],
    [0.072 * S, L.torsoH - 0.020 * S],
    [0.056 * S, L.torsoH + 0.018 * S],
    [0.052 * S, L.torsoH + 0.056 * S],
    [0, L.torsoH + 0.056 * S]
  ], 16);
  const neckMesh = markNamedPart(makeMesh('dummy_neck_stump', neckGeo, matCanvas));
  neckMesh.position.set(0, 0, topSlice.cz);
  torsoHost.add(neckMesh);
  neckGeo.dispose();

  const neckCollarGeo = makeLatheProfile([
    [0, L.torsoH + 0.048 * S],
    [0.058 * S, L.torsoH + 0.050 * S],
    [0.062 * S, L.torsoH + 0.064 * S],
    [0.052 * S, L.torsoH + 0.074 * S],
    [0, L.torsoH + 0.074 * S]
  ], 16);
  const neckCollar = markNamedPart(makeMesh('dummy_neck_collar', neckCollarGeo, matBrass));
  neckCollar.position.set(0, 0, topSlice.cz);
  torsoHost.add(neckCollar);
  neckCollarGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, L.torsoH + 0.068 * S],
    [0.050 * S, L.torsoH + 0.072 * S],
    [0.032 * S, L.torsoH + 0.092 * S],
    [0.042 * S, L.torsoH + 0.116 * S],
    [0.038 * S, L.torsoH + 0.142 * S],
    [0.018 * S, L.torsoH + 0.160 * S],
    [0, L.torsoH + L.neckFinialH]
  ], 16);
  const finialMesh = markNamedPart(makeMesh('dummy_neck_finial', finialGeo, matWood));
  finialMesh.position.set(0, 0, topSlice.cz);
  torsoHost.add(finialMesh);
  finialGeo.dispose();

  // Tailor's Princess Seams & Horizontal Guide Tapes (Front + Back 3/4 Polish)
  const seamAngles = [
    ['front', 0],
    ['back', Math.PI],
    ['l', Math.PI * 0.5],
    ['r', -Math.PI * 0.5]
  ];
  for (const [sName, ang] of seamAngles) {
    const pts = [];
    for (let i = 0; i <= 12; i++) {
      const y = (0.03 + (i / 12) * 0.90) * L.torsoH;
      pts.push(torsoSpec.evalSurfaceAt(y, ang, 0.0028 * S));
    }
    const seamGeo = makeTaperedTube(pts, 0.0032 * S, 16, 5);
    const seamMesh = makeMesh(`dummy_seam_${sName}`, seamGeo, matSeam, false);
    torsoHost.add(seamMesh);
    seamGeo.dispose();
  }

  for (const [tName, yFrac] of [['waist', 0.38], ['bust', 0.68]]) {
    const yVal = L.torsoH * yFrac;
    const pts = [];
    for (let i = 0; i < 24; i++) {
      const ang = (i / 24) * Math.PI * 2;
      pts.push(torsoSpec.evalSurfaceAt(yVal, ang, 0.0038 * S));
    }
    const tapeGeo = makeTaperedTube(pts, 0.0042 * S, 28, 6, { closed: true });
    const tapeMesh = makeMesh(`dummy_${tName}_tape`, tapeGeo, matSeam, false);
    torsoHost.add(tapeMesh);
    tapeGeo.dispose();
  }

  // Collar Brass Brooch & Glowing Gem Accent
  const broochPos = torsoSpec.evalSurfaceAt(L.torsoH * 0.90, 0, 0.008 * S);
  const broochGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.022 * S, 0.016 * S], [0.022 * S, 0.016 * S], [0.026 * S, 0], [0, -0.026 * S], [-0.026 * S, 0]],
    0.010 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const broochMesh = markNamedPart(makeMesh('dummy_collar_brooch', broochGeo, matBrass));
  broochMesh.position.set(broochPos[0], broochPos[1], broochPos[2]);
  torsoHost.add(broochMesh);
  broochGeo.dispose();

  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.013 * S, 0)));
  const gemMesh = makeMesh('dummy_brooch_gem', gemGeo, matGlow, false);
  gemMesh.position.set(broochPos[0], broochPos[1] - 0.002 * S, broochPos[2] + 0.009 * S);
  torsoHost.add(gemMesh);
  gemGeo.dispose();

  // Front & Back Woven Atelier Decals
  const matFrontLabel = makeCanvasDecal('mat_dummy_front_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F5ECD8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9C6B3F';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#3A2A1E';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ATELIER', w * 0.5, h * 0.38, w - 40);
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillStyle = '#B84A39';
    ctx2d.fillText('NO. 38', w * 0.5, h * 0.70, w - 40);
  }, { width: 256, height: 128, roughness: 0.78, metalness: 0.02 });
  mountSurfaceDecal('dummy_front_label', torsoMesh, matFrontLabel, [0.095 * S, 0.048 * S], {
    face: '+z',
    offsetUV: [0, 0.14 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: torsoHost
  });

  const matBackLabel = makeCanvasDecal('mat_dummy_back_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#EFE6D2';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#525964';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#2E333B';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PARIS · 38', w * 0.5, h * 0.5, w - 36);
  }, { width: 256, height: 96, roughness: 0.80, metalness: 0.02 });
  mountSurfaceDecal('dummy_back_label', torsoMesh, matBackLabel, [0.088 * S, 0.036 * S], {
    face: '-z',
    offsetUV: [0, 0.15 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: torsoHost
  });

  // 3. Structural Knob: Vintage Wire Crinoline Skirt Cage
  if (hasWireSkirtCage) {
    const hoopSpecs = [
      { y: -L.cageDropH * 0.30, rx: hipSlice.rx * 1.12, rz: hipSlice.rz * 1.12 },
      { y: -L.cageDropH * 0.65, rx: hipSlice.rx * 1.28, rz: hipSlice.rz * 1.28 },
      { y: -L.cageDropH, rx: hipSlice.rx * 1.42, rz: hipSlice.rz * 1.42 }
    ];
    for (const [hIdx, hs] of hoopSpecs.entries()) {
      const hPts = [];
      for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        hPts.push([Math.sin(a) * hs.rx, hs.y, hipSlice.cz + Math.cos(a) * hs.rz]);
      }
      const hoopGeo = makeTaperedTube(hPts, 0.0055 * S, 28, 6, { closed: true });
      const hoopMesh = markNamedPart(makeMesh(`dummy_cage_hoop_${hIdx + 1}`, hoopGeo, matIron));
      torsoHost.add(hoopMesh);
      hoopGeo.dispose();
    }

    const scrollGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (let rIdx = 0; rIdx < 6; rIdx++) {
      const a = (rIdx / 6) * Math.PI * 2 + Math.PI / 6;
      const sx = Math.sin(a);
      const sz = Math.cos(a);
      const ribPts = [
        [sx * hipSlice.rx * 0.94, 0.005 * S, hipSlice.cz + sz * hipSlice.rz * 0.94],
        [sx * hoopSpecs[0].rx, hoopSpecs[0].y, hipSlice.cz + sz * hoopSpecs[0].rz],
        [sx * hoopSpecs[1].rx, hoopSpecs[1].y, hipSlice.cz + sz * hoopSpecs[1].rz],
        [sx * hoopSpecs[2].rx, hoopSpecs[2].y, hipSlice.cz + sz * hoopSpecs[2].rz]
      ];
      const ribGeo = makeTaperedTube(ribPts, 0.0050 * S, 14, 6);
      const ribMesh = makeMesh(`dummy_cage_rib_${rIdx + 1}`, ribGeo, matIron);
      torsoHost.add(ribMesh);
      ribGeo.dispose();

      const bead = makeMesh(`dummy_cage_bead_${rIdx + 1}`, scrollGeo, matBrass);
      bead.position.set(ribPts[3][0], ribPts[3][1], ribPts[3][2]);
      torsoHost.add(bead);
    }
    scrollGeo.dispose();
  }

  // 4. Structural Knob: Artisan Tailor's Accessories
  if (hasAtelierAccessories) {
    // Asymmetric draped measuring tape over both shoulders
    const tapePts = [
      torsoSpec.evalSurfaceAt(L.torsoH * 0.30, 0.24, 0.015 * S),
      torsoSpec.evalSurfaceAt(L.torsoH * 0.56, 0.30, 0.014 * S),
      torsoSpec.evalSurfaceAt(L.torsoH * 0.84, 0.42, 0.014 * S),
      [0.068 * S, L.torsoH + 0.018 * S, topSlice.cz - 0.025 * S],
      [0, L.torsoH + 0.024 * S, topSlice.cz - 0.064 * S],
      [-0.068 * S, L.torsoH + 0.018 * S, topSlice.cz - 0.025 * S],
      torsoSpec.evalSurfaceAt(L.torsoH * 0.84, -0.42, 0.014 * S),
      torsoSpec.evalSurfaceAt(L.torsoH * 0.58, -0.28, 0.014 * S),
      torsoSpec.evalSurfaceAt(L.torsoH * 0.42, -0.22, 0.015 * S)
    ];
    const measureGeo = makeTaperedTube(tapePts, 0.011 * S, 28, 6, { profile: 'strap', aspect: 0.22 });
    const measureMesh = markNamedPart(makeMesh('dummy_measuring_tape', measureGeo, matTape));
    torsoHost.add(measureMesh);
    measureGeo.dispose();

    const tipGeo = makeRoundedBox(0.018 * S, 0.016 * S, 0.006 * S, 0.002 * S, 1, 2.4);
    const tipL = makeMesh('dummy_tape_tip_l', tipGeo, matBrass);
    tipL.position.set(tapePts[0][0], tapePts[0][1] - 0.006 * S, tapePts[0][2]);
    const tipR = makeMesh('dummy_tape_tip_r', tipGeo, matBrass);
    tipR.position.set(tapePts[8][0], tapePts[8][1] - 0.006 * S, tapePts[8][2]);
    torsoHost.add(tipL, tipR);
    tipGeo.dispose();

    // Draped Waist Sash + Asymmetric Pleated Drape Swatch
    const sashY = L.torsoH * 0.38;
    const sashPts = [];
    for (let i = 0; i < 24; i++) {
      const ang = (i / 24) * Math.PI * 2;
      sashPts.push(torsoSpec.evalSurfaceAt(sashY, ang, 0.011 * S));
    }
    const sashGeo = makeTaperedTube(sashPts, 0.018 * S, 28, 8, { profile: 'strap', aspect: 0.35, closed: true });
    const sashMesh = markNamedPart(makeMesh('dummy_waist_sash', sashGeo, matRibbon));
    torsoHost.add(sashMesh);
    sashGeo.dispose();

    const knotPos = torsoSpec.evalSurfaceAt(sashY, -0.95, 0.016 * S);
    const knotGeo = makeSmoothBlob(0.026 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.2, scaleY: 0.85, scaleZ: 0.9, seed: 11 });
    const knotMesh = makeMesh('dummy_sash_knot', knotGeo, matRibbon);
    knotMesh.position.set(knotPos[0], knotPos[1], knotPos[2]);
    torsoHost.add(knotMesh);
    knotGeo.dispose();

    const drapeGeo = makeSubdividedSheet(0.095 * S, 0.30 * S, 0.007 * S, {
      segX: 8, segY: 12, topWidthRatio: 0.55, bottomWidthRatio: 1.25,
      curveZ: 0.032 * S, pleatAmp: 0.008 * S, pleatCount: 3, centered: false
    });
    const drapeMesh = markNamedPart(makeMesh('dummy_drape_tail', drapeGeo, matRibbon));
    drapeMesh.position.set(knotPos[0] - 0.012 * S, knotPos[1] - 0.005 * S, knotPos[2]);
    drapeMesh.rotation.set(0.06, -0.92, -0.14);
    torsoHost.add(drapeMesh);
    drapeGeo.dispose();

    // Velvet Tomato Pincushion + Brass-Headed Sewing Pins on Upper-Left Chest
    const pinAnchor = torsoSpec.evalSurfaceAt(L.torsoH * 0.72, 0.56, 0.014 * S);
    const cushionGeo = makeSmoothBlob(0.032 * S, { wSeg: 12, hSeg: 10, amp: 0.06, freq: 4.0, scaleX: 1.08, scaleY: 0.76, scaleZ: 1.05, seed: 23 });
    const cushionMesh = markNamedPart(makeMesh('dummy_pincushion', cushionGeo, matCushion));
    cushionMesh.position.set(pinAnchor[0], pinAnchor[1], pinAnchor[2]);
    cushionMesh.rotation.set(0.25, 0.56, -0.15);
    torsoHost.add(cushionMesh);
    cushionGeo.dispose();

    const pinHeadGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    const pinOffsets = [
      [0.018 * S, 0.026 * S, 0.024 * S],
      [-0.014 * S, 0.030 * S, 0.020 * S],
      [0.024 * S, 0.006 * S, 0.026 * S],
      [0.004 * S, 0.016 * S, 0.034 * S]
    ];
    for (const [pIdx, off] of pinOffsets.entries()) {
      const tipPos = [pinAnchor[0] + off[0], pinAnchor[1] + off[1], pinAnchor[2] + off[2]];
      makeStrutBetween(`dummy_pin_shaft_${pIdx + 1}`, pinAnchor, tipPos, 0.0018 * S, matIron, { parent: torsoHost, embed: 0.002 * S });
      const head = makeMesh(`dummy_pin_head_${pIdx + 1}`, pinHeadGeo, pIdx % 2 === 0 ? matBrass : matTape, false);
      head.position.set(tipPos[0], tipPos[1], tipPos[2]);
      torsoHost.add(head);
    }
    pinHeadGeo.dispose();
  }

  // 5. Sockets & Analytical Colliders
  addSocket('top_stack', torsoHost, [0, L.torsoH + L.neckFinialH, topSlice.cz], [0, 0, 0], {
    accepts: ['hat', 'prop_small']
  });
  addSocket('custom_drape_mount', torsoHost, [0, L.torsoH * 0.88, topSlice.cz], [0, 0, 0], {
    accepts: ['cape_gear', 'hat']
  });

  addAutoCollider([hubMesh, stretcherRing], {
    name: 'col_dummy_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(torsoHost, {
    name: 'col_dummy_torso',
    type: 'box',
    parentNode: torsoHost,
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