// Asset: sewer_wall_ladder | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Wall-mounted industrial sewer ladder with hinged anti-climb security gate, optional upper safety cage, and bulkhead lamp.

export const meta = {
  id: 'sewer_wall_ladder',
  name: 'Sewer Wall Ladder',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['wall_mounted', 'climbable', 'interactive_gate', 'customizable_colorway'],
  sceneTags: ['sewer', 'dungeon', 'ladder', 'wall', 'industrial', 'underground', 'iron', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Upper mounting bracket ledge for a small lantern, canister, or beacon',
    slot_1: 'Forged utility J-hook on the upper rail for hanging a rope coil, key ring, or lantern',
    slot_2: 'Front face of the hinged security gate for an interactive lock or warning tag'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'rusted_iron',
      options: ['rusted_iron', 'galvanized_steel', 'mossy_bronze']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    ladderHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.8,
      min: 2.0,
      max: 3.8,
      step: 0.2
    },
    hasSafetyCage: {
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
      label: 'Rusted Sewer Ladder',
      values: { colorway: 'rusted_iron', accentColor: '', ladderHeight: 2.8, hasSafetyCage: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Short Utility Ladder',
      values: { colorway: 'galvanized_steel', accentColor: '', ladderHeight: 2.0, hasSafetyCage: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Deep Shaft Caged Ladder',
      values: { colorway: 'mossy_bronze', accentColor: '', ladderHeight: 3.6, hasSafetyCage: true, openAmount: 0.6, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Watch Sewer Access',
      values: { colorway: 'rusted_iron', accentColor: '#FF9E2C', ladderHeight: 3.0, hasSafetyCage: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Maintenance Ladder',
      values: { colorway: 'galvanized_steel', accentColor: '#00E5FF', ladderHeight: 2.6, hasSafetyCage: false, openAmount: 0.8, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'sewer_grate_hatch',
    'wall_mounted_bulkhead_lamp',
    'rusty_pipe_valve_cluster',
    'sewer_drainage_arch'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['rusted_iron', 'galvanized_steel', 'mossy_bronze'], 'rusted_iron');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const ladderHeight = clamp(options.ladderHeight, 2.0, 3.8, 2.8);
  const hasSafetyCage = options.hasSafetyCage !== undefined ? Boolean(options.hasSafetyCage) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, ladderHeight, hasSafetyCage, openAmount, nightMode, scale: scaleVal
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
    rusted_iron:      { iron: '#434952', trim: '#9E4E2E', brass: '#C89B4B', moss: '#47663B', lamp: '#FF9E2C' },
    galvanized_steel: { iron: '#7C8794', trim: '#D69E2E', brass: '#B6C0CC', moss: '#4E6E4A', lamp: '#00E5FF' },
    mossy_bronze:     { iron: '#4A5248', trim: '#5B8270', brass: '#C69749', moss: '#3F6B3E', lamp: '#FFB347' }
  };
  const pal = PALETTES[colorway] || PALETTES.rusted_iron;
  const lampHex = resolveHex(accentColor, pal.lamp);

  const S = scaleVal;
  const totalH = ladderHeight * S;
  const railSpan = 0.48 * S;
  const halfSpan = railSpan * 0.5;
  const railW = 0.036 * S;
  const railD = 0.064 * S;
  const standoffZ = 0.165 * S;
  const railCenterZ = standoffZ;
  const rRung = 0.017 * S;
  const rungCount = Math.max(6, Math.round(ladderHeight / 0.30));
  const plateW = 0.108 * S;
  const plateH = 0.155 * S;
  const plateD = 0.022 * S;
  const bracketCount = ladderHeight >= 3.2 ? 4 : 3;
  const gateY0 = 0.24 * S;
  const gateH = 0.86 * S;
  const gateW = railSpan + railW * 1.16;
  const gateD = 0.034 * S;
  const gateHingeX = -halfSpan - railW * 0.5 - 0.018 * S;
  const gateHingeZ = railCenterZ + railD * 0.5 + 0.016 * S;
  const rCage = 0.34 * S;
  const cageStartY = totalH * 0.46;
  const cageEndY = totalH - 0.08 * S;
  const rPipe = 0.014 * S;
  const rLamp = 0.056 * S;
  const rValve = 0.068 * S;

  const L = strictLayout({
    S, totalH, railSpan, halfSpan, railW, railD, standoffZ, railCenterZ,
    rRung, rungCount, plateW, plateH, plateD, bracketCount,
    gateY0, gateH, gateW, gateD, gateHingeX, gateHingeZ,
    rCage, cageStartY, cageEndY, rPipe, rLamp, rValve
  });

  const smoothVal = roleProfile.smoothness || 2.45;
  const matIron = makeMat('mat_ladder_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86,
    microKind: 'metal', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_ladder_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.56, metalness: 0.22,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matBrass = makeMat('mat_ladder_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90,
    microKind: 'metal'
  });
  const matMoss = makeMat('mat_ladder_moss', 'stone_mineral', {
    color: pal.moss, roughness: 0.88, metalness: 0.02,
    microKind: 'stone'
  });
  const matLampGlass = makeMat('mat_lamp_glass', 'glass_clear', {
    color: '#D8EEF8', roughness: 0.14, metalness: 0.12,
    transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
  });
  const matLampCore = makeMat('mat_lamp_core', 'emissive_core', {
    color: lampHex, roughness: 0.16, metalness: 0.10,
    emissive: lampHex, emissiveIntensity: nightMode ? 1.65 : 0.20,
    dayEmissive: lampHex, dayEmissiveIntensity: 0.20,
    nightEmissive: lampHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.rusted_iron;
    const gHex = rHex(applied.accentColor, p.lamp);
    if (matByName.mat_ladder_iron) matByName.mat_ladder_iron.color.set(p.iron);
    if (matByName.mat_ladder_trim) matByName.mat_ladder_trim.color.set(p.trim);
    if (matByName.mat_ladder_brass) matByName.mat_ladder_brass.color.set(p.brass);
    if (matByName.mat_ladder_moss) matByName.mat_ladder_moss.color.set(p.moss);
    if (matByName.mat_lamp_core) {
      matByName.mat_lamp_core.color.set(gHex);
      setDayEmissive(matByName.mat_lamp_core, gHex, 0.20);
      setNightEmissive(matByName.mat_lamp_core, gHex, 1.65);
    }
  });

  // 1. Primary Side Stile Rails & Top Walk-Through Gooseneck Handholds
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW, L.totalH, L.railD, 0.008 * S, 2, smoothVal));
  const footShoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railW + 0.022 * S, 0.036 * S, L.railD + 0.024 * S, 0.008 * S, 1, 2.8));
  const gooseneckPts = [
    [0, -0.02 * S, 0],
    [0, 0.16 * S, 0.015 * S],
    [0, 0.30 * S, -0.035 * S],
    [0, 0.36 * S, -L.standoffZ + 0.022 * S]
  ];
  const gooseneckGeo = makeTaperedTube(gooseneckPts, 0.018 * S, 12, 10, { profile: 'round', capEnds: true });

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const rx = sx * L.halfSpan;
    const rail = markNamedPart(makeMesh(`ladder_rail_${side}`, railGeo, matIron));
    rail.position.set(rx, L.totalH * 0.5, L.railCenterZ);
    animGroup.add(rail);

    const shoe = makeMesh(`ladder_foot_shoe_${side}`, footShoeGeo, matBrass);
    shoe.position.set(rx, 0.018 * S, L.railCenterZ);
    animGroup.add(shoe);

    const neck = markNamedPart(makeMesh(`ladder_gooseneck_${side}`, gooseneckGeo, matIron));
    neck.position.set(rx, L.totalH, L.railCenterZ);
    animGroup.add(neck);
  }
  railGeo.dispose();
  footShoeGeo.dispose();
  gooseneckGeo.dispose();

  // 2. Forged Anti-Slip Rungs with Stepped Collars & Knurled Grip Sleeves
  const rungSpanHalf = L.halfSpan - L.railW * 0.5 + 0.012 * S;
  const rungProfile = [
    [0, -rungSpanHalf],
    [L.rRung * 1.28, -rungSpanHalf],
    [L.rRung * 1.28, -rungSpanHalf + 0.028 * S],
    [L.rRung, -rungSpanHalf + 0.034 * S],
    [L.rRung, rungSpanHalf - 0.034 * S],
    [L.rRung * 1.28, rungSpanHalf - 0.028 * S],
    [L.rRung * 1.28, rungSpanHalf],
    [0, rungSpanHalf]
  ];
  const rungGeo = makeLatheProfile(rungProfile, 12);
  const sleeveGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.railSpan * 0.56, L.rRung * 2.22, L.rRung * 2.22, 0.006 * S, 1, 2.8));

  const rungStartY = 0.22 * S;
  const rungEndY = L.totalH - 0.16 * S;
  for (let i = 0; i < L.rungCount; i++) {
    const t = L.rungCount > 1 ? i / (L.rungCount - 1) : 0.5;
    const ry = rungStartY + t * (rungEndY - rungStartY);
    const rung = makeMesh(`ladder_rung_${i + 1}`, rungGeo, matIron);
    rung.rotation.z = -Math.PI * 0.5;
    rung.position.set(0, ry, L.railCenterZ);
    animGroup.add(rung);

    const sleeve = makeMesh(`ladder_rung_grip_${i + 1}`, sleeveGeo, matTrim);
    sleeve.position.set(0, ry, L.railCenterZ);
    animGroup.add(sleeve);
  }
  rungGeo.dispose();
  sleeveGeo.dispose();

  // 3. Bolted Wall Anchor Flange Plates, Standoff Arms & Triangular Under-Gussets
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW, L.plateH, L.plateD, 0.006 * S, 1, 2.8));
  const armLen = L.railCenterZ - L.plateD + 0.018 * S;
  const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.044 * S, armLen, 0.006 * S, 1, 2.8));
  const gussetPts = [
    [0, 0],
    [armLen * 0.78, 0],
    [0, -0.068 * S]
  ];
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.016 * S, 0.003 * S, {
    axis: 'x', cornerRadius: 0.004 * S, bevelSegments: 1
  }));
  const boltGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.014 * S, 6);

  const bracketYs = [];
  for (let b = 0; b < L.bracketCount; b++) {
    const frac = L.bracketCount > 1 ? b / (L.bracketCount - 1) : 0.5;
    const by = 0.20 * S + frac * (L.totalH - 0.38 * S);
    bracketYs.push(by);
    for (const sx of [-1, 1]) {
      const side = sx > 0 ? 'l' : 'r';
      const bx = sx * L.halfSpan;

      const plate = makeMesh(`wall_plate_${b + 1}_${side}`, plateGeo, matIron);
      plate.position.set(bx, by, L.plateD * 0.5);
      animGroup.add(plate);

      const arm = makeMesh(`wall_arm_${b + 1}_${side}`, armGeo, matIron);
      arm.position.set(bx, by, L.plateD + armLen * 0.5 - 0.008 * S);
      animGroup.add(arm);

      const gusset = makeMesh(`wall_gusset_${b + 1}_${side}`, gussetGeo, matTrim);
      gusset.position.set(bx, by - 0.018 * S, L.plateD - 0.004 * S);
      animGroup.add(gusset);

      for (const dy of [-1, 1]) {
        const bolt = makeMesh(`wall_bolt_${b + 1}_${side}_${dy > 0 ? 't' : 'b'}`, boltGeo, matBrass, false);
        bolt.rotation.x = Math.PI * 0.5;
        bolt.position.set(bx + sx * 0.028 * S, by + dy * 0.048 * S, L.plateD + 0.005 * S);
        animGroup.add(bolt);
      }
    }
  }
  plateGeo.dispose();
  armGeo.dispose();
  gussetGeo.dispose();
  boltGeo.dispose();

  // Top gooseneck wall anchor plates
  const topCapPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.088 * S, L.plateD, 0.006 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const capPlate = makeMesh(`gooseneck_wall_plate_${sx > 0 ? 'l' : 'r'}`, topCapPlateGeo, matIron);
    capPlate.position.set(sx * L.halfSpan, L.totalH + 0.36 * S, L.plateD * 0.5);
    animGroup.add(capPlate);
  }
  topCapPlateGeo.dispose();

  // 4. Hinged Anti-Climb Security Gate (door_l_pivot -> door_l_open_offset, opens outward -Y)
  const knuckleGeo = new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.068 * S, 10);
  for (const [hi, hy] of [[1, L.gateY0 + 0.14 * S], [2, L.gateY0 + L.gateH - 0.14 * S]]) {
    const knuckle = makeMesh(`gate_hinge_knuckle_${hi}`, knuckleGeo, matBrass);
    knuckle.position.set(L.gateHingeX, hy, L.gateHingeZ);
    animGroup.add(knuckle);

    makeStrutBetween(`gate_hinge_lug_${hi}`,
      [-L.halfSpan, hy, L.railCenterZ + L.railD * 0.32],
      [L.gateHingeX, hy, L.gateHingeZ],
      0.012 * S, matIron, { embed: 0.010 * S, parent: animGroup }
    );
  }
  knuckleGeo.dispose();

  const doorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.gateHingeX, L.gateY0 + L.gateH * 0.5, L.gateHingeZ], {
    role: 'gate_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const doorOffset = makeOffsetGroup(doorPivot, 'door_l_open_offset', { rot: [0, -openAmount * 1.55, 0] });

  const gateCenterLocalX = L.gateW * 0.5 + 0.012 * S;
  const gatePanelGeo = makeRecessedPanel(L.gateW, L.gateH, L.gateD, 0.048 * S, 0.014 * S, 0.008 * S, { upAxis: '+z' });
  const gatePanel = markNamedPart(makeMesh('security_gate_panel', gatePanelGeo, matTrim));
  gatePanel.position.set(gateCenterLocalX, 0, 0);
  doorOffset.add(gatePanel);
  gatePanelGeo.dispose();

  // Reinforcing horizontal bars across gate
  const gateBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gateW + 0.012 * S, 0.036 * S, 0.016 * S, 0.004 * S, 1, 2.8));
  for (const [bi, by] of [[1, -L.gateH * 0.34], [2, L.gateH * 0.34]]) {
    const bar = makeMesh(`gate_strap_${bi}`, gateBarGeo, matIron);
    bar.position.set(gateCenterLocalX, by, L.gateD * 0.5 + 0.006 * S);
    doorOffset.add(bar);
  }
  gateBarGeo.dispose();

  // Latch hasp & heavy brass padlock on +X latch edge of gate
  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.044 * S, 0.022 * S, 0.005 * S, 1, 2.8));
  const hasp = makeMesh('gate_latch_hasp', haspGeo, matIron);
  hasp.position.set(gateCenterLocalX + L.gateW * 0.5 + 0.008 * S, 0, L.gateD * 0.35);
  doorOffset.add(hasp);
  haspGeo.dispose();

  const lockBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.058 * S, 0.024 * S, 0.007 * S, 1, 2.8));
  const lockBody = markNamedPart(makeMesh('gate_padlock_body', lockBodyGeo, matBrass));
  lockBody.position.set(gateCenterLocalX + L.gateW * 0.5 + 0.022 * S, -0.042 * S, L.gateD * 0.5 + 0.014 * S);
  doorOffset.add(lockBody);
  lockBodyGeo.dispose();

  const shackleGeo = new THREE.TorusGeometry(0.016 * S, 0.005 * S, 8, 12, Math.PI);
  const shackle = makeMesh('gate_padlock_shackle', shackleGeo, matIron);
  shackle.position.set(gateCenterLocalX + L.gateW * 0.5 + 0.022 * S, -0.012 * S, L.gateD * 0.5 + 0.014 * S);
  doorOffset.add(shackle);
  shackleGeo.dispose();

  // Crisp 512x256 Sewer Sector Hazard Stencil Decal on Gate Front
  const matGateStencil = makeCanvasDecal('mat_gate_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A2F36';
    ctx2d.fillRect(0, 0, w, h);
    // Hazard stripes top & bottom
    const stripeH = 38;
    ctx2d.fillStyle = '#E5A93B';
    ctx2d.fillRect(0, 0, w, stripeH);
    ctx2d.fillRect(0, h - stripeH, w, stripeH);
    ctx2d.fillStyle = '#1E2228';
    for (let sx = -h; sx < w + h; sx += 44) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, 0);
      ctx2d.lineTo(sx + 22, 0);
      ctx2d.lineTo(sx + 6, stripeH);
      ctx2d.lineTo(sx - 16, stripeH);
      ctx2d.closePath();
      ctx2d.fill();

      ctx2d.beginPath();
      ctx2d.moveTo(sx, h - stripeH);
      ctx2d.lineTo(sx + 22, h - stripeH);
      ctx2d.lineTo(sx + 6, h);
      ctx2d.lineTo(sx - 16, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#C9CDD4';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(14, stripeH + 10, w - 28, h - stripeH * 2 - 20);
    ctx2d.fillStyle = '#F3F4F6';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('SECTOR 04-B', w * 0.5, h * 0.44, w - 56);
    ctx2d.fillStyle = '#E5A93B';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('AUTHORIZED ACCESS', w * 0.5, h * 0.66, w - 56);
  }, { width: 512, height: 256, roughness: 0.44, metalness: 0.15 });

  mountSurfaceDecal('gate_hazard_plaque', gatePanel, matGateStencil, [L.gateW * 0.72, L.gateH * 0.36], {
    face: '+z',
    surfaceOffset: 0.005 * S,
    insideRecess: true,
    recessDepth: 0.014 * S,
    parent: doorOffset
  });

  // 5. Optional Upper Protective Safety Cage (Structure Knob)
  const cageGroupMeshes = [];
  if (hasSafetyCage) {
    const hoopCount = ladderHeight >= 3.0 ? 4 : 3;
    const hoopYs = [];
    for (let hIdx = 0; hIdx < hoopCount; hIdx++) {
      const frac = hoopCount > 1 ? hIdx / (hoopCount - 1) : 0.5;
      const hy = L.cageStartY + frac * (L.cageEndY - L.cageStartY);
      hoopYs.push(hy);
      const rCur = hIdx === 0 ? L.rCage * 1.10 : L.rCage;
      const hoopPts = [];
      const arcSteps = 12;
      for (let k = 0; k <= arcSteps; k++) {
        const ang = Math.PI - (k / arcSteps) * Math.PI;
        const hx = Math.cos(ang) * L.halfSpan;
        const hz = L.railCenterZ + Math.sin(ang) * rCur;
        hoopPts.push([hx, hy, hz]);
      }
      const hoopGeo = makeTaperedTube(hoopPts, 0.014 * S, 18, 8, { profile: 'strap', aspect: 1.4, capEnds: true });
      const hoopMesh = markNamedPart(makeMesh(`safety_cage_hoop_${hIdx + 1}`, hoopGeo, matIron));
      animGroup.add(hoopMesh);
      cageGroupMeshes.push(hoopMesh);
      hoopGeo.dispose();
    }

    // 3 vertical flat-bar cage ribs offset radially outward (+0.012*S) to prevent Z-fighting
    for (const [ri, angDeg] of [[1, 45], [2, 90], [3, 135]]) {
      const ang = (angDeg * Math.PI) / 180;
      const ribPts = hoopYs.map((hy, idx) => {
        const rCur = (idx === 0 ? L.rCage * 1.10 : L.rCage) + 0.012 * S;
        return [Math.cos(ang) * (L.halfSpan + 0.010 * S), hy, L.railCenterZ + Math.sin(ang) * rCur];
      });
      const ribGeo = makeTaperedTube(ribPts, 0.011 * S, 10, 6, { profile: 'strap', aspect: 1.35, capEnds: true });
      const ribMesh = makeMesh(`safety_cage_rib_${ri}`, ribGeo, matTrim);
      animGroup.add(ribMesh);
      cageGroupMeshes.push(ribMesh);
      ribGeo.dispose();
    }
  }

  // 6. Asymmetric Hero Accents: Top-Left Caged Bulkhead Lamp (+X), Lower-Right Bleed Valve (-X), Utility Hook & Sewer Moss
  const lampY = L.totalH - 0.34 * S;
  const lampX = L.halfSpan + 0.145 * S;
  const lampZ = 0.072 * S;
  const conduitPts = [
    [L.halfSpan, lampY - 0.14 * S, L.railCenterZ - 0.01 * S],
    [L.halfSpan + 0.09 * S, lampY - 0.12 * S, 0.068 * S],
    [lampX, lampY - 0.04 * S, 0.056 * S],
    [lampX, lampY, 0.052 * S]
  ];
  const conduitGeo = makeTaperedTube(conduitPts, L.rPipe, 10, 8, { profile: 'round', capEnds: true });
  const conduitMesh = makeMesh('lamp_conduit_pipe', conduitGeo, matIron);
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  const lampBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.135 * S, 0.042 * S, 0.012 * S, 1, 2.6));
  const lampBack = markNamedPart(makeMesh('bulkhead_lamp_base', lampBackGeo, matIron));
  lampBack.position.set(lampX, lampY, 0.021 * S);
  animGroup.add(lampBack);
  lampBackGeo.dispose();

  const lampCoreGeo = new THREE.SphereGeometry(L.rLamp * 0.62, 10, 8);
  const lampCore = markNamedPart(makeMesh('bulkhead_lamp_core', lampCoreGeo, matLampCore, false));
  lampCore.position.set(lampX, lampY, lampZ);
  animGroup.add(lampCore);
  lampCoreGeo.dispose();

  const lampDomeGeo = new THREE.SphereGeometry(L.rLamp, 12, 10);
  const lampDome = makeMesh('bulkhead_lamp_glass', lampDomeGeo, matLampGlass, false);
  lampDome.scale.set(0.92, 1.08, 0.86);
  lampDome.position.set(lampX, lampY, lampZ);
  animGroup.add(lampDome);
  lampDomeGeo.dispose();

  const cageRingGeo = new THREE.TorusGeometry(L.rLamp * 1.06, 0.006 * S, 6, 14);
  for (const [ci, rotArr] of [[1, [0, 0, 0]], [2, [0, Math.PI * 0.5, 0]]]) {
    const ring = makeMesh(`bulkhead_lamp_guard_${ci}`, cageRingGeo, matBrass, false);
    ring.rotation.set(rotArr[0], rotArr[1], rotArr[2]);
    ring.position.set(lampX, lampY, lampZ + 0.004 * S);
    animGroup.add(ring);
  }
  cageRingGeo.dispose();

  // Lower-right (-X) sewer pressure bleed valve on bottom bracket
  const valveY = bracketYs[0] + 0.14 * S;
  const valveX = -L.halfSpan - 0.11 * S;
  const valveStemGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.026 * S, 0.028 * S], [0.014 * S, 0.032 * S], [0.014 * S, 0.088 * S], [0, 0.088 * S]
  ], 10);
  const valveStem = makeMesh('sewer_valve_stem', valveStemGeo, matBrass);
  valveStem.rotation.x = Math.PI * 0.5;
  valveStem.position.set(valveX, valveY, 0.002 * S);
  animGroup.add(valveStem);
  valveStemGeo.dispose();

  const valveRimGeo = new THREE.TorusGeometry(L.rValve, 0.011 * S, 8, 16);
  const valveRim = markNamedPart(makeMesh('sewer_valve_wheel', valveRimGeo, matTrim));
  valveRim.position.set(valveX, valveY, 0.086 * S);
  animGroup.add(valveRim);
  valveRimGeo.dispose();

  for (let sp = 0; sp < 4; sp++) {
    const ang = (sp * Math.PI) / 2 + Math.PI * 0.25;
    makeStrutBetween(`sewer_valve_spoke_${sp + 1}`,
      [valveX, valveY, 0.086 * S],
      [valveX + Math.cos(ang) * L.rValve, valveY + Math.sin(ang) * L.rValve, 0.086 * S],
      0.007 * S, matTrim, { embed: 0.005 * S, parent: animGroup }
    );
  }

  // Upper-right (-X) forged utility J-hook
  const hookY = L.totalH - 0.52 * S;
  const hookPts = [
    [-L.halfSpan - L.railW * 0.35, hookY, L.railCenterZ],
    [-L.halfSpan - 0.052 * S, hookY - 0.012 * S, L.railCenterZ + 0.012 * S],
    [-L.halfSpan - 0.068 * S, hookY - 0.048 * S, L.railCenterZ + 0.016 * S],
    [-L.halfSpan - 0.084 * S, hookY - 0.028 * S, L.railCenterZ + 0.018 * S]
  ];
  const hookGeo = makeTaperedTube(hookPts, 0.009 * S, 10, 8, { profile: 'round', capEnds: true });
  const hookMesh = markNamedPart(makeMesh('utility_rail_hook', hookGeo, matBrass));
  animGroup.add(hookMesh);
  hookGeo.dispose();

  // Damp sewer moss & lichen clumps clinging to lower brackets
  const mossGeo = makeSmoothBlob(0.042 * S, { wSeg: 8, hSeg: 6, amp: 0.24, freq: 3.4, scaleX: 1.25, scaleY: 0.65, scaleZ: 0.85, seed: 19 });
  const mossSpots = [
    [L.halfSpan - 0.018 * S, bracketYs[0] + 0.052 * S, L.plateD + 0.022 * S],
    [-L.halfSpan + 0.024 * S, 0.048 * S, L.railCenterZ - 0.024 * S],
    [L.halfSpan + 0.028 * S, bracketYs[1] - 0.036 * S, L.plateD + 0.018 * S]
  ];
  for (let mi = 0; mi < mossSpots.length; mi++) {
    const m = makeMesh(`sewer_moss_clump_${mi + 1}`, mossGeo, matMoss, false);
    m.position.set(mossSpots[mi][0], mossSpots[mi][1], mossSpots[mi][2]);
    m.rotation.set((rand() - 0.5) * 0.14, (rand() - 0.5) * 0.22, (rand() - 0.5) * 0.14);
    animGroup.add(m);
  }
  mossGeo.dispose();

  // 7. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.totalH + 0.02 * S, L.railCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.halfSpan - 0.068 * S, hookY - 0.048 * S, L.railCenterZ + 0.016 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'tool']
  });
  addSocket('slot_2', doorOffset, [gateCenterLocalX, 0, L.gateD * 0.5 + 0.012 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_ladder_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(doorOffset, {
    name: 'col_security_gate',
    type: 'box',
    parentNode: doorOffset,
    layer: 'mechanism'
  });

  return finalizeAsset({
    id: meta.id,
    pack: meta.pack,
    archetype: meta.archetype,
    rigClass: meta.rigClass,
    pivot: meta.pivot,
    shading: meta.shading,
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}