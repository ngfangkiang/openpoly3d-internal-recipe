// Asset: metal_roof_hatch | Pack: gameplay_trigger | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'metal_roof_hatch',
  name: 'Metal Roof Hatch',
  pack: 'gameplay_trigger',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'rooftop_access', 'customizable_colorway'],
  sceneTags: ['rooftop', 'hatch', 'industrial', 'metal', 'access', 'hazard'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the hollow roof hatch shaft for ladder tops, glowing beacons, or trigger volumes',
    top_stack: 'Top center of the hatch lid for rooftop vents, caution cones, or small equipment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'galvanized_steel',
      options: ['galvanized_steel', 'safety_yellow', 'weathered_industrial']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    hatchWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.05,
      min: 0.85,
      max: 1.35,
      step: 0.05
    },
    hasSafetyRail: {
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
      label: 'Galvanized Roof Hatch',
      values: { colorway: 'galvanized_steel', accentColor: '', hatchWidth: 1.05, hasSafetyRail: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Service Hatch',
      values: { colorway: 'weathered_industrial', accentColor: '', hatchWidth: 0.85, hasSafetyRail: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Wide Industrial Access',
      values: { colorway: 'safety_yellow', accentColor: '', hatchWidth: 1.35, hasSafetyRail: true, openAmount: 0.6, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night Beacon Open Hatch',
      values: { colorway: 'galvanized_steel', accentColor: '#FF9E2C', hatchWidth: 1.10, hasSafetyRail: true, openAmount: 0.7, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Low-Profile Maintenance Hatch',
      values: { colorway: 'safety_yellow', accentColor: '#00E5FF', hatchWidth: 1.20, hasSafetyRail: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'rooftop_hvac_unit',
    'industrial_wall_ladder',
    'rooftop_vent_stack',
    'hazard_warning_beacon'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, buildTelescopingPiston,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeTaperedTube,
    makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['galvanized_steel', 'safety_yellow', 'weathered_industrial'], 'galvanized_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const hatchWidth = clamp(options.hatchWidth, 0.85, 1.35, 1.05);
  const hasSafetyRail = options.hasSafetyRail !== undefined ? Boolean(options.hasSafetyRail) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, hatchWidth, hasSafetyRail, openAmount, nightMode, scale: scaleVal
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
    galvanized_steel:     { body: '#8E9AA6', frame: '#3C444F', hardware: '#C4D0DC', rail: '#E6AF2E', rubber: '#272B31', beacon: '#FF9E2C' },
    safety_yellow:        { body: '#D9A426', frame: '#323840', hardware: '#B8C4D0', rail: '#2E343D', rubber: '#22262C', beacon: '#00E5FF' },
    weathered_industrial: { body: '#6D7780', frame: '#48403A', hardware: '#A5B0BA', rail: '#D6692B', rubber: '#26292E', beacon: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.galvanized_steel;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const curbW = hatchWidth * S;
  const curbD = Math.max(0.84, hatchWidth * 0.86) * S;
  const flangeH = 0.036 * S;
  const flangeOverhang = 0.092 * S;
  const flangeW = curbW + flangeOverhang * 2;
  const flangeD = curbD + flangeOverhang * 2;
  const curbH = 0.31 * S;
  const wallT = 0.072 * S;
  const lidHingeY = flangeH + curbH;
  const lidHingeZ = -curbD * 0.5;
  const lidW = curbW + 0.064 * S;
  const lidD = curbD + 0.064 * S;
  const lidH = 0.074 * S;
  const crownH = 0.028 * S;
  const railH = 0.54 * S;
  const rRail = 0.017 * S;
  const railX = lidW * 0.5 + 0.058 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.75, 2.55);

  const L = strictLayout({
    S, curbW, curbD, flangeH, flangeOverhang, flangeW, flangeD,
    curbH, wallT, lidHingeY, lidHingeZ, lidW, lidD, lidH, crownH,
    railH, rRail, railX, smooth
  });

  const matBody = makeMat('mat_hatch_body', 'primary_surface', {
    color: pal.body, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.88,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matFrame = makeMat('mat_hatch_frame', 'secondary_trim', {
    color: pal.frame, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.82,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matHardware = makeMat('mat_hatch_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matRail = makeMat('mat_hatch_rail', 'secondary_trim', {
    color: pal.rail, roughness: 0.42, metalness: 0.20, hdrMetalness: 0.38
  });
  const matRubber = makeMat('mat_hatch_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matShaft = makeMat('mat_hatch_shaft', 'stone_mineral', {
    color: '#1E232A', roughness: 0.90, metalness: 0.04
  });
  const matBeacon = makeMat('mat_hatch_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.12,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.galvanized_steel;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_hatch_body) matByName.mat_hatch_body.color.set(p.body);
    if (matByName.mat_hatch_frame) matByName.mat_hatch_frame.color.set(p.frame);
    if (matByName.mat_hatch_hardware) matByName.mat_hatch_hardware.color.set(p.hardware);
    if (matByName.mat_hatch_rail) matByName.mat_hatch_rail.color.set(p.rail);
    if (matByName.mat_hatch_rubber) matByName.mat_hatch_rubber.color.set(p.rubber);
    if (matByName.mat_hatch_beacon) {
      matByName.mat_hatch_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_hatch_beacon, bHex, 0.22);
      setNightEmissive(matByName.mat_hatch_beacon, bHex, 1.45);
    }
  });

  // Base flashing flange + anchor bolts
  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.flangeW, L.flangeH, L.flangeD, 0.010 * S, 2, L.smooth));
  const flangeMesh = markNamedPart(makeMesh('hatch_base_flange', flangeGeo, matFrame));
  flangeMesh.position.set(0, L.flangeH * 0.5, 0);
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const boltGeo = bakeConvexEdgeHighlight(new THREE.CylinderGeometry(0.014 * S, 0.016 * S, 0.018 * S, 6));
  const bxSpan = L.flangeW * 0.5 - 0.044 * S;
  const bzSpan = L.flangeD * 0.5 - 0.044 * S;
  let boltIdx = 0;
  for (const sz of [-1, 1]) {
    for (const frac of [-1, -0.34, 0.34, 1]) {
      boltIdx++;
      const bolt = makeMesh(`hatch_flange_bolt_${boltIdx}`, boltGeo, matHardware);
      bolt.position.set(frac * bxSpan, L.flangeH + 0.005 * S, sz * bzSpan);
      animGroup.add(bolt);
    }
  }
  for (const sx of [-1, 1]) {
    for (const frac of [-0.36, 0.36]) {
      boltIdx++;
      const bolt = makeMesh(`hatch_flange_bolt_${boltIdx}`, boltGeo, matHardware);
      bolt.position.set(sx * bxSpan, L.flangeH + 0.005 * S, frac * bzSpan);
      animGroup.add(bolt);
    }
  }
  boltGeo.dispose();

  // Hollow insulated curb wall
  const curbGeo = makeRecessedPanel(L.curbW, L.curbH, L.curbD, L.wallT, L.curbH * 0.84, 0.014 * S, { upAxis: '+y' });
  const curbMesh = markNamedPart(makeMesh('hatch_curb', curbGeo, matBody));
  curbMesh.position.set(0, L.flangeH + L.curbH * 0.5, 0);
  animGroup.add(curbMesh);
  curbGeo.dispose();

  // Dark stairwell void floor plate inside hollow shaft
  const shaftW = L.curbW - L.wallT * 2 - 0.016 * S;
  const shaftD = L.curbD - L.wallT * 2 - 0.016 * S;
  const shaftFloorGeo = makeRoundedBox(shaftW, 0.022 * S, shaftD, 0.004 * S, 1, 2.8);
  const shaftFloor = makeMesh('hatch_shaft_floor', shaftFloorGeo, matShaft, false);
  shaftFloor.position.set(0, L.flangeH + L.curbH * 0.17, 0);
  animGroup.add(shaftFloor);
  shaftFloorGeo.dispose();

  // Interior access ladder stiles & top 2 rungs against front inner shaft wall
  const ladderHalfW = Math.min(0.21 * S, shaftW * 0.34);
  const ladderZ = shaftD * 0.5 - 0.032 * S;
  const ladderBotY = L.flangeH + L.curbH * 0.17;
  const ladderTopY = L.lidHingeY - 0.036 * S;
  for (const [sIdx, sx] of [-1, 1].entries()) {
    makeStrutBetween(
      `hatch_ladder_stile_${sIdx + 1}`,
      [sx * ladderHalfW, ladderBotY, ladderZ],
      [sx * ladderHalfW, ladderTopY, ladderZ],
      0.013 * S,
      matHardware,
      { embed: 0.010 * S, radialSeg: 8, parent: animGroup }
    );
  }
  for (const [rIdx, frac] of [0.36, 0.74].entries()) {
    const ry = ladderBotY + (ladderTopY - ladderBotY) * frac;
    makeStrutBetween(
      `hatch_ladder_rung_${rIdx + 1}`,
      [-ladderHalfW, ry, ladderZ],
      [ladderHalfW, ry, ladderZ],
      0.011 * S,
      matRail,
      { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // EPDM rubber weatherstrip gasket inset along curb top rim
  const gThick = 0.018 * S;
  const gH = 0.014 * S;
  const gInset = L.wallT * 0.48;
  const gasketFBGeo = makeRoundedBox(L.curbW - gInset * 2 + gThick, gH, gThick, 0.004 * S, 1, 2.6);
  for (const [gIdx, sz] of [-1, 1].entries()) {
    const g = makeMesh(`hatch_gasket_fb_${gIdx + 1}`, gasketFBGeo, matRubber, false);
    g.position.set(0, L.lidHingeY + gH * 0.32, sz * (L.curbD * 0.5 - gInset));
    animGroup.add(g);
  }
  gasketFBGeo.dispose();

  const gasketLRGeo = makeRoundedBox(gThick, gH, L.curbD - gInset * 2 - gThick, 0.004 * S, 1, 2.6);
  for (const [gIdx, sx] of [-1, 1].entries()) {
    const g = makeMesh(`hatch_gasket_lr_${gIdx + 1}`, gasketLRGeo, matRubber, false);
    g.position.set(sx * (L.curbW * 0.5 - gInset), L.lidHingeY + gH * 0.32, 0);
    animGroup.add(g);
  }
  gasketLRGeo.dispose();

  // Corner reinforcement gussets + rivets
  const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, L.curbH - 0.036 * S, 0.056 * S, 0.008 * S, 1, 3.0));
  const rivetGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const gusset = makeMesh(`hatch_corner_gusset_${tag}`, gussetGeo, matFrame);
      gusset.position.set(
        sx * (L.curbW * 0.5 - 0.016 * S),
        L.flangeH + L.curbH * 0.5,
        sz * (L.curbD * 0.5 - 0.016 * S)
      );
      animGroup.add(gusset);

      const rivet = makeMesh(`hatch_corner_rivet_${tag}`, rivetGeo, matHardware);
      rivet.position.set(
        sx * (L.curbW * 0.5 - 0.012 * S),
        L.flangeH + L.curbH * 0.78,
        sz * (L.curbD * 0.5 + 0.012 * S)
      );
      animGroup.add(rivet);
    }
  }
  gussetGeo.dispose();
  rivetGeo.dispose();

  // Front strike catch plate on curb
  const strikeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.068 * S, 0.026 * S, 0.006 * S, 1, 2.8));
  const strikePlate = markNamedPart(makeMesh('hatch_strike_plate', strikeGeo, matFrame));
  strikePlate.position.set(0, L.lidHingeY - 0.062 * S, L.curbD * 0.5 + 0.008 * S);
  animGroup.add(strikePlate);
  strikeGeo.dispose();

  // Asymmetric rooftop warning beacon pod mounted on front-right curb flank (outside lid sweep)
  const beaconMountX = -(L.curbW * 0.5 + 0.048 * S);
  const beaconMountZ = L.curbD * 0.28;
  const beaconMountY = L.flangeH + L.curbH * 0.58;
  const beaconBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.044 * S, 0.088 * S, 0.008 * S, 1, 2.8));
  const beaconBracket = markNamedPart(makeMesh('hatch_beacon_bracket', beaconBracketGeo, matFrame));
  beaconBracket.position.set(beaconMountX + 0.022 * S, beaconMountY, beaconMountZ);
  animGroup.add(beaconBracket);
  beaconBracketGeo.dispose();

  const beaconLensGeo = makeLatheProfile([
    [0, 0],
    [0.030 * S, 0],
    [0.032 * S, 0.012 * S],
    [0.028 * S, 0.046 * S],
    [0.018 * S, 0.064 * S],
    [0, 0.070 * S]
  ], 14);
  const beaconLens = markNamedPart(makeMesh('hatch_beacon_lens', beaconLensGeo, matBeacon, false));
  beaconLens.position.set(beaconMountX, beaconMountY + 0.018 * S, beaconMountZ);
  animGroup.add(beaconLens);
  beaconLensGeo.dispose();

  const beaconRing = makeMesh('hatch_beacon_collar', new THREE.TorusGeometry(0.033 * S, 0.006 * S, 8, 14), matHardware);
  beaconRing.rotation.x = Math.PI * 0.5;
  beaconRing.position.set(beaconMountX, beaconMountY + 0.024 * S, beaconMountZ);
  animGroup.add(beaconRing);

  // Rear heavy-duty hinge base knuckles on curb (-Z back face)
  const hingeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.088 * S, 0.036 * S, 0.008 * S, 1, 2.8));
  const hingePinGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.098 * S, 10);
  hingePinGeo.rotateZ(Math.PI * 0.5);
  const hingeOffsetX = L.curbW * 0.30;
  for (const [hIdx, sx] of [-1, 1].entries()) {
    const hBase = makeMesh(`hatch_hinge_base_${hIdx + 1}`, hingeBaseGeo, matFrame);
    hBase.position.set(sx * hingeOffsetX, L.lidHingeY - 0.044 * S, L.lidHingeZ - 0.012 * S);
    animGroup.add(hBase);

    const hPin = makeMesh(`hatch_hinge_pin_${hIdx + 1}`, hingePinGeo, matHardware);
    hPin.position.set(sx * hingeOffsetX, L.lidHingeY, L.lidHingeZ - 0.016 * S);
    animGroup.add(hPin);
  }
  hingeBaseGeo.dispose();
  hingePinGeo.dispose();

  // Optional twin side safety grab rails (strictly outside lid sweep arc)
  if (hasSafetyRail) {
    const railZFront = L.curbD * 0.32;
    const railZBack = -L.curbD * 0.32;
    const railBotY = L.flangeH + L.curbH * 0.28;
    const railTopY = L.lidHingeY + L.railH;
    const railBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.046 * S, 0.056 * S, 0.008 * S, 1, 2.8));

    for (const [sIdx, sx] of [-1, 1].entries()) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const rx = sx * L.railX;
      const railPts = [
        [rx, railBotY, railZFront],
        [rx, railTopY - 0.055 * S, railZFront],
        [rx, railTopY, railZFront - 0.055 * S],
        [rx, railTopY, railZBack + 0.055 * S],
        [rx, railTopY - 0.055 * S, railZBack],
        [rx, railBotY, railZBack]
      ];
      const railGeo = makeTaperedTube(railPts, L.rRail, 24, 10, { profile: 'round', capEnds: true });
      const railMesh = markNamedPart(makeMesh(`hatch_safety_rail_${sideTag}`, railGeo, matRail));
      animGroup.add(railMesh);
      railGeo.dispose();

      for (const [bIdx, rz] of [railZFront, railZBack].entries()) {
        const brk = makeMesh(`hatch_rail_bracket_${sideTag}_${bIdx + 1}`, railBracketGeo, matFrame);
        brk.position.set(sx * (L.curbW * 0.5 + (L.railX - L.curbW * 0.5) * 0.45), railBotY + 0.016 * S, rz);
        animGroup.add(brk);

        const brkTop = makeMesh(`hatch_rail_collar_${sideTag}_${bIdx + 1}`, railBracketGeo, matFrame);
        brkTop.position.set(sx * (L.curbW * 0.5 + (L.railX - L.curbW * 0.5) * 0.45), L.lidHingeY - 0.055 * S, rz);
        animGroup.add(brkTop);
      }
    }
    railBracketGeo.dispose();
  }

  // Front curb hazard stencil decal
  const matFrontDecal = makeCanvasDecal('mat_hatch_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242A32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E8B229';
    const stripeW = 22;
    for (let x = -h; x < w + h; x += stripeW * 2) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + stripeW, h);
      ctx2d.lineTo(x + stripeW + 22, h - 22);
      ctx2d.lineTo(x + 22, h - 22);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#E8B229';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ROOF ACCESS HATCH', w * 0.5, h * 0.36, w - 24);
  }, { width: 256, height: 96, roughness: 0.42, metalness: 0.15 });

  mountSurfaceDecal('hatch_front_stencil', curbMesh, matFrontDecal, [L.curbW * 0.56, L.curbH * 0.42], {
    face: '+z',
    offsetUV: [0, -0.048 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Articulated lid pivot (Zeroed Rest Pose; preview angle sunk into lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-92, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  // Insulated metal lid slab + raised stamped stiffener crown
  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW, L.lidH, L.lidD, 0.014 * S, 2, L.smooth));
  const lidMesh = markNamedPart(makeMesh('hatch_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.curbD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.lidW - 0.11 * S, L.crownH, L.lidD - 0.11 * S, 0.010 * S, 2, 2.4, 0.94));
  const crownMesh = markNamedPart(makeMesh('hatch_lid_crown', crownGeo, matBody));
  crownMesh.position.set(0, L.lidH + L.crownH * 0.42, L.curbD * 0.5);
  lidOffset.add(crownMesh);
  crownGeo.dispose();

  // Top stiffener ribs for crisp top-down detail
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.016 * S, L.lidD - 0.22 * S, 0.005 * S, 1, 2.6));
  for (const [rIdx, frac] of [-0.30, 0.30].entries()) {
    const rib = makeMesh(`hatch_lid_rib_${rIdx + 1}`, ribGeo, matFrame);
    rib.position.set(frac * L.lidW, L.lidH + L.crownH * 0.85, L.curbD * 0.5);
    lidOffset.add(rib);
  }
  ribGeo.dispose();

  // Rear lid hinge straps connected to hinge axis
  const hingeStrapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.022 * S, 0.16 * S, 0.006 * S, 1, 2.8));
  for (const [hIdx, sx] of [-1, 1].entries()) {
    const strap = makeMesh(`hatch_hinge_strap_${hIdx + 1}`, hingeStrapGeo, matFrame);
    strap.position.set(sx * hingeOffsetX, L.lidH + 0.004 * S, 0.062 * S);
    lidOffset.add(strap);
  }
  hingeStrapGeo.dispose();

  // Front T-handle compression latch + padlock hasp on lid
  const latchPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.068 * S, 0.042 * S], [0.068 * S, 0.042 * S], [0.056 * S, -0.044 * S], [-0.056 * S, -0.044 * S]],
    0.020 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const latchPlate = markNamedPart(makeMesh('hatch_latch_plate', latchPlateGeo, matFrame));
  latchPlate.position.set(0, L.lidH * 0.46, L.curbD * 0.5 + L.lidD * 0.5 + 0.004 * S);
  lidOffset.add(latchPlate);
  latchPlateGeo.dispose();

  const latchStem = makeMesh('hatch_latch_stem', new THREE.CylinderGeometry(0.013 * S, 0.015 * S, 0.042 * S, 10), matHardware);
  latchStem.rotation.x = Math.PI * 0.5;
  latchStem.position.set(0, L.lidH * 0.46, L.curbD * 0.5 + L.lidD * 0.5 + 0.026 * S);
  lidOffset.add(latchStem);

  const latchBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.145 * S, 0.024 * S, 0.024 * S, 0.008 * S, 1, 2.6));
  const latchBar = markNamedPart(makeMesh('hatch_latch_handle', latchBarGeo, matHardware));
  latchBar.position.set(0, L.lidH * 0.46, L.curbD * 0.5 + L.lidD * 0.5 + 0.044 * S);
  lidOffset.add(latchBar);
  latchBarGeo.dispose();

  // Interior pull handle on underside of lid
  const pullPts = [
    [-0.11 * S, 0.006 * S, L.curbD * 0.84],
    [-0.11 * S, -0.048 * S, L.curbD * 0.84],
    [0.11 * S, -0.048 * S, L.curbD * 0.84],
    [0.11 * S, 0.006 * S, L.curbD * 0.84]
  ];
  const pullGeo = makeTaperedTube(pullPts, 0.011 * S, 14, 8, { profile: 'round', capEnds: true });
  const pullHandle = makeMesh('hatch_inner_pull_handle', pullGeo, matRail);
  lidOffset.add(pullHandle);
  pullGeo.dispose();

  // Top lid caution stencil decal
  const matTopDecal = makeCanvasDecal('mat_hatch_top_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E8B229';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#E8B229';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAUTION', w * 0.5, h * 0.34, w - 36);
    ctx2d.fillStyle = '#EEF3F7';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('KEEP CLEAR', w * 0.5, h * 0.68, w - 36);
  }, { width: 256, height: 144, roughness: 0.40, metalness: 0.14 });

  mountSurfaceDecal('hatch_top_stencil', crownMesh, matTopDecal, [L.lidW * 0.42, L.lidD * 0.28], {
    face: '+y',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // Twin telescoping gas-spring lift-assist cylinders coupled across curb <-> lid
  const strutX = L.curbW * 0.5 - L.wallT - 0.028 * S;
  for (const [pIdx, sx] of [-1, 1].entries()) {
    buildTelescopingPiston(
      `hatch_gas_strut_${pIdx + 1}`,
      animGroup,
      [sx * strutX, L.lidHingeY - 0.15 * S, L.curbD * 0.22],
      lidOffset,
      [sx * strutX, 0.006 * S, L.curbD * 0.28],
      [0.016 * S, 0.009 * S],
      { cylinder: matFrame, rod: matHardware },
      { embed: 0.012 * S, maxStrokeRatio: 1.9 }
    );
  }

  // Standard sockets & analytical colliders
  addSocket('interior_socket', animGroup, [0, L.flangeH + L.curbH * 0.52, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.crownH, L.curbD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_hatch_curb',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_hatch_lid',
    type: 'box',
    parentNode: lidOffset,
    layer: 'mechanism'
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