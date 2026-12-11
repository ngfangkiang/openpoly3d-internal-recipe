// Asset: brass_aneroid_barometer | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Desktop & bulkhead brass aneroid barometer with hinged glass bezel, 3D capsule, and rotating needles.

export const meta = {
  id: 'brass_aneroid_barometer',
  name: 'Brass Aneroid Barometer',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'openable_bezel', 'readable_gauge', 'customizable_colorway'],
  sceneTags: ['barometer', 'brass', 'aneroid', 'weather', 'nautical', 'retro', 'instrument', 'gauge'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside barometer bezel chamber for status aura or calibration marker',
    top_stack: 'Top crown finial anchor for small decorative tag or status signifier'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'antique_brass',
      options: ['antique_brass', 'admiralty_chrome', 'obsidian_verdigris']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    dialDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.30,
      min: 0.22,
      max: 0.42,
      step: 0.02
    },
    hasThermometerAndPlinth: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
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
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Antique Brass Desk Barometer',
      values: { colorway: 'antique_brass', accentColor: '', dialDiameter: 0.30, hasThermometerAndPlinth: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Chrome Bulkhead Gauge',
      values: { colorway: 'admiralty_chrome', accentColor: '', dialDiameter: 0.22, hasThermometerAndPlinth: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Open-Bezel Observatory',
      values: { colorway: 'antique_brass', accentColor: '', dialDiameter: 0.40, hasThermometerAndPlinth: true, openAmount: 0.7, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Illuminated Cabin Barometer',
      values: { colorway: 'obsidian_verdigris', accentColor: '#FF9E2C', dialDiameter: 0.32, hasThermometerAndPlinth: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Large Verdigris Porthole Gauge',
      values: { colorway: 'obsidian_verdigris', accentColor: '#00E5FF', dialDiameter: 0.36, hasThermometerAndPlinth: false, openAmount: 0.5, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'brass_ship_chronometer',
    'antique_pocket_compass',
    'vintage_weather_vane',
    'wooden_chart_desk'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['antique_brass', 'admiralty_chrome', 'obsidian_verdigris'], 'antique_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const dialDiameter = clamp(options.dialDiameter, 0.22, 0.42, 0.30);
  const hasThermometerAndPlinth = options.hasThermometerAndPlinth !== undefined ? Boolean(options.hasThermometerAndPlinth) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, dialDiameter, hasThermometerAndPlinth, openAmount, nightMode, scale: scaleVal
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
    antique_brass:      { brass: '#D4A24C', trim: '#E6BD6A', iron: '#2F3640', wood: '#6E4226', dial: '#F6EEDB', glow: '#FF9E2C', spirit: '#C93B4B' },
    admiralty_chrome:   { brass: '#B8C4D0', trim: '#DCE4EC', iron: '#2A313B', wood: '#4D3628', dial: '#F4F7FA', glow: '#5CC8FF', spirit: '#D9434E' },
    obsidian_verdigris: { brass: '#4E7A72', trim: '#C89B4B', iron: '#252B33', wood: '#3E2B22', dial: '#EFE6D0', glow: '#00E5FF', spirit: '#E05A47' }
  };
  const pal = PALETTES[colorway] || PALETTES.antique_brass;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rCase = dialDiameter * 0.5 * S;
  const rDial = rCase * 0.855;
  const rCapsule = rDial * 0.27;
  const caseDepth = 0.092 * S;
  const halfD = caseDepth * 0.5;
  const dialShelfZ = halfD - 0.028 * S;
  const footH = hasThermometerAndPlinth ? 0.020 * S : 0.0;
  const plinthH = hasThermometerAndPlinth ? 0.062 * S : 0.022 * S;
  const plinthW = hasThermometerAndPlinth ? Math.max(rCase * 2.55, 0.34 * S) : rCase * 1.48;
  const plinthD = hasThermometerAndPlinth ? Math.max(caseDepth * 1.75, 0.155 * S) : caseDepth * 1.18;
  const cradleGapY = hasThermometerAndPlinth ? 0.036 * S : 0.006 * S;
  const drumCenterY = footH + plinthH + cradleGapY + rCase;
  const hingeX = -rCase * 1.035;
  const hingeZ = halfD;
  const segMain = lodSeg(32, 18);
  const segSmall = lodSeg(14, 8);

  const L = strictLayout({
    S, rCase, rDial, rCapsule, caseDepth, halfD, dialShelfZ,
    footH, plinthH, plinthW, plinthD, cradleGapY, drumCenterY,
    hingeX, hingeZ, hasThermometerAndPlinth
  });

  const matBrass = makeMat('mat_baro_brass', 'primary_surface', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_baro_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matIron = makeMat('mat_baro_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84
  });
  const matWood = makeMat('mat_baro_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03,
    microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matDialPlate = makeMat('mat_baro_dial_plate', 'stone_mineral', {
    color: pal.dial, roughness: 0.84, metalness: 0.02
  });
  const matSpirit = makeMat('mat_baro_spirit', 'cloth_accent', {
    color: pal.spirit, roughness: 0.20, metalness: 0.08
  });
  const matGlass = makeMat('mat_baro_glass', 'glass_clear', {
    color: '#DDF2FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_baro_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.04,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.04,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.antique_brass;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_baro_brass) matByName.mat_baro_brass.color.set(p.brass);
    if (matByName.mat_baro_trim) matByName.mat_baro_trim.color.set(p.trim);
    if (matByName.mat_baro_iron) matByName.mat_baro_iron.color.set(p.iron);
    if (matByName.mat_baro_wood) matByName.mat_baro_wood.color.set(p.wood);
    if (matByName.mat_baro_dial_plate) matByName.mat_baro_dial_plate.color.set(p.dial);
    if (matByName.mat_baro_spirit) matByName.mat_baro_spirit.color.set(p.spirit);
    if (matByName.mat_baro_glow) {
      matByName.mat_baro_glow.color.set(gHex);
      setDayEmissive(matByName.mat_baro_glow, gHex, 0.04);
      setNightEmissive(matByName.mat_baro_glow, gHex, 1.45);
    }
  });

  const caseProfile = [
    [0, -L.halfD],
    [L.rCase * 0.84, -L.halfD],
    [L.rCase * 0.90, -L.halfD + 0.005 * S],
    [L.rCase * 1.05, -L.halfD + 0.009 * S],
    [L.rCase * 1.05, -L.halfD + 0.020 * S],
    [L.rCase * 0.975, -L.halfD + 0.025 * S],
    [L.rCase * 0.975, -0.008 * S],
    [L.rCase * 1.015, 0],
    [L.rCase * 0.975, 0.008 * S],
    [L.rCase * 0.975, L.halfD - 0.014 * S],
    [L.rCase * 1.035, L.halfD - 0.006 * S],
    [L.rCase * 1.035, L.halfD],
    [L.rCase * 0.885, L.halfD],
    [L.rCase * 0.875, L.dialShelfZ],
    [0, L.dialShelfZ]
  ];
  const caseGeo = bakeConvexEdgeHighlight(makeLatheProfile(caseProfile, segMain, null, 38));
  const caseMesh = markNamedPart(makeMesh('barometer_case', caseGeo, matBrass));
  caseMesh.rotation.x = Math.PI * 0.5;
  caseMesh.position.set(0, L.drumCenterY, 0);
  animGroup.add(caseMesh);
  caseGeo.dispose();

  const dialThick = 0.006 * S;
  const dialPlateGeo = new THREE.CylinderGeometry(L.rDial, L.rDial, dialThick, segMain);
  const dialPlate = markNamedPart(makeMesh('barometer_dial_plate', dialPlateGeo, matDialPlate));
  dialPlate.rotation.x = Math.PI * 0.5;
  dialPlate.position.set(0, L.drumCenterY, L.dialShelfZ + 0.005 * S + dialThick * 0.5);
  animGroup.add(dialPlate);
  dialPlateGeo.dispose();

  const dialFrontZ = L.dialShelfZ + 0.005 * S + dialThick;

  const matDialDecal = makeCanvasDecal('mat_baro_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.48;
    const grad = ctx2d.createRadialGradient(cx, cy, rad * 0.1, cx, cy, rad);
    grad.addColorStop(0, '#FDF8EC');
    grad.addColorStop(0.82, '#F3E7CB');
    grad.addColorStop(1, '#DECBA6');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = '#2B241C';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.94, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.lineWidth = 2;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.78, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#9E7835';
    ctx2d.lineWidth = 2.5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();

    const startDeg = -225;
    const endDeg = 45;
    const totalTicks = 50;
    for (let i = 0; i <= totalTicks; i++) {
      const t = i / totalTicks;
      const deg = startDeg + t * (endDeg - startDeg);
      const a = (deg * Math.PI) / 180;
      const isMajor = i % 5 === 0;
      const rIn = isMajor ? rad * 0.80 : rad * 0.86;
      const rOut = rad * 0.93;
      ctx2d.strokeStyle = isMajor ? '#1F1B16' : '#574C3E';
      ctx2d.lineWidth = isMajor ? 3.5 : 1.8;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rIn, cy + Math.sin(a) * rIn);
      ctx2d.lineTo(cx + Math.cos(a) * rOut, cy + Math.sin(a) * rOut);
      ctx2d.stroke();

      if (isMajor) {
        const val = 960 + i * 2;
        const rTxt = rad * 0.69;
        ctx2d.save();
        ctx2d.translate(cx + Math.cos(a) * rTxt, cy + Math.sin(a) * rTxt);
        ctx2d.rotate(a + Math.PI * 0.5);
        ctx2d.fillStyle = '#231E18';
        ctx2d.font = 'bold 18px Georgia, serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(String(val), 0, 0, 48);
        ctx2d.restore();
      }
    }

    const labels = [
      { txt: 'STORMY', deg: -195, col: '#9B2C2C' },
      { txt: 'RAIN', deg: -145, col: '#2B4C7E' },
      { txt: 'CHANGE', deg: -90, col: '#231E18' },
      { txt: 'FAIR', deg: -35, col: '#2E6B42' },
      { txt: 'VERY DRY', deg: 15, col: '#8C5319' }
    ];
    for (const item of labels) {
      const a = (item.deg * Math.PI) / 180;
      const rLbl = rad * 0.54;
      ctx2d.save();
      ctx2d.translate(cx + Math.cos(a) * rLbl, cy + Math.sin(a) * rLbl);
      ctx2d.rotate(a + Math.PI * 0.5);
      ctx2d.fillStyle = item.col;
      ctx2d.font = 'bold 17px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(item.txt, 0, 0, 108);
      ctx2d.restore();
    }

    ctx2d.fillStyle = '#332B22';
    ctx2d.font = 'bold 16px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ANEROID', cx, cy + rad * 0.56, 150);
    ctx2d.font = '14px Georgia, serif';
    ctx2d.fillText('BAROMETER · hPa', cx, cy + rad * 0.67, 175);
  }, { width: 512, height: 512, roughness: 0.78, metalness: 0.04, clipCircle: true });

  mountSurfaceDecal('barometer_dial_face', dialPlate, matDialDecal, [L.rDial * 1.82, L.rDial * 1.82], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0038 * S,
    parent: animGroup
  });

  const capsuleProfile = [
    [0, 0],
    [L.rCapsule * 0.96, 0],
    [L.rCapsule, 0.0025 * S],
    [L.rCapsule * 0.84, 0.0042 * S],
    [L.rCapsule * 0.72, 0.0026 * S],
    [L.rCapsule * 0.56, 0.0048 * S],
    [L.rCapsule * 0.42, 0.0030 * S],
    [L.rCapsule * 0.24, 0.0052 * S],
    [0, 0.0056 * S]
  ];
  const capsuleGeo = bakeConvexEdgeHighlight(makeLatheProfile(capsuleProfile, segMain, null, 32));
  const capsuleMesh = markNamedPart(makeMesh('aneroid_capsule', capsuleGeo, matTrim));
  capsuleMesh.rotation.x = Math.PI * 0.5;
  capsuleMesh.position.set(0, L.drumCenterY, dialFrontZ + 0.0042 * S);
  animGroup.add(capsuleMesh);
  capsuleGeo.dispose();

  const bridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rCapsule * 2.15, 0.011 * S, 0.0045 * S, 0.0018 * S, 1, 2.5));
  const bridgeMesh = makeMesh('aneroid_bridge_bar', bridgeGeo, matIron);
  bridgeMesh.position.set(0, L.drumCenterY, dialFrontZ + 0.0085 * S);
  animGroup.add(bridgeMesh);
  bridgeGeo.dispose();

  const glowRingGeo = new THREE.TorusGeometry(L.rDial * 0.955, 0.0038 * S, 8, segMain);
  const glowRing = markNamedPart(makeMesh('dial_backlight_ring', glowRingGeo, matGlow, false));
  glowRing.position.set(0, L.drumCenterY, L.halfD - 0.0055 * S);
  animGroup.add(glowRing);
  glowRingGeo.dispose();

  const needlePivot = markNamedPart(mountPivotAtLocal('needle_pivot', animGroup, [0, L.drumCenterY, dialFrontZ + 0.0135 * S], {
    role: 'pressure_needle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-135, 135] }
  }));
  const needleOffset = makeOffsetGroup(needlePivot, 'needle_reading_offset', { rot: [0, 0, -0.42 + openAmount * 0.22] });

  const needleLen = L.rDial * 0.84;
  const needleTail = L.rDial * 0.26;
  const needlePts = [
    [-0.0055 * S, -needleTail],
    [0.0055 * S, -needleTail],
    [0.0075 * S, 0],
    [0.0022 * S, needleLen],
    [0, needleLen + 0.010 * S],
    [-0.0022 * S, needleLen],
    [-0.0075 * S, 0]
  ];
  const needleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(needlePts, 0.0026 * S, 0.0006 * S, { axis: 'z', bevelSegments: 1 }));
  const needleMesh = markNamedPart(makeMesh('barometer_main_needle', needleGeo, matIron));
  needleOffset.add(needleMesh);
  needleGeo.dispose();

  const tailRingGeo = new THREE.TorusGeometry(0.012 * S, 0.0026 * S, 6, 14);
  const tailRing = makeMesh('needle_counterweight', tailRingGeo, matIron);
  tailRing.position.set(0, -needleTail - 0.008 * S, 0);
  needleOffset.add(tailRing);
  tailRingGeo.dispose();

  const refHandPivot = markNamedPart(mountPivotAtLocal('ref_hand_pivot', animGroup, [0, L.drumCenterY, dialFrontZ + 0.0180 * S], {
    role: 'reference_pointer',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-180, 180] }
  }));
  const refHandOffset = makeOffsetGroup(refHandPivot, 'ref_hand_offset', { rot: [0, 0, -0.18] });
  const refPts = [
    [-0.0032 * S, -L.rDial * 0.14],
    [0.0032 * S, -L.rDial * 0.14],
    [0.0042 * S, 0],
    [0.0018 * S, L.rDial * 0.72],
    [0, L.rDial * 0.80],
    [-0.0018 * S, L.rDial * 0.72],
    [-0.0042 * S, 0]
  ];
  const refGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(refPts, 0.0022 * S, 0.0005 * S, { axis: 'z', bevelSegments: 1 }));
  const refMesh = markNamedPart(makeMesh('barometer_ref_hand', refGeo, matTrim));
  refHandOffset.add(refMesh);
  refGeo.dispose();

  const centerJewelGeo = new THREE.CylinderGeometry(0.0095 * S, 0.011 * S, 0.006 * S, segSmall);
  const centerJewel = makeMesh('needle_center_jewel', centerJewelGeo, matGlow, false);
  centerJewel.rotation.x = Math.PI * 0.5;
  centerJewel.position.set(0, L.drumCenterY, dialFrontZ + 0.0205 * S);
  animGroup.add(centerJewel);
  centerJewelGeo.dispose();

  const backBossProfile = [
    [0, 0],
    [L.rCase * 0.24, 0],
    [L.rCase * 0.21, 0.011 * S],
    [L.rCase * 0.14, 0.011 * S],
    [L.rCase * 0.14, 0.005 * S],
    [0, 0.005 * S]
  ];
  const backBossGeo = bakeConvexEdgeHighlight(makeLatheProfile(backBossProfile, segSmall, null, 36));
  const backBoss = markNamedPart(makeMesh('rear_calibration_boss', backBossGeo, matTrim));
  backBoss.rotation.x = -Math.PI * 0.5;
  backBoss.position.set(0, L.drumCenterY, -L.halfD + 0.002 * S);
  animGroup.add(backBoss);
  backBossGeo.dispose();

  const screwSlotGeo = makeRoundedBox(L.rCase * 0.16, 0.005 * S, 0.005 * S, 0.001 * S, 1, 2.2);
  const screwSlot = makeMesh('rear_calibration_screw', screwSlotGeo, matIron);
  screwSlot.position.set(0, L.drumCenterY, -L.halfD - 0.0065 * S);
  animGroup.add(screwSlot);
  screwSlotGeo.dispose();

  const rearRivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const rv = makeMesh(`rear_case_rivet_${i + 1}`, rearRivetGeo, matTrim);
    rv.position.set(Math.cos(a) * L.rCase * 0.72, L.drumCenterY + Math.sin(a) * L.rCase * 0.72, -L.halfD - 0.002 * S);
    animGroup.add(rv);
  }
  rearRivetGeo.dispose();

  const matBackDecal = makeCanvasDecal('mat_baro_back_plate', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#3B3022';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E6BD6A';
    ctx2d.font = 'bold 20px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CALIBRATED', cx, cy - 36, 160);
    ctx2d.font = '16px Georgia, serif';
    ctx2d.fillText('NO. 1884-MK2', cx, cy + 48, 160);
  }, { width: 256, height: 256, roughness: 0.34, metalness: 0.35, clipCircle: true });

  const rearPlateGeo = new THREE.CylinderGeometry(L.rCase * 0.56, L.rCase * 0.56, 0.004 * S, segSmall);
  const rearPlate = makeMesh('rear_inspection_plate', rearPlateGeo, matIron);
  rearPlate.rotation.x = Math.PI * 0.5;
  rearPlate.position.set(0, L.drumCenterY, -L.halfD - 0.0015 * S);
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  mountSurfaceDecal('rear_serial_decal', rearPlate, matBackDecal, [L.rCase * 0.98, L.rCase * 0.98], {
    face: '-z',
    shape: 'circle',
    surfaceOffset: 0.0038 * S,
    parent: animGroup
  });

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.0095 * S, 0.0095 * S, 0.018 * S, segSmall);
  for (const [kIdx, dy] of [[1, -0.020 * S], [2, 0.020 * S]]) {
    const kn = makeMesh(`bezel_hinge_base_${kIdx}`, hingeKnuckleGeo, matTrim);
    kn.position.set(L.hingeX, L.drumCenterY + dy, L.hingeZ);
    animGroup.add(kn);
  }
  const hingePinGeo = new THREE.CylinderGeometry(0.0045 * S, 0.0045 * S, 0.068 * S, 8);
  const hingePin = makeMesh('bezel_hinge_pin', hingePinGeo, matIron);
  hingePin.position.set(L.hingeX, L.drumCenterY, L.hingeZ);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  const catchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.036 * S, 0.020 * S, 0.004 * S, 1, 2.4));
  const catchLug = makeMesh('bezel_catch_lug', catchGeo, matTrim);
  catchLug.position.set(L.rCase * 1.035, L.drumCenterY, L.halfD - 0.008 * S);
  animGroup.add(catchLug);
  catchGeo.dispose();

  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.hingeX, L.drumCenterY, L.hingeZ], {
    role: 'bezel_door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.65, 0] });

  const midKnuckle = makeMesh('bezel_hinge_leaf', hingeKnuckleGeo, matBrass);
  midKnuckle.position.set(0, 0, 0);
  doorLOffset.add(midKnuckle);
  hingeKnuckleGeo.dispose();

  const bezelCenterX = -L.hingeX;
  const rBezIn = L.rDial * 0.945;
  const rBezOut = L.rCase * 1.045;
  const bezelProfile = [
    [rBezIn, 0.002 * S],
    [rBezOut, 0.002 * S],
    [rBezOut, 0.012 * S],
    [rBezOut * 0.965, 0.022 * S],
    [rBezIn * 1.03, 0.024 * S],
    [rBezIn, 0.018 * S],
    [rBezIn, 0.002 * S]
  ];
  const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile(bezelProfile, segMain, null, 36));
  const bezelMesh = markNamedPart(makeMesh('barometer_bezel_ring', bezelGeo, matTrim));
  bezelMesh.rotation.x = Math.PI * 0.5;
  bezelMesh.position.set(bezelCenterX, 0, 0);
  doorLOffset.add(bezelMesh);
  bezelGeo.dispose();

  const glassProfile = [
    [0, 0.025 * S],
    [rBezIn * 0.45, 0.0235 * S],
    [rBezIn * 0.80, 0.0195 * S],
    [rBezIn * 1.01, 0.0135 * S],
    [rBezIn * 1.01, 0.0105 * S],
    [rBezIn * 0.78, 0.0165 * S],
    [0, 0.0215 * S]
  ];
  const glassGeo = makeLatheProfile(glassProfile, segMain, null, 60);
  const glassMesh = markNamedPart(makeMesh('barometer_glass_lens', glassGeo, matGlass, false));
  glassMesh.rotation.x = Math.PI * 0.5;
  glassMesh.position.set(bezelCenterX, 0, 0);
  doorLOffset.add(glassMesh);
  glassGeo.dispose();

  const knobProfile = [
    [0, 0.020 * S],
    [0.011 * S, 0.020 * S],
    [0.0085 * S, 0.027 * S],
    [0.0135 * S, 0.030 * S],
    [0.0135 * S, 0.038 * S],
    [0.010 * S, 0.041 * S],
    [0, 0.041 * S]
  ];
  const knobGeo = bakeConvexEdgeHighlight(makeLatheProfile(knobProfile, segSmall, null, 34));
  const setKnob = markNamedPart(makeMesh('bezel_set_knob', knobGeo, matTrim));
  setKnob.rotation.x = Math.PI * 0.5;
  setKnob.position.set(bezelCenterX, 0, 0);
  doorLOffset.add(setKnob);
  knobGeo.dispose();

  const latchLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.024 * S, 0.016 * S, 0.004 * S, 1, 2.4));
  const latchLug = makeMesh('bezel_latch_lug', latchLugGeo, matBrass);
  latchLug.position.set(bezelCenterX + L.rCase * 1.035, 0, 0.010 * S);
  doorLOffset.add(latchLug);
  latchLugGeo.dispose();

  const thumbScrewGeo = new THREE.CylinderGeometry(0.0085 * S, 0.0085 * S, 0.018 * S, segSmall);
  const thumbScrew = makeMesh('bezel_thumb_screw', thumbScrewGeo, matTrim);
  thumbScrew.rotation.x = Math.PI * 0.5;
  thumbScrew.position.set(bezelCenterX + L.rCase * 1.045, 0, 0.022 * S);
  doorLOffset.add(thumbScrew);
  thumbScrewGeo.dispose();

  const crownBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.018 * S, 0.014 * S],
    [0.012 * S, 0.024 * S],
    [0.016 * S, 0.032 * S],
    [0, 0.036 * S]
  ], segSmall, null, 36));
  const crownBase = markNamedPart(makeMesh('barometer_top_finial', crownBaseGeo, matTrim));
  crownBase.position.set(0, L.drumCenterY + L.rCase * 0.96, 0);
  animGroup.add(crownBase);
  crownBaseGeo.dispose();

  const bailGeo = new THREE.TorusGeometry(0.024 * S, 0.0055 * S, 8, 18);
  const bailRing = makeMesh('barometer_suspension_ring', bailGeo, matTrim);
  bailRing.position.set(0, L.drumCenterY + L.rCase * 0.96 + 0.044 * S, 0);
  animGroup.add(bailRing);
  bailGeo.dispose();

  if (L.hasThermometerAndPlinth) {
    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.012 * S, {
      segments: 2, smoothness: roleProfile.smoothness, taper: 0.92, taperAnchor: 'bottom'
    }));
    const plinthMesh = markNamedPart(makeMesh('barometer_wood_plinth', plinthGeo, matWood));
    plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const plinthCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.86, 0.014 * S, L.plinthD * 0.84, 0.005 * S, 1, 2.6));
    const plinthCap = makeMesh('plinth_upper_tier', plinthCapGeo, matWood);
    plinthCap.position.set(0, L.footH + L.plinthH + 0.005 * S, 0);
    animGroup.add(plinthCap);
    plinthCapGeo.dispose();

    const footProfile = [
      [0, 0],
      [0.018 * S, 0],
      [0.024 * S, L.footH * 0.45],
      [0.020 * S, L.footH],
      [0, L.footH + 0.006 * S]
    ];
    const footGeo = bakeConvexEdgeHighlight(makeLatheProfile(footProfile, segSmall, null, 34));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`plinth_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTrim);
        foot.position.set(sx * (L.plinthW * 0.5 - 0.036 * S), 0, sz * (L.plinthD * 0.5 - 0.032 * S));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    for (const sx of [-1, 1]) {
      const yokePts = [
        [sx * (L.rCase * 0.64), L.footH + L.plinthH - 0.008 * S, 0],
        [sx * (L.rCase * 0.82), L.footH + L.plinthH + L.cradleGapY + L.rCase * 0.25, 0],
        [sx * (L.rCase * 0.96), L.drumCenterY - L.rCase * 0.22, 0],
        [sx * (L.rCase * 0.94), L.drumCenterY + L.rCase * 0.04, 0]
      ];
      const yokeGeo = bakeConvexEdgeHighlight(makeTaperedTube(yokePts, [0.015 * S, 0.013 * S, 0.012 * S, 0.011 * S], 14, 10));
      const yoke = markNamedPart(makeMesh(`brass_cradle_yoke_${sx > 0 ? 'l' : 'r'}`, yokeGeo, matBrass));
      animGroup.add(yoke);
      yokeGeo.dispose();

      const bossGeo = new THREE.CylinderGeometry(0.017 * S, 0.017 * S, 0.016 * S, segSmall);
      const boss = makeMesh(`cradle_trunnion_${sx > 0 ? 'l' : 'r'}`, bossGeo, matTrim);
      boss.rotation.z = Math.PI * 0.5;
      boss.position.set(sx * (L.rCase * 0.985), L.drumCenterY, 0);
      animGroup.add(boss);
      bossGeo.dispose();
    }

    const thermX = L.plinthW * 0.42;
    const thermBaseY = L.footH + L.plinthH + 0.006 * S;
    const thermH = L.rCase * 1.15;
    const thermBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, thermH, 0.010 * S, 0.004 * S, 1, 2.4));
    const thermBack = markNamedPart(makeMesh('side_thermometer_plate', thermBackGeo, matTrim));
    thermBack.position.set(thermX, thermBaseY + thermH * 0.5, 0.014 * S);
    animGroup.add(thermBack);
    thermBackGeo.dispose();

    const thermGlassGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0055 * S, thermH * 0.78, 10);
    const thermGlass = makeMesh('side_thermometer_tube', thermGlassGeo, matGlass, false);
    thermGlass.position.set(thermX, thermBaseY + thermH * 0.54, 0.022 * S);
    animGroup.add(thermGlass);
    thermGlassGeo.dispose();

    const spiritColGeo = new THREE.CylinderGeometry(0.0028 * S, 0.0028 * S, thermH * 0.46, 8);
    const spiritCol = makeMesh('side_thermometer_column', spiritColGeo, matSpirit);
    spiritCol.position.set(thermX, thermBaseY + thermH * 0.38, 0.022 * S);
    animGroup.add(spiritCol);
    spiritColGeo.dispose();

    const spiritBulbGeo = new THREE.SphereGeometry(0.0085 * S, 10, 8);
    const spiritBulb = makeMesh('side_thermometer_bulb', spiritBulbGeo, matSpirit);
    spiritBulb.position.set(thermX, thermBaseY + thermH * 0.14, 0.022 * S);
    animGroup.add(spiritBulb);
    spiritBulbGeo.dispose();

    makeStrutBetween('thermometer_brace_strut',
      [L.rCase * 0.90, L.drumCenterY - L.rCase * 0.20, 0.006 * S],
      [thermX - 0.012 * S, thermBaseY + thermH * 0.74, 0.014 * S],
      0.0055 * S, matBrass, { embed: 0.008 * S, parent: animGroup });

    const matPlaque = makeCanvasDecal('mat_baro_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#362717';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#E6BD6A';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(6, 6, w - 12, h - 12);
      ctx2d.fillStyle = '#F5D68E';
      ctx2d.font = 'bold 22px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('ROYAL OBSERVATORY · 1884', w * 0.5, h * 0.5, w - 28);
    }, { width: 256, height: 64, roughness: 0.30, metalness: 0.38 });

    mountSurfaceDecal('plinth_front_plaque', plinthMesh, matPlaque, [L.plinthW * 0.54, L.plinthH * 0.54], {
      face: '+z',
      surfaceOffset: 0.0042 * S,
      parent: animGroup
    });
  } else {
    const saddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.008 * S, 2, 2.6));
    const saddleBase = markNamedPart(makeMesh('bulkhead_rest_saddle', saddleGeo, matIron));
    saddleBase.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(saddleBase);
    saddleGeo.dispose();

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.028 * S, 0.014 * S, 0.005 * S, 1, 2.4));
    const screwGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) / 2 + Math.PI / 4;
      const lx = Math.cos(a) * L.rCase * 1.07;
      const ly = L.drumCenterY + Math.sin(a) * L.rCase * 1.07;
      const lug = makeMesh(`bulkhead_mount_lug_${i + 1}`, lugGeo, matBrass);
      lug.position.set(lx, ly, -L.halfD + 0.014 * S);
      lug.rotation.z = a;
      animGroup.add(lug);

      const sc = makeMesh(`bulkhead_lug_screw_${i + 1}`, screwGeo, matTrim);
      sc.position.set(lx, ly, -L.halfD + 0.022 * S);
      animGroup.add(sc);
    }
    lugGeo.dispose();
    screwGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [0, L.drumCenterY, dialFrontZ + 0.012 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.drumCenterY + L.rCase * 0.96 + 0.068 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_barometer_body',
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