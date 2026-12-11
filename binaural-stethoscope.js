// Asset: binaural_stethoscope | Pack: science_edu | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'binaural_stethoscope',
  name: 'Binaural Stethoscope',
  pack: 'science_edu',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'clinical_instrument', 'customizable_colorway'],
  sceneTags: ['medical', 'clinical', 'stethoscope', 'science', 'diagnostic', 'lab', 'showcase'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Top annotation anchor above the binaural headset for UI callouts or status badges'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_navy',
      options: ['clinical_navy', 'cardiology_crimson', 'surgical_mint']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    headsetSpread: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.82,
      max: 1.18,
      step: 0.06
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
      values: { colorway: 'clinical_navy', accentColor: '', headsetSpread: 1.0, hasDisplayStand: true, hasDigitalModule: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Analog Mint',
      values: { colorway: 'surgical_mint', accentColor: '', headsetSpread: 0.82, hasDisplayStand: false, hasDigitalModule: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Crimson Telemetry',
      values: { colorway: 'cardiology_crimson', accentColor: '', headsetSpread: 1.18, hasDisplayStand: true, hasDigitalModule: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Diagnostic Telemetry',
      values: { colorway: 'clinical_navy', accentColor: '#00E5FF', headsetSpread: 1.0, hasDisplayStand: true, hasDigitalModule: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Classic Analog on Stand',
      values: { colorway: 'cardiology_crimson', accentColor: '#FF9E2C', headsetSpread: 1.06, hasDisplayStand: true, hasDigitalModule: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'clinical_otoscope_set',
    'digital_pulse_oximeter',
    'aneroid_blood_pressure_cuff',
    'medical_reflex_hammer'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_navy', 'cardiology_crimson', 'surgical_mint'], 'clinical_navy');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const headsetSpread = clamp(options.headsetSpread, 0.82, 1.18, 1.0);
  const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
  const hasDigitalModule = options.hasDigitalModule !== undefined ? Boolean(options.hasDigitalModule) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, headsetSpread, hasDisplayStand, hasDigitalModule, nightMode, scale: S
  });

  const PALETTES = {
    clinical_navy: { tubing: '#1E3A5F', silicone: '#252B36', steel: '#C2CDD8', enamel: '#EAF0F6', plinth: '#232934', glow: '#00E5FF' },
    cardiology_crimson: { tubing: '#8E2434', silicone: '#2A2528', steel: '#CFD6DF', enamel: '#F2ECE8', plinth: '#2A2326', glow: '#FF9E2C' },
    surgical_mint: { tubing: '#2A7A68', silicone: '#253130', steel: '#C6D2DC', enamel: '#EBF5F2', plinth: '#222F30', glow: '#3FB950' }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_navy;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const footH = 0.022 * S;
  const plinthW = 0.66 * S;
  const plinthH = 0.095 * S;
  const plinthD = 0.46 * S;
  const deckY = footH + plinthH;
  const baseY = hasDisplayStand ? deckY + 0.055 * S : 0.055 * S;
  const yokeY = baseY + 0.46 * S;
  const yokeZ = 0.015 * S;
  const rBinaural = 0.0115 * S;
  const rTubing = 0.0185 * S;
  const rDiaphragm = 0.095 * S;
  const rBell = 0.064 * S;
  const armMaxX = 0.195 * headsetSpread * S;
  const earX = 0.092 * headsetSpread * S;
  const earY = yokeY + 0.455 * S;
  const earZ = yokeZ + 0.048 * S;
  const chestX = -0.115 * S;
  const chestY = baseY + 0.215 * S;
  const chestZ = 0.115 * S;

  const L = strictLayout({
    S, footH, plinthW, plinthH, plinthD, deckY, baseY, yokeY, yokeZ,
    rBinaural, rTubing, rDiaphragm, rBell, armMaxX, earX, earY, earZ,
    chestX, chestY, chestZ
  });

  const matTubing = makeMat('mat_steth_tubing', 'primary_surface', {
    color: pal.tubing, roughness: 0.78, metalness: 0.02, microKind: 'rubber'
  });
  const matSilicone = makeMat('mat_steth_silicone', 'secondary_trim', {
    color: pal.silicone, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_steth_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
  });
  const matEnamel = makeMat('mat_steth_enamel', 'primary_surface', {
    color: pal.enamel, roughness: 0.36, metalness: 0.06, hdrClearcoat: 0.62
  });
  const matPlinth = makeMat('mat_steth_plinth', 'secondary_trim', {
    color: pal.plinth, roughness: 0.82, metalness: 0.04, microKind: 'rubber'
  });
  const matMembrane = makeMat('mat_steth_membrane', 'glass_clear', {
    color: '#DDEBF5', roughness: 0.12, metalness: 0.14, hdrClearcoat: 0.75
  });
  const matGlow = makeMat('mat_steth_glow', 'emissive_core', {
    color: glowHex, roughness: 0.10, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_navy;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_steth_tubing) matByName.mat_steth_tubing.color.set(p.tubing);
    if (matByName.mat_steth_silicone) matByName.mat_steth_silicone.color.set(p.silicone);
    if (matByName.mat_steth_steel) matByName.mat_steth_steel.color.set(p.steel);
    if (matByName.mat_steth_enamel) matByName.mat_steth_enamel.color.set(p.enamel);
    if (matByName.mat_steth_plinth) matByName.mat_steth_plinth.color.set(p.plinth);
    if (matByName.mat_steth_glow) {
      matByName.mat_steth_glow.color.set(gHex);
      setDayEmissive(matByName.mat_steth_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_steth_glow, gHex, 1.45);
    }
  });

  // 1. Binaural Headset Tubes, Locking Collars & Contoured Olive Eartips
  const eartipGeo = makeLatheProfile([
    [0, -0.022 * S],
    [0.013 * S, -0.021 * S],
    [0.020 * S, -0.012 * S],
    [0.024 * S, 0.002 * S],
    [0.020 * S, 0.018 * S],
    [0.012 * S, 0.029 * S],
    [0, 0.032 * S]
  ], 18);
  const earCollarGeo = makeLatheProfile([
    [0, -0.010 * S],
    [0.0155 * S, -0.010 * S],
    [0.0165 * S, 0.0],
    [0.0155 * S, 0.010 * S],
    [0, 0.010 * S]
  ], 14);
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.028 * S, 0.030 * S, 0.006 * S, 2, roleProfile.smoothness));

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const armPts = [
      [sx * 0.020 * S, L.yokeY + 0.006 * S, L.yokeZ],
      [sx * 0.072 * headsetSpread * S, L.yokeY + 0.068 * S, L.yokeZ + 0.004 * S],
      [sx * 0.148 * headsetSpread * S, L.yokeY + 0.155 * S, L.yokeZ + 0.010 * S],
      [sx * L.armMaxX, L.yokeY + 0.275 * S, L.yokeZ + 0.022 * S],
      [sx * (L.armMaxX * 0.90), L.yokeY + 0.395 * S, L.yokeZ + 0.036 * S],
      [sx * (L.earX + 0.038 * S), L.earY + 0.008 * S, L.earZ - 0.006 * S],
      [sx * L.earX, L.earY, L.earZ]
    ];
    const armGeo = makeTaperedTube(armPts, L.rBinaural, 22, 10, { profile: 'round', capEnds: true });
    const armMesh = markNamedPart(makeMesh(`binaural_tube_${tag}`, armGeo, matSteel));
    animGroup.add(armMesh);
    armGeo.dispose();

    const pPrev = armPts[armPts.length - 2];
    const pTip = armPts[armPts.length - 1];
    const dir = new THREE.Vector3(pTip[0] - pPrev[0], pTip[1] - pPrev[1], pTip[2] - pPrev[2]).normalize();
    const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);

    const collar = makeMesh(`eartip_collar_${tag}`, earCollarGeo, matSteel);
    collar.position.set(pTip[0] - dir.x * 0.006 * S, pTip[1] - dir.y * 0.006 * S, pTip[2] - dir.z * 0.006 * S);
    collar.quaternion.copy(quat);
    animGroup.add(collar);

    const eartip = markNamedPart(makeMesh(`eartip_${tag}`, eartipGeo, matSilicone));
    eartip.position.set(pTip[0] + dir.x * 0.014 * S, pTip[1] + dir.y * 0.014 * S, pTip[2] + dir.z * 0.014 * S);
    eartip.quaternion.copy(quat);
    animGroup.add(eartip);

    const clasp = makeMesh(`spring_clasp_${tag}`, claspGeo, matSteel);
    clasp.position.set(sx * 0.125 * headsetSpread * S, L.yokeY + 0.132 * S, L.yokeZ + 0.009 * S);
    clasp.rotation.z = sx * -0.58;
    animGroup.add(clasp);
  }
  eartipGeo.dispose();
  earCollarGeo.dispose();
  claspGeo.dispose();

  // 2. Binaural Flat Leaf Tension Spring (wide along Z via widthHint)
  const springPts = [
    [-0.125 * headsetSpread * S, L.yokeY + 0.132 * S, L.yokeZ + 0.009 * S],
    [-0.088 * headsetSpread * S, L.yokeY + 0.078 * S, L.yokeZ + 0.006 * S],
    [-0.042 * headsetSpread * S, L.yokeY + 0.052 * S, L.yokeZ + 0.004 * S],
    [0, L.yokeY + 0.044 * S, L.yokeZ + 0.003 * S],
    [0.042 * headsetSpread * S, L.yokeY + 0.052 * S, L.yokeZ + 0.004 * S],
    [0.088 * headsetSpread * S, L.yokeY + 0.078 * S, L.yokeZ + 0.006 * S],
    [0.125 * headsetSpread * S, L.yokeY + 0.132 * S, L.yokeZ + 0.009 * S]
  ];
  const springGeo = makeTaperedTube(springPts, 0.0095 * S, 20, 8, {
    profile: 'strap', aspect: 0.42, widthHint: [0, 0, 1], capEnds: true
  });
  const springMesh = markNamedPart(makeMesh('binaural_tension_spring', springGeo, matSteel));
  animGroup.add(springMesh);
  springGeo.dispose();

  // 3. Y-Junction Acoustic Manifold & Rear Calibration Plate
  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.074 * S, 0.048 * S, 0.018 * S, 3, roleProfile.smoothness, 1.12));
  const yokeMesh = markNamedPart(makeMesh('yoke_housing', yokeGeo, matTubing));
  yokeMesh.position.set(0, L.yokeY, L.yokeZ);
  animGroup.add(yokeMesh);
  yokeGeo.dispose();

  const yokeBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.044 * S, 0.012 * S, 0.004 * S, 2, roleProfile.smoothness));
  const yokeBack = makeMesh('yoke_back_plate', yokeBackGeo, matSteel);
  yokeBack.position.set(0, L.yokeY, L.yokeZ - 0.024 * S);
  animGroup.add(yokeBack);
  yokeBackGeo.dispose();

  const ferruleGeo = makeLatheProfile([
    [0, -0.014 * S],
    [0.017 * S, -0.014 * S],
    [0.0185 * S, 0.0],
    [0.0165 * S, 0.014 * S],
    [0, 0.014 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    const yc = makeMesh(`yoke_collar_${sx > 0 ? 'l' : 'r'}`, ferruleGeo, matSteel);
    yc.position.set(sx * 0.032 * S, L.yokeY + 0.032 * S, L.yokeZ + 0.002 * S);
    yc.rotation.z = sx * -0.45;
    animGroup.add(yc);
  }
  ferruleGeo.dispose();

  const lowerFerruleGeo = makeLatheProfile([
    [0, -0.022 * S],
    [0.024 * S, -0.022 * S],
    [0.026 * S, 0.006 * S],
    [0.022 * S, 0.022 * S],
    [0, 0.022 * S]
  ], 16);
  const yokeStemFerrule = makeMesh('yoke_stem_ferrule', lowerFerruleGeo, matSteel);
  yokeStemFerrule.position.set(0, L.yokeY - 0.040 * S, L.yokeZ);
  animGroup.add(yokeStemFerrule);
  lowerFerruleGeo.dispose();

  // 4. Flexible Dual-Lumen Acoustic Tubing Loop & Clip-On ID Tag
  const tubingPts = [
    [0, L.yokeY - 0.036 * S, L.yokeZ],
    [0.004 * S, L.yokeY - 0.145 * S, L.yokeZ + 0.005 * S],
    [0.068 * S, L.baseY + 0.22 * S, 0.025 * S],
    [0.165 * S, L.baseY + 0.115 * S, 0.042 * S],
    [0.125 * S, L.baseY + 0.016 * S, 0.056 * S],
    [-0.010 * S, L.baseY + 0.008 * S, 0.072 * S],
    [-0.145 * S, L.baseY + 0.042 * S, 0.088 * S],
    [-0.175 * S, L.baseY + 0.145 * S, 0.104 * S],
    [L.chestX - 0.018 * S, L.chestY + 0.008 * S, L.chestZ - 0.010 * S]
  ];
  const tubingGeo = makeTaperedTube(tubingPts, L.rTubing, 32, 12, { profile: 'round', capEnds: true });
  const tubingMesh = markNamedPart(makeMesh('acoustic_tubing', tubingGeo, matTubing));
  animGroup.add(tubingMesh);
  tubingGeo.dispose();

  const idBandGeo = new THREE.TorusGeometry(L.rTubing + 0.004 * S, 0.0065 * S, 8, 16);
  const idBand = makeMesh('tubing_id_band', idBandGeo, matSteel);
  idBand.position.set(0.155 * S, L.baseY + 0.132 * S, 0.039 * S);
  idBand.rotation.set(Math.PI * 0.44, 0.25, 0.35);
  animGroup.add(idBand);
  idBandGeo.dispose();

  const idTagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.034 * S, 0.014 * S, 0.005 * S, 2, roleProfile.smoothness));
  const idTag = makeMesh('tubing_id_tag', idTagGeo, matEnamel);
  idTag.position.set(0.184 * S, L.baseY + 0.134 * S, 0.044 * S);
  idTag.rotation.set(0, 0.22, -0.30);
  animGroup.add(idTag);
  idTagGeo.dispose();

  // 5. Optional Inline Digital Auscultation Amplifier Module
  if (hasDigitalModule) {
    const podY = L.yokeY - 0.125 * S;
    const podZ = L.yokeZ + 0.004 * S;
    const podHousing = markNamedPart(makeMesh(
      'digital_pod_housing',
      bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.132 * S, 0.052 * S, 0.014 * S, 3, roleProfile.smoothness)),
      matEnamel
    ));
    podHousing.position.set(0, podY, podZ);
    animGroup.add(podHousing);

    const podRecess = makeMesh(
      'digital_pod_screen_bezel',
      makeRecessedPanel(0.048 * S, 0.072 * S, 0.012 * S, 0.006 * S, 0.006 * S, 0.002 * S),
      matPlinth
    );
    podRecess.position.set(0, podY + 0.012 * S, podZ + 0.023 * S);
    animGroup.add(podRecess);

    const matPodScreen = makeCanvasDecal('mat_digital_pod_oled', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#0B131E';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 4;
      ctx2d.beginPath();
      ctx2d.moveTo(14, h * 0.56);
      ctx2d.lineTo(w * 0.26, h * 0.56);
      ctx2d.lineTo(w * 0.36, h * 0.24);
      ctx2d.lineTo(w * 0.46, h * 0.78);
      ctx2d.lineTo(w * 0.56, h * 0.42);
      ctx2d.lineTo(w * 0.68, h * 0.56);
      ctx2d.lineTo(w - 14, h * 0.56);
      ctx2d.stroke();
      ctx2d.fillStyle = '#E6F4FF';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('72 BPM', w * 0.5, h * 0.22, w - 24);
      ctx2d.fillStyle = glowHex;
      ctx2d.font = 'bold 18px sans-serif';
      ctx2d.fillText('ANC ON', w * 0.5, h * 0.90, w - 24);
    }, {
      width: 192, height: 256, transparent: false, roughness: 0.14, metalness: 0.05,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
      nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('digital_pod_oled_face', podHousing, matPodScreen, [0.036 * S, 0.058 * S], {
      face: '+z', offsetUV: [0, 0.012 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const podBtnGeo = makeRoundedBox(0.012 * S, 0.016 * S, 0.016 * S, 0.003 * S, 2, roleProfile.smoothness);
    for (const [bIdx, by] of [[1, 0.022 * S], [2, -0.008 * S]]) {
      const btn = makeMesh(`digital_pod_btn_${bIdx}`, podBtnGeo, matSteel);
      btn.position.set(0.034 * S, podY + by, podZ);
      animGroup.add(btn);
    }
    podBtnGeo.dispose();

    const podLed = makeMesh('digital_pod_led', new THREE.SphereGeometry(0.0065 * S, 10, 8), matGlow, false);
    podLed.position.set(0, podY - 0.042 * S, podZ + 0.026 * S);
    animGroup.add(podLed);

    const podBackClip = makeMesh('digital_pod_rear_plate', makeRoundedBox(0.044 * S, 0.088 * S, 0.010 * S, 0.004 * S, 2, roleProfile.smoothness), matSteel);
    podBackClip.position.set(0, podY, podZ - 0.026 * S);
    animGroup.add(podBackClip);
  }

  // 6. Dual-Head Rotatable Chestpiece (Adult Diaphragm +Z, Pediatric Bell -Z)
  const stemP0 = [L.chestX - 0.038 * S, L.chestY - 0.012 * S, L.chestZ - 0.014 * S];
  const stemP1 = [L.chestX + 0.008 * S, L.chestY + 0.004 * S, L.chestZ - 0.002 * S];
  const chestStem = markNamedPart(makeStrutBetween('chestpiece_stem', stemP0, stemP1, [0.016 * S, 0.014 * S], matSteel, {
    embed: 0.010 * S, radialSeg: 14, parent: animGroup
  }));
  void chestStem;

  const stemCollarGeo = makeLatheProfile([
    [0, -0.012 * S],
    [0.022 * S, -0.012 * S],
    [0.023 * S, 0.0],
    [0.021 * S, 0.012 * S],
    [0, 0.012 * S]
  ], 14);
  const stemCollar = makeMesh('chestpiece_stem_collar', stemCollarGeo, matSilicone);
  stemCollar.position.set(L.chestX - 0.036 * S, L.chestY - 0.010 * S, L.chestZ - 0.013 * S);
  stemCollar.rotation.set(0.18, 0, -1.25);
  animGroup.add(stemCollar);
  stemCollarGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [L.chestX + 0.016 * S, L.chestY + 0.006 * S, L.chestZ], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-180, 180] },
    idleMotion: { spinRpm: 0, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
  }));
  const chestOffset = makeOffsetGroup(corePivot, 'chestpiece_tilt_offset', { rot: [-0.14, 0.24, 0] });

  // Adult Diaphragm Housing (+Z) & Pediatric Bell (-Z) via watertight Lathe profiles
  const diaphragmDrumGeo = makeLatheProfile([
    [0, -0.024 * S],
    [0.036 * S, -0.024 * S],
    [0.044 * S, -0.012 * S],
    [L.rDiaphragm * 0.92, 0.006 * S],
    [L.rDiaphragm, 0.020 * S],
    [L.rDiaphragm * 0.96, 0.030 * S],
    [0, 0.030 * S]
  ], 24);
  const diaphragmDrum = markNamedPart(makeMesh('chestpiece_diaphragm_drum', diaphragmDrumGeo, matSteel));
  diaphragmDrum.rotation.x = Math.PI * 0.5;
  chestOffset.add(diaphragmDrum);
  diaphragmDrumGeo.dispose();

  const chillRimGeo = new THREE.TorusGeometry(L.rDiaphragm * 0.96, 0.0115 * S, 10, 24);
  const chillRim = makeMesh('diaphragm_chill_rim', chillRimGeo, matSilicone);
  chillRim.position.set(0, 0, 0.028 * S);
  chestOffset.add(chillRim);
  chillRimGeo.dispose();

  const membraneGeo = makeLatheProfile([
    [0, -0.004 * S],
    [L.rDiaphragm * 0.87, -0.004 * S],
    [L.rDiaphragm * 0.87, 0.005 * S],
    [0, 0.005 * S]
  ], 22);
  const membraneMesh = markNamedPart(makeMesh('diaphragm_membrane', membraneGeo, matMembrane));
  membraneMesh.rotation.x = Math.PI * 0.5;
  membraneMesh.position.set(0, 0, 0.030 * S);
  chestOffset.add(membraneMesh);
  membraneGeo.dispose();

  const matDiaphragmDecal = makeCanvasDecal('mat_diaphragm_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#E6F0F8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#6A839C';
    ctx2d.lineWidth = 6;
    for (const frac of [0.42, 0.30, 0.18]) {
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * frac, 0, Math.PI * 2);
      ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#1E3A5F';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.moveTo(cx - 56, cy);
    ctx2d.lineTo(cx - 24, cy);
    ctx2d.lineTo(cx - 10, cy - 36);
    ctx2d.lineTo(cx + 8, cy + 40);
    ctx2d.lineTo(cx + 22, cy - 14);
    ctx2d.lineTo(cx + 56, cy);
    ctx2d.stroke();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.16, metalness: 0.10 });
  mountSurfaceDecal('diaphragm_acoustic_face', membraneMesh, matDiaphragmDecal, [L.rDiaphragm * 1.54, L.rDiaphragm * 1.54], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: chestOffset
  });

  // Pediatric Open Bell (-Z side for detailed back_34 view)
  const bellGeo = makeLatheProfile([
    [0, -0.058 * S],
    [L.rBell * 0.94, -0.058 * S],
    [L.rBell, -0.048 * S],
    [0.044 * S, -0.022 * S],
    [0.038 * S, -0.012 * S],
    [0, -0.012 * S]
  ], 22);
  const pediatricBell = markNamedPart(makeMesh('chestpiece_pediatric_bell', bellGeo, matSteel));
  pediatricBell.rotation.x = Math.PI * 0.5;
  chestOffset.add(pediatricBell);
  bellGeo.dispose();

  const bellRimGeo = new THREE.TorusGeometry(L.rBell * 0.94, 0.009 * S, 8, 22);
  const bellRim = makeMesh('bell_chill_rim', bellRimGeo, matSilicone);
  bellRim.position.set(0, 0, -0.056 * S);
  chestOffset.add(bellRim);
  bellRimGeo.dispose();

  const bellHoleGeo = makeLatheProfile([
    [0, -0.004 * S],
    [L.rBell * 0.72, -0.004 * S],
    [L.rBell * 0.72, 0.004 * S],
    [0, 0.004 * S]
  ], 18);
  const bellHole = makeMesh('bell_acoustic_aperture', bellHoleGeo, matPlinth);
  bellHole.rotation.x = Math.PI * 0.5;
  bellHole.position.set(0, 0, -0.058 * S);
  chestOffset.add(bellHole);
  bellHoleGeo.dispose();

  const waistRingGeo = new THREE.TorusGeometry(0.043 * S, 0.0065 * S, 8, 20);
  const waistRing = makeMesh('chestpiece_waist_ring', waistRingGeo, matSilicone);
  waistRing.position.set(0, 0, -0.014 * S);
  chestOffset.add(waistRing);
  waistRingGeo.dispose();

  const ledRingGeo = new THREE.TorusGeometry(0.045 * S, 0.0045 * S, 8, 22);
  const ledRing = makeMesh('chestpiece_led_ring', ledRingGeo, matGlow, false);
  ledRing.position.set(0, 0, -0.004 * S);
  chestOffset.add(ledRing);
  ledRingGeo.dispose();

  const indexDot = makeMesh('stem_index_dot', new THREE.SphereGeometry(0.007 * S, 8, 6), matGlow, false);
  indexDot.position.set(-0.040 * S, 0.012 * S, 0.004 * S);
  chestOffset.add(indexDot);

  // 7. Optional Clinical Showcase Display Stand & Front Spec Plaque
  if (hasDisplayStand) {
    const plinthMesh = markNamedPart(makeMesh(
      'stand_plinth',
      makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.028 * S, 3, roleProfile.smoothness),
      matEnamel
    ));
    plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0.02 * S);
    animGroup.add(plinthMesh);

    const footGeo = makeRoundedBox(0.095 * S, L.footH, 0.095 * S, 0.008 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matPlinth);
        foot.position.set(sx * (L.plinthW * 0.39), L.footH * 0.5, 0.02 * S + sz * (L.plinthD * 0.37));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const trayRecess = makeMesh(
      'stand_tray_recess',
      makeRecessedPanel(L.plinthW * 0.84, 0.022 * S, L.plinthD * 0.78, 0.026 * S, 0.014 * S, 0.005 * S, { upAxis: '+y' }),
      matPlinth
    );
    trayRecess.position.set(0, L.deckY + 0.002 * S, 0.02 * S);
    animGroup.add(trayRecess);

    const tubingCradle = makeMesh(
      'stand_tubing_cradle',
      makeRoundedBox(0.16 * S, 0.056 * S, 0.064 * S, 0.014 * S, 2, roleProfile.smoothness),
      matSilicone
    );
    tubingCradle.position.set(0.01 * S, L.deckY + 0.026 * S, 0.072 * S);
    animGroup.add(tubingCradle);

    const mastBaseCollar = makeMesh(
      'stand_mast_collar',
      makeLatheProfile([
        [0, 0],
        [0.052 * S, 0],
        [0.048 * S, 0.018 * S],
        [0.032 * S, 0.034 * S],
        [0, 0.034 * S]
      ], 18),
      matSteel
    );
    mastBaseCollar.position.set(0, L.deckY - 0.004 * S, -0.105 * S);
    animGroup.add(mastBaseCollar);

    const mastPts = [
      [0, L.deckY - 0.005 * S, -0.105 * S],
      [0, L.deckY + 0.22 * S, -0.108 * S],
      [0, L.yokeY - 0.04 * S, -0.088 * S],
      [0, L.yokeY, -0.020 * S]
    ];
    const mastGeo = makeTaperedTube(mastPts, [0.022 * S, 0.019 * S, 0.017 * S, 0.016 * S], 20, 12, { profile: 'round', capEnds: true });
    const mastMesh = markNamedPart(makeMesh('stand_column_mast', mastGeo, matSteel));
    animGroup.add(mastMesh);
    mastGeo.dispose();

    const yokeCradle = makeMesh(
      'stand_yoke_cradle',
      makeRoundedBox(0.098 * S, 0.052 * S, 0.044 * S, 0.012 * S, 2, roleProfile.smoothness),
      matSilicone
    );
    yokeCradle.position.set(0, L.yokeY, L.yokeZ - 0.026 * S);
    animGroup.add(yokeCradle);

    const plaqueBezel = markNamedPart(makeMesh(
      'stand_plaque_bezel',
      bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.068 * S, 0.032 * S, 0.009 * S, 2, roleProfile.smoothness)),
      matSteel
    ));
    mountOnBounds(plaqueBezel, plinthMesh, '+z', 0.010 * S, [0, 0, 0], animGroup);

    const matPlaque = makeCanvasDecal('mat_steth_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#111824';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#F0F6FC';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'left';
      ctx2d.fillText('BINAURAL ACOUSTIC', 28, h * 0.44, w * 0.62);
      ctx2d.fillStyle = glowHex;
      ctx2d.font = 'bold 24px sans-serif';
      ctx2d.fillText('20 - 600 Hz DUAL-HEAD', 28, h * 0.78, w * 0.62);
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 5;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.70, h * 0.56);
      ctx2d.lineTo(w * 0.76, h * 0.56);
      ctx2d.lineTo(w * 0.80, h * 0.24);
      ctx2d.lineTo(w * 0.84, h * 0.80);
      ctx2d.lineTo(w * 0.88, h * 0.44);
      ctx2d.lineTo(w * 0.94, h * 0.56);
      ctx2d.stroke();
    }, {
      width: 512, height: 128, roughness: 0.20, metalness: 0.12,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
      nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });
    mountSurfaceDecal('stand_plaque_face', plaqueBezel, matPlaque, [0.30 * S, 0.052 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
  }

  addSocket('label_anchor', animGroup, [0, L.earY + 0.11 * S, L.earZ], [0, 0, 0], {
    accepts: ['vfx_status']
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