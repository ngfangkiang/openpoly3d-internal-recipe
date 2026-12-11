// Asset: chalk_wax_tin | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Artisan hinged chalk wax tin with sculpted beeswax cavity, brass clasp, and optional brush & oak caddy tray.

export const meta = {
  id: 'chalk_wax_tin',
  name: 'Artisan Chalk Wax Tin',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'crafting_supply', 'customizable_colorway'],
  sceneTags: ['crafting', 'chalk_wax', 'wax', 'tin', 'artisan', 'workshop', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the chalk wax tin cavity above the sculpted wax surface',
    top_stack: 'Top center of the tin lid for stacking small craft props or tools',
    slot_1: 'Workshop tray side slot for wax brush, spatula, or buffing cloth'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clear_beeswax',
      options: ['clear_beeswax', 'dark_antique', 'white_liming']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tinDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.34,
      max: 0.56,
      step: 0.02
    },
    hasBrushAndTray: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Clear Beeswax Caddy',
      values: { colorway: 'clear_beeswax', accentColor: '', tinDiameter: 0.44, hasBrushAndTray: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Liming Tin',
      values: { colorway: 'white_liming', accentColor: '', tinDiameter: 0.34, hasBrushAndTray: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Master Antique Wax Kit',
      values: { colorway: 'dark_antique', accentColor: '', tinDiameter: 0.56, hasBrushAndTray: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Workshop Amber Glow',
      values: { colorway: 'clear_beeswax', accentColor: '#FF9E2C', tinDiameter: 0.46, hasBrushAndTray: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Liming Tin',
      values: { colorway: 'white_liming', accentColor: '#00E5FF', tinDiameter: 0.50, hasBrushAndTray: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'chalk_paint_jar',
    'wooden_sanding_block',
    'artisan_paint_roller',
    'workshop_craft_apron'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeBeveledExtrude, makeTaperedTube, makeSmoothBlob, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clear_beeswax', 'dark_antique', 'white_liming'], 'clear_beeswax');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tinDiameter = clamp(options.tinDiameter, 0.34, 0.56, 0.44);
  const hasBrushAndTray = options.hasBrushAndTray !== undefined ? Boolean(options.hasBrushAndTray) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, tinDiameter, hasBrushAndTray, openAmount, nightMode, scale: scaleVal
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
    clear_beeswax: {
      tin: '#E8DFCA',
      brass: '#D4A24C',
      iron: '#454C56',
      wax: '#F6E7BE',
      wood: '#9C6B3F',
      cloth: '#C96A52',
      bristle: '#D8C5A0',
      seal: '#FF9E2C',
      labelBg: '#FFF6E5',
      labelInk: '#4A3520'
    },
    dark_antique: {
      tin: '#4E5B55',
      brass: '#C9963E',
      iron: '#343A42',
      wax: '#6D4C34',
      wood: '#6E4726',
      cloth: '#D8C8AE',
      bristle: '#B89E78',
      seal: '#E85D4A',
      labelBg: '#EFE4CE',
      labelInk: '#3A281A'
    },
    white_liming: {
      tin: '#8CA3B0',
      brass: '#D8B064',
      iron: '#46505A',
      wax: '#F2F5F7',
      wood: '#A97B4F',
      cloth: '#4F778D',
      bristle: '#E6DEC8',
      seal: '#00E5FF',
      labelBg: '#F8FAFC',
      labelInk: '#2D414E'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.clear_beeswax;
  const sealHex = resolveHex(accentColor, pal.seal);

  const S = scaleVal;
  const rTin = tinDiameter * 0.5 * S;
  const tinH = 0.27 * S;
  const wallThick = 0.022 * S;
  const footH = hasBrushAndTray ? 0.0 : 0.014 * S;
  const trayH = hasBrushAndTray ? 0.036 * S : 0.0;
  const trayRecess = hasBrushAndTray ? 0.014 * S : 0.0;
  const trayBorder = 0.024 * S;
  const trayFloorY = trayH - trayRecess;
  const tinBaseY = hasBrushAndTray ? (trayFloorY - 0.003 * S) : footH;
  const rLid = rTin + 0.009 * S;
  const lidH = 0.064 * S;
  const lidFlatCapDia = rLid * 1.48;
  const lidHingeY = tinBaseY + tinH;
  const lidHingeZ = -rTin - 0.008 * S;
  const rBrushHead = 0.040 * S;
  const brushLen = 0.28 * S;
  const clothW = 0.105 * S;
  const clothD = 0.145 * S;
  const clothH = 0.030 * S;
  const tinCenterX = hasBrushAndTray ? -0.105 * S : 0.0;
  const brushX = tinCenterX + rTin + rBrushHead + 0.032 * S;
  const clothX = brushX + rBrushHead + clothW * 0.5 + 0.024 * S;
  const trayLeft = tinCenterX - rTin - 0.048 * S;
  const trayRight = clothX + clothW * 0.5 + 0.046 * S;
  const trayW = hasBrushAndTray ? (trayRight - trayLeft) : rTin * 2.1;
  const trayCenterX = hasBrushAndTray ? (trayLeft + trayRight) * 0.5 : 0.0;
  const trayD = rTin * 2.0 + 0.12 * S;

  const L = strictLayout({
    S, rTin, tinH, wallThick, footH, trayH, trayRecess, trayBorder, trayFloorY,
    tinBaseY, rLid, lidH, lidFlatCapDia, lidHingeY, lidHingeZ,
    rBrushHead, brushLen, clothW, clothD, clothH,
    tinCenterX, brushX, clothX, trayW, trayCenterX, trayD
  });

  const matTin = makeMat('mat_chalk_tin', 'primary_surface', {
    color: pal.tin,
    roughness: 0.36,
    metalness: 0.36,
    hdrMetalness: 0.72,
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_chalk_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_chalk_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.34,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matWax = makeMat('mat_chalk_wax', 'secondary_trim', {
    color: pal.wax,
    roughness: 0.46,
    metalness: 0.02,
    clearcoat: 0.28,
    clearcoatRoughness: 0.36
  });
  const matWood = makeMat('mat_chalk_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matCloth = makeMat('mat_chalk_cloth', 'cloth_accent', {
    color: pal.cloth,
    roughness: 0.86,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matBristle = makeMat('mat_chalk_bristle', 'cloth_accent', {
    color: pal.bristle,
    roughness: 0.88,
    metalness: 0.0,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matSealGem = makeMat('mat_chalk_seal_gem', 'emissive_core', {
    color: sealHex,
    roughness: 0.12,
    metalness: 0.14,
    emissive: sealHex,
    emissiveIntensity: nightMode ? 1.32 : 0.16,
    dayEmissive: sealHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: sealHex,
    nightEmissiveIntensity: 1.32,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clear_beeswax;
    const sHex = rHex(applied.accentColor, p.seal);
    if (matByName.mat_chalk_tin) matByName.mat_chalk_tin.color.set(p.tin);
    if (matByName.mat_chalk_brass) matByName.mat_chalk_brass.color.set(p.brass);
    if (matByName.mat_chalk_iron) matByName.mat_chalk_iron.color.set(p.iron);
    if (matByName.mat_chalk_wax) matByName.mat_chalk_wax.color.set(p.wax);
    if (matByName.mat_chalk_wood) matByName.mat_chalk_wood.color.set(p.wood);
    if (matByName.mat_chalk_cloth) matByName.mat_chalk_cloth.color.set(p.cloth);
    if (matByName.mat_chalk_bristle) matByName.mat_chalk_bristle.color.set(p.bristle);
    if (matByName.mat_chalk_seal_gem) {
      matByName.mat_chalk_seal_gem.color.set(sHex);
      setDayEmissive(matByName.mat_chalk_seal_gem, sHex, 0.16);
      setNightEmissive(matByName.mat_chalk_seal_gem, sHex, 1.32);
    }
  });

  const tinInnerR = L.rTin - L.wallThick;
  const tinProfile = [
    [0, 0],
    [L.rTin * 0.90, 0],
    [L.rTin * 0.96, 0.010 * S],
    [L.rTin * 0.99, 0.026 * S],
    [L.rTin, L.tinH * 0.18],
    [L.rTin * 1.01, L.tinH * 0.86],
    [L.rTin + 0.008 * S, L.tinH * 0.94],
    [L.rTin + 0.004 * S, L.tinH],
    [tinInnerR, L.tinH],
    [tinInnerR, L.tinH * 0.24],
    [0, L.tinH * 0.24]
  ];
  const tinGeo = makeLatheProfile(tinProfile, 28, null, 38);
  const tinMesh = markNamedPart(makeMesh('chalk_wax_tin_body', tinGeo, matTin));
  tinMesh.position.set(L.tinCenterX, L.tinBaseY, 0);
  tinMesh.userData.aoOccluder = false;
  animGroup.add(tinMesh);
  tinGeo.dispose();

  const rimBotGeo = new THREE.TorusGeometry(L.rTin + 0.002 * S, 0.0085 * S, 8, 28);
  const rimBot = makeMesh('tin_rim_bottom', rimBotGeo, matBrass);
  rimBot.rotation.x = Math.PI * 0.5;
  rimBot.position.set(L.tinCenterX, L.tinBaseY + 0.020 * S, 0);
  animGroup.add(rimBot);
  rimBotGeo.dispose();

  const rimTopGeo = new THREE.TorusGeometry(L.rTin + 0.005 * S, 0.009 * S, 8, 28);
  const rimTop = makeMesh('tin_rim_top', rimTopGeo, matBrass);
  rimTop.rotation.x = Math.PI * 0.5;
  rimTop.position.set(L.tinCenterX, L.tinBaseY + L.tinH - 0.012 * S, 0);
  animGroup.add(rimTop);
  rimTopGeo.dispose();

  const earGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.044 * S, 0.056 * S, 0.008 * S, 2, 2.4));
  for (const [eIdx, sx] of [[-1, -1], [1, 1]].entries()) {
    const ear = makeMesh(`tin_side_ear_${eIdx === 0 ? 'r' : 'l'}`, earGeo, matBrass);
    ear.position.set(L.tinCenterX + sx[0] * (L.rTin + 0.005 * S), L.tinBaseY + L.tinH * 0.54, 0);
    animGroup.add(ear);
  }
  earGeo.dispose();

  const rWax = tinInnerR + 0.005 * S;
  const waxTopY = L.tinH * 0.80;
  const waxProfile = [
    [0, L.tinH * 0.22],
    [rWax, L.tinH * 0.22],
    [rWax, waxTopY],
    [rWax * 0.84, waxTopY + 0.008 * S],
    [rWax * 0.52, waxTopY - 0.010 * S],
    [rWax * 0.22, waxTopY - 0.022 * S],
    [0, waxTopY - 0.026 * S]
  ];
  const waxGeo = makeLatheProfile(waxProfile, 24, null, 45);
  const waxMesh = markNamedPart(makeMesh('chalk_wax_fill', waxGeo, matWax));
  waxMesh.position.set(L.tinCenterX, L.tinBaseY, 0);
  animGroup.add(waxMesh);
  waxGeo.dispose();

  const swirlPts = [];
  for (let i = 0; i <= 14; i++) {
    const t = i / 14;
    const ang = t * Math.PI * 2.25;
    const rad = rWax * (0.18 + 0.62 * t);
    swirlPts.push([
      L.tinCenterX + Math.cos(ang) * rad,
      L.tinBaseY + waxTopY - 0.018 * S + t * 0.022 * S,
      Math.sin(ang) * rad
    ]);
  }
  const swirlGeo = makeTaperedTube(swirlPts, [0.006 * S, 0.013 * S, 0.007 * S], 16, 8, { profile: 'round' });
  const swirlMesh = makeMesh('chalk_wax_swirl', swirlGeo, matWax);
  animGroup.add(swirlMesh);
  swirlGeo.dispose();

  const curlGeo = makeSmoothBlob(0.020 * S, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 2.6, scaleX: 1.35, scaleY: 0.62, scaleZ: 0.95, seed: 11 });
  for (const [ci, cx, cz] of [[1, -0.042, 0.036], [2, 0.048, -0.028]]) {
    const curl = makeMesh(`chalk_wax_curl_${ci}`, curlGeo, matWax);
    curl.position.set(L.tinCenterX + cx * S, L.tinBaseY + waxTopY - 0.004 * S, cz * S);
    curl.rotation.set(0.15 * ci, 0.9 * ci, -0.1 * ci);
    animGroup.add(curl);
  }
  curlGeo.dispose();

  const claspPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.042 * S, 0.036 * S], [0.042 * S, 0.036 * S], [0.034 * S, -0.042 * S], [0, -0.056 * S], [-0.034 * S, -0.042 * S]],
    0.018 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }
  ));
  const claspPlate = markNamedPart(makeMesh('tin_clasp_plate', claspPlateGeo, matBrass));
  claspPlate.position.set(L.tinCenterX, L.lidHingeY - 0.034 * S, L.rTin + 0.004 * S);
  animGroup.add(claspPlate);
  claspPlateGeo.dispose();

  const bailPts = [
    [-0.026 * S, 0.018 * S, 0],
    [-0.028 * S, -0.022 * S, 0.010 * S],
    [0, -0.032 * S, 0.014 * S],
    [0.028 * S, -0.022 * S, 0.010 * S],
    [0.026 * S, 0.018 * S, 0]
  ];
  const bailGeo = makeTaperedTube(bailPts, 0.0055 * S, 10, 6, { profile: 'round' });
  const bailMesh = makeMesh('tin_clasp_bail', bailGeo, matIron);
  bailMesh.position.set(L.tinCenterX, L.lidHingeY - 0.030 * S, L.rTin + 0.014 * S);
  animGroup.add(bailMesh);
  bailGeo.dispose();

  const sealGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.017 * S, 0)));
  const sealGem = markNamedPart(makeMesh('tin_clasp_seal_gem', sealGemGeo, matSealGem, false));
  sealGem.position.set(L.tinCenterX, L.lidHingeY - 0.036 * S, L.rTin + 0.018 * S);
  animGroup.add(sealGem);
  sealGemGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const cr = makeMesh(`clasp_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matIron);
    cr.position.set(L.tinCenterX + sx * 0.025 * S, L.lidHingeY - 0.016 * S, L.rTin + 0.014 * S);
    animGroup.add(cr);
  }

  const hingeBotGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.056 * S, 0.016 * S, 0.005 * S, 2, 2.4));
  const hingeBot = markNamedPart(makeMesh('tin_hinge_leaf_bot', hingeBotGeo, matBrass));
  hingeBot.position.set(L.tinCenterX, L.lidHingeY - 0.028 * S, L.lidHingeZ + 0.004 * S);
  animGroup.add(hingeBot);
  hingeBotGeo.dispose();

  const hingePinGeo = new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.098 * S, 8);
  const hingePin = makeMesh('tin_hinge_pin', hingePinGeo, matIron);
  hingePin.rotation.z = Math.PI * 0.5;
  hingePin.position.set(L.tinCenterX, L.lidHingeY, L.lidHingeZ);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  for (const sx of [-1, 1]) {
    const hr = makeMesh(`hinge_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matIron);
    hr.position.set(L.tinCenterX + sx * 0.028 * S, L.lidHingeY - 0.032 * S, L.lidHingeZ - 0.004 * S);
    animGroup.add(hr);
  }

  const matFrontLabel = makeCanvasDecal('mat_chalk_front_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.labelBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.strokeStyle = pal.labelInk;
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(15, 15, w - 30, h - 30);
    ctx2d.fillStyle = pal.labelInk;
    ctx2d.textAlign = 'center';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.fillText('CHALK WAX', w * 0.5, h * 0.48, w - 44);
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillStyle = pal.brass;
    ctx2d.fillText('ARTISAN MATTE FINISH', w * 0.5, h * 0.74, w - 48);
  }, { width: 256, height: 128, roughness: 0.62, metalness: 0.04 });

  mountSurfaceDecal('tin_front_label_decal', tinMesh, matFrontLabel, [L.rTin * 1.12, L.tinH * 0.46], {
    face: '+z',
    offsetUV: [0, -0.024 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matRearBatch = makeCanvasDecal('mat_chalk_rear_batch', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.labelBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.labelInk;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = pal.labelInk;
    ctx2d.textAlign = 'center';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('LOT 04 · 400ML', w * 0.5, h * 0.44, w - 24);
    ctx2d.font = '14px sans-serif';
    ctx2d.fillText('BUFF SOFTLY', w * 0.5, h * 0.72, w - 24);
  }, { width: 128, height: 96, roughness: 0.68, metalness: 0.02 });

  mountSurfaceDecal('tin_rear_batch_decal', tinMesh, matRearBatch, [L.rTin * 0.72, L.tinH * 0.34], {
    face: '-z',
    offsetUV: [0, -0.032 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.tinCenterX, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidCenterZ = -L.lidHingeZ;
  const lidInnerR = L.rTin + 0.001 * S;
  const lidProfile = [
    [0, L.lidH - 0.016 * S],
    [lidInnerR * 0.88, L.lidH - 0.016 * S],
    [lidInnerR, 0.004 * S],
    [L.rLid, 0.0],
    [L.rLid + 0.005 * S, 0.014 * S],
    [L.rLid, L.lidH * 0.64],
    [L.rLid * 0.88, L.lidH * 0.92],
    [L.lidFlatCapDia * 0.5, L.lidH],
    [0, L.lidH]
  ];
  const lidGeo = makeLatheProfile(lidProfile, 28, null, 38);
  const lidMesh = markNamedPart(makeMesh('chalk_wax_lid', lidGeo, matTin));
  lidMesh.position.set(0, -0.006 * S, lidCenterZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidBeadGeo = new THREE.TorusGeometry(L.rLid + 0.002 * S, 0.0075 * S, 8, 28);
  const lidBead = makeMesh('lid_rim_bead', lidBeadGeo, matBrass);
  lidBead.rotation.x = Math.PI * 0.5;
  lidBead.position.set(0, 0.008 * S, lidCenterZ);
  lidOffset.add(lidBead);
  lidBeadGeo.dispose();

  const lidTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.022 * S, 0.036 * S, 0.006 * S, 2, 2.4));
  const lidTab = markNamedPart(makeMesh('lid_front_tab', lidTabGeo, matBrass));
  lidTab.position.set(0, 0.014 * S, lidCenterZ + L.rLid + 0.008 * S);
  lidOffset.add(lidTab);
  lidTabGeo.dispose();

  const tabRivet = makeMesh('lid_tab_rivet', rivetGeo, matIron);
  tabRivet.position.set(0, 0.026 * S, lidCenterZ + L.rLid + 0.012 * S);
  lidOffset.add(tabRivet);

  const lidHingeTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.034 * S, 0.018 * S, 0.005 * S, 2, 2.4));
  const lidHingeTop = makeMesh('lid_hinge_leaf_top', lidHingeTopGeo, matBrass);
  lidHingeTop.position.set(0, 0.016 * S, 0.004 * S);
  lidOffset.add(lidHingeTop);
  lidHingeTopGeo.dispose();

  const matLidMedallion = makeCanvasDecal('mat_chalk_lid_medallion', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.48;
    ctx2d.fillStyle = pal.labelBg;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter - 10, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = pal.labelInk;
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter - 24, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = pal.labelInk;
    ctx2d.textAlign = 'center';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.fillText('CHALK', cx, cy - 12, w * 0.64);
    ctx2d.fillText('WAX', cx, cy + 20, w * 0.64);
    ctx2d.fillStyle = pal.brass;
    ctx2d.font = 'bold 15px sans-serif';
    ctx2d.fillText('100% BEESWAX', cx, cy + 52, w * 0.60);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.56, metalness: 0.06 });

  const medallionDia = L.lidFlatCapDia * 0.86;
  mountSurfaceDecal('lid_top_medallion_decal', lidMesh, matLidMedallion, [medallionDia, medallionDia], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  if (hasBrushAndTray) {
    const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, L.trayBorder, L.trayRecess, 0.008 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('workshop_caddy_tray', trayGeo, matWood));
    trayMesh.position.set(L.trayCenterX, L.trayH * 0.5, 0);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, L.trayH + 0.004 * S, 0.036 * S, 0.006 * S, 2, 2.5));
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const corner = makeMesh(`tray_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matBrass);
        corner.position.set(L.trayCenterX + sx * (L.trayW * 0.5 - 0.012 * S), L.trayH * 0.5, sz * (L.trayD * 0.5 - 0.012 * S));
        animGroup.add(corner);

        const cr = makeMesh(`tray_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matIron);
        cr.position.set(L.trayCenterX + sx * (L.trayW * 0.5 - 0.012 * S), L.trayH + 0.003 * S, sz * (L.trayD * 0.5 - 0.012 * S));
        animGroup.add(cr);
      }
    }
    cornerGeo.dispose();

    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.024 * S, 0.022 * S, 0.005 * S, 2, 2.4));
    for (const [ci, cz] of [[1, -0.072 * S], [2, 0.064 * S]]) {
      const cradle = makeMesh(`brush_cradle_${ci}`, cradleGeo, matWood);
      cradle.position.set(L.brushX, L.trayFloorY + 0.009 * S, cz);
      animGroup.add(cradle);
    }
    cradleGeo.dispose();

    const brushGroup = markNamedPart(new THREE.Group());
    brushGroup.name = 'chalk_wax_brush';
    brushGroup.position.set(L.brushX, L.trayFloorY + L.rBrushHead + 0.012 * S, 0.006 * S);
    brushGroup.rotation.set(0, (rand() - 0.5) * 0.06, 0);
    animGroup.add(brushGroup);

    const handleProfile = [
      [0, -0.135 * S],
      [0.016 * S, -0.132 * S],
      [0.025 * S, -0.105 * S],
      [0.017 * S, -0.055 * S],
      [0.023 * S, -0.010 * S],
      [0.030 * S, 0.020 * S],
      [0, 0.020 * S]
    ];
    const handleGeo = makeLatheProfile(handleProfile, 18, null, 40);
    const handleMesh = makeMesh('brush_wood_handle', handleGeo, matWood);
    handleMesh.rotation.x = Math.PI * 0.5;
    brushGroup.add(handleMesh);
    handleGeo.dispose();

    const ferruleProfile = [
      [0, 0.016 * S],
      [0.032 * S, 0.016 * S],
      [0.035 * S, 0.032 * S],
      [0.033 * S, 0.048 * S],
      [0.036 * S, 0.064 * S],
      [0, 0.064 * S]
    ];
    const ferruleGeo = makeLatheProfile(ferruleProfile, 20, null, 34);
    const ferruleMesh = makeMesh('brush_brass_ferrule', ferruleGeo, matBrass);
    ferruleMesh.rotation.x = Math.PI * 0.5;
    brushGroup.add(ferruleMesh);
    ferruleGeo.dispose();

    const bristleProfile = [
      [0, 0.060 * S],
      [0.034 * S, 0.060 * S],
      [L.rBrushHead, 0.098 * S],
      [L.rBrushHead * 0.88, 0.132 * S],
      [0.018 * S, 0.146 * S],
      [0, 0.150 * S]
    ];
    const bristleGeo = makeLatheProfile(bristleProfile, 20, null, 45);
    const bristleMesh = makeMesh('brush_boar_bristles', bristleGeo, matBristle);
    bristleMesh.rotation.x = Math.PI * 0.5;
    brushGroup.add(bristleMesh);
    bristleGeo.dispose();

    const waxTipGeo = makeSmoothBlob(0.016 * S, { wSeg: 10, hSeg: 8, amp: 0.12, freq: 2.5, scaleX: 1.15, scaleY: 1.15, scaleZ: 0.65, seed: 5 });
    const waxTipMesh = makeMesh('brush_wax_dip_tip', waxTipGeo, matWax);
    waxTipMesh.position.set(0, 0, 0.144 * S);
    brushGroup.add(waxTipMesh);
    waxTipGeo.dispose();

    const hangRingGeo = new THREE.TorusGeometry(0.015 * S, 0.0038 * S, 8, 14);
    const hangRing = makeMesh('brush_hang_ring', hangRingGeo, matBrass);
    hangRing.position.set(0, 0, -0.144 * S);
    brushGroup.add(hangRing);
    hangRingGeo.dispose();

    const clothBaseGeo = makeRoundedBox(L.clothW, L.clothH * 0.62, L.clothD, 0.009 * S, 2, 2.2);
    const clothBase = markNamedPart(makeMesh('buffing_cloth_base', clothBaseGeo, matCloth));
    clothBase.position.set(L.clothX, L.trayFloorY + L.clothH * 0.28, -0.012 * S);
    clothBase.rotation.y = (rand() - 0.5) * 0.08;
    animGroup.add(clothBase);
    clothBaseGeo.dispose();

    const clothTopGeo = makeRoundedBox(L.clothW * 0.92, L.clothH * 0.54, L.clothD * 0.90, 0.009 * S, 2, 2.2);
    const clothTop = makeMesh('buffing_cloth_fold', clothTopGeo, matCloth);
    clothTop.position.set(L.clothX + 0.003 * S, L.trayFloorY + L.clothH * 0.72, -0.008 * S);
    clothTop.rotation.y = clothBase.rotation.y + 0.05;
    animGroup.add(clothTop);
    clothTopGeo.dispose();

    const clothBandGeo = makeRoundedBox(L.clothW * 0.98, L.clothH * 1.06, 0.024 * S, 0.004 * S, 2, 2.4);
    const clothBand = makeMesh('buffing_cloth_band', clothBandGeo, matBrass);
    clothBand.position.set(L.clothX + 0.001 * S, L.trayFloorY + L.clothH * 0.50, -0.010 * S);
    clothBand.rotation.y = clothBase.rotation.y;
    animGroup.add(clothBand);
    clothBandGeo.dispose();
  } else {
    const footPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, L.footH + 0.004 * S, 0.038 * S, 0.006 * S, 2, 2.4));
    for (let fi = 0; fi < 4; fi++) {
      const ang = (fi * Math.PI * 0.5) + Math.PI * 0.25;
      const footPad = makeMesh(`tin_foot_pad_${fi + 1}`, footPadGeo, matIron);
      footPad.position.set(
        L.tinCenterX + Math.cos(ang) * L.rTin * 0.72,
        L.footH * 0.5,
        Math.sin(ang) * L.rTin * 0.72
      );
      animGroup.add(footPad);
    }
    footPadGeo.dispose();
  }
  rivetGeo.dispose();

  addSocket('interior_socket', animGroup, [L.tinCenterX, L.tinBaseY + L.tinH * 0.84, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH - 0.004 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [hasBrushAndTray ? L.brushX : (L.tinCenterX + L.rTin + 0.06 * S), hasBrushAndTray ? (L.trayFloorY + 0.03 * S) : 0.01 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'tool', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_chalk_wax_tin',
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