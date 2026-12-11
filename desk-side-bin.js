// Asset: desk_side_bin | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Ergonomic minimalist desk-side waste bin with hollow recessed liner, articulated rear-hinged lid, optional foot pedal linkage, and subtle night status LED.
// Rig: hinge_mechanism (lid_pivot + optional pedal_pivot) | Alignment: bottom-only | Forward: +Z

export const meta = {
  id: 'desk_side_bin',
  name: 'Desk Side Bin',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.30,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'foot_pedal_action', 'customizable_colorway'],
  sceneTags: ['bin', 'waste', 'trash', 'office', 'desk', 'furniture', 'recycle', 'pedal'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside removable inner bucket cavity for crumpled paper or small props',
    top_stack: 'Top surface of closed bin lid for small desk accessories or trays'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'matte_slate',
      options: ['matte_slate', 'warm_cream', 'sage_recycle']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    binHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.34,
      max: 0.56,
      step: 0.02
    },
    hasFootPedal: {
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
      label: 'Matte Slate Pedal Bin',
      values: { colorway: 'matte_slate', accentColor: '', binHeight: 0.44, hasFootPedal: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Cream Bin',
      values: { colorway: 'warm_cream', accentColor: '', binHeight: 0.34, hasFootPedal: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall Sage Recycle Bin',
      values: { colorway: 'sage_recycle', accentColor: '', binHeight: 0.56, hasFootPedal: true, openAmount: 0.6, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Smart Sensor Bin',
      values: { colorway: 'matte_slate', accentColor: '#00E5FF', binHeight: 0.46, hasFootPedal: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Flip-Top Cream Bin',
      values: { colorway: 'warm_cream', accentColor: '#3FB950', binHeight: 0.42, hasFootPedal: false, openAmount: 0.3, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'ergonomic_office_chair',
    'under_desk_drawer_unit',
    'desktop_cable_organizer',
    'minimalist_desk_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeSmoothBlob, makeFaceted,
    makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['matte_slate', 'warm_cream', 'sage_recycle'], 'matte_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const binHeight = clamp(options.binHeight, 0.34, 0.56, 0.44);
  const hasFootPedal = options.hasFootPedal !== undefined ? Boolean(options.hasFootPedal) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, binHeight, hasFootPedal, openAmount, nightMode, scale: S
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
    matte_slate:  { body: '#464E5A', collar: '#2C313A', metal: '#B8C4D0', liner: '#262A32', paper: '#F2EFE9', glow: '#00E5FF', badgeBg: '#2F3640', badgeFg: '#D8E2EC' },
    warm_cream:   { body: '#EAE2D3', collar: '#A8825A', metal: '#C6B497', liner: '#3A3835', paper: '#FFFDF8', glow: '#FF9E2C', badgeBg: '#8B6A47', badgeFg: '#FFF6E5' },
    sage_recycle: { body: '#6D8C78', collar: '#3B5244', metal: '#BFCAD4', liner: '#2A332D', paper: '#F4F2EC', glow: '#3FB950', badgeBg: '#2E4738', badgeFg: '#E2F3E7' }
  };
  const pal = PALETTES[colorway] || PALETTES.matte_slate;
  const glowHex = resolveHex(accentColor, pal.glow);

  const footH = 0.010 * S;
  const plinthH = 0.026 * S;
  const lidThick = 0.028 * S;
  const collarH = 0.022 * S;
  const totalH = binHeight * S;
  const bodyH = Math.max(0.20 * S, totalH - footH - plinthH - lidThick);
  const binW = 0.28 * S;
  const binD = 0.24 * S;
  const wallT = 0.022 * S;
  const cavityDepth = bodyH * 0.84;
  const bodyCenterY = footH + plinthH + bodyH * 0.5;
  const bodyTopY = footH + plinthH + bodyH;
  const lidHingeY = bodyTopY + collarH * 0.65;
  const lidHingeZ = -binD * 0.5 - 0.008 * S;
  const smoothness = clamp(roleProfile.smoothness, 2.25, 2.65, 2.45);

  const L = strictLayout({
    S, footH, plinthH, lidThick, collarH, totalH,
    bodyH, binW, binD, wallT, cavityDepth,
    bodyCenterY, bodyTopY, lidHingeY, lidHingeZ,
    hasFootPedal, smoothness
  });

  const matBody = makeMat('mat_bin_body', 'primary_surface', {
    color: pal.body, roughness: 0.56, metalness: 0.08,
    microTexture: true, microKind: 'panel_lines'
  });
  const matCollar = makeMat('mat_bin_collar', 'secondary_trim', {
    color: pal.collar, roughness: 0.68, metalness: 0.04,
    microTexture: true, microKind: 'cork'
  });
  const matMetal = makeMat('mat_bin_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matLiner = makeMat('mat_bin_liner', 'secondary_trim', {
    color: pal.liner, roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matPaper = makeMat('mat_bin_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.88, metalness: 0.0
  });
  const matLed = makeMat('mat_bin_led', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.matte_slate;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bin_body) matByName.mat_bin_body.color.set(p.body);
    if (matByName.mat_bin_collar) matByName.mat_bin_collar.color.set(p.collar);
    if (matByName.mat_bin_metal) matByName.mat_bin_metal.color.set(p.metal);
    if (matByName.mat_bin_liner) matByName.mat_bin_liner.color.set(p.liner);
    if (matByName.mat_bin_paper) matByName.mat_bin_paper.color.set(p.paper);
    if (matByName.mat_bin_led) {
      matByName.mat_bin_led.color.set(gHex);
      setDayEmissive(matByName.mat_bin_led, gHex, 0.22);
      setNightEmissive(matByName.mat_bin_led, gHex, 1.45);
    }
  });

  // 1. Non-slip base plinth & 4 rubber feet
  const plinthGeo = makeRoundedBox(L.binW + 0.016 * S, L.plinthH, L.binD + 0.016 * S, 0.010 * S, 2, L.smoothness);
  const plinthMesh = markNamedPart(makeMesh('bin_base_plinth', plinthGeo, matLiner));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = makeRoundedBox(0.036 * S, L.footH + 0.004 * S, 0.036 * S, 0.004 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const fTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`bin_rubber_foot_${fTag}`, footGeo, matLiner);
      foot.position.set(sx * (L.binW * 0.5 - 0.028 * S), (L.footH + 0.004 * S) * 0.5, sz * (L.binD * 0.5 - 0.028 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Hollow recessed main bin body (+Y cavity)
  const bodyGeo = makeRecessedPanel(L.binW, L.bodyH, L.binD, L.wallT, L.cavityDepth, 0.012 * S, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('bin_main_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.bodyCenterY, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // 3. Stepped top collar frame (4 non-coplanar bars framing the top rim)
  const collarW = L.binW + 0.012 * S;
  const collarD = L.binD + 0.012 * S;
  const collarBarT = 0.024 * S;
  const collarY = L.bodyTopY + L.collarH * 0.32;

  const collarFBGeo = bakeConvexEdgeHighlight(makeRoundedBox(collarW, L.collarH, collarBarT, 0.006 * S, 2, 2.5));
  for (const sz of [-1, 1]) {
    const bar = markNamedPart(makeMesh(`bin_collar_${sz > 0 ? 'front' : 'rear'}`, collarFBGeo, matCollar));
    bar.position.set(0, collarY, sz * (collarD * 0.5 - collarBarT * 0.5));
    animGroup.add(bar);
  }
  collarFBGeo.dispose();

  const collarSideSpan = Math.max(0.04 * S, collarD - collarBarT * 2 + 0.004 * S);
  const collarSideGeo = bakeConvexEdgeHighlight(makeRoundedBox(collarBarT, L.collarH - 0.002 * S, collarSideSpan, 0.006 * S, 2, 2.5));
  for (const sx of [-1, 1]) {
    const bar = makeMesh(`bin_collar_${sx > 0 ? 'l' : 'r'}`, collarSideGeo, matCollar);
    bar.position.set(sx * (collarW * 0.5 - collarBarT * 0.5), collarY, 0);
    animGroup.add(bar);
  }
  collarSideGeo.dispose();

  // 4. Inner removable bucket liner rim & folded wire carry handles
  const innerW = L.binW - L.wallT * 2 - 0.014 * S;
  const innerD = L.binD - L.wallT * 2 - 0.014 * S;
  const linerRimY = L.bodyTopY - 0.012 * S;
  const linerFBGeo = makeRoundedBox(innerW, 0.014 * S, 0.010 * S, 0.003 * S, 1, 2.4);
  for (const sz of [-1, 1]) {
    const rim = makeMesh(`bin_liner_rim_${sz > 0 ? 'f' : 'b'}`, linerFBGeo, matLiner);
    rim.position.set(0, linerRimY, sz * (innerD * 0.5 - 0.005 * S));
    animGroup.add(rim);
  }
  linerFBGeo.dispose();

  const linerSideGeo = makeRoundedBox(0.010 * S, 0.012 * S, Math.max(0.03 * S, innerD - 0.020 * S), 0.003 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const rim = makeMesh(`bin_liner_rim_${sx > 0 ? 'l' : 'r'}`, linerSideGeo, matLiner);
    rim.position.set(sx * (innerW * 0.5 - 0.005 * S), linerRimY, 0);
    animGroup.add(rim);

    makeStrutBetween(
      `bin_inner_wire_handle_${sx > 0 ? 'l' : 'r'}`,
      [sx * (innerW * 0.5 - 0.012 * S), linerRimY - 0.008 * S, -innerD * 0.28],
      [sx * (innerW * 0.5 - 0.012 * S), linerRimY - 0.008 * S, innerD * 0.28],
      0.0035 * S, matMetal, { parent: animGroup, embed: 0.004 * S }
    );
  }
  linerSideGeo.dispose();

  // 5. Sculpted side accent ribs (left & right visual polish)
  const sideRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, L.bodyH * 0.64, 0.036 * S, 0.004 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const rib = makeMesh(`bin_side_rib_${sx > 0 ? 'l' : 'r'}`, sideRibGeo, matMetal);
    rib.position.set(sx * (L.binW * 0.5 + 0.002 * S), L.bodyCenterY + 0.012 * S, 0);
    animGroup.add(rib);
  }
  sideRibGeo.dispose();

  // 6. Rear functional details (hinge housing, recessed carry pocket, lower wall bumper)
  const rearHingeHouseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.binW * 0.44, 0.048 * S, 0.026 * S, 0.006 * S, 2, 2.5));
  const rearHingeHouse = markNamedPart(makeMesh('bin_rear_hinge_housing', rearHingeHouseGeo, matMetal));
  rearHingeHouse.position.set(0, L.bodyTopY - 0.008 * S, -L.binD * 0.5 - 0.008 * S);
  animGroup.add(rearHingeHouse);
  rearHingeHouseGeo.dispose();

  const rearGripGeo = makeRecessedPanel(L.binW * 0.42, 0.044 * S, 0.018 * S, 0.009 * S, 0.010 * S, 0.004 * S, { upAxis: '-z' });
  const rearGrip = markNamedPart(makeMesh('bin_rear_carry_pocket', rearGripGeo, matCollar));
  rearGrip.position.set(0, L.bodyCenterY + L.bodyH * 0.16, -L.binD * 0.5 - 0.004 * S);
  animGroup.add(rearGrip);
  rearGripGeo.dispose();

  const rearBumperGeo = makeRoundedBox(L.binW * 0.68, 0.020 * S, 0.014 * S, 0.005 * S, 1, 2.4);
  const rearBumper = makeMesh('bin_rear_wall_bumper', rearBumperGeo, matLiner);
  rearBumper.position.set(0, L.footH + L.plinthH + 0.042 * S, -L.binD * 0.5 - 0.004 * S);
  animGroup.add(rearBumper);
  rearBumperGeo.dispose();

  // 7. Front badge plate + crisp canvas decal + upper sensor LED strip
  const badgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.056 * S, 0.010 * S, 0.004 * S, 1, 2.5));
  const badgePlate = markNamedPart(makeMesh('bin_front_badge', badgeGeo, matMetal));
  badgePlate.position.set(0, L.bodyCenterY + L.bodyH * 0.14, L.binD * 0.5 + 0.004 * S);
  animGroup.add(badgePlate);
  badgeGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_bin_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.badgeBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.badgeFg;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = pal.badgeFg;
    ctx2d.beginPath();
    ctx2d.moveTo(46, 36);
    ctx2d.lineTo(62, 66);
    ctx2d.lineTo(30, 66);
    ctx2d.closePath();
    ctx2d.stroke();
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PAPER', 82, h * 0.42, w - 98);
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('DESK BIN', 82, h * 0.72, w - 98);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.12 });

  mountSurfaceDecal('bin_front_badge_decal', badgePlate, matBadgeDecal, [0.102 * S, 0.044 * S], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const ledBezelGeo = makeRoundedBox(0.068 * S, 0.014 * S, 0.012 * S, 0.004 * S, 1, 2.4);
  const ledBezel = makeMesh('bin_led_bezel', ledBezelGeo, matLiner);
  ledBezel.position.set(0, collarY, collarD * 0.5 + 0.002 * S);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledStripGeo = makeRoundedBox(0.046 * S, 0.006 * S, 0.006 * S, 0.002 * S, 1, 2.2);
  const ledStrip = markNamedPart(makeMesh('bin_status_led', ledStripGeo, matLed, false));
  ledStrip.position.set(0, collarY, collarD * 0.5 + 0.007 * S);
  animGroup.add(ledStrip);
  ledStripGeo.dispose();

  // 8. Interior crumpled paper balls seated on the hollow cavity floor
  const cavityFloorY = L.bodyTopY - L.cavityDepth;
  const paperSpecs = [
    { id: 1, r: 0.036 * S, x: -0.038 * S, z: 0.022 * S, seed: 11 },
    { id: 2, r: 0.032 * S, x: 0.042 * S, z: -0.018 * S, seed: 23 },
    { id: 3, r: 0.028 * S, x: 0.006 * S, z: 0.034 * S, seed: 37 }
  ];
  for (const ps of paperSpecs) {
    const rawBlob = makeSmoothBlob(ps.r, {
      wSeg: 8, hSeg: 6, amp: 0.24, freq: 3.4, scaleX: 1.08, scaleY: 0.88, scaleZ: 0.96, seed: ps.seed
    });
    const paperGeo = bakeConvexEdgeHighlight(makeFaceted(rawBlob));
    const paperBall = makeMesh(`bin_paper_ball_${ps.id}`, paperGeo, matPaper);
    paperBall.position.set(ps.x, cavityFloorY + ps.r * 0.82, ps.z);
    paperBall.rotation.set(rand() * 1.4, rand() * 3.1, rand() * 1.2);
    animGroup.add(paperBall);
    paperGeo.dispose();
  }

  // 9. Optional Foot Pedal Assembly & Rear Linkage Rod
  if (L.hasFootPedal) {
    const pedalBezelGeo = makeRecessedPanel(0.116 * S, 0.044 * S, 0.024 * S, 0.012 * S, 0.016 * S, 0.005 * S, { upAxis: '+z' });
    const pedalBezel = markNamedPart(makeMesh('bin_pedal_bezel', pedalBezelGeo, matLiner));
    pedalBezel.position.set(0, L.footH + L.plinthH + 0.016 * S, L.binD * 0.5 + 0.004 * S);
    animGroup.add(pedalBezel);
    pedalBezelGeo.dispose();

    const pedalPivot = markNamedPart(mountPivotAtLocal('pedal_pivot', animGroup, [0, L.footH + L.plinthH + 0.010 * S, L.binD * 0.5 - 0.006 * S], {
      role: 'foot_pedal',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [0, 18] },
      defaultOpenRatio: openAmount
    }));
    const pedalOff = makeOffsetGroup(pedalPivot, 'pedal_press_offset', { rot: [openAmount * 0.24, 0, 0] });

    const pedalArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.012 * S, 0.068 * S, 0.004 * S, 1, 2.5));
    const pedalArm = makeMesh('bin_pedal_arm', pedalArmGeo, matMetal);
    pedalArm.position.set(0, 0, 0.030 * S);
    pedalOff.add(pedalArm);
    pedalArmGeo.dispose();

    const pedalPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.014 * S, 0.036 * S, 0.005 * S, 2, 2.4));
    const pedalPad = markNamedPart(makeMesh('bin_pedal_pad', pedalPadGeo, matMetal));
    pedalPad.position.set(0, 0.003 * S, 0.064 * S);
    pedalOff.add(pedalPad);
    pedalPadGeo.dispose();

    const pedalGripGeo = makeRoundedBox(0.070 * S, 0.006 * S, 0.022 * S, 0.002 * S, 1, 2.4);
    const pedalGrip = makeMesh('bin_pedal_grip', pedalGripGeo, matLiner);
    pedalGrip.position.set(0, 0.011 * S, 0.064 * S);
    pedalOff.add(pedalGrip);
    pedalGripGeo.dispose();

    const rearLinkMountGeo = makeRoundedBox(0.034 * S, 0.024 * S, 0.022 * S, 0.005 * S, 1, 2.4);
    const rearLinkMount = makeMesh('bin_rear_linkage_base', rearLinkMountGeo, matMetal);
    rearLinkMount.position.set(0, L.footH + L.plinthH + 0.014 * S, -L.binD * 0.5 - 0.010 * S);
    animGroup.add(rearLinkMount);
    rearLinkMountGeo.dispose();

    makeStrutBetween(
      'bin_rear_linkage_rod',
      [0, L.footH + L.plinthH + 0.018 * S, -L.binD * 0.5 - 0.014 * S],
      [0, L.bodyTopY - 0.008 * S, -L.binD * 0.5 - 0.014 * S],
      0.005 * S, matMetal, { parent: animGroup, embed: 0.008 * S }
    );
  }

  // 10. Articulated Rear-Hinged Lid (lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOff = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.42, 0, 0] });

  const lidCenterZ = -L.lidHingeZ;
  const lidShellGeo = bakeConvexEdgeHighlight(makeRoundedBox(collarW, L.lidThick, collarD, 0.011 * S, 2, 2.35));
  const lidShell = markNamedPart(makeMesh('bin_lid_shell', lidShellGeo, matBody));
  lidShell.position.set(0, L.lidThick * 0.45, lidCenterZ);
  lidOff.add(lidShell);
  lidShellGeo.dispose();

  const lidSealGeo = makeRoundedBox(innerW - 0.008 * S, 0.010 * S, innerD - 0.008 * S, 0.004 * S, 1, 2.4);
  const lidSeal = makeMesh('bin_lid_inner_seal', lidSealGeo, matLiner);
  lidSeal.position.set(0, -0.004 * S, lidCenterZ);
  lidOff.add(lidSeal);
  lidSealGeo.dispose();

  const lidTrimGeo = makeRoundedBox(collarW * 0.72, 0.006 * S, collarD * 0.72, 0.003 * S, 1, 2.4);
  const lidTrim = makeMesh('bin_lid_top_inlay', lidTrimGeo, matCollar);
  lidTrim.position.set(0, L.lidThick * 0.94, lidCenterZ);
  lidOff.add(lidTrim);
  lidTrimGeo.dispose();

  const lidTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.012 * S, 0.022 * S, 0.004 * S, 1, 2.5));
  const lidTab = markNamedPart(makeMesh('bin_lid_front_tab', lidTabGeo, matMetal));
  lidTab.position.set(0, L.lidThick * 0.35, lidCenterZ + collarD * 0.5 + 0.006 * S);
  lidOff.add(lidTab);
  lidTabGeo.dispose();

  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const kn = makeMesh(`bin_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matMetal);
    kn.position.set(sx * 0.044 * S, 0.004 * S, 0.004 * S);
    lidOff.add(kn);
  }
  knuckleGeo.dispose();

  makeStrutBetween(
    'bin_hinge_pin',
    [-0.062 * S, 0.004 * S, 0],
    [0.062 * S, 0.004 * S, 0],
    0.0055 * S, matMetal, { parent: lidOff, embed: 0.004 * S }
  );

  // 11. Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, cavityFloorY + L.cavityDepth * 0.45, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOff, [0, L.lidThick + 0.002 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_bin_body',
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