// Asset: folding_stepladder | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'folding_stepladder',
  name: 'Folding Workshop Stepladder',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'climbable_prop', 'openable_container', 'customizable_colorway'],
  sceneTags: ['stepladder', 'ladder', 'workshop', 'crafting', 'tool', 'prop', 'hardware'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top cap platform for resting paint cans, toolboxes, or portable work lamps',
    interior_socket: 'Recessed top-cap organizer tray for screws, drill bits, or small pickups',
    slot_1: 'Rear paint-bucket shelf or upper step for buckets and hand tools'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'safety_amber',
      options: ['safety_amber', 'artisan_oak', 'workshop_steel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    stepCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 3,
      max: 5,
      step: 1
    },
    hasPaintTray: {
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
      label: 'Safety Amber 4-Step',
      values: { colorway: 'safety_amber', accentColor: '', stepCount: 4, hasPaintTray: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Oak 3-Step',
      values: { colorway: 'artisan_oak', accentColor: '', stepCount: 3, hasPaintTray: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Pro Steel 5-Step',
      values: { colorway: 'workshop_steel', accentColor: '', stepCount: 5, hasPaintTray: true, openAmount: 0.5, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Worklight 4-Step',
      values: { colorway: 'workshop_steel', accentColor: '#00E5FF', stepCount: 4, hasPaintTray: false, openAmount: 0.6, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Tall Oak 5-Step',
      values: { colorway: 'artisan_oak', accentColor: '#FF9E2C', stepCount: 5, hasPaintTray: false, openAmount: 0.3, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'workshop_paint_bucket',
    'heavy_tool_chest',
    'portable_work_lamp',
    'wooden_sawhorse'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeTaperedTube, makeStrutBetween, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['safety_amber', 'artisan_oak', 'workshop_steel'], 'safety_amber');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stepCount = clampInt(options.stepCount, 3, 5, 4);
  const hasPaintTray = options.hasPaintTray !== undefined ? Boolean(options.hasPaintTray) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, stepCount, hasPaintTray, openAmount, nightMode, scale: scaleVal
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
    safety_amber:   { rail: '#E69B24', cap: '#3A414A', metal: '#B8C4D0', brass: '#D4A24C', rubber: '#2B3038', paint: '#2F6FD6', led: '#FF9E2C', railRough: 0.46 },
    artisan_oak:    { rail: '#9C6B3F', cap: '#5A3A22', metal: '#9AA5B2', brass: '#D4A24C', rubber: '#332A24', paint: '#C93B4B', led: '#FF9E2C', railRough: 0.72 },
    workshop_steel: { rail: '#2F6FD6', cap: '#353C46', metal: '#C2CDD8', brass: '#C93B4B', rubber: '#262B33', paint: '#E69B24', led: '#00E5FF', railRough: 0.42 }
  };
  const pal = PALETTES[colorway] || PALETTES.safety_amber;
  const ledHex = resolveHex(accentColor, pal.led);
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const S = scaleVal;
  const footH = 0.042 * S;
  const stepPitch = 0.265 * S;
  const topCapH = 0.072 * S;
  const totalH = (stepCount * 0.265 + 0.20) * S;
  const topDeckY = totalH - topCapH;
  const botHalfW = 0.255 * S;
  const topHalfW = 0.185 * S;
  const frontFootZ = (0.14 + stepCount * 0.076) * S;
  const rearFootZ = (0.12 + stepCount * 0.066) * S;
  const topRailZ = 0.076 * S;
  const capW = topHalfW * 2 + 0.092 * S;
  const capD = topRailZ * 2 + 0.145 * S;
  const rRail = 0.022 * S;
  const rRivet = 0.0095 * S;
  const lidHingeY = topDeckY + topCapH;
  const lidHingeZ = -capD * 0.45;
  const spreadY = footH + (topDeckY - footH) * 0.46;

  const L = strictLayout({
    S, stepCount, hasPaintTray, footH, stepPitch, topCapH, totalH, topDeckY,
    botHalfW, topHalfW, frontFootZ, rearFootZ, topRailZ, capW, capD,
    rRail, rRivet, lidHingeY, lidHingeZ, spreadY
  });

  const evalFrontRail = (side, y) => {
    const t = clamp((y - L.footH * 0.5) / (L.topDeckY - L.footH * 0.5), 0, 1, 0);
    return [
      side * (L.botHalfW + (L.topHalfW - L.botHalfW) * t),
      y,
      L.frontFootZ + (L.topRailZ - L.frontFootZ) * t
    ];
  };

  const evalRearRail = (side, y) => {
    const t = clamp((y - L.footH * 0.5) / (L.topDeckY - L.footH * 0.5), 0, 1, 0);
    return [
      side * (L.botHalfW + (L.topHalfW - L.botHalfW) * t),
      y,
      -L.rearFootZ + (-L.topRailZ + L.rearFootZ) * t
    ];
  };

  const matRail = makeMat('mat_ladder_rail', colorway === 'artisan_oak' ? 'wood_natural' : 'primary_surface', {
    color: pal.rail,
    roughness: pal.railRough,
    metalness: colorway === 'artisan_oak' ? 0.03 : 0.12,
    microTexture: true,
    microKind: colorway === 'artisan_oak' ? 'wood' : 'panel_lines'
  });
  const matCap = makeMat('mat_ladder_cap', 'secondary_trim', {
    color: pal.cap,
    roughness: 0.54,
    metalness: 0.08,
    microTexture: true,
    microKind: 'panel_lines'
  });
  const matMetal = makeMat('mat_ladder_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.28,
    metalness: 0.55,
    hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_ladder_hardware', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_ladder_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matPaint = makeMat('mat_ladder_paint', 'cloth_accent', {
    color: pal.paint,
    roughness: 0.36,
    metalness: 0.06
  });
  const matLed = makeMat('mat_ladder_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.14,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.safety_amber;
    const eHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_ladder_rail) {
      matByName.mat_ladder_rail.color.set(p.rail);
      setBasePbr(matByName.mat_ladder_rail, {
        roughness: p.railRough,
        metalness: applied.colorway === 'artisan_oak' ? 0.03 : 0.12
      });
    }
    if (matByName.mat_ladder_cap) matByName.mat_ladder_cap.color.set(p.cap);
    if (matByName.mat_ladder_metal) matByName.mat_ladder_metal.color.set(p.metal);
    if (matByName.mat_ladder_hardware) matByName.mat_ladder_hardware.color.set(p.brass);
    if (matByName.mat_ladder_rubber) matByName.mat_ladder_rubber.color.set(p.rubber);
    if (matByName.mat_ladder_paint) matByName.mat_ladder_paint.color.set(p.paint);
    if (matByName.mat_ladder_led) {
      matByName.mat_ladder_led.color.set(eHex);
      setDayEmissive(matByName.mat_ladder_led, eHex, 0.14);
      setNightEmissive(matByName.mat_ladder_led, eHex, 1.45);
    }
  });

  // 1. Primary Structure: 4 Non-Slip Rubber Shoes & 4 Sloped A-Frame Rails
  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.footH, 0.092 * S, 0.012 * S, 2, smooth));
  const collarGeo = makeRoundedBox(0.056 * S, 0.036 * S, 0.072 * S, 0.008 * S, 1, 2.5);
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.064 * S, 0.074 * S, 0.005 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);

  for (const [sideIdx, sx] of [-1, 1].entries()) {
    const sideTag = sx > 0 ? 'l' : 'r';

    const fBot = evalFrontRail(sx, L.footH * 0.48);
    const fTop = evalFrontRail(sx, L.topDeckY + 0.022 * S);
    const frontRailGeo = makeTaperedTube([fBot, fTop], [L.rRail * 1.06, L.rRail * 0.96], 8, 8, {
      profile: 'rect', aspect: 1.55, squareness: 0.72, normalHint: [0, 0, 1], capEnds: true
    });
    const frontRail = markNamedPart(makeMesh(`front_rail_${sideTag}`, frontRailGeo, matRail));
    animGroup.add(frontRail);
    frontRailGeo.dispose();

    const rBot = evalRearRail(sx, L.footH * 0.48);
    const rTop = evalRearRail(sx, L.topDeckY + 0.022 * S);
    const rearRailGeo = makeTaperedTube([rBot, rTop], [L.rRail * 0.92, L.rRail * 0.84], 8, 8, {
      profile: 'rect', aspect: 1.38, squareness: 0.72, normalHint: [0, 0, 1], capEnds: true
    });
    const rearRail = markNamedPart(makeMesh(`rear_rail_${sideTag}`, rearRailGeo, matRail));
    animGroup.add(rearRail);
    rearRailGeo.dispose();

    const footFront = makeMesh(`foot_front_${sideTag}`, footGeo, matRubber);
    footFront.position.set(sx * L.botHalfW, L.footH * 0.5, L.frontFootZ);
    animGroup.add(footFront);

    const collarFront = makeMesh(`collar_front_${sideTag}`, collarGeo, matCap);
    collarFront.position.set(sx * L.botHalfW, L.footH + 0.010 * S, L.frontFootZ - 0.004 * S);
    animGroup.add(collarFront);

    const footRear = makeMesh(`foot_rear_${sideTag}`, footGeo, matRubber);
    footRear.position.set(sx * L.botHalfW, L.footH * 0.5, -L.rearFootZ);
    animGroup.add(footRear);

    const collarRear = makeMesh(`collar_rear_${sideTag}`, collarGeo, matCap);
    collarRear.position.set(sx * L.botHalfW, L.footH + 0.010 * S, -L.rearFootZ + 0.004 * S);
    animGroup.add(collarRear);

    for (const [bTag, bz] of [['f', L.topRailZ], ['b', -L.topRailZ]]) {
      const brk = makeMesh(`top_bracket_${sideTag}_${bTag}`, bracketGeo, matMetal);
      brk.position.set(sx * (L.topHalfW + 0.022 * S), L.topDeckY - 0.006 * S, bz);
      animGroup.add(brk);

      const riv = makeMesh(`top_rivet_${sideTag}_${bTag}_${sideIdx}`, rivetGeo, matBrass);
      riv.position.set(sx * (L.topHalfW + 0.034 * S), L.topDeckY - 0.006 * S, bz);
      animGroup.add(riv);
    }
  }
  footGeo.dispose();
  collarGeo.dispose();
  bracketGeo.dispose();

  // 2. Step Treads, Non-Slip Grip Strips, Gussets & Outer Rivets
  for (let i = 0; i < L.stepCount; i++) {
    const sy = L.footH + 0.145 * S + i * L.stepPitch;
    const pLeft = evalFrontRail(1, sy);
    const spanW = pLeft[0] * 2 - 0.006 * S;
    const stepD = 0.092 * S;
    const stepT = 0.028 * S;

    const treadGeo = bakeConvexEdgeHighlight(makeRoundedBox(spanW, stepT, stepD, 0.007 * S, 2, smooth));
    const tread = markNamedPart(makeMesh(`step_tread_${i + 1}`, treadGeo, matMetal));
    tread.position.set(0, sy, pLeft[2]);
    animGroup.add(tread);
    treadGeo.dispose();

    const gripGeo = makeRoundedBox(spanW * 0.84, 0.009 * S, stepD * 0.56, 0.003 * S, 1, 2.6);
    const grip = makeMesh(`step_grip_${i + 1}`, gripGeo, matRubber);
    grip.position.set(0, sy + stepT * 0.5 + 0.0025 * S, pLeft[2] + 0.004 * S);
    animGroup.add(grip);
    gripGeo.dispose();

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const riv = makeMesh(`step_rivet_${i + 1}_${sideTag}`, rivetGeo, matBrass);
      riv.position.set(sx * (pLeft[0] + L.rRail * 0.96), sy, pLeft[2]);
      animGroup.add(riv);
    }

    if (i === 0 || i === L.stepCount - 1) {
      for (const sx of [-1, 1]) {
        const sideTag = sx > 0 ? 'l' : 'r';
        const pRailBelow = evalFrontRail(sx, sy - 0.095 * S);
        makeStrutBetween(
          `step_gusset_${i + 1}_${sideTag}`,
          [pRailBelow[0], pRailBelow[1], pRailBelow[2]],
          [sx * (pLeft[0] - 0.085 * S), sy - stepT * 0.35, pLeft[2]],
          0.009 * S,
          matMetal,
          { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
        );
      }
    }
  }

  // 3. Rear Horizontal Cross-Braces & Diagonal X-Tension Struts (Back-3/4 Polish)
  const rearBraceCount = L.stepCount - 1;
  for (let j = 0; j < rearBraceCount; j++) {
    const by = L.footH + 0.22 * S + j * L.stepPitch;
    const pR = evalRearRail(1, by);
    const braceW = pR[0] * 2 - 0.006 * S;
    const braceGeo = makeRoundedBox(braceW, 0.022 * S, 0.022 * S, 0.005 * S, 1, 2.5);
    const brace = makeMesh(`rear_brace_${j + 1}`, braceGeo, matMetal);
    brace.position.set(0, by, pR[2]);
    animGroup.add(brace);
    braceGeo.dispose();
  }

  const xLowY = L.footH + 0.22 * S;
  const xHighY = L.footH + 0.22 * S + (rearBraceCount - 1) * L.stepPitch;
  if (rearBraceCount >= 2) {
    const pLLow = evalRearRail(1, xLowY);
    const pRLow = evalRearRail(-1, xLowY);
    const pLHigh = evalRearRail(1, xHighY);
    const pRHigh = evalRearRail(-1, xHighY);

    makeStrutBetween(
      'rear_x_strut_1',
      [pLLow[0], pLLow[1], pLLow[2] + 0.008 * S],
      [pRHigh[0], pRHigh[1], pRHigh[2] + 0.008 * S],
      0.008 * S,
      matMetal,
      { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      'rear_x_strut_2',
      [pRLow[0], pRLow[1], pRLow[2] - 0.008 * S],
      [pLHigh[0], pLHigh[1], pLHigh[2] - 0.008 * S],
      0.008 * S,
      matMetal,
      { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
    );

    const xMidY = (xLowY + xHighY) * 0.5;
    const pMid = evalRearRail(1, xMidY);
    const centerGussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.044 * S, 0.032 * S, 0.006 * S, 1, 2.8));
    const centerGusset = makeMesh('rear_x_gusset', centerGussetGeo, matCap);
    centerGusset.position.set(0, xMidY, pMid[2]);
    animGroup.add(centerGusset);
    centerGussetGeo.dispose();
  }

  // 4. Side Folding Spreader Bars & Articulated Locking Latch (lever_pivot)
  const pSpreadFL = evalFrontRail(1, L.spreadY);
  const pSpreadRL = evalRearRail(1, L.spreadY);
  const pSpreadFR = evalFrontRail(-1, L.spreadY);
  const pSpreadRR = evalRearRail(-1, L.spreadY);
  const spreadSpanZ = pSpreadFL[2] - pSpreadRL[2];
  const spreadMidZ = (pSpreadFL[2] + pSpreadRL[2]) * 0.5;

  // Right-side fixed spreader bar
  makeStrutBetween(
    'spreader_bar_r',
    [pSpreadFR[0] + 0.018 * S, L.spreadY, pSpreadFR[2]],
    [pSpreadRR[0] + 0.018 * S, L.spreadY, pSpreadRR[2]],
    0.010 * S,
    matMetal,
    { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
  );

  // Left-side articulated locking spreader bar (front half fixed, rear latch hinged at lever_pivot)
  makeStrutBetween(
    'spreader_bar_l_front',
    [pSpreadFL[0] - 0.018 * S, L.spreadY, pSpreadFL[2]],
    [pSpreadFL[0] - 0.018 * S, L.spreadY, spreadMidZ],
    0.010 * S,
    matMetal,
    { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
  );

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [pSpreadFL[0] - 0.018 * S, L.spreadY, spreadMidZ], {
    role: 'spreader_lock',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 0] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_open_offset', { rot: [-openAmount * 0.36, 0, 0] });

  const leverArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.022 * S, spreadSpanZ * 0.54, 0.005 * S, 1, 2.6));
  const leverArm = makeMesh('spreader_latch_arm', leverArmGeo, matMetal);
  leverArm.position.set(0, 0, -spreadSpanZ * 0.25);
  leverOffset.add(leverArm);
  leverArmGeo.dispose();

  const leverKnobGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.028 * S, 0.044 * S, 0.008 * S, 2, smooth));
  const leverKnob = makeMesh('spreader_latch_grip', leverKnobGeo, matBrass);
  leverKnob.position.set(0.012 * S, 0.016 * S, 0);
  leverOffset.add(leverKnob);
  leverKnobGeo.dispose();

  // 5. Molded Top Cap with True Hollow Tool-Organizer Tray & Magnetic LED Work-Light
  const topCapGeo = makeRecessedPanel(L.capW, L.topCapH, L.capD, 0.034 * S, L.topCapH * 0.62, 0.012 * S, { upAxis: '+y' });
  const topCapMesh = markNamedPart(makeMesh('ladder_top_cap', topCapGeo, matCap));
  topCapMesh.position.set(0, L.topDeckY + L.topCapH * 0.5, 0);
  animGroup.add(topCapMesh);
  topCapGeo.dispose();

  // Interior organizer dividers & hardware bits
  const divGeo = makeRoundedBox(0.012 * S, L.topCapH * 0.42, L.capD - 0.082 * S, 0.003 * S, 1, 2.5);
  for (const [dIdx, dx] of [-L.capW * 0.16, L.capW * 0.16].entries()) {
    const div = makeMesh(`tray_divider_${dIdx + 1}`, divGeo, matRubber);
    div.position.set(dx, L.topDeckY + L.topCapH * 0.56, 0);
    animGroup.add(div);
  }
  divGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.028 * S, 6);
  for (const [bIdx, bx, bz] of [[1, -0.09, 0.02], [2, 0.0, -0.02], [3, 0.09, 0.01]]) {
    const bolt = makeMesh(`tray_fastener_${bIdx}`, boltGeo, bIdx === 2 ? matBrass : matMetal);
    bolt.position.set(bx * S, L.topDeckY + L.topCapH * 0.48, bz * S);
    bolt.rotation.set(Math.PI * 0.5, 0.4 * bIdx, 0.2 * bIdx);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // Front magnetic LED work-light housing & localized emissive bar
  const ledHousingGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.capW * 0.44, 0.024 * S, 0.026 * S, 0.006 * S, 1, 2.6));
  const ledHousing = markNamedPart(makeMesh('worklight_housing', ledHousingGeo, matMetal));
  ledHousing.position.set(0, L.topDeckY + 0.012 * S, L.capD * 0.5 + 0.006 * S);
  animGroup.add(ledHousing);
  ledHousingGeo.dispose();

  const ledBarGeo = makeRoundedBox(L.capW * 0.36, 0.012 * S, 0.012 * S, 0.003 * S, 1, 2.4);
  const ledBar = markNamedPart(makeMesh('worklight_led_bar', ledBarGeo, matLed, false));
  ledBar.position.set(0, L.topDeckY + 0.012 * S, L.capD * 0.5 + 0.016 * S);
  animGroup.add(ledBar);
  ledBarGeo.dispose();

  // Front safety warning decal on top cap apron
  const matSafetyDecal = makeCanvasDecal('mat_ladder_safety_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#22262C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E69B24';
    ctx2d.fillRect(6, 6, w - 12, h * 0.36);
    ctx2d.fillStyle = '#181B20';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAUTION', w * 0.5, h * 0.24, w - 28);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('MAX 150 KG', w * 0.5, h * 0.72, w - 28);
  }, { width: 256, height: 128, roughness: 0.38, metalness: 0.12 });
  mountSurfaceDecal('top_cap_safety_label', topCapMesh, matSafetyDecal, [L.capW * 0.36, L.topCapH * 0.52], {
    face: '+z',
    offsetUV: [0, 0.012 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 6. Hinged Top Organizer Lid (lid_pivot at upper-rear rim Z <= 0, opens around -X)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const lidThick = 0.024 * S;
  const lidW = L.capW * 0.94;
  const lidD = L.capD * 0.90;
  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(lidW, lidThick, lidD, 0.007 * S, 2, smooth));
  const lidMesh = markNamedPart(makeMesh('top_caddy_lid', lidGeo, matCap));
  lidMesh.position.set(0, lidThick * 0.5, lidD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const hingeKnuckleGeo = makeRoundedBox(0.042 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.5);
  for (const [hIdx, hx] of [-lidW * 0.30, lidW * 0.30].entries()) {
    const knuckle = makeMesh(`lid_hinge_knuckle_${hIdx + 1}`, hingeKnuckleGeo, matMetal);
    knuckle.position.set(hx, lidThick * 0.35, 0.004 * S);
    lidOffset.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.018 * S, 0.024 * S, 0.005 * S, 1, 2.8));
  const lidLatch = makeMesh('lid_front_latch', latchGeo, matBrass);
  lidLatch.position.set(0, lidThick * 0.45, lidD + 0.006 * S);
  lidOffset.add(lidLatch);
  latchGeo.dispose();

  const matLidDecal = makeCanvasDecal('mat_lid_ruler_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A3038';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#D4A24C';
    for (let t = 0; t <= 12; t++) {
      const tx = 20 + (t / 12) * (w - 40);
      const tickH = t % 4 === 0 ? 22 : 12;
      ctx2d.fillRect(tx - 1.5, h - 12 - tickH, 3, tickH);
    }
    ctx2d.fillStyle = '#E8EEF4';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TOOL DECK · 30 CM', w * 0.5, h * 0.38, w - 36);
  }, { width: 256, height: 128, roughness: 0.44, metalness: 0.14 });
  mountSurfaceDecal('top_lid_ruler_decal', lidMesh, matLidDecal, [lidW * 0.80, lidD * 0.68], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // 7. Optional Fold-Out Rear Paint/Tool Shelf + Stylized Paint Bucket (hasPaintTray)
  const shelfY = L.topDeckY - 0.20 * S;
  const pShelfL = evalRearRail(1, shelfY);
  const shelfW = pShelfL[0] * 2 - 0.024 * S;
  const shelfD = 0.21 * S;
  const shelfZ = pShelfL[2] - shelfD * 0.5 - 0.012 * S;

  if (L.hasPaintTray) {
    const trayGeo = makeRecessedPanel(shelfW, 0.032 * S, shelfD, 0.020 * S, 0.018 * S, 0.007 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('paint_shelf_tray', trayGeo, matCap));
    trayMesh.position.set(0, shelfY, shelfZ);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const pRailUnder = evalRearRail(sx, shelfY - 0.13 * S);
      makeStrutBetween(
        `paint_shelf_strut_${sideTag}`,
        [pRailUnder[0], pRailUnder[1], pRailUnder[2]],
        [sx * (shelfW * 0.42), shelfY - 0.008 * S, shelfZ - shelfD * 0.26],
        0.009 * S,
        matMetal,
        { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
      );
    }

    const rBucket = 0.068 * S;
    const bucketH = 0.145 * S;
    const bucketGeo = makeLatheProfile([
      [0, 0],
      [rBucket * 0.86, 0],
      [rBucket * 0.90, 0.012 * S],
      [rBucket, bucketH - 0.014 * S],
      [rBucket * 1.07, bucketH - 0.006 * S],
      [rBucket * 1.07, bucketH],
      [0, bucketH]
    ], 16);
    const bucketMesh = markNamedPart(makeMesh('paint_bucket_body', bucketGeo, matMetal));
    bucketMesh.position.set(0.015 * S, shelfY + 0.002 * S, shelfZ);
    animGroup.add(bucketMesh);
    bucketGeo.dispose();

    const paintTopGeo = makeLatheProfile([
      [0, 0],
      [rBucket * 0.92, 0],
      [rBucket * 0.92, 0.012 * S],
      [0, 0.012 * S]
    ], 16);
    const paintTop = makeMesh('paint_bucket_lid', paintTopGeo, matPaint);
    paintTop.position.set(0.015 * S, shelfY + bucketH - 0.004 * S, shelfZ);
    animGroup.add(paintTop);
    paintTopGeo.dispose();

    const bailGeo = makeTaperedTube([
      [-rBucket * 1.04, 0, 0],
      [-rBucket * 0.96, 0.045 * S, -0.055 * S],
      [0, 0.062 * S, -0.078 * S],
      [rBucket * 0.96, 0.045 * S, -0.055 * S],
      [rBucket * 1.04, 0, 0]
    ], 0.0045 * S, 10, 6, { capEnds: true });
    const bailMesh = makeMesh('paint_bucket_bail', bailGeo, matBrass);
    bailMesh.position.set(0.015 * S, shelfY + bucketH * 0.82, shelfZ);
    animGroup.add(bailMesh);
    bailGeo.dispose();
  }

  rivetGeo.dispose();

  // 8. Standard Sockets & Analytical Colliders
  addSocket('top_stack', lidOffset, [0, lidThick, lidD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.topDeckY + L.topCapH * 0.55, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.hasPaintTray ? shelfY + 0.016 * S : L.footH + 0.145 * S + (L.stepCount - 1) * L.stepPitch + 0.02 * S, L.hasPaintTray ? shelfZ : evalFrontRail(1, L.footH + 0.145 * S + (L.stepCount - 1) * L.stepPitch)[2]], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_stepladder_frame',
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