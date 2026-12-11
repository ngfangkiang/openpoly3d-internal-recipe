// Asset: cast_iron_kettlebell | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'cast_iron_kettlebell',
  name: 'Cast Iron Kettlebell',
  pack: 'gym_fitness',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'gym_equipment', 'strength_training', 'customizable_colorway'],
  sceneTags: ['gym', 'fitness', 'kettlebell', 'cast_iron', 'weight', 'training', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    grip: 'Top arched handle bar for character hand grip or lifting attachment',
    base_dock: 'Bottom center rest anchor for gym racks or rubber floor mats'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'powder_iron',
      options: ['powder_iron', 'competition_red', 'tactical_olive']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    weightKg: {
      type: 'number',
      group: 'proportion',
      default: 16,
      min: 8,
      max: 32,
      step: 4
    },
    hasRubberBase: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasFloorMat: {
      type: 'boolean',
      group: 'structure',
      default: false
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
      max: 1.45,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: '16kg Powder Cast Iron',
      values: { colorway: 'powder_iron', accentColor: '', weightKg: 16, hasRubberBase: true, hasFloorMat: false, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: '8kg Raw Foundry Bell',
      values: { colorway: 'powder_iron', accentColor: '', weightKg: 8, hasRubberBase: false, hasFloorMat: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: '32kg Pro Gym Station',
      values: { colorway: 'competition_red', accentColor: '', weightKg: 32, hasRubberBase: true, hasFloorMat: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: '20kg Smart LED Bell',
      values: { colorway: 'powder_iron', accentColor: '#00E5FF', weightKg: 20, hasRubberBase: true, hasFloorMat: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: '24kg Tactical Mat Set',
      values: { colorway: 'tactical_olive', accentColor: '#FF9E2C', weightKg: 24, hasRubberBase: false, hasFloorMat: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'hex_rubber_dumbbell',
    'olympic_barbell_rack',
    'adjustable_weight_bench',
    'gym_chalk_stand'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['powder_iron', 'competition_red', 'tactical_olive'], 'powder_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const weightKg = Math.round(clamp(options.weightKg, 8, 32, 16) / 4) * 4;
  const hasRubberBase = options.hasRubberBase !== undefined ? Boolean(options.hasRubberBase) : true;
  const hasFloorMat = Boolean(options.hasFloorMat);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.45, 1.0);

  setAppliedOptions({
    colorway, accentColor, weightKg, hasRubberBase, hasFloorMat, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    powder_iron:     { iron: '#343A43', steel: '#B8C4D0', band: '#F2B83B', rubber: '#22262C', mat: '#2A2F38', glow: '#00E5FF' },
    competition_red: { iron: '#B5303E', steel: '#C8D2DC', band: '#FFF2A6', rubber: '#1F2329', mat: '#2C313A', glow: '#FF9E2C' },
    tactical_olive:  { iron: '#4A5643', steel: '#A8B2BA', band: '#E07A2F', rubber: '#262925', mat: '#323630', glow: '#56E39F' }
  };
  const pal = PALETTES[colorway] || PALETTES.powder_iron;
  const bandHex = resolveHex(accentColor, pal.band);
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const weightRatio = (weightKg - 8) / 24;
  const rBell = (0.088 + weightRatio * 0.042) * S;
  const rBase = rBell * 0.62;
  const matH = hasFloorMat ? 0.024 * S : 0;
  const bellBaseY = hasFloorMat ? matH - 0.002 * S : 0;
  const rubberFootH = hasRubberBase ? 0.014 * S : 0;
  const bellStartY = bellBaseY + rubberFootH;
  const bellCenterY = bellStartY + rBell * 0.78;
  const bellTopY = bellStartY + rBell * 1.76;
  const rHandle = (0.0165 + weightRatio * 0.0045) * S;
  const handleHalfW = rBell * 0.86;
  const handleWindowH = (0.082 + weightRatio * 0.016) * S;
  const handleTopY = bellTopY + handleWindowH;
  const rMedallion = rBell * 0.50;
  const matHalfW = rBell * 2.20;
  const smoothness = roleProfile.smoothness || 2.45;

  const L = strictLayout({
    S, weightKg, rBell, rBase, matH, bellBaseY, rubberFootH, bellStartY,
    bellCenterY, bellTopY, rHandle, handleHalfW, handleWindowH, handleTopY,
    rMedallion, matHalfW, smoothness
  });

  const matIron = makeMat('mat_kb_iron', 'primary_surface', {
    color: pal.iron, roughness: 0.54, metalness: 0.42, hdrMetalness: 0.72,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_kb_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
    microTexture: true, microKind: 'knurled_grip'
  });
  const matBand = makeMat('mat_kb_band', 'cloth_accent', {
    color: bandHex, roughness: 0.36, metalness: 0.10
  });
  const matRubber = makeMat('mat_kb_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matFloor = makeMat('mat_kb_floor_tile', 'secondary_trim', {
    color: pal.mat, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matChalk = makeMat('mat_kb_chalk', 'stone_mineral', {
    color: '#F2F4F7', roughness: 0.92, metalness: 0.0
  });
  const matGlow = makeMat('mat_kb_led', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.powder_iron;
    const bHex = rHex(applied.accentColor, p.band);
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_kb_iron) matByName.mat_kb_iron.color.set(p.iron);
    if (matByName.mat_kb_steel) matByName.mat_kb_steel.color.set(p.steel);
    if (matByName.mat_kb_band) matByName.mat_kb_band.color.set(bHex);
    if (matByName.mat_kb_rubber) matByName.mat_kb_rubber.color.set(p.rubber);
    if (matByName.mat_kb_floor_tile) matByName.mat_kb_floor_tile.color.set(p.mat);
    if (matByName.mat_kb_led) {
      matByName.mat_kb_led.color.set(gHex);
      setDayEmissive(matByName.mat_kb_led, gHex, 0.16);
      setNightEmissive(matByName.mat_kb_led, gHex, 1.45);
    }
  });

  const bellPairs = [
    [0, 0],
    [L.rBase * 0.95, 0],
    [L.rBase * 1.03, 0.010 * S]
  ];
  const bellSteps = 14;
  for (let i = 0; i <= bellSteps; i++) {
    const t = i / bellSteps;
    const ang = -0.84 + t * (1.28 - (-0.84));
    const rx = Math.cos(ang) * L.rBell;
    const ry = L.rBell * 0.78 + Math.sin(ang) * L.rBell;
    bellPairs.push([rx, ry]);
  }
  bellPairs.push([L.rBell * 0.16, L.rBell * 1.755], [0, L.rBell * 1.76]);
  const bellGeo = makeLatheProfile(bellPairs, 24);
  const bellMesh = markNamedPart(makeMesh('kb_body_bell', bellGeo, matIron));
  bellMesh.position.set(0, L.bellStartY, 0);
  animGroup.add(bellMesh);
  bellGeo.dispose();

  const baseRingGeo = makeLatheProfile([
    [0, 0],
    [L.rBase * 0.99, 0],
    [L.rBase * 1.06, 0.008 * S],
    [L.rBase * 1.02, 0.018 * S],
    [0, 0.018 * S]
  ], 20);
  const baseRingMesh = markNamedPart(makeMesh('kb_base_chamfer_ring', baseRingGeo, matSteel));
  baseRingMesh.position.set(0, L.bellStartY - 0.001 * S, 0);
  animGroup.add(baseRingMesh);
  baseRingGeo.dispose();

  const hornRootX = L.rBell * 0.56;
  const hornRootY = L.bellStartY + L.rBell * 1.36;
  const hornMidY = L.bellTopY + L.handleWindowH * 0.34;
  const hornShoulderY = L.handleTopY - L.rHandle * 0.85;
  const handlePts = [
    [-hornRootX, hornRootY, 0],
    [-L.handleHalfW * 0.86, L.bellTopY - 0.004 * S, 0],
    [-L.handleHalfW, hornMidY, 0],
    [-L.handleHalfW * 0.92, hornShoulderY, 0],
    [-L.handleHalfW * 0.48, L.handleTopY, 0],
    [0, L.handleTopY + 0.004 * S, 0],
    [L.handleHalfW * 0.48, L.handleTopY, 0],
    [L.handleHalfW * 0.92, hornShoulderY, 0],
    [L.handleHalfW, hornMidY, 0],
    [L.handleHalfW * 0.86, L.bellTopY - 0.004 * S, 0],
    [hornRootX, hornRootY, 0]
  ];
  const handleRadii = [
    L.rHandle * 1.28, L.rHandle * 1.12, L.rHandle * 1.04, L.rHandle * 1.02,
    L.rHandle * 1.00, L.rHandle * 1.02, L.rHandle * 1.00, L.rHandle * 1.02,
    L.rHandle * 1.04, L.rHandle * 1.12, L.rHandle * 1.28
  ];
  const handleGeo = makeTaperedTube(handlePts, handleRadii, 36, 12, { capEnds: true });
  const handleMesh = markNamedPart(makeMesh('kb_handle_arch', handleGeo, matIron));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  const gripLen = L.handleHalfW * 0.92;
  const gripGeo = makeLatheProfile([
    [0, -gripLen * 0.5],
    [L.rHandle * 1.04, -gripLen * 0.5],
    [L.rHandle * 1.11, -gripLen * 0.44],
    [L.rHandle * 1.11, gripLen * 0.44],
    [L.rHandle * 1.04, gripLen * 0.5],
    [0, gripLen * 0.5]
  ], 14);
  const gripMesh = markNamedPart(makeMesh('kb_grip_knurl_sleeve', gripGeo, matSteel));
  gripMesh.rotation.z = Math.PI * 0.5;
  gripMesh.position.set(0, L.handleTopY + 0.002 * S, 0);
  animGroup.add(gripMesh);
  gripGeo.dispose();

  const gripCapGeo = new THREE.TorusGeometry(L.rHandle * 1.10, 0.0042 * S, 8, 16);
  const filletGeo = makeLatheProfile([
    [0, 0],
    [L.rHandle * 1.56, 0],
    [L.rHandle * 1.48, 0.010 * S],
    [L.rHandle * 1.24, 0.028 * S],
    [0, 0.028 * S]
  ], 14);
  const bandRingGeo = new THREE.TorusGeometry(L.rHandle * 1.12, 0.0055 * S, 8, 16);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';

    const cap = makeMesh(`kb_grip_endcap_${tag}`, gripCapGeo, matBand);
    cap.rotation.y = Math.PI * 0.5;
    cap.position.set(sgn * (gripLen * 0.48), L.handleTopY + 0.001 * S, 0);
    animGroup.add(cap);

    const fillet = markNamedPart(makeMesh(`kb_horn_fillet_${tag}`, filletGeo, matIron));
    fillet.position.set(sgn * (L.rBell * 0.64), L.bellStartY + L.rBell * 1.44, 0);
    fillet.rotation.z = -sgn * 0.44;
    animGroup.add(fillet);

    const bandRing = markNamedPart(makeMesh(`kb_color_band_${tag}`, bandRingGeo, matBand));
    bandRing.position.set(sgn * (L.handleHalfW * 0.94), L.bellTopY + L.handleWindowH * 0.14, 0);
    bandRing.rotation.set(Math.PI * 0.5, 0, -sgn * 0.28);
    animGroup.add(bandRing);

    const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.rBell * 0.62, L.rBell * 0.34, 0.007 * S, 2, L.smoothness));
    const sideRib = makeMesh(`kb_side_rib_${tag}`, sideRibGeo, matIron);
    sideRib.position.set(sgn * (L.rBell * 0.94), L.bellCenterY + 0.004 * S, 0);
    animGroup.add(sideRib);
    sideRibGeo.dispose();
  }
  gripCapGeo.dispose(); filletGeo.dispose(); bandRingGeo.dispose();

  const ridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rBell * 0.72, 0.016 * S, 0.020 * S, 0.006 * S, 2, L.smoothness));
  for (const [sz, tag] of [[1, 'f'], [-1, 'b']]) {
    const ridge = makeMesh(`kb_shoulder_ridge_${tag}`, ridgeGeo, matIron);
    ridge.position.set(0, L.bellTopY - 0.004 * S, sz * (L.rBell * 0.20));
    animGroup.add(ridge);
  }
  ridgeGeo.dispose();

  const smartBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.020 * S, 0.026 * S, 0.006 * S, 2, L.smoothness));
  const smartBezel = markNamedPart(makeMesh('kb_smart_collar_bezel', smartBezelGeo, matSteel));
  smartBezel.position.set(0, L.bellTopY + 0.003 * S, 0);
  animGroup.add(smartBezel);
  smartBezelGeo.dispose();

  const smartLedGeo = makeRoundedBox(0.036 * S, 0.008 * S, 0.012 * S, 0.003 * S, 1, 2.4);
  const smartLed = markNamedPart(makeMesh('kb_smart_led_core', smartLedGeo, matGlow, false));
  smartLed.position.set(0, L.bellTopY + 0.013 * S, 0);
  animGroup.add(smartLed);
  smartLedGeo.dispose();

  const medallionGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rMedallion * 1.06, 0],
    [L.rMedallion * 1.02, 0.014 * S],
    [L.rMedallion * 0.94, 0.022 * S],
    [0, 0.022 * S]
  ], 20));
  const frontMedallion = markNamedPart(makeMesh('kb_front_medallion_frame', medallionGeo, matIron));
  frontMedallion.rotation.x = Math.PI * 0.5;
  frontMedallion.position.set(0, L.bellCenterY, L.rBell - 0.012 * S);
  animGroup.add(frontMedallion);

  const rearMedallion = markNamedPart(makeMesh('kb_rear_medallion_frame', medallionGeo, matIron));
  rearMedallion.rotation.x = -Math.PI * 0.5;
  rearMedallion.position.set(0, L.bellCenterY, -(L.rBell - 0.012 * S));
  animGroup.add(rearMedallion);
  medallionGeo.dispose();

  const weightLb = Math.round(L.weightKg * 2.2046);
  const matFrontDecal = makeCanvasDecal('mat_kb_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242930';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = bandHex;
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 88px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(`${L.weightKg}`, w * 0.5, h * 0.42, w * 0.68);
    ctx2d.fillStyle = bandHex;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText(`KG · ${weightLb} LB`, w * 0.5, h * 0.72, w * 0.66);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.25 });

  const decalDiam = L.rMedallion * 1.66;
  mountSurfaceDecal('kb_front_weight_decal', frontMedallion, matFrontDecal, [decalDiam, decalDiam], {
    face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const matRearDecal = makeCanvasDecal('mat_kb_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242930';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9AA6B4';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#DCE4EC';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAST IRON', w * 0.5, h * 0.40, w * 0.68);
    ctx2d.fillStyle = bandHex;
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('PRO GRADE', w * 0.5, h * 0.64, w * 0.64);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.46, metalness: 0.22 });

  mountSurfaceDecal('kb_rear_spec_decal', rearMedallion, matRearDecal, [decalDiam, decalDiam], {
    face: '-z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const boltGeo = new THREE.SphereGeometry(0.0068 * S, 8, 6);
  for (const [bIdx, sx, sz] of [[1, -1, 1], [2, 1, 1], [3, -1, -1], [4, 1, -1]]) {
    const bolt = makeMesh(`kb_casting_bolt_${bIdx}`, boltGeo, matSteel);
    bolt.position.set(sx * (L.rMedallion * 0.88), L.bellCenterY + L.rMedallion * 0.52, sz * (L.rBell * 0.88));
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  if (hasRubberBase) {
    const skirtPairs = [
      [0, 0],
      [L.rBase + 0.012 * S, 0],
      [L.rBase + 0.018 * S, 0.008 * S]
    ];
    for (let i = 0; i <= 6; i++) {
      const t = i / 6;
      const ang = -0.82 + t * (-0.28 - (-0.82));
      const rx = Math.cos(ang) * L.rBell + 0.011 * S;
      const ry = L.rubberFootH + L.rBell * 0.78 + Math.sin(ang) * L.rBell;
      skirtPairs.push([rx, ry]);
    }
    const topSkirtY = L.rubberFootH + L.rBell * 0.78 + Math.sin(-0.28) * L.rBell;
    skirtPairs.push([Math.cos(-0.28) * L.rBell - 0.010 * S, topSkirtY + 0.004 * S], [0, topSkirtY + 0.004 * S]);
    const skirtGeo = makeLatheProfile(skirtPairs, 24);
    const skirtMesh = markNamedPart(makeMesh('kb_rubber_skirt', skirtGeo, matRubber));
    skirtMesh.position.set(0, L.bellBaseY, 0);
    animGroup.add(skirtMesh);
    skirtGeo.dispose();

    const clampR = Math.cos(-0.28) * L.rBell + 0.011 * S;
    const clampGeo = new THREE.TorusGeometry(clampR, 0.0055 * S, 8, 24);
    const clampMesh = makeMesh('kb_rubber_clamp_ring', clampGeo, matBand);
    clampMesh.rotation.x = Math.PI * 0.5;
    clampMesh.position.set(0, L.bellBaseY + topSkirtY - 0.003 * S, 0);
    animGroup.add(clampMesh);
    clampGeo.dispose();

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.032 * S, 0.016 * S, 0.004 * S, 1, 2.5));
    const lugR = Math.cos(-0.56) * L.rBell + 0.012 * S;
    const lugY = L.bellBaseY + L.rubberFootH + L.rBell * 0.78 + Math.sin(-0.56) * L.rBell;
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
      const lug = makeMesh(`kb_rubber_lug_${i + 1}`, lugGeo, matRubber);
      lug.position.set(Math.cos(a) * lugR, lugY, Math.sin(a) * lugR);
      lug.rotation.y = -a;
      animGroup.add(lug);
    }
    lugGeo.dispose();
  }

  if (hasFloorMat) {
    const matTileGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.matHalfW * 2, L.matH, L.matHalfW * 2, 0.006 * S, 2, L.smoothness));
    const matTile = markNamedPart(makeMesh('kb_gym_mat_tile', matTileGeo, matFloor));
    matTile.position.set(0, L.matH * 0.5, 0);
    animGroup.add(matTile);
    matTileGeo.dispose();

    const trimLongGeo = makeRoundedBox(L.matHalfW * 1.35, L.matH * 0.72, 0.014 * S, 0.003 * S, 1, 2.5);
    const trimSideGeo = makeRoundedBox(0.014 * S, L.matH * 0.72, L.matHalfW * 1.35, 0.003 * S, 1, 2.5);
    for (const [sz, tag] of [[1, 'f'], [-1, 'b']]) {
      const tEdge = makeMesh(`kb_gym_mat_trim_${tag}`, trimLongGeo, matBand);
      tEdge.position.set(0, L.matH * 0.36, sz * (L.matHalfW + 0.005 * S));
      animGroup.add(tEdge);
    }
    for (const [sx, tag] of [[1, 'l'], [-1, 'r']]) {
      const tEdge = makeMesh(`kb_gym_mat_trim_${tag}`, trimSideGeo, matBand);
      tEdge.position.set(sx * (L.matHalfW + 0.005 * S), L.matH * 0.36, 0);
      animGroup.add(tEdge);
    }
    trimLongGeo.dispose(); trimSideGeo.dispose();

    const chalkW = 0.072 * S;
    const chalkH = 0.042 * S;
    const chalkGeo = makeRoundedBox(chalkW, chalkH, chalkW, 0.008 * S, 2, 2.2);
    const chalkMesh = markNamedPart(makeMesh('kb_chalk_block', chalkGeo, matChalk));
    chalkMesh.position.set(L.matHalfW - 0.068 * S, L.matH + chalkH * 0.5 - 0.002 * S, L.matHalfW - 0.068 * S);
    chalkMesh.rotation.y = 0.24 + (rand() - 0.5) * 0.08;
    animGroup.add(chalkMesh);
    chalkGeo.dispose();
  }

  addSocket('grip', animGroup, [0, L.handleTopY + 0.002 * S, 0], [0, 0, 0], {
    provides: 'prop_small',
    accepts: ['vfx_status']
  });
  addSocket('base_dock', animGroup, [0, 0, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_kettlebell_body',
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