// Asset: kitchen_pedal_bin | Pack: interior | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'kitchen_pedal_bin',
  name: 'Kitchen Pedal Bin',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'foot_pedal_actuated', 'customizable_colorway'],
  sceneTags: ['kitchen', 'bin', 'trash', 'pedal', 'appliance', 'interior', 'steel', 'recycling', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside removable inner waste liner bucket for trash bag or small props',
    top_stack: 'Top center of closed lid for placing small kitchen items'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_steel',
      options: ['brushed_steel', 'cream_retro', 'matte_charcoal']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    binHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.66,
      min: 0.50,
      max: 0.80,
      step: 0.05
    },
    hasRecyclingBadge: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Brushed Steel Pedal Bin',
      values: { colorway: 'brushed_steel', accentColor: '', binHeight: 0.66, hasRecyclingBadge: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Under-Counter Bin',
      values: { colorway: 'cream_retro', accentColor: '', binHeight: 0.50, hasRecyclingBadge: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Tall Kitchen Recycling Bin',
      values: { colorway: 'matte_charcoal', accentColor: '', binHeight: 0.80, hasRecyclingBadge: true, openAmount: 0.8, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Smart Sensor Night Bin',
      values: { colorway: 'matte_charcoal', accentColor: '#00E5FF', binHeight: 0.66, hasRecyclingBadge: true, openAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Retro Cream Open Bin',
      values: { colorway: 'cream_retro', accentColor: '#3FB950', binHeight: 0.70, hasRecyclingBadge: false, openAmount: 0.4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'kitchen_island_counter',
    'espresso_coffee_machine',
    'kitchen_wall_cabinet',
    'wooden_bar_stool'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_steel', 'cream_retro', 'matte_charcoal'], 'brushed_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const binHeight = clamp(options.binHeight, 0.50, 0.80, 0.66);
  const hasRecyclingBadge = options.hasRecyclingBadge !== undefined ? Boolean(options.hasRecyclingBadge) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, binHeight, hasRecyclingBadge, openAmount, nightMode, scale: S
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
    brushed_steel:  { body: '#C4CED8', trim: '#DCE4EC', rubber: '#262A30', liner: '#323842', badgeBg: '#232830', led: '#3FB950', bodyRough: 0.28, bodyMetal: 0.56, bodyHdr: 0.88 },
    cream_retro:    { body: '#EFE4CE', trim: '#D6DDE4', rubber: '#33363C', liner: '#42474F', badgeBg: '#3A4B42', led: '#FF9E2C', bodyRough: 0.42, bodyMetal: 0.06, bodyHdr: 0.14 },
    matte_charcoal: { body: '#3A404A', trim: '#B8C4D0', rubber: '#1F2328', liner: '#2A3038', badgeBg: '#1D2228', led: '#00E5FF', bodyRough: 0.56, bodyMetal: 0.18, bodyHdr: 0.35 }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_steel;
  const ledHex = resolveHex(accentColor, pal.led);

  const footH = 0.014 * S;
  const baseH = 0.052 * S;
  const bodyW = 0.38 * S;
  const bodyD = 0.31 * S;
  const bodyH = binHeight * S;
  const wallT = 0.024 * S;
  const rimH = 0.032 * S;
  const lidH = 0.056 * S;
  const lidHingeY = footH + baseH + bodyH + rimH * 0.52;
  const lidHingeZ = -bodyD * 0.5 + 0.010 * S;
  const pedalW = 0.148 * S;
  const pedalH = 0.018 * S;
  const pedalD = 0.078 * S;
  const pedalPivotY = footH + baseH * 0.52;
  const pedalPivotZ = bodyD * 0.5 - 0.020 * S;
  const rFoot = 0.022 * S;
  const rPin = 0.010 * S;
  const rRod = 0.007 * S;

  const L = strictLayout({
    S, footH, baseH, bodyW, bodyD, bodyH, wallT, rimH, lidH,
    lidHingeY, lidHingeZ, pedalW, pedalH, pedalD, pedalPivotY, pedalPivotZ,
    rFoot, rPin, rRod, smoothness: roleProfile.smoothness || 2.4
  });

  const matBody = makeMat('mat_bin_body', 'primary_surface', {
    color: pal.body,
    roughness: pal.bodyRough,
    metalness: pal.bodyMetal,
    hdrMetalness: pal.bodyHdr,
    microKind: colorway === 'brushed_steel' ? 'metal' : 'panel_lines'
  });
  const matTrim = makeMat('mat_bin_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92,
    microKind: 'metal'
  });
  const matRubber = makeMat('mat_bin_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matLiner = makeMat('mat_bin_liner', 'secondary_trim', {
    color: pal.liner,
    roughness: 0.72,
    metalness: 0.02
  });
  const matLed = makeMat('mat_bin_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_steel;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_bin_body) {
      matByName.mat_bin_body.color.set(p.body);
      setBasePbr(matByName.mat_bin_body, { roughness: p.bodyRough, metalness: p.bodyMetal, hdrMetalness: p.bodyHdr });
    }
    if (matByName.mat_bin_trim) matByName.mat_bin_trim.color.set(p.trim);
    if (matByName.mat_bin_rubber) matByName.mat_bin_rubber.color.set(p.rubber);
    if (matByName.mat_bin_liner) matByName.mat_bin_liner.color.set(p.liner);
    if (matByName.mat_bin_led) {
      matByName.mat_bin_led.color.set(gHex);
      setDayEmissive(matByName.mat_bin_led, gHex, 0.22);
      setNightEmissive(matByName.mat_bin_led, gHex, 1.45);
    }
  });

  // 1. Grounded Rubberized Base Skirt & Corner Feet
  const baseSkirtGeo = makeRoundedBox(L.bodyW + 0.018 * S, L.baseH, L.bodyD + 0.018 * S, 0.018 * S, 2, L.smoothness);
  const baseSkirt = markNamedPart(makeMesh('bin_base_skirt', baseSkirtGeo, matRubber));
  baseSkirt.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseSkirt);
  baseSkirtGeo.dispose();

  const footGeo = new THREE.CylinderGeometry(L.rFoot, L.rFoot * 1.06, L.footH + 0.008 * S, 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`bin_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.045 * S), (L.footH + 0.008 * S) * 0.5, sz * (L.bodyD * 0.5 - 0.042 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // Recessed Front Pedal Housing Alcove
  const pedalRecessGeo = makeRecessedPanel(L.pedalW + 0.052 * S, L.baseH + 0.018 * S, 0.046 * S, 0.014 * S, 0.030 * S, 0.006 * S, { upAxis: '+z' });
  const pedalRecess = markNamedPart(makeMesh('bin_pedal_recess', pedalRecessGeo, matRubber));
  pedalRecess.position.set(0, L.footH + L.baseH * 0.5 + 0.006 * S, L.bodyD * 0.5 + 0.004 * S);
  animGroup.add(pedalRecess);
  pedalRecessGeo.dispose();

  // 2. Main Hollow Outer Body Shell & Upper Collar Rim
  const bodyGeo = makeRecessedPanel(L.bodyW, L.bodyH, L.bodyD, L.wallT, L.bodyH * 0.88, 0.018 * S, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('bin_body_shell', bodyGeo, matBody));
  bodyMesh.position.set(0, L.footH + L.baseH + L.bodyH * 0.5 - 0.004 * S, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const rimGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.bodyW + 0.014 * S, L.rimH, L.bodyD + 0.014 * S, L.wallT + 0.006 * S, L.rimH * 0.90, 0.008 * S, { upAxis: '+y' }));
  const rimMesh = markNamedPart(makeMesh('bin_top_collar', rimGeo, matTrim));
  rimMesh.position.set(0, L.footH + L.baseH + L.bodyH + L.rimH * 0.5 - 0.008 * S, 0);
  animGroup.add(rimMesh);
  rimGeo.dispose();

  const gasketGeo = makeRecessedPanel(L.bodyW - 0.008 * S, 0.012 * S, L.bodyD - 0.008 * S, 0.014 * S, 0.010 * S, 0.003 * S, { upAxis: '+y' });
  const gasketMesh = makeMesh('bin_top_gasket', gasketGeo, matRubber);
  gasketMesh.position.set(0, L.footH + L.baseH + L.bodyH + L.rimH - 0.008 * S, 0);
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  // Front Upper Collar Smart Status LED Strip
  const ledBezelGeo = makeRoundedBox(0.088 * S, 0.016 * S, 0.016 * S, 0.004 * S, 1, 2.6);
  const ledBezel = makeMesh('bin_led_bezel', ledBezelGeo, matRubber);
  ledBezel.position.set(0, L.footH + L.baseH + L.bodyH + L.rimH * 0.48 - 0.008 * S, L.bodyD * 0.5 + 0.008 * S);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledStripGeo = makeRoundedBox(0.068 * S, 0.007 * S, 0.008 * S, 0.002 * S, 1, 2.4);
  const ledStrip = markNamedPart(makeMesh('bin_status_led', ledStripGeo, matLed, false));
  ledStrip.position.set(0, L.footH + L.baseH + L.bodyH + L.rimH * 0.48 - 0.008 * S, L.bodyD * 0.5 + 0.015 * S);
  animGroup.add(ledStrip);
  ledStripGeo.dispose();

  // 3. Removable Inner Waste Liner Bucket & Bail Handles
  const linerW = L.bodyW - L.wallT * 2 - 0.018 * S;
  const linerD = L.bodyD - L.wallT * 2 - 0.018 * S;
  const linerH = L.bodyH * 0.84;
  const linerGeo = makeRecessedPanel(linerW, linerH, linerD, 0.014 * S, linerH * 0.84, 0.006 * S, { upAxis: '+y' });
  const linerMesh = markNamedPart(makeMesh('bin_inner_liner', linerGeo, matLiner));
  linerMesh.position.set(0, L.footH + L.baseH + L.bodyH * 0.14 + linerH * 0.5, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  const linerTopY = L.footH + L.baseH + L.bodyH * 0.14 + linerH;
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const bailGeo = makeTaperedTube(
      [
        [sgn * (linerW * 0.5 - 0.012 * S), linerTopY - 0.006 * S, -0.048 * S],
        [sgn * (linerW * 0.5 - 0.028 * S), linerTopY + 0.012 * S, -0.032 * S],
        [sgn * (linerW * 0.5 - 0.028 * S), linerTopY + 0.012 * S, 0.032 * S],
        [sgn * (linerW * 0.5 - 0.012 * S), linerTopY - 0.006 * S, 0.048 * S]
      ],
      0.0045 * S, 12, 8
    );
    const bail = makeMesh(`bin_liner_handle_${tag}`, bailGeo, matTrim);
    animGroup.add(bail);
    bailGeo.dispose();
  }

  // 4. Back-3/4 Polish: External Damper Spine, Pushrod, Carry Handle & Wall Bumper
  const spineH = L.bodyH * 0.86;
  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, spineH, 0.034 * S, 0.010 * S, 2, 2.5));
  const rearSpine = markNamedPart(makeMesh('bin_rear_spine', spineGeo, matRubber));
  rearSpine.position.set(0, L.footH + L.baseH + spineH * 0.5 + 0.018 * S, -L.bodyD * 0.5 - 0.010 * S);
  animGroup.add(rearSpine);
  spineGeo.dispose();

  makeStrutBetween(
    'bin_rear_pushrod',
    [0, L.footH + L.baseH * 0.6, -L.bodyD * 0.5 - 0.022 * S],
    [0, L.lidHingeY - 0.010 * S, -L.bodyD * 0.5 - 0.022 * S],
    L.rRod,
    matTrim,
    { parent: animGroup, embed: 0.012 * S, radialSeg: 8 }
  );

  const bumperGeo = makeRoundedBox(L.bodyW * 0.72, 0.026 * S, 0.024 * S, 0.008 * S, 2, 2.4);
  const rearBumper = makeMesh('bin_rear_bumper', bumperGeo, matRubber);
  rearBumper.position.set(0, L.footH + L.baseH + L.bodyH * 0.24, -L.bodyD * 0.5 - 0.008 * S);
  animGroup.add(rearBumper);
  bumperGeo.dispose();

  const rearCarryGeo = makeRecessedPanel(0.128 * S, 0.042 * S, 0.026 * S, 0.010 * S, 0.016 * S, 0.005 * S, { upAxis: '-z' });
  const rearCarry = markNamedPart(makeMesh('bin_rear_carry_handle', rearCarryGeo, matTrim));
  rearCarry.position.set(0, L.footH + L.baseH + L.bodyH * 0.82, -L.bodyD * 0.5 - 0.010 * S);
  animGroup.add(rearCarry);
  rearCarryGeo.dispose();

  // Rear Hinge Knuckle Barrels & Pin
  const barrelGeo = new THREE.CylinderGeometry(L.rPin * 1.45, L.rPin * 1.45, 0.042 * S, 10);
  barrelGeo.rotateZ(Math.PI * 0.5);
  for (const sgn of [-1, 1]) {
    const barrel = makeMesh(`bin_hinge_barrel_${sgn > 0 ? 'l' : 'r'}`, barrelGeo, matTrim);
    barrel.position.set(sgn * 0.088 * S, L.lidHingeY, L.lidHingeZ - 0.014 * S);
    animGroup.add(barrel);
  }
  barrelGeo.dispose();

  const pinGeo = new THREE.CylinderGeometry(L.rPin * 0.85, L.rPin * 0.85, 0.24 * S, 10);
  pinGeo.rotateZ(Math.PI * 0.5);
  const hingePin = makeMesh('bin_hinge_pin', pinGeo, matRubber);
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ - 0.014 * S);
  animGroup.add(hingePin);
  pinGeo.dispose();

  // 5. Optional Structural Features: Recycling Badge & Side Carry Handles
  if (hasRecyclingBadge) {
    const badgeFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.155 * S, 0.155 * S, 0.014 * S, 0.008 * S, 2, 2.5));
    const badgeFrame = markNamedPart(makeMesh('bin_badge_frame', badgeFrameGeo, matTrim));
    mountOnBounds(badgeFrame, bodyMesh, '+z', 0.003 * S, [0, L.bodyH * 0.14, 0], animGroup);
    badgeFrameGeo.dispose();

    const matBadgeDecal = makeCanvasDecal('mat_bin_badge_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = pal.badgeBg;
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#DCE4EC';
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);

      // Stylized 3-arrow recycling triangle emblem
      ctx2d.save();
      ctx2d.translate(w * 0.5, h * 0.40);
      ctx2d.strokeStyle = ledHex;
      ctx2d.fillStyle = ledHex;
      ctx2d.lineWidth = 10;
      ctx2d.lineCap = 'round';
      for (let i = 0; i < 3; i++) {
        ctx2d.save();
        ctx2d.rotate((i * Math.PI * 2) / 3);
        ctx2d.beginPath();
        ctx2d.moveTo(-26, -24);
        ctx2d.lineTo(22, -24);
        ctx2d.stroke();
        ctx2d.beginPath();
        ctx2d.moveTo(30, -24);
        ctx2d.lineTo(14, -36);
        ctx2d.lineTo(14, -12);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.restore();
      }
      ctx2d.restore();

      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('RECYCLE', w * 0.5, h * 0.78, w - 36);
    }, { width: 256, height: 256, roughness: 0.34, metalness: 0.12 });

    mountSurfaceDecal('bin_badge_decal', badgeFrame, matBadgeDecal, [0.132 * S, 0.132 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const sideMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.044 * S, 0.118 * S, 0.006 * S, 1, 2.5));
    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const mount = makeMesh(`bin_side_mount_${tag}`, sideMountGeo, matRubber);
      mount.position.set(sgn * (L.bodyW * 0.5 + 0.004 * S), L.footH + L.baseH + L.bodyH * 0.74, 0);
      animGroup.add(mount);

      const handleGeo = makeTaperedTube(
        [
          [sgn * (L.bodyW * 0.5 + 0.004 * S), L.footH + L.baseH + L.bodyH * 0.74, -0.040 * S],
          [sgn * (L.bodyW * 0.5 + 0.028 * S), L.footH + L.baseH + L.bodyH * 0.74, -0.028 * S],
          [sgn * (L.bodyW * 0.5 + 0.028 * S), L.footH + L.baseH + L.bodyH * 0.74, 0.028 * S],
          [sgn * (L.bodyW * 0.5 + 0.004 * S), L.footH + L.baseH + L.bodyH * 0.74, 0.040 * S]
        ],
        0.008 * S, 12, 8
      );
      const handle = markNamedPart(makeMesh(`bin_side_handle_${tag}`, handleGeo, matTrim));
      animGroup.add(handle);
      handleGeo.dispose();
    }
    sideMountGeo.dispose();
  }

  // 6. Articulated Foot Pedal (`pedal_pivot`)
  const pedalPivot = markNamedPart(mountPivotAtLocal('pedal_pivot', animGroup, [0, L.pedalPivotY, L.pedalPivotZ], {
    role: 'pedal_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 22] },
    defaultOpenRatio: openAmount
  }));
  const pedalOffset = makeOffsetGroup(pedalPivot, 'pedal_press_offset', { rot: [openAmount * 0.34, 0, 0] });

  const pedalArmGeo = makeRoundedBox(L.pedalW * 0.56, L.pedalH * 0.85, L.pedalD * 0.70, 0.005 * S, 1, 2.5);
  const pedalArm = makeMesh('bin_pedal_arm', pedalArmGeo, matTrim);
  pedalArm.position.set(0, 0, L.pedalD * 0.28);
  pedalOffset.add(pedalArm);
  pedalArmGeo.dispose();

  const pedalPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pedalW, L.pedalH, L.pedalD * 0.76, 0.007 * S, 2, 2.6));
  const pedalPlate = markNamedPart(makeMesh('bin_pedal_plate', pedalPlateGeo, matTrim));
  pedalPlate.position.set(0, 0.002 * S, L.pedalD * 0.74);
  pedalOffset.add(pedalPlate);
  pedalPlateGeo.dispose();

  const pedalTreadGeo = makeRoundedBox(L.pedalW * 0.84, 0.006 * S, L.pedalD * 0.58, 0.003 * S, 1, 2.4);
  const pedalTread = makeMesh('bin_pedal_tread', pedalTreadGeo, matRubber);
  pedalTread.position.set(0, L.pedalH * 0.5 + 0.003 * S, L.pedalD * 0.74);
  pedalOffset.add(pedalTread);
  pedalTreadGeo.dispose();

  const treadRibGeo = makeRoundedBox(L.pedalW * 0.74, 0.004 * S, 0.006 * S, 0.002 * S, 1, 2.4);
  for (const [idx, rz] of [-0.014 * S, 0, 0.014 * S].entries()) {
    const rib = makeMesh(`bin_pedal_rib_${idx + 1}`, treadRibGeo, matTrim);
    rib.position.set(0, L.pedalH * 0.5 + 0.007 * S, L.pedalD * 0.74 + rz);
    pedalOffset.add(rib);
  }
  treadRibGeo.dispose();

  // 7. Articulated Hinged Lid (`lid_pivot`)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-90, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.44, 0, 0] });

  const lidCenterZ = L.bodyD * 0.5 - 0.010 * S;
  const lidShellGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW + 0.014 * S, L.lidH, L.bodyD + 0.014 * S, 0.020 * S, 2, 2.35, 0.94));
  const lidMesh = markNamedPart(makeMesh('bin_lid_shell', lidShellGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5 + 0.004 * S, lidCenterZ);
  lidOffset.add(lidMesh);
  lidShellGeo.dispose();

  const lidInlayGeo = makeRoundedBox(L.bodyW * 0.74, 0.010 * S, L.bodyD * 0.68, 0.010 * S, 2, 2.5);
  const lidInlay = markNamedPart(makeMesh('bin_lid_top_inlay', lidInlayGeo, matTrim));
  lidInlay.position.set(0, L.lidH + 0.007 * S, lidCenterZ);
  lidOffset.add(lidInlay);
  lidInlayGeo.dispose();

  const lidLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.014 * S, 0.022 * S, 0.005 * S, 1, 2.6));
  const lidLip = makeMesh('bin_lid_front_lip', lidLipGeo, matTrim);
  lidLip.position.set(0, 0.014 * S, L.bodyD + 0.006 * S);
  lidOffset.add(lidLip);
  lidLipGeo.dispose();

  const filterPodGeo = makeRoundedBox(0.125 * S, 0.016 * S, 0.072 * S, 0.006 * S, 1, 2.5);
  const filterPod = makeMesh('bin_lid_filter_pod', filterPodGeo, matRubber);
  filterPod.position.set(0, 0.002 * S, lidCenterZ);
  lidOffset.add(filterPod);
  filterPodGeo.dispose();

  const hingeArmGeo = makeRoundedBox(0.024 * S, 0.022 * S, 0.044 * S, 0.005 * S, 1, 2.5);
  for (const sgn of [-1, 1]) {
    const hingeArm = makeMesh(`bin_lid_hinge_arm_${sgn > 0 ? 'l' : 'r'}`, hingeArmGeo, matTrim);
    hingeArm.position.set(sgn * 0.088 * S, 0.010 * S, 0.004 * S);
    lidOffset.add(hingeArm);
  }
  hingeArmGeo.dispose();

  // 8. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, L.footH + L.baseH + L.bodyH * 0.56, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.012 * S, lidCenterZ], [0, 0, 0], {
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