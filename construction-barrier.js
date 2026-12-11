// Asset: construction_barrier | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Stylized industrial A-frame road construction barrier with reflective hazard boards, solar beacons & weighted sandbag.
// Rig: static_diorama | Align: bottom-only | Pivot: bottom-center

export const meta = {
  id: 'construction_barrier',
  name: 'Construction Barrier',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'hazard_signage', 'night_beacon', 'customizable_colorway'],
  sceneTags: ['construction', 'barrier', 'barricade', 'roadwork', 'hazard', 'signage', 'industrial', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of upper hazard rail for mounting clip-on signs or extra warning lamps',
    snap_left: 'Left end steel chain ring anchor for linking adjacent barriers side-by-side',
    snap_right: 'Right end steel chain ring anchor for linking adjacent barriers side-by-side'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'safety_orange',
      options: ['safety_orange', 'hazard_yellow', 'metro_red_white']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrierWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.60,
      min: 1.10,
      max: 2.10,
      step: 0.10
    },
    hasLowerRail: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasWarningBeacons: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Standard Highway Barricade',
      values: { colorway: 'safety_orange', accentColor: '', barrierWidth: 1.60, hasLowerRail: true, hasWarningBeacons: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Single Sawhorse',
      values: { colorway: 'hazard_yellow', accentColor: '', barrierWidth: 1.10, hasLowerRail: false, hasWarningBeacons: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Heavy Wide Roadblock',
      values: { colorway: 'hazard_yellow', accentColor: '', barrierWidth: 2.10, hasLowerRail: true, hasWarningBeacons: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Shift Flashing Barrier',
      values: { colorway: 'safety_orange', accentColor: '#FF9E2C', barrierWidth: 1.70, hasLowerRail: true, hasWarningBeacons: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Metro Single-Rail Beacon',
      values: { colorway: 'metro_red_white', accentColor: '#FF3B6B', barrierWidth: 1.50, hasLowerRail: false, hasWarningBeacons: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'traffic_safety_cone',
    'roadwork_warning_sign',
    'portable_work_floodlight',
    'concrete_jersey_barrier'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['safety_orange', 'hazard_yellow', 'metro_red_white'], 'safety_orange');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrierWidth = clamp(options.barrierWidth, 1.10, 2.10, 1.60);
  const hasLowerRail = options.hasLowerRail !== undefined ? Boolean(options.hasLowerRail) : true;
  const hasWarningBeacons = options.hasWarningBeacons !== undefined ? Boolean(options.hasWarningBeacons) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, barrierWidth, hasLowerRail, hasWarningBeacons, nightMode, scale: scaleVal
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
    safety_orange:   { board: '#F2F4F7', stripeA: '#F26419', stripeB: '#FFFFFF', shell: '#E85D14', steel: '#B8C4D0', iron: '#383F48', rubber: '#2B3038', bag: '#B89B72', beacon: '#FF9E2C', lens: '#FFB84D' },
    hazard_yellow:   { board: '#F5C428', stripeA: '#23272E', stripeB: '#F5C428', shell: '#E0A81E', steel: '#B0BCC8', iron: '#323842', rubber: '#262B32', bag: '#A88D66', beacon: '#FFAE19', lens: '#FFC94D' },
    metro_red_white: { board: '#F6F7F9', stripeA: '#D93644', stripeB: '#FFFFFF', shell: '#C9303E', steel: '#C2CCD6', iron: '#3A424D', rubber: '#2D323A', bag: '#9E8B70', beacon: '#FF4B5C', lens: '#FF7582' }
  };
  const pal = PALETTES[colorway] || PALETTES.safety_orange;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const boardW = barrierWidth * S;
  const totalH = 1.06 * S;
  const skidH = 0.082 * S;
  const skidW = 0.155 * S;
  const skidD = 0.72 * S;
  const footPadH = 0.016 * S;
  const skidTopY = footPadH + skidH;
  const legX = boardW * 0.37;
  const legFootZ = skidD * 0.33;
  const apexY = totalH - 0.045 * S;
  const rLeg = 0.021 * S;
  const rTie = 0.015 * S;
  const boardD = 0.042 * S;
  const upperBoardH = 0.24 * S;
  const upperBoardY = totalH * 0.77;
  const lowerBoardH = 0.175 * S;
  const lowerBoardY = totalH * 0.43;
  const lowerBoardW = boardW * 0.94;
  const gussetW = 0.072 * S;
  const gussetH = 0.095 * S;
  const gussetD = 0.115 * S;
  const spanY = apexY - skidTopY;
  const tUpper = (upperBoardY - skidTopY) / spanY;
  const frontLegZUpper = legFootZ * (1 - tUpper);
  const upperBoardZ = frontLegZUpper + rLeg + boardD * 0.5 + 0.010 * S;
  const tLower = (lowerBoardY - skidTopY) / spanY;
  const frontLegZLower = legFootZ * (1 - tLower);
  const lowerBoardZ = frontLegZLower + rLeg + boardD * 0.5 + 0.010 * S;
  const smoothVal = roleProfile.smoothness || 2.5;

  const L = strictLayout({
    S, boardW, totalH, skidH, skidW, skidD, footPadH, skidTopY,
    legX, legFootZ, apexY, rLeg, rTie, boardD,
    upperBoardH, upperBoardY, upperBoardZ, frontLegZUpper,
    lowerBoardH, lowerBoardY, lowerBoardW, lowerBoardZ, frontLegZLower,
    gussetW, gussetH, gussetD, spanY, smoothVal
  });

  const matBoard = makeMat('mat_barrier_board', 'primary_surface', {
    color: pal.board, roughness: 0.44, metalness: 0.05, microTexture: true, microKind: 'panel_lines'
  });
  const matShell = makeMat('mat_barrier_shell', 'secondary_trim', {
    color: pal.shell, roughness: 0.42, metalness: 0.06
  });
  const matSteel = makeMat('mat_barrier_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microTexture: true, microKind: 'metal'
  });
  const matIron = makeMat('mat_barrier_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
  });
  const matRubber = makeMat('mat_barrier_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matBag = makeMat('mat_barrier_sandbag', 'cloth_accent', {
    color: pal.bag, roughness: 0.88, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matBeaconCore = makeMat('mat_beacon_core', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.12,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.24,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matBeaconLens = makeMat('mat_beacon_lens', 'glass_clear', {
    color: pal.lens, roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.52, depthWrite: false, side: THREE.FrontSide
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.safety_orange;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_barrier_board) matByName.mat_barrier_board.color.set(p.board);
    if (matByName.mat_barrier_shell) matByName.mat_barrier_shell.color.set(p.shell);
    if (matByName.mat_barrier_steel) matByName.mat_barrier_steel.color.set(p.steel);
    if (matByName.mat_barrier_iron) matByName.mat_barrier_iron.color.set(p.iron);
    if (matByName.mat_barrier_rubber) matByName.mat_barrier_rubber.color.set(p.rubber);
    if (matByName.mat_barrier_sandbag) matByName.mat_barrier_sandbag.color.set(p.bag);
    if (matByName.mat_beacon_lens) matByName.mat_beacon_lens.color.set(p.lens);
    if (matByName.mat_beacon_core) {
      matByName.mat_beacon_core.color.set(bHex);
      setDayEmissive(matByName.mat_beacon_core, bHex, 0.24);
      setNightEmissive(matByName.mat_beacon_core, bHex, 1.55);
    }
  });

  // 1. Weighted Rubber Base Skids & Foot Pads
  const skidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.skidW, L.skidH, L.skidD, 0.016 * S, {
    segments: 2, smoothness: L.smoothVal, taper: 0.84, taperAnchor: 'bottom'
  }));
  const padGeo = makeRoundedBox(L.skidW * 0.92, L.footPadH, 0.16 * S, 0.005 * S, 1, 2.6);
  const collarGeo = makeRoundedBox(0.068 * S, 0.026 * S, 0.068 * S, 0.008 * S, 1, 2.5);
  const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gussetW, L.gussetH, L.gussetD, 0.012 * S, 2, 2.6));
  const boltHeadGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.018 * S, 6);
  const hookGeo = new THREE.TorusGeometry(0.032 * S, 0.008 * S, 8, 14);

  for (const sx of [-1, 1]) {
    const tag = sx < 0 ? 'l' : 'r';
    const xPos = sx * L.legX;

    const skid = markNamedPart(makeMesh(`barrier_skid_${tag}`, skidGeo, matRubber));
    skid.position.set(xPos, L.footPadH + L.skidH * 0.5, 0);
    animGroup.add(skid);

    for (const [pzTag, pz] of [['f', L.skidD * 0.34], ['b', -L.skidD * 0.34]]) {
      const pad = makeMesh(`skid_pad_${tag}_${pzTag}`, padGeo, matIron);
      pad.position.set(xPos, L.footPadH * 0.5, pz);
      animGroup.add(pad);

      const collar = makeMesh(`leg_socket_${tag}_${pzTag}`, collarGeo, matIron);
      collar.position.set(xPos, L.skidTopY + 0.008 * S, pzTag === 'f' ? L.legFootZ : -L.legFootZ);
      animGroup.add(collar);
    }

    // A-Frame Front & Rear Steel Legs
    makeStrutBetween(`leg_${tag}_front`, [xPos, L.skidTopY - 0.015 * S, L.legFootZ], [xPos, L.apexY, 0.014 * S], L.rLeg, matSteel, {
      embed: 0.012 * S, radialSeg: 10, parent: animGroup
    });
    makeStrutBetween(`leg_${tag}_rear`, [xPos, L.skidTopY - 0.015 * S, -L.legFootZ], [xPos, L.apexY, -0.014 * S], L.rLeg, matSteel, {
      embed: 0.012 * S, radialSeg: 10, parent: animGroup
    });

    // Side Horizontal Folding Spreader Bar
    const tieT = 0.28;
    const tieY = L.skidTopY + L.spanY * tieT;
    const tieZ = L.legFootZ * (1 - tieT);
    makeStrutBetween(`side_tie_${tag}`, [xPos, tieY, tieZ], [xPos, tieY, -tieZ], L.rTie, matIron, {
      embed: 0.016 * S, radialSeg: 8, parent: animGroup
    });

    // Top Hinge Gusset Plate & Oversized Pivot Bolt
    const gusset = markNamedPart(makeMesh(`top_gusset_${tag}`, gussetGeo, matIron));
    gusset.position.set(xPos, L.apexY, 0);
    animGroup.add(gusset);

    const hBolt = makeMesh(`hinge_bolt_${tag}`, boltHeadGeo, matSteel);
    hBolt.rotation.z = Math.PI * 0.5;
    hBolt.position.set(xPos + sx * (L.gussetW * 0.5 + 0.006 * S), L.apexY, 0);
    animGroup.add(hBolt);

    // Side Chain Hook Ring for Linking Barriers
    const hook = makeMesh(`chain_hook_${tag}`, hookGeo, matSteel);
    hook.position.set(sx * (L.boardW * 0.5 + 0.018 * S), L.upperBoardY, L.upperBoardZ);
    animGroup.add(hook);
  }
  skidGeo.dispose(); padGeo.dispose(); collarGeo.dispose(); gussetGeo.dispose(); hookGeo.dispose();

  // Rear Horizontal Structural Crossbar (for back_34 visual fidelity)
  const rearBarT = 0.58;
  const rearBarY = L.skidTopY + L.spanY * rearBarT;
  const rearBarZ = -L.legFootZ * (1 - rearBarT);
  makeStrutBetween('rear_crossbar', [-L.legX, rearBarY, rearBarZ], [L.legX, rearBarY, rearBarZ], L.rTie, matSteel, {
    embed: 0.018 * S, radialSeg: 10, parent: animGroup
  });

  // 2. Upper Hazard Board, End Caps, Brackets & Reflective Decals
  const upperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW, L.upperBoardH, L.boardD, 0.014 * S, 2, L.smoothVal));
  const upperBoard = markNamedPart(makeMesh('upper_hazard_board', upperGeo, matBoard));
  upperBoard.position.set(0, L.upperBoardY, L.upperBoardZ);
  animGroup.add(upperBoard);
  upperGeo.dispose();

  const endCapGeo = makeRoundedBox(0.028 * S, L.upperBoardH + 0.012 * S, L.boardD + 0.012 * S, 0.008 * S, 1, 2.5);
  const bracketDepthUpper = (L.upperBoardZ - L.frontLegZUpper) + L.rLeg * 1.4;
  const upperBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.upperBoardH * 0.72, bracketDepthUpper, 0.008 * S, 1, 2.6));
  const frontBoltGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);

  for (const sx of [-1, 1]) {
    const tag = sx < 0 ? 'l' : 'r';
    const cap = makeMesh(`upper_endcap_${tag}`, endCapGeo, matRubber);
    cap.position.set(sx * (L.boardW * 0.5 - 0.004 * S), L.upperBoardY, L.upperBoardZ);
    animGroup.add(cap);

    const brk = makeMesh(`upper_bracket_${tag}`, upperBracketGeo, matIron);
    brk.position.set(sx * L.legX, L.upperBoardY, (L.upperBoardZ + L.frontLegZUpper - L.rLeg * 0.4) * 0.5);
    animGroup.add(brk);

    for (const [bi, byOff] of [['top', 0.055 * S], ['bot', -0.055 * S]]) {
      const bolt = makeMesh(`upper_bolt_${tag}_${bi}`, frontBoltGeo, matSteel);
      bolt.position.set(sx * L.legX, L.upperBoardY + byOff, L.upperBoardZ + L.boardD * 0.5 + 0.005 * S);
      animGroup.add(bolt);
    }
  }
  endCapGeo.dispose(); upperBracketGeo.dispose();

  const drawHazardStripes = (ctx2d, w, h, labelText) => {
    ctx2d.fillStyle = pal.stripeB;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.stripeA;
    const stripeW = Math.round(w / 11);
    for (let x = -h; x < w + h; x += stripeW * 2) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + stripeW, h);
      ctx2d.lineTo(x + stripeW + h * 0.75, 0);
      ctx2d.lineTo(x + h * 0.75, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#23272E';
    ctx2d.lineWidth = Math.max(4, Math.round(h * 0.05));
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    if (labelText) {
      const boxW = w * 0.42;
      const boxH = h * 0.54;
      const bx = (w - boxW) * 0.5;
      const by = (h - boxH) * 0.5;
      ctx2d.fillStyle = '#1E232A';
      ctx2d.fillRect(bx, by, boxW, boxH);
      ctx2d.strokeStyle = '#F5C428';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(bx + 3, by + 3, boxW - 6, boxH - 6);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = `bold ${Math.round(boxH * 0.56)}px sans-serif`;
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(labelText, w * 0.5, h * 0.52, boxW - 20);
    }
  };

  const matUpperFrontDecal = makeCanvasDecal('mat_upper_hazard_front', (ctx2d, w, h) => {
    drawHazardStripes(ctx2d, w, h, 'ROAD WORK');
  }, { width: 512, height: 128, roughness: 0.30, metalness: 0.12 });
  mountSurfaceDecal('upper_hazard_decal_front', upperBoard, matUpperFrontDecal, [L.boardW * 0.90, L.upperBoardH * 0.80], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const matUpperBackDecal = makeCanvasDecal('mat_upper_hazard_back', (ctx2d, w, h) => {
    drawHazardStripes(ctx2d, w, h, 'CAUTION · ZONE 04');
  }, { width: 512, height: 128, roughness: 0.36, metalness: 0.08 });
  mountSurfaceDecal('upper_hazard_decal_back', upperBoard, matUpperBackDecal, [L.boardW * 0.84, L.upperBoardH * 0.70], {
    face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 3. Optional Lower Hazard Board & Rear Diagonal Brace
  if (hasLowerRail) {
    const lowerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lowerBoardW, L.lowerBoardH, L.boardD, 0.012 * S, 2, L.smoothVal));
    const lowerBoard = markNamedPart(makeMesh('lower_hazard_board', lowerGeo, matBoard));
    lowerBoard.position.set(0, L.lowerBoardY, L.lowerBoardZ);
    animGroup.add(lowerBoard);
    lowerGeo.dispose();

    const bracketDepthLower = (L.lowerBoardZ - L.frontLegZLower) + L.rLeg * 1.4;
    const lowerBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, L.lowerBoardH * 0.70, bracketDepthLower, 0.008 * S, 1, 2.6));
    for (const sx of [-1, 1]) {
      const tag = sx < 0 ? 'l' : 'r';
      const brk = makeMesh(`lower_bracket_${tag}`, lowerBracketGeo, matIron);
      brk.position.set(sx * L.legX, L.lowerBoardY, (L.lowerBoardZ + L.frontLegZLower - L.rLeg * 0.4) * 0.5);
      animGroup.add(brk);

      const bolt = makeMesh(`lower_bolt_${tag}`, frontBoltGeo, matSteel);
      bolt.position.set(sx * L.legX, L.lowerBoardY, L.lowerBoardZ + L.boardD * 0.5 + 0.005 * S);
      animGroup.add(bolt);
    }
    lowerBracketGeo.dispose();

    const matLowerDecal = makeCanvasDecal('mat_lower_hazard_front', (ctx2d, w, h) => {
      drawHazardStripes(ctx2d, w, h, '');
    }, { width: 512, height: 96, roughness: 0.32, metalness: 0.10 });
    mountSurfaceDecal('lower_hazard_decal_front', lowerBoard, matLowerDecal, [L.lowerBoardW * 0.90, L.lowerBoardH * 0.78], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Rear diagonal stability brace
    const lowRearT = 0.24;
    const lowRearY = L.skidTopY + L.spanY * lowRearT;
    const lowRearZ = -L.legFootZ * (1 - lowRearT);
    makeStrutBetween('rear_diag_brace', [-L.legX, lowRearY, lowRearZ], [L.legX, rearBarY, rearBarZ], L.rTie * 0.85, matIron, {
      embed: 0.014 * S, radialSeg: 8, parent: animGroup
    });
  }
  frontBoltGeo.dispose();
  boltHeadGeo.dispose();

  // 4. Optional Twin Solar Flashing Warning Beacons
  if (hasWarningBeacons) {
    const stemH = 0.045 * S;
    const boxW = 0.118 * S;
    const boxH = 0.092 * S;
    const boxD = 0.074 * S;
    const lensH = 0.088 * S;
    const rLens = 0.044 * S;
    const rCore = 0.026 * S;

    const stemGeo = new THREE.CylinderGeometry(0.016 * S, 0.020 * S, stemH + 0.024 * S, 10);
    const boxGeo = bakeConvexEdgeHighlight(makeRoundedBox(boxW, boxH, boxD, 0.014 * S, 2, 2.45));
    const lensCollarGeo = new THREE.CylinderGeometry(rLens * 1.08, rLens * 1.14, 0.018 * S, 14);
    const coreGeo = makeLatheProfile([
      [0, 0], [rCore, 0.004 * S], [rCore * 1.05, lensH * 0.45], [rCore * 0.72, lensH * 0.74], [0, lensH * 0.78]
    ], 12);
    const lensGeo = makeLatheProfile([
      [0, 0], [rLens, 0.005 * S], [rLens, lensH * 0.62], [rLens * 0.78, lensH * 0.88], [rLens * 0.35, lensH * 0.98], [0, lensH]
    ], 16);
    const guardGeo = makeTaperedTube([
      [-rLens * 1.15, 0, 0],
      [-rLens * 1.15, lensH * 0.72, 0],
      [-rLens * 0.65, lensH * 1.12, 0],
      [0, lensH * 1.18, 0],
      [rLens * 0.65, lensH * 1.12, 0],
      [rLens * 1.15, lensH * 0.72, 0],
      [rLens * 1.15, 0, 0]
    ], 0.0055 * S, 14, 6);
    const btnGeo = makeRoundedBox(0.022 * S, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.5);

    const gussetTopY = L.apexY + L.gussetH * 0.5;
    const boxCenterY = gussetTopY + stemH + boxH * 0.5 - 0.008 * S;
    const lensBaseY = boxCenterY + boxH * 0.5 - 0.004 * S;

    for (const sx of [-1, 1]) {
      const tag = sx < 0 ? 'l' : 'r';
      const xPos = sx * L.legX;

      const stem = makeMesh(`beacon_stem_${tag}`, stemGeo, matIron);
      stem.position.set(xPos, gussetTopY + stemH * 0.5 - 0.006 * S, 0);
      animGroup.add(stem);

      const box = markNamedPart(makeMesh(`beacon_housing_${tag}`, boxGeo, matShell));
      box.position.set(xPos, boxCenterY, 0);
      animGroup.add(box);

      const btn = makeMesh(`beacon_switch_${tag}`, btnGeo, matRubber);
      btn.position.set(xPos, boxCenterY, boxD * 0.5 + 0.004 * S);
      animGroup.add(btn);

      const collar = makeMesh(`beacon_collar_${tag}`, lensCollarGeo, matIron);
      collar.position.set(xPos, lensBaseY + 0.006 * S, 0);
      animGroup.add(collar);

      const core = markNamedPart(makeMesh(`beacon_core_${tag}`, coreGeo, matBeaconCore, false));
      core.position.set(xPos, lensBaseY + 0.010 * S, 0);
      animGroup.add(core);

      const lens = makeMesh(`beacon_lens_${tag}`, lensGeo, matBeaconLens, false);
      lens.position.set(xPos, lensBaseY + 0.010 * S, 0);
      animGroup.add(lens);

      const guard = makeMesh(`beacon_guard_${tag}`, guardGeo, matSteel);
      guard.position.set(xPos, lensBaseY + 0.008 * S, 0);
      animGroup.add(guard);
    }
    stemGeo.dispose(); boxGeo.dispose(); lensCollarGeo.dispose();
    coreGeo.dispose(); lensGeo.dispose(); guardGeo.dispose(); btnGeo.dispose();
  }

  // 5. Asymmetric Focal Accents: Weighted Sandbag (Left Skid) & Side Caution Tag (Right Leg)
  const bagGeo = makeSmoothBlob(0.11 * S, {
    wSeg: 14, hSeg: 10, amp: 0.07, freq: 2.6, scaleX: 1.05, scaleY: 0.52, scaleZ: 1.38, seed: 19
  });
  const sandbag = markNamedPart(makeMesh('skid_sandbag_l', bagGeo, matBag));
  sandbag.position.set(-L.legX, L.skidTopY + 0.036 * S, 0);
  sandbag.rotation.set(0, 0.14, 0.04);
  animGroup.add(sandbag);
  bagGeo.dispose();

  const tieBandGeo = new THREE.TorusGeometry(0.068 * S, 0.008 * S, 6, 12);
  const bagTie = makeMesh('sandbag_tie_l', tieBandGeo, matIron);
  bagTie.position.set(-L.legX - 0.012 * S, L.skidTopY + 0.042 * S, 0.105 * S);
  bagTie.rotation.set(0.15, 0.14, 0);
  animGroup.add(bagTie);
  tieBandGeo.dispose();

  const tagT = 0.54;
  const tagY = L.skidTopY + L.spanY * tagT;
  const tagZ = L.legFootZ * (1 - tagT);
  const tagGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.13 * S, 0.13 * S, 0.006 * S, 1, 2.4));
  const sideTag = markNamedPart(makeMesh('side_caution_tag_r', tagGeo, matShell));
  sideTag.position.set(L.legX + L.rLeg + 0.012 * S, tagY, tagZ);
  animGroup.add(sideTag);
  tagGeo.dispose();

  const matSideTagDecal = makeCanvasDecal('mat_side_tag_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F5C428';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E232A';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#1E232A';
    ctx2d.font = 'bold 58px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('!', w * 0.5, h * 0.52, w - 28);
  }, { width: 128, height: 128, roughness: 0.34, metalness: 0.08 });
  mountSurfaceDecal('side_tag_decal', sideTag, matSideTagDecal, [0.105 * S, 0.105 * S], {
    face: '+x', surfaceOffset: 0.004 * S, parent: animGroup
  });

  // 6. Standard Sockets & Analytical Collider
  addSocket('top_stack', animGroup, [0, L.upperBoardY + L.upperBoardH * 0.5, L.upperBoardZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('snap_left', animGroup, [-L.boardW * 0.5 - 0.05 * S, L.upperBoardY, L.upperBoardZ], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small']
  });
  addSocket('snap_right', animGroup, [L.boardW * 0.5 + 0.05 * S, L.upperBoardY, L.upperBoardZ], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_barrier_body',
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