// Asset: flat_metal_fuel_canister | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Flat stamped-steel 20L jerrycan with X-rib embossing, triple-bar handle, hinged cam-lock cap, and optional spout/bumper rig.

export const meta = {
  id: 'flat_metal_fuel_canister',
  name: 'Flat Metal Fuel Canister',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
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
  affordances: ['placeable_floor', 'openable_container', 'hazard_explosive', 'customizable_colorway'],
  sceneTags: ['fuel', 'canister', 'jerrycan', 'metal', 'industrial', 'hazard', 'prop', 'survival'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Filler neck bore for pouring VFX, funnel attachment, or fuel status indicator',
    top_stack: 'Top carry-handle deck for stacking small tools or clipping tags',
    slot_1: 'Top of hinged cam-lock cap for hazard beacon or lock seal'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hazard_red',
      options: ['hazard_red', 'military_olive', 'industrial_yellow', 'desert_tan']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    canisterHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.46,
      max: 0.68,
      step: 0.02
    },
    hasPourSpout: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasRollBumper: {
      type: 'boolean',
      group: 'structure',
      default: false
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
      label: 'Hazard Red Jerrycan',
      values: {
        colorway: 'hazard_red',
        accentColor: '',
        canisterHeight: 0.56,
        hasPourSpout: true,
        hasRollBumper: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Olive Reserve',
      values: {
        colorway: 'military_olive',
        accentColor: '',
        canisterHeight: 0.46,
        hasPourSpout: false,
        hasRollBumper: false,
        openAmount: 0.0,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Heavy Armored Industrial Can',
      values: {
        colorway: 'industrial_yellow',
        accentColor: '',
        canisterHeight: 0.68,
        hasPourSpout: true,
        hasRollBumper: true,
        openAmount: 0.5,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Night Refuel Alert',
      values: {
        colorway: 'hazard_red',
        accentColor: '#FF9E2C',
        canisterHeight: 0.58,
        hasPourSpout: true,
        hasRollBumper: true,
        openAmount: 0.7,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Desert Armored Stash Can',
      values: {
        colorway: 'desert_tan',
        accentColor: '#00E5FF',
        canisterHeight: 0.52,
        hasPourSpout: false,
        hasRollBumper: true,
        openAmount: 0.2,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'steel_oil_drum',
    'industrial_hazard_crate',
    'portable_work_floodlight',
    'heavy_tool_chest'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hazard_red', 'military_olive', 'industrial_yellow', 'desert_tan'], 'hazard_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const canisterHeight = clamp(options.canisterHeight, 0.46, 0.68, 0.56);
  const hasPourSpout = options.hasPourSpout !== undefined ? Boolean(options.hasPourSpout) : true;
  const hasRollBumper = options.hasRollBumper !== undefined ? Boolean(options.hasRollBumper) : false;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, canisterHeight, hasPourSpout, hasRollBumper, openAmount, nightMode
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
    hazard_red:        { body: '#C6362F', trim: '#2B3038', steel: '#B4BFC9', brass: '#D4A24C', glow: '#FF9E2C' },
    military_olive:    { body: '#4F5D3F', trim: '#282C26', steel: '#9BA6AE', brass: '#C89B42', glow: '#3FB950' },
    industrial_yellow: { body: '#D99B26', trim: '#2C313A', steel: '#B8C4D0', brass: '#B68938', glow: '#FF5232' },
    desert_tan:        { body: '#C4A77D', trim: '#3A342E', steel: '#A8B1B8', brass: '#D4A24C', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.hazard_red;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = canisterHeight / 0.56;
  const skidH = 0.018 * S;
  const bodyW = 0.40 * S;
  const halfW = bodyW * 0.5;
  const bodyH = 0.45 * S;
  const bodyD = 0.175 * S;
  const halfD = bodyD * 0.5;
  const spoutShoulderY = bodyH * 0.79;
  const shoulderStartX = halfW * 0.22;
  const handleH = 0.084 * S;
  const handleMinX = -halfW * 0.82;
  const handleMaxX = shoulderStartX - 0.016 * S;
  const handleCenterX = (handleMinX + handleMaxX) * 0.5;
  const handleSpanW = handleMaxX - handleMinX;
  const neckX = halfW * 0.62;
  const tShoulder = (neckX - shoulderStartX) / (halfW - shoulderStartX);
  const shoulderYAtNeck = skidH + bodyH + tShoulder * (spoutShoulderY - bodyH);
  const rNeck = 0.030 * S;
  const neckH = 0.056 * S;
  const neckTopY = shoulderYAtNeck + neckH - 0.014 * S;
  const rBar = 0.011 * S;
  const rGauge = 0.036 * S;

  const L = strictLayout({
    S, skidH, bodyW, halfW, bodyH, bodyD, halfD,
    spoutShoulderY, shoulderStartX, handleH,
    handleMinX, handleMaxX, handleCenterX, handleSpanW,
    neckX, shoulderYAtNeck, rNeck, neckH, neckTopY, rBar, rGauge,
    hasPourSpout, hasRollBumper
  });

  const matBody = makeMat('mat_canister_body', 'primary_surface', {
    color: pal.body,
    roughness: 0.38,
    metalness: 0.42,
    hdrMetalness: 0.72,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_canister_rubber', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matGrip = makeMat('mat_canister_grip', 'secondary_trim', {
    color: pal.trim,
    roughness: 0.82,
    metalness: 0.03,
    microTexture: true,
    microKind: 'knurled_grip'
  });
  const matSteel = makeMat('mat_canister_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_canister_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matBore = makeMat('mat_canister_bore', 'secondary_trim', {
    color: '#171A1F',
    roughness: 0.92,
    metalness: 0.04
  });
  const matGlass = makeMat('mat_canister_glass', 'glass_clear', {
    color: '#AEE4FA',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_canister_led', 'emissive_core', {
    color: glowHex,
    roughness: 0.16,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hazard_red;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_canister_body) matByName.mat_canister_body.color.set(p.body);
    if (matByName.mat_canister_rubber) matByName.mat_canister_rubber.color.set(p.trim);
    if (matByName.mat_canister_grip) matByName.mat_canister_grip.color.set(p.trim);
    if (matByName.mat_canister_steel) matByName.mat_canister_steel.color.set(p.steel);
    if (matByName.mat_canister_brass) matByName.mat_canister_brass.color.set(p.brass);
    if (matByName.mat_canister_led) {
      matByName.mat_canister_led.color.set(gHex);
      setDayEmissive(matByName.mat_canister_led, gHex, 0.18);
      setNightEmissive(matByName.mat_canister_led, gHex, 1.45);
    }
  });

  const bodyProfile = [
    [-L.halfW, 0],
    [L.halfW, 0],
    [L.halfW, L.spoutShoulderY],
    [L.shoulderStartX, L.bodyH],
    [-L.halfW, L.bodyH]
  ];
  const bodyGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    bodyProfile,
    L.bodyD - 0.028 * S,
    0.014 * S,
    { axis: 'z', cornerRadius: 0.024 * S, cornerSegments: 4, bevelDepth: 0.014 * S, bevelSegments: 2, smoothBevel: true }
  ));
  const bodyMesh = markNamedPart(makeMesh('canister_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.skidH, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const seamPad = 0.008 * S;
  const seamProfile = [
    [-L.halfW - seamPad, -0.002 * S],
    [L.halfW + seamPad, -0.002 * S],
    [L.halfW + seamPad, L.spoutShoulderY + seamPad * 0.6],
    [L.shoulderStartX + seamPad * 0.4, L.bodyH + seamPad],
    [-L.halfW - seamPad, L.bodyH + seamPad]
  ];
  const seamGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    seamProfile,
    0.012 * S,
    0.003 * S,
    { axis: 'z', cornerRadius: 0.026 * S, cornerSegments: 4, bevelDepth: 0.003 * S, bevelSegments: 1 }
  ));
  const seamMesh = markNamedPart(makeMesh('canister_seam_flange', seamGeo, matBody));
  seamMesh.position.set(0, L.skidH, 0);
  animGroup.add(seamMesh);
  seamGeo.dispose();

  const skidGeo = makeRoundedBox(L.bodyW * 0.88, L.skidH + 0.008 * S, 0.036 * S, 0.006 * S, 2, 2.4);
  for (const sz of [-1, 1]) {
    const skid = makeMesh(`canister_skid_${sz > 0 ? 'f' : 'b'}`, skidGeo, matTrim);
    skid.position.set(0, (L.skidH + 0.008 * S) * 0.5, sz * (L.halfD - 0.034 * S));
    animGroup.add(skid);
  }
  skidGeo.dispose();

  const crossSkidGeo = makeRoundedBox(0.034 * S, L.skidH + 0.006 * S, L.bodyD * 0.72, 0.005 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    const cSkid = makeMesh(`canister_skid_cross_${sx > 0 ? 'r' : 'l'}`, crossSkidGeo, matTrim);
    cSkid.position.set(sx * L.halfW * 0.62, (L.skidH + 0.006 * S) * 0.5, 0);
    animGroup.add(cSkid);
  }
  crossSkidGeo.dispose();

  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.245 * S, 0.026 * S, 0.016 * S, 0.006 * S, 2, 2.35));
  const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.068 * S, 0.022 * S, 0.010 * S, 2, 2.35));
  const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  const ribCenterY = L.skidH + L.bodyH * 0.55;

  for (const sz of [-1, 1]) {
    const sideTag = sz > 0 ? 'f' : 'b';
    for (const [rIdx, ang] of [[1, 0.62], [2, -0.62]]) {
      const rib = makeMesh(`canister_x_rib_${sideTag}_${rIdx}`, ribGeo, matBody);
      rib.position.set(0, ribCenterY, sz * (L.halfD + 0.002 * S));
      rib.rotation.z = ang;
      animGroup.add(rib);
    }

    const boss = markNamedPart(makeMesh(`canister_x_boss_${sideTag}`, bossGeo, matBody));
    boss.position.set(0, ribCenterY, sz * (L.halfD + 0.004 * S));
    animGroup.add(boss);

    for (const sx of [-1, 1]) {
      const riv = makeMesh(`canister_rivet_${sideTag}_${sx > 0 ? 'r' : 'l'}`, rivetGeo, matSteel);
      riv.position.set(sx * (L.halfW - 0.036 * S), L.skidH + L.bodyH * 0.14, sz * (L.halfD + 0.003 * S));
      animGroup.add(riv);
    }
  }
  ribGeo.dispose();
  bossGeo.dispose();
  rivetGeo.dispose();

  const matFrontDecal = makeCanvasDecal('mat_canister_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1D2128';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.fillRect(0, 0, w, 22);
    ctx2d.fillRect(0, h - 22, w, 22);
    ctx2d.fillStyle = '#1D2128';
    for (let x = -24; x < w + 24; x += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 18, 0);
      ctx2d.lineTo(x + 6, 22);
      ctx2d.lineTo(x - 12, 22);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.moveTo(x, h - 22);
      ctx2d.lineTo(x + 18, h - 22);
      ctx2d.lineTo(x + 6, h);
      ctx2d.lineTo(x - 12, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#E63946';
    ctx2d.beginPath();
    ctx2d.moveTo(76, 46);
    ctx2d.lineTo(124, 94);
    ctx2d.lineTo(76, 142);
    ctx2d.lineTo(28, 94);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 5;
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    ctx2d.moveTo(76, 66);
    ctx2d.quadraticCurveTo(92, 92, 76, 120);
    ctx2d.quadraticCurveTo(60, 92, 76, 66);
    ctx2d.fill();
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FLAMMABLE', 148, 78, w - 172);
    ctx2d.fillStyle = '#F2B83B';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('FUEL · 20L / 5.3 GAL', 148, 122, w - 172);
  }, { width: 512, height: 192, roughness: 0.42, metalness: 0.15 });

  mountSurfaceDecal('canister_front_stencil', bodyMesh, matFrontDecal, [0.22 * S, 0.082 * S], {
    face: '+z',
    offsetUV: [0, -0.135 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const matBackDecal = makeCanvasDecal('mat_canister_back_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#232830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 40px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('UN 1203 · GASOLINE', w * 0.5, 68, w - 48);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('KEEP AWAY FROM OPEN FLAME', w * 0.5, 118, w - 48);
    ctx2d.fillStyle = '#B8C4D0';
    for (let i = 0; i < 18; i++) {
      const bw = (i % 3 === 0) ? 8 : 4;
      ctx2d.fillRect(88 + i * 19, 146, bw, 24);
    }
  }, { width: 512, height: 192, roughness: 0.46, metalness: 0.12 });

  mountSurfaceDecal('canister_back_stencil', bodyMesh, matBackDecal, [0.22 * S, 0.082 * S], {
    face: '-z',
    offsetUV: [0, -0.135 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const ledBezelGeo = makeRoundedBox(0.072 * S, 0.022 * S, 0.014 * S, 0.004 * S, 1, 2.5);
  const ledBezel = markNamedPart(makeMesh('canister_led_bezel', ledBezelGeo, matTrim));
  ledBezel.position.set(-L.halfW * 0.52, L.skidH + L.bodyH - 0.044 * S, L.halfD + 0.003 * S);
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledBarGeo = makeRoundedBox(0.056 * S, 0.009 * S, 0.008 * S, 0.003 * S, 1, 2.2);
  const ledBar = markNamedPart(makeMesh('canister_led_strip', ledBarGeo, matGlow, false));
  ledBar.position.set(-L.halfW * 0.52, L.skidH + L.bodyH - 0.044 * S, L.halfD + 0.009 * S);
  animGroup.add(ledBar);
  ledBarGeo.dispose();

  const handleGroupY = L.skidH + L.bodyH;
  const stanchionGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, L.handleH + 0.014 * S, L.bodyD * 0.76, 0.006 * S, 2, 2.4));
  for (const [sIdx, sx] of [[1, L.handleMinX + 0.012 * S], [2, L.handleMaxX - 0.012 * S]]) {
    const post = markNamedPart(makeMesh(`canister_handle_post_${sIdx}`, stanchionGeo, matBody));
    post.position.set(sx, handleGroupY + (L.handleH - 0.014 * S) * 0.5, 0);
    animGroup.add(post);
  }
  stanchionGeo.dispose();

  const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.handleSpanW + 0.014 * S, L.rBar * 2.0, L.rBar * 2.0, L.rBar * 0.82, 2, 2.2));
  for (const [bIdx, bz] of [[1, -0.046 * S], [2, 0], [3, 0.046 * S]]) {
    const bar = markNamedPart(makeMesh(`canister_handle_bar_${bIdx}`, barGeo, matBody));
    bar.position.set(L.handleCenterX, handleGroupY + L.handleH - L.rBar, bz);
    animGroup.add(bar);
  }
  barGeo.dispose();

  const gripGeo = makeRoundedBox(L.handleSpanW * 0.52, L.rBar * 2.55, L.rBar * 2.55, L.rBar * 0.85, 2, 2.3);
  const gripMesh = markNamedPart(makeMesh('canister_handle_grip', gripGeo, matGrip));
  gripMesh.position.set(L.handleCenterX, handleGroupY + L.handleH - L.rBar, 0);
  animGroup.add(gripMesh);
  gripGeo.dispose();

  const neckGeo = makeLatheProfile([
    [0, 0],
    [L.rNeck * 1.18, 0],
    [L.rNeck * 1.18, 0.014 * S],
    [L.rNeck, 0.018 * S],
    [L.rNeck, L.neckH - 0.008 * S],
    [L.rNeck * 1.12, L.neckH - 0.005 * S],
    [L.rNeck * 1.12, L.neckH],
    [0, L.neckH]
  ], 18);
  const neckMesh = markNamedPart(makeMesh('canister_filler_neck', neckGeo, matSteel));
  neckMesh.position.set(L.neckX, L.shoulderYAtNeck - 0.014 * S, 0);
  animGroup.add(neckMesh);
  neckGeo.dispose();

  const boreGeo = makeLatheProfile([
    [0, 0],
    [L.rNeck * 0.78, 0],
    [L.rNeck * 0.78, 0.005 * S],
    [0, 0.005 * S]
  ], 16);
  const boreMesh = makeMesh('canister_neck_bore', boreGeo, matBore, false);
  boreMesh.position.set(L.neckX, L.neckTopY - 0.002 * S, 0);
  animGroup.add(boreMesh);
  boreGeo.dispose();

  const latchLugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.024 * S, 0.018 * S, 0.004 * S, 1, 2.5));
  const latchLug = makeMesh('canister_latch_lug', latchLugGeo, matSteel);
  latchLug.position.set(L.neckX, L.neckTopY - 0.018 * S, L.rNeck + 0.006 * S);
  animGroup.add(latchLug);
  latchLugGeo.dispose();

  const hingePinZ = -L.rNeck * 0.96;
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.neckX, L.neckTopY, hingePinZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.65, 0, 0] });

  const knuckleGeo = makeRoundedBox(0.036 * S, 0.016 * S, 0.018 * S, 0.005 * S, 1, 2.4);
  const knuckle = makeMesh('canister_cap_hinge', knuckleGeo, matSteel);
  knuckle.position.set(0, 0, 0);
  lidOffset.add(knuckle);
  knuckleGeo.dispose();

  const capGeo = makeLatheProfile([
    [0, 0],
    [L.rNeck * 1.18, 0],
    [L.rNeck * 1.18, 0.012 * S],
    [L.rNeck * 1.04, 0.020 * S],
    [L.rNeck * 0.65, 0.024 * S],
    [0, 0.025 * S]
  ], 18);
  const capMesh = markNamedPart(makeMesh('canister_cam_cap', capGeo, matSteel));
  capMesh.position.set(0, 0.002 * S, -hingePinZ);
  lidOffset.add(capMesh);
  capGeo.dispose();

  const gasketGeo = makeLatheProfile([
    [0, 0],
    [L.rNeck * 0.96, 0],
    [L.rNeck * 0.96, 0.005 * S],
    [0, 0.005 * S]
  ], 16);
  const gasketMesh = makeMesh('canister_cap_gasket', gasketGeo, matTrim, false);
  gasketMesh.position.set(0, -0.001 * S, -hingePinZ);
  lidOffset.add(gasketMesh);
  gasketGeo.dispose();

  const bailPts = [
    [-0.018 * S, 0.012 * S, -hingePinZ + L.rNeck * 0.92],
    [-0.022 * S, 0.004 * S, -hingePinZ + L.rNeck * 1.38],
    [0, -0.018 * S, -hingePinZ + L.rNeck * 1.48],
    [0.022 * S, 0.004 * S, -hingePinZ + L.rNeck * 1.38],
    [0.018 * S, 0.012 * S, -hingePinZ + L.rNeck * 0.92]
  ];
  const bailGeo = makeTaperedTube(bailPts, 0.0045 * S, 14, 8, { capEnds: true });
  const bailMesh = markNamedPart(makeMesh('canister_cam_bail', bailGeo, matSteel));
  lidOffset.add(bailMesh);
  bailGeo.dispose();

  const cotterGeo = makeRoundedBox(0.028 * S, 0.008 * S, 0.008 * S, 0.003 * S, 1, 2.2);
  const cotterPin = makeMesh('canister_safety_pin', cotterGeo, matBrass);
  cotterPin.position.set(0, 0.006 * S, -hingePinZ + L.rNeck * 1.24);
  lidOffset.add(cotterPin);
  cotterGeo.dispose();

  if (L.hasPourSpout) {
    const spoutX = -L.halfW - 0.024 * S;
    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.022 * S, 0.036 * S, 0.005 * S, 1, 2.4));
    for (const [cIdx, cy] of [[1, L.skidH + L.bodyH * 0.30], [2, L.skidH + L.bodyH * 0.70]]) {
      const clip = makeMesh(`canister_spout_clip_${cIdx}`, clipGeo, matBrass);
      clip.position.set(-L.halfW - 0.010 * S, cy, 0);
      animGroup.add(clip);
    }
    clipGeo.dispose();

    const spoutPts = [
      [spoutX, L.skidH + L.bodyH * 0.16, 0],
      [spoutX, L.skidH + L.bodyH * 0.56, 0],
      [spoutX - 0.008 * S, L.skidH + L.bodyH * 0.80, 0.012 * S],
      [spoutX - 0.026 * S, L.skidH + L.bodyH * 0.92, 0.032 * S]
    ];
    const spoutGeo = makeTaperedTube(spoutPts, [0.018 * S, 0.015 * S, 0.013 * S, 0.011 * S], 16, 10, { capEnds: true });
    const spoutMesh = markNamedPart(makeMesh('canister_pour_spout', spoutGeo, matSteel));
    animGroup.add(spoutMesh);
    spoutGeo.dispose();

    const spoutCollarGeo = makeLatheProfile([
      [0, 0],
      [0.024 * S, 0],
      [0.024 * S, 0.022 * S],
      [0.019 * S, 0.026 * S],
      [0, 0.026 * S]
    ], 14);
    const spoutCollar = makeMesh('canister_spout_collar', spoutCollarGeo, matBrass);
    spoutCollar.position.set(spoutX, L.skidH + L.bodyH * 0.14, 0);
    animGroup.add(spoutCollar);
    spoutCollarGeo.dispose();

    const dustCapGeo = makeRoundedBox(0.024 * S, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.3);
    const dustCap = makeMesh('canister_spout_cap', dustCapGeo, matTrim);
    dustCap.position.set(spoutX - 0.027 * S, L.skidH + L.bodyH * 0.925, 0.034 * S);
    dustCap.rotation.set(0.45, 0, 0.35);
    animGroup.add(dustCap);
    dustCapGeo.dispose();
  }

  if (L.hasRollBumper) {
    const cornerBumpGeo = makeRoundedBox(0.044 * S, 0.095 * S, 0.044 * S, 0.010 * S, 2, 2.3);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const bBot = makeMesh(`canister_bumper_bot_${sx > 0 ? 'r' : 'l'}_${sz > 0 ? 'f' : 'b'}`, cornerBumpGeo, matTrim);
        bBot.position.set(sx * (L.halfW - 0.004 * S), L.skidH + 0.052 * S, sz * (L.halfD - 0.004 * S));
        animGroup.add(bBot);
      }
    }
    cornerBumpGeo.dispose();

    const gaugeY = L.skidH + L.spoutShoulderY * 0.72;
    const stemGeo = makeLatheProfile([
      [0, 0],
      [0.012 * S, 0],
      [0.012 * S, 0.026 * S],
      [0, 0.026 * S]
    ], 12);
    const stemMesh = makeMesh('canister_gauge_stem', stemGeo, matBrass);
    stemMesh.rotation.z = -Math.PI * 0.5;
    stemMesh.position.set(L.halfW - 0.006 * S, gaugeY, 0);
    animGroup.add(stemMesh);
    stemGeo.dispose();

    const gaugeHousingGeo = makeLatheProfile([
      [0, 0],
      [L.rGauge, 0],
      [L.rGauge, 0.024 * S],
      [L.rGauge * 0.90, 0.028 * S],
      [0, 0.028 * S]
    ], 18);
    const gaugeHousing = markNamedPart(makeMesh('canister_pressure_gauge', gaugeHousingGeo, matSteel));
    gaugeHousing.rotation.z = -Math.PI * 0.5;
    gaugeHousing.position.set(L.halfW + 0.016 * S, gaugeY, 0);
    animGroup.add(gaugeHousing);
    gaugeHousingGeo.dispose();

    const matGaugeDial = makeCanvasDecal('mat_canister_gauge_dial', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const rad = w * 0.44;
      ctx2d.fillStyle = '#F7F4EC';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.lineWidth = 14;
      ctx2d.strokeStyle = '#3FB950';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad * 0.78, Math.PI * 0.75, Math.PI * 1.55);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#FF9E2C';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad * 0.78, Math.PI * 1.55, Math.PI * 1.92);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#E63946';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, rad * 0.78, Math.PI * 1.92, Math.PI * 2.25);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#1D2128';
      ctx2d.lineWidth = 7;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + rad * 0.55, cy - rad * 0.32);
      ctx2d.stroke();
      ctx2d.fillStyle = '#1D2128';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.font = 'bold 26px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('PSI', cx, cy + rad * 0.42, w * 0.5);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.05 });

    const dialDiam = L.rGauge * 2.0 * 0.84;
    mountSurfaceDecal('canister_gauge_dial', gaugeHousing, matGaugeDial, [dialDiam, dialDiam], {
      face: '+x',
      shape: 'circle',
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });

    const lensGeo = makeLatheProfile([
      [0, 0],
      [L.rGauge * 0.88, 0],
      [L.rGauge * 0.86, 0.005 * S],
      [0, 0.008 * S]
    ], 16);
    const lensMesh = makeMesh('canister_gauge_lens', lensGeo, matGlass, false);
    lensMesh.rotation.z = -Math.PI * 0.5;
    lensMesh.position.set(L.halfW + 0.046 * S, gaugeY, 0);
    animGroup.add(lensMesh);
    lensGeo.dispose();
  }

  addSocket('interior_socket', animGroup, [L.neckX, L.neckTopY - 0.008 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [L.handleCenterX, handleGroupY + L.handleH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', lidOffset, [0, 0.028 * S, -hingePinZ], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_canister_body',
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