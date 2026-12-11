// Asset: display_mannequin | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Boutique tailor display mannequin with sculpted linen torso, seam piping, tripod/pedestal stand, and removable garment drape.

export const meta = {
  id: 'display_mannequin',
  name: 'Boutique Display Mannequin',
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
  affordances: ['placeable_floor', 'retail_display', 'garment_showcase', 'customizable_colorway'],
  sceneTags: ['retail', 'boutique', 'mannequin', 'fashion', 'tailor', 'display', 'shop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.74 },
  socketDescriptions: {
    head_top: 'Top of neck finial for mounting hats, crowns, or display headgear',
    back_mount: 'Upper back torso anchor for mounting display capes or boutique bags',
    slot_1: 'Front base deck anchor for placing a small price placard or shoe display prop'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'atelier_linen',
      options: ['atelier_linen', 'nordic_boutique', 'luxury_noir']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    standHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.76,
      min: 0.62,
      max: 0.90,
      step: 0.04
    },
    baseStyle: {
      type: 'select',
      group: 'structure',
      default: 'tripod',
      options: ['tripod', 'pedestal']
    },
    hasAccessoryDrape: {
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
      min: 0.80,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Atelier Linen Tripod',
      values: { colorway: 'atelier_linen', accentColor: '', standHeight: 0.76, baseStyle: 'tripod', hasAccessoryDrape: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Minimal Dress Form',
      values: { colorway: 'nordic_boutique', accentColor: '', standHeight: 0.62, baseStyle: 'tripod', hasAccessoryDrape: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Noir Showcase',
      values: { colorway: 'luxury_noir', accentColor: '', standHeight: 0.90, baseStyle: 'pedestal', hasAccessoryDrape: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Evening Window Display',
      values: { colorway: 'luxury_noir', accentColor: '#00E5FF', standHeight: 0.78, baseStyle: 'pedestal', hasAccessoryDrape: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Nordic Pedestal Form',
      values: { colorway: 'nordic_boutique', accentColor: '#FF9E2C', standHeight: 0.72, baseStyle: 'pedestal', hasAccessoryDrape: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'boutique_clothing_rack',
    'retail_checkout_counter',
    'glass_display_vitrine',
    'full_length_fitting_mirror'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    createHumanoidTorsoSpec, makeConformedGarmentShell,
    makeLatheProfile, makeRoundedBox, makeTaperedTube, makeStrutBetween,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['atelier_linen', 'nordic_boutique', 'luxury_noir'], 'atelier_linen');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const standHeight = clamp(options.standHeight, 0.62, 0.90, 0.76);
  const baseStyle = pick(options.baseStyle, ['tripod', 'pedestal'], 'tripod');
  const hasAccessoryDrape = options.hasAccessoryDrape !== undefined ? Boolean(options.hasAccessoryDrape) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, standHeight, baseStyle, hasAccessoryDrape, nightMode, scale: S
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
    atelier_linen:   { linen: '#EAE0D0', wood: '#7C5030', brass: '#D4A24C', dark: '#3A3E46', cloth: '#8E2438', seam: '#6E5A48', glow: '#FF9E2C' },
    nordic_boutique: { linen: '#DFD9CE', wood: '#D2B48C', brass: '#B8C4D0', dark: '#4B525E', cloth: '#3B8C75', seam: '#7D776E', glow: '#FFE4A3' },
    luxury_noir:     { linen: '#343942', wood: '#262321', brass: '#DFB454', dark: '#1D2026', cloth: '#2F6FD6', seam: '#5E6673', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.atelier_linen;
  const glowHex = resolveHex(accentColor, pal.glow);

  const standH = standHeight * S;
  const torsoH = 0.66 * S;
  const torsoBaseY = standH;
  const finialH = 0.145 * S;
  const L = strictLayout({
    S,
    standH,
    torsoH,
    torsoBaseY,
    chestRx: 0.175 * S,
    chestRz: 0.125 * S,
    finialH,
    rPoleLower: 0.022 * S,
    rPoleUpper: 0.015 * S,
    rTripodSpan: 0.275 * S,
    rPlinth: 0.255 * S,
    plinthH: 0.088 * S,
    hubY: 0.21 * S,
    smoothness: roleProfile.smoothness || 2.4
  });

  const matLinen = makeMat('mat_mannequin_linen', 'primary_surface', {
    color: pal.linen, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matWood = makeMat('mat_mannequin_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.68, metalness: 0.03
  });
  const matBrass = makeMat('mat_mannequin_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_mannequin_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.36, metalness: 0.48, hdrMetalness: 0.80
  });
  const matCloth = makeMat('mat_mannequin_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matSeam = makeMat('mat_mannequin_seam', 'secondary_trim', {
    color: pal.seam, roughness: 0.78, metalness: 0.04
  });
  const matGlow = makeMat('mat_mannequin_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.atelier_linen;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_mannequin_linen) matByName.mat_mannequin_linen.color.set(p.linen);
    if (matByName.mat_mannequin_wood) matByName.mat_mannequin_wood.color.set(p.wood);
    if (matByName.mat_mannequin_brass) matByName.mat_mannequin_brass.color.set(p.brass);
    if (matByName.mat_mannequin_dark) matByName.mat_mannequin_dark.color.set(p.dark);
    if (matByName.mat_mannequin_cloth) matByName.mat_mannequin_cloth.color.set(p.cloth);
    if (matByName.mat_mannequin_seam) matByName.mat_mannequin_seam.color.set(p.seam);
    if (matByName.mat_mannequin_glow) {
      matByName.mat_mannequin_glow.color.set(g);
      setDayEmissive(matByName.mat_mannequin_glow, g, 0.18);
      setNightEmissive(matByName.mat_mannequin_glow, g, 1.40);
    }
  });

  const baseGroup = markNamedPart(mountPivotAtLocal('stand_base_group', animGroup, [0, 0, 0]));

  if (baseStyle === 'tripod') {
    const hubGeo = makeLatheProfile([
      [0, 0], [0.032 * S, 0], [0.044 * S, 0.018 * S], [0.048 * S, 0.052 * S],
      [0.038 * S, 0.095 * S], [0.032 * S, 0.125 * S], [0, 0.125 * S]
    ], 14);
    const hubMesh = markNamedPart(makeMesh('tripod_center_hub', hubGeo, matWood));
    hubMesh.position.set(0, L.hubY - 0.04 * S, 0);
    baseGroup.add(hubMesh);
    hubGeo.dispose();

    const uplightPuckGeo = makeLatheProfile([
      [0, 0], [0.036 * S, 0], [0.038 * S, 0.012 * S], [0.030 * S, 0.018 * S], [0, 0.018 * S]
    ], 12);
    const uplightPuck = makeMesh('tripod_uplight_puck', uplightPuckGeo, matDark);
    uplightPuck.position.set(0, L.hubY - 0.052 * S, 0);
    const uplightRing = makeMesh('tripod_uplight_ring', new THREE.TorusGeometry(0.032 * S, 0.006 * S, 8, 16), matGlow, false);
    uplightRing.rotation.x = Math.PI / 2;
    uplightRing.position.set(0, L.hubY - 0.048 * S, 0);
    baseGroup.add(uplightPuck, uplightRing);
    uplightPuckGeo.dispose();

    const ferruleGeo = makeLatheProfile([
      [0, 0], [0.022 * S, 0], [0.024 * S, 0.012 * S], [0.018 * S, 0.044 * S], [0, 0.044 * S]
    ], 10);

    for (let i = 0; i < 3; i++) {
      const ang = (i * Math.PI * 2) / 3 + Math.PI / 6;
      const ca = Math.cos(ang);
      const sa = Math.sin(ang);
      const legPts = [
        [ca * 0.032 * S, L.hubY + 0.032 * S, sa * 0.032 * S],
        [ca * (L.rTripodSpan * 0.44), L.hubY * 0.84, sa * (L.rTripodSpan * 0.44)],
        [ca * (L.rTripodSpan * 0.78), L.hubY * 0.44, sa * (L.rTripodSpan * 0.78)],
        [ca * L.rTripodSpan, 0.028 * S, sa * L.rTripodSpan]
      ];
      const legGeo = makeTaperedTube(legPts, [0.024 * S, 0.022 * S, 0.018 * S, 0.015 * S], 12, 8);
      const legMesh = markNamedPart(makeMesh(`tripod_leg_${i + 1}`, legGeo, matWood));
      baseGroup.add(legMesh);
      legGeo.dispose();

      const fer = makeMesh(`tripod_ferrule_${i + 1}`, ferruleGeo, matBrass);
      fer.position.set(ca * L.rTripodSpan, 0, sa * L.rTripodSpan);
      baseGroup.add(fer);

      makeStrutBetween(
        `tripod_brace_${i + 1}`,
        [ca * 0.026 * S, L.hubY - 0.015 * S, sa * 0.026 * S],
        [ca * (L.rTripodSpan * 0.68), L.hubY * 0.56, sa * (L.rTripodSpan * 0.68)],
        0.0075 * S,
        matBrass,
        { parent: baseGroup, embed: 0.012 * S }
      );
    }
    ferruleGeo.dispose();
  } else {
    const plinthGeo = makeLatheProfile([
      [0, 0],
      [L.rPlinth, 0],
      [L.rPlinth, 0.032 * S],
      [L.rPlinth - 0.014 * S, 0.044 * S],
      [L.rPlinth * 0.84, 0.046 * S],
      [L.rPlinth * 0.82, L.plinthH - 0.010 * S],
      [L.rPlinth * 0.76, L.plinthH],
      [0, L.plinthH]
    ], 24);
    const plinthMesh = markNamedPart(makeMesh('pedestal_plinth', plinthGeo, matWood));
    baseGroup.add(plinthMesh);
    plinthGeo.dispose();

    const brassTrimRing = makeMesh('pedestal_brass_ring', new THREE.TorusGeometry(L.rPlinth * 0.83, 0.0085 * S, 8, 24), matBrass);
    brassTrimRing.rotation.x = Math.PI / 2;
    brassTrimRing.position.set(0, 0.048 * S, 0);
    baseGroup.add(brassTrimRing);

    const glowRing = makeMesh('pedestal_uplight_ring', new THREE.TorusGeometry(L.rPlinth * 0.56, 0.0075 * S, 8, 24), matGlow, false);
    glowRing.rotation.x = Math.PI / 2;
    glowRing.position.set(0, L.plinthH + 0.002 * S, 0);
    baseGroup.add(glowRing);

    const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.042 * S, 0.014 * S, 0.004 * S, 1, 2.8));
    const plaqueFrame = markNamedPart(makeMesh('pedestal_plaque_frame', plaqueFrameGeo, matBrass));
    plaqueFrame.position.set(0, 0.036 * S, L.rPlinth * 0.88);
    plaqueFrame.rotation.x = -0.35;
    baseGroup.add(plaqueFrame);
    plaqueFrameGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#23201C';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#F3DFB0';
      ctx2d.font = 'bold 28px serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('ATELIER · 04', w * 0.5, h * 0.52, w - 36);
    }, { width: 256, height: 96, roughness: 0.30, metalness: 0.35 });
    mountSurfaceDecal('pedestal_plaque_label', plaqueFrame, matPlaqueDecal, [0.098 * S, 0.032 * S], {
      face: '+z',
      surfaceOffset: 0.003 * S,
      parent: plaqueFrame
    });
  }

  const poleStartY = baseStyle === 'tripod' ? L.hubY + 0.02 * S : L.plinthH - 0.01 * S;
  const poleMidY = poleStartY + (L.torsoBaseY - poleStartY) * 0.54;
  const lowerPoleGeo = makeLatheProfile([
    [0, poleStartY],
    [L.rPoleLower * 1.45, poleStartY],
    [L.rPoleLower * 1.35, poleStartY + 0.028 * S],
    [L.rPoleLower, poleStartY + 0.042 * S],
    [L.rPoleLower, poleMidY],
    [0, poleMidY]
  ], 14);
  const lowerPole = markNamedPart(makeMesh('stand_pole_lower', lowerPoleGeo, matDark));
  baseGroup.add(lowerPole);
  lowerPoleGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, poleMidY - 0.018 * S],
    [L.rPoleLower * 1.42, poleMidY - 0.018 * S],
    [L.rPoleLower * 1.48, poleMidY + 0.004 * S],
    [L.rPoleLower * 1.38, poleMidY + 0.028 * S],
    [L.rPoleUpper * 1.25, poleMidY + 0.034 * S],
    [0, poleMidY + 0.034 * S]
  ], 14);
  const heightCollar = markNamedPart(makeMesh('stand_height_collar', collarGeo, matBrass));
  baseGroup.add(heightCollar);
  collarGeo.dispose();

  const screwStem = makeMesh('stand_lock_stem', makeRoundedBox(0.012 * S, 0.012 * S, 0.038 * S, 0.004 * S, 1, 2.4), matBrass);
  screwStem.position.set(0, poleMidY + 0.005 * S, -(L.rPoleLower * 1.4 + 0.012 * S));
  const screwKnob = makeMesh('stand_lock_knob', bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.022 * S, 0.012 * S, 0.005 * S, 1, 2.5)), matBrass);
  screwKnob.position.set(0, poleMidY + 0.005 * S, -(L.rPoleLower * 1.4 + 0.032 * S));
  baseGroup.add(screwStem, screwKnob);

  const upperPoleGeo = makeLatheProfile([
    [0, poleMidY + 0.01 * S],
    [L.rPoleUpper, poleMidY + 0.01 * S],
    [L.rPoleUpper, L.torsoBaseY + 0.04 * S],
    [0, L.torsoBaseY + 0.04 * S]
  ], 12);
  const upperPole = markNamedPart(makeMesh('stand_pole_upper', upperPoleGeo, matBrass));
  baseGroup.add(upperPole);
  upperPoleGeo.dispose();

  const torsoPivot = markNamedPart(mountPivotAtLocal('torso_swivel_pivot', animGroup, [0, L.torsoBaseY, 0], {
    role: 'turntable_yaw',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));
  const torsoHost = makeOffsetGroup(torsoPivot, 'torso_pose_offset', { rot: [0, 0, 0] });

  const torsoSpec = createHumanoidTorsoSpec({
    torsoH: L.torsoH,
    chestRx: L.chestRx,
    chestRz: L.chestRz,
    waistTuck: 0.71,
    hipFlare: 1.08,
    lordosisArch: 0.014 * S
  });
  const torsoGeo = torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 20, smoothCapNormals: true });
  const torsoMesh = markNamedPart(makeMesh('mannequin_torso_form', torsoGeo, matLinen));
  torsoHost.add(torsoMesh);
  torsoGeo.dispose();

  const baseSlice = torsoSpec.evalAtY(0.015 * S);
  const bottomCapGeo = makeLatheProfile([
    [0, -0.020 * S],
    [L.rPoleUpper * 2.1, -0.020 * S],
    [L.rPoleUpper * 2.4, -0.006 * S],
    [baseSlice.rx * 0.92, -0.002 * S],
    [baseSlice.rx * 0.96, 0.016 * S],
    [0, 0.016 * S]
  ], 18, [1.0, 1.0, baseSlice.rz / Math.max(baseSlice.rx, 0.001)]);
  const bottomCap = markNamedPart(makeMesh('mannequin_bottom_cap', bottomCapGeo, matWood));
  bottomCap.position.set(0, 0, baseSlice.cz);
  torsoHost.add(bottomCap);
  bottomCapGeo.dispose();

  const flangeGeo = makeLatheProfile([
    [0, -0.036 * S],
    [L.rPoleUpper * 1.9, -0.036 * S],
    [L.rPoleUpper * 2.2, -0.018 * S],
    [0, -0.018 * S]
  ], 14);
  const flange = makeMesh('mannequin_mount_flange', flangeGeo, matBrass);
  torsoHost.add(flange);
  flangeGeo.dispose();

  const shoulderY = L.torsoH * 0.84;
  const shoulderSlice = torsoSpec.evalAtY(shoulderY);
  const shoulderCapGeo = makeLatheProfile([
    [0, -0.008 * S],
    [0.056 * S, -0.006 * S],
    [0.060 * S, 0.008 * S],
    [0.042 * S, 0.018 * S],
    [0, 0.020 * S]
  ], 14);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const cap = markNamedPart(makeMesh(`mannequin_shoulder_cap_${tag}`, shoulderCapGeo, matWood));
    cap.position.set(sgn * (shoulderSlice.rx - 0.008 * S), shoulderY, shoulderSlice.cz);
    cap.rotation.z = -sgn * (Math.PI * 0.5 - 0.14);
    torsoHost.add(cap);

    const stud = makeMesh(`mannequin_shoulder_stud_${tag}`, new THREE.SphereGeometry(0.010 * S, 8, 6), matBrass);
    stud.position.set(sgn * (shoulderSlice.rx + 0.010 * S), shoulderY, shoulderSlice.cz);
    torsoHost.add(stud);
  }
  shoulderCapGeo.dispose();

  const seamAngles = [
    ['front', 0],
    ['back', Math.PI],
    ['side_l', Math.PI * 0.5],
    ['side_r', -Math.PI * 0.5]
  ];
  for (const [sName, ang] of seamAngles) {
    const pts = [];
    for (let k = 0; k <= 10; k++) {
      const y = L.torsoH * (0.04 + 0.90 * (k / 10));
      pts.push(torsoSpec.evalSurfaceAt(y, ang, 0.0035 * S));
    }
    const seamGeo = makeTaperedTube(pts, 0.0038 * S, 14, 6);
    const seamMesh = makeMesh(`mannequin_seam_${sName}`, seamGeo, matSeam, false);
    torsoHost.add(seamMesh);
    seamGeo.dispose();
  }

  const waistY = L.torsoH * 0.36;
  const waistPts = [];
  for (let k = 0; k < 18; k++) {
    const a = (k / 18) * Math.PI * 2;
    waistPts.push(torsoSpec.evalSurfaceAt(waistY, a, 0.005 * S));
  }
  const waistBandGeo = makeTaperedTube(waistPts, 0.007 * S, 24, 6, { closed: true, profile: 'strap', aspect: 1.8 });
  const waistBand = markNamedPart(makeMesh('mannequin_waist_tape', waistBandGeo, matSeam));
  torsoHost.add(waistBand);
  waistBandGeo.dispose();

  const backClipPos = torsoSpec.evalSurfaceAt(waistY, Math.PI, 0.010 * S);
  const backClip = markNamedPart(makeMesh('mannequin_rear_cinch_clip', bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.026 * S, 0.016 * S, 0.005 * S, 1, 2.6)), matBrass));
  backClip.position.set(backClipPos[0], backClipPos[1], backClipPos[2]);
  torsoHost.add(backClip);

  const neckTopY = L.torsoH;
  const neckSlice = torsoSpec.evalAtY(neckTopY * 0.96);
  const neckCollarGeo = makeLatheProfile([
    [0, -0.012 * S],
    [neckSlice.rx * 0.88, -0.012 * S],
    [neckSlice.rx * 0.94, 0.008 * S],
    [neckSlice.rx * 0.74, 0.032 * S],
    [0, 0.032 * S]
  ], 16);
  const neckCollar = markNamedPart(makeMesh('mannequin_neck_collar', neckCollarGeo, matBrass));
  neckCollar.position.set(0, neckTopY - 0.006 * S, neckSlice.cz);
  torsoHost.add(neckCollar);
  neckCollarGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0],
    [0.044 * S, 0],
    [0.052 * S, 0.022 * S],
    [0.034 * S, 0.056 * S],
    [0.048 * S, 0.088 * S],
    [0.036 * S, 0.118 * S],
    [0.016 * S, 0.136 * S],
    [0, L.finialH]
  ], 16);
  const finial = markNamedPart(makeMesh('mannequin_neck_finial', finialGeo, matWood));
  finial.position.set(0, neckTopY + 0.018 * S, neckSlice.cz);
  torsoHost.add(finial);
  finialGeo.dispose();

  if (hasAccessoryDrape) {
    const capeletGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.62, L.torsoH * 0.96, {
      segY: 8, segA: 20, openFrontDeg: 62, clearance: 0.010 * S, thickness: 0.009 * S, hemFlare: 0.014 * S
    });
    const capelet = markNamedPart(makeMesh('mannequin_drape_capelet', capeletGeo, matCloth));
    torsoHost.add(capelet);
    capeletGeo.dispose();

    const frontTailPts = [
      torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.92, 0.62, 0.010 * S),
      torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0.44, 0.014 * S),
      torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.46, 0.30, 0.018 * S),
      torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.18, 0.22, 0.024 * S)
    ];
    const frontTailGeo = makeTaperedTube(frontTailPts, [0.024 * S, 0.028 * S, 0.032 * S, 0.026 * S], 14, 8, {
      profile: 'ribbon', aspect: 0.28, normalHint: [0, 0, 1]
    });
    const frontTail = markNamedPart(makeMesh('mannequin_scarf_front_tail', frontTailGeo, matCloth));
    torsoHost.add(frontTail);
    frontTailGeo.dispose();

    const backTailPts = [
      torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 2.52, 0.010 * S),
      torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.66, 2.68, 0.014 * S),
      torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.40, 2.78, 0.020 * S)
    ];
    const backTailGeo = makeTaperedTube(backTailPts, [0.022 * S, 0.026 * S, 0.022 * S], 12, 8, {
      profile: 'ribbon', aspect: 0.28, normalHint: [0, 0, -1]
    });
    const backTail = markNamedPart(makeMesh('mannequin_scarf_back_tail', backTailGeo, matCloth));
    torsoHost.add(backTail);
    backTailGeo.dispose();

    const broochPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.75, 0.42, 0.016 * S);
    const broochBezel = makeMesh('mannequin_brooch_bezel', new THREE.TorusGeometry(0.020 * S, 0.005 * S, 8, 14), matBrass);
    broochBezel.position.set(broochPos[0], broochPos[1], broochPos[2]);
    broochBezel.rotation.y = 0.40;
    const broochGem = markNamedPart(makeMesh('mannequin_brooch_gem', bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0))), matGlow, false));
    broochGem.position.set(broochPos[0], broochPos[1], broochPos[2] + 0.004 * S);
    torsoHost.add(broochBezel, broochGem);

    const tagAnchor = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.84, -0.58, 0.008 * S);
    const tagPos = [tagAnchor[0] - 0.012 * S, tagAnchor[1] - 0.088 * S, tagAnchor[2] + 0.018 * S];
    makeStrutBetween('mannequin_hangtag_cord', tagAnchor, [tagPos[0], tagPos[1] + 0.036 * S, tagPos[2]], 0.0022 * S, matBrass, {
      parent: torsoHost, embed: 0.004 * S
    });
    const tagMesh = markNamedPart(makeMesh('mannequin_hangtag', makeRoundedBox(0.052 * S, 0.076 * S, 0.006 * S, 0.003 * S, 1, 2.4), matLinen));
    tagMesh.position.set(tagPos[0], tagPos[1], tagPos[2]);
    tagMesh.rotation.set(0.08, -0.48, 0.06);
    torsoHost.add(tagMesh);

    const matTagDecal = makeCanvasDecal('mat_hangtag_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F7F1E3';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#8E2438';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#2B2622';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('EDITION', w * 0.5, h * 0.40, w - 28);
      ctx2d.font = 'bold 34px serif';
      ctx2d.fillText('M', w * 0.5, h * 0.72, w - 28);
    }, { width: 128, height: 192, roughness: 0.76, metalness: 0.02 });
    mountSurfaceDecal('mannequin_hangtag_print', tagMesh, matTagDecal, [0.044 * S, 0.066 * S], {
      face: '+z',
      surfaceOffset: 0.0025 * S,
      parent: tagMesh
    });
  }

  addSocket('head_top', torsoHost, [0, neckTopY + L.finialH + 0.018 * S, neckSlice.cz], [0, 0, 0], {
    accepts: ['hat', 'helmet']
  });
  addSocket('back_mount', torsoHost, [0, L.torsoH * 0.68, -(L.chestRz + 0.018 * S)], [0, Math.PI, 0], {
    accepts: ['cape_gear', 'backpack']
  });
  addSocket('slot_1', baseGroup, [0, baseStyle === 'pedestal' ? L.plinthH : 0.0, L.rPlinth * 0.62], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(baseGroup, {
    name: 'col_mannequin_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(torsoHost, {
    name: 'col_mannequin_torso',
    type: 'capsule',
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