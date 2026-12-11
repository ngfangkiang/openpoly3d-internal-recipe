// Asset: mech_step_ladder | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Hinged mech-bay A-frame step ladder with recessed under-deck tool bay, folding lid, safety arch, and optional magnetic tool tray.
export const meta = {
  id: 'mech_step_ladder',
  name: 'Mech Step Ladder',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.68,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'climbable_step', 'customizable_colorway'],
  sceneTags: ['mech', 'hangar', 'ladder', 'industrial', 'workshop', 'maintenance', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed under-deck tool bay beneath the hinged top platform',
    top_stack: 'Top center of hinged standing deck for placing toolboxes or diagnostic gear',
    slot_1: 'Magnetic top tool tray slot for mech wrenches, fuses, or small pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hangar_amber',
      options: ['hangar_amber', 'titanium_slate', 'cobalt_service']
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
    hasToolTray: {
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
      max: 1.3,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Hangar Amber 4-Step',
      values: { colorway: 'hangar_amber', accentColor: '', stepCount: 4, hasToolTray: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact 3-Step Service',
      values: { colorway: 'titanium_slate', accentColor: '', stepCount: 3, hasToolTray: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Tall 5-Step Mech Rig',
      values: { colorway: 'hangar_amber', accentColor: '', stepCount: 5, hasToolTray: true, openAmount: 0.6, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Bay Inspection',
      values: { colorway: 'cobalt_service', accentColor: '#00E5FF', stepCount: 4, hasToolTray: true, openAmount: 0.7, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Slim 5-Step Frame',
      values: { colorway: 'titanium_slate', accentColor: '#FF5722', stepCount: 5, hasToolTray: false, openAmount: 0.2, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'mech_tool_chest',
    'hydraulic_floor_jack',
    'hangar_work_lamp',
    'mech_power_conduit'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hangar_amber', 'titanium_slate', 'cobalt_service'], 'hangar_amber');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const stepCount = clampInt(options.stepCount, 3, 5, 4);
  const hasToolTray = options.hasToolTray !== undefined ? Boolean(options.hasToolTray) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.3, 1.0);

  setAppliedOptions({
    colorway, accentColor, stepCount, hasToolTray, openAmount, nightMode, scale: scaleVal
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
    hangar_amber:   { frame: '#E09A24', steel: '#3B424D', hardware: '#C4CDD8', rubber: '#262A30', accent: '#D9432B', beacon: '#FF9E2C' },
    titanium_slate: { frame: '#6F7C8C', steel: '#2F3640', hardware: '#CFD8E3', rubber: '#22262C', accent: '#E88A25', beacon: '#00E5FF' },
    cobalt_service: { frame: '#2E66B8', steel: '#363E4A', hardware: '#C8D3E0', rubber: '#242930', accent: '#F2B83B', beacon: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.hangar_amber;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const stepRise = 0.27 * S;
  const footH = 0.044 * S;
  const topDeckY = footH + stepCount * stepRise;
  const halfW = 0.32 * S;
  const railW = 0.044 * S;
  const railD = 0.068 * S;
  const rearRailW = 0.038 * S;
  const rearRailD = 0.052 * S;
  const deckW = halfW * 2 - railW * 0.65;
  const deckD = 0.34 * S;
  const platformH = 0.072 * S;
  const lidThick = 0.028 * S;
  const topFrontZ = deckD * 0.5;
  const topRearZ = -deckD * 0.5;
  const frontFootZ = topFrontZ + topDeckY * 0.33;
  const rearFootZ = -(deckD * 0.5 + topDeckY * 0.23);
  const lidHingeY = topDeckY + 0.012 * S;
  const lidHingeZ = topRearZ;
  const archPostX = halfW + 0.026 * S;
  const archPostZ = topRearZ - lidThick - 0.032 * S;
  const archTopY = topDeckY + 0.56 * S;
  const rPost = 0.019 * S;
  const rBolt = 0.011 * S;
  const rBeacon = 0.028 * S;
  const L = strictLayout({
    S, stepCount, hasToolTray, stepRise, footH, topDeckY, halfW, railW, railD,
    rearRailW, rearRailD, deckW, deckD, platformH, lidThick,
    topFrontZ, topRearZ, frontFootZ, rearFootZ,
    lidHingeY, lidHingeZ, archPostX, archPostZ, archTopY, rPost, rBolt, rBeacon
  });

  const smooth = clamp(roleProfile.smoothness, 2.25, 2.65, 2.45);
  const matFrame = makeMat('mat_ladder_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.42, metalness: 0.26, hdrMetalness: 0.48,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_ladder_steel', 'secondary_trim', {
    color: pal.steel, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    microTexture: true, microKind: 'metal', weathering: 'subtle'
  });
  const matHardware = makeMat('mat_ladder_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_ladder_rubber', 'stone_mineral', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matAccent = makeMat('mat_ladder_accent', 'cloth_accent', {
    color: pal.accent, roughness: 0.46, metalness: 0.08
  });
  const matBeacon = makeMat('mat_ladder_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.14, metalness: 0.12,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hangar_amber;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_ladder_frame) matByName.mat_ladder_frame.color.set(p.frame);
    if (matByName.mat_ladder_steel) matByName.mat_ladder_steel.color.set(p.steel);
    if (matByName.mat_ladder_hardware) matByName.mat_ladder_hardware.color.set(p.hardware);
    if (matByName.mat_ladder_rubber) matByName.mat_ladder_rubber.color.set(p.rubber);
    if (matByName.mat_ladder_accent) matByName.mat_ladder_accent.color.set(p.accent);
    if (matByName.mat_ladder_beacon) {
      matByName.mat_ladder_beacon.color.set(bHex);
      setDayEmissive(matByName.mat_ladder_beacon, bHex, 0.22);
      setNightEmissive(matByName.mat_ladder_beacon, bHex, 1.45);
    }
  });

  const yRailBot = L.footH * 0.72;
  const yRailTop = L.topDeckY - 0.012 * S;
  const frontDy = yRailTop - yRailBot;
  const frontDz = L.topFrontZ - L.frontFootZ;
  const frontLen = Math.hypot(frontDy, frontDz) + 0.024 * S;
  const frontRotX = Math.atan2(frontDz, frontDy);

  const rearDy = yRailTop - yRailBot;
  const rearDz = L.topRearZ - L.rearFootZ;
  const rearLen = Math.hypot(rearDy, rearDz) + 0.024 * S;
  const rearRotX = Math.atan2(rearDz, rearDy);

  const footFrontGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, L.footH, 0.115 * S, 0.011 * S, 1, smooth, 0.88));
  const footRearGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.076 * S, L.footH, 0.098 * S, 0.011 * S, 1, smooth, 0.88));
  const frontRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW, frontLen, L.railD, 0.009 * S, 1, smooth));
  const rearRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rearRailW, rearLen, L.rearRailD, 0.008 * S, 1, smooth));
  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.014 * S, 8);
  boltGeo.rotateZ(Math.PI / 2);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';

    const footF = markNamedPart(makeMesh(`foot_pad_f_${tag}`, footFrontGeo, matRubber));
    footF.position.set(sx * L.halfW, L.footH * 0.5, L.frontFootZ);
    animGroup.add(footF);

    const footR = markNamedPart(makeMesh(`foot_pad_r_${tag}`, footRearGeo, matRubber));
    footR.position.set(sx * L.halfW, L.footH * 0.5, L.rearFootZ);
    animGroup.add(footR);

    const fRail = markNamedPart(makeMesh(`rail_front_${tag}`, frontRailGeo, matFrame));
    fRail.position.set(sx * L.halfW, (yRailBot + yRailTop) * 0.5, (L.frontFootZ + L.topFrontZ) * 0.5);
    fRail.rotation.x = frontRotX;
    animGroup.add(fRail);

    const rRail = markNamedPart(makeMesh(`rail_rear_${tag}`, rearRailGeo, matSteel));
    rRail.position.set(sx * L.halfW, (yRailBot + yRailTop) * 0.5, (L.rearFootZ + L.topRearZ) * 0.5);
    rRail.rotation.x = rearRotX;
    animGroup.add(rRail);

    const topCap = makeMesh(`rail_top_cap_${tag}`, makeRoundedBox(L.railW + 0.012 * S, 0.036 * S, L.deckD + 0.044 * S, 0.008 * S, 1, smooth), matSteel);
    topCap.position.set(sx * L.halfW, L.topDeckY - 0.010 * S, 0);
    animGroup.add(topCap);

    const yMid = L.footH + (L.topDeckY - L.footH) * 0.44;
    const tMid = (yMid - yRailBot) / frontDy;
    const zFrontMid = L.frontFootZ + frontDz * tMid;
    const zRearMid = L.rearFootZ + rearDz * tMid;
    const xSpreader = sx * (L.halfW - 0.012 * S);
    makeStrutBetween(`spreader_bar_${tag}`, [xSpreader, yMid, zFrontMid], [xSpreader, yMid, zRearMid], 0.012 * S, matHardware, {
      embed: 0.018 * S, radialSeg: 8, parent: animGroup
    });

    const knuckle = makeMesh(`spreader_lock_${tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.042 * S, 0.052 * S, 0.006 * S, 1, smooth)), matAccent);
    knuckle.position.set(xSpreader, yMid, (zFrontMid + zRearMid) * 0.5);
    animGroup.add(knuckle);
  }
  footFrontGeo.dispose();
  footRearGeo.dispose();
  frontRailGeo.dispose();
  rearRailGeo.dispose();

  const stepW = L.halfW * 2 - L.railW * 0.30;
  const stepH = 0.032 * S;
  const stepD = 0.135 * S;
  const stepGeo = bakeConvexEdgeHighlight(makeRoundedBox(stepW, stepH, stepD, 0.007 * S, 1, smooth));
  const padGeo = makeRoundedBox(stepW - 0.065 * S, 0.009 * S, stepD - 0.034 * S, 0.003 * S, 1, 2.2);
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.052 * S, 0], [0, -0.048 * S]],
    0.014 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
  ));

  for (let i = 0; i < L.stepCount; i++) {
    const yStep = L.footH + (i + 0.82) * L.stepRise;
    if (yStep > L.topDeckY - 0.11 * S) continue;
    const tStep = (yStep - yRailBot) / frontDy;
    const zStep = L.frontFootZ + frontDz * tStep;

    const tread = markNamedPart(makeMesh(`ladder_step_${i + 1}`, stepGeo, matSteel));
    tread.position.set(0, yStep, zStep);
    animGroup.add(tread);

    const gripPad = makeMesh(`ladder_step_pad_${i + 1}`, padGeo, matRubber);
    gripPad.position.set(0, yStep + stepH * 0.5 + 0.0045 * S, zStep + 0.006 * S);
    animGroup.add(gripPad);

    for (const sx of [-1, 1]) {
      const bolt = makeMesh(`step_bolt_${i + 1}_${sx > 0 ? 'l' : 'r'}`, boltGeo, matHardware);
      bolt.position.set(sx * (L.halfW + L.railW * 0.5 + 0.004 * S), yStep, zStep);
      animGroup.add(bolt);

      if (i === 0 || i === L.stepCount - 2) {
        const gus = makeMesh(`step_gusset_${i + 1}_${sx > 0 ? 'l' : 'r'}`, gussetGeo, matFrame);
        gus.position.set(sx * (L.halfW - L.railW * 0.45), yStep - stepH * 0.45, zStep);
        if (sx > 0) gus.rotation.y = Math.PI;
        animGroup.add(gus);
      }
    }
  }
  stepGeo.dispose();
  padGeo.dispose();
  gussetGeo.dispose();
  boltGeo.dispose();

  const yBrace1 = L.footH + (L.topDeckY - L.footH) * 0.24;
  const yBrace2 = L.footH + (L.topDeckY - L.footH) * 0.72;
  const zRear1 = L.rearFootZ + rearDz * ((yBrace1 - yRailBot) / rearDy);
  const zRear2 = L.rearFootZ + rearDz * ((yBrace2 - yRailBot) / rearDy);

  makeStrutBetween('rear_brace_low', [-L.halfW, yBrace1, zRear1], [L.halfW, yBrace1, zRear1], 0.014 * S, matSteel, {
    embed: 0.018 * S, radialSeg: 8, parent: animGroup
  });
  makeStrutBetween('rear_brace_high', [-L.halfW, yBrace2, zRear2], [L.halfW, yBrace2, zRear2], 0.014 * S, matSteel, {
    embed: 0.018 * S, radialSeg: 8, parent: animGroup
  });
  makeStrutBetween('rear_x_diag_1', [-L.halfW, yBrace1, zRear1 + 0.011 * S], [L.halfW, yBrace2, zRear2 + 0.011 * S], 0.009 * S, matHardware, {
    embed: 0.016 * S, radialSeg: 8, parent: animGroup
  });
  makeStrutBetween('rear_x_diag_2', [L.halfW, yBrace1, zRear1 - 0.011 * S], [-L.halfW, yBrace2, zRear2 - 0.011 * S], 0.009 * S, matHardware, {
    embed: 0.016 * S, radialSeg: 8, parent: animGroup
  });
  const xCenterPlate = makeMesh('rear_x_center_plate', bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.068 * S, 0.036 * S, 0.008 * S, 1, smooth)), matFrame);
  xCenterPlate.position.set(0, (yBrace1 + yBrace2) * 0.5, (zRear1 + zRear2) * 0.5);
  xCenterPlate.rotation.x = rearRotX;
  animGroup.add(xCenterPlate);

  const platformGeo = makeRecessedPanel(L.deckW, L.platformH, L.deckD, 0.034 * S, L.platformH * 0.68, 0.009 * S, { upAxis: '+y' });
  const platformMesh = markNamedPart(makeMesh('platform_base', platformGeo, matFrame));
  platformMesh.position.set(0, L.lidHingeY - L.platformH * 0.5, 0);
  animGroup.add(platformMesh);
  platformGeo.dispose();

  const bayCell = markNamedPart(makeMesh('bay_power_cell', bakeConvexEdgeHighlight(makeRoundedBox(L.deckW * 0.42, 0.036 * S, L.deckD * 0.52, 0.007 * S, 1, smooth)), matSteel));
  bayCell.position.set(-L.deckW * 0.16, L.lidHingeY - L.platformH * 0.52, 0);
  animGroup.add(bayCell);

  const bayLed = makeMesh('bay_status_strip', makeRoundedBox(L.deckW * 0.24, 0.008 * S, 0.022 * S, 0.002 * S, 1, 2.0), matBeacon, false);
  bayLed.position.set(-L.deckW * 0.16, L.lidHingeY - L.platformH * 0.52 + 0.020 * S, 0);
  animGroup.add(bayLed);

  const matFrontStencil = makeCanvasDecal('mat_ladder_front_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#22262C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B83B';
    for (let x = -h; x < w + h; x += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + 18, h);
      ctx2d.lineTo(x + 18 + h * 0.45, 0);
      ctx2d.lineTo(x + h * 0.45, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#181B20';
    ctx2d.fillRect(28, 18, w - 56, h - 36);
    ctx2d.strokeStyle = '#F2B83B';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(28, 18, w - 56, h - 36);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MECH BAY // 250KG', w * 0.5, h * 0.5, w - 76);
  }, { width: 320, height: 96, roughness: 0.36, metalness: 0.15 });
  mountSurfaceDecal('ladder_front_stencil', platformMesh, matFrontStencil, [L.deckW * 0.72, L.platformH * 0.64], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-92, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const lidGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.deckW - 0.012 * S, L.lidThick, L.deckD - 0.006 * S, 0.007 * S, 1, smooth));
  const lidMesh = markNamedPart(makeMesh('platform_lid', lidGeo, matSteel));
  lidMesh.position.set(0, L.lidThick * 0.5, L.deckD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const ribGeo = makeRoundedBox(L.deckW - 0.08 * S, 0.008 * S, 0.036 * S, 0.002 * S, 1, 2.2);
  for (const [rIdx, rz] of [0.08, 0.17, 0.26].entries()) {
    const rib = makeMesh(`lid_tread_rib_${rIdx + 1}`, ribGeo, matRubber);
    rib.position.set(0, L.lidThick + 0.004 * S, rz * S);
    lidOffset.add(rib);
  }
  ribGeo.dispose();

  const lidLatch = makeMesh('lid_front_latch', bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.022 * S, 0.026 * S, 0.005 * S, 1, smooth)), matAccent);
  lidLatch.position.set(0, L.lidThick * 0.35, L.deckD + 0.008 * S);
  lidOffset.add(lidLatch);

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.015 * S, 0.015 * S, 0.068 * S, 10);
  hingeKnuckleGeo.rotateZ(Math.PI / 2);
  for (const sx of [-1, 1]) {
    const kn = makeMesh(`lid_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matHardware);
    kn.position.set(sx * L.deckW * 0.32, L.lidHingeY, L.lidHingeZ);
    animGroup.add(kn);
  }
  hingeKnuckleGeo.dispose();

  const archPostH = L.archTopY - L.topDeckY + 0.04 * S;
  const archPostGeo = new THREE.CylinderGeometry(L.rPost, L.rPost, archPostH, 12);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const post = markNamedPart(makeMesh(`safety_arch_post_${tag}`, archPostGeo, matFrame));
    post.position.set(sx * L.archPostX, L.topDeckY - 0.02 * S + archPostH * 0.5, L.archPostZ);
    animGroup.add(post);

    makeStrutBetween(`arch_mount_top_${tag}`, [sx * L.halfW, L.topDeckY - 0.01 * S, L.topRearZ], [sx * L.archPostX, L.topDeckY + 0.01 * S, L.archPostZ], 0.015 * S, matSteel, {
      embed: 0.016 * S, radialSeg: 8, parent: animGroup
    });
    const yTie = L.topDeckY - 0.22 * S;
    const zTie = L.rearFootZ + rearDz * ((yTie - yRailBot) / rearDy);
    makeStrutBetween(`arch_brace_diag_${tag}`, [sx * L.halfW, yTie, zTie], [sx * L.archPostX, L.topDeckY + 0.14 * S, L.archPostZ], 0.012 * S, matSteel, {
      embed: 0.016 * S, radialSeg: 8, parent: animGroup
    });
  }
  archPostGeo.dispose();

  makeStrutBetween('safety_arch_crossbar', [-L.archPostX, L.archTopY, L.archPostZ], [L.archPostX, L.archTopY, L.archPostZ], L.rPost, matFrame, {
    embed: 0.012 * S, radialSeg: 12, parent: animGroup
  });

  const gripGeo = new THREE.CylinderGeometry(L.rPost + 0.008 * S, L.rPost + 0.008 * S, L.deckW * 0.68, 12);
  gripGeo.rotateZ(Math.PI / 2);
  const gripSleeve = markNamedPart(makeMesh('safety_arch_grip', gripGeo, matRubber));
  gripSleeve.position.set(0, L.archTopY, L.archPostZ);
  animGroup.add(gripSleeve);
  gripGeo.dispose();

  const beaconBaseGeo = makeLatheProfile([
    [0, 0], [L.rBeacon * 1.15, 0], [L.rBeacon * 1.15, 0.022 * S], [L.rBeacon * 0.92, 0.032 * S], [0, 0.032 * S]
  ], 14);
  const beaconBase = markNamedPart(makeMesh('beacon_housing', beaconBaseGeo, matSteel));
  beaconBase.position.set(L.archPostX, L.archTopY + 0.012 * S, L.archPostZ);
  animGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconLensGeo = makeLatheProfile([
    [0, 0], [L.rBeacon * 0.86, 0], [L.rBeacon * 0.84, 0.036 * S], [L.rBeacon * 0.56, 0.056 * S], [0, 0.062 * S]
  ], 14);
  const beaconLens = markNamedPart(makeMesh('beacon_lens', beaconLensGeo, matBeacon, false));
  beaconLens.position.set(L.archPostX, L.archTopY + 0.042 * S, L.archPostZ);
  animGroup.add(beaconLens);
  beaconLensGeo.dispose();

  const hookGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.045 * S], [0.058 * S, 0.045 * S], [0.058 * S, -0.055 * S], [0.036 * S, -0.055 * S], [0.036 * S, 0.018 * S], [0, 0.018 * S]],
    0.018 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1 }
  ));
  const cableHook = markNamedPart(makeMesh('cable_hook_l', hookGeo, matHardware));
  cableHook.position.set(L.halfW + L.rearRailW * 0.35, yBrace2, zRear2);
  animGroup.add(cableHook);
  hookGeo.dispose();

  const yLever = L.topDeckY - 0.16 * S;
  const zLever = L.frontFootZ + frontDz * ((yLever - yRailBot) / frontDy);
  const leverMount = makeMesh('lever_mount_r', bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.064 * S, 0.064 * S, 0.007 * S, 1, smooth)), matSteel);
  leverMount.position.set(-L.halfW - L.railW * 0.5 - 0.010 * S, yLever, zLever);
  animGroup.add(leverMount);

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [-L.halfW - L.railW * 0.5 - 0.026 * S, yLever, zLever], {
    role: 'lock_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-48, 0] },
    defaultOpenRatio: openAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_offset', { rot: [-openAmount * 0.68, 0, 0] });
  const leverArm = makeMesh('lock_lever_arm', bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.115 * S, 0.020 * S, 0.005 * S, 1, smooth)), matHardware);
  leverArm.position.set(-0.004 * S, 0.052 * S, 0);
  leverOffset.add(leverArm);
  const leverKnob = makeMesh('lock_lever_knob', new THREE.SphereGeometry(0.021 * S, 10, 8), matAccent);
  leverKnob.position.set(-0.004 * S, 0.112 * S, 0);
  leverOffset.add(leverKnob);

  if (L.hasToolTray) {
    const trayY = L.archTopY - 0.075 * S;
    const trayZ = L.archPostZ - 0.112 * S;
    const trayW = L.deckW * 0.88;
    const trayH = 0.048 * S;
    const trayD = 0.185 * S;
    const trayGeo = makeRecessedPanel(trayW, trayH, trayD, 0.022 * S, trayH * 0.72, 0.007 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('mech_tool_tray', trayGeo, matSteel));
    trayMesh.position.set(0, trayY, trayZ);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    for (const sx of [-1, 1]) {
      makeStrutBetween(`tray_support_${sx > 0 ? 'l' : 'r'}`, [sx * L.archPostX, trayY - 0.10 * S, L.archPostZ], [sx * trayW * 0.42, trayY - 0.012 * S, trayZ - 0.03 * S], 0.010 * S, matHardware, {
        embed: 0.014 * S, radialSeg: 8, parent: animGroup
      });
    }

    const wrenchShaft = makeMesh('tray_wrench_shaft', bakeConvexEdgeHighlight(makeRoundedBox(0.21 * S, 0.012 * S, 0.022 * S, 0.004 * S, 1, smooth)), matHardware);
    wrenchShaft.position.set(-0.04 * S, trayY - trayH * 0.12, trayZ + 0.02 * S);
    wrenchShaft.rotation.y = 0.18;
    animGroup.add(wrenchShaft);

    const wrenchJaw = makeMesh('tray_wrench_jaw', bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.016 * S, 0.048 * S, 0.006 * S, 1, smooth)), matHardware);
    wrenchJaw.position.set(0.068 * S, trayY - trayH * 0.12, trayZ + 0.002 * S);
    wrenchJaw.rotation.y = 0.18;
    animGroup.add(wrenchJaw);

    const spareFuse = makeMesh('tray_spare_fuse', new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.095 * S, 10), matAccent);
    spareFuse.rotation.z = Math.PI / 2;
    spareFuse.position.set(0.11 * S, trayY - trayH * 0.06, trayZ - 0.042 * S);
    animGroup.add(spareFuse);

    addSocket('slot_1', animGroup, [0, trayY + 0.006 * S, trayZ], [0, 0, 0], {
      accepts: ['tool', 'prop_small', 'pickup']
    });
  }

  addSocket('interior_socket', animGroup, [L.deckW * 0.18, L.lidHingeY - L.platformH * 0.55, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + 0.008 * S, L.deckD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_ladder_frame',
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