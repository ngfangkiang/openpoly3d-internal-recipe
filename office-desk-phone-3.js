// Asset: office_desk_phone | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Sculpted VoIP office desk phone with articulated handset, tiltable LCD display,
// coiled cord, tactile 12-key pad, rear cable bay, and optional BLF expansion module.

export const meta = {
  id: 'office_desk_phone',
  name: 'Office Desk Phone',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.24,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'hinged_display', 'liftable_handset', 'customizable_colorway'],
  sceneTags: ['office', 'desk', 'phone', 'voip', 'workstation', 'communications', 'tech'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    handset_cradle: 'Left cradle trough where the articulated handset docks when on-hook',
    slot_1: 'Right-side expansion bay for headset dock or accessory indicator',
    top_stack: 'Top rim of the tiltable LCD bezel for status signifiers or clip-on webcam'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'executive_slate',
      options: ['executive_slate', 'arctic_studio', 'retro_putty']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.24,
      min: 0.20,
      max: 0.30,
      step: 0.02
    },
    hasExpansionModule: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    handsetLift: {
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
      max: 1.45,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Executive Slate VoIP',
      values: { colorway: 'executive_slate', accentColor: '', bodyWidth: 0.24, hasExpansionModule: true, handsetLift: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Arctic Desk Phone',
      values: { colorway: 'arctic_studio', accentColor: '', bodyWidth: 0.20, hasExpansionModule: false, handsetLift: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Reception Console',
      values: { colorway: 'executive_slate', accentColor: '#00E5FF', bodyWidth: 0.30, hasExpansionModule: true, handsetLift: 0.4, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'After-Hours Incoming Call',
      values: { colorway: 'executive_slate', accentColor: '#FF9E2C', bodyWidth: 0.26, hasExpansionModule: true, handsetLift: 0.8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Retro Putty Office Line',
      values: { colorway: 'retro_putty', accentColor: '#3FB950', bodyWidth: 0.22, hasExpansionModule: false, handsetLift: 0.5, nightMode: false, scale: 1.10 }
    }
  },
  relatedAssets: [
    'ergonomic_office_chair',
    'dual_monitor_desk_rig',
    'desk_task_lamp',
    'office_wireless_headset'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['executive_slate', 'arctic_studio', 'retro_putty'], 'executive_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.20, 0.30, 0.24);
  const hasExpansionModule = options.hasExpansionModule !== undefined ? Boolean(options.hasExpansionModule) : true;
  const handsetLift = clamp(options.handsetLift, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.45, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasExpansionModule, handsetLift, nightMode, scale: scaleVal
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
    executive_slate: {
      body: '#3B424D',
      trim: '#252A32',
      keycap: '#505866',
      rubber: '#1F2329',
      metal: '#B8C4D0',
      accent: '#00E5FF',
      screenBg: '#0E2438'
    },
    arctic_studio: {
      body: '#E8EDF2',
      trim: '#4A5360',
      keycap: '#CDD5DF',
      rubber: '#343B44',
      metal: '#C6D0DA',
      accent: '#2F6FD6',
      screenBg: '#122840'
    },
    retro_putty: {
      body: '#D8CEB8',
      trim: '#5C5449',
      keycap: '#B8AE98',
      rubber: '#3D3832',
      metal: '#B5ABA0',
      accent: '#FF9E2C',
      screenBg: '#193326'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.executive_slate;
  const ledHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const bodyW = bodyWidth * S;
  const bodyD = 0.21 * S;
  const footH = 0.008 * S;
  const baseFrontH = 0.036 * S;
  const baseRearH = 0.088 * S;
  const deckSpanZ = bodyD * 0.86;
  const deckStartZ = bodyD * 0.5;
  const deckEndZ = -bodyD * 0.36;
  const deckAngle = Math.atan2(baseRearH - baseFrontH, deckSpanZ);

  const cradleX = -bodyW * 0.31;
  const cradleW = Math.max(0.068 * S, bodyW * 0.30);
  const deckCenterX = bodyW * 0.16;
  const deckAvailW = bodyW * 0.60;

  const screenW = Math.min(deckAvailW * 0.92, 0.128 * S);
  const screenH = 0.082 * S;
  const screenD = 0.015 * S;
  const screenHingeZ = -bodyD * 0.28;
  const screenHingeY = footH + baseFrontH + ((deckStartZ - screenHingeZ) / deckSpanZ) * (baseRearH - baseFrontH);

  const modW = 0.078 * S;
  const modGap = 0.009 * S;
  const modX = bodyW * 0.5 + modGap + modW * 0.5;

  const L = strictLayout({
    S, bodyW, bodyD, footH, baseFrontH, baseRearH,
    deckSpanZ, deckStartZ, deckEndZ, deckAngle,
    cradleX, cradleW, deckCenterX, deckAvailW,
    screenW, screenH, screenD, screenHingeZ, screenHingeY,
    modW, modGap, modX, hasExpansionModule
  });

  const evalDeckY = (zVal) => {
    const t = Math.max(0, Math.min(1, (L.deckStartZ - zVal) / L.deckSpanZ));
    return L.footH + L.baseFrontH + t * (L.baseRearH - L.baseFrontH);
  };

  const matBody = makeMat('mat_phone_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.48,
    metalness: 0.04,
    microTexture: true,
    microKind: 'panel_lines',
    normalScale: 0.18,
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_phone_trim', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.62,
    metalness: 0.06
  });
  const matKeycap = makeMat('mat_phone_keycap', 'secondary_trim', {
    color: pal.keycap,
    roughness: 0.44,
    metalness: 0.05
  });
  const matRubber = makeMat('mat_phone_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber',
    normalScale: 0.35
  });
  const matMetal = makeMat('mat_phone_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matGlass = makeMat('mat_phone_glass', 'glass_clear', {
    color: '#A9D6EE',
    roughness: 0.08,
    metalness: 0.10,
    transparent: true,
    opacity: 0.22,
    depthWrite: false
  });
  const matLed = makeMat('mat_phone_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matMuteLed = makeMat('mat_phone_mute_led', 'emissive_core', {
    color: '#E5484D',
    roughness: 0.16,
    metalness: 0.10,
    emissive: '#E5484D',
    emissiveIntensity: nightMode ? 1.15 : 0.16,
    dayEmissive: '#E5484D',
    dayEmissiveIntensity: 0.16,
    nightEmissive: '#E5484D',
    nightEmissiveIntensity: 1.15
  });

  const matScreenDecal = makeCanvasDecal('mat_phone_lcd_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.screenBg;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.fillStyle = '#1B3A57';
    ctx2d.fillRect(0, 0, w, h * 0.20);

    ctx2d.fillStyle = '#E8F4FF';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('EXT 402', 20, 42, w * 0.45);

    ctx2d.fillStyle = ledHex;
    ctx2d.textAlign = 'right';
    ctx2d.fillText(handsetLift > 0.15 ? 'ACTIVE' : 'HD VOIP', w - 20, 42, w * 0.42);

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 64px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('09:45', w * 0.5, h * 0.50, w - 48);

    ctx2d.fillStyle = '#9EC5E5';
    ctx2d.font = '24px sans-serif';
    ctx2d.fillText(handsetLift > 0.15 ? 'LINE 1 · CONNECTED 00:18' : 'THU · LINE 1 READY', w * 0.5, h * 0.67, w - 48);

    const labels = ['DIAL', 'HOLD', 'CONF', 'DIR'];
    const tabW = (w - 36) / 4;
    for (let i = 0; i < 4; i++) {
      const tx = 18 + i * tabW + 4;
      ctx2d.fillStyle = i === 0 ? '#245885' : '#16314A';
      ctx2d.fillRect(tx, h * 0.78, tabW - 8, h * 0.17);
      ctx2d.fillStyle = '#DCEEFF';
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.fillText(labels[i], tx + (tabW - 8) * 0.5, h * 0.90, tabW - 16);
    }
  }, {
    width: 512,
    height: 320,
    roughness: 0.24,
    metalness: 0.04,
    transparent: false,
    emissive: '#8CD4FF',
    emissiveIntensity: nightMode ? 1.05 : 0.26,
    dayEmissive: '#8CD4FF',
    dayEmissiveIntensity: 0.26,
    nightEmissive: '#8CD4FF',
    nightEmissiveIntensity: 1.05
  });

  const matDirectoryDecal = makeCanvasDecal('mat_phone_dir_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9BA8B6';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    const entries = ['101 RECEPTION', '104 IT DESK', '108 CONF RM A', '112 EXEC LAB', '115 SECURITY'];
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.textAlign = 'left';
    for (let i = 0; i < entries.length; i++) {
      const ry = 22 + i * ((h - 28) / 5);
      if (i > 0) {
        ctx2d.strokeStyle = '#D2DAE2';
        ctx2d.lineWidth = 2;
        ctx2d.beginPath();
        ctx2d.moveTo(10, ry - 14);
        ctx2d.lineTo(w - 10, ry - 14);
        ctx2d.stroke();
      }
      ctx2d.fillStyle = '#2A3340';
      ctx2d.fillText(entries[i], 14, ry + 18, w - 28);
    }
  }, {
    width: 256,
    height: 320,
    roughness: 0.68,
    metalness: 0.0,
    transparent: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.executive_slate;
    const lHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_phone_body) matByName.mat_phone_body.color.set(p.body);
    if (matByName.mat_phone_trim) matByName.mat_phone_trim.color.set(p.trim);
    if (matByName.mat_phone_keycap) matByName.mat_phone_keycap.color.set(p.keycap);
    if (matByName.mat_phone_rubber) matByName.mat_phone_rubber.color.set(p.rubber);
    if (matByName.mat_phone_metal) matByName.mat_phone_metal.color.set(p.metal);
    if (matByName.mat_phone_led) {
      matByName.mat_phone_led.color.set(lHex);
      setDayEmissive(matByName.mat_phone_led, lHex, 0.22);
      setNightEmissive(matByName.mat_phone_led, lHex, 1.45);
    }
    if (matByName.mat_phone_mute_led) {
      setDayEmissive(matByName.mat_phone_mute_led, '#E5484D', 0.16);
      setNightEmissive(matByName.mat_phone_mute_led, '#E5484D', 1.15);
    }
    if (matByName.mat_phone_lcd_decal) {
      setDayEmissive(matByName.mat_phone_lcd_decal, '#8CD4FF', 0.26);
      setNightEmissive(matByName.mat_phone_lcd_decal, '#8CD4FF', 1.05);
    }
  });

  // 1. Primary sculpted wedge chassis (extruded along X so 2D (u, v) -> 3D (z, y))
  const chassisPts = [
    [L.deckStartZ, 0],
    [L.deckStartZ, L.baseFrontH],
    [L.deckEndZ, L.baseRearH],
    [-L.bodyD * 0.5, L.baseRearH * 0.94],
    [-L.bodyD * 0.5, 0]
  ];
  const chassisGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(chassisPts, L.bodyW, 0.006 * S, {
    axis: 'x',
    cornerRadius: 0.011 * S,
    cornerSegments: 3,
    bevelSegments: 2
  }));
  const chassisMesh = markNamedPart(makeMesh('phone_chassis', chassisGeo, matBody));
  chassisMesh.position.set(0, L.footH, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  // 4 Non-slip rubber feet grounded at y = 0
  const footGeo = makeRoundedBox(0.026 * S, L.footH + 0.004 * S, 0.026 * S, 0.004 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`phone_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.42), (L.footH + 0.004 * S) * 0.5, sz * (L.bodyD * 0.41));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // Rear kickstand & cable management bay (back_34 detail)
  const standLegW = 0.014 * S;
  const standTopY = L.footH + L.baseRearH * 0.68;
  const standRearZ = -L.bodyD * 0.5 - 0.024 * S;
  for (const sx of [-1, 1]) {
    const legX = sx * (L.bodyW * 0.30);
    const strut = makeStrutBetween(
      `phone_kickstand_leg_${sx > 0 ? 'l' : 'r'}`,
      [legX, standTopY, -L.bodyD * 0.5 + 0.008 * S],
      [legX, L.footH * 0.6, standRearZ],
      [standLegW * 0.55, standLegW * 0.50],
      matTrim,
      { embed: 0.006 * S, radialSeg: 8, parent: animGroup }
    );
    markNamedPart(strut);
  }
  const standBarGeo = makeRoundedBox(L.bodyW * 0.62, 0.011 * S, 0.013 * S, 0.003 * S, 1, 2.4);
  const standBar = makeMesh('phone_kickstand_bar', standBarGeo, matRubber);
  standBar.position.set(0, 0.006 * S, standRearZ);
  animGroup.add(standBar);
  standBarGeo.dispose();

  const rearBayGeo = makeRecessedPanel(L.bodyW * 0.46, L.baseRearH * 0.44, 0.016 * S, 0.008 * S, 0.010 * S, 0.003 * S, { face: '-z' });
  const rearBay = markNamedPart(makeMesh('phone_rear_port_bay', rearBayGeo, matTrim));
  rearBay.position.set(0, L.footH + L.baseRearH * 0.36, -L.bodyD * 0.5 + 0.004 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const rjGeo = makeRoundedBox(0.016 * S, 0.014 * S, 0.008 * S, 0.002 * S, 1, 2.6);
  for (const [pIdx, px] of [[1, -0.024 * S], [2, 0], [3, 0.024 * S]]) {
    const port = makeMesh(`phone_rear_port_${pIdx}`, rjGeo, matMetal);
    port.position.set(px, L.footH + L.baseRearH * 0.36, -L.bodyD * 0.5 - 0.001 * S);
    animGroup.add(port);
  }
  rjGeo.dispose();

  const ventGeo = makeRoundedBox(L.bodyW * 0.16, 0.004 * S, 0.005 * S, 0.001 * S, 1, 2.4);
  for (let vi = 0; vi < 4; vi++) {
    const vent = makeMesh(`phone_rear_vent_${vi + 1}`, ventGeo, matRubber);
    vent.position.set(L.bodyW * 0.32, L.footH + L.baseRearH * (0.30 + vi * 0.11), -L.bodyD * 0.5 - 0.001 * S);
    animGroup.add(vent);
  }
  ventGeo.dispose();

  // 2. Left Handset Cradle Bay + Hookswitch Plungers
  const cradleZ = 0.012 * S;
  const cradleLen = L.bodyD * 0.78;
  const cradleBedGeo = makeRoundedBox(L.cradleW, 0.010 * S, cradleLen, 0.004 * S, 1, 2.4);
  const cradleBed = markNamedPart(makeMesh('phone_cradle_bed', cradleBedGeo, matTrim));
  cradleBed.position.set(L.cradleX, evalDeckY(cradleZ) - 0.001 * S, cradleZ);
  cradleBed.rotation.x = L.deckAngle;
  animGroup.add(cradleBed);
  cradleBedGeo.dispose();

  const cradlePocketGeo = makeRoundedBox(L.cradleW * 0.78, 0.011 * S, 0.036 * S, 0.004 * S, 1, 2.2);
  for (const [pkName, pkZ] of [['upper', -0.048 * S], ['lower', 0.058 * S]]) {
    const pocket = makeMesh(`phone_cradle_pocket_${pkName}`, cradlePocketGeo, matRubber);
    pocket.position.set(L.cradleX, evalDeckY(pkZ) + 0.001 * S, pkZ);
    pocket.rotation.x = L.deckAngle;
    animGroup.add(pocket);
  }
  cradlePocketGeo.dispose();

  const plungerLift = handsetLift > 0.05 ? 0.006 * S : 0.0015 * S;
  const plungerGeo = makeRoundedBox(0.010 * S, 0.014 * S, 0.008 * S, 0.002 * S, 1, 2.4);
  for (const [hi, hx] of [[1, -0.014 * S], [2, 0.014 * S]]) {
    const plunger = makeMesh(`phone_hook_plunger_${hi}`, plungerGeo, matMetal);
    plunger.position.set(L.cradleX + hx, evalDeckY(-0.048 * S) + 0.004 * S + plungerLift, -0.048 * S);
    plunger.rotation.x = L.deckAngle;
    animGroup.add(plunger);
  }
  plungerGeo.dispose();

  // 3. Articulated Handset (Zeroed Rest Pose + makeOffsetGroup lift)
  const handsetPivotZ = -0.048 * S;
  const handsetPivotY = evalDeckY(handsetPivotZ) + 0.022 * S;
  const handsetPivot = markNamedPart(mountPivotAtLocal('handset_pivot', animGroup, [L.cradleX, handsetPivotY, handsetPivotZ], {
    role: 'handset_lift',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x', 'z'],
    limitsDeg: { x: [-48, 0], z: [-18, 18] },
    defaultOpenRatio: handsetLift
  }));
  const liftY = handsetLift * 0.068 * S;
  const liftRotX = -handsetLift * 0.56;
  const liftRotZ = -handsetLift * 0.18;
  const handsetOffset = makeOffsetGroup(handsetPivot, 'handset_lift_offset', {
    rot: [L.deckAngle + liftRotX, 0, liftRotZ],
    pos: [-handsetLift * 0.016 * S, liftY, handsetLift * 0.012 * S]
  });

  // Handset sculpted arch handle
  const handlePts = [
    [0, -0.004 * S, -0.012 * S],
    [0, 0.018 * S, 0.022 * S],
    [0, 0.022 * S, 0.064 * S],
    [0, 0.014 * S, 0.104 * S],
    [0, -0.004 * S, 0.128 * S]
  ];
  const handleRadii = [0.013 * S, 0.0125 * S, 0.0115 * S, 0.0125 * S, 0.013 * S];
  const handleGeo = bakeConvexEdgeHighlight(makeTaperedTube(handlePts, handleRadii, 16, 12, {
    profile: 'd_trim',
    aspect: 1.25,
    normalHint: [0, 1, 0],
    capEnds: true
  }));
  const handleMesh = markNamedPart(makeMesh('phone_handset_spine', handleGeo, matBody));
  handsetOffset.add(handleMesh);
  handleGeo.dispose();

  // Handset top brushed accent inlay
  const inlayGeo = makeRoundedBox(0.011 * S, 0.004 * S, 0.072 * S, 0.002 * S, 1, 2.4);
  const inlayMesh = makeMesh('phone_handset_inlay', inlayGeo, matMetal);
  inlayMesh.position.set(0, 0.032 * S, 0.058 * S);
  handsetOffset.add(inlayMesh);
  inlayGeo.dispose();

  // Handset Earpiece & Mouthpiece sculpted cups
  const cupGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.024 * S, 0.048 * S, 0.009 * S, 2, 2.3));
  const earCup = markNamedPart(makeMesh('phone_handset_earpiece', cupGeo, matBody));
  earCup.position.set(0, 0.002 * S, -0.012 * S);
  handsetOffset.add(earCup);

  const mouthCup = markNamedPart(makeMesh('phone_handset_mouthpiece', cupGeo, matBody));
  mouthCup.position.set(0, 0.002 * S, 0.128 * S);
  handsetOffset.add(mouthCup);
  cupGeo.dispose();

  const earPadGeo = makeRoundedBox(0.034 * S, 0.007 * S, 0.036 * S, 0.004 * S, 1, 2.2);
  const earPad = makeMesh('phone_ear_grille', earPadGeo, matRubber);
  earPad.position.set(0, -0.010 * S, -0.012 * S);
  handsetOffset.add(earPad);

  const mouthPad = makeMesh('phone_mouth_grille', earPadGeo, matRubber);
  mouthPad.position.set(0, -0.010 * S, 0.128 * S);
  handsetOffset.add(mouthPad);
  earPadGeo.dispose();

  // Coiled handset cord dynamically bridging base side jack to handset tail
  const cordPortX = -L.bodyW * 0.5 - 0.004 * S;
  const cordPortY = L.footH + L.baseFrontH * 0.58;
  const cordPortZ = 0.042 * S;
  const cordJackGeo = makeRoundedBox(0.012 * S, 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.4);
  const cordJack = makeMesh('phone_cord_jack', cordJackGeo, matTrim);
  cordJack.position.set(cordPortX + 0.004 * S, cordPortY, cordPortZ);
  animGroup.add(cordJack);
  cordJackGeo.dispose();

  const tailLocal = new THREE.Vector3(0, -0.006 * S, 0.148 * S);
  const tailEuler = new THREE.Euler(L.deckAngle + liftRotX, 0, liftRotZ, 'XYZ');
  tailLocal.applyEuler(tailEuler);
  const cordEndX = L.cradleX - handsetLift * 0.016 * S + tailLocal.x;
  const cordEndY = handsetPivotY + liftY + tailLocal.y;
  const cordEndZ = handsetPivotZ + handsetLift * 0.012 * S + tailLocal.z;

  const cordPts = [];
  const coilTurns = 7;
  const coilSamples = 42;
  const rCoil = 0.0075 * S;
  for (let i = 0; i <= coilSamples; i++) {
    const t = i / coilSamples;
    const p0x = cordPortX - 0.022 * S * Math.sin(t * Math.PI);
    const baseX = cordPortX + (cordEndX - cordPortX) * t - 0.020 * S * Math.sin(t * Math.PI);
    const baseY = cordPortY + (cordEndY - cordPortY) * t - 0.010 * S * Math.sin(t * Math.PI) * (1 - handsetLift * 0.6);
    const baseZ = cordPortZ + (cordEndZ - cordPortZ) * t + 0.016 * S * Math.sin(t * Math.PI);
    const env = Math.sin(t * Math.PI);
    const ang = t * coilTurns * Math.PI * 2;
    cordPts.push([
      baseX + Math.cos(ang) * rCoil * env + (p0x - cordPortX) * 0.15,
      Math.max(0.005 * S, baseY + Math.sin(ang) * rCoil * env),
      baseZ + Math.cos(ang + 1.2) * rCoil * 0.5 * env
    ]);
  }
  const cordGeo = makeTaperedTube(cordPts, 0.0028 * S, 44, 6, { profile: 'round', capEnds: true });
  const cordMesh = markNamedPart(makeMesh('phone_coiled_cord', cordGeo, matRubber));
  animGroup.add(cordMesh);
  cordGeo.dispose();

  // 4. Tiltable Color VoIP Display (`lid_pivot` at upper-rear rim, Z <= baseCenter.z)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.deckCenterX, L.screenHingeY + 0.006 * S, L.screenHingeZ], {
    role: 'display_tilt_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 0] },
    defaultOpenRatio: 0.35
  }));
  const hingeBarrelGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, L.screenW * 0.66, 12);
  hingeBarrelGeo.rotateZ(Math.PI / 2);
  const hingeBarrel = makeMesh('phone_display_hinge_barrel', hingeBarrelGeo, matMetal);
  hingeBarrel.position.set(0, 0, 0);
  lidPivot.add(hingeBarrel);
  hingeBarrelGeo.dispose();

  const screenTiltOffset = makeOffsetGroup(lidPivot, 'display_tilt_offset', { rot: [-0.46, 0, 0] });

  const bezelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.screenW, L.screenH, L.screenD, 0.008 * S, 0.0045 * S, 0.003 * S, { face: '+z' }));
  const bezelMesh = markNamedPart(makeMesh('phone_display_bezel', bezelGeo, matTrim));
  bezelMesh.position.set(0, L.screenH * 0.5, 0.004 * S);
  screenTiltOffset.add(bezelMesh);
  bezelGeo.dispose();

  const lcdBackGeo = makeRoundedBox(L.screenW * 0.86, L.screenH * 0.78, 0.003 * S, 0.001 * S, 1, 2.4);
  const lcdBackMesh = makeMesh('phone_lcd_panel', lcdBackGeo, matTrim, false);
  lcdBackMesh.position.set(0, L.screenH * 0.5, 0.004 * S + L.screenD * 0.5 - 0.0055 * S);
  screenTiltOffset.add(lcdBackMesh);
  lcdBackGeo.dispose();

  mountSurfaceDecal('phone_lcd_screen', lcdBackMesh, matScreenDecal, [L.screenW * 0.84, L.screenH * 0.76], {
    face: '+z',
    surfaceOffset: 0.002 * S,
    parent: screenTiltOffset
  });

  const glassGeo = makeRoundedBox(L.screenW * 0.87, L.screenH * 0.80, 0.002 * S, 0.001 * S, 1, 2.4);
  const glassMesh = makeMesh('phone_lcd_glass', glassGeo, matGlass, false);
  glassMesh.position.set(0, L.screenH * 0.5, 0.004 * S + L.screenD * 0.5 - 0.0012 * S);
  screenTiltOffset.add(glassMesh);
  glassGeo.dispose();

  // Message Waiting Indicator (MWI) LED strip along top of bezel
  const mwiGeo = makeRoundedBox(L.screenW * 0.34, 0.0055 * S, 0.006 * S, 0.002 * S, 1, 2.4);
  const mwiMesh = markNamedPart(makeMesh('phone_mwi_led', mwiGeo, matLed, false));
  mwiMesh.position.set(0, L.screenH + 0.0015 * S, 0.004 * S + L.screenD * 0.28);
  screenTiltOffset.add(mwiMesh);
  mwiGeo.dispose();

  // 4 Soft-key buttons below screen
  const softKeyGeo = makeRoundedBox(L.screenW * 0.17, 0.005 * S, 0.008 * S, 0.0018 * S, 1, 2.4);
  for (let si = 0; si < 4; si++) {
    const sx = -L.screenW * 0.33 + si * (L.screenW * 0.22);
    const sk = makeMesh(`phone_softkey_${si + 1}`, softKeyGeo, matKeycap);
    sk.position.set(sx, 0.003 * S, 0.015 * S);
    screenTiltOffset.add(sk);
  }
  softKeyGeo.dispose();

  // 5. Tactile Control Deck: D-Pad + 12-Key Pad + Function Keys + Speakerphone Grille
  const deckGroup = markNamedPart(mountPivotAtLocal('deck_control_anchor', animGroup, [L.deckCenterX, evalDeckY(0.025 * S), 0.025 * S], null));
  const deckPlate = makeOffsetGroup(deckGroup, 'deck_tilt_offset', { rot: [L.deckAngle, 0, 0] });

  // 4-Way Navigation Ring + Center OK
  const dpadZ = -0.036 * S;
  const dpadRingGeo = new THREE.TorusGeometry(0.015 * S, 0.0042 * S, 8, 18);
  dpadRingGeo.rotateX(Math.PI / 2);
  const dpadRing = markNamedPart(makeMesh('phone_nav_ring', dpadRingGeo, matMetal));
  dpadRing.position.set(-0.020 * S, 0.0035 * S, dpadZ);
  deckPlate.add(dpadRing);
  dpadRingGeo.dispose();

  const okBtnGeo = new THREE.CylinderGeometry(0.0085 * S, 0.009 * S, 0.006 * S, 12);
  const okBtn = makeMesh('phone_nav_ok', okBtnGeo, matTrim);
  okBtn.position.set(-0.020 * S, 0.004 * S, dpadZ);
  deckPlate.add(okBtn);
  okBtnGeo.dispose();

  // Function buttons beside D-pad (Mute, Hold, Headset, Speaker)
  const fnKeyGeo = makeRoundedBox(0.016 * S, 0.006 * S, 0.011 * S, 0.002 * S, 1, 2.4);
  for (const [fIdx, fx, fz, useMute] of [
    [1, 0.016 * S, dpadZ - 0.008 * S, true],
    [2, 0.038 * S, dpadZ - 0.008 * S, false],
    [3, 0.016 * S, dpadZ + 0.008 * S, false],
    [4, 0.038 * S, dpadZ + 0.008 * S, false]
  ]) {
    const fnBtn = makeMesh(`phone_fn_key_${fIdx}`, fnKeyGeo, useMute ? matMuteLed : matKeycap, !useMute);
    fnBtn.position.set(fx, 0.003 * S, fz);
    deckPlate.add(fnBtn);
  }
  fnKeyGeo.dispose();

  // 12-Key Numeric Keypad (3x4 grid)
  const keyW = 0.017 * S;
  const keyD = 0.011 * S;
  const keyStepX = 0.022 * S;
  const keyStepZ = 0.0155 * S;
  const keyGeo = bakeConvexEdgeHighlight(makeRoundedBox(keyW, 0.0065 * S, keyD, 0.0022 * S, 1, 2.4));
  const keypadStartZ = -0.008 * S;
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 3; col++) {
      const kIdx = row * 3 + col + 1;
      const kx = -0.020 * S + (col - 1) * keyStepX;
      const kz = keypadStartZ + row * keyStepZ;
      const kMat = (row === 3 && col !== 1) ? matTrim : matKeycap;
      const keyMesh = makeMesh(`phone_num_key_${kIdx}`, keyGeo, kMat);
      keyMesh.position.set(kx, 0.0035 * S, kz);
      deckPlate.add(keyMesh);
    }
  }
  keyGeo.dispose();

  // Volume rocker bar on lower-right deck
  const volGeo = makeRoundedBox(0.013 * S, 0.006 * S, 0.036 * S, 0.0025 * S, 1, 2.4);
  const volBar = markNamedPart(makeMesh('phone_volume_rocker', volGeo, matKeycap));
  volBar.position.set(0.032 * S, 0.003 * S, keypadStartZ + 0.016 * S);
  deckPlate.add(volBar);
  volGeo.dispose();

  // Speakerphone grille louver slats at front-right
  const spkBayGeo = makeRoundedBox(0.022 * S, 0.004 * S, 0.020 * S, 0.002 * S, 1, 2.4);
  const spkBay = makeMesh('phone_speaker_grille', spkBayGeo, matRubber);
  spkBay.position.set(0.032 * S, 0.002 * S, keypadStartZ + 0.048 * S);
  deckPlate.add(spkBay);
  spkBayGeo.dispose();

  // 6. Optional Right-Side BLF Speed-Dial Expansion Module (`hasExpansionModule`)
  if (L.hasExpansionModule) {
    const modPts = [
      [L.deckStartZ - 0.010 * S, 0],
      [L.deckStartZ - 0.010 * S, L.baseFrontH * 0.94],
      [L.deckEndZ + 0.008 * S, L.baseRearH * 0.88],
      [-L.bodyD * 0.44, L.baseRearH * 0.82],
      [-L.bodyD * 0.44, 0]
    ];
    const modGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(modPts, L.modW, 0.005 * S, {
      axis: 'x',
      cornerRadius: 0.009 * S,
      cornerSegments: 2,
      bevelSegments: 2
    }));
    const modMesh = markNamedPart(makeMesh('phone_expansion_module', modGeo, matBody));
    modMesh.position.set(L.modX, L.footH, 0);
    animGroup.add(modMesh);
    modGeo.dispose();

    // Twin aluminum bridge couplers joining main chassis to expansion sidecar
    for (const [cIdx, cz] of [[1, -0.038 * S], [2, 0.044 * S]]) {
      makeStrutBetween(
        `phone_mod_coupler_${cIdx}`,
        [L.bodyW * 0.5 - 0.004 * S, L.footH + 0.022 * S, cz],
        [L.modX - L.modW * 0.5 + 0.004 * S, L.footH + 0.022 * S, cz],
        0.006 * S,
        matMetal,
        { embed: 0.006 * S, radialSeg: 8, parent: animGroup }
      );
    }

    // 2 feet under expansion module
    const modFootGeo = makeRoundedBox(0.020 * S, L.footH + 0.004 * S, 0.020 * S, 0.003 * S, 1, 2.4);
    for (const sz of [-1, 1]) {
      const mFoot = makeMesh(`phone_mod_foot_${sz > 0 ? 'f' : 'b'}`, modFootGeo, matRubber);
      mFoot.position.set(L.modX, (L.footH + 0.004 * S) * 0.5, sz * (L.bodyD * 0.34));
      animGroup.add(mFoot);
    }
    modFootGeo.dispose();

    // Directory card + 5 speed-dial keys + 5 BLF status LEDs
    const modDeckAnchor = mountPivotAtLocal('mod_deck_anchor', animGroup, [L.modX, evalDeckY(0.005 * S) - 0.003 * S, 0.005 * S], null);
    const modDeckOffset = makeOffsetGroup(modDeckAnchor, 'mod_deck_offset', { rot: [L.deckAngle * 0.94, 0, 0] });

    const dirPlateGeo = makeRoundedBox(L.modW * 0.54, 0.003 * S, 0.115 * S, 0.001 * S, 1, 2.4);
    const dirPlate = makeMesh('phone_mod_dir_plate', dirPlateGeo, matTrim);
    dirPlate.position.set(-L.modW * 0.14, 0.002 * S, 0);
    modDeckOffset.add(dirPlate);
    dirPlateGeo.dispose();

    mountSurfaceDecal('phone_mod_directory', dirPlate, matDirectoryDecal, [L.modW * 0.50, 0.110 * S], {
      face: '+y',
      surfaceOffset: 0.0018 * S,
      parent: modDeckOffset
    });

    const blfBtnGeo = makeRoundedBox(0.013 * S, 0.0055 * S, 0.012 * S, 0.002 * S, 1, 2.4);
    const blfLedGeo = new THREE.SphereGeometry(0.0028 * S, 8, 6);
    for (let bi = 0; bi < 5; bi++) {
      const bz = -0.044 * S + bi * 0.022 * S;
      const bBtn = makeMesh(`phone_blf_key_${bi + 1}`, blfBtnGeo, matKeycap);
      bBtn.position.set(L.modW * 0.25, 0.003 * S, bz);
      modDeckOffset.add(bBtn);

      const bLed = makeMesh(`phone_blf_led_${bi + 1}`, blfLedGeo, bi === 0 ? matLed : (bi === 2 ? matMuteLed : matTrim), false);
      bLed.position.set(L.modW * 0.14, 0.004 * S, bz);
      modDeckOffset.add(bLed);
    }
    blfBtnGeo.dispose();
    blfLedGeo.dispose();
  } else {
    const capGeo = makeRoundedBox(0.006 * S, 0.022 * S, 0.042 * S, 0.002 * S, 1, 2.4);
    const portCap = makeMesh('phone_side_expansion_cap', capGeo, matTrim);
    portCap.position.set(L.bodyW * 0.5 + 0.001 * S, L.footH + 0.024 * S, 0.006 * S);
    animGroup.add(portCap);
    capGeo.dispose();
  }

  // Sockets & Colliders
  addSocket('handset_cradle', animGroup, [L.cradleX, evalDeckY(0.012 * S) + 0.014 * S, 0.012 * S], [L.deckAngle, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.hasExpansionModule ? L.modX + L.modW * 0.5 : L.bodyW * 0.5, L.footH + 0.024 * S, 0.006 * S], [0, Math.PI / 2, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('top_stack', screenTiltOffset, [0, L.screenH + 0.006 * S, 0.004 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_office_desk_phone',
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