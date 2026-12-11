// Asset: urban_litter_bin | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Civic street litter & recycling bin with hollow recessed liner bay, hinged vaulted rain-hood,
// front throw-in chute, LED smart fill indicator, municipal decals, and optional side ashtray pod.

export const meta = {
  id: 'urban_litter_bin',
  name: 'Urban Litter Bin',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'openable_container', 'street_fixture', 'customizable_colorway'],
  sceneTags: ['urban', 'city', 'street', 'litter', 'bin', 'trash', 'recycling', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed bin liner cavity for discarded props, bottles, or loot',
    top_stack: 'Top crown of the hinged rain-hood for stacking small cups, flyers, or birds'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'civic_park_green',
      options: ['civic_park_green', 'metro_slate', 'sunburst_recycle']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    binHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.85,
      max: 1.30,
      step: 0.05
    },
    hasSideAshtray: {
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
      label: 'Civic Park Bin',
      values: { colorway: 'civic_park_green', accentColor: '', binHeight: 1.05, hasSideAshtray: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sidewalk Bin',
      values: { colorway: 'metro_slate', accentColor: '', binHeight: 0.85, hasSideAshtray: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Plaza Recycling Bin',
      values: { colorway: 'sunburst_recycle', accentColor: '', binHeight: 1.30, hasSideAshtray: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Smart Night-Sensor Bin',
      values: { colorway: 'metro_slate', accentColor: '#00E5FF', binHeight: 1.10, hasSideAshtray: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tall Clean-Line Bin',
      values: { colorway: 'sunburst_recycle', accentColor: '#FF9E2C', binHeight: 1.20, hasSideAshtray: false, openAmount: 0.2, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'urban_park_bench',
    'street_bollard_post',
    'sidewalk_fire_hydrant',
    'public_recycling_kiosk'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['civic_park_green', 'metro_slate', 'sunburst_recycle'], 'civic_park_green');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const binHeight = clamp(options.binHeight, 0.85, 1.30, 1.05);
  const hasSideAshtray = options.hasSideAshtray !== undefined ? Boolean(options.hasSideAshtray) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, binHeight, hasSideAshtray, openAmount, nightMode, scale: scaleVal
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
    civic_park_green: { body: '#2E6B4E', slat: '#8E5E36', steel: '#B8C4D0', iron: '#353C46', liner: '#2A3038', led: '#3FB950', badge: '#E6F4EA' },
    metro_slate:      { body: '#434C59', slat: '#6B4E37', steel: '#C2CDD8', iron: '#282E36', liner: '#232830', led: '#00E5FF', badge: '#E2F1FA' },
    sunburst_recycle: { body: '#2B5B84', slat: '#D49A3A', steel: '#C8D2DC', iron: '#333A44', liner: '#28313B', led: '#FF9E2C', badge: '#FFF4DC' }
  };
  const pal = PALETTES[colorway] || PALETTES.civic_park_green;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const totalH = binHeight * S;
  const plinthH = 0.075 * S;
  const hoodH = 0.145 * S;
  const archH = 0.095 * S;
  const bodyH = Math.max(0.46 * S, totalH - plinthH - hoodH - archH);
  const bodyW = 0.54 * S;
  const bodyD = 0.46 * S;
  const plinthW = bodyW + 0.075 * S;
  const plinthD = bodyD + 0.075 * S;
  const lidHingeY = plinthH + bodyH;
  const lidHingeZ = -bodyD * 0.5;
  const rAsh = 0.068 * S;
  const ashH = 0.24 * S;
  const ashX = bodyW * 0.5 + rAsh + 0.048 * S;
  const ashY = plinthH + bodyH * 0.64;

  const L = strictLayout({
    S, totalH, plinthH, bodyH, hoodH, archH,
    bodyW, bodyD, plinthW, plinthD,
    lidHingeY, lidHingeZ, rAsh, ashH, ashX, ashY,
    hasSideAshtray: hasSideAshtray ? 1 : 0
  });

  const matBody = makeMat('mat_bin_body', 'primary_surface', {
    color: pal.body, roughness: 0.46, metalness: 0.14, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matSlat = makeMat('mat_bin_slat', 'wood_natural', {
    color: pal.slat, roughness: 0.76, metalness: 0.02, weathering: 'subtle'
  });
  const matSteel = makeMat('mat_bin_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_bin_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matLiner = makeMat('mat_bin_liner', 'secondary_trim', {
    color: pal.liner, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_bin_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.18, transparent: true, opacity: 0.48, depthWrite: false
  });
  const matLed = makeMat('mat_bin_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.civic_park_green;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_bin_body) matByName.mat_bin_body.color.set(p.body);
    if (matByName.mat_bin_slat) matByName.mat_bin_slat.color.set(p.slat);
    if (matByName.mat_bin_steel) matByName.mat_bin_steel.color.set(p.steel);
    if (matByName.mat_bin_iron) matByName.mat_bin_iron.color.set(p.iron);
    if (matByName.mat_bin_liner) matByName.mat_bin_liner.color.set(p.liner);
    if (matByName.mat_bin_led) {
      matByName.mat_bin_led.color.set(lHex);
      setDayEmissive(matByName.mat_bin_led, lHex, 0.22);
      setNightEmissive(matByName.mat_bin_led, lHex, 1.45);
    }
  });

  const smooth = roleProfile.smoothness || 2.35;

  // 1. Anchored Cast-Iron Pedestal Plinth + 4 Chunky Floor Bolts
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.016 * S, 2, smooth, 0.94));
  const plinthMesh = markNamedPart(makeMesh('bin_plinth_base', plinthGeo, matIron));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const skirtGeo = makeRoundedBox(L.bodyW + 0.028 * S, 0.032 * S, L.bodyD + 0.028 * S, 0.008 * S, 1, smooth);
  const skirtMesh = makeMesh('bin_base_skirt', skirtGeo, matSteel);
  skirtMesh.position.set(0, L.plinthH + 0.006 * S, 0);
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  const rBolt = 0.014 * S;
  const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt * 1.15, 0.016 * S, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`bin_anchor_bolt_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, boltGeo, matSteel);
      bolt.position.set(sx * (L.plinthW * 0.5 - 0.028 * S), L.plinthH + 0.004 * S, sz * (L.plinthD * 0.5 - 0.028 * S));
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // 2. Main Hollow Recessed Bin Body (Upward-Opening Cavity for Removable Liner)
  const bodyGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, 0.044 * S, L.bodyH * 0.78, 0.014 * S, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('bin_main_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.plinthH + L.bodyH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Upper & Lower Brushed Steel Collar Bands (Stepped proud >= 0.010*S to prevent coplanar Z-fighting)
  const collarW = L.bodyW + 0.026 * S;
  const collarD = L.bodyD + 0.026 * S;
  const topCollarGeo = bakeConvexEdgeHighlight(makeRecessedPanel(collarW, 0.046 * S, collarD, 0.052 * S, 0.038 * S, 0.008 * S, { upAxis: '+y' }));
  const topCollar = markNamedPart(makeMesh('bin_top_collar', topCollarGeo, matSteel));
  topCollar.position.set(0, L.lidHingeY - 0.022 * S, 0);
  animGroup.add(topCollar);
  topCollarGeo.dispose();

  const midBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.022 * S, 0.034 * S, L.bodyD + 0.022 * S, 0.008 * S, 1, smooth));
  const midBand = makeMesh('bin_mid_collar', midBandGeo, matIron);
  midBand.position.set(0, L.plinthH + L.bodyH * 0.20, 0);
  animGroup.add(midBand);
  midBandGeo.dispose();

  // 3. Sculpted Corner Bumper Pillars + Timber / Ribbed Side & Back Slats
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.046 * S, L.bodyH - 0.02 * S, 0.046 * S, 0.012 * S, 1, smooth));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pillar = makeMesh(`bin_corner_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerGeo, matIron);
      pillar.position.set(sx * (L.bodyW * 0.5 - 0.012 * S), L.plinthH + L.bodyH * 0.5, sz * (L.bodyD * 0.5 - 0.012 * S));
      animGroup.add(pillar);
    }
  }
  cornerGeo.dispose();

  const slatH = L.bodyH * 0.62;
  const slatCenterY = L.plinthH + L.bodyH * 0.56;
  const sideSlatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, slatH, 0.068 * S, 0.005 * S, 1, 2.6));
  const zOffsets = [-0.115 * S, 0, 0.115 * S];
  for (const sx of [-1, 1]) {
    for (const [idx, zo] of zOffsets.entries()) {
      const slat = makeMesh(`bin_side_slat_${sx > 0 ? 'l' : 'r'}_${idx + 1}`, sideSlatGeo, matSlat);
      slat.position.set(sx * (L.bodyW * 0.5 + 0.004 * S), slatCenterY, zo);
      animGroup.add(slat);
    }
  }
  sideSlatGeo.dispose();

  const backSlatGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.076 * S, slatH, 0.018 * S, 0.005 * S, 1, 2.6));
  const xOffsets = [-0.135 * S, 0, 0.135 * S];
  for (const [idx, xo] of xOffsets.entries()) {
    const bSlat = makeMesh(`bin_back_slat_${idx + 1}`, backSlatGeo, matSlat);
    bSlat.position.set(xo, slatCenterY, -(L.bodyD * 0.5 + 0.004 * S));
    animGroup.add(bSlat);
  }
  backSlatGeo.dispose();

  // Rear Service Plaque & Maintenance Louver Plate (Back 3/4 Polish)
  const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.095 * S, 0.018 * S, 0.005 * S, 1, 2.8));
  const rearPlate = markNamedPart(makeMesh('bin_rear_service_plate', rearPlateGeo, matSteel));
  rearPlate.position.set(0, L.plinthH + L.bodyH * 0.12, -(L.bodyD * 0.5 + 0.006 * S));
  animGroup.add(rearPlate);
  rearPlateGeo.dispose();

  // Front Framed Badge Panel + Smart LED Fill-Level Bar + Keyhole Lock
  const frontFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.bodyW * 0.68, slatH, 0.026 * S, 0.022 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' }));
  const frontFrame = markNamedPart(makeMesh('bin_front_sign_frame', frontFrameGeo, matSteel));
  frontFrame.position.set(0, slatCenterY, L.bodyD * 0.5 + 0.006 * S);
  animGroup.add(frontFrame);
  frontFrameGeo.dispose();

  const ledHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.036 * S, 0.024 * S, 0.006 * S, 1, 2.8));
  const ledHousing = markNamedPart(makeMesh('bin_led_housing', ledHousingGeo, matIron));
  ledHousing.position.set(0, L.lidHingeY - 0.058 * S, L.bodyD * 0.5 + 0.012 * S);
  animGroup.add(ledHousing);
  ledHousingGeo.dispose();

  const ledStripGeo = makeRoundedBox(0.142 * S, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.5);
  const ledStrip = markNamedPart(makeMesh('bin_led_status_bar', ledStripGeo, matLed, false));
  ledStrip.position.set(0, L.lidHingeY - 0.058 * S, L.bodyD * 0.5 + 0.022 * S);
  animGroup.add(ledStrip);
  ledStripGeo.dispose();

  const lockEscutcheonGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.026 * S, 0.028 * S], [0.026 * S, 0.028 * S], [0.020 * S, -0.028 * S], [-0.020 * S, -0.028 * S]],
    0.014 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const lockEsc = makeMesh('bin_front_lock', lockEscutcheonGeo, matSteel);
  lockEsc.position.set(L.bodyW * 0.34, L.lidHingeY - 0.058 * S, L.bodyD * 0.5 + 0.010 * S);
  animGroup.add(lockEsc);
  lockEscutcheonGeo.dispose();

  // 4. Front Civic Recycling Decal & Rear Asset ID Decal
  const matFrontDecal = makeCanvasDecal('mat_bin_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.badge;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.body;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    // Stylized 3-arrow civic recycling ring
    ctx2d.save();
    ctx2d.translate(w * 0.5, h * 0.42);
    ctx2d.strokeStyle = pal.body;
    ctx2d.lineWidth = 12;
    for (let i = 0; i < 3; i++) {
      ctx2d.rotate((Math.PI * 2) / 3);
      ctx2d.beginPath();
      ctx2d.arc(0, 0, 44, -0.7, 0.85);
      ctx2d.stroke();
      ctx2d.fillStyle = pal.body;
      ctx2d.beginPath();
      ctx2d.moveTo(44 * Math.cos(0.85), 44 * Math.sin(0.85));
      ctx2d.lineTo(58 * Math.cos(0.62), 58 * Math.sin(0.62));
      ctx2d.lineTo(30 * Math.cos(0.62), 30 * Math.sin(0.62));
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.restore();
    ctx2d.fillStyle = '#242B33';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LITTER & RECYCLE', w * 0.5, h * 0.82, w - 36);
  }, { width: 256, height: 256, roughness: 0.36, metalness: 0.08 });

  mountSurfaceDecal('bin_front_sign_decal', frontFrame, matFrontDecal, [L.bodyW * 0.54, slatH * 0.82], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.012 * S,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matRearDecal = makeCanvasDecal('mat_bin_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B323C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C2CDD8';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CIVIC-BIN 042', w * 0.5, h * 0.5, w - 24);
  }, { width: 256, height: 96, roughness: 0.32, metalness: 0.25 });

  mountSurfaceDecal('bin_rear_id_decal', rearPlate, matRearDecal, [0.20 * S, 0.072 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Interior Removable Liner Rim + Tied Bag & Discarded Cans (Visible When Opened)
  const linerRimGeo = makeRecessedPanel(L.bodyW - 0.11 * S, 0.055 * S, L.bodyD - 0.11 * S, 0.022 * S, 0.045 * S, 0.006 * S, { upAxis: '+y' });
  const linerRim = markNamedPart(makeMesh('bin_inner_liner_rim', linerRimGeo, matSteel));
  linerRim.position.set(0, L.lidHingeY - 0.048 * S, 0);
  animGroup.add(linerRim);
  linerRimGeo.dispose();

  const bagGeo = makeSmoothBlob(L.bodyW * 0.28, {
    wSeg: 12, hSeg: 9, amp: 0.09, freq: 3.2, scaleX: 1.05, scaleY: 0.65, scaleZ: 0.90, seed: 19
  });
  const bagMesh = markNamedPart(makeMesh('bin_liner_bag', bagGeo, matLiner));
  bagMesh.position.set(0, L.plinthH + L.bodyH * 0.58, 0);
  animGroup.add(bagMesh);
  bagGeo.dispose();

  const rCan = 0.028 * S;
  const canGeo = new THREE.CylinderGeometry(rCan, rCan, 0.095 * S, 10);
  for (const [ci, cx, cy, cz, rx, rz] of [
    [1, -0.075, 0.04, 0.035, 0.35, 0.45],
    [2, 0.068, 0.03, -0.042, -0.5, 0.25]
  ]) {
    const can = makeMesh(`bin_inner_can_${ci}`, canGeo, matSteel);
    can.position.set(cx * S, L.plinthH + L.bodyH * 0.72 + cy * S, cz * S);
    can.rotation.set(rx, ci * 0.8, rz);
    animGroup.add(can);
  }
  canGeo.dispose();

  // 6. Asymmetric Side Hardware: Left Grab Handle (-X) & Optional Right Ashtray Pod (+X)
  const handlePts = [
    [-L.bodyW * 0.5 + 0.015 * S, L.plinthH + L.bodyH * 0.74, -0.075 * S],
    [-L.bodyW * 0.5 - 0.045 * S, L.plinthH + L.bodyH * 0.74, -0.068 * S],
    [-L.bodyW * 0.5 - 0.045 * S, L.plinthH + L.bodyH * 0.74, 0.068 * S],
    [-L.bodyW * 0.5 + 0.015 * S, L.plinthH + L.bodyH * 0.74, 0.075 * S]
  ];
  const sideHandleGeo = makeTaperedTube(handlePts, 0.012 * S, 14, 8, { profile: 'round' });
  const sideHandle = markNamedPart(makeMesh('bin_side_handle_r', sideHandleGeo, matIron));
  animGroup.add(sideHandle);
  sideHandleGeo.dispose();

  if (hasSideAshtray) {
    const ashProfile = [
      [0, -L.ashH * 0.5],
      [L.rAsh * 0.72, -L.ashH * 0.5],
      [L.rAsh, -L.ashH * 0.36],
      [L.rAsh, L.ashH * 0.42],
      [L.rAsh * 0.88, L.ashH * 0.5],
      [0, L.ashH * 0.5]
    ];
    const ashGeo = makeLatheProfile(ashProfile, 16);
    const ashPod = markNamedPart(makeMesh('bin_side_ashtray_pod', ashGeo, matSteel));
    ashPod.position.set(L.ashX, L.ashY, 0);
    animGroup.add(ashPod);
    ashGeo.dispose();

    const ashCapProfile = [
      [0, 0],
      [L.rAsh * 0.86, 0],
      [L.rAsh * 0.92, 0.018 * S],
      [L.rAsh * 0.65, 0.028 * S],
      [0, 0.022 * S]
    ];
    const ashCapGeo = makeLatheProfile(ashCapProfile, 16);
    const ashCap = makeMesh('bin_ashtray_grate', ashCapGeo, matIron);
    ashCap.position.set(L.ashX, L.ashY + L.ashH * 0.49, 0);
    animGroup.add(ashCap);
    ashCapGeo.dispose();

    for (const [bi, by] of [[1, L.ashY + L.ashH * 0.24], [2, L.ashY - L.ashH * 0.24]]) {
      makeStrutBetween(
        `bin_ashtray_bracket_${bi}`,
        [L.bodyW * 0.5 - 0.015 * S, by, 0],
        [L.ashX - L.rAsh * 0.55, by, 0],
        0.014 * S,
        matIron,
        { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
      );
    }
  }

  // 7. Rear Hinge Knuckles (Anchored on Upper-Rear Rim)
  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.036 * S, 0.034 * S, 0.006 * S, 1, 2.8));
  const rPin = 0.010 * S;
  const pinGeo = new THREE.CylinderGeometry(rPin, rPin, 0.072 * S, 8);
  for (const [hi, hx] of [[1, -L.bodyW * 0.28], [2, L.bodyW * 0.28]]) {
    const knuckle = makeMesh(`bin_rear_hinge_${hi}`, knuckleGeo, matIron);
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.010 * S);
    animGroup.add(knuckle);

    const pin = makeMesh(`bin_hinge_pin_${hi}`, pinGeo, matSteel);
    pin.rotation.z = Math.PI * 0.5;
    pin.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.014 * S);
    animGroup.add(pin);
  }
  knuckleGeo.dispose();
  pinGeo.dispose();

  // 8. Hinged Vaulted Rain-Hood Lid (Zeroed Rest Pose on lid_pivot, Opens Upward Around -X)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const hoodGeo = makeVaultedChestBox(L.bodyW + 0.018 * S, L.bodyW * 0.94, L.hoodH, L.bodyD + 0.018 * S, L.bodyD * 0.94, L.archH, {
    hollow: true,
    wallThickness: 0.032 * S
  });
  const hoodMesh = markNamedPart(makeMesh('bin_rain_hood', hoodGeo, matBody));
  hoodMesh.position.set(0, L.hoodH * 0.5, L.bodyD * 0.5);
  lidOffset.add(hoodMesh);
  hoodGeo.dispose();

  // Front Throw-In Chute Mouth Bezel + Push-Flap Plate on Hood Front (+Z)
  const chuteBezelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.bodyW * 0.64, L.hoodH * 0.72, 0.044 * S, 0.020 * S, 0.028 * S, 0.008 * S, { upAxis: '+z' }));
  const chuteBezel = markNamedPart(makeMesh('bin_chute_bezel', chuteBezelGeo, matSteel));
  chuteBezel.position.set(0, L.hoodH * 0.52, L.bodyD + 0.012 * S);
  lidOffset.add(chuteBezel);
  chuteBezelGeo.dispose();

  const flapPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.52, L.hoodH * 0.48, 0.014 * S, 0.004 * S, 1, 2.8));
  const flapPlate = markNamedPart(makeMesh('bin_push_flap', flapPlateGeo, matIron));
  flapPlate.position.set(0, L.hoodH * 0.52, L.bodyD + 0.016 * S);
  flapPlate.rotation.x = 0.14;
  lidOffset.add(flapPlate);
  flapPlateGeo.dispose();

  const matPushDecal = makeCanvasDecal('mat_bin_push_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B323C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C8D2DC';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PUSH', w * 0.5, h * 0.5, w - 28);
  }, { width: 256, height: 96, roughness: 0.34, metalness: 0.20 });

  mountSurfaceDecal('bin_push_flap_decal', flapPlate, matPushDecal, [L.bodyW * 0.42, L.hoodH * 0.36], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // Top-Down Crown Detail: Sculpted Solar Smart-Sensor Cap + Glass Lens + Accent Ring
  const crownBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.48, 0.028 * S, L.bodyD * 0.44, 0.008 * S, 1, 2.8));
  const crownBase = markNamedPart(makeMesh('bin_top_solar_housing', crownBaseGeo, matIron));
  crownBase.position.set(0, L.hoodH + L.archH - 0.004 * S, L.bodyD * 0.5);
  lidOffset.add(crownBase);
  crownBaseGeo.dispose();

  const solarGlassGeo = makeRoundedBox(L.bodyW * 0.38, 0.012 * S, L.bodyD * 0.34, 0.004 * S, 1, 2.5);
  const solarGlass = makeMesh('bin_top_solar_glass', solarGlassGeo, matGlass, false);
  solarGlass.position.set(0, L.hoodH + L.archH + 0.012 * S, L.bodyD * 0.5);
  lidOffset.add(solarGlass);
  solarGlassGeo.dispose();

  const crownLedGeo = makeRoundedBox(L.bodyW * 0.42, 0.008 * S, 0.016 * S, 0.003 * S, 1, 2.4);
  const crownLed = makeMesh('bin_top_status_beacon', crownLedGeo, matLed, false);
  crownLed.position.set(0, L.hoodH + L.archH + 0.008 * S, L.bodyD * 0.5 + L.bodyD * 0.21);
  lidOffset.add(crownLed);
  crownLedGeo.dispose();

  // Front Hood Latch Tab
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.036 * S, 0.022 * S, 0.006 * S, 1, 2.8));
  const latch = makeMesh('bin_hood_latch', latchGeo, matSteel);
  latch.position.set(0, 0.008 * S, L.bodyD + 0.016 * S);
  lidOffset.add(latch);
  latchGeo.dispose();

  // 9. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.plinthH + L.bodyH * 0.62, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.hoodH + L.archH + 0.018 * S, L.bodyD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_litter_bin_body',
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