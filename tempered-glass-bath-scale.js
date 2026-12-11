// Asset: tempered_glass_bath_scale | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Commercial tempered-glass smart bath scale with clear deck, under-glass load cells, BIA electrodes, and recessed LED display.

export const meta = {
  id: 'tempered_glass_bath_scale',
  name: 'Tempered Glass Bath Scale',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'placeable_floor', 'digital_readout', 'customizable_colorway'],
  sceneTags: ['bathroom', 'scale', 'glass', 'smart_home', 'wellness', 'ecommerce', 'product'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 28, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Floating UI callout anchor above the center of the tempered glass deck',
    top_stack: 'Center stepping surface of the bath scale for small bathroom props or product badges'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'frosted_arctic',
      options: ['frosted_arctic', 'obsidian_slate', 'champagne_spa']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    platformWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.30,
      max: 0.44,
      step: 0.02
    },
    hasBioElectrodes: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCornerBumpers: {
      type: 'boolean',
      group: 'structure',
      default: false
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Arctic Smart Glass Scale',
      values: { colorway: 'frosted_arctic', accentColor: '', platformWidth: 0.36, hasBioElectrodes: true, hasCornerBumpers: false, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Minimalist Travel Scale',
      values: { colorway: 'frosted_arctic', accentColor: '', platformWidth: 0.30, hasBioElectrodes: false, hasCornerBumpers: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Wide Spa Pro Scale',
      values: { colorway: 'champagne_spa', accentColor: '', platformWidth: 0.44, hasBioElectrodes: true, hasCornerBumpers: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Obsidian Night LED Scale',
      values: { colorway: 'obsidian_slate', accentColor: '#00E5FF', platformWidth: 0.38, hasBioElectrodes: true, hasCornerBumpers: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Rugged Bumper Scale',
      values: { colorway: 'obsidian_slate', accentColor: '#FF9E2C', platformWidth: 0.40, hasBioElectrodes: false, hasCornerBumpers: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'smart_electric_toothbrush',
    'minimalist_soap_dispenser',
    'bamboo_bath_caddy',
    'led_vanity_mirror'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['frosted_arctic', 'obsidian_slate', 'champagne_spa'], 'frosted_arctic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const platformWidth = clamp(options.platformWidth, 0.30, 0.44, 0.36);
  const hasBioElectrodes = options.hasBioElectrodes !== undefined ? Boolean(options.hasBioElectrodes) : true;
  const hasCornerBumpers = options.hasCornerBumpers !== undefined ? Boolean(options.hasCornerBumpers) : false;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.85, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, platformWidth, hasBioElectrodes, hasCornerBumpers, nightMode, scale: scaleVal
  });

  const PALETTES = {
    frosted_arctic: {
      glass: '#CBEAF8', backing: '#EBF1F6', metal: '#C6D0DA',
      chassis: '#353C46', rubber: '#262B33', glow: '#00E5FF'
    },
    obsidian_slate: {
      glass: '#7EA2B8', backing: '#262C36', metal: '#9AA6B4',
      chassis: '#1B1F26', rubber: '#14171D', glow: '#00E5FF'
    },
    champagne_spa: {
      glass: '#E2F0E8', backing: '#F4EDE2', metal: '#D4B47C',
      chassis: '#4A433B', rubber: '#332E29', glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.frosted_arctic;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const S = scaleVal;
  const platW = platformWidth * S;
  const platD = platformWidth * 0.94 * S;
  const footPadH = 0.008 * S;
  const footCollarH = 0.012 * S;
  const chassisH = 0.018 * S;
  const chassisY = 0.021 * S;
  const midFrameH = 0.010 * S;
  const midFrameY = 0.029 * S;
  const backingH = 0.005 * S;
  const backingY = 0.0355 * S;
  const glassH = 0.009 * S;
  const glassY = 0.0425 * S;
  const glassTopY = glassY + glassH * 0.5;
  const dispW = platW * 0.42;
  const dispD = platD * 0.19;
  const dispH = 0.007 * S;
  const dispZ = -platD * 0.28;
  const rFootPad = 0.026 * S;
  const rFootCollar = 0.021 * S;
  const rSensorPuck = 0.028 * S;
  const rEmblem = 0.022 * S;

  const L = strictLayout({
    S, platW, platD, footPadH, footCollarH, chassisH, chassisY,
    midFrameH, midFrameY, backingH, backingY, glassH, glassY, glassTopY,
    dispW, dispD, dispH, dispZ, rFootPad, rFootCollar, rSensorPuck, rEmblem,
    hasBioElectrodes, hasCornerBumpers
  });

  const matGlass = makeMat('mat_scale_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.08,
    metalness: 0.12,
    transparent: true,
    opacity: 0.36,
    side: THREE.FrontSide,
    depthWrite: false,
    hdrClearcoat: 0.95,
    hdrClearcoatRoughness: 0.05
  });
  const matBacking = makeMat('mat_scale_backing', 'primary_surface', {
    color: pal.backing,
    roughness: 0.38,
    metalness: 0.06,
    hdrClearcoat: 0.55,
    hdrClearcoatRoughness: 0.18
  });
  const matMetal = makeMat('mat_scale_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.92,
    microKind: 'metal'
  });
  const matChassis = makeMat('mat_scale_chassis', 'secondary_trim', {
    color: pal.chassis,
    roughness: 0.82,
    metalness: 0.04,
    microKind: 'rubber'
  });
  const matRubber = makeMat('mat_scale_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matLed = makeMat('mat_scale_led', 'emissive_core', {
    color: glowHex,
    roughness: 0.12,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.35,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.35,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matDisplayDecal = makeCanvasDecal('mat_scale_display_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1219';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = '#253142';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 92px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('64.8', w * 0.44, h * 0.46, w * 0.62);

    ctx2d.fillStyle = '#DCE8F5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('kg', w * 0.76, h * 0.52, w * 0.18);

    ctx2d.fillStyle = '#7E95AD';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BMI 21.4  |  FAT 18.2%', w * 0.5, h * 0.82, w - 52);

    ctx2d.fillStyle = glowHex;
    ctx2d.fillRect(28, 24, 34, 16);
    ctx2d.fillRect(62, 28, 6, 8);
    ctx2d.fillStyle = '#DCE8F5';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('BT', w - 28, 34, 48);
  }, {
    width: 512,
    height: 224,
    transparent: false,
    roughness: 0.14,
    metalness: 0.08,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.30,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.30,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.frosted_arctic;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_scale_glass) matByName.mat_scale_glass.color.set(p.glass);
    if (matByName.mat_scale_backing) matByName.mat_scale_backing.color.set(p.backing);
    if (matByName.mat_scale_metal) matByName.mat_scale_metal.color.set(p.metal);
    if (matByName.mat_scale_chassis) matByName.mat_scale_chassis.color.set(p.chassis);
    if (matByName.mat_scale_rubber) matByName.mat_scale_rubber.color.set(p.rubber);
    if (matByName.mat_scale_led) {
      matByName.mat_scale_led.color.set(g);
      setDayEmissive(matByName.mat_scale_led, g, 0.35);
      setNightEmissive(matByName.mat_scale_led, g, 1.45);
    }
    if (matByName.mat_scale_display_decal) {
      setDayEmissive(matByName.mat_scale_display_decal, g, 0.30);
      setNightEmissive(matByName.mat_scale_display_decal, g, 1.35);
    }
  });

  // Primary: Lower chassis, aluminum mid-frame, backing deck, and tempered glass top plate
  const chassisMesh = markNamedPart(makeMesh(
    'scale_chassis_base',
    makeRoundedBox(L.platW - 0.032 * S, L.chassisH, L.platD - 0.032 * S, 0.016 * S, 2, roleProfile.smoothness),
    matChassis
  ));
  chassisMesh.position.set(0, L.chassisY, 0);
  animGroup.add(chassisMesh);

  const midFrameMesh = markNamedPart(makeMesh(
    'scale_mid_frame',
    bakeConvexEdgeHighlight(makeRoundedBox(L.platW - 0.010 * S, L.midFrameH, L.platD - 0.010 * S, 0.018 * S, 2, roleProfile.smoothness)),
    matMetal
  ));
  midFrameMesh.position.set(0, L.midFrameY, 0);
  animGroup.add(midFrameMesh);

  const backingMesh = markNamedPart(makeMesh(
    'scale_backing_deck',
    makeRoundedBox(L.platW - 0.018 * S, L.backingH, L.platD - 0.018 * S, 0.016 * S, 2, roleProfile.smoothness),
    matBacking
  ));
  backingMesh.position.set(0, L.backingY, 0);
  animGroup.add(backingMesh);

  const glassMesh = markNamedPart(makeMesh(
    'scale_glass_deck',
    makeRoundedBox(L.platW, L.glassH, L.platD, 0.022 * S, 3, 2.6),
    matGlass
  ));
  glassMesh.position.set(0, L.glassY, 0);
  animGroup.add(glassMesh);

  // Secondary: 4 corner load-cell feet, rubber pads, and under-glass sensor pucks
  const footPadGeo = makeLatheProfile([
    [0, 0],
    [L.rFootPad * 0.92, 0],
    [L.rFootPad, L.footPadH * 0.45],
    [L.rFootPad * 0.94, L.footPadH],
    [0, L.footPadH]
  ], 14);
  const footCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rFootCollar, 0],
    [L.rFootCollar * 0.88, L.footCollarH],
    [0, L.footCollarH]
  ], 14));
  const sensorPuckGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rSensorPuck, 0],
    [L.rSensorPuck * 0.92, 0.005 * S],
    [0, 0.005 * S]
  ], 16));

  const cornerX = L.platW * 0.34;
  const cornerZ = L.platD * 0.33;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const fx = sx * cornerX;
      const fz = sz * cornerZ;

      const pad = makeMesh(`scale_foot_pad_${tag}`, footPadGeo, matRubber);
      pad.position.set(fx, 0, fz);
      animGroup.add(pad);

      const collar = makeMesh(`scale_foot_collar_${tag}`, footCollarGeo, matMetal);
      collar.position.set(fx, L.footPadH - 0.002 * S, fz);
      animGroup.add(collar);

      const puck = makeMesh(`scale_sensor_puck_${tag}`, sensorPuckGeo, matMetal);
      puck.position.set(fx, L.backingY + L.backingH * 0.5 - 0.001 * S, fz);
      animGroup.add(puck);
    }
  }
  footPadGeo.dispose();
  footCollarGeo.dispose();
  sensorPuckGeo.dispose();

  // Top-mounted recessed LED display island (unobstructed outer face for crisp decal)
  const displayBezel = markNamedPart(makeMesh(
    'scale_display_bezel',
    bakeConvexEdgeHighlight(makeRecessedPanel(L.dispW, L.dispH, L.dispD, 0.009 * S, 0.002 * S, 0.002 * S, { upAxis: '+y' })),
    matChassis
  ));
  displayBezel.position.set(0, L.glassTopY + L.dispH * 0.5 - 0.001 * S, L.dispZ);
  animGroup.add(displayBezel);

  mountSurfaceDecal('scale_display_readout', displayBezel, matDisplayDecal, [L.dispW * 0.84, L.dispD * 0.78], {
    face: '+y',
    surfaceOffset: 0.0042 * S,
    parent: animGroup
  });

  const displayGlowBar = makeMesh(
    'scale_display_glow_bar',
    makeRoundedBox(L.dispW * 0.56, 0.0025 * S, 0.005 * S, 0.001 * S, 1, 2.4),
    matLed,
    false
  );
  displayGlowBar.position.set(0, L.glassTopY + L.dispH + 0.0005 * S, L.dispZ + L.dispD * 0.5 + 0.004 * S);
  animGroup.add(displayGlowBar);

  // Side accent trim inlays on mid-frame
  const sideTrimGeo = makeRoundedBox(0.005 * S, 0.0045 * S, L.platD * 0.46, 0.0015 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const sideTrim = makeMesh(`scale_side_trim_${sx > 0 ? 'l' : 'r'}`, sideTrimGeo, matChassis);
    sideTrim.position.set(sx * (L.platW * 0.5 - 0.004 * S), L.midFrameY, 0);
    animGroup.add(sideTrim);
  }
  sideTrimGeo.dispose();

  // Rear (-Z) service detail: unit switch housing, tactile toggle, USB-C port, status LED
  const rearZ = -(L.platD - 0.032 * S) * 0.5;
  const switchHousing = markNamedPart(makeMesh(
    'scale_rear_switch_housing',
    makeRoundedBox(0.082 * S, 0.011 * S, 0.012 * S, 0.003 * S, 1, 2.5),
    matMetal
  ));
  switchHousing.position.set(-0.045 * S, L.chassisY, rearZ - 0.002 * S);
  animGroup.add(switchHousing);

  const unitSwitch = makeMesh(
    'scale_unit_switch',
    makeRoundedBox(0.018 * S, 0.006 * S, 0.008 * S, 0.002 * S, 1, 2.4),
    matRubber
  );
  unitSwitch.position.set(-0.056 * S, L.chassisY, rearZ - 0.007 * S);
  animGroup.add(unitSwitch);

  const usbcPort = makeMesh(
    'scale_usbc_port',
    makeRecessedPanel(0.022 * S, 0.008 * S, 0.010 * S, 0.003 * S, 0.006 * S, 0.0015 * S, { upAxis: '-z' }),
    matMetal
  );
  usbcPort.position.set(0.052 * S, L.chassisY, rearZ - 0.002 * S);
  animGroup.add(usbcPort);

  const statusLed = makeMesh(
    'scale_status_led',
    new THREE.SphereGeometry(0.0035 * S, 8, 6),
    matLed,
    false
  );
  statusLed.position.set(0.024 * S, L.chassisY, rearZ - 0.006 * S);
  animGroup.add(statusLed);

  // Structure Option 1: Bio-Impedance (BIA) brushed-steel electrode pads + conductive traces + center emblem
  if (L.hasBioElectrodes) {
    const padW = L.platW * 0.34;
    const padD = L.platD * 0.24;
    const padH = 0.004 * S;
    const biaPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(padW, padH, padD, 0.010 * S, 2, 2.5));
    const biaOffX = L.platW * 0.245;
    const biaPositions = [
      ['fl', biaOffX, L.platD * 0.22],
      ['fr', -biaOffX, L.platD * 0.22],
      ['bl', biaOffX, -L.platD * 0.06],
      ['br', -biaOffX, -L.platD * 0.06]
    ];
    for (const [bTag, bx, bz] of biaPositions) {
      const biaPad = markNamedPart(makeMesh(`scale_bia_pad_${bTag}`, biaPadGeo, matMetal));
      biaPad.position.set(bx, L.glassTopY + padH * 0.5 - 0.001 * S, bz);
      animGroup.add(biaPad);
    }
    biaPadGeo.dispose();

    const traceGeo = makeRoundedBox(0.007 * S, 0.003 * S, L.platD * 0.28, 0.002 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
      const trace = makeMesh(`scale_bia_trace_${sx > 0 ? 'l' : 'r'}`, traceGeo, matMetal);
      trace.position.set(sx * (L.platW * 0.095), L.glassTopY + 0.0008 * S, L.platD * 0.08);
      animGroup.add(trace);
    }
    traceGeo.dispose();

    const emblemGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rEmblem, 0],
      [L.rEmblem * 0.86, 0.0045 * S],
      [0, 0.0045 * S]
    ], 16));
    const emblem = markNamedPart(makeMesh('scale_center_emblem', emblemGeo, matMetal));
    emblem.position.set(0, L.glassTopY - 0.001 * S, L.platD * 0.08);
    animGroup.add(emblem);
    emblemGeo.dispose();
  }

  // Structure Option 2: Protective silicone corner bumpers + side grip rails
  if (L.hasCornerBumpers) {
    const bumperGeo = makeRoundedBox(0.044 * S, L.glassH + 0.008 * S, 0.044 * S, 0.012 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const bumper = makeMesh(`scale_bumper_${tag}`, bumperGeo, matRubber);
        bumper.position.set(
          sx * (L.platW * 0.5 - 0.015 * S),
          L.glassY - 0.001 * S,
          sz * (L.platD * 0.5 - 0.015 * S)
        );
        animGroup.add(bumper);
      }
    }
    bumperGeo.dispose();

    const railGeo = makeRoundedBox(0.012 * S, L.glassH + 0.004 * S, L.platD * 0.56, 0.005 * S, 2, 2.4);
    for (const sx of [-1, 1]) {
      const rail = makeMesh(`scale_side_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matRubber);
      rail.position.set(sx * (L.platW * 0.5 + 0.003 * S), L.glassY - 0.001 * S, 0);
      animGroup.add(rail);
    }
    railGeo.dispose();
  }

  // Sockets & Analytical Collider
  addSocket('label_anchor', animGroup, [0, L.glassTopY + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.glassTopY, L.platD * 0.08], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_bath_scale_body',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}