// Asset: aluminum_film_canister | Pack: retro_tech | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'aluminum_film_canister',
  name: 'Aluminum Film Canister',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'retro_collectible', 'customizable_colorway'],
  sceneTags: ['retro_tech', 'photography', 'film', 'canister', 'aluminum', 'analog', 'darkroom', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow aluminum canister cavity for 35mm film rolls or small pickups',
    top_stack: 'Top center of the knurled screw lid for stacking small studio props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_silver',
      options: ['brushed_silver', 'vintage_amber', 'darkroom_black']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    canisterHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.44,
      max: 0.72,
      step: 0.04
    },
    hasFilmRoll: {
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
      label: 'Classic Silver 35mm Canister',
      values: { colorway: 'brushed_silver', accentColor: '', canisterHeight: 0.56, hasFilmRoll: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Canister',
      values: { colorway: 'darkroom_black', accentColor: '', canisterHeight: 0.44, hasFilmRoll: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Tall Studio Bulk Canister',
      values: { colorway: 'vintage_amber', accentColor: '', canisterHeight: 0.72, hasFilmRoll: true, openAmount: 0.5, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Darkroom Safelight Open',
      values: { colorway: 'darkroom_black', accentColor: '#FF3B6B', canisterHeight: 0.60, hasFilmRoll: true, openAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Slim Amber Empty Tube',
      values: { colorway: 'vintage_amber', accentColor: '#00E5FF', canisterHeight: 0.68, hasFilmRoll: false, openAmount: 0.3, nightMode: false, scale: 0.90 }
    }
  },
  relatedAssets: [
    'vintage_35mm_slr_camera',
    'darkroom_safelight_lamp',
    'analog_light_meter',
    'film_developing_tank'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_silver', 'vintage_amber', 'darkroom_black'], 'brushed_silver');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const canisterHeight = clamp(options.canisterHeight, 0.44, 0.72, 0.56);
  const hasFilmRoll = options.hasFilmRoll !== undefined ? Boolean(options.hasFilmRoll) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, canisterHeight, hasFilmRoll, openAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    brushed_silver: { alum: '#C4CDD6', trim: '#DCE3EA', brass: '#D4A24C', rubber: '#2B3038', cassette: '#D8962E', film: '#5C3018', led: '#FF3B6B' },
    vintage_amber:  { alum: '#C8B08A', trim: '#E5CFA6', brass: '#C98A32', rubber: '#332924', cassette: '#2F6FD6', film: '#4F2816', led: '#FF9E2C' },
    darkroom_black: { alum: '#424954', trim: '#8F9AA8', brass: '#D4A24C', rubber: '#1F2329', cassette: '#C93B4B', film: '#4A2414', led: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_silver;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const dockH = 0.044 * S;
  const footH = 0.012 * S;
  const bodyH = canisterHeight * S;
  const rBody = 0.168 * S;
  const rInner = 0.144 * S;
  const rNeck = 0.154 * S;
  const rLid = 0.178 * S;
  const rLidInner = 0.162 * S;
  const rDock = 0.184 * S;
  const floorThick = 0.030 * S;
  const neckH = 0.068 * S;
  const lidH = 0.092 * S;
  const lidSkirtDrop = 0.048 * S;
  const lidTopY = lidH - lidSkirtDrop;
  const lidHingeY = footH + dockH + bodyH;
  const cavityFloorY = footH + dockH + floorThick;
  const cavityH = bodyH - floorThick;
  const rCassette = 0.102 * S;
  const cassetteH = Math.min(cavityH * 0.78, 0.34 * S);
  const rSpindle = 0.036 * S;
  const spindleH = 0.046 * S;
  const knurlCount = 16;

  const L = strictLayout({
    S, dockH, footH, bodyH, rBody, rInner, rNeck, rLid, rLidInner, rDock,
    floorThick, neckH, lidH, lidSkirtDrop, lidTopY, lidHingeY, cavityFloorY, cavityH,
    rCassette, cassetteH, rSpindle, spindleH, knurlCount
  });

  const matAlum = makeMat('mat_canister_alum', 'primary_surface', {
    color: pal.alum, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.92,
    microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_canister_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.94
  });
  const matBrass = makeMat('mat_canister_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_canister_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matFelt = makeMat('mat_canister_felt', 'cloth_accent', {
    color: '#252830', roughness: 0.90, metalness: 0.0, microKind: 'cloth'
  });
  const matCassette = makeMat('mat_film_cassette', 'primary_surface', {
    color: pal.cassette, roughness: 0.38, metalness: 0.42, hdrMetalness: 0.78
  });
  const matFilmStrip = makeMat('mat_film_strip', 'secondary_trim', {
    color: pal.film, roughness: 0.14, metalness: 0.08
  });
  const matLed = makeMat('mat_safelight_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.40 : 0.20,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.20,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_silver;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_canister_alum) matByName.mat_canister_alum.color.set(p.alum);
    if (matByName.mat_canister_trim) matByName.mat_canister_trim.color.set(p.trim);
    if (matByName.mat_canister_brass) matByName.mat_canister_brass.color.set(p.brass);
    if (matByName.mat_canister_rubber) matByName.mat_canister_rubber.color.set(p.rubber);
    if (matByName.mat_film_cassette) matByName.mat_film_cassette.color.set(p.cassette);
    if (matByName.mat_film_strip) matByName.mat_film_strip.color.set(p.film);
    if (matByName.mat_safelight_led) {
      matByName.mat_safelight_led.color.set(lHex);
      setDayEmissive(matByName.mat_safelight_led, lHex, 0.20);
      setNightEmissive(matByName.mat_safelight_led, lHex, 1.40);
    }
  });

  const radialSeg = lodSeg(24, 16);

  const dockProfile = [
    [0, 0],
    [L.rDock * 0.94, 0],
    [L.rDock, 0.008 * S],
    [L.rDock, L.dockH - 0.008 * S],
    [L.rDock * 0.95, L.dockH],
    [L.rBody * 0.92, L.dockH],
    [0, L.dockH]
  ];
  const dockGeo = makeLatheProfile(dockProfile, radialSeg);
  const dockMesh = markNamedPart(makeMesh('rubber_dock_base', dockGeo, matRubber));
  dockMesh.position.set(0, L.footH, 0);
  animGroup.add(dockMesh);
  dockGeo.dispose();

  const footGeo = makeRoundedBox(0.056 * S, L.footH + 0.006 * S, 0.056 * S, 0.008 * S, 1, 2.5);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI) * 0.5 + Math.PI * 0.25;
    const foot = makeMesh(`dock_foot_${i + 1}`, footGeo, matRubber);
    foot.position.set(Math.cos(ang) * L.rDock * 0.68, (L.footH + 0.006 * S) * 0.5, Math.sin(ang) * L.rDock * 0.68);
    foot.rotation.y = -ang;
    animGroup.add(foot);
  }
  footGeo.dispose();

  const bodyProfile = [
    [0, 0],
    [L.rBody * 0.90, 0],
    [L.rBody * 0.98, 0.010 * S],
    [L.rBody * 1.02, 0.022 * S],
    [L.rBody, 0.036 * S],
    [L.rBody, L.bodyH - L.neckH - 0.024 * S],
    [L.rBody * 1.02, L.bodyH - L.neckH - 0.012 * S],
    [L.rNeck, L.bodyH - L.neckH],
    [L.rNeck, L.bodyH - 0.006 * S],
    [L.rNeck - 0.005 * S, L.bodyH],
    [L.rInner + 0.004 * S, L.bodyH],
    [L.rInner, L.bodyH - 0.008 * S],
    [L.rInner, L.floorThick + 0.006 * S],
    [L.rInner - 0.008 * S, L.floorThick],
    [0, L.floorThick]
  ];
  const bodyGeo = makeLatheProfile(bodyProfile, radialSeg);
  const bodyMesh = markNamedPart(makeMesh('canister_body', bodyGeo, matAlum));
  bodyMesh.position.set(0, L.footH + L.dockH - 0.004 * S, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const threadGeo = new THREE.TorusGeometry(L.rNeck + 0.003 * S, 0.0045 * S, 6, radialSeg);
  for (let i = 0; i < 3; i++) {
    const thread = makeMesh(`neck_thread_${i + 1}`, threadGeo, matTrim);
    thread.rotation.x = Math.PI * 0.5;
    thread.position.set(0, L.lidHingeY - L.neckH * (0.24 + i * 0.25), 0);
    animGroup.add(thread);
  }
  threadGeo.dispose();

  const bezelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.036 * S, 0.024 * S], [0.036 * S, 0.024 * S], [0.036 * S, -0.024 * S], [-0.036 * S, -0.024 * S]],
    0.024 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));
  const bezelMesh = markNamedPart(makeMesh('front_safelight_bezel', bezelGeo, matBrass));
  bezelMesh.position.set(0, L.footH + L.dockH * 0.55, L.rDock - 0.004 * S);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.013 * S, 10, 8);
  const ledMesh = markNamedPart(makeMesh('front_safelight_led', ledGeo, matLed, false));
  ledMesh.scale.set(1.25, 0.85, 0.65);
  ledMesh.position.set(0, L.footH + L.dockH * 0.55, L.rDock + 0.011 * S);
  animGroup.add(ledMesh);
  ledGeo.dispose();

  const hingeBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.082 * S, 0.036 * S, 0.008 * S, 1, 2.5));
  const hingeBracket = markNamedPart(makeMesh('rear_hinge_bracket', hingeBracketGeo, matBrass));
  hingeBracket.position.set(0, L.lidHingeY - L.neckH - 0.036 * S, -(L.rBody + 0.006 * S));
  animGroup.add(hingeBracket);
  hingeBracketGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  for (const [idx, sx] of [[-1], [1]].entries()) {
    const side = sx[0];
    const rivet = makeMesh(`rear_hinge_rivet_${idx + 1}`, rivetGeo, matTrim);
    rivet.position.set(side * 0.020 * S, L.lidHingeY - L.neckH - 0.052 * S, -(L.rBody + 0.024 * S));
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  const lanyardGeo = new THREE.TorusGeometry(0.026 * S, 0.0055 * S, 8, 16);
  const lanyardRing = markNamedPart(makeMesh('rear_lanyard_ring', lanyardGeo, matTrim));
  lanyardRing.rotation.x = 0.25;
  lanyardRing.position.set(0, L.footH + L.dockH * 0.55, -(L.rDock + 0.014 * S));
  animGroup.add(lanyardRing);
  lanyardGeo.dispose();

  const matFrontLabel = makeCanvasDecal('mat_canister_front_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F7EFE0';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#D98E2B';
    ctx2d.fillRect(0, 0, w, 46);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(0, 46, w, 14);
    ctx2d.fillStyle = '#252A32';
    ctx2d.fillRect(0, h - 38, w, 38);
    ctx2d.strokeStyle = '#252A32';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#1E2229';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('CHRONO 400', w * 0.5, 132, w - 48);
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillStyle = '#3E4652';
    ctx2d.fillText('35MM PANCHROMATIC · 36 EXP', w * 0.5, 182, w - 48);
    ctx2d.fillStyle = '#F7EFE0';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('ISO 400 / 27°   PROCESS C-41', w * 0.5, h - 12, w - 48);
  }, { width: 512, height: 256, roughness: 0.52, metalness: 0.05 });

  mountSurfaceDecal('canister_front_label', bodyMesh, matFrontLabel, [L.rBody * 1.48, Math.min(L.bodyH * 0.48, 0.24 * S)], {
    face: '+z',
    offsetUV: [0, -0.024 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  const matBackChart = makeCanvasDecal('mat_canister_back_chart', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#262C35';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('EXPOSURE LOG', w * 0.5, 42, w - 32);
    ctx2d.strokeStyle = '#6E7A8A';
    ctx2d.lineWidth = 2;
    for (let row = 0; row < 3; row++) {
      const yLine = 82 + row * 34;
      ctx2d.beginPath();
      ctx2d.moveTo(24, yLine);
      ctx2d.lineTo(w - 24, yLine);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#DCE3EA';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('DATE:', 26, 74, w - 52);
    ctx2d.fillText('LENS:', 26, 108, w - 52);
    ctx2d.fillText('PUSH:', 26, 142, w - 52);
  }, { width: 256, height: 192, roughness: 0.48, metalness: 0.12 });

  mountSurfaceDecal('canister_back_chart', bodyMesh, matBackChart, [L.rBody * 1.05, Math.min(L.bodyH * 0.38, 0.18 * S)], {
    face: '-z',
    offsetUV: [0, -0.065 * S],
    surfaceOffset: 0.0045 * S,
    conformToSurface: 'auto',
    parent: animGroup
  });

  if (hasFilmRoll) {
    const cassetteGeo = makeLatheProfile([
      [0, 0],
      [L.rCassette, 0],
      [L.rCassette, L.cassetteH],
      [0, L.cassetteH]
    ], lodSeg(20, 14));
    const cassetteMesh = markNamedPart(makeMesh('film_cassette_body', cassetteGeo, matCassette));
    cassetteMesh.position.set(0, L.cavityFloorY + 0.004 * S, 0);
    animGroup.add(cassetteMesh);
    cassetteGeo.dispose();

    const capGeo = makeLatheProfile([
      [0, 0],
      [L.rCassette + 0.006 * S, 0],
      [L.rCassette + 0.006 * S, 0.018 * S],
      [L.rCassette * 0.88, 0.022 * S],
      [0, 0.022 * S]
    ], lodSeg(20, 14));
    const capBot = makeMesh('film_cassette_cap_bot', capGeo, matRubber);
    capBot.position.set(0, L.cavityFloorY + 0.002 * S, 0);
    animGroup.add(capBot);

    const capTop = makeMesh('film_cassette_cap_top', capGeo, matRubber);
    capTop.position.set(0, L.cavityFloorY + L.cassetteH - 0.016 * S, 0);
    animGroup.add(capTop);
    capGeo.dispose();

    const spindleGeo = makeLatheProfile([
      [0, 0],
      [L.rSpindle, 0],
      [L.rSpindle, L.spindleH - 0.006 * S],
      [L.rSpindle * 0.84, L.spindleH],
      [0, L.spindleH]
    ], lodSeg(16, 12));
    const spindleMesh = markNamedPart(makeMesh('film_spool_spindle', spindleGeo, matRubber));
    spindleMesh.position.set(0, L.cavityFloorY + L.cassetteH + 0.004 * S, 0);
    animGroup.add(spindleMesh);
    spindleGeo.dispose();

    const slotBarGeo = makeRoundedBox(L.rSpindle * 1.45, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.2);
    const slotBar = makeMesh('film_spool_slot_bar', slotBarGeo, matTrim);
    slotBar.position.set(0, L.cavityFloorY + L.cassetteH + L.spindleH + 0.001 * S, 0);
    animGroup.add(slotBar);
    slotBarGeo.dispose();

    const feltGeo = makeRoundedBox(0.028 * S, L.cassetteH * 0.86, 0.030 * S, 0.006 * S, 1, 2.4);
    const feltMesh = makeMesh('film_light_trap_felt', feltGeo, matFelt);
    feltMesh.position.set(0, L.cavityFloorY + L.cassetteH * 0.5, L.rCassette + 0.006 * S);
    animGroup.add(feltMesh);
    feltGeo.dispose();

    const leaderPts = [
      [0, L.cavityFloorY + L.cassetteH * 0.48, L.rCassette + 0.014 * S],
      [0.048 * S, L.cavityFloorY + L.cassetteH * 0.50, L.rCassette + 0.022 * S],
      [0.095 * S, L.cavityFloorY + L.cassetteH * 0.52, L.rCassette * 0.52],
      [0.118 * S, L.cavityFloorY + L.cassetteH * 0.53, -0.010 * S]
    ];
    const leaderGeo = makeTaperedTube(leaderPts, [L.cassetteH * 0.36, L.cassetteH * 0.35, L.cassetteH * 0.32, L.cassetteH * 0.18], 16, 6, {
      profile: 'ribbon',
      aspect: 0.055,
      normalHint: [0, 1, 0]
    });
    const leaderMesh = markNamedPart(makeMesh('film_leader_strip', leaderGeo, matFilmStrip));
    animGroup.add(leaderMesh);
    leaderGeo.dispose();
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, -L.rLid], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.55, 0, 0] });

  const lidProfile = [
    [0, L.lidTopY - 0.016 * S],
    [L.rLidInner - 0.008 * S, L.lidTopY - 0.016 * S],
    [L.rLidInner, L.lidTopY - 0.022 * S],
    [L.rLidInner, -L.lidSkirtDrop + 0.006 * S],
    [L.rLidInner + 0.006 * S, -L.lidSkirtDrop],
    [L.rLid - 0.006 * S, -L.lidSkirtDrop],
    [L.rLid, -L.lidSkirtDrop + 0.008 * S],
    [L.rLid, L.lidTopY - 0.014 * S],
    [L.rLid * 0.93, L.lidTopY],
    [L.rLid * 0.78, L.lidTopY],
    [L.rLid * 0.74, L.lidTopY - 0.006 * S],
    [0, L.lidTopY - 0.006 * S]
  ];
  const lidGeo = makeLatheProfile(lidProfile, radialSeg);
  const lidMesh = markNamedPart(makeMesh('canister_lid', lidGeo, matTrim));
  lidMesh.position.set(0, 0, L.rLid);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const gasketGeo = new THREE.TorusGeometry(L.rLidInner - 0.003 * S, 0.0065 * S, 8, radialSeg);
  const gasketMesh = makeMesh('lid_gasket_ring', gasketGeo, matRubber);
  gasketMesh.rotation.x = Math.PI * 0.5;
  gasketMesh.position.set(0, -L.lidSkirtDrop + 0.012 * S, L.rLid);
  lidOffset.add(gasketMesh);
  gasketGeo.dispose();

  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.036 * S, 0.036 * S, 0.008 * S, 1, 2.5));
  const knuckleMesh = makeMesh('lid_hinge_knuckle', knuckleGeo, matBrass);
  knuckleMesh.position.set(0, -0.016 * S, 0.004 * S);
  lidOffset.add(knuckleMesh);
  knuckleGeo.dispose();

  const knurlGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.lidH * 0.68, 0.014 * S, 0.004 * S, 1, 2.4));
  for (let i = 0; i < L.knurlCount; i++) {
    const ang = (i / L.knurlCount) * Math.PI * 2;
    const rib = makeMesh(`lid_knurl_${i + 1}`, knurlGeo, matAlum);
    rib.position.set(
      Math.sin(ang) * (L.rLid + 0.002 * S),
      L.lidTopY - L.lidH * 0.50,
      L.rLid + Math.cos(ang) * (L.rLid + 0.002 * S)
    );
    rib.rotation.y = ang;
    lidOffset.add(rib);
  }
  knurlGeo.dispose();

  const matTopMedallion = makeCanvasDecal('mat_lid_top_medallion', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#CFD7DF';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#525964';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = '#8F9AA8';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.36, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#2B3038';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('35MM', cx, cy + 6, w * 0.62);
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillStyle = '#4B5563';
    ctx2d.fillText('AL-6061 · SEALED', cx, cy + 40, w * 0.62);
  }, { width: 256, height: 256, roughness: 0.30, metalness: 0.45, clipCircle: true });

  const medallionDiam = L.rLid * 1.38;
  mountSurfaceDecal('lid_top_medallion', lidMesh, matTopMedallion, [medallionDiam, medallionDiam], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + L.cavityH * 0.45, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidTopY, L.rLid], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_canister_body',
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