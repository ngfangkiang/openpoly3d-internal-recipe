// Asset: dual_head_stethoscope | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Dual-Head Cardiology Stethoscope with Indexed Rotating Chestpiece, Leaf Tension Spring & Optional Clinical Showcase Stand
// Archetype: web3d_showcase | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
  id: 'dual_head_stethoscope',
  name: 'Dual Head Stethoscope',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'clinical_instrument', 'rotatable_chestpiece', 'customizable_colorway'],
  sceneTags: ['stethoscope', 'medical', 'clinical', 'cardiology', 'healthcare', 'lab', 'product', 'showcase'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Top callout anchor above binaural headset for UI labels or status badges',
    chestpiece_contact: 'Center of adult acoustic diaphragm face for diagnostic pulse VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_navy',
      options: ['clinical_navy', 'cardio_burgundy', 'surgical_teal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tubingSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.85,
      max: 1.20,
      step: 0.05
    },
    hasDisplayStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasDigitalModule: {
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Clinical Navy Cardiology',
      values: { colorway: 'clinical_navy', accentColor: '', tubingSpan: 1.0, hasDisplayStand: true, hasDigitalModule: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Classic Acoustic',
      values: { colorway: 'surgical_teal', accentColor: '', tubingSpan: 0.85, hasDisplayStand: false, hasDigitalModule: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Burgundy Showcase',
      values: { colorway: 'cardio_burgundy', accentColor: '', tubingSpan: 1.20, hasDisplayStand: true, hasDigitalModule: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Telemetry Display',
      values: { colorway: 'clinical_navy', accentColor: '#00E5FF', tubingSpan: 1.05, hasDisplayStand: true, hasDigitalModule: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Standalone Digital Cardio',
      values: { colorway: 'cardio_burgundy', accentColor: '#FF3B6B', tubingSpan: 1.10, hasDisplayStand: false, hasDigitalModule: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'digital_blood_pressure_monitor',
    'clinical_otoscope_set',
    'infrared_forehead_thermometer',
    'pulse_oximeter_clip'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, makeMat, makeMesh,
    mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeStrutBetween, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_navy', 'cardio_burgundy', 'surgical_teal'], 'clinical_navy');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tubingSpan = clamp(options.tubingSpan, 0.85, 1.20, 1.0);
  const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
  const hasDigitalModule = options.hasDigitalModule !== undefined ? Boolean(options.hasDigitalModule) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, tubingSpan, hasDisplayStand, hasDigitalModule, nightMode, scale: scaleVal
  });

  const PALETTES = {
    clinical_navy:   { tubing: '#1E3A5F', steel: '#C8D4E0', silicone: '#252B36', enamel: '#EEF3F7', glow: '#00E5FF' },
    cardio_burgundy: { tubing: '#7A2236', steel: '#D8C9B0', silicone: '#2B2428', enamel: '#F5EFEA', glow: '#FF3B6B' },
    surgical_teal:   { tubing: '#1E6E6C', steel: '#BAC7D4', silicone: '#222B30', enamel: '#EAF5F4', glow: '#3FB950' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_navy;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const S = scaleVal;
  const W = tubingSpan;
  const plinthW = 0.86 * S;
  const plinthH = 0.105 * S;
  const plinthD = 0.58 * S;
  const footH = 0.022 * S;
  const baseY = hasDisplayStand ? (footH + plinthH + 0.045 * S) : 0.06 * S;
  const yokeY = baseY + 0.36 * S;
  const yokeZ = -0.05 * S;
  const rTube = 0.021 * S;
  const rEarTube = 0.0115 * S;
  const rAdult = 0.096 * S;
  const rBell = 0.060 * S;
  const drumH = 0.072 * S;
  const stemLen = 0.095 * S;
  const chestX = -0.21 * W * S;
  const chestY = baseY + 0.145 * S;
  const chestZ = 0.13 * S;
  const topY = yokeY + 0.53 * S;

  const L = strictLayout({
    S, W, plinthW, plinthH, plinthD, footH, baseY, yokeY, yokeZ,
    rTube, rEarTube, rAdult, rBell, drumH, stemLen, chestX, chestY, chestZ, topY
  });

  const matTubing = makeMat('mat_steth_tubing', 'primary_surface', {
    color: pal.tubing, roughness: 0.78, metalness: 0.02, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_steth_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92, microKind: 'metal'
  });
  const matSilicone = makeMat('mat_steth_silicone', 'secondary_trim', {
    color: pal.silicone, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matEnamel = makeMat('mat_steth_enamel', 'primary_surface', {
    color: pal.enamel, roughness: 0.36, metalness: 0.06, hdrClearcoat: 0.55
  });
  const matGlass = makeMat('mat_steth_glass', 'glass_clear', {
    color: '#AEE4FA', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.32, depthWrite: false
  });
  const matGlow = makeMat('mat_steth_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_navy;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_steth_tubing) matByName.mat_steth_tubing.color.set(p.tubing);
    if (matByName.mat_steth_steel) matByName.mat_steth_steel.color.set(p.steel);
    if (matByName.mat_steth_silicone) matByName.mat_steth_silicone.color.set(p.silicone);
    if (matByName.mat_steth_enamel) matByName.mat_steth_enamel.color.set(p.enamel);
    if (matByName.mat_steth_glow) {
      matByName.mat_steth_glow.color.set(g);
      setDayEmissive(matByName.mat_steth_glow, g, 0.32);
      setNightEmissive(matByName.mat_steth_glow, g, 1.45);
    }
  });

  const smooth = roleProfile.smoothness || 2.55;

  // 1. Optional Clinical Display Stand & Spec Plaque
  if (hasDisplayStand) {
    const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.028 * S, 3, smooth);
    const plinth = markNamedPart(makeMesh('stand_plinth', plinthGeo, matEnamel));
    plinth.position.set(0, L.footH + L.plinthH * 0.5, 0.02 * S);
    animGroup.add(plinth);
    plinthGeo.dispose();

    const trimRingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.04 * S, 0.016 * S, L.plinthD - 0.04 * S, 0.012 * S, 2, smooth));
    const trimRing = makeMesh('stand_plinth_trim', trimRingGeo, matSteel);
    trimRing.position.set(0, L.footH + L.plinthH + 0.004 * S, 0.02 * S);
    animGroup.add(trimRing);
    trimRingGeo.dispose();

    const footGeo = makeLatheProfile([[0, 0], [0.042 * S, 0], [0.046 * S, L.footH * 0.65], [0.038 * S, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]], 12);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`stand_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matSilicone);
        foot.position.set(sx * (L.plinthW * 0.38), 0, 0.02 * S + sz * (L.plinthD * 0.36));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const plaqueHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.072 * S, 0.036 * S, 0.010 * S, 2, smooth));
    const plaqueHousing = markNamedPart(makeMesh('stand_plaque_bezel', plaqueHousingGeo, matSilicone));
    mountOnBounds(plaqueHousing, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);
    plaqueHousingGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_stand_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#141923';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('DUAL-HEAD ACOUSTIC', w * 0.5, h * 0.48, w - 56);
      ctx2d.fillStyle = glowHex;
      ctx2d.font = 'bold 22px sans-serif';
      ctx2d.fillText('CARDIOLOGY SERIES · 316L STEEL', w * 0.5, h * 0.78, w - 64);
    }, {
      width: 512, height: 128, roughness: 0.26, metalness: 0.15, transparent: false,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
      nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('stand_plaque_face', plaqueHousing, matPlaqueDecal, [0.30 * S, 0.052 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rearPanelGeo = makeRecessedPanel(L.plinthW * 0.56, L.plinthH * 0.58, 0.028 * S, 0.016 * S, 0.014 * S, 0.005 * S);
    const rearPanel = makeMesh('stand_rear_service_bay', rearPanelGeo, matSilicone);
    rearPanel.rotation.y = Math.PI;
    rearPanel.position.set(0, L.footH + L.plinthH * 0.5, 0.02 * S - L.plinthD * 0.5 + 0.004 * S);
    animGroup.add(rearPanel);
    rearPanelGeo.dispose();

    // Vertical riser column & rear support saddle bridging plinth to Y-yoke
    const riserH = L.yokeY - (L.footH + L.plinthH) + 0.02 * S;
    const riserGeo = makeRoundedBox(0.064 * S, riserH, 0.044 * S, 0.014 * S, 2, smooth);
    const riser = markNamedPart(makeMesh('stand_riser_column', riserGeo, matSteel));
    riser.position.set(0, L.footH + L.plinthH + riserH * 0.5 - 0.01 * S, L.yokeZ - 0.042 * S);
    animGroup.add(riser);
    riserGeo.dispose();

    const riserCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.030 * S, 0.088 * S, 0.010 * S, 2, smooth));
    const riserCollar = makeMesh('stand_riser_collar', riserCollarGeo, matSilicone);
    riserCollar.position.set(0, L.footH + L.plinthH + 0.016 * S, L.yokeZ - 0.042 * S);
    animGroup.add(riserCollar);
    riserCollarGeo.dispose();

    const cradleBridge = makeStrutBetween(
      'stand_yoke_cradle_arm',
      [0, L.yokeY - 0.01 * S, L.yokeZ - 0.042 * S],
      [0, L.yokeY - 0.01 * S, L.yokeZ + 0.006 * S],
      0.018 * S, matSilicone, { parent: animGroup, embed: 0.012 * S }
    );
    markNamedPart(cradleBridge);

    // Chestpiece cradle post on plinth
    const dockH = L.chestY - (L.footH + L.plinthH) - 0.025 * S;
    const dockPostGeo = makeLatheProfile([[0, 0], [0.048 * S, 0], [0.036 * S, dockH * 0.35], [0.024 * S, dockH], [0, dockH]], 12);
    const dockPost = makeMesh('stand_chestpiece_post', dockPostGeo, matSteel);
    dockPost.position.set(L.chestX, L.footH + L.plinthH - 0.008 * S, L.chestZ - 0.028 * S);
    animGroup.add(dockPost);
    dockPostGeo.dispose();

    const dockCupGeo = makeRoundedBox(0.086 * S, 0.028 * S, 0.072 * S, 0.012 * S, 2, smooth);
    const dockCup = makeMesh('stand_chestpiece_pad', dockCupGeo, matSilicone);
    dockCup.position.set(L.chestX, L.chestY - 0.032 * S, L.chestZ - 0.024 * S);
    dockCup.rotation.x = 0.42;
    animGroup.add(dockCup);
    dockCupGeo.dispose();
  }

  // 2. Binaural Y-Yoke & Junction Hardware
  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.086 * S, 0.088 * S, 0.048 * S, 0.018 * S, 3, smooth, 1.18));
  const yokeMesh = markNamedPart(makeMesh('binaural_yoke', yokeGeo, matSilicone));
  yokeMesh.position.set(0, L.yokeY, L.yokeZ);
  animGroup.add(yokeMesh);
  yokeGeo.dispose();

  const yokeRingGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.034 * S, 0.022 * S], [0.028 * S, 0.028 * S], [0, 0.028 * S]], 14);
  const yokeRing = makeMesh('binaural_yoke_collar', yokeRingGeo, matSteel);
  yokeRing.position.set(0, L.yokeY - 0.056 * S, L.yokeZ);
  animGroup.add(yokeRing);
  yokeRingGeo.dispose();

  const yokePlateGeo = makeRoundedBox(0.052 * S, 0.042 * S, 0.012 * S, 0.004 * S, 2, smooth);
  const yokeBackPlate = makeMesh('binaural_yoke_rear_plate', yokePlateGeo, matSteel);
  yokeBackPlate.position.set(0, L.yokeY + 0.004 * S, L.yokeZ - 0.024 * S);
  animGroup.add(yokeBackPlate);
  yokePlateGeo.dispose();

  // 3. Left & Right Binaural Ear Tubes + Sculpted Silicone Eartips
  const eartipGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.016 * S, 0.010 * S],
    [0.028 * S, 0.024 * S], [0.031 * S, 0.042 * S],
    [0.022 * S, 0.058 * S], [0.008 * S, 0.064 * S], [0, 0.065 * S]
  ], 16);
  const earCollarGeo = makeLatheProfile([
    [0, 0], [0.0155 * S, 0], [0.017 * S, 0.012 * S], [0.015 * S, 0.024 * S], [0, 0.024 * S]
  ], 12);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const earPts = [
      [sgn * 0.024 * S, L.yokeY + 0.025 * S, L.yokeZ],
      [sgn * 0.095 * W * S, L.yokeY + 0.145 * S, L.yokeZ - 0.005 * S],
      [sgn * 0.185 * W * S, L.yokeY + 0.300 * S, L.yokeZ + 0.012 * S],
      [sgn * 0.205 * W * S, L.yokeY + 0.430 * S, L.yokeZ + 0.052 * S],
      [sgn * 0.135 * W * S, L.yokeY + 0.505 * S, L.yokeZ + 0.096 * S]
    ];
    const earTubeGeo = makeTaperedTube(earPts, [L.rEarTube * 1.15, L.rEarTube, L.rEarTube, L.rEarTube * 0.96, L.rEarTube * 0.92], 22, 10);
    const earTube = markNamedPart(makeMesh(`binaural_ear_tube_${tag}`, earTubeGeo, matSteel));
    animGroup.add(earTube);
    earTubeGeo.dispose();

    const pPrev = new THREE.Vector3(...earPts[3]);
    const pTip = new THREE.Vector3(...earPts[4]);
    const dir = pTip.clone().sub(pPrev).normalize();
    const qTip = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);

    const collar = makeMesh(`eartip_collar_${tag}`, earCollarGeo, matSteel);
    collar.position.copy(pTip).addScaledVector(dir, -0.014 * S);
    collar.quaternion.copy(qTip);
    animGroup.add(collar);

    const eartip = markNamedPart(makeMesh(`eartip_silicone_${tag}`, eartipGeo, matSilicone));
    eartip.position.copy(pTip).addScaledVector(dir, -0.004 * S);
    eartip.quaternion.copy(qTip);
    animGroup.add(eartip);
  }
  eartipGeo.dispose();
  earCollarGeo.dispose();

  // 4. External Binaural Leaf Tension Spring (XY-plane arch with widthHint: [0, 0, 1])
  const springPts = [
    [-0.105 * W * S, L.yokeY + 0.160 * S, L.yokeZ - 0.005 * S],
    [-0.068 * W * S, L.yokeY + 0.095 * S, L.yokeZ - 0.010 * S],
    [0,              L.yokeY + 0.068 * S, L.yokeZ - 0.012 * S],
    [+0.068 * W * S, L.yokeY + 0.095 * S, L.yokeZ - 0.010 * S],
    [+0.105 * W * S, L.yokeY + 0.160 * S, L.yokeZ - 0.005 * S]
  ];
  const springGeo = makeTaperedTube(springPts, [0.008 * S, 0.010 * S, 0.011 * S, 0.010 * S, 0.008 * S], 20, 8, {
    profile: 'strap', aspect: 0.42, widthHint: [0, 0, 1]
  });
  const springMesh = markNamedPart(makeMesh('binaural_tension_spring', springGeo, matSteel));
  animGroup.add(springMesh);
  springGeo.dispose();

  const springClaspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.022 * S, 0.024 * S, 0.006 * S, 2, smooth));
  const springClasp = makeMesh('binaural_spring_clasp', springClaspGeo, matSilicone);
  springClasp.position.set(0, L.yokeY + 0.068 * S, L.yokeZ - 0.012 * S);
  animGroup.add(springClasp);
  springClaspGeo.dispose();

  const clipGeo = makeRoundedBox(0.032 * S, 0.032 * S, 0.032 * S, 0.008 * S, 2, smooth);
  for (const sgn of [-1, 1]) {
    const clip = makeMesh(`binaural_spring_clip_${sgn > 0 ? 'l' : 'r'}`, clipGeo, matSilicone);
    clip.position.set(sgn * 0.105 * W * S, L.yokeY + 0.160 * S, L.yokeZ - 0.005 * S);
    animGroup.add(clip);
  }
  clipGeo.dispose();

  // 5. Continuous Acoustic Tubing Loop (Y-Yoke -> Sweeping Lower Loop -> Chestpiece Stem)
  const stemEntryX = L.chestX + L.stemLen - 0.012 * S;
  const tubingPts = [
    [0,                 L.yokeY - 0.032 * S, L.yokeZ],
    [+0.075 * W * S,    L.yokeY - 0.125 * S, L.yokeZ + 0.015 * S],
    [+0.215 * W * S,    L.baseY + 0.155 * S, 0.035 * S],
    [+0.220 * W * S,    L.baseY + 0.045 * S, 0.125 * S],
    [+0.080 * W * S,    L.baseY + 0.022 * S, 0.185 * S],
    [-0.045 * W * S,    L.baseY + 0.075 * S, 0.165 * S],
    [stemEntryX + 0.04 * S, L.chestY,        L.chestZ],
    [stemEntryX - 0.008 * S, L.chestY,       L.chestZ]
  ];
  const tubingGeo = makeTaperedTube(tubingPts, L.rTube, 36, 12);
  const tubingMesh = markNamedPart(makeMesh('acoustic_tubing', tubingGeo, matTubing));
  animGroup.add(tubingMesh);
  tubingGeo.dispose();

  // Strain-relief sleeve at chestpiece stem entry
  const ferruleGeo = makeLatheProfile([
    [0, 0], [L.rTube * 1.18, 0], [L.rTube * 1.24, 0.014 * S],
    [L.rTube * 1.05, 0.032 * S], [L.rTube * 0.88, 0.040 * S], [0, 0.040 * S]
  ], 14);
  const stemFerrule = makeMesh('acoustic_stem_ferrule', ferruleGeo, matSilicone);
  stemFerrule.rotation.z = Math.PI * 0.5;
  stemFerrule.position.set(stemEntryX + 0.022 * S, L.chestY, L.chestZ);
  animGroup.add(stemFerrule);
  ferruleGeo.dispose();

  // 6. Dual-Head Chestpiece with Indexed Rotating Valve Joint (chestpiece_pivot)
  const chestPivot = markNamedPart(mountPivotAtLocal('chestpiece_pivot', animGroup, [L.chestX, L.chestY, L.chestZ], {
    role: 'chestpiece_swivel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));
  const chestOffset = makeOffsetGroup(chestPivot, 'chestpiece_tilt_offset', { rot: [0.95, 0, 0] });

  // Machined acoustic stem extending along local +X into the tubing ferrule
  const stemGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.018 * S, 0.032 * S],
    [0.024 * S, 0.042 * S], [0.024 * S, 0.062 * S],
    [0.017 * S, 0.068 * S], [0.015 * S, L.stemLen], [0, L.stemLen]
  ], 14);
  const stemMesh = markNamedPart(makeMesh('chestpiece_valve_stem', stemGeo, matSteel));
  stemMesh.rotation.z = -Math.PI * 0.5;
  stemMesh.position.set(0.010 * S, 0, 0);
  chestOffset.add(stemMesh);
  stemGeo.dispose();

  // Valve active-side status indicator dot
  const valveDot = makeMesh('chestpiece_valve_indicator', new THREE.SphereGeometry(0.0085 * S, 8, 6), matGlow, false);
  valveDot.position.set(0.062 * S, 0.022 * S, 0);
  chestOffset.add(valveDot);

  // Dual-head machined drum: +Y = Large Adult Diaphragm, -Y = Small Pediatric Bell
  const halfH = L.drumH * 0.5;
  const drumGeo = makeLatheProfile([
    [0, -halfH],
    [L.rBell * 0.32, -halfH + 0.012 * S],
    [L.rBell * 0.88, -halfH],
    [L.rBell, -halfH + 0.008 * S],
    [L.rBell * 0.68, -halfH * 0.25],
    [L.rBell * 0.56, 0],
    [L.rAdult * 0.78, halfH * 0.38],
    [L.rAdult, halfH - 0.012 * S],
    [L.rAdult, halfH],
    [L.rAdult * 0.88, halfH],
    [L.rAdult * 0.84, halfH - 0.005 * S],
    [0, halfH - 0.005 * S]
  ], 24);
  const drumMesh = markNamedPart(makeMesh('chestpiece_dual_drum', drumGeo, matSteel));
  chestOffset.add(drumMesh);
  drumGeo.dispose();

  // Non-chill silicone retaining rings for Adult Diaphragm (+Y) & Pediatric Bell (-Y)
  const adultRimGeo = new THREE.TorusGeometry(L.rAdult * 0.96, 0.0105 * S, 10, 28);
  const adultRim = markNamedPart(makeMesh('chestpiece_adult_rim', adultRimGeo, matSilicone));
  adultRim.rotation.x = Math.PI * 0.5;
  adultRim.position.set(0, halfH - 0.002 * S, 0);
  chestOffset.add(adultRim);
  adultRimGeo.dispose();

  const bellRimGeo = new THREE.TorusGeometry(L.rBell * 0.94, 0.009 * S, 10, 22);
  const bellRim = markNamedPart(makeMesh('chestpiece_pediatric_bell_rim', bellRimGeo, matSilicone));
  bellRim.rotation.x = Math.PI * 0.5;
  bellRim.position.set(0, -halfH + 0.002 * S, 0);
  chestOffset.add(bellRim);
  bellRimGeo.dispose();

  // Adult diaphragm acoustic membrane disc + circular 512px clinical ECG decal
  const diaphGeo = new THREE.CylinderGeometry(L.rAdult * 0.86, L.rAdult * 0.86, 0.008 * S, 24);
  const diaphMesh = markNamedPart(makeMesh('chestpiece_diaphragm_membrane', diaphGeo, matEnamel));
  diaphMesh.position.set(0, halfH - 0.005 * S, 0);
  chestOffset.add(diaphMesh);
  diaphGeo.dispose();

  const matDiaphDecal = makeCanvasDecal('mat_chestpiece_diaph_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9FB0C2';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#C7D3DF';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.34, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = pal.tubing;
    ctx2d.lineWidth = 10;
    ctx2d.lineJoin = 'round';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.16, cy);
    ctx2d.lineTo(w * 0.34, cy);
    ctx2d.lineTo(w * 0.41, cy - h * 0.14);
    ctx2d.lineTo(w * 0.48, cy + h * 0.16);
    ctx2d.lineTo(w * 0.55, cy - h * 0.08);
    ctx2d.lineTo(w * 0.62, cy);
    ctx2d.lineTo(w * 0.84, cy);
    ctx2d.stroke();
    ctx2d.fillStyle = '#252B36';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CARDIO-PRO', cx, h * 0.77, w * 0.58);
  }, { width: 512, height: 512, roughness: 0.34, metalness: 0.08, clipCircle: true });
  mountSurfaceDecal('chestpiece_diaph_graphic', diaphMesh, matDiaphDecal, [L.rAdult * 1.56, L.rAdult * 1.56], {
    face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: chestOffset
  });

  // Pediatric bell inner acoustic resonator pin
  const bellPinGeo = new THREE.CylinderGeometry(0.010 * S, 0.014 * S, 0.016 * S, 10);
  const bellPin = makeMesh('chestpiece_bell_pin', bellPinGeo, matSilicone);
  bellPin.position.set(0, -halfH + 0.014 * S, 0);
  chestOffset.add(bellPin);
  bellPinGeo.dispose();

  // 7. Optional Clip-On Digital Telemetry Pod & Medical ID Tag
  if (hasDigitalModule) {
    const podX = 0.215 * W * S;
    const podY = L.baseY + 0.155 * S;
    const podZ = 0.035 * S;

    const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.145 * S, 0.068 * S, 0.018 * S, 3, smooth));
    const podMesh = markNamedPart(makeMesh('digital_telemetry_pod', podGeo, matEnamel));
    podMesh.position.set(podX, podY, podZ);
    animGroup.add(podMesh);
    podGeo.dispose();

    const podBezelGeo = makeRecessedPanel(0.092 * S, 0.092 * S, 0.018 * S, 0.010 * S, 0.010 * S, 0.004 * S);
    const podBezel = makeMesh('digital_pod_bezel', podBezelGeo, matSilicone);
    podBezel.position.set(podX, podY + 0.012 * S, podZ + 0.030 * S);
    animGroup.add(podBezel);
    podBezelGeo.dispose();

    const matOledDecal = makeCanvasDecal('mat_digital_oled_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#0B121C';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 8;
      ctx2d.beginPath();
      ctx2d.moveTo(28, h * 0.56);
      ctx2d.lineTo(130, h * 0.56);
      ctx2d.lineTo(170, h * 0.28);
      ctx2d.lineTo(212, h * 0.78);
      ctx2d.lineTo(255, h * 0.44);
      ctx2d.lineTo(300, h * 0.56);
      ctx2d.lineTo(w - 28, h * 0.56);
      ctx2d.stroke();
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 58px sans-serif';
      ctx2d.textAlign = 'left';
      ctx2d.fillText('72 BPM', 34, 86, w - 68);
      ctx2d.fillStyle = glowHex;
      ctx2d.font = 'bold 30px sans-serif';
      ctx2d.fillText('DIAPHRAGM · 40X', 34, h - 26, w - 68);
    }, {
      width: 512, height: 320, roughness: 0.14, metalness: 0.06, transparent: false,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
      nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    mountSurfaceDecal('digital_pod_screen', podMesh, matOledDecal, [0.074 * S, 0.052 * S], {
      face: '+z', offsetUV: [0, 0.012 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const screenGlassGeo = makeRoundedBox(0.080 * S, 0.058 * S, 0.005 * S, 0.002 * S, 1, 2.5);
    const screenGlass = makeMesh('digital_pod_glass', screenGlassGeo, matGlass, false);
    screenGlass.position.set(podX, podY + 0.012 * S, podZ + 0.041 * S);
    animGroup.add(screenGlass);
    screenGlassGeo.dispose();

    const ledStripGeo = makeRoundedBox(0.052 * S, 0.010 * S, 0.010 * S, 0.004 * S, 1, 2.5);
    const ledStrip = makeMesh('digital_pod_led', ledStripGeo, matGlow, false);
    ledStrip.position.set(podX, podY - 0.044 * S, podZ + 0.032 * S);
    animGroup.add(ledStrip);
    ledStripGeo.dispose();

    const btnGeo = makeRoundedBox(0.020 * S, 0.012 * S, 0.018 * S, 0.004 * S, 1, 2.5);
    for (const bx of [-0.022 * S, 0.022 * S]) {
      const btn = makeMesh(`digital_pod_btn_${bx > 0 ? 'l' : 'r'}`, btnGeo, matSteel);
      btn.position.set(podX + bx, podY + 0.074 * S, podZ);
      animGroup.add(btn);
    }
    btnGeo.dispose();

    // Rear clip plate on digital pod for back_34 polish
    const podBackGeo = makeRoundedBox(0.076 * S, 0.095 * S, 0.012 * S, 0.005 * S, 2, smooth);
    const podBack = makeMesh('digital_pod_rear_clip', podBackGeo, matSteel);
    podBack.position.set(podX, podY, podZ - 0.036 * S);
    animGroup.add(podBack);
    podBackGeo.dispose();

    // Clip-on Medical ID Name Tag on upper tubing
    const tagX = 0.075 * W * S;
    const tagY = L.yokeY - 0.125 * S;
    const tagZ = L.yokeZ + 0.015 * S;
    const idTagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.096 * S, 0.044 * S, 0.050 * S, 0.010 * S, 2, smooth));
    const idTag = markNamedPart(makeMesh('medical_id_tag', idTagGeo, matSteel));
    idTag.position.set(tagX, tagY, tagZ);
    animGroup.add(idTag);
    idTagGeo.dispose();

    const matIdDecal = makeCanvasDecal('mat_medical_id_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F7FAFC';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#C93B4B';
      ctx2d.fillRect(16, 16, 48, 16);
      ctx2d.fillRect(32, 0 + 2, 16, 44);
      ctx2d.fillStyle = '#1E2733';
      ctx2d.font = 'bold 30px sans-serif';
      ctx2d.textAlign = 'left';
      ctx2d.fillText('CARDIO MD', 76, 44, w - 92);
    }, { width: 256, height: 64, roughness: 0.36, metalness: 0.08, transparent: false });
    mountSurfaceDecal('medical_id_label', idTag, matIdDecal, [0.076 * S, 0.026 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }

  // 8. Sockets & Analytical Collider
  addSocket('label_anchor', animGroup, [0, L.topY + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('chestpiece_contact', chestOffset, [0, halfH + 0.006 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'vfx_impact'],
    provides: 'tool'
  });
  addAutoCollider(animGroup, {
    name: 'col_stethoscope_main',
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