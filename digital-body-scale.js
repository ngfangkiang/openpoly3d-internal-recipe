// Asset: digital_body_scale | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Blueprint: G2 superellipse smart bioimpedance body scale with tempered glass deck,
// recessed 512px OLED display, configurable ITO electrodes, and optional 8-electrode BIA handlebar.

export const meta = {
  id: 'digital_body_scale',
  name: 'Digital Body Scale',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'placeable_floor', 'digital_display', 'customizable_colorway'],
  sceneTags: ['scale', 'body_scale', 'smart_home', 'health', 'fitness', 'electronics', 'ecommerce', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Floating UI callout anchor above the scale for product specs or live weight readout',
    top_stack: 'Top center of the tempered glass platform for small props or demonstration weights'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'arctic_white',
      options: ['arctic_white', 'obsidian_pro', 'champagne_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    platformWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.44,
      min: 0.36,
      max: 0.52,
      step: 0.02
    },
    electrodeLayout: {
      type: 'select',
      group: 'structure',
      default: 'quad_pad',
      options: ['quad_pad', 'dual_strip', 'radial_ring']
    },
    hasBioHandlebar: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      label: 'Arctic Smart BIA Scale',
      values: {
        colorway: 'arctic_white',
        accentColor: '',
        platformWidth: 0.44,
        electrodeLayout: 'quad_pad',
        hasBioHandlebar: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Travel Scale',
      values: {
        colorway: 'arctic_white',
        accentColor: '',
        platformWidth: 0.36,
        electrodeLayout: 'dual_strip',
        hasBioHandlebar: false,
        nightMode: false,
        scale: 0.85
      }
    },
    grand_max: {
      label: 'Pro Clinic 8-Electrode',
      values: {
        colorway: 'obsidian_pro',
        accentColor: '',
        platformWidth: 0.52,
        electrodeLayout: 'radial_ring',
        hasBioHandlebar: true,
        nightMode: false,
        scale: 1.20
      }
    },
    night_or_state: {
      label: 'Night Glow OLED Scale',
      values: {
        colorway: 'obsidian_pro',
        accentColor: '#00E5FF',
        platformWidth: 0.46,
        electrodeLayout: 'quad_pad',
        hasBioHandlebar: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Champagne Strip Scale',
      values: {
        colorway: 'champagne_gold',
        accentColor: '#FF9E2C',
        platformWidth: 0.48,
        electrodeLayout: 'dual_strip',
        hasBioHandlebar: false,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'smart_fitness_watch',
    'portable_massage_gun',
    'smart_water_bottle',
    'bluetooth_earbuds_case'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['arctic_white', 'obsidian_pro', 'champagne_gold'], 'arctic_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const platformWidth = clamp(options.platformWidth, 0.36, 0.52, 0.44);
  const electrodeLayout = pick(options.electrodeLayout, ['quad_pad', 'dual_strip', 'radial_ring'], 'quad_pad');
  const hasBioHandlebar = options.hasBioHandlebar !== undefined ? Boolean(options.hasBioHandlebar) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, platformWidth, electrodeLayout, hasBioHandlebar, nightMode, scale: scaleVal
  });

  const PALETTES = {
    arctic_white:   { body: '#EBF0F5', deck: '#F5F8FC', metal: '#B8C4D0', dark: '#232933', rubber: '#333A45', glass: '#D8EEF8', glow: '#00E5FF' },
    obsidian_pro:   { body: '#252B34', deck: '#191E26', metal: '#8E9AA8', dark: '#11151C', rubber: '#1F242C', glass: '#8FD3F4', glow: '#3FB950' },
    champagne_gold: { body: '#EDE5D8', deck: '#F7F1E8', metal: '#D4A24C', dark: '#2A2522', rubber: '#3B3430', glass: '#F4E8D4', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.arctic_white;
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
  const platD = platW * 0.96;
  const footH = 0.016 * S;
  const chassisH = 0.028 * S;
  const deckH = 0.008 * S;
  const glassH = 0.010 * S;
  const chassisTopY = footH + chassisH;
  const deckTopY = chassisTopY + deckH;
  const glassTopY = deckTopY + glassH;
  const dispW = platW * 0.42;
  const dispD = platD * 0.19;
  const dispZ = platD * 0.30;
  const rFoot = 0.028 * S;
  const rCollar = 0.032 * S;
  const rEmblem = 0.032 * S;

  const L = strictLayout({
    S, platW, platD, footH, chassisH, deckH, glassH,
    chassisTopY, deckTopY, glassTopY, dispW, dispD, dispZ,
    rFoot, rCollar, rEmblem,
    smooth: clamp(roleProfile.smoothness, 2.4, 2.65, 2.6)
  });

  const matBody = makeMat('mat_scale_body', 'primary_surface', {
    color: pal.body, roughness: 0.36, metalness: 0.14, hdrClearcoat: 0.45
  });
  const matDeck = makeMat('mat_scale_deck', 'primary_surface', {
    color: pal.deck, roughness: 0.42, metalness: 0.06
  });
  const matMetal = makeMat('mat_scale_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_scale_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.52, metalness: 0.14
  });
  const matRubber = makeMat('mat_scale_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_scale_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.10, metalness: 0.08,
    transparent: true, opacity: 0.34, depthWrite: false
  });
  const matGlow = makeMat('mat_scale_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matDisplayDecal = makeCanvasDecal('mat_scale_display_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0B1018';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    ctx2d.fillStyle = '#8FA4BC';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('BT  WIFI  BIA', 30, 44, w - 160);

    ctx2d.fillStyle = '#3FB950';
    ctx2d.fillRect(w - 76, 26, 40, 18);
    ctx2d.fillRect(w - 34, 30, 6, 10);

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 116px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('64.8', w * 0.44, h * 0.66, w * 0.64);

    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('kg', w * 0.76, h * 0.63, w * 0.18);

    ctx2d.fillStyle = '#9FB4C8';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('BMI 21.4', 32, h - 28, w * 0.42);
    ctx2d.textAlign = 'right';
    ctx2d.fillText('FAT 18.2%', w - 32, h - 28, w * 0.44);
  }, {
    width: 512,
    height: 256,
    roughness: 0.14,
    metalness: 0.08,
    transparent: false,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.42,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.arctic_white;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_scale_body) matByName.mat_scale_body.color.set(p.body);
    if (matByName.mat_scale_deck) matByName.mat_scale_deck.color.set(p.deck);
    if (matByName.mat_scale_metal) matByName.mat_scale_metal.color.set(p.metal);
    if (matByName.mat_scale_dark) matByName.mat_scale_dark.color.set(p.dark);
    if (matByName.mat_scale_rubber) matByName.mat_scale_rubber.color.set(p.rubber);
    if (matByName.mat_scale_glass) matByName.mat_scale_glass.color.set(p.glass);
    if (matByName.mat_scale_glow) {
      matByName.mat_scale_glow.color.set(gHex);
      setDayEmissive(matByName.mat_scale_glow, gHex, 0.35);
      setNightEmissive(matByName.mat_scale_glow, gHex, 1.45);
    }
    if (matByName.mat_scale_display_decal) {
      setDayEmissive(matByName.mat_scale_display_decal, gHex, 0.42);
      setNightEmissive(matByName.mat_scale_display_decal, gHex, 1.40);
    }
  });

  // 1. Primary Unibody Chassis, Perimeter Trim, Sub-Deck & Tempered Glass Top
  const chassisGeo = makeRoundedBox(L.platW, L.chassisH, L.platD, 0.048 * S, 3, L.smooth, 1.03);
  const chassisMesh = markNamedPart(makeMesh('scale_chassis_base', chassisGeo, matBody));
  chassisMesh.position.set(0, L.footH + L.chassisH * 0.5, 0);
  animGroup.add(chassisMesh);
  chassisGeo.dispose();

  const rimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.platW + 0.008 * S, 0.009 * S, L.platD + 0.008 * S, 0.050 * S, 3, L.smooth));
  const rimMesh = markNamedPart(makeMesh('scale_rim_bezel', rimGeo, matMetal));
  rimMesh.position.set(0, L.chassisTopY - 0.005 * S, 0);
  animGroup.add(rimMesh);
  rimGeo.dispose();

  const deckGeo = makeRoundedBox(L.platW - 0.018 * S, L.deckH, L.platD - 0.018 * S, 0.042 * S, 3, L.smooth);
  const deckMesh = markNamedPart(makeMesh('scale_inner_deck', deckGeo, matDeck));
  deckMesh.position.set(0, L.chassisTopY + L.deckH * 0.5, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const glassGeo = makeRoundedBox(L.platW - 0.010 * S, L.glassH, L.platD - 0.010 * S, 0.044 * S, 3, L.smooth);
  const glassMesh = markNamedPart(makeMesh('scale_glass_plate', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.deckTopY + L.glassH * 0.5, 0);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // 2. Four Load-Cell Anti-Slip Leveling Feet & Brushed Collars
  const footPodGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 0.88, 0], [L.rFoot, 0.005 * S], [L.rFoot * 0.94, L.footH + 0.004 * S], [0, L.footH + 0.004 * S]
  ], 14);
  const footCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.footH * 0.52], [L.rCollar, L.footH * 0.52], [L.rCollar * 0.96, L.footH + 0.006 * S], [0, L.footH + 0.006 * S]
  ], 14));
  const footOffX = L.platW * 0.34;
  const footOffZ = L.platD * 0.33;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const footPod = makeMesh(`scale_foot_pod_${tag}`, footPodGeo, matRubber);
      footPod.position.set(sx * footOffX, 0, sz * footOffZ);
      const collar = makeMesh(`scale_foot_collar_${tag}`, footCollarGeo, matMetal);
      collar.position.set(sx * footOffX, 0, sz * footOffZ);
      animGroup.add(footPod, collar);
    }
  }
  footPodGeo.dispose();
  footCollarGeo.dispose();

  // 3. Recessed OLED Display Housing, 512px Screen & Localized Status LED Bar
  const dispBezelGeo = makeRecessedPanel(L.dispW, 0.010 * S, L.dispD, 0.010 * S, 0.004 * S, 0.003 * S, { upAxis: '+y' });
  const dispBezel = markNamedPart(makeMesh('scale_display_bezel', dispBezelGeo, matDark));
  dispBezel.position.set(0, L.glassTopY + 0.002 * S, L.dispZ);
  animGroup.add(dispBezel);
  dispBezelGeo.dispose();

  mountSurfaceDecal('scale_display_screen', dispBezel, matDisplayDecal, [L.dispW * 0.84, L.dispD * 0.76], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const statusBarGeo = makeRoundedBox(L.dispW * 0.56, 0.0045 * S, 0.009 * S, 0.002 * S, 1, 2.5);
  const statusBar = markNamedPart(makeMesh('scale_status_bar', statusBarGeo, matGlow, false));
  statusBar.position.set(0, L.glassTopY + 0.004 * S, L.dispZ + L.dispD * 0.5 + 0.014 * S);
  animGroup.add(statusBar);
  statusBarGeo.dispose();

  // 4. Center Bio-Sensor Medallion & Configurable ITO Electrode Layouts
  const emblemGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rEmblem, 0], [L.rEmblem * 0.94, 0.0055 * S], [L.rEmblem * 0.60, 0.0065 * S], [0, 0.0065 * S]
  ], 18));
  const emblemMesh = markNamedPart(makeMesh('scale_center_emblem', emblemGeo, matMetal));
  emblemMesh.position.set(0, L.glassTopY - 0.001 * S, -L.platD * 0.05);
  animGroup.add(emblemMesh);
  emblemGeo.dispose();

  const elecCenterZ = -L.platD * 0.05;
  if (electrodeLayout === 'quad_pad') {
    const padW = L.platW * 0.30;
    const padD = L.platD * 0.21;
    const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(padW, 0.006 * S, padD, 0.018 * S, 2, 2.5));
    const traceGeo = makeRoundedBox(0.010 * S, 0.0035 * S, L.platD * 0.14, 0.002 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const pad = makeMesh(`scale_electrode_pad_${tag}`, padGeo, matMetal);
        pad.position.set(sx * (L.platW * 0.25), L.glassTopY + 0.002 * S, elecCenterZ + sz * (L.platD * 0.17));
        animGroup.add(pad);

        const trace = makeMesh(`scale_sensor_trace_${tag}`, traceGeo, matMetal);
        trace.position.set(sx * (L.platW * 0.10), L.glassTopY + 0.001 * S, elecCenterZ + sz * (L.platD * 0.07));
        trace.rotation.y = sx * sz * -0.78;
        animGroup.add(trace);
      }
    }
    padGeo.dispose();
    traceGeo.dispose();
  } else if (electrodeLayout === 'dual_strip') {
    const stripW = L.platW * 0.20;
    const stripD = L.platD * 0.54;
    const stripGeo = bakeConvexEdgeHighlight(makeRoundedBox(stripW, 0.006 * S, stripD, 0.022 * S, 2, 2.5));
    const ribGeo = makeRoundedBox(stripW * 0.72, 0.003 * S, 0.012 * S, 0.002 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const strip = makeMesh(`scale_electrode_strip_${sideTag}`, stripGeo, matMetal);
      strip.position.set(sx * (L.platW * 0.28), L.glassTopY + 0.002 * S, elecCenterZ);
      animGroup.add(strip);

      for (const [rIdx, rz] of [[-0.14, 'b'], [0.14, 'f']]) {
        const rib = makeMesh(`scale_strip_rib_${sideTag}_${rz}`, ribGeo, matDark);
        rib.position.set(sx * (L.platW * 0.28), L.glassTopY + 0.0055 * S, elecCenterZ + rIdx * L.platD);
        animGroup.add(rib);
      }
    }
    stripGeo.dispose();
    ribGeo.dispose();
  } else {
    const rRingOuter = L.platW * 0.32;
    const rRingInner = L.platW * 0.19;
    const outerRingGeo = new THREE.TorusGeometry(rRingOuter, 0.012 * S, 8, 32);
    const outerRing = makeMesh('scale_electrode_ring_outer', outerRingGeo, matMetal);
    outerRing.rotation.x = Math.PI * 0.5;
    outerRing.scale.set(1, 1, 0.35);
    outerRing.position.set(0, L.glassTopY + 0.0025 * S, elecCenterZ);
    const innerRingGeo = new THREE.TorusGeometry(rRingInner, 0.009 * S, 8, 28);
    const innerRing = makeMesh('scale_electrode_ring_inner', innerRingGeo, matMetal);
    innerRing.rotation.x = Math.PI * 0.5;
    innerRing.scale.set(1, 1, 0.35);
    innerRing.position.set(0, L.glassTopY + 0.0025 * S, elecCenterZ);
    animGroup.add(outerRing, innerRing);
    outerRingGeo.dispose();
    innerRingGeo.dispose();

    const spokeGeo = makeRoundedBox(0.012 * S, 0.0045 * S, rRingOuter - L.rEmblem, 0.002 * S, 1, 2.4);
    for (const [idx, ang] of [0.785, 2.356, 3.927, 5.498].entries()) {
      const spoke = makeMesh(`scale_ring_spoke_${idx + 1}`, spokeGeo, matMetal);
      const midR = (rRingOuter + L.rEmblem) * 0.5;
      spoke.position.set(Math.sin(ang) * midR, L.glassTopY + 0.002 * S, elecCenterZ + Math.cos(ang) * midR);
      spoke.rotation.y = ang;
      animGroup.add(spoke);
    }
    spokeGeo.dispose();
  }

  // 5. Rear I/O, Tactile Unit Button, Side Grip Inserts & Underside Battery Cover
  const usbcBayGeo = makeRecessedPanel(0.044 * S, 0.014 * S, 0.014 * S, 0.004 * S, 0.008 * S, 0.002 * S, { upAxis: '-z' });
  const usbcBay = markNamedPart(makeMesh('scale_usbc_bay', usbcBayGeo, matDark));
  usbcBay.position.set(0.055 * S, L.footH + L.chassisH * 0.46, -L.platD * 0.5 + 0.002 * S);
  animGroup.add(usbcBay);
  usbcBayGeo.dispose();

  const usbcTongueGeo = makeRoundedBox(0.016 * S, 0.004 * S, 0.010 * S, 0.001 * S, 1, 2.4);
  const usbcTongue = makeMesh('scale_usbc_tongue', usbcTongueGeo, matMetal);
  usbcTongue.position.set(0.055 * S, L.footH + L.chassisH * 0.46, -L.platD * 0.5 + 0.002 * S);
  animGroup.add(usbcTongue);
  usbcTongueGeo.dispose();

  const unitBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.010 * S, 0.010 * S, 0.003 * S, 1, 2.5));
  const unitBtn = markNamedPart(makeMesh('scale_unit_button', unitBtnGeo, matMetal));
  unitBtn.position.set(-0.055 * S, L.footH + L.chassisH * 0.46, -L.platD * 0.5 - 0.002 * S);
  animGroup.add(unitBtn);
  unitBtnGeo.dispose();

  const bumperGeo = makeRoundedBox(0.064 * S, 0.011 * S, 0.010 * S, 0.003 * S, 1, 2.5);
  const sideGripGeo = makeRoundedBox(0.010 * S, 0.012 * S, L.platD * 0.34, 0.003 * S, 1, 2.5);
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const bumper = makeMesh(`scale_rear_bumper_${tag}`, bumperGeo, matRubber);
    bumper.position.set(sx * (L.platW * 0.29), L.footH + L.chassisH * 0.44, -L.platD * 0.5 - 0.001 * S);
    const sideGrip = makeMesh(`scale_side_grip_${tag}`, sideGripGeo, matRubber);
    sideGrip.position.set(sx * (L.platW * 0.5 + 0.001 * S), L.footH + L.chassisH * 0.44, 0);
    animGroup.add(bumper, sideGrip);
  }
  bumperGeo.dispose();
  sideGripGeo.dispose();

  const battCoverGeo = makeRoundedBox(L.platW * 0.30, 0.006 * S, L.platD * 0.22, 0.010 * S, 1, 2.5);
  const battCover = makeMesh('scale_battery_cover', battCoverGeo, matDark);
  battCover.position.set(0, L.footH - 0.001 * S, -L.platD * 0.14);
  animGroup.add(battCover);
  battCoverGeo.dispose();

  // 6. Optional 8-Electrode Retractable BIA Hand-Grip Handlebar & Magnetic Dock
  let topClearY = L.glassTopY;
  if (hasBioHandlebar) {
    const dockW = L.platW * 0.68;
    const dockH = 0.024 * S;
    const dockD = 0.044 * S;
    const dockZ = -L.platD * 0.47;

    const dockGeo = makeRoundedBox(dockW, dockH, dockD, 0.010 * S, 2, L.smooth);
    const dockMesh = markNamedPart(makeMesh('scale_dock_cradle', dockGeo, matDark));
    dockMesh.position.set(0, L.glassTopY + dockH * 0.36, dockZ);
    animGroup.add(dockMesh);
    dockGeo.dispose();

    const forkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.028 * S, 0.032 * S, 0.006 * S, 2, L.smooth));
    for (const sx of [-1, 1]) {
      const fork = makeMesh(`scale_dock_fork_${sx > 0 ? 'l' : 'r'}`, forkGeo, matMetal);
      fork.position.set(sx * (dockW * 0.36), L.glassTopY + 0.022 * S, dockZ);
      animGroup.add(fork);
    }
    forkGeo.dispose();

    const barW = L.platW * 0.78;
    const barY = L.glassTopY + 0.036 * S;
    const barCoreGeo = makeRoundedBox(barW, 0.024 * S, 0.030 * S, 0.011 * S, 2, L.smooth);
    const barCore = markNamedPart(makeMesh('scale_handlebar_core', barCoreGeo, matBody));
    barCore.position.set(0, barY, dockZ);
    animGroup.add(barCore);
    barCoreGeo.dispose();

    const gripElecGeo = bakeConvexEdgeHighlight(makeRoundedBox(barW * 0.24, 0.0265 * S, 0.0325 * S, 0.011 * S, 2, L.smooth));
    const capGeo = makeRoundedBox(0.018 * S, 0.0245 * S, 0.0305 * S, 0.008 * S, 2, L.smooth);
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const gripElec = makeMesh(`scale_grip_elec_${tag}`, gripElecGeo, matMetal);
      gripElec.position.set(sx * (barW * 0.28), barY, dockZ);
      const endCap = makeMesh(`scale_handle_cap_${tag}`, capGeo, matRubber);
      endCap.position.set(sx * (barW * 0.48), barY, dockZ);
      animGroup.add(gripElec, endCap);
    }
    gripElecGeo.dispose();
    capGeo.dispose();

    const handleLedGeo = makeRoundedBox(barW * 0.16, 0.004 * S, 0.008 * S, 0.002 * S, 1, 2.4);
    const handleLed = makeMesh('scale_handle_led', handleLedGeo, matGlow, false);
    handleLed.position.set(0, barY + 0.0125 * S, dockZ + 0.002 * S);
    animGroup.add(handleLed);
    handleLedGeo.dispose();

    const tetherGeo = makeTaperedTube([
      [0, barY - 0.008 * S, dockZ - 0.008 * S],
      [0, barY - 0.016 * S, dockZ - 0.026 * S],
      [0, L.chassisTopY - 0.006 * S, dockZ - 0.024 * S],
      [0, L.chassisTopY - 0.010 * S, dockZ + 0.002 * S]
    ], 0.0045 * S, 12, 8, { profile: 'round' });
    const tetherMesh = makeMesh('scale_tether_cable', tetherGeo, matRubber);
    animGroup.add(tetherMesh);
    tetherGeo.dispose();

    topClearY = barY + 0.018 * S;
  }

  // 7. Standard Sockets & Analytical Physics Collider
  addSocket('label_anchor', animGroup, [0, topClearY + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.glassTopY + 0.003 * S, elecCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_scale_main',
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