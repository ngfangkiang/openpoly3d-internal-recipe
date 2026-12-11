// Asset: warehouse_warning_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'warehouse_warning_sign',
  name: 'Warehouse Warning Sign',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'hazard_signage', 'night_beacon', 'customizable_colorway'],
  sceneTags: ['warehouse', 'logistics', 'warning', 'sign', 'hazard', 'industrial', 'safety'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown mount for status markers or small indicator props',
    slot_1: 'Side post utility hook for hanging clipboards, safety vests, or tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_yellow',
      options: ['hazard_yellow', 'danger_red', 'logistics_blue']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    signHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.55,
      min: 2.10,
      max: 3.20,
      step: 0.15
    },
    hasTopBeacon: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasAuxPlaque: {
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
      min: 0.8,
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Forklift Zone Standard',
      values: { colorway: 'hazard_yellow', accentColor: '', signHeight: 2.55, hasTopBeacon: true, hasAuxPlaque: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Aisle Marker',
      values: { colorway: 'logistics_blue', accentColor: '', signHeight: 2.10, hasTopBeacon: false, hasAuxPlaque: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'High-Bay Danger Tower',
      values: { colorway: 'danger_red', accentColor: '', signHeight: 3.15, hasTopBeacon: true, hasAuxPlaque: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Shift Strobe Active',
      values: { colorway: 'hazard_yellow', accentColor: '#FF9E2C', signHeight: 2.70, hasTopBeacon: true, hasAuxPlaque: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Dual-Plaque Low Clearance',
      values: { colorway: 'danger_red', accentColor: '#00E5FF', signHeight: 2.40, hasTopBeacon: false, hasAuxPlaque: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'industrial_safety_bollard',
    'warehouse_aisle_beacon',
    'forklift_charging_station',
    'loading_dock_bumper_sign'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_yellow', 'danger_red', 'logistics_blue'], 'hazard_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const signHeight = clamp(options.signHeight, 2.10, 3.20, 2.55);
  const hasTopBeacon = options.hasTopBeacon !== undefined ? Boolean(options.hasTopBeacon) : true;
  const hasAuxPlaque = options.hasAuxPlaque !== undefined ? Boolean(options.hasAuxPlaque) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, signHeight, hasTopBeacon, hasAuxPlaque, nightMode, scale: scaleVal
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
    hazard_yellow:  { body: '#E5AE24', trim: '#363C45', rubber: '#262A30', hardware: '#B8C4D0', beacon: '#FF9E2C', dome: '#FFD166', boardBg: '#F4C430', boardInk: '#1E2228', header: 'CAUTION', sub: 'FORKLIFT ZONE' },
    danger_red:     { body: '#C93B4B', trim: '#323842', rubber: '#24282E', hardware: '#BAC5D1', beacon: '#FF3B4E', dome: '#FF858D', boardBg: '#D93848', boardInk: '#FFF6E5', header: 'DANGER', sub: 'HIGH VOLTAGE' },
    logistics_blue: { body: '#2F6FD6', trim: '#3A414A', rubber: '#252930', hardware: '#C0CCD8', beacon: '#00E5FF', dome: '#8FD3F4', boardBg: '#2B6CB0', boardInk: '#FFF6E5', header: 'NOTICE', sub: 'PPE REQUIRED' }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_yellow;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const totalH = signHeight * S;
  const footH = 0.032 * S;
  const plinthH = 0.115 * S;
  const plinthW = 0.96 * S;
  const plinthD = 0.62 * S;
  const plinthBotY = footH - 0.008 * S;
  const collarH = 0.054 * S;
  const collarW = plinthW - 0.14 * S;
  const collarD = plinthD - 0.12 * S;
  const collarTopY = plinthBotY + plinthH + collarH - 0.010 * S;

  const beaconTotalH = hasTopBeacon ? 0.24 * S : 0;
  const headerTopY = totalH - beaconTotalH;
  const postX = 0.33 * S;
  const postW = 0.064 * S;
  const postD = 0.064 * S;
  const postBotY = plinthBotY + plinthH * 0.45;
  const postH = headerTopY - postBotY;
  const postCenterY = postBotY + postH * 0.5;

  const signW = 0.92 * S;
  const signH = 0.90 * S;
  const signD = 0.092 * S;
  const signCenterY = headerTopY - signH * 0.5 - 0.088 * S;

  const auxW = 0.84 * S;
  const auxH = 0.28 * S;
  const auxD = 0.080 * S;
  const auxCenterY = signCenterY - signH * 0.5 - 0.092 * S - auxH * 0.5;
  const bumperY = auxCenterY - auxH * 0.5 - 0.135 * S;

  const beaconPedH = 0.068 * S;
  const beaconDomeH = 0.148 * S;
  const beaconCoreY = headerTopY + beaconPedH + beaconDomeH * 0.44;
  const rBolt = 0.022 * S;
  const rRivet = 0.011 * S;
  const rBeacon = 0.066 * S;
  const rConduit = 0.014 * S;

  const L = strictLayout({
    S, totalH, footH, plinthH, plinthW, plinthD, plinthBotY,
    collarH, collarW, collarD, collarTopY,
    beaconTotalH, headerTopY, postX, postW, postD, postBotY, postH, postCenterY,
    signW, signH, signD, signCenterY,
    auxW, auxH, auxD, auxCenterY, bumperY,
    beaconPedH, beaconDomeH, beaconCoreY,
    rBolt, rRivet, rBeacon, rConduit
  });

  const smooth = roleProfile.smoothness || 2.45;

  const matBody = makeMat('mat_sign_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.24, microTexture: true, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_sign_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.62, metalness: 0.26, microTexture: true, microKind: 'metal'
  });
  const matRubber = makeMat('mat_sign_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matHardware = makeMat('mat_sign_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matGlass = makeMat('mat_sign_glass', 'glass_clear', {
    color: pal.dome, roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.44,
    depthWrite: false, side: THREE.FrontSide
  });
  const matBeacon = makeMat('mat_sign_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.16, metalness: 0.10,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matLed = makeMat('mat_sign_led', 'emissive_core', {
    color: beaconHex, roughness: 0.18, metalness: 0.08,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.25 : 0.18,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.18,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_yellow;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_sign_body) matByName.mat_sign_body.color.set(p.body);
    if (matByName.mat_sign_trim) matByName.mat_sign_trim.color.set(p.trim);
    if (matByName.mat_sign_rubber) matByName.mat_sign_rubber.color.set(p.rubber);
    if (matByName.mat_sign_hardware) matByName.mat_sign_hardware.color.set(p.hardware);
    if (matByName.mat_sign_glass) matByName.mat_sign_glass.color.set(p.dome);
    if (matByName.mat_sign_beacon) {
      matByName.mat_sign_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_sign_beacon, bHex, 0.22);
      setNightEmissive(matByName.mat_sign_beacon, bHex, 1.45);
    }
    if (matByName.mat_sign_led) {
      matByName.mat_sign_led.color.set(bHex);
      setDayEmissive(matByName.mat_sign_led, bHex, 0.18);
      setNightEmissive(matByName.mat_sign_led, bHex, 1.25);
    }
  });

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, 2, smooth, 0.94));
  const plinthMesh = markNamedPart(makeMesh('sign_base_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.plinthBotY + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.collarW, L.collarH, L.collarD, 0.016 * S, 2, smooth, 0.92));
  const collarMesh = markNamedPart(makeMesh('sign_base_collar', collarGeo, matBody));
  collarMesh.position.set(0, L.plinthBotY + L.plinthH + L.collarH * 0.5 - 0.010 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const footGeo = makeRoundedBox(0.14 * S, L.footH, 0.14 * S, 0.012 * S, 1, 2.6);
  const boltGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.026 * S, 6));
  const washerGeo = new THREE.CylinderGeometry(L.rBolt * 1.42, L.rBolt * 1.42, 0.008 * S, 8);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`sign_foot_${tag}`, footGeo, matRubber);
      foot.position.set(sx * (L.plinthW * 0.5 - 0.095 * S), L.footH * 0.5, sz * (L.plinthD * 0.5 - 0.095 * S));
      animGroup.add(foot);

      const washer = makeMesh(`sign_washer_${tag}`, washerGeo, matHardware);
      washer.position.set(sx * (L.plinthW * 0.5 - 0.088 * S), L.plinthBotY + L.plinthH + 0.002 * S, sz * (L.plinthD * 0.5 - 0.088 * S));
      animGroup.add(washer);

      const bolt = makeMesh(`sign_bolt_${tag}`, boltGeo, matHardware);
      bolt.position.set(sx * (L.plinthW * 0.5 - 0.088 * S), L.plinthBotY + L.plinthH + 0.016 * S, sz * (L.plinthD * 0.5 - 0.088 * S));
      animGroup.add(bolt);
    }
  }
  footGeo.dispose(); boltGeo.dispose(); washerGeo.dispose();

  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH, L.postD, 0.014 * S, 2, smooth));
  const gussetPts = [[0, 0], [0.13 * S, 0], [0.025 * S, 0.20 * S], [0, 0.20 * S]];
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.026 * S, 0.005 * S, {
    axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1
  }));
  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const post = markNamedPart(makeMesh(`sign_post_${side}`, postGeo, matTrim));
    post.position.set(sx * L.postX, L.postCenterY, 0);
    animGroup.add(post);

    for (const sz of [-1, 1]) {
      const gusset = makeMesh(`sign_gusset_${side}_${sz > 0 ? 'f' : 'b'}`, gussetGeo, matHardware);
      gusset.position.set(sx * L.postX, L.collarTopY - 0.012 * S, sz * (L.postD * 0.5 - 0.008 * S));
      if (sz < 0) gusset.rotation.y = Math.PI;
      animGroup.add(gusset);
    }
  }
  postGeo.dispose(); gussetGeo.dispose();

  const crossLowGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postX * 2 + 0.02 * S, 0.056 * S, 0.048 * S, 0.010 * S, 1, smooth));
  const crossLow = markNamedPart(makeMesh('sign_crossbar_low', crossLowGeo, matTrim));
  crossLow.position.set(0, L.collarTopY + 0.24 * S, 0);
  animGroup.add(crossLow);
  crossLowGeo.dispose();

  const crossTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postX * 2 + L.postW + 0.06 * S, 0.072 * S, 0.088 * S, 0.014 * S, 2, smooth));
  const crossTop = markNamedPart(makeMesh('sign_crossbar_top', crossTopGeo, matTrim));
  crossTop.position.set(0, L.headerTopY - 0.036 * S, 0);
  animGroup.add(crossTop);
  crossTopGeo.dispose();

  const headerLedGeo = makeRoundedBox(0.12 * S, 0.024 * S, 0.018 * S, 0.006 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const ledBar = makeMesh(`sign_header_led_${sx > 0 ? 'l' : 'r'}`, headerLedGeo, matLed, false);
    ledBar.position.set(sx * 0.24 * S, L.headerTopY - 0.036 * S, 0.044 * S);
    animGroup.add(ledBar);
  }
  headerLedGeo.dispose();

  const frameGeo = makeRecessedPanel(L.signW, L.signH, L.signD, 0.056 * S, 0.022 * S, 0.012 * S, { upAxis: '+z' });
  const frameMesh = markNamedPart(makeMesh('sign_frame_housing', frameGeo, matBody));
  frameMesh.position.set(0, L.signCenterY, 0);
  animGroup.add(frameMesh);
  frameGeo.dispose();

  const backPlateGeo = makeRoundedBox(L.signW - 0.132 * S, L.signH - 0.132 * S, 0.016 * S, 0.006 * S, 1, 2.4);
  const backPlate = markNamedPart(makeMesh('sign_backing_plate', backPlateGeo, matTrim));
  backPlate.position.set(0, L.signCenterY, L.signD * 0.5 - 0.022 * S + 0.004 * S);
  animGroup.add(backPlate);
  backPlateGeo.dispose();

  const matSignDecal = makeCanvasDecal('mat_sign_face_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.boardBg;
    ctx2d.fillRect(0, 0, w, h);

    const stripeH = 42;
    ctx2d.save();
    ctx2d.fillStyle = '#1E2228';
    ctx2d.fillRect(0, 0, w, stripeH);
    ctx2d.fillRect(0, h - stripeH, w, stripeH);
    ctx2d.fillStyle = '#F4C430';
    for (let x = -h; x < w + h; x += 48) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 24, 0);
      ctx2d.lineTo(x + 8, stripeH);
      ctx2d.lineTo(x - 16, stripeH);
      ctx2d.closePath();
      ctx2d.fill();

      ctx2d.beginPath();
      ctx2d.moveTo(x, h - stripeH);
      ctx2d.lineTo(x + 24, h - stripeH);
      ctx2d.lineTo(x + 8, h);
      ctx2d.lineTo(x - 16, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.restore();

    ctx2d.strokeStyle = pal.boardInk;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(18, stripeH + 14, w - 36, h - stripeH * 2 - 28);

    ctx2d.fillStyle = '#1E2228';
    ctx2d.fillRect(28, stripeH + 24, w - 56, 76);
    ctx2d.fillStyle = '#F4C430';
    ctx2d.font = '900 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.header, w * 0.5, stripeH + 64, w - 84);

    const triCx = w * 0.5;
    const triTopY = stripeH + 124;
    const triBotY = h - stripeH - 92;
    const triHalfW = 112;
    ctx2d.beginPath();
    ctx2d.moveTo(triCx, triTopY);
    ctx2d.lineTo(triCx + triHalfW, triBotY);
    ctx2d.lineTo(triCx - triHalfW, triBotY);
    ctx2d.closePath();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fill();
    ctx2d.lineWidth = 16;
    ctx2d.lineJoin = 'round';
    ctx2d.strokeStyle = '#1E2228';
    ctx2d.stroke();

    ctx2d.fillStyle = '#1E2228';
    ctx2d.fillRect(triCx - 12, triTopY + 52, 24, 72);
    ctx2d.beginPath();
    ctx2d.arc(triCx, triBotY - 26, 14, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = pal.boardInk;
    ctx2d.font = '800 38px sans-serif';
    ctx2d.fillText(pal.sub, w * 0.5, h - stripeH - 46, w - 76);
  }, { width: 512, height: 512, roughness: 0.36, metalness: 0.04 });

  mountSurfaceDecal('sign_front_decal', backPlate, matSignDecal, [L.signW - 0.156 * S, L.signH - 0.156 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.092 * S, L.signD + 0.020 * S, 0.012 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const cTag = `${sy > 0 ? 't' : 'b'}${sx > 0 ? 'l' : 'r'}`;
      const br = makeMesh(`sign_corner_bracket_${cTag}`, bracketGeo, matTrim);
      br.position.set(sx * (L.signW * 0.5 - 0.028 * S), L.signCenterY + sy * (L.signH * 0.5 - 0.028 * S), 0);
      animGroup.add(br);

      const rv = makeMesh(`sign_rivet_${cTag}`, rivetGeo, matHardware);
      rv.position.set(sx * (L.signW * 0.5 - 0.028 * S), L.signCenterY + sy * (L.signH * 0.5 - 0.028 * S), L.signD * 0.5 + 0.012 * S);
      animGroup.add(rv);
    }
  }
  bracketGeo.dispose();

  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW - 0.10 * S, 0.044 * S, 0.026 * S, 0.006 * S, 1, 2.8));
  for (const [rTag, ry] of [['top', L.signCenterY + 0.34 * S], ['bot', L.signCenterY - 0.34 * S]]) {
    const rail = makeMesh(`sign_rear_rail_${rTag}`, railGeo, matHardware);
    rail.position.set(0, ry, -L.signD * 0.5 - 0.005 * S);
    animGroup.add(rail);
  }
  railGeo.dispose();

  const jBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.19 * S, 0.082 * S, 0.014 * S, 2, smooth));
  const jBox = markNamedPart(makeMesh('sign_junction_box', jBoxGeo, matTrim));
  jBox.position.set(0, L.signCenterY - 0.16 * S, -L.signD * 0.5 - 0.032 * S);
  animGroup.add(jBox);
  jBoxGeo.dispose();

  const rearLedGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  const rearLed = makeMesh('sign_rear_status_led', rearLedGeo, matLed, false);
  rearLed.position.set(0.062 * S, L.signCenterY - 0.11 * S, -L.signD * 0.5 - 0.074 * S);
  animGroup.add(rearLed);
  rearLedGeo.dispose();

  const matRearDecal = makeCanvasDecal('mat_sign_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E8ECF0';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B313B';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#2B313B';
    ctx2d.fillRect(18, 18, w - 36, 44);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = '800 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SAFETY SPEC', w * 0.5, 41, w - 48);
    ctx2d.fillStyle = '#2B313B';
    ctx2d.font = '700 22px sans-serif';
    ctx2d.fillText('BAY-04 · CLASS II', w * 0.5, 102, w - 48);
    ctx2d.font = '600 18px sans-serif';
    ctx2d.fillText('INSPECTED 2026', w * 0.5, 144, w - 48);
  }, { width: 256, height: 192, roughness: 0.42, metalness: 0.06 });

  mountSurfaceDecal('sign_rear_decal', frameMesh, matRearDecal, [0.34 * S, 0.22 * S], {
    face: '-z',
    offsetUV: [0, 0.14 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const hookGeo = makeTaperedTube(
    [
      [L.postX + L.postW * 0.5 - 0.012 * S, L.signCenterY - 0.18 * S, 0],
      [L.postX + L.postW * 0.5 + 0.072 * S, L.signCenterY - 0.18 * S, 0],
      [L.postX + L.postW * 0.5 + 0.088 * S, L.signCenterY - 0.145 * S, 0],
      [L.postX + L.postW * 0.5 + 0.084 * S, L.signCenterY - 0.105 * S, 0]
    ],
    0.014 * S,
    { tubularSeg: 10, radialSeg: 8, capEnds: true }
  );
  const sideHook = markNamedPart(makeMesh('sign_side_hook', hookGeo, matHardware));
  animGroup.add(sideHook);
  hookGeo.dispose();

  if (hasAuxPlaque) {
    const auxFrameGeo = makeRecessedPanel(L.auxW, L.auxH, L.auxD, 0.036 * S, 0.018 * S, 0.010 * S, { upAxis: '+z' });
    const auxFrame = markNamedPart(makeMesh('sign_aux_frame', auxFrameGeo, matTrim));
    auxFrame.position.set(0, L.auxCenterY, 0);
    animGroup.add(auxFrame);
    auxFrameGeo.dispose();

    const auxBackGeo = makeRoundedBox(L.auxW - 0.088 * S, L.auxH - 0.088 * S, 0.014 * S, 0.005 * S, 1, 2.4);
    const auxBack = makeMesh('sign_aux_backing', auxBackGeo, matBody);
    auxBack.position.set(0, L.auxCenterY, L.auxD * 0.5 - 0.018 * S + 0.004 * S);
    animGroup.add(auxBack);
    auxBackGeo.dispose();

    const matAuxDecal = makeCanvasDecal('mat_sign_aux_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1E2228';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#F4C430';
      ctx2d.lineWidth = 10;
      ctx2d.strokeRect(12, 12, w - 24, h - 24);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = '900 44px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('HARD HAT & VEST', w * 0.5, h * 0.38, w - 64);
      ctx2d.fillStyle = '#F4C430';
      ctx2d.font = '800 32px sans-serif';
      ctx2d.fillText('AUTHORIZED STAFF ONLY', w * 0.5, h * 0.72, w - 64);
    }, { width: 512, height: 192, roughness: 0.36, metalness: 0.04 });

    mountSurfaceDecal('sign_aux_decal', auxBack, matAuxDecal, [L.auxW - 0.108 * S, L.auxH - 0.108 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });

    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.042 * S, L.auxD + 0.018 * S, 0.008 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
      const cl = makeMesh(`sign_aux_clamp_${sx > 0 ? 'l' : 'r'}`, clampGeo, matHardware);
      cl.position.set(sx * L.postX, L.auxCenterY, 0);
      animGroup.add(cl);
    }
    clampGeo.dispose();

    const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postX * 2 + 0.14 * S, 0.044 * S, 0.044 * S, 0.012 * S, 1, 2.6));
    const bumperBar = markNamedPart(makeMesh('sign_aux_bumper_bar', bumperGeo, matBody));
    bumperBar.position.set(0, L.bumperY, L.postD * 0.5 + 0.022 * S);
    animGroup.add(bumperBar);
    bumperGeo.dispose();

    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `sign_bumper_strut_${sx > 0 ? 'l' : 'r'}`,
        [sx * L.postX, L.bumperY, 0],
        [sx * L.postX, L.bumperY, L.postD * 0.5 + 0.022 * S],
        0.018 * S,
        matHardware,
        { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
      );
    }
  }

  if (hasTopBeacon) {
    const pedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rBeacon * 1.38, 0],
      [L.rBeacon * 1.38, 0.020 * S],
      [L.rBeacon * 1.12, 0.032 * S],
      [L.rBeacon * 1.06, L.beaconPedH],
      [0, L.beaconPedH]
    ], 14));
    const beaconPed = markNamedPart(makeMesh('sign_beacon_pedestal', pedGeo, matTrim));
    beaconPed.position.set(0, L.headerTopY - 0.010 * S, 0);
    animGroup.add(beaconPed);
    pedGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.beaconCoreY, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      idleMotion: { spinRpm: 48, spinAxis: 'y' }
    }));
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBeacon * 0.56, 0)));
    const coreMesh = markNamedPart(makeMesh('sign_beacon_core', coreGeo, matBeacon, false));
    coreMesh.scale.set(0.85, 1.25, 0.85);
    corePivot.add(coreMesh);
    coreGeo.dispose();

    const domeGeo = makeLatheProfile([
      [0, 0],
      [L.rBeacon, 0],
      [L.rBeacon, L.beaconDomeH * 0.62],
      [L.rBeacon * 0.82, L.beaconDomeH * 0.86],
      [L.rBeacon * 0.42, L.beaconDomeH * 0.97],
      [0, L.beaconDomeH]
    ], 16);
    const domeMesh = markNamedPart(makeMesh('sign_beacon_dome', domeGeo, matGlass, false));
    domeMesh.position.set(0, L.headerTopY + L.beaconPedH - 0.016 * S, 0);
    animGroup.add(domeMesh);
    domeGeo.dispose();

    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rBeacon * 0.72, 0],
      [L.rBeacon * 0.68, 0.018 * S],
      [0, 0.024 * S]
    ], 12));
    const capMesh = makeMesh('sign_beacon_cap', capGeo, matHardware);
    capMesh.position.set(0, L.headerTopY + L.beaconPedH + L.beaconDomeH - 0.018 * S, 0);
    animGroup.add(capMesh);
    capGeo.dispose();

    const rGuard = L.rBeacon + 0.018 * S;
    const guardBotY = L.headerTopY + L.beaconPedH - 0.012 * S;
    const guardTopY = L.headerTopY + L.beaconPedH + L.beaconDomeH - 0.006 * S;
    for (let gi = 0; gi < 3; gi++) {
      const ang = (gi * Math.PI * 2) / 3 + Math.PI / 6;
      const gx = Math.cos(ang) * rGuard;
      const gz = Math.sin(ang) * rGuard;
      makeStrutBetween(
        `sign_beacon_guard_${gi + 1}`,
        [gx, guardBotY, gz],
        [Math.cos(ang) * L.rBeacon * 0.62, guardTopY, Math.sin(ang) * L.rBeacon * 0.62],
        0.008 * S,
        matHardware,
        { embed: 0.010 * S, radialSeg: 6, parent: animGroup }
      );
    }

    const conduitGeo = makeTaperedTube(
      [
        [0, L.signCenterY - 0.08 * S, -L.signD * 0.5 - 0.032 * S],
        [0, L.signCenterY + 0.24 * S, -L.signD * 0.5 - 0.032 * S],
        [0, L.headerTopY - 0.01 * S, -L.signD * 0.5 - 0.028 * S],
        [0, L.headerTopY + 0.025 * S, -L.rBeacon * 0.95]
      ],
      L.rConduit,
      { tubularSeg: 14, radialSeg: 8, capEnds: true }
    );
    const conduit = markNamedPart(makeMesh('sign_beacon_conduit', conduitGeo, matRubber));
    animGroup.add(conduit);
    conduitGeo.dispose();
  }

  rivetGeo.dispose();

  const topSocketY = hasTopBeacon
    ? L.headerTopY + L.beaconPedH + L.beaconDomeH + 0.008 * S
    : L.headerTopY;
  addSocket('top_stack', animGroup, [0, topSocketY, 0], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('slot_1', animGroup, [L.postX + L.postW * 0.5 + 0.084 * S, L.signCenterY - 0.145 * S, 0], [0, Math.PI / 2, 0], {
    accepts: ['prop_small', 'tool', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_warning_sign',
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