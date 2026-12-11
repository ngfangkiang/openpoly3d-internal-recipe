// Asset: precision_glass_weight | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Optical borosilicate calibration weight with internal counterpoise core, brass collar, and optional metrology plinth.

export const meta = {
  id: 'precision_glass_weight',
  name: 'Precision Optical Glass Weight',
  pack: 'science_edu',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'science_instrument', 'calibration_prop', 'customizable_colorway'],
  sceneTags: ['glass', 'weight', 'calibration', 'science', 'metrology', 'laboratory', 'showcase'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above lifting finial for floating mass readout or metrology UI callout',
    top_stack: 'Top center of the lifting finial medallion for stacking small tokens or status FX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'borosilicate_lab',
      options: ['borosilicate_lab', 'amber_apothecary', 'cobalt_metrology']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.68,
      min: 0.52,
      max: 0.86,
      step: 0.02
    },
    hasPedestal: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCalibrationRings: {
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
      label: 'Borosilicate 500g Lab Weight',
      values: { colorway: 'borosilicate_lab', accentColor: '', bodyHeight: 0.68, hasPedestal: true, hasCalibrationRings: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Desk Glass Weight',
      values: { colorway: 'amber_apothecary', accentColor: '', bodyHeight: 0.54, hasPedestal: false, hasCalibrationRings: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Metrology Standard',
      values: { colorway: 'cobalt_metrology', accentColor: '', bodyHeight: 0.84, hasPedestal: true, hasCalibrationRings: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Illuminated Optical Standard',
      values: { colorway: 'borosilicate_lab', accentColor: '#00E5FF', bodyHeight: 0.70, hasPedestal: true, hasCalibrationRings: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Caged Apothecary Weight',
      values: { colorway: 'amber_apothecary', accentColor: '#FF9E2C', bodyHeight: 0.60, hasPedestal: false, hasCalibrationRings: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'brass_balance_scale',
    'borosilicate_beaker_set',
    'vernier_caliper_showcase',
    'laboratory_glass_bell_jar'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    makeStrutBetween, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['borosilicate_lab', 'amber_apothecary', 'cobalt_metrology'], 'borosilicate_lab');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyHeight = clamp(options.bodyHeight, 0.52, 0.86, 0.68);
  const hasPedestal = options.hasPedestal !== undefined ? Boolean(options.hasPedestal) : true;
  const hasCalibrationRings = options.hasCalibrationRings !== undefined ? Boolean(options.hasCalibrationRings) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyHeight, hasPedestal, hasCalibrationRings, nightMode, scale: scaleVal
  });

  const PALETTES = {
    borosilicate_lab: {
      glass: '#8FD3F4', innerGlass: '#B8E8FF', metal: '#C6D0DA',
      darkMetal: '#363E48', plinth: '#2A303A', rubber: '#22262E', glow: '#00E5FF', labelText: '500g · CLASS E1'
    },
    amber_apothecary: {
      glass: '#F0B86A', innerGlass: '#FFE0A3', metal: '#D4A24C',
      darkMetal: '#4A3928', plinth: '#6E4726', rubber: '#2B231D', glow: '#FF9E2C', labelText: '500g · APOTHECARY'
    },
    cobalt_metrology: {
      glass: '#5FA8F5', innerGlass: '#99CCFF', metal: '#B8C4D0',
      darkMetal: '#252E3D', plinth: '#232833', rubber: '#1C2028', glow: '#4CC9F0', labelText: '1000g · ISO 3696'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.borosilicate_lab;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const S = scaleVal;
  const plinthW = 0.72 * S;
  const plinthH = 0.13 * S;
  const plinthD = 0.64 * S;
  const footH = 0.026 * S;
  const bayRecessD = 0.018 * S;
  const weightBaseY = hasPedestal ? (footH + plinthH - bayRecessD) : 0;
  const padH = 0.022 * S;
  const rPad = 0.244 * S;
  const collarH = 0.068 * S;
  const rCollar = 0.268 * S;
  const bodyStartY = weightBaseY + padH + collarH - 0.010 * S;
  const bodyH = bodyHeight * S;
  const rBody = 0.258 * S;
  const rNeck = 0.074 * S;
  const rFinial = 0.142 * S;
  const rStampCap = 0.098 * S;
  const coreY = bodyStartY + bodyH * 0.36;
  const topY = bodyStartY + bodyH;

  const L = strictLayout({
    S, plinthW, plinthH, plinthD, footH, bayRecessD, weightBaseY,
    padH, rPad, collarH, rCollar, bodyStartY, bodyH, rBody, rNeck, rFinial, rStampCap, coreY, topY
  });

  const matGlass = makeMat('mat_weight_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.40, side: THREE.FrontSide, depthWrite: false, transparentLayer: 'outer'
  });
  const matInnerGlass = makeMat('mat_weight_inner_glass', 'glass_clear', {
    color: pal.innerGlass, roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.24, side: THREE.FrontSide, depthWrite: false, transparentLayer: 'inner'
  });
  const matMetal = makeMat('mat_weight_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkMetal = makeMat('mat_weight_dark_metal', 'metal_hardware', {
    color: pal.darkMetal, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matPlinth = makeMat('mat_weight_plinth', 'secondary_trim', {
    color: pal.plinth, roughness: 0.74, metalness: 0.04, microKind: colorway === 'amber_apothecary' ? 'wood' : 'stone'
  });
  const matRubber = makeMat('mat_weight_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matCoreGlow = makeMat('mat_weight_core_glow', 'emissive_core', {
    color: glowHex, roughness: 0.10, metalness: 0.14,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.borosilicate_lab;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_weight_glass) matByName.mat_weight_glass.color.set(p.glass);
    if (matByName.mat_weight_inner_glass) matByName.mat_weight_inner_glass.color.set(p.innerGlass);
    if (matByName.mat_weight_metal) matByName.mat_weight_metal.color.set(p.metal);
    if (matByName.mat_weight_dark_metal) matByName.mat_weight_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_weight_plinth) matByName.mat_weight_plinth.color.set(p.plinth);
    if (matByName.mat_weight_rubber) matByName.mat_weight_rubber.color.set(p.rubber);
    if (matByName.mat_weight_core_glow) {
      matByName.mat_weight_core_glow.color.set(gHex);
      setDayEmissive(matByName.mat_weight_core_glow, gHex, 0.28);
      setNightEmissive(matByName.mat_weight_core_glow, gHex, 1.45);
    }
  });

  if (hasPedestal) {
    const plinthGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.028 * S, 3, roleProfile.smoothness);
    const plinth = markNamedPart(makeMesh('weight_plinth_base', plinthGeo, matPlinth));
    plinth.position.set(0, L.footH + L.plinthH * 0.5, 0);
    animGroup.add(plinth);
    plinthGeo.dispose();

    const bayGeo = makeRecessedPanel(L.rCollar * 2.16, 0.036 * S, L.rCollar * 2.16, 0.034 * S, L.bayRecessD, 0.008 * S, { upAxis: '+y' });
    const bay = makeMesh('weight_plinth_bay', bayGeo, matDarkMetal);
    bay.position.set(0, L.footH + L.plinthH - 0.012 * S, 0);
    animGroup.add(bay);
    bayGeo.dispose();

    const footGeo = makeLatheProfile([
      [0, 0], [0.044 * S, 0], [0.048 * S, 0.008 * S], [0.038 * S, L.footH], [0, L.footH]
    ], 16);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`weight_plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matMetal);
        foot.position.set(sx * (L.plinthW * 0.38), 0, sz * (L.plinthD * 0.36));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const plaqueBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.34 * S, 0.088 * S, 0.038 * S, 0.010 * S, 2, 2.6));
    const plaqueBezel = markNamedPart(makeMesh('weight_plaque_bezel', plaqueBezelGeo, matMetal));
    mountOnBounds(plaqueBezel, plinth, '+z', 0.010 * S, [0, 0, 0], animGroup);
    plaqueBezelGeo.dispose();

    const matPlaque = makeCanvasDecal('mat_weight_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#121720';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#EEF5FB';
      ctx2d.font = 'bold 42px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(pal.labelText, w * 0.5, h * 0.40, w - 56);
      ctx2d.fillStyle = glowHex;
      ctx2d.font = 'bold 24px monospace';
      ctx2d.fillText('OPTICAL BOROSILICATE · ±0.2mg', w * 0.5, h * 0.72, w - 56);
    }, {
      width: 512, height: 144, transparent: false, roughness: 0.24, metalness: 0.15,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
      nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });
    mountSurfaceDecal('weight_plaque_face', plaqueBezel, matPlaque, [0.29 * S, 0.064 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const rearPortGeo = makeRecessedPanel(0.24 * S, 0.064 * S, 0.026 * S, 0.014 * S, 0.014 * S, 0.005 * S, { upAxis: '-z' });
    const rearPort = makeMesh('weight_plinth_rear_port', rearPortGeo, matDarkMetal);
    mountOnBounds(rearPort, plinth, '-z', 0.010 * S, [0, 0, 0], animGroup);
    rearPortGeo.dispose();
  }

  const padGeo = makeLatheProfile([
    [0, 0], [L.rPad * 0.96, 0], [L.rPad, 0.006 * S], [L.rPad, L.padH], [0, L.padH]
  ], 24);
  const padMesh = markNamedPart(makeMesh('weight_base_pad', padGeo, matRubber));
  padMesh.position.set(0, L.weightBaseY, 0);
  animGroup.add(padMesh);
  padGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rCollar * 0.94, 0], [L.rCollar, 0.012 * S],
    [L.rCollar, L.collarH * 0.72], [L.rCollar * 0.95, L.collarH],
    [L.rBody * 0.90, L.collarH], [0, L.collarH]
  ], 28));
  const collarMesh = markNamedPart(makeMesh('weight_base_collar', collarGeo, matMetal));
  collarMesh.position.set(0, L.weightBaseY + L.padH - 0.006 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const studGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const stud = makeMesh(`weight_collar_stud_${i + 1}`, studGeo, matDarkMetal);
    stud.position.set(
      Math.cos(ang) * (L.rCollar + 0.002 * S),
      L.weightBaseY + L.padH + L.collarH * 0.42,
      Math.sin(ang) * (L.rCollar + 0.002 * S)
    );
    animGroup.add(stud);
  }
  studGeo.dispose();

  const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.048 * S, 0.022 * S], [0.048 * S, 0.022 * S], [0.036 * S, -0.022 * S], [-0.036 * S, -0.022 * S]
  ], 0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  const frontCrest = makeMesh('weight_front_crest_badge', crestGeo, matDarkMetal);
  frontCrest.position.set(0, L.weightBaseY + L.padH + L.collarH * 0.42, L.rCollar + 0.002 * S);
  animGroup.add(frontCrest);
  crestGeo.dispose();

  const sealGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.028 * S, 0.014 * S], [0.020 * S, 0.020 * S], [0, 0.020 * S]
  ], 14);
  const rearSeal = makeMesh('weight_rear_seal_plug', sealGeo, matDarkMetal);
  rearSeal.rotation.x = -Math.PI * 0.5;
  rearSeal.position.set(0, L.weightBaseY + L.padH + L.collarH * 0.42, -(L.rCollar - 0.006 * S));
  animGroup.add(rearSeal);
  sealGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.coreY, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.012 * S, bobHz: 0.65 }
  }));

  const plumbGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.13 * S], [0.026 * S, -0.105 * S], [0.088 * S, -0.035 * S],
    [0.096 * S, 0.015 * S], [0.064 * S, 0.085 * S], [0.036 * S, 0.125 * S], [0, 0.138 * S]
  ], 20));
  corePivot.add(markNamedPart(makeMesh('weight_core_plumb', plumbGeo, matMetal)));
  plumbGeo.dispose();

  const coreGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.068 * S, 0)));
  const coreGem = markNamedPart(makeMesh('weight_core_gem', coreGemGeo, matCoreGlow, false));
  coreGem.position.set(0, 0.015 * S, 0);
  corePivot.add(coreGem);
  coreGemGeo.dispose();

  const meniscusGeo = makeLatheProfile([
    [0, -0.007 * S], [0.132 * S, -0.007 * S], [0.138 * S, 0], [0.132 * S, 0.007 * S], [0, 0.007 * S]
  ], 24);
  const meniscusDisc = makeMesh('weight_core_disc', meniscusGeo, matDarkMetal);
  meniscusDisc.position.set(0, -0.055 * S, 0);
  corePivot.add(meniscusDisc);
  meniscusGeo.dispose();

  const finGeo = makeRoundedBox(0.195 * S, 0.022 * S, 0.018 * S, 0.005 * S, 1, 2.4);
  const finA = makeMesh('weight_core_fin_1', finGeo, matMetal);
  finA.position.set(0, -0.055 * S, 0);
  const finB = makeMesh('weight_core_fin_2', finGeo, matMetal);
  finB.rotation.y = Math.PI * 0.5;
  finB.position.set(0, -0.055 * S, 0);
  corePivot.add(finA, finB);
  finGeo.dispose();

  const innerChamberGeo = makeLatheProfile([
    [0, 0.03 * L.bodyH], [L.rBody * 0.72, 0.05 * L.bodyH],
    [L.rBody * 0.74, 0.28 * L.bodyH], [L.rBody * 0.64, 0.56 * L.bodyH],
    [L.rBody * 0.42, 0.68 * L.bodyH], [0, 0.70 * L.bodyH]
  ], 24);
  const innerChamber = makeMesh('weight_inner_cavity_shell', innerChamberGeo, matInnerGlass, false);
  innerChamber.position.set(0, L.bodyStartY, 0);
  animGroup.add(innerChamber);
  innerChamberGeo.dispose();

  const glassBodyGeo = makeLatheProfile([
    [0, 0],
    [L.rBody * 0.92, 0],
    [L.rBody * 0.99, 0.04 * L.bodyH],
    [L.rBody, 0.14 * L.bodyH],
    [L.rBody * 0.95, 0.36 * L.bodyH],
    [L.rBody * 0.84, 0.60 * L.bodyH],
    [L.rBody * 0.65, 0.72 * L.bodyH],
    [L.rNeck * 1.24, 0.78 * L.bodyH],
    [L.rNeck, 0.82 * L.bodyH],
    [L.rNeck * 1.06, 0.86 * L.bodyH],
    [L.rFinial * 0.95, 0.91 * L.bodyH],
    [L.rFinial, 0.955 * L.bodyH],
    [L.rFinial * 0.88, 0.992 * L.bodyH],
    [L.rStampCap * 1.06, L.bodyH],
    [0, L.bodyH]
  ], 32);
  const glassBody = markNamedPart(makeMesh('weight_glass_body', glassBodyGeo, matGlass));
  glassBody.position.set(0, L.bodyStartY, 0);
  animGroup.add(glassBody);
  glassBodyGeo.dispose();

  const neckCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rNeck * 1.32, 0], [L.rNeck * 1.38, 0.010 * S],
    [L.rNeck * 1.38, 0.028 * S], [L.rNeck * 1.30, 0.036 * S], [0, 0.036 * S]
  ], 24));
  const neckCollar = markNamedPart(makeMesh('weight_neck_collar', neckCollarGeo, matMetal));
  neckCollar.position.set(0, L.bodyStartY + L.bodyH * 0.805, 0);
  animGroup.add(neckCollar);
  neckCollarGeo.dispose();

  const lugGeo = makeRoundedBox(0.022 * S, 0.022 * S, 0.026 * S, 0.006 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const lug = makeMesh(`weight_neck_lug_${sx > 0 ? 'l' : 'r'}`, lugGeo, matDarkMetal);
    lug.position.set(sx * (L.rNeck * 1.34), L.bodyStartY + L.bodyH * 0.805 + 0.018 * S, 0);
    animGroup.add(lug);
  }
  lugGeo.dispose();

  const finialRimGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(L.rStampCap * 1.05, 0.011 * S, 8, 24));
  const finialRim = markNamedPart(makeMesh('weight_finial_cap_ring', finialRimGeo, matMetal));
  finialRim.rotation.x = Math.PI * 0.5;
  finialRim.position.set(0, L.topY + 0.003 * S, 0);
  animGroup.add(finialRim);
  finialRimGeo.dispose();

  const finialDiscGeo = makeLatheProfile([
    [0, 0], [L.rStampCap, 0], [L.rStampCap, 0.012 * S], [0, 0.012 * S]
  ], 24);
  const finialDisc = makeMesh('weight_finial_cap_disc', finialDiscGeo, matDarkMetal);
  finialDisc.position.set(0, L.topY - 0.004 * S, 0);
  animGroup.add(finialDisc);
  finialDiscGeo.dispose();

  const matTopStamp = makeCanvasDecal('mat_weight_top_stamp', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#1E242E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.metal;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.36, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 58px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('500g', cx, cy - 16, w * 0.62);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('E1', cx, cy + 36, w * 0.48);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.35 });
  const stampDia = L.rStampCap * 1.72;
  mountSurfaceDecal('weight_top_stamp_decal', finialDisc, matTopStamp, [stampDia, stampDia], {
    face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  if (hasCalibrationRings) {
    const lowerHoopY = L.bodyStartY + L.bodyH * 0.22;
    const upperHoopY = L.bodyStartY + L.bodyH * 0.56;
    const rLowerHoop = L.rBody * 1.03;
    const rUpperHoop = L.rBody * 0.92;

    const hoopLowGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(rLowerHoop, 0.013 * S, 8, 28));
    const hoopLow = markNamedPart(makeMesh('weight_cage_hoop_lower', hoopLowGeo, matMetal));
    hoopLow.rotation.x = Math.PI * 0.5;
    hoopLow.position.set(0, lowerHoopY, 0);
    animGroup.add(hoopLow);
    hoopLowGeo.dispose();

    const hoopUpGeo = bakeConvexEdgeHighlight(new THREE.TorusGeometry(rUpperHoop, 0.012 * S, 8, 28));
    const hoopUp = markNamedPart(makeMesh('weight_cage_hoop_upper', hoopUpGeo, matMetal));
    hoopUp.rotation.x = Math.PI * 0.5;
    hoopUp.position.set(0, upperHoopY, 0);
    animGroup.add(hoopUp);
    hoopUpGeo.dispose();

    const collarAnchorY = L.weightBaseY + L.padH + L.collarH * 0.65;
    for (let i = 0; i < 4; i++) {
      const ang = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
      const c = Math.cos(ang);
      const s = Math.sin(ang);
      makeStrutBetween(
        `weight_cage_strut_low_${i + 1}`,
        [c * (L.rCollar - 0.008 * S), collarAnchorY, s * (L.rCollar - 0.008 * S)],
        [c * rLowerHoop, lowerHoopY, s * rLowerHoop],
        0.009 * S, matDarkMetal, { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
      );
      makeStrutBetween(
        `weight_cage_strut_mid_${i + 1}`,
        [c * rLowerHoop, lowerHoopY, s * rLowerHoop],
        [c * rUpperHoop, upperHoopY, s * rUpperHoop],
        0.0085 * S, matMetal, { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
      );
    }

    const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.coreY, 0], {
      role: 'vfx_spinner',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
    }));
    const ringTilt = makeOffsetGroup(ringPivot, 'ring_1_tilt_offset', { rot: [0.30, 0, 0.18] });
    const rOrbit = L.rBody * 1.28;
    const orbitGeo = new THREE.TorusGeometry(rOrbit, 0.010 * S, 8, 32);
    const orbitMesh = makeMesh('weight_reticle_ring', orbitGeo, matMetal);
    ringTilt.add(orbitMesh);
    orbitGeo.dispose();

    const pipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)));
    for (const sx of [-1, 1]) {
      const pip = makeMesh(`weight_reticle_pip_${sx > 0 ? 'l' : 'r'}`, pipGeo, matCoreGlow, false);
      pip.position.set(sx * rOrbit, 0, 0);
      ringTilt.add(pip);
    }
    pipGeo.dispose();
  }

  addSocket('label_anchor', animGroup, [0, L.topY + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.topY + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_glass_weight_main',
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