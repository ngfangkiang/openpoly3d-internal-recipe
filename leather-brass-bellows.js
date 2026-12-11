// Asset: leather_brass_bellows | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'leather_brass_bellows',
  name: 'Leather & Brass Forge Bellows',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.52,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_pump', 'crafting_tool', 'customizable_colorway'],
  sceneTags: ['blacksmith', 'forge', 'bellows', 'leather', 'brass', 'crafting', 'hearth', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of bellows chamber for airflow or forge buff status VFX',
    top_stack: 'Upper oak paddle surface for resting small forge tools or charms',
    slot_1: 'Brass nozzle blast tip for ember-spark or airflow muzzle VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'oxblood_brass',
      options: ['oxblood_brass', 'walnut_bronze', 'soot_copper']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pleatCount: {
      type: 'integer',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasBrassGauge: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.45,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Oxblood Forge Bellows',
      values: { colorway: 'oxblood_brass', accentColor: '', pleatCount: 4, hasBrassGauge: true, openAmount: 0.45, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Hearth Bellows',
      values: { colorway: 'walnut_bronze', accentColor: '', pleatCount: 3, hasBrassGauge: false, openAmount: 0.15, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Master Smith Bellows',
      values: { colorway: 'oxblood_brass', accentColor: '', pleatCount: 5, hasBrassGauge: true, openAmount: 0.85, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Ember-Lit Night Bellows',
      values: { colorway: 'soot_copper', accentColor: '#FF9E2C', pleatCount: 4, hasBrassGauge: true, openAmount: 0.55, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Field Alchemist Bellows',
      values: { colorway: 'walnut_bronze', accentColor: '#00E5FF', pleatCount: 5, hasBrassGauge: false, openAmount: 0.35, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'blacksmith_anvil_stand',
    'forge_coal_brazier',
    'iron_smithing_tongs',
    'quench_water_trough'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude,
    makeLatheProfile, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['oxblood_brass', 'walnut_bronze', 'soot_copper'], 'oxblood_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pleatCount = clampInt(options.pleatCount, 3, 5, 4);
  const hasBrassGauge = options.hasBrassGauge !== undefined ? Boolean(options.hasBrassGauge) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.45);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, pleatCount, hasBrassGauge, openAmount, nightMode, scale: scaleVal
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
    oxblood_brass: {
      wood: '#7A4928', leather: '#6A2A24', leatherDark: '#471B17',
      brass: '#D8A648', brassDeep: '#A6782B', iron: '#3A414A', ember: '#FF8A2B'
    },
    walnut_bronze: {
      wood: '#5E3B22', leather: '#5A3A22', leatherDark: '#3D2515',
      brass: '#C4924A', brassDeep: '#8E642C', iron: '#343A42', ember: '#FF9E2C'
    },
    soot_copper: {
      wood: '#4B362A', leather: '#3F2E28', leatherDark: '#291E1A',
      brass: '#D07A48', brassDeep: '#96512B', iron: '#2C3138', ember: '#FF6B2B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.oxblood_brass;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const boardW = 0.40 * S;
  const chamberLen = 0.44 * S;
  const handleLen = 0.22 * S;
  const nozzleLen = 0.25 * S;
  const boardThick = 0.028 * S;
  const footH = 0.026 * S;
  const minChamberH = 0.072 * S;
  const hingeZ = -0.18 * S;
  const lowerBoardCenterY = footH + boardThick * 0.5;
  const lowerTopY = footH + boardThick;
  const hingeY = lowerTopY + minChamberH * 0.5;
  const openRad = openAmount * 0.44;
  const nozzleTipZ = hingeZ - nozzleLen - 0.036 * S;
  const chamberCenterLocalZ = chamberLen * 0.54;
  const rGauge = 0.056 * S;
  const rTack = 0.0085 * S;
  const rFoot = 0.024 * S;

  const L = strictLayout({
    S, boardW, chamberLen, handleLen, nozzleLen, boardThick, footH,
    minChamberH, hingeZ, lowerBoardCenterY, lowerTopY, hingeY, openRad,
    nozzleTipZ, chamberCenterLocalZ, rGauge, rTack, rFoot, pleatCount, hasBrassGauge
  });

  const matWood = makeMat('mat_bellows_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matLeather = makeMat('mat_bellows_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.70, metalness: 0.03,
    microTexture: true, microKind: 'leather', normalScale: 0.85,
    weathering: roleProfile.weatheringPreset
  });
  const matLeatherDark = makeMat('mat_bellows_leather_dark', 'secondary_trim', {
    color: pal.leatherDark, roughness: 0.64, metalness: 0.04,
    microTexture: true, microKind: 'leather', normalScale: 0.9
  });
  const matBrass = makeMat('mat_bellows_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92,
    weathering: 'subtle'
  });
  const matBrassDeep = makeMat('mat_bellows_brass_deep', 'metal_hardware', {
    color: pal.brassDeep, roughness: 0.32, metalness: 0.55, hdrMetalness: 0.88
  });
  const matIron = makeMat('mat_bellows_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84
  });
  const matGlass = makeMat('mat_bellows_glass', 'glass_clear', {
    color: '#D8EEF8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false
  });
  const matEmber = makeMat('mat_bellows_ember', 'emissive_core', {
    color: emberHex, roughness: 0.16, metalness: 0.10,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.16,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matDialDecal = makeCanvasDecal('mat_bellows_gauge_dial', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#FFF5DF';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#5C3A18';
    ctx2d.lineWidth = 6;
    ctx2d.stroke();

    ctx2d.strokeStyle = '#C93B2B';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.78, -Math.PI * 0.25, Math.PI * 0.22);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#2B1F16';
    for (let i = 0; i <= 10; i++) {
      const a = Math.PI * 0.75 + (i / 10) * Math.PI * 1.5;
      const r0 = i % 2 === 0 ? rad * 0.64 : rad * 0.72;
      ctx2d.lineWidth = i % 2 === 0 ? 4 : 2.5;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
      ctx2d.lineTo(cx + Math.cos(a) * rad * 0.84, cy + Math.sin(a) * rad * 0.84);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#3A2414';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BAR', cx, cy + rad * 0.46, w * 0.5);

    const needleAng = -Math.PI * 0.32;
    ctx2d.strokeStyle = '#B8281E';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.moveTo(cx - Math.cos(needleAng) * 14, cy - Math.sin(needleAng) * 14);
    ctx2d.lineTo(cx + Math.cos(needleAng) * rad * 0.72, cy + Math.sin(needleAng) * rad * 0.72);
    ctx2d.stroke();

    ctx2d.fillStyle = '#C49238';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, 11, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.36, metalness: 0.08,
    dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
    nightEmissive: emberHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
  });

  const matCrestDecal = makeCanvasDecal('mat_bellows_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#3A2312';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E0B24C';
    ctx2d.lineWidth = 8;
    ctx2d.stroke();

    ctx2d.fillStyle = '#E6B84C';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - rad * 0.55);
    ctx2d.quadraticCurveTo(cx + rad * 0.42, cy - rad * 0.08, cx + rad * 0.22, cy + rad * 0.42);
    ctx2d.quadraticCurveTo(cx, cy + rad * 0.24, cx - rad * 0.22, cy + rad * 0.42);
    ctx2d.quadraticCurveTo(cx - rad * 0.42, cy - rad * 0.08, cx, cy - rad * 0.55);
    ctx2d.fill();

    ctx2d.fillStyle = '#FFF0C2';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('FORGE', cx, cy + rad * 0.68, w * 0.58);
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.28
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.oxblood_brass;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_bellows_wood) matByName.mat_bellows_wood.color.set(p.wood);
    if (matByName.mat_bellows_leather) matByName.mat_bellows_leather.color.set(p.leather);
    if (matByName.mat_bellows_leather_dark) matByName.mat_bellows_leather_dark.color.set(p.leatherDark);
    if (matByName.mat_bellows_brass) matByName.mat_bellows_brass.color.set(p.brass);
    if (matByName.mat_bellows_brass_deep) matByName.mat_bellows_brass_deep.color.set(p.brassDeep);
    if (matByName.mat_bellows_iron) matByName.mat_bellows_iron.color.set(p.iron);
    if (matByName.mat_bellows_ember) {
      matByName.mat_bellows_ember.color.set(eHex);
      setDayEmissive(matByName.mat_bellows_ember, eHex, 0.16);
      setNightEmissive(matByName.mat_bellows_ember, eHex, 1.35);
    }
    if (matByName.mat_bellows_gauge_dial) {
      setDayEmissive(matByName.mat_bellows_gauge_dial, '#000000', 0.0);
      setNightEmissive(matByName.mat_bellows_gauge_dial, eHex, 0.55);
    }
  });

  const makePaddleContour = (wScale, lScale, withHandle) => {
    const hw = L.boardW * 0.5 * wScale;
    const cl = L.chamberLen * lScale;
    const hl = L.handleLen * lScale;
    if (withHandle) {
      return [
        [-hw * 0.24, 0.0],
        [-hw * 0.54, cl * 0.18],
        [-hw * 0.88, cl * 0.42],
        [-hw * 1.00, cl * 0.66],
        [-hw * 0.82, cl * 0.88],
        [-hw * 0.34, cl * 1.02],
        [-hw * 0.17, cl + hl * 0.12],
        [-hw * 0.15, cl + hl * 0.62],
        [-hw * 0.22, cl + hl * 0.90],
        [-hw * 0.11, cl + hl * 1.00],
        [hw * 0.11, cl + hl * 1.00],
        [hw * 0.22, cl + hl * 0.90],
        [hw * 0.15, cl + hl * 0.62],
        [hw * 0.17, cl + hl * 0.12],
        [hw * 0.34, cl * 1.02],
        [hw * 0.82, cl * 0.88],
        [hw * 1.00, cl * 0.66],
        [hw * 0.88, cl * 0.42],
        [hw * 0.54, cl * 0.18],
        [hw * 0.24, 0.0]
      ];
    }
    return [
      [-hw * 0.24, cl * 0.04],
      [-hw * 0.56, cl * 0.20],
      [-hw * 0.90, cl * 0.44],
      [-hw * 1.00, cl * 0.66],
      [-hw * 0.80, cl * 0.88],
      [-hw * 0.38, cl * 0.98],
      [0.0, cl * 1.01],
      [hw * 0.38, cl * 0.98],
      [hw * 0.80, cl * 0.88],
      [hw * 1.00, cl * 0.66],
      [hw * 0.90, cl * 0.44],
      [hw * 0.56, cl * 0.20],
      [hw * 0.24, cl * 0.04]
    ];
  };

  const paddleGeo = makeBeveledExtrude(makePaddleContour(1.0, 1.0, true), L.boardThick, 0.007 * S, {
    axis: 'z', cornerRadius: 0.018 * S, cornerSegments: 3, bevelSegments: 2
  });

  const lowerPaddle = markNamedPart(makeMesh('bellows_lower_paddle', paddleGeo, matWood));
  lowerPaddle.rotation.x = Math.PI * 0.5;
  lowerPaddle.position.set(0, L.lowerBoardCenterY, L.hingeZ);
  animGroup.add(lowerPaddle);

  const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rFoot * 0.85, 0], [L.rFoot, L.footH * 0.42],
    [L.rFoot * 0.78, L.footH], [0, L.footH + 0.006 * S]
  ], 12));
  const footCoords = [
    [-L.boardW * 0.28, L.hingeZ + L.chamberLen * 0.64],
    [L.boardW * 0.28, L.hingeZ + L.chamberLen * 0.64],
    [0, L.hingeZ + L.chamberLen * 0.16]
  ];
  for (const [idx, [fx, fz]] of footCoords.entries()) {
    const foot = makeMesh(`bellows_foot_${idx + 1}`, footGeo, matIron);
    foot.position.set(fx, 0, fz);
    animGroup.add(foot);
  }
  footGeo.dispose();

  const intakePlateGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.064 * S, 0], [0.064 * S, 0.010 * S],
    [0.046 * S, 0.014 * S], [0, 0.014 * S]
  ], 16));
  const intakeValve = markNamedPart(makeMesh('bellows_intake_valve', intakePlateGeo, matBrassDeep));
  intakeValve.position.set(0, L.footH - 0.006 * S, L.hingeZ + L.chamberLen * 0.56);
  animGroup.add(intakeValve);
  intakePlateGeo.dispose();

  const ferruleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.025 * S, 0], [0.028 * S, 0.018 * S],
    [0.026 * S, 0.056 * S], [0.029 * S, 0.068 * S], [0, 0.068 * S]
  ], 14));
  const lowerFerrule = makeMesh('bellows_lower_ferrule', ferruleGeo, matBrass);
  lowerFerrule.rotation.x = Math.PI * 0.5;
  lowerFerrule.position.set(0, L.lowerBoardCenterY, L.hingeZ + L.chamberLen + L.handleLen * 0.14);
  animGroup.add(lowerFerrule);

  const gripWrapGeo = makeRoundedBox(0.068 * S, 0.040 * S, 0.095 * S, 0.014 * S, 2, 2.4);
  const lowerGripWrap = makeMesh('bellows_lower_grip_wrap', gripWrapGeo, matLeatherDark);
  lowerGripWrap.position.set(0, L.lowerBoardCenterY, L.hingeZ + L.chamberLen + L.handleLen * 0.62);
  animGroup.add(lowerGripWrap);

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.118 * S, L.minChamberH + L.boardThick * 2.1, 0.072 * S, 0.018 * S, 2, 2.5));
  const throatCollar = markNamedPart(makeMesh('bellows_throat_collar', collarGeo, matBrass));
  throatCollar.position.set(0, L.hingeY, L.hingeZ - 0.008 * S);
  animGroup.add(throatCollar);
  collarGeo.dispose();

  const nozzleGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.046 * S, 0],
    [0.048 * S, 0.022 * S],
    [0.040 * S, 0.032 * S],
    [0.034 * S, L.nozzleLen * 0.36],
    [0.039 * S, L.nozzleLen * 0.40],
    [0.039 * S, L.nozzleLen * 0.46],
    [0.031 * S, L.nozzleLen * 0.50],
    [0.024 * S, L.nozzleLen * 0.86],
    [0.029 * S, L.nozzleLen * 0.93],
    [0.027 * S, L.nozzleLen],
    [0.018 * S, L.nozzleLen],
    [0.014 * S, L.nozzleLen - 0.024 * S],
    [0, L.nozzleLen - 0.024 * S]
  ], 18));
  const nozzleMesh = markNamedPart(makeMesh('bellows_brass_nozzle', nozzleGeo, matBrass));
  nozzleMesh.rotation.x = -Math.PI * 0.5;
  nozzleMesh.position.set(0, L.hingeY, L.hingeZ - 0.032 * S);
  animGroup.add(nozzleMesh);
  nozzleGeo.dispose();

  const nozzleBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.046 * S, 0.010 * S],
    [0.044 * S, 0.020 * S], [0, 0.020 * S]
  ], 16));
  const nozzleBand = makeMesh('bellows_nozzle_band', nozzleBandGeo, matIron);
  nozzleBand.rotation.x = -Math.PI * 0.5;
  nozzleBand.position.set(0, L.hingeY, L.hingeZ - 0.044 * S);
  animGroup.add(nozzleBand);
  nozzleBandGeo.dispose();

  const emberCoreGeo = new THREE.SphereGeometry(0.0155 * S, 10, 8);
  const nozzleEmber = markNamedPart(makeMesh('bellows_nozzle_ember', emberCoreGeo, matEmber, false));
  nozzleEmber.position.set(0, L.hingeY, L.nozzleTipZ + 0.014 * S);
  animGroup.add(nozzleEmber);
  emberCoreGeo.dispose();

  const ridgeThick = (0.022 + openAmount * 0.008) * S;
  const valleyThick = (0.028 + openAmount * 0.016) * S;
  const pleatRidgeGeo = makeBeveledExtrude(makePaddleContour(0.95, 0.96, false), ridgeThick, 0.006 * S, {
    axis: 'z', cornerRadius: 0.016 * S, cornerSegments: 3, bevelSegments: 2
  });
  const pleatValleyGeo = makeBeveledExtrude(makePaddleContour(0.84, 0.91, false), valleyThick, 0.005 * S, {
    axis: 'z', cornerRadius: 0.014 * S, cornerSegments: 2, bevelSegments: 1
  });
  const pleatPipingGeo = makeBeveledExtrude(makePaddleContour(0.965, 0.968, false), 0.0055 * S, 0.002 * S, {
    axis: 'z', cornerRadius: 0.016 * S, cornerSegments: 2, bevelSegments: 1
  });

  for (let i = 0; i <= L.pleatCount; i++) {
    const tVal = i / L.pleatCount;
    const valGrp = makeGroup(`bellows_valley_grp_${i + 1}`);
    valGrp.position.set(0, L.hingeY, L.hingeZ);
    valGrp.rotation.x = -L.openRad * tVal;
    const valMesh = makeMesh(`bellows_pleat_valley_${i + 1}`, pleatValleyGeo, matLeatherDark);
    valMesh.rotation.x = Math.PI * 0.5;
    valMesh.position.set(0, (tVal - 0.5) * L.minChamberH, 0.006 * S);
    valGrp.add(valMesh);
    animGroup.add(valGrp);
  }

  for (let i = 0; i < L.pleatCount; i++) {
    const tRid = (i + 0.5) / L.pleatCount;
    const ridGrp = makeGroup(`bellows_pleat_grp_${i + 1}`);
    ridGrp.position.set(0, L.hingeY, L.hingeZ);
    ridGrp.rotation.x = -L.openRad * tRid;

    const ridMesh = markNamedPart(makeMesh(`bellows_pleat_${i + 1}`, pleatRidgeGeo, matLeather));
    ridMesh.rotation.x = Math.PI * 0.5;
    ridMesh.position.set(0, (tRid - 0.5) * L.minChamberH, 0.002 * S);
    ridGrp.add(ridMesh);

    const pipeMesh = makeMesh(`bellows_pleat_trim_${i + 1}`, pleatPipingGeo, matBrassDeep);
    pipeMesh.rotation.x = Math.PI * 0.5;
    pipeMesh.position.set(0, (tRid - 0.5) * L.minChamberH, 0.002 * S);
    ridGrp.add(pipeMesh);

    animGroup.add(ridGrp);
  }
  pleatRidgeGeo.dispose();
  pleatValleyGeo.dispose();
  pleatPipingGeo.dispose();

  const tackGeo = new THREE.SphereGeometry(L.rTack, 8, 6);
  const tackPts = [
    [-0.25, 0.16], [-0.40, 0.38], [-0.46, 0.62], [-0.36, 0.84], [-0.16, 0.96],
    [0.25, 0.16], [0.40, 0.38], [0.46, 0.62], [0.36, 0.84], [0.16, 0.96]
  ];
  for (const [idx, [tx, tz]] of tackPts.entries()) {
    const lt = makeMesh(`bellows_lower_tack_${idx + 1}`, tackGeo, matBrass);
    lt.position.set(tx * L.boardW, L.lowerBoardCenterY, L.hingeZ + tz * L.chamberLen);
    lt.scale.set(1.0, 0.72, 1.0);
    animGroup.add(lt);
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.hingeY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-36, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-L.openRad, 0, 0] });

  const upperBoardLocalY = L.minChamberH * 0.5 + L.boardThick * 0.5;
  const upperTopLocalY = upperBoardLocalY + L.boardThick * 0.5;

  const upperPaddle = markNamedPart(makeMesh('bellows_upper_paddle', paddleGeo, matWood));
  upperPaddle.rotation.x = Math.PI * 0.5;
  upperPaddle.position.set(0, upperBoardLocalY, 0);
  lidOffset.add(upperPaddle);
  paddleGeo.dispose();

  const upperFerrule = makeMesh('bellows_upper_ferrule', ferruleGeo, matBrass);
  upperFerrule.rotation.x = Math.PI * 0.5;
  upperFerrule.position.set(0, upperBoardLocalY, L.chamberLen + L.handleLen * 0.14);
  lidOffset.add(upperFerrule);
  ferruleGeo.dispose();

  const upperGripWrap = makeMesh('bellows_upper_grip_wrap', gripWrapGeo, matLeatherDark);
  upperGripWrap.position.set(0, upperBoardLocalY, L.chamberLen + L.handleLen * 0.62);
  lidOffset.add(upperGripWrap);
  gripWrapGeo.dispose();

  const hangRing = markNamedPart(makeMesh('bellows_hang_ring', new THREE.TorusGeometry(0.026 * S, 0.0065 * S, 8, 16), matBrass));
  hangRing.rotation.x = Math.PI * 0.5;
  hangRing.position.set(0, upperBoardLocalY, L.chamberLen + L.handleLen + 0.018 * S);
  lidOffset.add(hangRing);

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.096 * S, 0.022 * S, 0.024 * S, 0.007 * S, 1, 2.6));
  const hingeKnuckle = markNamedPart(makeMesh('bellows_hinge_knuckle', hingeKnuckleGeo, matIron));
  hingeKnuckle.position.set(0, upperBoardLocalY + 0.006 * S, 0.014 * S);
  lidOffset.add(hingeKnuckle);
  hingeKnuckleGeo.dispose();

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.010 * S, 0.11 * S, 0.004 * S, 1, 2.6));
  for (const [si, sx] of [[-1, -0.028 * S], [1, 0.028 * S]]) {
    const strap = makeMesh(`bellows_hinge_strap_${si < 0 ? 'r' : 'l'}`, strapGeo, matBrass);
    strap.position.set(sx, upperTopLocalY + 0.002 * S, 0.068 * S);
    lidOffset.add(strap);
  }
  strapGeo.dispose();

  const trimInlayGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makePaddleContour(0.76, 0.78, false), 0.010 * S, 0.003 * S, {
    axis: 'z', cornerRadius: 0.014 * S, cornerSegments: 2, bevelSegments: 1
  }));
  const trimInlay = markNamedPart(makeMesh('bellows_upper_brass_inlay', trimInlayGeo, matBrassDeep));
  trimInlay.rotation.x = Math.PI * 0.5;
  trimInlay.position.set(0, upperTopLocalY + 0.002 * S, L.chamberLen * 0.09);
  lidOffset.add(trimInlay);
  trimInlayGeo.dispose();

  for (const [idx, [tx, tz]] of tackPts.entries()) {
    const ut = makeMesh(`bellows_upper_tack_${idx + 1}`, tackGeo, matBrass);
    ut.position.set(tx * L.boardW, upperTopLocalY + 0.003 * S, tz * L.chamberLen);
    ut.scale.set(1.0, 0.72, 1.0);
    lidOffset.add(ut);
  }
  tackGeo.dispose();

  if (L.hasBrassGauge) {
    const gaugeBodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rGauge * 1.12, 0], [L.rGauge * 1.12, 0.010 * S],
      [L.rGauge * 0.96, 0.014 * S], [L.rGauge * 0.96, 0.036 * S],
      [L.rGauge * 1.04, 0.040 * S], [L.rGauge * 1.04, 0.048 * S],
      [L.rGauge * 0.88, 0.048 * S], [L.rGauge * 0.86, 0.042 * S],
      [0, 0.042 * S]
    ], 20));
    const gaugeBody = markNamedPart(makeMesh('bellows_pressure_gauge', gaugeBodyGeo, matBrass));
    gaugeBody.position.set(0, upperTopLocalY + 0.004 * S, L.chamberCenterLocalZ);
    lidOffset.add(gaugeBody);
    gaugeBodyGeo.dispose();

    const dialCapGeo = new THREE.CylinderGeometry(L.rGauge * 0.84, L.rGauge * 0.84, 0.004 * S, 18);
    const dialCap = makeMesh('bellows_gauge_dial_plate', dialCapGeo, matBrassDeep);
    dialCap.position.set(0, upperTopLocalY + 0.045 * S, L.chamberCenterLocalZ);
    lidOffset.add(dialCap);
    dialCapGeo.dispose();

    mountSurfaceDecal('bellows_gauge_face', dialCap, matDialDecal, [L.rGauge * 1.54, L.rGauge * 1.54], {
      face: '+y', shape: 'circle', surfaceOffset: 0.0025 * S, parent: lidOffset
    });

    const lensGeo = makeLatheProfile([
      [0, 0], [L.rGauge * 0.86, 0], [L.rGauge * 0.84, 0.006 * S],
      [L.rGauge * 0.56, 0.012 * S], [0, 0.014 * S]
    ], 16);
    const gaugeLens = makeMesh('bellows_gauge_lens', lensGeo, matGlass, false);
    gaugeLens.position.set(0, upperTopLocalY + 0.048 * S, L.chamberCenterLocalZ);
    lidOffset.add(gaugeLens);
    lensGeo.dispose();

    makeStrutBetween(
      'bellows_valve_pipe',
      [L.rGauge * 0.82, upperTopLocalY + 0.024 * S, L.chamberCenterLocalZ - 0.012 * S],
      [L.rGauge * 1.78, upperTopLocalY + 0.024 * S, L.chamberCenterLocalZ - 0.044 * S],
      0.009 * S, matBrassDeep, { embed: 0.008 * S, radialSeg: 10, parent: lidOffset }
    );

    const valveWheel = markNamedPart(makeMesh('bellows_relief_valve', new THREE.TorusGeometry(0.024 * S, 0.0055 * S, 8, 14), matIron));
    valveWheel.rotation.x = Math.PI * 0.5;
    valveWheel.position.set(L.rGauge * 1.78, upperTopLocalY + 0.036 * S, L.chamberCenterLocalZ - 0.044 * S);
    lidOffset.add(valveWheel);

    makeStrutBetween(
      'bellows_valve_stem',
      [L.rGauge * 1.78, upperTopLocalY + 0.004 * S, L.chamberCenterLocalZ - 0.044 * S],
      [L.rGauge * 1.78, upperTopLocalY + 0.038 * S, L.chamberCenterLocalZ - 0.044 * S],
      0.007 * S, matBrass, { embed: 0.006 * S, radialSeg: 8, parent: lidOffset }
    );
  } else {
    const medallionGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [L.rGauge * 1.18, 0], [L.rGauge * 1.14, 0.014 * S],
      [L.rGauge * 0.96, 0.018 * S], [0, 0.018 * S]
    ], 18));
    const medallion = markNamedPart(makeMesh('bellows_forge_medallion', medallionGeo, matBrass));
    medallion.position.set(0, upperTopLocalY + 0.004 * S, L.chamberCenterLocalZ);
    lidOffset.add(medallion);
    medallionGeo.dispose();

    mountSurfaceDecal('bellows_crest_face', medallion, matCrestDecal, [L.rGauge * 1.76, L.rGauge * 1.76], {
      face: '+y', shape: 'circle', surfaceOffset: 0.003 * S, parent: lidOffset
    });
  }

  addSocket('interior_socket', animGroup, [0, L.hingeY, L.hingeZ + L.chamberCenterLocalZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, upperTopLocalY + (L.hasBrassGauge ? 0.062 * S : 0.024 * S), L.chamberCenterLocalZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.hingeY, L.nozzleTipZ], [0, Math.PI, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_bellows_body',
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