// Asset: door_letter_plate | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Architectural door letter plate with recessed mail chute, hinged flap, optional backlit house-number plaque, and forged ring knocker.

export const meta = {
  id: 'door_letter_plate',
  name: 'Door Letter Plate',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.32,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'openable_flap', 'illuminated_signage', 'customizable_colorway'],
  sceneTags: ['door', 'hardware', 'letter_plate', 'mail_slot', 'signage', 'architectural', 'brass'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside recessed mail chute for envelopes, notes, or small pickup items',
    top_stack: 'Top rim mount for small status signifiers, wreaths, or decorative accents'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'heritage_brass',
      options: ['heritage_brass', 'obsidian_iron', 'brushed_nickel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plateWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.38,
      min: 0.30,
      max: 0.48,
      step: 0.02
    },
    hasBacklitPlaque: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasKnockerRing: {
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
      label: 'Heritage Brass Estate',
      values: { colorway: 'heritage_brass', accentColor: '', plateWidth: 0.38, hasBacklitPlaque: true, hasKnockerRing: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Iron Slot',
      values: { colorway: 'obsidian_iron', accentColor: '', plateWidth: 0.30, hasBacklitPlaque: false, hasKnockerRing: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Manor Open Flap',
      values: { colorway: 'heritage_brass', accentColor: '', plateWidth: 0.48, hasBacklitPlaque: true, hasKnockerRing: true, openAmount: 0.6, nightMode: false }
    },
    night_or_state: {
      label: 'Modern Backlit Nickel',
      values: { colorway: 'brushed_nickel', accentColor: '#00E5FF', plateWidth: 0.40, hasBacklitPlaque: true, hasKnockerRing: false, openAmount: 0.4, nightMode: true }
    },
    alt_silhouette: {
      label: 'Forged Iron Knocker Plate',
      values: { colorway: 'obsidian_iron', accentColor: '#FF9E2C', plateWidth: 0.42, hasBacklitPlaque: false, hasKnockerRing: true, openAmount: 0.2, nightMode: false }
    }
  },
  relatedAssets: [
    'vintage_door_knocker',
    'wall_mounted_mailbox',
    'illuminated_house_number',
    'brass_door_handle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['heritage_brass', 'obsidian_iron', 'brushed_nickel'], 'heritage_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plateWidth = clamp(options.plateWidth, 0.30, 0.48, 0.38);
  const hasBacklitPlaque = options.hasBacklitPlaque !== undefined ? Boolean(options.hasBacklitPlaque) : true;
  const hasKnockerRing = options.hasKnockerRing !== undefined ? Boolean(options.hasKnockerRing) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, plateWidth, hasBacklitPlaque, hasKnockerRing, openAmount, nightMode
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
    heritage_brass: { primary: '#D4A24C', trim: '#9C6B3F', dark: '#3A322A', plaqueBg: '#232730', led: '#FF9E2C', seal: '#C93B4B' },
    obsidian_iron:  { primary: '#3A414A', trim: '#7A828E', dark: '#23272E', plaqueBg: '#1D2128', led: '#FF9E2C', seal: '#C93B4B' },
    brushed_nickel: { primary: '#B8C4D0', trim: '#636D7A', dark: '#2C323B', plaqueBg: '#1E2530', led: '#00E5FF', seal: '#2F6FD6' }
  };
  const pal = PALETTES[colorway] || PALETTES.heritage_brass;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = 1.0;
  const plateW = plateWidth * S;
  const plateH = 0.148 * S;
  const plateD = 0.046 * S;
  const gasketD = 0.008 * S;
  const frameBorder = 0.025 * S;
  const recessD = 0.032 * S;
  const slotW = plateW - frameBorder * 2;
  const slotH = plateH - frameBorder * 2;
  const bodyCenterZ = gasketD + plateD * 0.5;
  const frontZ = gasketD + plateD;
  const cavityBackZ = frontZ - recessD;
  const flapW = slotW + 0.014 * S;
  const flapH = slotH + 0.010 * S;
  const flapD = 0.013 * S;
  const flapHingeY = slotH * 0.5 + 0.004 * S;
  const flapHingeZ = frontZ + 0.003 * S;
  const plaqueW = Math.min(plateW * 0.72, 0.28 * S);
  const plaqueH = 0.088 * S;
  const plaqueD = 0.034 * S;
  const plaqueGapY = 0.026 * S;
  const plaqueCenterY = plateH * 0.5 + plaqueGapY + plaqueH * 0.5;
  const knockerPlateW = 0.115 * S;
  const knockerPlateH = 0.118 * S;
  const knockerPlateD = 0.024 * S;
  const knockerGapY = 0.024 * S;
  const knockerCenterY = -(plateH * 0.5 + knockerGapY + knockerPlateH * 0.5);
  const topMountY = hasBacklitPlaque ? (plaqueCenterY + plaqueH * 0.5) : (plateH * 0.5);
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.45);

  const L = strictLayout({
    S, plateW, plateH, plateD, gasketD, frameBorder, recessD,
    slotW, slotH, bodyCenterZ, frontZ, cavityBackZ,
    flapW, flapH, flapD, flapHingeY, flapHingeZ,
    plaqueW, plaqueH, plaqueD, plaqueGapY, plaqueCenterY,
    knockerPlateW, knockerPlateH, knockerPlateD, knockerGapY, knockerCenterY,
    topMountY, smooth, hasBacklitPlaque, hasKnockerRing
  });

  const matMetal = makeMat('mat_plate_metal', 'metal_hardware', {
    color: pal.primary, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, weathering: 'subtle'
  });
  const matTrim = makeMat('mat_plate_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.34, metalness: 0.50, hdrMetalness: 0.84, weathering: 'subtle'
  });
  const matGasket = makeMat('mat_plate_gasket', 'primary_surface', {
    color: pal.dark, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matPaper = makeMat('mat_mail_paper', 'cloth_accent', {
    color: '#FFF6E5', roughness: 0.82, metalness: 0.0
  });
  const matSeal = makeMat('mat_wax_seal', 'cloth_accent', {
    color: pal.seal, roughness: 0.42, metalness: 0.06
  });
  const matGlass = makeMat('mat_plaque_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.24, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_plaque_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.16,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matFlapDecal = makeCanvasDecal('mat_flap_letters_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B2114';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = '#2B2114';
    ctx2d.font = 'bold 54px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LETTERS', w * 0.5, h * 0.52, w - 56);
  }, { width: 512, height: 128, roughness: 0.36, metalness: 0.28, transparent: true });

  const matPlaqueDecal = makeCanvasDecal('mat_house_number_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.plaqueBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.primary;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 104px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NO. 42', w * 0.5, h * 0.48, w - 64);
    ctx2d.fillStyle = pal.primary;
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('ROYAL POST', w * 0.5, h * 0.80, w - 80);
  }, {
    width: 512, height: 256, roughness: 0.28, metalness: 0.12, transparent: false,
    dayEmissive: '#FFF6E5', dayEmissiveIntensity: 0.08,
    nightEmissive: ledHex, nightEmissiveIntensity: 0.85,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.heritage_brass;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_plate_metal) matByName.mat_plate_metal.color.set(p.primary);
    if (matByName.mat_plate_trim) matByName.mat_plate_trim.color.set(p.trim);
    if (matByName.mat_plate_gasket) matByName.mat_plate_gasket.color.set(p.dark);
    if (matByName.mat_wax_seal) matByName.mat_wax_seal.color.set(p.seal);
    if (matByName.mat_plaque_led) {
      matByName.mat_plaque_led.color.set(lHex);
      setDayEmissive(matByName.mat_plaque_led, lHex, 0.16);
      setNightEmissive(matByName.mat_plaque_led, lHex, 1.45);
    }
    if (matByName.mat_house_number_decal) {
      setDayEmissive(matByName.mat_house_number_decal, '#FFF6E5', 0.08);
      setNightEmissive(matByName.mat_house_number_decal, lHex, 0.85);
    }
  });

  // 1. Rear Door Gasket & Back-Face Hardware (wall-back flush at z = 0)
  const gasketGeo = makeRoundedBox(L.plateW + 0.018 * S, L.plateH + 0.018 * S, L.gasketD, 0.006 * S, 2, L.smooth);
  const gasketMesh = markNamedPart(makeMesh('plate_back_gasket', gasketGeo, matGasket));
  gasketMesh.position.set(0, 0, L.gasketD * 0.5);
  animGroup.add(gasketMesh);
  gasketGeo.dispose();

  const rearCollarGeo = makeRoundedBox(L.slotW + 0.012 * S, L.slotH + 0.012 * S, L.gasketD + 0.002 * S, 0.004 * S, 1, 2.6);
  const rearCollar = makeMesh('rear_chute_collar', rearCollarGeo, matTrim);
  rearCollar.position.set(0, 0, L.gasketD * 0.5 + 0.001 * S);
  animGroup.add(rearCollar);
  rearCollarGeo.dispose();

  const rRearNut = 0.011 * S;
  const rearNutGeo = new THREE.CylinderGeometry(rRearNut, rRearNut, L.gasketD, 6);
  rearNutGeo.rotateX(Math.PI / 2);
  for (const [sideTag, sx] of [['l', -1], ['r', 1]]) {
    const nut = makeMesh(`rear_tie_nut_${sideTag}`, rearNutGeo, matTrim);
    nut.position.set(sx * (L.plateW * 0.5 - 0.016 * S), 0, L.gasketD * 0.5);
    animGroup.add(nut);
  }
  rearNutGeo.dispose();

  // 2. Main Recessed Letter Plate Housing & Escutcheon Side Ears
  const bodyGeo = bakeConvexEdgeHighlight(
    makeRecessedPanel(L.plateW, L.plateH, L.plateD, L.frameBorder, L.recessD, 0.007 * S, { face: '+z' })
  );
  const bodyMesh = markNamedPart(makeMesh('letter_plate_body', bodyGeo, matMetal));
  bodyMesh.position.set(0, 0, L.bodyCenterZ);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const earGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, -0.044 * S], [0.028 * S, -0.032 * S], [0.036 * S, 0], [0.028 * S, 0.032 * S], [0, 0.044 * S]],
    L.plateD - 0.012 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }
  ));
  for (const [sideTag, sx] of [['l', -1], ['r', 1]]) {
    const ear = makeMesh(`plate_side_ear_${sideTag}`, earGeo, matMetal);
    ear.position.set(sx * (L.plateW * 0.5 - 0.006 * S), 0, L.bodyCenterZ - 0.002 * S);
    if (sx < 0) ear.rotation.y = Math.PI;
    animGroup.add(ear);
  }
  earGeo.dispose();

  // 3. Corner Mounting Bosses & Slotted Dome Screws
  const rBoss = 0.013 * S;
  const rScrew = 0.0085 * S;
  const bossGeo = bakeConvexEdgeHighlight(makeLatheProfile(
    [[0, 0], [rBoss, 0], [rBoss * 0.92, 0.006 * S], [rScrew, 0.008 * S], [0, 0.008 * S]], 12
  ));
  bossGeo.rotateX(Math.PI / 2);
  const screwGeo = new THREE.SphereGeometry(rScrew, 10, 6, 0, Math.PI * 2, 0, Math.PI * 0.5);
  screwGeo.rotateX(Math.PI / 2);
  const screwSlotGeo = makeRoundedBox(rScrew * 1.35, 0.0022 * S, 0.003 * S, 0.0005 * S, 1, 2.5);

  const cornerX = L.plateW * 0.5 - 0.013 * S;
  const cornerY = L.plateH * 0.5 - 0.013 * S;
  for (const [xTag, sx] of [['l', -1], ['r', 1]]) {
    for (const [yTag, sy] of [['t', 1], ['b', -1]]) {
      const boss = makeMesh(`mount_boss_${xTag}_${yTag}`, bossGeo, matTrim);
      boss.position.set(sx * cornerX, sy * cornerY, L.frontZ - 0.002 * S);
      animGroup.add(boss);

      const screw = makeMesh(`mount_screw_${xTag}_${yTag}`, screwGeo, matMetal);
      screw.position.set(sx * cornerX, sy * cornerY, L.frontZ + 0.004 * S);
      animGroup.add(screw);

      const slot = makeMesh(`mount_screw_slot_${xTag}_${yTag}`, screwSlotGeo, matGasket, false);
      slot.position.set(sx * cornerX, sy * cornerY, L.frontZ + 0.004 * S + rScrew * 0.82);
      slot.rotation.z = (sx * sy) * 0.35;
      animGroup.add(slot);
    }
  }
  bossGeo.dispose(); screwGeo.dispose(); screwSlotGeo.dispose();

  // 4. Interior Draught-Excluder Brushes, Return Springs & Sealed Mail Envelope
  const brushGeo = makeRoundedBox(L.slotW - 0.008 * S, 0.018 * S, 0.009 * S, 0.003 * S, 1, 2.5);
  for (const [bTag, sy] of [['top', 1], ['bot', -1]]) {
    const brush = makeMesh(`slot_brush_${bTag}`, brushGeo, matGasket, false);
    brush.position.set(0, sy * (L.slotH * 0.5 - 0.013 * S), L.cavityBackZ + 0.005 * S);
    animGroup.add(brush);
  }
  brushGeo.dispose();

  const rSpring = 0.0065 * S;
  const springGeo = new THREE.CylinderGeometry(rSpring, rSpring, 0.022 * S, 8);
  springGeo.rotateZ(Math.PI / 2);
  for (const [sTag, sx] of [['l', -1], ['r', 1]]) {
    const spr = makeMesh(`slot_return_spring_${sTag}`, springGeo, matTrim, false);
    spr.position.set(sx * (L.slotW * 0.34), L.slotH * 0.5 - 0.009 * S, L.cavityBackZ + 0.014 * S);
    animGroup.add(spr);
  }
  springGeo.dispose();

  const envW = L.slotW * 0.62;
  const envH = L.slotH * 0.56;
  const envD = 0.008 * S;
  const envGeo = makeRoundedBox(envW, envH, envD, 0.002 * S, 1, 2.5);
  const envMesh = markNamedPart(makeMesh('slot_mail_envelope', envGeo, matPaper, false));
  envMesh.position.set(-0.012 * S, -0.006 * S, L.cavityBackZ + 0.015 * S);
  envMesh.rotation.z = 0.035;
  animGroup.add(envMesh);
  envGeo.dispose();

  const rWax = 0.011 * S;
  const waxGeo = new THREE.CylinderGeometry(rWax, rWax * 1.08, 0.004 * S, 10);
  waxGeo.rotateX(Math.PI / 2);
  const waxMesh = makeMesh('slot_wax_seal', waxGeo, matSeal, false);
  waxMesh.position.set(-0.012 * S, -0.006 * S, L.cavityBackZ + 0.015 * S + envD * 0.5 + 0.0015 * S);
  animGroup.add(waxMesh);
  waxGeo.dispose();

  // 5. Hinged Mail Flap (Zeroed Rest Pose via lever_pivot -> flap_open_offset)
  const flapPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.flapHingeY, L.flapHingeZ], {
    role: 'flap_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-75, 0] },
    defaultOpenRatio: openAmount
  }));
  const flapOffset = makeOffsetGroup(flapPivot, 'flap_open_offset', { rot: [-openAmount * 1.15, 0, 0] });

  const rPin = 0.0065 * S;
  const hingePinGeo = new THREE.CylinderGeometry(rPin, rPin, L.flapW * 0.86, 8);
  hingePinGeo.rotateZ(Math.PI / 2);
  const hingePin = makeMesh('flap_hinge_pin', hingePinGeo, matTrim);
  hingePin.position.set(0, 0, 0);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.016 * S, 0.018 * S, 0.005 * S, 1, 2.5));
  for (const [kTag, sx] of [['l', -1], ['r', 1]]) {
    const knuckle = makeMesh(`flap_hinge_knuckle_${kTag}`, knuckleGeo, matTrim);
    knuckle.position.set(sx * (L.flapW * 0.34), 0, 0.001 * S);
    flapOffset.add(knuckle);
  }
  knuckleGeo.dispose();

  const flapGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.flapW, L.flapH, L.flapD, 0.005 * S, 2, L.smooth));
  const flapMesh = markNamedPart(makeMesh('mail_flap_panel', flapGeo, matMetal));
  flapMesh.position.set(0, -L.flapH * 0.5 - 0.001 * S, L.flapD * 0.5);
  flapOffset.add(flapMesh);
  flapGeo.dispose();

  const liftLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.flapW * 0.56, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.6));
  const liftLip = makeMesh('flap_lift_lip', liftLipGeo, matTrim);
  liftLip.position.set(0, -L.flapH + 0.006 * S, L.flapD + 0.004 * S);
  flapOffset.add(liftLip);
  liftLipGeo.dispose();

  mountSurfaceDecal('flap_letters_decal', flapMesh, matFlapDecal, [L.flapW * 0.78, L.flapH * 0.62], {
    face: '+z',
    offsetUV: [0, 0.004 * S],
    surfaceOffset: 0.003 * S,
    parent: flapOffset
  });

  // 6. Optional Structure 1: Backlit House-Number Header Plaque
  if (hasBacklitPlaque) {
    const stanchionX = L.plaqueW * 0.32;
    for (const [stTag, sx] of [['l', -1], ['r', 1]]) {
      makeStrutBetween(
        `plaque_stanchion_${stTag}`,
        [sx * stanchionX, L.plateH * 0.5 - 0.008 * S, L.gasketD + L.plaqueD * 0.5],
        [sx * stanchionX, L.plaqueCenterY - L.plaqueH * 0.5 + 0.008 * S, L.gasketD + L.plaqueD * 0.5],
        [0.0085 * S, 0.0075 * S],
        matTrim,
        { embed: 0.004 * S, radialSeg: 8, parent: animGroup }
      );
    }

    const plaqueGasketGeo = makeRoundedBox(L.plaqueW + 0.012 * S, L.plaqueH + 0.012 * S, L.gasketD, 0.005 * S, 1, 2.5);
    const plaqueGasket = makeMesh('header_plaque_gasket', plaqueGasketGeo, matGasket);
    plaqueGasket.position.set(0, L.plaqueCenterY, L.gasketD * 0.5);
    animGroup.add(plaqueGasket);
    plaqueGasketGeo.dispose();

    const plaqueFrameGeo = bakeConvexEdgeHighlight(
      makeRecessedPanel(L.plaqueW, L.plaqueH, L.plaqueD, 0.014 * S, 0.014 * S, 0.005 * S, { face: '+z' })
    );
    const plaqueFrame = markNamedPart(makeMesh('header_plaque_frame', plaqueFrameGeo, matMetal));
    plaqueFrame.position.set(0, L.plaqueCenterY, L.gasketD + L.plaqueD * 0.5);
    animGroup.add(plaqueFrame);
    plaqueFrameGeo.dispose();

    mountSurfaceDecal('header_number_decal', plaqueFrame, matPlaqueDecal, [L.plaqueW - 0.032 * S, L.plaqueH - 0.032 * S], {
      face: '+z',
      insideRecess: true,
      recessDepth: 0.011 * S,
      surfaceOffset: 0.002 * S,
      parent: animGroup
    });

    const glassGeo = makeRoundedBox(L.plaqueW - 0.028 * S, L.plaqueH - 0.028 * S, 0.004 * S, 0.002 * S, 1, 2.4);
    const glassMesh = makeMesh('header_glass_cover', glassGeo, matGlass, false);
    glassMesh.position.set(0, L.plaqueCenterY, L.gasketD + L.plaqueD - 0.003 * S);
    animGroup.add(glassMesh);
    glassGeo.dispose();

    const ledBarGeo = makeRoundedBox(L.plaqueW * 0.72, 0.007 * S, 0.007 * S, 0.003 * S, 1, 2.5);
    const ledBar = markNamedPart(makeMesh('header_led_bar', ledBarGeo, matLed, false));
    ledBar.position.set(0, L.plaqueCenterY - L.plaqueH * 0.5 + 0.005 * S, L.gasketD + L.plaqueD + 0.002 * S);
    animGroup.add(ledBar);
    ledBarGeo.dispose();
  }

  // 7. Optional Structure 2: Forged Lower Door Knocker Ring & Striker Anvil
  if (hasKnockerRing) {
    const kbX = L.knockerPlateW * 0.28;
    for (const [kTag, sx] of [['l', -1], ['r', 1]]) {
      makeStrutBetween(
        `knocker_bridge_${kTag}`,
        [sx * kbX, -L.plateH * 0.5 + 0.008 * S, L.gasketD + L.knockerPlateD * 0.5],
        [sx * kbX, L.knockerCenterY + L.knockerPlateH * 0.5 - 0.008 * S, L.gasketD + L.knockerPlateD * 0.5],
        [0.008 * S, 0.007 * S],
        matTrim,
        { embed: 0.004 * S, radialSeg: 8, parent: animGroup }
      );
    }

    const knockerGasketGeo = makeRoundedBox(L.knockerPlateW + 0.012 * S, L.knockerPlateH + 0.012 * S, L.gasketD, 0.005 * S, 1, 2.5);
    const knockerGasket = makeMesh('knocker_back_gasket', knockerGasketGeo, matGasket);
    knockerGasket.position.set(0, L.knockerCenterY, L.gasketD * 0.5);
    animGroup.add(knockerGasket);
    knockerGasketGeo.dispose();

    const knockerPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [
        [-L.knockerPlateW * 0.48, L.knockerPlateH * 0.48],
        [L.knockerPlateW * 0.48, L.knockerPlateH * 0.48],
        [L.knockerPlateW * 0.44, -L.knockerPlateH * 0.22],
        [0, -L.knockerPlateH * 0.50],
        [-L.knockerPlateW * 0.44, -L.knockerPlateH * 0.22]
      ],
      L.knockerPlateD, 0.005 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 2 }
    ));
    const knockerPlate = markNamedPart(makeMesh('knocker_escutcheon', knockerPlateGeo, matMetal));
    knockerPlate.position.set(0, L.knockerCenterY, L.gasketD + L.knockerPlateD * 0.5);
    animGroup.add(knockerPlate);
    knockerPlateGeo.dispose();

    const rAnvil = 0.014 * S;
    const anvilGeo = bakeConvexEdgeHighlight(makeLatheProfile(
      [[0, 0], [rAnvil, 0], [rAnvil * 0.82, 0.010 * S], [rAnvil * 0.94, 0.015 * S], [rAnvil * 0.55, 0.019 * S], [0, 0.020 * S]], 12
    ));
    anvilGeo.rotateX(Math.PI / 2);
    const anvilMesh = makeMesh('knocker_striker_anvil', anvilGeo, matTrim);
    anvilMesh.position.set(0, L.knockerCenterY - L.knockerPlateH * 0.28, L.gasketD + L.knockerPlateD - 0.003 * S);
    animGroup.add(anvilMesh);
    anvilGeo.dispose();

    const knockerMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.024 * S, 0.024 * S, 0.006 * S, 1, 2.5));
    const knockerMount = makeMesh('knocker_hinge_boss', knockerMountGeo, matTrim);
    knockerMount.position.set(0, L.knockerCenterY + L.knockerPlateH * 0.24, L.gasketD + L.knockerPlateD + 0.006 * S);
    animGroup.add(knockerMount);
    knockerMountGeo.dispose();

    const knockerPivot = markNamedPart(mountPivotAtLocal(
      'knocker_pivot',
      animGroup,
      [0, L.knockerCenterY + L.knockerPlateH * 0.24, L.gasketD + L.knockerPlateD + 0.015 * S],
      {
        role: 'knocker_hinge',
        kind: 'rigid_pivot',
        order: 'XYZ',
        axes: ['x'],
        limitsDeg: { x: [-65, 0] },
        defaultOpenRatio: 0
      }
    ));
    const knockerOffset = makeOffsetGroup(knockerPivot, 'knocker_rest_offset', { rot: [-0.04, 0, 0] });

    const rRing = 0.042 * S;
    const ringGeo = new THREE.TorusGeometry(rRing, 0.0085 * S, 10, 20);
    const ringMesh = markNamedPart(makeMesh('knocker_ring', ringGeo, matMetal));
    ringMesh.position.set(0, -rRing, 0);
    knockerOffset.add(ringMesh);
    ringGeo.dispose();

    const beadGeo = new THREE.SphereGeometry(0.013 * S, 10, 8);
    const beadMesh = makeMesh('knocker_finial_bead', beadGeo, matTrim);
    beadMesh.position.set(0, -rRing * 2, 0.002 * S);
    knockerOffset.add(beadMesh);
    beadGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, 0, L.cavityBackZ + 0.012 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.topMountY, L.gasketD + L.plateD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_letter_plate_body',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}