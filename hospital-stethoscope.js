// Asset: hospital_stethoscope | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Clinical acoustic & digital stethoscope on an ergonomic countertop display dock
export const meta = {
  id: 'hospital_stethoscope',
  name: 'Hospital Stethoscope',
  pack: 'science_edu',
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
  affordances: ['web3d_showcase', 'medical_instrument', 'clinical_diagnostic', 'customizable_colorway'],
  sceneTags: ['hospital', 'medical', 'clinical', 'stethoscope', 'healthcare', 'science', 'diagnostic', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Top clinical telemetry label anchor centered above the stethoscope binaural arch'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_teal',
      options: ['clinical_teal', 'cardiology_crimson', 'obsidian_titanium']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tubeSpread: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.26,
      max: 0.42,
      step: 0.04
    },
    hasDigitalModule: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    chestpieceMode: {
      type: 'select',
      group: 'structure',
      default: 'dual_head',
      options: ['dual_head', 'pediatric_bell']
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
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Clinical Teal Digital',
      values: {
        colorway: 'clinical_teal',
        accentColor: '',
        tubeSpread: 0.34,
        hasDigitalModule: true,
        chestpieceMode: 'dual_head',
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Pediatric Analog',
      values: {
        colorway: 'obsidian_titanium',
        accentColor: '',
        tubeSpread: 0.26,
        hasDigitalModule: false,
        chestpieceMode: 'pediatric_bell',
        nightMode: false,
        scale: 0.85
      }
    },
    grand_max: {
      label: 'Grand Cardiology Suite',
      values: {
        colorway: 'cardiology_crimson',
        accentColor: '',
        tubeSpread: 0.42,
        hasDigitalModule: true,
        chestpieceMode: 'dual_head',
        nightMode: false,
        scale: 1.18
      }
    },
    night_or_state: {
      label: 'Night ICU Telemetry',
      values: {
        colorway: 'obsidian_titanium',
        accentColor: '#00E5FF',
        tubeSpread: 0.34,
        hasDigitalModule: true,
        chestpieceMode: 'pediatric_bell',
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Classic Crimson Analog',
      values: {
        colorway: 'cardiology_crimson',
        accentColor: '#3FB950',
        tubeSpread: 0.38,
        hasDigitalModule: false,
        chestpieceMode: 'dual_head',
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'hospital_vital_monitor',
    'clinical_otoscope_set',
    'medical_reflex_hammer',
    'hospital_blood_pressure_cuff'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, makeCogPoints, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_teal', 'cardiology_crimson', 'obsidian_titanium'], 'clinical_teal');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tubeSpread = clamp(options.tubeSpread, 0.26, 0.42, 0.34);
  const hasDigitalModule = options.hasDigitalModule !== undefined ? Boolean(options.hasDigitalModule) : true;
  const chestpieceMode = pick(options.chestpieceMode, ['dual_head', 'pediatric_bell'], 'dual_head');
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, tubeSpread, hasDigitalModule, chestpieceMode, nightMode, scale: S
  });

  const PALETTES = {
    clinical_teal: {
      enamel: '#EEF3F7',
      tube: '#1F8A8C',
      steel: '#C4CFD9',
      accentMetal: '#2F6FD6',
      rubber: '#28303A',
      glow: '#00E5FF'
    },
    cardiology_crimson: {
      enamel: '#F5F2EE',
      tube: '#A82638',
      steel: '#D0D6DC',
      accentMetal: '#D4A24C',
      rubber: '#2A272B',
      glow: '#3FB950'
    },
    obsidian_titanium: {
      enamel: '#363E4A',
      tube: '#252B34',
      steel: '#9AA8B8',
      accentMetal: '#4C82D8',
      rubber: '#1B2028',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_teal;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const plinthW = 0.64 * S;
  const plinthH = 0.115 * S;
  const plinthD = 0.46 * S;
  const footH = 0.022 * S;
  const plinthTopY = footH + plinthH - 0.006 * S;
  const standZ = -0.105 * S;
  const yokeY = plinthTopY + 0.68 * S;
  const yJointY = yokeY - 0.155 * S;
  const earTopY = yokeY + 0.165 * S;
  const halfSpread = tubeSpread * 0.5 * S;
  const rTube = 0.022 * S;
  const rEarTube = 0.0145 * S;
  const rChestDrum = (chestpieceMode === 'pediatric_bell' ? 0.088 : 0.106) * S;
  const chestX = 0.145 * S;
  const chestY = plinthTopY + 0.115 * S;
  const chestZ = 0.075 * S;

  const L = strictLayout({
    S, plinthW, plinthH, plinthD, footH, plinthTopY,
    standZ, yokeY, yJointY, earTopY, halfSpread,
    rTube, rEarTube, rChestDrum, chestX, chestY, chestZ
  });

  const matEnamel = makeMat('mat_steth_enamel', 'primary_surface', {
    color: pal.enamel, roughness: 0.36, metalness: 0.06, hdrClearcoat: 0.55, hdrClearcoatRoughness: 0.18
  });
  const matTube = makeMat('mat_steth_tube', 'cloth_accent', {
    color: pal.tube, roughness: 0.56, metalness: 0.04, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_steth_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
  });
  const matAccentMetal = makeMat('mat_steth_accent_metal', 'metal_hardware', {
    color: pal.accentMetal, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_steth_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_steth_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.09, metalness: 0.12,
    transparent: true, opacity: 0.36, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_steth_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_teal;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_steth_enamel) matByName.mat_steth_enamel.color.set(p.enamel);
    if (matByName.mat_steth_tube) matByName.mat_steth_tube.color.set(p.tube);
    if (matByName.mat_steth_steel) matByName.mat_steth_steel.color.set(p.steel);
    if (matByName.mat_steth_accent_metal) matByName.mat_steth_accent_metal.color.set(p.accentMetal);
    if (matByName.mat_steth_rubber) matByName.mat_steth_rubber.color.set(p.rubber);
    if (matByName.mat_steth_glow) {
      matByName.mat_steth_glow.color.set(gHex);
      setDayEmissive(matByName.mat_steth_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_steth_glow, gHex, 1.45);
    }
  });

  const smoothVal = roleProfile.smoothness || 2.55;

  // 1. Clinical Display Plinth & Grounded Feet
  const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.032 * S, 3, smoothVal);
  const plinthMesh = markNamedPart(makeMesh('stethoscope_plinth', plinthGeo, matEnamel));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5 - 0.006 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = makeRoundedBox(0.088 * S, L.footH, 0.088 * S, 0.009 * S, 2, 2.4);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.plinthW * 0.39), L.footH * 0.5, sz * (L.plinthD * 0.36));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const trimCollarGeo = makeRoundedBox(L.plinthW - 0.044 * S, 0.016 * S, L.plinthD - 0.044 * S, 0.022 * S, 2, smoothVal);
  const trimCollar = makeMesh('plinth_trim_collar', trimCollarGeo, matSteel);
  trimCollar.position.set(0, L.plinthTopY + 0.004 * S, 0);
  animGroup.add(trimCollar);
  trimCollarGeo.dispose();

  const cradleGeo = makeRecessedPanel(0.24 * S, 0.034 * S, 0.21 * S, 0.026 * S, 0.020 * S, 0.008 * S, { upAxis: '+y' });
  const cradleMesh = markNamedPart(makeMesh('plinth_chest_cradle', cradleGeo, matRubber));
  cradleMesh.position.set(L.chestX, L.plinthTopY + 0.016 * S, L.chestZ);
  animGroup.add(cradleMesh);
  cradleGeo.dispose();

  const rearVentGeo = makeRecessedPanel(0.30 * S, 0.056 * S, 0.032 * S, 0.016 * S, 0.018 * S, 0.005 * S);
  const rearVent = makeMesh('plinth_rear_vent', rearVentGeo, matRubber);
  rearVent.rotation.y = Math.PI;
  rearVent.position.set(0, L.footH + L.plinthH * 0.50, -L.plinthD * 0.5 + 0.010 * S);
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  const rearPortGeo = makeRoundedBox(0.056 * S, 0.022 * S, 0.018 * S, 0.005 * S, 1, 2.5);
  const rearPort = makeMesh('plinth_rear_port', rearPortGeo, matSteel);
  rearPort.position.set(-0.20 * S, L.footH + L.plinthH * 0.48, -L.plinthD * 0.5 - 0.002 * S);
  animGroup.add(rearPort);
  rearPortGeo.dispose();

  const plaqueBezelGeo = makeRoundedBox(0.28 * S, 0.078 * S, 0.034 * S, 0.010 * S, 2, smoothVal);
  const plaqueHousing = markNamedPart(makeMesh('plinth_plaque_bezel', plaqueBezelGeo, matAccentMetal));
  mountOnBounds(plaqueHousing, plinthMesh, '+z', 0.010 * S, [0, 0, 0], animGroup);
  plaqueBezelGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_steth_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0F1620';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(28, h * 0.58);
    ctx2d.lineTo(96, h * 0.58);
    ctx2d.lineTo(116, h * 0.24);
    ctx2d.lineTo(138, h * 0.80);
    ctx2d.lineTo(160, h * 0.44);
    ctx2d.lineTo(182, h * 0.58);
    ctx2d.lineTo(248, h * 0.58);
    ctx2d.stroke();
    ctx2d.fillStyle = '#EBF6FF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('72 BPM', 274, h * 0.52, 200);
    ctx2d.fillStyle = '#8DB4CC';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('CLINICAL SERIES', 274, h * 0.78, 200);
  }, {
    width: 512, height: 160, roughness: 0.22, metalness: 0.12,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
  });
  mountSurfaceDecal('plinth_plaque_face', plaqueHousing, matPlaqueDecal, [0.236 * S, 0.056 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 2. Brushed-Steel Stand Column & Binaural Support Yoke
  const flangeGeo = makeLatheProfile([
    [0, 0], [0.072 * S, 0], [0.068 * S, 0.018 * S], [0.044 * S, 0.036 * S], [0.028 * S, 0.048 * S], [0, 0.048 * S]
  ], 16);
  const standFlange = makeMesh('stand_base_flange', flangeGeo, matSteel);
  standFlange.position.set(0, L.plinthTopY + 0.006 * S, L.standZ);
  animGroup.add(standFlange);
  flangeGeo.dispose();

  const colH = L.yokeY - L.plinthTopY + 0.015 * S;
  const colGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.021 * S, colH * 0.5], [0.018 * S, colH], [0, colH]
  ], 14);
  const standCol = markNamedPart(makeMesh('stand_column', colGeo, matSteel));
  standCol.position.set(0, L.plinthTopY + 0.004 * S, L.standZ);
  animGroup.add(standCol);
  colGeo.dispose();

  const rearClipGeo = makeRoundedBox(0.052 * S, 0.064 * S, 0.036 * S, 0.009 * S, 2, 2.5);
  const rearClip = makeMesh('stand_rear_clip', rearClipGeo, matRubber);
  rearClip.position.set(0, L.plinthTopY + colH * 0.42, L.standZ - 0.022 * S);
  animGroup.add(rearClip);
  rearClipGeo.dispose();

  const yokeHubGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.052 * S, 0.076 * S, 0.014 * S, 2, smoothVal));
  const yokeHub = markNamedPart(makeMesh('stand_yoke_hub', yokeHubGeo, matAccentMetal));
  yokeHub.position.set(0, L.yokeY, L.standZ + 0.014 * S);
  animGroup.add(yokeHub);
  yokeHubGeo.dispose();

  const padGeo = makeRoundedBox(0.034 * S, 0.034 * S, 0.042 * S, 0.010 * S, 2, 2.3);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const armEndX = sgn * (L.halfSpread * 0.62);
    const armEndY = L.yokeY + 0.012 * S;
    makeStrutBetween(
      `stand_yoke_arm_${tag}`,
      [sgn * 0.022 * S, L.yokeY, L.standZ + 0.024 * S],
      [armEndX, armEndY, 0.002 * S],
      0.010 * S, matSteel, { parent: animGroup, embed: 0.012 * S }
    );
    const pad = makeMesh(`stand_yoke_pad_${tag}`, padGeo, matRubber);
    pad.position.set(armEndX, armEndY, 0.004 * S);
    animGroup.add(pad);
  }
  padGeo.dispose();

  // 3. Binaural Headset (Y-Sleeve, Tension Leaf Spring, Ear Tubes & Silicone Eartips)
  const ySleeveGeo = makeLatheProfile([
    [0, -0.058 * S], [0.028 * S, -0.058 * S], [0.034 * S, -0.020 * S],
    [0.046 * S, 0.028 * S], [0.042 * S, 0.052 * S], [0, 0.052 * S]
  ], 16);
  const ySleeve = markNamedPart(makeMesh('binaural_y_sleeve', ySleeveGeo, matTube));
  ySleeve.position.set(0, L.yJointY, 0);
  animGroup.add(ySleeve);
  ySleeveGeo.dispose();

  const springPts = [
    [-L.halfSpread * 0.56, L.yokeY - 0.025 * S, -0.004 * S],
    [-L.halfSpread * 0.26, L.yJointY + 0.040 * S, -0.006 * S],
    [0, L.yJointY + 0.022 * S, -0.006 * S],
    [L.halfSpread * 0.26, L.yJointY + 0.040 * S, -0.006 * S],
    [L.halfSpread * 0.56, L.yokeY - 0.025 * S, -0.004 * S]
  ];
  const springGeo = makeTaperedTube(springPts, 0.0075 * S, 18, 8, {
    profile: 'strap', aspect: 0.42, widthHint: [0, 0, 1]
  });
  const springMesh = markNamedPart(makeMesh('binaural_tension_spring', springGeo, matSteel));
  animGroup.add(springMesh);
  springGeo.dispose();

  const eartipCollarGeo = makeLatheProfile([
    [0, -0.012 * S], [0.019 * S, -0.012 * S], [0.022 * S, 0.006 * S], [0.017 * S, 0.016 * S], [0, 0.016 * S]
  ], 12);
  const eartipBudGeo = makeLatheProfile([
    [0, -0.006 * S], [0.022 * S, -0.002 * S], [0.032 * S, 0.014 * S],
    [0.030 * S, 0.030 * S], [0.018 * S, 0.042 * S], [0, 0.046 * S]
  ], 14);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const earPts = [
      [sgn * 0.020 * S, L.yJointY + 0.025 * S, 0],
      [sgn * (L.halfSpread * 0.58), L.yokeY - 0.015 * S, 0.004 * S],
      [sgn * (L.halfSpread * 0.96), L.yokeY + 0.075 * S, 0.014 * S],
      [sgn * (L.halfSpread * 0.92), L.earTopY - 0.020 * S, 0.032 * S],
      [sgn * (L.halfSpread * 0.52), L.earTopY + 0.006 * S, 0.056 * S]
    ];
    const earGeo = makeTaperedTube(earPts, L.rEarTube, 24, 12, { profile: 'round' });
    const earMesh = markNamedPart(makeMesh(`ear_tube_${tag}`, earGeo, matSteel));
    animGroup.add(earMesh);
    earGeo.dispose();

    const tipPos = earPts[earPts.length - 1];
    const prevPos = earPts[earPts.length - 2];
    const dir = new THREE.Vector3(tipPos[0] - prevPos[0], tipPos[1] - prevPos[1], tipPos[2] - prevPos[2]).normalize();
    const tipQuat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);

    const collar = makeMesh(`eartip_collar_${tag}`, eartipCollarGeo, matAccentMetal);
    collar.position.set(tipPos[0], tipPos[1], tipPos[2]);
    collar.quaternion.copy(tipQuat);
    animGroup.add(collar);

    const bud = markNamedPart(makeMesh(`eartip_bud_${tag}`, eartipBudGeo, matRubber));
    bud.position.set(tipPos[0] + dir.x * 0.008 * S, tipPos[1] + dir.y * 0.008 * S, tipPos[2] + dir.z * 0.008 * S);
    bud.quaternion.copy(tipQuat);
    animGroup.add(bud);
  }
  eartipCollarGeo.dispose();
  eartipBudGeo.dispose();

  // 4. Sweeping Acoustic PVC/Silicone Tubing Loop + Hospital ID Clip
  const mainTubePts = [
    [0, L.yJointY - 0.042 * S, 0],
    [-0.085 * S, L.yJointY - 0.165 * S, 0.018 * S],
    [-0.195 * S, L.plinthTopY + 0.250 * S, 0.048 * S],
    [-0.175 * S, L.plinthTopY + 0.085 * S, 0.095 * S],
    [-0.035 * S, L.plinthTopY + 0.055 * S, 0.118 * S],
    [0.055 * S, L.plinthTopY + 0.075 * S, 0.095 * S],
    [L.chestX - L.rChestDrum * 0.82, L.chestY - 0.012 * S, L.chestZ + 0.004 * S]
  ];
  const mainTubeGeo = makeTaperedTube(mainTubePts, L.rTube, 36, 14, { profile: 'round' });
  const mainTubeMesh = markNamedPart(makeMesh('acoustic_main_tube', mainTubeGeo, matTube));
  animGroup.add(mainTubeMesh);
  mainTubeGeo.dispose();

  const idClipGroup = makeGroup('tube_id_clip_group');
  idClipGroup.position.set(-0.188 * S, L.plinthTopY + 0.230 * S, 0.052 * S);
  idClipGroup.rotation.set(0.08, -0.35, -0.22);
  animGroup.add(idClipGroup);

  const idClipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.092 * S, 0.062 * S, 0.012 * S, 2, 2.5));
  const idClipMesh = markNamedPart(makeMesh('tube_id_clip', idClipGeo, matEnamel));
  idClipGroup.add(idClipMesh);
  idClipGeo.dispose();

  const matIdDecal = makeCanvasDecal('mat_steth_id_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2F6FD6';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#D93848';
    ctx2d.fillRect(w * 0.38, h * 0.16, w * 0.24, h * 0.44);
    ctx2d.fillRect(w * 0.24, h * 0.28, w * 0.52, h * 0.20);
    ctx2d.fillStyle = '#1E293B';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('MD', w * 0.30, h * 0.84, 90);
  }, { width: 128, height: 160, roughness: 0.34, metalness: 0.06 });
  mountSurfaceDecal('tube_id_badge', idClipMesh, matIdDecal, [0.050 * S, 0.072 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: idClipGroup
  });

  // 5. Sculpted Chestpiece Assembly (Resting in Cradle, Tilted Toward Viewer)
  const chestGroup = makeGroup('chestpiece_assembly');
  chestGroup.position.set(L.chestX, L.chestY, L.chestZ);
  chestGroup.rotation.set(-0.28, -0.22, 0.10);
  animGroup.add(chestGroup);

  const stemGeo = makeLatheProfile([
    [0, -0.056 * S], [0.025 * S, -0.056 * S], [0.020 * S, -0.018 * S],
    [0.028 * S, 0.010 * S], [0.024 * S, 0.024 * S], [0, 0.024 * S]
  ], 14);
  const stemMesh = markNamedPart(makeMesh('chestpiece_stem', stemGeo, matSteel));
  stemMesh.rotation.z = -Math.PI * 0.5;
  stemMesh.position.set(-L.rChestDrum - 0.010 * S, -0.006 * S, 0);
  chestGroup.add(stemMesh);
  stemGeo.dispose();

  const stemCollarGeo = makeLatheProfile([
    [0, -0.012 * S], [0.032 * S, -0.012 * S], [0.032 * S, 0.012 * S], [0, 0.012 * S]
  ], 14);
  const stemCollar = makeMesh('chestpiece_stem_collar', stemCollarGeo, matAccentMetal);
  stemCollar.rotation.z = -Math.PI * 0.5;
  stemCollar.position.set(-L.rChestDrum - 0.044 * S, -0.006 * S, 0);
  chestGroup.add(stemCollar);
  stemCollarGeo.dispose();

  const drumThick = (chestpieceMode === 'pediatric_bell' ? 0.052 : 0.062) * S;
  const drumGeo = makeLatheProfile([
    [0, -drumThick * 0.5],
    [L.rChestDrum * 0.72, -drumThick * 0.5],
    [L.rChestDrum * 0.96, -drumThick * 0.26],
    [L.rChestDrum, 0],
    [L.rChestDrum * 0.98, drumThick * 0.36],
    [L.rChestDrum * 0.92, drumThick * 0.5],
    [0, drumThick * 0.5]
  ], 24);
  const drumMesh = markNamedPart(makeMesh('chestpiece_drum', drumGeo, matSteel));
  drumMesh.rotation.x = Math.PI * 0.5;
  chestGroup.add(drumMesh);
  drumGeo.dispose();

  const chillRingGeo = new THREE.TorusGeometry(L.rChestDrum * 0.95, 0.013 * S, 10, 26);
  const chillRing = makeMesh('chestpiece_chill_ring', chillRingGeo, matRubber);
  chillRing.position.set(0, 0, drumThick * 0.44);
  chestGroup.add(chillRing);
  chillRingGeo.dispose();

  const diaPlateGeo = makeLatheProfile([
    [0, -0.004 * S], [L.rChestDrum * 0.88, -0.004 * S], [L.rChestDrum * 0.88, 0.004 * S], [0, 0.004 * S]
  ], 22);
  const diaPlate = markNamedPart(makeMesh('chestpiece_diaphragm_plate', diaPlateGeo, matEnamel));
  diaPlate.rotation.x = Math.PI * 0.5;
  diaPlate.position.set(0, 0, drumThick * 0.50);
  chestGroup.add(diaPlate);
  diaPlateGeo.dispose();

  const matDiaphragmDecal = makeCanvasDecal('mat_steth_diaphragm_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#F7FAFC';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#94A3B8';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#CBD5E1';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.30, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#2F6FD6';
    ctx2d.fillRect(cx - 10, cy - 36, 20, 72);
    ctx2d.fillRect(cx - 36, cy - 10, 72, 20);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.08 });
  const diaDecalSize = L.rChestDrum * 1.62;
  mountSurfaceDecal('chestpiece_diaphragm_decal', diaPlate, matDiaphragmDecal, [diaDecalSize, diaDecalSize], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: chestGroup
  });

  // Rotary Acoustic Telemetry Core Ring on Chestpiece
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', chestGroup, [0, 0, drumThick * 0.16], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    idleMotion: { spinRpm: 12, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
  }));
  const modeRingGeo = new THREE.TorusGeometry(L.rChestDrum + 0.008 * S, 0.0065 * S, 8, 24);
  const modeRing = makeMesh('chestpiece_mode_ring', modeRingGeo, matGlow, false);
  corePivot.add(modeRing);
  modeRingGeo.dispose();

  if (chestpieceMode === 'dual_head') {
    const bellGeo = makeLatheProfile([
      [0, -0.044 * S], [L.rChestDrum * 0.44, -0.044 * S],
      [L.rChestDrum * 0.58, -0.022 * S], [L.rChestDrum * 0.66, 0], [0, 0]
    ], 20);
    const bellMesh = markNamedPart(makeMesh('chestpiece_bell_cup', bellGeo, matSteel));
    bellMesh.rotation.x = Math.PI * 0.5;
    bellMesh.position.set(0, 0, -drumThick * 0.44);
    chestGroup.add(bellMesh);
    bellGeo.dispose();

    const bellRingGeo = new THREE.TorusGeometry(L.rChestDrum * 0.46, 0.011 * S, 8, 20);
    const bellRing = makeMesh('chestpiece_bell_ring', bellRingGeo, matRubber);
    bellRing.position.set(0, 0, -drumThick * 0.44 - 0.042 * S);
    chestGroup.add(bellRing);
    bellRingGeo.dispose();
  } else {
    const gearPts = makeCogPoints(16, L.rChestDrum * 1.04, L.rChestDrum * 0.94, 0.46);
    const gearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gearPts, 0.020 * S, 0.004 * S, { axis: 'z', bevelSegments: 1 }));
    const gearMesh = markNamedPart(makeMesh('pediatric_grip_gear', gearGeo, matAccentMetal));
    gearMesh.position.set(0, 0, -0.004 * S);
    chestGroup.add(gearMesh);
    gearGeo.dispose();

    const rearDomeGeo = makeLatheProfile([
      [0, -0.026 * S], [L.rChestDrum * 0.52, -0.022 * S], [L.rChestDrum * 0.68, 0], [0, 0]
    ], 18);
    const rearDome = makeMesh('pediatric_rear_dome', rearDomeGeo, matEnamel);
    rearDome.rotation.x = Math.PI * 0.5;
    rearDome.position.set(0, 0, -drumThick * 0.46);
    chestGroup.add(rearDome);
    rearDomeGeo.dispose();
  }

  // 6. Optional Inline Digital Auscultation Module & Telemetry Orbit Ring
  if (hasDigitalModule) {
    const ampHost = makeGroup('digital_module_group');
    ampHost.position.set(-0.026 * S, L.yJointY - 0.085 * S, 0.012 * S);
    ampHost.rotation.set(0, 0.14, -0.34);
    animGroup.add(ampHost);

    const ampBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, 0.156 * S, 0.068 * S, 0.016 * S, 2, smoothVal));
    const ampBody = markNamedPart(makeMesh('digital_amp_housing', ampBodyGeo, matEnamel));
    ampHost.add(ampBody);
    ampBodyGeo.dispose();

    const screenRecessGeo = makeRecessedPanel(0.088 * S, 0.096 * S, 0.018 * S, 0.010 * S, 0.010 * S, 0.004 * S);
    const screenRecess = makeMesh('digital_screen_recess', screenRecessGeo, matRubber);
    screenRecess.position.set(0, 0.010 * S, 0.032 * S);
    ampHost.add(screenRecess);
    screenRecessGeo.dispose();

    const matOledDecal = makeCanvasDecal('mat_steth_oled_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#09111A';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.moveTo(16, h * 0.55);
      ctx2d.lineTo(68, h * 0.55);
      ctx2d.lineTo(88, h * 0.20);
      ctx2d.lineTo(112, h * 0.82);
      ctx2d.lineTo(136, h * 0.48);
      ctx2d.lineTo(188, h * 0.55);
      ctx2d.lineTo(240, h * 0.55);
      ctx2d.stroke();
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.fillText('98%', 22, 54, 110);
      ctx2d.fillStyle = glowHex;
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.fillText('ANC', 152, 50, 90);
    }, {
      width: 256, height: 256, transparent: false, roughness: 0.16, metalness: 0.08,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.32,
      nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    mountSurfaceDecal('digital_screen_decal', ampBody, matOledDecal, [0.068 * S, 0.074 * S], {
      face: '+z', offsetUV: [0, 0.010 * S], surfaceOffset: 0.005 * S, parent: ampHost
    });

    const lensGeo = makeRoundedBox(0.078 * S, 0.086 * S, 0.006 * S, 0.003 * S, 1, 2.5);
    const lensMesh = makeMesh('digital_screen_glass', lensGeo, matGlass, false);
    lensMesh.position.set(0, 0.010 * S, 0.042 * S);
    ampHost.add(lensMesh);
    lensGeo.dispose();

    const btnGeo = makeRoundedBox(0.016 * S, 0.026 * S, 0.018 * S, 0.004 * S, 1, 2.5);
    const btnUp = makeMesh('digital_btn_up', btnGeo, matAccentMetal);
    btnUp.position.set(0.062 * S, 0.024 * S, 0);
    const btnDn = makeMesh('digital_btn_dn', btnGeo, matAccentMetal);
    btnDn.position.set(0.062 * S, -0.018 * S, 0);
    ampHost.add(btnUp, btnDn);
    btnGeo.dispose();

    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.plinthTopY + 0.34 * S, L.standZ], {
      role: 'vfx_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.008 * S, bobHz: 0.85 }
    }));
    const orbitGeo = new THREE.TorusGeometry(0.068 * S, 0.0055 * S, 8, 22);
    const orbitMesh = makeMesh('digital_status_ring', orbitGeo, matGlow, false);
    orbitMesh.rotation.set(Math.PI * 0.5 + 0.16, 0, 0.12);
    ringPivot.add(orbitMesh);
    orbitGeo.dispose();
  }

  // 7. Standard Showcase Socket & Analytical Collider
  addSocket('label_anchor', animGroup, [0, L.earTopY + 0.12 * S, 0.02 * S], [0, 0, 0], {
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