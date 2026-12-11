// Asset: music_stage_crowd_barrier | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Stylized concert Mojo crowd barricade with hinged rear security step, cam-lock interlock lever, and optional LED beacon rig.

export const meta = {
  id: 'music_stage_crowd_barrier',
  name: 'Music Stage Crowd Barrier',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.88,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['crowd_barricade', 'folding_security_step', 'interlock_lever', 'customizable_colorway'],
  sceneTags: ['concert', 'music_stage', 'festival', 'barrier', 'security', 'barricade', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of ergonomic crowd bolster rail for small stage props or indicators',
    interior_socket: 'Inside rear stage-pit security utility caddy for radios or water bottles',
    seat_point: 'Rear fold-down security standing platform on the stage-pit side'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'tour_steel',
      options: ['tour_steel', 'festival_amber', 'stealth_vip']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    widthSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.20,
      min: 1.00,
      max: 1.50,
      step: 0.05
    },
    hasBeaconRig: {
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Tour Steel Mojo Barrier',
      values: { colorway: 'tour_steel', accentColor: '', widthSpan: 1.20, hasBeaconRig: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Stealth Barricade',
      values: { colorway: 'stealth_vip', accentColor: '', widthSpan: 1.00, hasBeaconRig: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Festival Pit Guard',
      values: { colorway: 'festival_amber', accentColor: '', widthSpan: 1.50, hasBeaconRig: true, openAmount: 0.8, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Concert Night Pit Line',
      values: { colorway: 'stealth_vip', accentColor: '#00E5FF', widthSpan: 1.25, hasBeaconRig: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Low-Profile Folded Unit',
      values: { colorway: 'festival_amber', accentColor: '#FF9E2C', widthSpan: 1.35, hasBeaconRig: false, openAmount: 0.6, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'concert_stage_truss_arch',
    'stage_floor_monitor_wedge',
    'festival_cable_ramp_guard',
    'backstage_flight_case_rack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeStrutBetween,
    makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['tour_steel', 'festival_amber', 'stealth_vip'], 'tour_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const widthSpan = clamp(options.widthSpan, 1.00, 1.50, 1.20);
  const hasBeaconRig = options.hasBeaconRig !== undefined ? Boolean(options.hasBeaconRig) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({ colorway, accentColor, widthSpan, hasBeaconRig, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    tour_steel:     { frame: '#A8B4C2', plate: '#4A525E', rubber: '#262A30', hardware: '#D4DCE6', accent: '#E86A2C', led: '#FF9E2C', bottle: '#5EC2E6' },
    festival_amber: { frame: '#D69A2D', plate: '#3B424D', rubber: '#23272D', hardware: '#CBD4DE', accent: '#C93B4B', led: '#FF9E2C', bottle: '#4AC78B' },
    stealth_vip:    { frame: '#3A414C', plate: '#2B3038', rubber: '#1E2228', hardware: '#B8C4D0', accent: '#2F6FD6', led: '#00E5FF', bottle: '#6BC5F8' }
  };
  const pal = PALETTES[colorway] || PALETTES.tour_steel;
  const ledHex = resolveHex(accentColor, pal.led);
  const accentHex = resolveHex(accentColor, pal.accent);

  const barW = widthSpan * S;
  const barH = 1.14 * S;
  const baseThick = 0.036 * S;
  const wallZ = -0.04 * S;
  const wallThick = 0.072 * S;
  const frontDeckZ = 0.50 * S;
  const rearDeckZ = -0.52 * S;
  const postW = 0.064 * S;
  const wallW = barW - postW * 1.7;
  const wallH = barH - baseThick - 0.088 * S;
  const wallCenterY = baseThick + wallH * 0.5;
  const bolsterY = barH - 0.044 * S;
  const stepY = 0.27 * S;
  const stepHingeZ = wallZ - wallThick * 0.5 - 0.016 * S;
  const stepW = barW * 0.62;
  const stepD = 0.25 * S;
  const caddyX = barW * 0.16;
  const caddyY = barH * 0.68;
  const caddyZ = wallZ - wallThick * 0.5 - 0.068 * S;
  const L = strictLayout({
    S, barW, barH, baseThick, wallZ, wallThick, frontDeckZ, rearDeckZ,
    postW, wallW, wallH, wallCenterY, bolsterY,
    stepY, stepHingeZ, stepW, stepD, caddyX, caddyY, caddyZ
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const matFrame = makeMat('mat_barrier_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88, microKind: 'metal', weathering: 'subtle'
  });
  const matPlate = makeMat('mat_barrier_plate', 'secondary_trim', {
    color: pal.plate, roughness: 0.56, metalness: 0.38, hdrMetalness: 0.68, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matRubber = makeMat('mat_barrier_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matHardware = makeMat('mat_barrier_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matAccent = makeMat('mat_barrier_accent', 'cloth_accent', {
    color: accentHex, roughness: 0.42, metalness: 0.08
  });
  const matBottle = makeMat('mat_barrier_bottle', 'glass_clear', {
    color: pal.bottle, roughness: 0.14, metalness: 0.08, transparent: true, opacity: 0.62, depthWrite: false
  });
  const matGlass = makeMat('mat_barrier_glass', 'glass_clear', {
    color: '#D8F0FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.40, depthWrite: false
  });
  const matLed = makeMat('mat_barrier_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.50 : 0.20,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.20,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.50,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.tour_steel;
    const lHex = rHex(applied.accentColor, p.led);
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_barrier_frame) matByName.mat_barrier_frame.color.set(p.frame);
    if (matByName.mat_barrier_plate) matByName.mat_barrier_plate.color.set(p.plate);
    if (matByName.mat_barrier_rubber) matByName.mat_barrier_rubber.color.set(p.rubber);
    if (matByName.mat_barrier_hardware) matByName.mat_barrier_hardware.color.set(p.hardware);
    if (matByName.mat_barrier_accent) matByName.mat_barrier_accent.color.set(aHex);
    if (matByName.mat_barrier_bottle) matByName.mat_barrier_bottle.color.set(p.bottle);
    if (matByName.mat_barrier_led) {
      matByName.mat_barrier_led.color.set(lHex);
      setDayEmissive(matByName.mat_barrier_led, lHex, 0.20);
      setNightEmissive(matByName.mat_barrier_led, lHex, 1.50);
    }
  });

  // 1. Sloped anti-trip front crowd footplate (+Z)
  const rampPts = [
    [L.wallZ - 0.08 * S, 0],
    [L.frontDeckZ, 0],
    [L.frontDeckZ, 0.012 * S],
    [L.frontDeckZ - 0.09 * S, L.baseThick * 0.72],
    [L.wallZ + 0.06 * S, L.baseThick],
    [L.wallZ - 0.08 * S, L.baseThick]
  ];
  const rampGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(rampPts, L.barW - 0.02 * S, 0.006 * S, {
    axis: 'x', cornerRadius: 0.005 * S, bevelSegments: 2
  }));
  const rampMesh = markNamedPart(makeMesh('barrier_front_ramp', rampGeo, matPlate));
  animGroup.add(rampMesh);
  rampGeo.dispose();

  const treadGeo = makeRoundedBox(L.barW * 0.82, 0.008 * S, 0.022 * S, 0.003 * S, 1, 2.5);
  for (let i = 0; i < 4; i++) {
    const t = i / 3;
    const tz = L.wallZ + 0.14 * S + t * (L.frontDeckZ - L.wallZ - 0.28 * S);
    const ty = L.baseThick - t * (L.baseThick * 0.26) + 0.003 * S;
    const tread = makeMesh(`barrier_tread_${i + 1}`, treadGeo, matRubber);
    tread.position.set(0, ty, tz);
    tread.rotation.x = 0.032;
    animGroup.add(tread);
  }
  treadGeo.dispose();

  // 2. Rear stage-pit floor skids & cross-tie (-Z)
  const skidLen = Math.abs(L.rearDeckZ - L.wallZ) + 0.06 * S;
  const skidCenterZ = (L.wallZ + L.rearDeckZ) * 0.5;
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.baseThick, skidLen, 0.009 * S, 2, smoothVal));
  const footPadGeo = makeRoundedBox(0.078 * S, 0.014 * S, 0.085 * S, 0.005 * S, 1, 2.4);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const sx = sgn * (L.barW * 0.43);
    const skid = markNamedPart(makeMesh(`barrier_rear_skid_${tag}`, skidGeo, matFrame));
    skid.position.set(sx, L.baseThick * 0.5, skidCenterZ);
    animGroup.add(skid);

    const padBack = makeMesh(`barrier_foot_pad_${tag}_b`, footPadGeo, matRubber);
    padBack.position.set(sx, 0.007 * S, L.rearDeckZ + 0.04 * S);
    const padFront = makeMesh(`barrier_foot_pad_${tag}_f`, footPadGeo, matRubber);
    padFront.position.set(sx, 0.007 * S, L.frontDeckZ - 0.055 * S);
    animGroup.add(padBack, padFront);
  }
  skidGeo.dispose();
  footPadGeo.dispose();

  const rearTie = markNamedPart(makeMesh('barrier_rear_tie', bakeConvexEdgeHighlight(
    makeRoundedBox(L.barW * 0.82, L.baseThick * 0.78, 0.052 * S, 0.008 * S, 2, smoothVal)
  ), matPlate));
  rearTie.position.set(0, L.baseThick * 0.42, L.rearDeckZ + 0.042 * S);
  animGroup.add(rearTie);

  // 3. Main upright barrier wall with recessed acoustic vent bay & signage
  const wallGeo = makeRecessedPanel(L.wallW, L.wallH, L.wallThick, 0.068 * S, 0.024 * S, 0.010 * S, { upAxis: '+z' });
  const wallMesh = markNamedPart(makeMesh('barrier_main_wall', wallGeo, matFrame));
  wallMesh.position.set(0, L.wallCenterY, L.wallZ);
  animGroup.add(wallMesh);
  wallGeo.dispose();

  const slatGeo = makeRoundedBox(L.wallW - 0.16 * S, 0.022 * S, 0.014 * S, 0.005 * S, 1, 2.5);
  for (let i = 0; i < 4; i++) {
    const sy = L.baseThick + 0.14 * S + i * 0.088 * S;
    const slat = makeMesh(`barrier_vent_slat_${i + 1}`, slatGeo, matPlate);
    slat.position.set(0, sy, L.wallZ + L.wallThick * 0.5 - 0.015 * S);
    animGroup.add(slat);
  }
  slatGeo.dispose();

  // Front bolted stage-pit signage plate + crisp 512x256 decal
  const signW = Math.min(L.wallW * 0.68, 0.66 * S);
  const signH = 0.25 * S;
  const signPlate = markNamedPart(makeMesh('barrier_sign_plate', bakeConvexEdgeHighlight(
    makeRoundedBox(signW, signH, 0.018 * S, 0.006 * S, 2, smoothVal)
  ), matPlate));
  mountOnBounds(signPlate, wallMesh, '+z', 0.002 * S, [0, 0.18 * S, 0], animGroup);

  const matSignDecal = makeCanvasDecal('mat_barrier_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#22262E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.fillRect(0, 0, w, 34);
    ctx2d.fillRect(0, h - 34, w, 34);
    ctx2d.fillStyle = '#1C2026';
    for (let sx = -40; sx < w + 40; sx += 44) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, 0); ctx2d.lineTo(sx + 20, 0); ctx2d.lineTo(sx + 4, 34); ctx2d.lineTo(sx - 16, 34);
      ctx2d.closePath(); ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.moveTo(sx, h - 34); ctx2d.lineTo(sx + 20, h - 34); ctx2d.lineTo(sx + 4, h); ctx2d.lineTo(sx - 16, h);
      ctx2d.closePath(); ctx2d.fill();
    }
    ctx2d.strokeStyle = '#D4DCE6';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(14, 44, w - 28, h - 88);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 62px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('STAGE PIT', w * 0.5, h * 0.43, w - 56);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('SECURITY ZONE · KEEP CLEAR', w * 0.5, h * 0.69, w - 56);
  }, { width: 512, height: 256, roughness: 0.46, metalness: 0.12 });
  mountSurfaceDecal('barrier_front_sign', signPlate, matSignDecal, [signW * 0.92, signH * 0.88], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Lower front pit-edge LED guide strips
  const ledHouseGeo = makeRoundedBox(0.18 * S, 0.036 * S, 0.022 * S, 0.006 * S, 1, 2.5);
  const ledStripGeo = makeRoundedBox(0.145 * S, 0.016 * S, 0.010 * S, 0.004 * S, 1, 2.4);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const lx = sgn * (L.wallW * 0.28);
    const ly = L.baseThick + 0.068 * S;
    const house = makeMesh(`barrier_led_housing_${tag}`, ledHouseGeo, matRubber);
    house.position.set(lx, ly, L.wallZ + L.wallThick * 0.5 + 0.006 * S);
    const strip = makeMesh(`barrier_front_led_${tag}`, ledStripGeo, matLed, false);
    strip.position.set(lx, ly, L.wallZ + L.wallThick * 0.5 + 0.015 * S);
    animGroup.add(house, strip);
  }
  ledHouseGeo.dispose();
  ledStripGeo.dispose();

  // 4. Heavy side upright posts & chunky ergonomic top bolster rail
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.barH - 0.06 * S, L.wallThick + 0.022 * S, 0.012 * S, 2, smoothVal));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const px = sgn * (L.barW * 0.5 - L.postW * 0.5);
    const post = markNamedPart(makeMesh(`barrier_post_${tag}`, postGeo, matFrame));
    post.position.set(px, (L.barH - 0.06 * S) * 0.5 + 0.015 * S, L.wallZ);
    animGroup.add(post);

    for (const [rIdx, ry] of [L.baseThick + 0.16 * S, L.barH * 0.52, L.barH - 0.16 * S].entries()) {
      const rv = makeMesh(`barrier_post_rivet_${tag}_${rIdx + 1}`, rivetGeo, matHardware);
      rv.position.set(px, ry, L.wallZ + (L.wallThick + 0.022 * S) * 0.5 + 0.002 * S);
      animGroup.add(rv);
    }
  }
  postGeo.dispose();
  rivetGeo.dispose();

  const bolster = markNamedPart(makeMesh('barrier_top_bolster', makeRoundedBox(
    L.barW + 0.018 * S, 0.088 * S, 0.118 * S, 0.036 * S, 3, 2.25
  ), matRubber));
  bolster.position.set(0, L.bolsterY, L.wallZ + 0.008 * S);
  animGroup.add(bolster);

  const capGeo = makeLatheProfile([
    [0, 0], [0.046 * S, 0], [0.048 * S, 0.016 * S], [0.040 * S, 0.028 * S], [0, 0.028 * S]
  ], 12);
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.098 * S, 0.128 * S, 0.018 * S, 2, 2.4));
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const cap = makeMesh(`barrier_bolster_cap_${tag}`, capGeo, matHardware);
    cap.rotation.z = sgn > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    cap.position.set(sgn * (L.barW * 0.5 + 0.006 * S), L.bolsterY, L.wallZ + 0.008 * S);
    const collar = makeMesh(`barrier_top_collar_${tag}`, collarGeo, matHardware);
    collar.position.set(sgn * (L.barW * 0.34), L.bolsterY, L.wallZ + 0.008 * S);
    animGroup.add(cap, collar);
  }
  capGeo.dispose();
  collarGeo.dispose();

  // 5. Rear A-frame diagonal struts, bolted gussets, utility caddy & cable hook
  const gussetPts = [
    [L.wallZ - 0.02 * S, L.baseThick * 0.5],
    [L.wallZ - 0.20 * S, L.baseThick * 0.5],
    [L.wallZ - 0.02 * S, L.baseThick + 0.18 * S]
  ];
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.024 * S, 0.004 * S, {
    axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1
  }));
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const sx = sgn * (L.barW * 0.43);
    makeStrutBetween(
      `barrier_rear_strut_${tag}`,
      [sx, L.barH * 0.80, L.wallZ - 0.015 * S],
      [sx, L.baseThick + 0.015 * S, L.rearDeckZ + 0.055 * S],
      0.021 * S, matFrame, { parent: animGroup, embed: 0.018 * S }
    );
    const gusset = makeMesh(`barrier_gusset_${tag}`, gussetGeo, matPlate);
    gusset.position.set(sx, 0, 0);
    animGroup.add(gusset);
  }
  gussetGeo.dispose();

  makeStrutBetween(
    'barrier_rear_crossbrace',
    [-L.barW * 0.43, L.barH * 0.48, L.wallZ - 0.22 * S],
    [L.barW * 0.43, L.barH * 0.48, L.wallZ - 0.22 * S],
    0.016 * S, matPlate, { parent: animGroup, embed: 0.016 * S }
  );

  // Rear asymmetric security utility caddy (+X) with stylized water bottle & cable hook (-X)
  const caddyW = 0.24 * S;
  const caddyH = 0.16 * S;
  const caddyD = 0.12 * S;
  const caddyMesh = markNamedPart(makeMesh('barrier_rear_caddy', makeRecessedPanel(
    caddyW, caddyH, caddyD, 0.018 * S, caddyH * 0.78, 0.006 * S, { upAxis: '+y' }
  ), matPlate));
  caddyMesh.position.set(L.caddyX, L.caddyY, L.caddyZ);
  animGroup.add(caddyMesh);

  const bottleGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.034 * S, 0.11 * S], [0.020 * S, 0.15 * S],
    [0.017 * S, 0.175 * S], [0, 0.175 * S]
  ], 10);
  const bottle = makeMesh('barrier_security_bottle', bottleGeo, matBottle, false);
  bottle.position.set(L.caddyX - 0.042 * S, L.caddyY - caddyH * 0.22, L.caddyZ);
  bottle.rotation.z = 0.06;
  const bottleCap = makeMesh('barrier_bottle_cap', makeLatheProfile([
    [0, 0], [0.019 * S, 0], [0.019 * S, 0.022 * S], [0, 0.022 * S]
  ], 8), matAccent);
  bottleCap.position.set(L.caddyX - 0.052 * S, L.caddyY - caddyH * 0.22 + 0.172 * S, L.caddyZ);
  bottleCap.rotation.z = 0.06;
  animGroup.add(bottle, bottleCap);
  bottleGeo.dispose();

  const hookBase = makeMesh('barrier_rear_hook_base', makeRoundedBox(0.08 * S, 0.07 * S, 0.022 * S, 0.006 * S, 1, 2.5), matHardware);
  hookBase.position.set(-L.barW * 0.22, L.barH * 0.72, L.wallZ - L.wallThick * 0.5 - 0.008 * S);
  const hookArm = makeMesh('barrier_rear_hook_arm', makeRoundedBox(0.024 * S, 0.024 * S, 0.085 * S, 0.007 * S, 1, 2.4), matAccent);
  hookArm.position.set(-L.barW * 0.22, L.barH * 0.71, L.wallZ - L.wallThick * 0.5 - 0.052 * S);
  const hookTip = makeMesh('barrier_rear_hook_tip', makeRoundedBox(0.024 * S, 0.052 * S, 0.024 * S, 0.007 * S, 1, 2.4), matAccent);
  hookTip.position.set(-L.barW * 0.22, L.barH * 0.728, L.wallZ - L.wallThick * 0.5 - 0.084 * S);
  animGroup.add(hookBase, hookArm, hookTip);

  // 6. Hinged folding rear security step (step_fold_pivot)
  const stepPivot = markNamedPart(mountPivotAtLocal('step_fold_pivot', animGroup, [0, L.stepY, L.stepHingeZ], {
    role: 'step_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
    limitsDeg: { x: [-82, 0] }, defaultOpenRatio: openAmount
  }));
  const stepOffset = makeOffsetGroup(stepPivot, 'step_fold_offset', { rot: [-openAmount * 1.36, 0, 0] });

  const stepDeck = markNamedPart(makeMesh('barrier_security_step', bakeConvexEdgeHighlight(
    makeRoundedBox(L.stepW, 0.032 * S, L.stepD, 0.008 * S, 2, smoothVal)
  ), matPlate));
  stepDeck.position.set(0, 0, -L.stepD * 0.5 - 0.012 * S);
  stepOffset.add(stepDeck);

  const stepGripGeo = makeRoundedBox(L.stepW * 0.86, 0.007 * S, 0.026 * S, 0.003 * S, 1, 2.4);
  for (let i = 0; i < 3; i++) {
    const grip = makeMesh(`barrier_step_grip_${i + 1}`, stepGripGeo, matRubber);
    grip.position.set(0, 0.018 * S, -0.058 * S - i * 0.068 * S);
    stepOffset.add(grip);
  }
  stepGripGeo.dispose();

  const hingeBarrelGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.018 * S, 0.064 * S], [0, 0.064 * S]
  ], 10);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const barrel = makeMesh(`barrier_step_hinge_${tag}`, hingeBarrelGeo, matHardware);
    barrel.rotation.z = Math.PI * 0.5;
    barrel.position.set(sgn * (L.stepW * 0.36) + 0.032 * S, 0, 0);
    stepOffset.add(barrel);
  }
  hingeBarrelGeo.dispose();

  // 7. Side interlock couplers & articulated cam-lock lever (lever_pivot)
  const couplerL = markNamedPart(makeMesh('barrier_coupler_l', bakeConvexEdgeHighlight(
    makeRoundedBox(0.058 * S, 0.092 * S, 0.068 * S, 0.010 * S, 2, 2.5)
  ), matHardware));
  couplerL.position.set(L.barW * 0.5 + 0.022 * S, L.barH * 0.56, L.wallZ);
  const couplerPin = makeMesh('barrier_coupler_pin', makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.014 * S, 0.11 * S], [0.020 * S, 0.125 * S], [0, 0.125 * S]
  ], 10), matAccent);
  couplerPin.position.set(L.barW * 0.5 + 0.034 * S, L.barH * 0.56 - 0.048 * S, L.wallZ);
  animGroup.add(couplerL, couplerPin);

  const couplerR = markNamedPart(makeMesh('barrier_coupler_r', bakeConvexEdgeHighlight(
    makeRoundedBox(0.054 * S, 0.096 * S, 0.072 * S, 0.010 * S, 2, 2.5)
  ), matHardware));
  couplerR.position.set(-(L.barW * 0.5 + 0.020 * S), L.barH * 0.56, L.wallZ);
  animGroup.add(couplerR);

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-(L.barW * 0.5 + 0.046 * S), L.barH * 0.56, L.wallZ], {
    role: 'interlock_lever', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
    limitsDeg: { x: [-75, 0] }, defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [-openAmount * 1.18, 0, 0] });
  const leverArm = makeMesh('barrier_lock_arm', bakeConvexEdgeHighlight(
    makeRoundedBox(0.024 * S, 0.16 * S, 0.028 * S, 0.006 * S, 1, 2.5)
  ), matHardware);
  leverArm.position.set(-0.006 * S, 0.065 * S, 0);
  const leverGrip = markNamedPart(makeMesh('barrier_lock_grip', makeRoundedBox(
    0.044 * S, 0.042 * S, 0.078 * S, 0.014 * S, 2, 2.3
  ), matAccent));
  leverGrip.position.set(-0.010 * S, 0.145 * S, 0);
  leverOffset.add(leverArm, leverGrip);

  // 8. Optional overhead stage-pit LED safety beacon rig (structure knob)
  if (hasBeaconRig) {
    const rigTopY = L.barH + 0.14 * S;
    const rigZ = L.wallZ - 0.026 * S;
    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const bx = sgn * (L.barW * 0.34);
      makeStrutBetween(
        `barrier_beacon_post_${tag}`,
        [bx, L.bolsterY, rigZ],
        [bx, rigTopY, rigZ],
        0.014 * S, matHardware, { parent: animGroup, embed: 0.016 * S }
      );
      const podBase = makeMesh(`barrier_beacon_base_${tag}`, makeLatheProfile([
        [0, 0], [0.036 * S, 0], [0.034 * S, 0.024 * S], [0, 0.024 * S]
      ], 12), matRubber);
      podBase.position.set(bx, rigTopY + 0.006 * S, rigZ);
      const podCore = makeMesh(`barrier_beacon_core_${tag}`, makeLatheProfile([
        [0, 0], [0.020 * S, 0], [0.020 * S, 0.036 * S], [0.012 * S, 0.046 * S], [0, 0.046 * S]
      ], 10), matLed, false);
      podCore.position.set(bx, rigTopY + 0.024 * S, rigZ);
      const podLens = makeMesh(`barrier_beacon_lens_${tag}`, makeLatheProfile([
        [0, 0], [0.031 * S, 0], [0.030 * S, 0.044 * S], [0.020 * S, 0.058 * S], [0, 0.058 * S]
      ], 12), matGlass, false);
      podLens.position.set(bx, rigTopY + 0.026 * S, rigZ);
      animGroup.add(podBase, podCore, podLens);
    }
    const beaconBar = markNamedPart(makeMesh('barrier_beacon_bar', bakeConvexEdgeHighlight(
      makeRoundedBox(L.barW * 0.76, 0.026 * S, 0.032 * S, 0.008 * S, 2, smoothVal)
    ), matPlate));
    beaconBar.position.set(0, rigTopY, rigZ);
    animGroup.add(beaconBar);
  }

  // Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.barH, L.wallZ + 0.008 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [L.caddyX, L.caddyY + 0.01 * S, L.caddyZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('seat_point', stepOffset, [0, 0.022 * S, -L.stepD * 0.5 - 0.012 * S], [0, Math.PI, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addCollider({
    name: 'col_barrier_wall',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.barH * 0.52, L.wallZ],
    halfExtents: [L.barW * 0.52, L.barH * 0.50, 0.09 * S],
    layer: 'prop'
  });
  addCollider({
    name: 'col_barrier_base',
    type: 'box',
    parentNode: animGroup,
    center: [0, 0.06 * S, (L.frontDeckZ + L.rearDeckZ) * 0.5],
    halfExtents: [L.barW * 0.50, 0.06 * S, (L.frontDeckZ - L.rearDeckZ) * 0.5],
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