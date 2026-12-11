// Asset: police_riot_barricade | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Tactical deployable police crowd-control barricade with hinged upper ballistic shield, folding rear braces & dual strobe beacons.

export const meta = {
  id: 'police_riot_barricade',
  name: 'Police Riot Barricade',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.05,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'deployable_cover', 'openable_shield', 'customizable_colorway'],
  sceneTags: ['police', 'riot', 'barricade', 'checkpoint', 'urban', 'hazard', 'tactical'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Upper edge of deployable ballistic shield for mounting signs or light props',
    slot_1: 'Front stanchion tactical mount for warning cones, flares, or status beacons',
    slot_2: 'Rear service rail mount for portable radio packs or crowd-control gear'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'metro_police',
      options: ['metro_police', 'hazard_construction', 'tactical_swat']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barricadeWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.70,
      min: 1.20,
      max: 2.20,
      step: 0.10
    },
    hasStrobeBeacon: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBallastBags: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Metro Police Barricade',
      values: { colorway: 'metro_police', accentColor: '', barricadeWidth: 1.70, hasStrobeBeacon: true, hasBallastBags: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Alley Barrier',
      values: { colorway: 'hazard_construction', accentColor: '', barricadeWidth: 1.20, hasStrobeBeacon: false, hasBallastBags: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Heavy Riot Blockade',
      values: { colorway: 'tactical_swat', accentColor: '', barricadeWidth: 2.20, hasStrobeBeacon: true, hasBallastBags: true, openAmount: 0.9, nightMode: false }
    },
    night_or_state: {
      label: 'Night Checkpoint Strobe',
      values: { colorway: 'metro_police', accentColor: '#00E5FF', barricadeWidth: 1.80, hasStrobeBeacon: true, hasBallastBags: false, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Ballasted Deployed Roadblock',
      values: { colorway: 'hazard_construction', accentColor: '#FF9E2C', barricadeWidth: 1.50, hasStrobeBeacon: false, hasBallastBags: true, openAmount: 1.0, nightMode: false }
    }
  },
  relatedAssets: [
    'traffic_warning_cone',
    'portable_floodlight_tower',
    'concrete_jersey_barrier',
    'police_checkpoint_booth'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeLatheProfile, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['metro_police', 'hazard_construction', 'tactical_swat'], 'metro_police');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barricadeWidth = clamp(options.barricadeWidth, 1.20, 2.20, 1.70);
  const hasStrobeBeacon = options.hasStrobeBeacon !== undefined ? Boolean(options.hasStrobeBeacon) : true;
  const hasBallastBags = options.hasBallastBags !== undefined ? Boolean(options.hasBallastBags) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, barricadeWidth, hasStrobeBeacon, hasBallastBags, openAmount, nightMode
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
    metro_police: {
      body: '#244A86',
      frame: '#434C59',
      bag: '#8D806B',
      stripeA: '#F5C428',
      stripeB: '#1E242B',
      ledL: '#FF3B4B',
      ledR: '#00C8FF',
      labelTitle: 'POLICE LINE',
      labelSub: 'DO NOT CROSS'
    },
    hazard_construction: {
      body: '#D97B1E',
      frame: '#3A414A',
      bag: '#9B896D',
      stripeA: '#F7CE2E',
      stripeB: '#1C2026',
      ledL: '#FF8C1A',
      ledR: '#FFAE2B',
      labelTitle: 'RESTRICTED',
      labelSub: 'KEEP CLEAR'
    },
    tactical_swat: {
      body: '#323A46',
      frame: '#262C35',
      bag: '#555E52',
      stripeA: '#D9E2EC',
      stripeB: '#1B2028',
      ledL: '#FF3355',
      ledR: '#3A8CFF',
      labelTitle: 'TACTICAL ZONE',
      labelSub: 'AUTHORIZED ONLY'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.metro_police;
  const ledRHex = resolveHex(accentColor, pal.ledR);
  const ledLHex = pal.ledL;

  const barW = barricadeWidth;
  const footW = 0.16;
  const footD = 0.68;
  const padH = 0.024;
  const skidH = 0.048;
  const footH = padH + skidH - 0.004;
  const postW = 0.074;
  const postD = 0.086;
  const postH = 0.96;
  const postX = barW * 0.5 - 0.095;
  const postBotY = footH - 0.012;
  const postTopY = postBotY + postH;
  const railSpanW = postX * 2 - postW + 0.036;
  const lowerRailY = 0.23;
  const upperRailY = postTopY - 0.052;
  const boardW = postX * 2 - postW - 0.024;
  const boardH = 0.56;
  const boardD = 0.092;
  const boardY = 0.60;
  const boardZ = 0.014;
  const lidHingeY = postTopY + 0.014;
  const lidHingeZ = -0.032;
  const shieldW = postX * 2 - postW - 0.044;
  const shieldLen = 0.36;
  const shieldThick = 0.038;
  const braceHingeY = 0.44;
  const ctrlW = 0.24;
  const ctrlH = 0.20;
  const ctrlD = 0.076;
  const rRivet = 0.010;
  const rBeacon = 0.046;
  const rCable = 0.009;
  const smoothK = roleProfile.smoothness || 2.45;

  const L = strictLayout({
    barW, footW, footD, padH, skidH, footH,
    postW, postD, postH, postX, postBotY, postTopY,
    railSpanW, lowerRailY, upperRailY,
    boardW, boardH, boardD, boardY, boardZ,
    lidHingeY, lidHingeZ, shieldW, shieldLen, shieldThick,
    braceHingeY, ctrlW, ctrlH, ctrlD,
    rRivet, rBeacon, rCable, smoothK
  });

  const matBody = makeMat('mat_barricade_body', 'primary_surface', {
    color: pal.body, roughness: 0.46, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matFrame = makeMat('mat_barricade_frame', 'metal_hardware', {
    color: pal.frame, roughness: 0.30, metalness: 0.55, hdrMetalness: 0.88,
    weathering: 'subtle'
  });
  const matChrome = makeMat('mat_barricade_chrome', 'metal_hardware', {
    color: '#B8C4D0', roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_barricade_rubber', 'secondary_trim', {
    color: '#2A2F36', roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matSandbag = makeMat('mat_barricade_sandbag', 'cloth_accent', {
    color: pal.bag, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_barricade_glass', 'glass_clear', {
    color: '#9BD9F5', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.38, depthWrite: false
  });
  const matLedL = makeMat('mat_strobe_led_l', 'emissive_core', {
    color: ledLHex, roughness: 0.14, metalness: 0.10,
    emissive: ledLHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledLHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledLHex, nightEmissiveIntensity: 1.45
  });
  const matLedR = makeMat('mat_strobe_led_r', 'emissive_core', {
    color: ledRHex, roughness: 0.14, metalness: 0.10,
    emissive: ledRHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledRHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledRHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matCtrlLed = makeMat('mat_ctrl_status_led', 'emissive_core', {
    color: '#3FB950', roughness: 0.16, metalness: 0.08,
    emissive: '#3FB950', emissiveIntensity: nightMode ? 1.25 : 0.25,
    dayEmissive: '#3FB950', dayEmissiveIntensity: 0.25,
    nightEmissive: '#3FB950', nightEmissiveIntensity: 1.25
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.metro_police;
    const rLedHex = rHex(applied.accentColor, p.ledR);
    if (matByName.mat_barricade_body) matByName.mat_barricade_body.color.set(p.body);
    if (matByName.mat_barricade_frame) matByName.mat_barricade_frame.color.set(p.frame);
    if (matByName.mat_barricade_sandbag) matByName.mat_barricade_sandbag.color.set(p.bag);
    if (matByName.mat_strobe_led_l) {
      matByName.mat_strobe_led_l.color.set(p.ledL);
      setDayEmissive(matByName.mat_strobe_led_l, p.ledL, 0.22);
      setNightEmissive(matByName.mat_strobe_led_l, p.ledL, 1.45);
    }
    if (matByName.mat_strobe_led_r) {
      matByName.mat_strobe_led_r.color.set(rLedHex);
      setDayEmissive(matByName.mat_strobe_led_r, rLedHex, 0.22);
      setNightEmissive(matByName.mat_strobe_led_r, rLedHex, 1.45);
    }
    if (matByName.mat_ctrl_status_led) {
      setDayEmissive(matByName.mat_ctrl_status_led, '#3FB950', 0.25);
      setNightEmissive(matByName.mat_ctrl_status_led, '#3FB950', 1.25);
    }
  });

  const padGeo = makeRoundedBox(L.footW + 0.014, L.padH, L.footD + 0.016, 0.006, { segments: 2, smoothness: L.smoothK });
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.footW, L.skidH, L.footD, 0.012, { segments: 2, smoothness: L.smoothK, taper: 0.90 }));
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW, L.postH, L.postD, 0.012, { segments: 2, smoothness: L.smoothK }));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.028, 0.044, L.postD + 0.028, 0.008, { segments: 1, smoothness: L.smoothK }));
  const capGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.postW + 0.016, 0.026, L.postD + 0.016, 0.008, { segments: 1, smoothness: L.smoothK }));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * L.postX;

    const pad = makeMesh(`barricade_pad_${tag}`, padGeo, matRubber);
    pad.position.set(px, L.padH * 0.5, 0);
    animGroup.add(pad);

    const skid = markNamedPart(makeMesh(`barricade_skid_${tag}`, skidGeo, matFrame));
    skid.position.set(px, L.padH - 0.004 + L.skidH * 0.5, 0);
    animGroup.add(skid);

    const post = markNamedPart(makeMesh(`barricade_post_${tag}`, postGeo, matFrame));
    post.position.set(px, L.postBotY + L.postH * 0.5, 0);
    animGroup.add(post);

    const collar = makeMesh(`barricade_post_collar_${tag}`, collarGeo, matBody);
    collar.position.set(px, L.footH + 0.018, 0);
    animGroup.add(collar);

    const cap = makeMesh(`barricade_post_cap_${tag}`, capGeo, matChrome);
    cap.position.set(px, L.postTopY + 0.008, 0);
    animGroup.add(cap);

    for (const sz of [-1, 1]) {
      const bolt = makeMesh(`skid_bolt_${tag}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matChrome);
      bolt.position.set(px, L.footH + 0.003, sz * (L.footD * 0.5 - 0.06));
      animGroup.add(bolt);
    }

    const bracePivot = markNamedPart(mountPivotAtLocal(`brace_${tag}_pivot`, animGroup, [px, L.braceHingeY, -L.postD * 0.5], {
      role: 'stabilizer_brace',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [0, 48] }
    }));
    const braceKnuckle = makeMesh(`brace_knuckle_${tag}`, makeRoundedBox(0.056, 0.048, 0.044, 0.008, { segments: 1, smoothness: L.smoothK }), matChrome);
    braceKnuckle.position.set(0, 0, -0.010);
    bracePivot.add(braceKnuckle);

    const braceFootPos = [0, -L.braceHingeY + 0.022, -0.25];
    makeStrutBetween(`brace_strut_${tag}`, [0, 0, -0.012], braceFootPos, [0.018, 0.016], matFrame, {
      embed: 0.016, radialSeg: 8, parent: bracePivot
    });
    const braceShoe = makeMesh(`brace_shoe_${tag}`, makeRoundedBox(0.088, 0.026, 0.11, 0.006, { segments: 1, smoothness: L.smoothK }), matRubber);
    braceShoe.position.set(0, -L.braceHingeY + 0.013, -0.25);
    bracePivot.add(braceShoe);
  }
  padGeo.dispose(); skidGeo.dispose(); postGeo.dispose(); collarGeo.dispose(); capGeo.dispose();

  const lowerRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railSpanW, 0.064, 0.054, 0.010, { segments: 1, smoothness: L.smoothK }));
  const lowerRail = markNamedPart(makeMesh('barricade_lower_rail', lowerRailGeo, matFrame));
  lowerRail.position.set(0, L.lowerRailY, 0);
  animGroup.add(lowerRail);
  lowerRailGeo.dispose();

  const upperRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railSpanW, 0.068, 0.062, 0.012, { segments: 1, smoothness: L.smoothK }));
  const upperRail = markNamedPart(makeMesh('barricade_upper_rail', upperRailGeo, matFrame));
  upperRail.position.set(0, L.upperRailY, 0);
  animGroup.add(upperRail);
  upperRailGeo.dispose();

  makeStrutBetween('rear_x_strut_1', [-L.postX + 0.02, L.lowerRailY, -0.046], [L.postX - 0.02, L.upperRailY - 0.02, -0.046], [0.012, 0.012], matFrame, {
    embed: 0.018, radialSeg: 8, parent: animGroup
  });
  makeStrutBetween('rear_x_strut_2', [L.postX - 0.02, L.lowerRailY, -0.064], [-L.postX + 0.02, L.upperRailY - 0.02, -0.064], [0.012, 0.012], matFrame, {
    embed: 0.018, radialSeg: 8, parent: animGroup
  });

  const boardGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.boardW, L.boardH, L.boardD, 0.036, 0.018, 0.010, { upAxis: '+z' }));
  const boardMesh = markNamedPart(makeMesh('barricade_board', boardGeo, matBody));
  boardMesh.position.set(0, L.boardY, L.boardZ);
  animGroup.add(boardMesh);
  boardGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062, 0.048, 0.056, 0.008, { segments: 1, smoothness: L.smoothK }));
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const brk = makeMesh(`board_bracket_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, bracketGeo, matChrome);
      brk.position.set(sx * (L.postX - L.postW * 0.5 - 0.004), L.boardY + sy * (L.boardH * 0.34), L.boardZ - 0.012);
      animGroup.add(brk);

      const rv = makeMesh(`board_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matChrome);
      rv.position.set(sx * (L.boardW * 0.5 - 0.020), L.boardY + sy * (L.boardH * 0.42), L.boardZ + L.boardD * 0.5 + 0.003);
      animGroup.add(rv);
    }
  }
  bracketGeo.dispose();

  const matSignDecal = makeCanvasDecal('mat_barricade_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.stripeB;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.save();
    ctx2d.fillStyle = pal.stripeA;
    const stripeW = 36;
    for (let x = -h; x < w + h; x += stripeW * 2) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + stripeW, 0);
      ctx2d.lineTo(x + stripeW - h * 0.65, h);
      ctx2d.lineTo(x - h * 0.65, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.restore();
    ctx2d.fillStyle = '#181E26';
    ctx2d.fillRect(36, 42, w - 72, h - 84);
    ctx2d.strokeStyle = pal.stripeA;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(42, 48, w - 84, h - 96);
    ctx2d.fillStyle = '#F8FAFC';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.labelTitle, w * 0.5, h * 0.43, w - 110);
    ctx2d.fillStyle = pal.stripeA;
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText(pal.labelSub, w * 0.5, h * 0.68, w - 110);
  }, { width: 512, height: 256, roughness: 0.36, metalness: 0.12, transparent: false });

  mountSurfaceDecal('barricade_front_sign', boardMesh, matSignDecal, [L.boardW - 0.088, L.boardH - 0.088], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.018,
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  const matRearPlate = makeCanvasDecal('mat_barricade_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252C36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9BA7B4';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6EDF3';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('UNIT #PD-042', w * 0.5, h * 0.36, w - 32);
    ctx2d.fillStyle = '#9BA7B4';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('CLASS-III BARRIER', w * 0.5, h * 0.68, w - 32);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.25, transparent: false });

  mountSurfaceDecal('barricade_rear_plate', boardMesh, matRearPlate, [0.30, 0.15], {
    face: '-z',
    offsetUV: [L.boardW * 0.20, 0.04],
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  const ctrlGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.ctrlW, L.ctrlH, L.ctrlD, 0.018, 0.012, 0.006, { upAxis: '-z' }));
  const ctrlBox = markNamedPart(makeMesh('rear_control_box', ctrlGeo, matFrame));
  ctrlBox.position.set(L.boardW * 0.22, L.boardY - 0.02, L.boardZ - L.boardD * 0.5 - L.ctrlD * 0.5 + 0.008);
  animGroup.add(ctrlBox);
  ctrlGeo.dispose();

  const ctrlLed = makeMesh('rear_control_led', new THREE.SphereGeometry(0.012, 8, 6), matCtrlLed, false);
  ctrlLed.position.set(L.boardW * 0.22 + 0.06, L.boardY + 0.03, L.boardZ - L.boardD * 0.5 - L.ctrlD + 0.014);
  animGroup.add(ctrlLed);

  for (const [ci, cy] of [[1, 0.42], [2, 0.78]]) {
    const hookPts = [
      [L.postX + L.postW * 0.5 - 0.008, cy, 0],
      [L.postX + L.postW * 0.5 + 0.048, cy, 0],
      [L.postX + L.postW * 0.5 + 0.056, cy - 0.042, 0]
    ];
    const hookGeo = makeTaperedTube(hookPts, [0.011, 0.011, 0.009], 10, 8, { capEnds: true });
    const hook = makeMesh(`coupler_hook_l_${ci}`, hookGeo, matChrome);
    animGroup.add(hook);
    hookGeo.dispose();

    const loop = makeMesh(`coupler_loop_r_${ci}`, new THREE.TorusGeometry(0.028, 0.009, 8, 14), matChrome);
    loop.rotation.x = Math.PI * 0.5;
    loop.position.set(-L.postX - L.postW * 0.5 - 0.022, cy, 0);
    animGroup.add(loop);
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058, 0.036, 0.042, 0.008, { segments: 1, smoothness: L.smoothK }));
  for (const [ki, kx] of [[1, -L.shieldW * 0.36], [2, L.shieldW * 0.36]]) {
    const kn = makeMesh(`shield_hinge_knuckle_${ki}`, knuckleGeo, matChrome);
    kn.position.set(kx, -0.006, 0);
    lidOffset.add(kn);
  }
  knuckleGeo.dispose();

  const railThick = 0.038;
  const sideRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(railThick, L.shieldThick, L.shieldLen, 0.008, { segments: 1, smoothness: L.smoothK }));
  for (const sx of [-1, 1]) {
    const sr = makeMesh(`shield_side_rail_${sx > 0 ? 'l' : 'r'}`, sideRailGeo, matFrame);
    sr.position.set(sx * (L.shieldW * 0.5 - railThick * 0.5), L.shieldThick * 0.5, L.shieldLen * 0.5);
    lidOffset.add(sr);
  }
  sideRailGeo.dispose();

  const crossRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shieldW - railThick * 2 + 0.016, L.shieldThick, railThick, 0.008, { segments: 1, smoothness: L.smoothK }));
  const backCross = markNamedPart(makeMesh('shield_hinge_rail', crossRailGeo, matFrame));
  backCross.position.set(0, L.shieldThick * 0.5, railThick * 0.5);
  lidOffset.add(backCross);

  const tipCross = makeMesh('shield_tip_rail', crossRailGeo, matFrame);
  tipCross.position.set(0, L.shieldThick * 0.5, L.shieldLen - railThick * 0.5);
  lidOffset.add(tipCross);
  crossRailGeo.dispose();

  const bumperGeo = makeRoundedBox(L.shieldW + 0.008, L.shieldThick + 0.006, 0.022, 0.006, { segments: 1, smoothness: L.smoothK });
  const tipBumper = makeMesh('shield_tip_bumper', bumperGeo, matRubber);
  tipBumper.position.set(0, L.shieldThick * 0.5, L.shieldLen + 0.006);
  lidOffset.add(tipBumper);
  bumperGeo.dispose();

  const paneGeo = makeRoundedBox(L.shieldW - railThick * 2 + 0.008, 0.010, L.shieldLen - railThick * 2 + 0.008, 0.003, { segments: 1, smoothness: 2.0 });
  const shieldPane = markNamedPart(makeMesh('shield_polycarb_pane', paneGeo, matGlass, false));
  shieldPane.position.set(0, L.shieldThick * 0.5, L.shieldLen * 0.5);
  lidOffset.add(shieldPane);
  paneGeo.dispose();

  const ribGeo = makeRoundedBox(0.016, 0.014, L.shieldLen - railThick * 1.4, 0.004, { segments: 1, smoothness: 2.2 });
  const ribCount = 5;
  for (let i = 0; i < ribCount; i++) {
    const u = (i + 1) / (ribCount + 1) - 0.5;
    const rib = makeMesh(`shield_guard_rib_${i + 1}`, ribGeo, matChrome);
    rib.position.set(u * (L.shieldW - railThick * 2.2), L.shieldThick * 0.5 + 0.012, L.shieldLen * 0.5);
    lidOffset.add(rib);
  }
  ribGeo.dispose();

  if (hasStrobeBeacon) {
    const baseCollarGeo = makeLatheProfile([
      [0, 0], [L.rBeacon * 1.12, 0], [L.rBeacon * 1.12, 0.022],
      [L.rBeacon * 0.96, 0.036], [0, 0.036]
    ], 14);
    const coreGeo = makeLatheProfile([
      [0, 0], [L.rBeacon * 0.52, 0], [L.rBeacon * 0.56, 0.056],
      [L.rBeacon * 0.34, 0.080], [0, 0.084]
    ], 12);
    const domeGeo = makeLatheProfile([
      [0, 0], [L.rBeacon, 0], [L.rBeacon, 0.068],
      [L.rBeacon * 0.88, 0.098], [L.rBeacon * 0.45, 0.116], [0, 0.120]
    ], 16);

    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const bx = sx * L.postX;
      const by = L.postTopY + 0.016;

      const collar = markNamedPart(makeMesh(`strobe_base_${tag}`, baseCollarGeo, matFrame));
      collar.position.set(bx, by, 0);
      animGroup.add(collar);

      const core = makeMesh(`strobe_core_${tag}`, coreGeo, sx > 0 ? matLedL : matLedR, false);
      core.position.set(bx, by + 0.030, 0);
      animGroup.add(core);

      const dome = markNamedPart(makeMesh(`strobe_dome_${tag}`, domeGeo, matGlass, false));
      dome.position.set(bx, by + 0.030, 0);
      animGroup.add(dome);

      const cagePts = [
        [bx - L.rBeacon * 1.15, by + 0.014, 0],
        [bx - L.rBeacon * 1.18, by + 0.138, 0],
        [bx, by + 0.168, 0],
        [bx + L.rBeacon * 1.18, by + 0.138, 0],
        [bx + L.rBeacon * 1.15, by + 0.014, 0]
      ];
      const cageGeo = makeTaperedTube(cagePts, 0.007, 16, 6, { capEnds: true });
      const cage = makeMesh(`strobe_cage_${tag}`, cageGeo, matChrome);
      animGroup.add(cage);
      cageGeo.dispose();
    }
    baseCollarGeo.dispose(); coreGeo.dispose(); domeGeo.dispose();

    const cablePts = [
      [L.postX, L.postTopY + 0.02, -L.postD * 0.45],
      [L.postX - 0.04, L.postTopY - 0.16, -L.postD * 0.62],
      [L.boardW * 0.22 + 0.06, L.boardY + 0.12, L.boardZ - L.boardD * 0.5 - 0.032],
      [L.boardW * 0.22 + 0.06, L.boardY + 0.05, L.boardZ - L.boardD * 0.5 - 0.022]
    ];
    const cableGeo = makeTaperedTube(cablePts, L.rCable, 14, 6, { capEnds: true });
    const cable = makeMesh('strobe_power_cable', cableGeo, matRubber);
    animGroup.add(cable);
    cableGeo.dispose();
  }

  if (hasBallastBags) {
    const bagGeo = makeSmoothBlob(0.088, {
      wSeg: 12, hSeg: 9, amp: 0.08, freq: 2.6, scaleX: 1.25, scaleY: 0.58, scaleZ: 1.55, seed: 19
    });
    const strapGeo = makeRoundedBox(0.22, 0.102, 0.026, 0.006, { segments: 1, smoothness: 2.2 });
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      for (const [bi, bz] of [[1, 0.19], [2, -0.19]]) {
        const bag = markNamedPart(makeMesh(`ballast_bag_${tag}_${bi}`, bagGeo, matSandbag));
        bag.position.set(sx * L.postX, L.footH + 0.038, bz);
        bag.rotation.set((rand() - 0.5) * 0.05, (rand() - 0.5) * 0.12, (rand() - 0.5) * 0.05);
        animGroup.add(bag);

        const strap = makeMesh(`ballast_strap_${tag}_${bi}`, strapGeo, matRubber);
        strap.position.set(sx * L.postX, L.footH + 0.040, bz);
        animGroup.add(strap);
      }
    }
    bagGeo.dispose(); strapGeo.dispose();
  }

  rivetGeo.dispose();

  addSocket('top_stack', lidOffset, [0, L.shieldThick, L.shieldLen * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.postX, L.footH + 0.05, L.footD * 0.5 - 0.08], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [-L.boardW * 0.20, L.lowerRailY + 0.032, -0.032], [0, Math.PI, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_barricade_main',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addCollider({
    name: 'col_shield_flap',
    type: 'box',
    parentNode: lidOffset,
    center: [0, L.shieldThick * 0.5, L.shieldLen * 0.5],
    halfExtents: [L.shieldW * 0.5, L.shieldThick * 0.5, L.shieldLen * 0.5],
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