// Asset: venetian_window_blinds | Pack: interior | OpenPoly3D V1.0 Recipe
// Sculpted Venetian window blinds with articulated slat tilt, prismatic bottom-rail lift,
// optional mitered crown valance with smart-motor LED, woven ladder tapes, tilt wand, and pull tassels.

export const meta = {
  id: 'venetian_window_blinds',
  name: 'Venetian Window Blinds',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['wall_mounted', 'adjustable_slats', 'retractable_blind', 'customizable_colorway'],
  sceneTags: ['blinds', 'venetian', 'window', 'interior', 'curtain', 'furniture', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of headrail or valance for mounting cornice accents or smart-home sensors',
    interior_socket: 'Front center of movable bottom rail for attaching pull-bar clips or charms'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_basswood',
      options: ['warm_basswood', 'nordic_white', 'espresso_walnut']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    blindWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.20,
      min: 0.80,
      max: 1.60,
      step: 0.10
    },
    hasValanceCrown: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.2,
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
      label: 'Warm Basswood Blinds',
      values: { colorway: 'warm_basswood', accentColor: '', blindWidth: 1.20, hasValanceCrown: true, openAmount: 0.2, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Nordic Minimal',
      values: { colorway: 'nordic_white', accentColor: '', blindWidth: 0.80, hasValanceCrown: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Espresso Picture Blind',
      values: { colorway: 'espresso_walnut', accentColor: '', blindWidth: 1.60, hasValanceCrown: true, openAmount: 0.8, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Smart Motorized Evening Mode',
      values: { colorway: 'espresso_walnut', accentColor: '#00E5FF', blindWidth: 1.20, hasValanceCrown: true, openAmount: 0.5, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Valance-Free Studio Blind',
      values: { colorway: 'nordic_white', accentColor: '#FF9E2C', blindWidth: 1.40, hasValanceCrown: false, openAmount: 0.6, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_window_frame',
    'linen_drape_curtains',
    'potted_sill_succulent',
    'modern_reading_armchair'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_basswood', 'nordic_white', 'espresso_walnut'], 'warm_basswood');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const blindWidth = clamp(options.blindWidth, 0.80, 1.60, 1.20);
  const hasValanceCrown = options.hasValanceCrown !== undefined ? Boolean(options.hasValanceCrown) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.2);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, blindWidth, hasValanceCrown, openAmount, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    warm_basswood:   { slat: '#B88450', headrail: '#8C6239', tape: '#EFE4D2', metal: '#D4A24C', wand: '#D7B384', glow: '#FF9E2C' },
    nordic_white:    { slat: '#F2EFE9', headrail: '#DCE2E8', tape: '#C7CDD4', metal: '#B8C4D0', wand: '#E6ECEF', glow: '#00E5FF' },
    espresso_walnut: { slat: '#5B3A24', headrail: '#3A281E', tape: '#8C7560', metal: '#C99A49', wand: '#6E4A30', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_basswood;
  const glowHex = resolveHex(accentColor, pal.glow);

  const slatCount = 14;
  const headW = blindWidth * S;
  const headH = 0.068 * S;
  const headD = 0.072 * S;
  const railH = 0.032 * S;
  const railD = 0.056 * S;
  const slatD = 0.050 * S;
  const slatThick = 0.0085 * S;
  const fullDrop = 1.44 * S;
  const liftStroke = 0.40 * S;
  const headBotY = railH + fullDrop;
  const headY = headBotY + headH * 0.5;
  const railCenterY = railH * 0.5 + openAmount * liftStroke;
  const wandX = headW * 0.5 - 0.075 * S;
  const cordX = -headW * 0.5 + 0.085 * S;
  const wandLen = 0.72 * S;
  const rWand = 0.009 * S;
  const rCord = 0.0042 * S;
  const rDrum = 0.016 * S;
  const rScrew = 0.0065 * S;

  const L = strictLayout({
    S, slatCount, headW, headH, headD, railH, railD, slatD, slatThick,
    fullDrop, liftStroke, headBotY, headY, railCenterY,
    wandX, cordX, wandLen, rWand, rCord, rDrum, rScrew,
    smooth: roleProfile.smoothness || 2.45
  });

  const matSlat = makeMat('mat_blinds_slat', 'wood_natural', {
    color: pal.slat, roughness: 0.72, metalness: 0.02
  });
  const matHeadrail = makeMat('mat_blinds_headrail', 'primary_surface', {
    color: pal.headrail, roughness: 0.44, metalness: 0.14
  });
  const matTape = makeMat('mat_blinds_tape', 'cloth_accent', {
    color: pal.tape, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matMetal = makeMat('mat_blinds_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matWand = makeMat('mat_blinds_wand', 'secondary_trim', {
    color: pal.wand, roughness: 0.36, metalness: 0.04
  });
  const matGlow = makeMat('mat_blinds_status_led', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_basswood;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_blinds_slat) matByName.mat_blinds_slat.color.set(p.slat);
    if (matByName.mat_blinds_headrail) matByName.mat_blinds_headrail.color.set(p.headrail);
    if (matByName.mat_blinds_tape) matByName.mat_blinds_tape.color.set(p.tape);
    if (matByName.mat_blinds_metal) matByName.mat_blinds_metal.color.set(p.metal);
    if (matByName.mat_blinds_wand) matByName.mat_blinds_wand.color.set(p.wand);
    if (matByName.mat_blinds_status_led) {
      matByName.mat_blinds_status_led.color.set(g);
      setDayEmissive(matByName.mat_blinds_status_led, g, 0.18);
      setNightEmissive(matByName.mat_blinds_status_led, g, 1.40);
    }
  });

  // 1. Headrail Channel (open-top recessed bay for top-down mechanical detail)
  const headGeo = makeRecessedPanel(L.headW, L.headH, L.headD, 0.011 * S, L.headH * 0.68, 0.005 * S, { upAxis: '+y' });
  const headrailMesh = markNamedPart(makeMesh('blinds_headrail_housing', headGeo, matHeadrail));
  headrailMesh.position.set(0, L.headY, 0);
  animGroup.add(headrailMesh);
  headGeo.dispose();

  const endCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, L.headH + 0.008 * S, L.headD + 0.008 * S, 0.005 * S, 1, L.smooth));
  for (const sgn of [-1, 1]) {
    const cap = makeMesh(`blinds_endcap_${sgn > 0 ? 'l' : 'r'}`, endCapGeo, matMetal);
    cap.position.set(sgn * (L.headW * 0.5 + 0.003 * S), L.headY, 0);
    animGroup.add(cap);
  }
  endCapGeo.dispose();

  // Internal tilt shaft, gear tilter, and cord drums visible from top-down view
  makeStrutBetween(
    'blinds_internal_tilt_rod',
    [-L.headW * 0.46, L.headY + 0.004 * S, 0],
    [L.headW * 0.46, L.headY + 0.004 * S, 0],
    0.006 * S, matMetal, { parent: animGroup, embed: 0.006 * S }
  );
  const gearBox = makeMesh('blinds_tilter_gearbox', makeRoundedBox(0.056 * S, 0.036 * S, 0.040 * S, 0.006 * S, 1, 2.6), matMetal);
  gearBox.position.set(L.wandX, L.headY + 0.002 * S, 0);
  animGroup.add(gearBox);

  const tapeXs = blindWidth >= 1.30
    ? [-L.headW * 0.34, 0, L.headW * 0.34]
    : [-L.headW * 0.30, L.headW * 0.30];

  const drumGeo = makeLatheProfile([
    [0, -0.022 * S], [L.rDrum, -0.022 * S], [L.rDrum, -0.016 * S],
    [L.rDrum * 0.72, -0.014 * S], [L.rDrum * 0.72, 0.014 * S],
    [L.rDrum, 0.016 * S], [L.rDrum, 0.022 * S], [0, 0.022 * S]
  ], 10);
  for (const [idx, tx] of tapeXs.entries()) {
    const drum = makeMesh(`blinds_cord_drum_${idx + 1}`, drumGeo, matWand);
    drum.rotation.z = Math.PI * 0.5;
    drum.position.set(tx, L.headY + 0.004 * S, 0);
    animGroup.add(drum);
  }
  drumGeo.dispose();

  // Rear wall-mount L-brackets & domed brass screws (rich back-3/4 detail)
  const bracketXs = blindWidth >= 1.30
    ? [-L.headW * 0.42, 0, L.headW * 0.42]
    : [-L.headW * 0.40, L.headW * 0.40];
  const bracketPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, L.headH + 0.024 * S, 0.016 * S, 0.004 * S, 1, 2.6));
  const bracketShelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.014 * S, L.headD * 0.65, 0.003 * S, 1, 2.6));
  const screwGeo = new THREE.SphereGeometry(L.rScrew, 8, 6);

  for (const [idx, bx] of bracketXs.entries()) {
    const plate = markNamedPart(makeMesh(`blinds_wall_bracket_${idx + 1}`, bracketPlateGeo, matMetal));
    plate.position.set(bx, L.headY + 0.004 * S, -L.headD * 0.5 - 0.004 * S);
    const shelf = makeMesh(`blinds_bracket_arm_${idx + 1}`, bracketShelfGeo, matMetal);
    shelf.position.set(bx, L.headY + L.headH * 0.5 + 0.005 * S, -L.headD * 0.22);
    const sTop = makeMesh(`blinds_bracket_screw_top_${idx + 1}`, screwGeo, matHeadrail);
    sTop.position.set(bx, L.headY + L.headH * 0.36, -L.headD * 0.5 - 0.011 * S);
    const sBot = makeMesh(`blinds_bracket_screw_bot_${idx + 1}`, screwGeo, matHeadrail);
    sBot.position.set(bx, L.headY - L.headH * 0.26, -L.headD * 0.5 - 0.011 * S);
    animGroup.add(plate, shelf, sTop, sBot);
  }
  bracketPlateGeo.dispose();
  bracketShelfGeo.dispose();
  screwGeo.dispose();

  // 2. Optional Sculpted Crown Valance + Smart-Motor Receiver Pod
  let badgeHost = headrailMesh;
  if (hasValanceCrown) {
    const valW = L.headW + 0.044 * S;
    const valH = L.headH + 0.026 * S;
    const valProfile = [
      [-0.010 * S, -valH * 0.5],
      [0.008 * S, -valH * 0.5],
      [0.014 * S, -valH * 0.24],
      [0.009 * S, 0.0],
      [0.016 * S, valH * 0.28],
      [0.022 * S, valH * 0.5],
      [-0.010 * S, valH * 0.5]
    ];
    const valFrontGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(valProfile, valW, 0.004 * S, {
      axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 1
    }));
    const valFront = markNamedPart(makeMesh('blinds_valance_crown', valFrontGeo, matSlat));
    valFront.position.set(0, L.headY + 0.005 * S, L.headD * 0.5 + 0.010 * S);
    animGroup.add(valFront);
    valFrontGeo.dispose();
    badgeHost = valFront;

    const returnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, valH, L.headD + 0.024 * S, 0.005 * S, 1, L.smooth));
    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.014 * S, 0.036 * S, 0.003 * S, 1, 2.6));
    for (const sgn of [-1, 1]) {
      const tag = sgn > 0 ? 'l' : 'r';
      const ret = makeMesh(`blinds_valance_return_${tag}`, returnGeo, matSlat);
      ret.position.set(sgn * (valW * 0.5 - 0.008 * S), L.headY + 0.005 * S, 0.004 * S);
      const clip = makeMesh(`blinds_valance_clip_${tag}`, clipGeo, matMetal);
      clip.position.set(sgn * (L.headW * 0.24), L.headY + L.headH * 0.5 + 0.005 * S, L.headD * 0.34);
      animGroup.add(ret, clip);
    }
    returnGeo.dispose();
    clipGeo.dispose();

    const motorPod = markNamedPart(makeMesh('blinds_smart_motor_pod', makeRoundedBox(0.082 * S, 0.024 * S, 0.022 * S, 0.006 * S, 1, 2.5), matMetal));
    motorPod.position.set(-L.headW * 0.22, L.headY + L.headH * 0.5 + 0.012 * S, L.headD * 0.30);
    const statusLed = makeMesh('blinds_motor_status_led', makeRoundedBox(0.032 * S, 0.008 * S, 0.008 * S, 0.003 * S, 1, 2.2), matGlow, false);
    statusLed.position.set(-L.headW * 0.22, L.headY + L.headH * 0.5 + 0.014 * S, L.headD * 0.30 + 0.010 * S);
    animGroup.add(motorPod, statusLed);
  } else {
    const statusLed = makeMesh('blinds_motor_status_led', makeRoundedBox(0.028 * S, 0.008 * S, 0.008 * S, 0.003 * S, 1, 2.2), matGlow, false);
    statusLed.position.set(-L.headW * 0.26, L.headY, L.headD * 0.5 + 0.003 * S);
    animGroup.add(statusLed);
  }

  // Front maker emblem decal on unobstructed outer face
  const matBadgeDecal = makeCanvasDecal('mat_blinds_badge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B241D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F5E7CE';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ATELIER', w * 0.5, h * 0.5, w - 28);
  }, { width: 256, height: 64, roughness: 0.32, metalness: 0.22 });
  mountSurfaceDecal('blinds_brand_badge', badgeHost, matBadgeDecal, [0.105 * S, 0.026 * S], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Articulated Horizontal Slats (hero lead slat on zeroed pivot + full array)
  const slatTiltRad = (openAmount - 0.15) * 1.15;
  const slatW = L.headW - 0.014 * S;
  const slatGeo = makeRoundedBox(slatW, L.slatThick, L.slatD, 0.003 * S, 1, 2.4);
  const railTopY = L.railCenterY + L.railH * 0.5;
  const spanH = L.headBotY - railTopY;
  const heroSlatIdx = Math.floor(L.slatCount * 0.5);

  for (let i = 0; i < L.slatCount; i++) {
    const sy = railTopY + ((i + 1) / (L.slatCount + 1)) * spanH;
    if (i === heroSlatIdx) {
      const slatPivot = markNamedPart(mountPivotAtLocal('slat_lead_pivot', animGroup, [0, sy, 0], {
        role: 'slat_tilt', kind: 'rigid_pivot', order: 'XYZ',
        axes: ['x'], limitsDeg: { x: [-75, 75] }, defaultOpenRatio: openAmount
      }));
      const slatOff = makeOffsetGroup(slatPivot, 'slat_tilt_offset', { rot: [slatTiltRad, 0, 0] });
      const heroSlat = markNamedPart(makeMesh('blinds_slat_hero', slatGeo, matSlat));
      slatOff.add(heroSlat);
    } else {
      const slat = makeMesh(`blinds_slat_${i + 1}`, slatGeo, matSlat);
      slat.position.set(0, sy, 0);
      slat.rotation.x = slatTiltRad;
      animGroup.add(slat);
    }
  }
  slatGeo.dispose();

  // 4. Woven Cloth Ladder Tapes (front & back vertical straps spanning headrail -> bottom rail)
  const tapeH = (L.headBotY - L.railCenterY) + 0.024 * S;
  const tapeY = (L.headBotY + L.railCenterY) * 0.5;
  const tapeZ = L.slatD * 0.5 + 0.0055 * S;
  const tapeGeo = makeRoundedBox(0.026 * S, tapeH, 0.0045 * S, 0.0015 * S, 1, 2.2);
  for (const [idx, tx] of tapeXs.entries()) {
    const frontTape = markNamedPart(makeMesh(`blinds_ladder_tape_f_${idx + 1}`, tapeGeo, matTape));
    frontTape.position.set(tx, tapeY, tapeZ);
    const backTape = makeMesh(`blinds_ladder_tape_b_${idx + 1}`, tapeGeo, matTape);
    backTape.position.set(tx, tapeY, -tapeZ);
    animGroup.add(frontTape, backTape);
  }
  tapeGeo.dispose();

  // 5. Movable Weighted Bottom Rail (`prismatic_slide` vertical lift)
  const railPivot = markNamedPart(mountPivotAtLocal('drawer_rail_pivot', animGroup, [0, L.railH * 0.5, 0], {
    role: 'blind_lift', kind: 'prismatic_slide', axes: ['y'],
    limitsMeters: { y: [0, L.liftStroke] }, defaultOpenRatio: openAmount
  }));
  const railOff = makeOffsetGroup(railPivot, 'rail_lift_offset', { pos: [0, openAmount * L.liftStroke, 0] });

  const railMesh = markNamedPart(makeMesh('blinds_bottom_rail', makeRoundedBox(slatW + 0.006 * S, L.railH, L.railD, 0.007 * S, 2, L.smooth), matSlat));
  railOff.add(railMesh);

  const plugGeo = makeLatheProfile([[0, -0.005 * S], [0.009 * S, -0.005 * S], [0.009 * S, 0.004 * S], [0, 0.005 * S]], 10);
  const bumperGeo = makeRoundedBox(0.022 * S, 0.016 * S, 0.012 * S, 0.004 * S, 1, 2.2);
  for (const [idx, tx] of tapeXs.entries()) {
    const plug = makeMesh(`blinds_rail_button_${idx + 1}`, plugGeo, matMetal);
    plug.position.set(tx, -L.railH * 0.5 - 0.001 * S, 0);
    railOff.add(plug);
  }
  for (const sgn of [-1, 1]) {
    const bumper = makeMesh(`blinds_rail_bumper_${sgn > 0 ? 'l' : 'r'}`, bumperGeo, matTape);
    bumper.position.set(sgn * (slatW * 0.44), 0, -L.railD * 0.5 - 0.003 * S);
    railOff.add(bumper);
  }
  plugGeo.dispose();
  bumperGeo.dispose();

  // 6. Articulated Left Tilt Wand (`lever_pivot`)
  const wandPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [L.wandX, L.headBotY + 0.008 * S, L.headD * 0.34], {
    role: 'tilt_wand', kind: 'rigid_pivot', order: 'XYZ',
    axes: ['y', 'z'], limitsDeg: { y: [-180, 180], z: [-15, 30] }, defaultOpenRatio: openAmount
  }));
  const wandOff = makeOffsetGroup(wandPivot, 'wand_tilt_offset', { rot: [0, openAmount * 1.1, 0] });

  const hookMesh = makeMesh('blinds_wand_hook', makeRoundedBox(0.016 * S, 0.032 * S, 0.016 * S, 0.005 * S, 1, 2.4), matMetal);
  hookMesh.position.set(0, -0.008 * S, 0);
  const wandGeo = makeLatheProfile([
    [0, -L.wandLen], [L.rWand * 1.45, -L.wandLen + 0.014 * S],
    [L.rWand * 1.55, -L.wandLen + 0.042 * S], [L.rWand, -L.wandLen + 0.064 * S],
    [L.rWand * 0.92, -0.016 * S], [0, -0.014 * S]
  ], 10);
  const wandMesh = markNamedPart(makeMesh('blinds_tilt_wand', wandGeo, matWand));
  wandOff.add(hookMesh, wandMesh);
  wandGeo.dispose();

  // 7. Right-Side Lift Pull Cords, Equalizer Bead & Sculpted Bell Tassels
  const cordLen = (0.58 + openAmount * 0.28) * S;
  const cordEndY = L.headBotY - cordLen;
  const grommet = makeMesh('blinds_cord_grommet', makeRoundedBox(0.024 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.4), matMetal);
  grommet.position.set(L.cordX, L.headBotY + 0.002 * S, L.headD * 0.34);
  animGroup.add(grommet);

  const tasselGeo = makeLatheProfile([
    [0, -0.038 * S], [0.015 * S, -0.036 * S], [0.013 * S, -0.016 * S],
    [0.007 * S, 0.004 * S], [0, 0.006 * S]
  ], 10);
  for (const [ci, dx] of [[1, -0.012 * S], [2, 0.012 * S]]) {
    const cyEnd = cordEndY - (ci === 2 ? 0.042 * S : 0);
    makeStrutBetween(
      `blinds_lift_cord_${ci}`,
      [L.cordX + dx * 0.4, L.headBotY + 0.008 * S, L.headD * 0.34],
      [L.cordX + dx, cyEnd, L.headD * 0.34],
      L.rCord, matTape, { parent: animGroup, embed: 0.006 * S }
    );
    const tassel = makeMesh(`blinds_cord_tassel_${ci}`, tasselGeo, matWand);
    tassel.position.set(L.cordX + dx, cyEnd, L.headD * 0.34);
    animGroup.add(tassel);
  }
  tasselGeo.dispose();

  const eqBead = makeMesh('blinds_cord_equalizer', makeRoundedBox(0.024 * S, 0.022 * S, 0.018 * S, 0.006 * S, 1, 2.4), matMetal);
  eqBead.position.set(L.cordX, cordEndY + 0.14 * S, L.headD * 0.34);
  animGroup.add(eqBead);

  // 8. Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.headY + L.headH * 0.5 + (hasValanceCrown ? 0.018 * S : 0.004 * S), 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', railOff, [0, 0, L.railD * 0.5 + 0.004 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(headrailMesh, { name: 'col_blinds_headrail', type: 'box', parentNode: animGroup, layer: 'prop' });
  addAutoCollider(animGroup, { name: 'col_blinds_body', type: 'box', parentNode: animGroup, layer: 'prop' });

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