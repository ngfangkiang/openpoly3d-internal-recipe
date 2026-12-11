// Asset: countertop_kitchen_blender | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Commercial countertop blender with tapered motor housing, OLED speed console, rotary 4-blade hub, borosilicate pitcher, optional smoothie swirl, and tamper lid.

export const meta = {
  id: 'countertop_kitchen_blender',
  name: 'Countertop Kitchen Blender',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'commercial_product', 'kitchen_appliance', 'customizable_colorway'],
  sceneTags: ['blender', 'kitchen', 'appliance', 'ecommerce', 'product', 'smoothie', 'showcase'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above blender lid for floating product badge or price callout',
    top_stack: 'Top center of lid for stacking small accessories or garnish cups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'brushed_silver',
      options: ['brushed_silver', 'retro_crimson', 'sage_matte']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    jarHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.42,
      max: 0.70,
      step: 0.04
    },
    hasSmoothieFill: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasTamperAndSpoutCap: {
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
      label: 'Pro Silver Blender',
      values: {
        colorway: 'brushed_silver',
        accentColor: '',
        jarHeight: 0.56,
        hasSmoothieFill: true,
        hasTamperAndSpoutCap: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Sage Personal',
      values: {
        colorway: 'sage_matte',
        accentColor: '',
        jarHeight: 0.42,
        hasSmoothieFill: false,
        hasTamperAndSpoutCap: false,
        nightMode: false,
        scale: 0.85
      }
    },
    grand_max: {
      label: 'Grand Crimson Pitcher',
      values: {
        colorway: 'retro_crimson',
        accentColor: '',
        jarHeight: 0.70,
        hasSmoothieFill: true,
        hasTamperAndSpoutCap: true,
        nightMode: false,
        scale: 1.20
      }
    },
    night_or_state: {
      label: 'Backlit Night Studio',
      values: {
        colorway: 'brushed_silver',
        accentColor: '#00E5FF',
        jarHeight: 0.58,
        hasSmoothieFill: true,
        hasTamperAndSpoutCap: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Empty Studio Display',
      values: {
        colorway: 'retro_crimson',
        accentColor: '#FF9E2C',
        jarHeight: 0.62,
        hasSmoothieFill: false,
        hasTamperAndSpoutCap: true,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'espresso_coffee_machine',
    'countertop_pop_up_toaster',
    'electric_gooseneck_kettle',
    'kitchen_stand_mixer'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeBeveledExtrude,
    makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['brushed_silver', 'retro_crimson', 'sage_matte'], 'brushed_silver');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const jarHeight = clamp(options.jarHeight, 0.42, 0.70, 0.56);
  const hasSmoothieFill = options.hasSmoothieFill !== undefined ? Boolean(options.hasSmoothieFill) : true;
  const hasTamperAndSpoutCap = options.hasTamperAndSpoutCap !== undefined ? Boolean(options.hasTamperAndSpoutCap) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, jarHeight, hasSmoothieFill, hasTamperAndSpoutCap, nightMode, scale: S
  });

  const PALETTES = {
    brushed_silver: { body: '#DCE3EB', metal: '#B8C4D0', rubber: '#282E36', smoothie: '#E85D75', garnish: '#FFB830', glow: '#00E5FF' },
    retro_crimson:  { body: '#C93B4B', metal: '#D4DBE3', rubber: '#262426', smoothie: '#FF9E2C', garnish: '#C93B4B', glow: '#FF9E2C' },
    sage_matte:     { body: '#7A9B83', metal: '#C6CED6', rubber: '#2B322E', smoothie: '#6AB85A', garnish: '#F2D64B', glow: '#3FB950' }
  };
  const pal = PALETTES[colorway] || PALETTES.brushed_silver;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const footH = 0.036 * S;
  const baseW = 0.40 * S;
  const baseH = 0.34 * S;
  const baseD = 0.38 * S;
  const collarH = 0.056 * S;
  const rCollar = 0.145 * S;
  const jarH = jarHeight * S;
  const rJarBot = 0.132 * S;
  const rJarTop = 0.172 * S;
  const lidH = 0.092 * S;
  const baseTopY = footH + baseH;
  const jarBotY = baseTopY + collarH - 0.014 * S;
  const jarTopY = jarBotY + jarH;
  const lidTopY = jarTopY + lidH;

  const L = strictLayout({
    S, footH, baseW, baseH, baseD, collarH, rCollar,
    jarH, rJarBot, rJarTop, lidH, baseTopY, jarBotY, jarTopY, lidTopY
  });

  const matBody = makeMat('mat_blender_body', 'primary_surface', {
    color: pal.body, roughness: 0.34, metalness: 0.14, hdrClearcoat: 0.58
  });
  const matMetal = makeMat('mat_blender_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRubber = makeMat('mat_blender_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.04, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_blender_glass', 'glass_clear', {
    color: '#DCF0FA', roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false,
    side: THREE.FrontSide, transparentLayer: 'outer'
  });
  const matSmoothie = makeMat('mat_blender_smoothie', 'cloth_accent', {
    color: pal.smoothie, roughness: 0.28, metalness: 0.02, hdrClearcoat: 0.72
  });
  const matGarnish = makeMat('mat_blender_garnish', 'organic_skin', {
    color: pal.garnish, roughness: 0.38, metalness: 0.02
  });
  const matGlow = makeMat('mat_blender_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.brushed_silver;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_blender_body) matByName.mat_blender_body.color.set(p.body);
    if (matByName.mat_blender_metal) matByName.mat_blender_metal.color.set(p.metal);
    if (matByName.mat_blender_rubber) matByName.mat_blender_rubber.color.set(p.rubber);
    if (matByName.mat_blender_smoothie) matByName.mat_blender_smoothie.color.set(p.smoothie);
    if (matByName.mat_blender_garnish) matByName.mat_blender_garnish.color.set(p.garnish);
    if (matByName.mat_blender_glow) {
      matByName.mat_blender_glow.color.set(g);
      setDayEmissive(matByName.mat_blender_glow, g, 0.28);
      setNightEmissive(matByName.mat_blender_glow, g, 1.45);
    }
  });

  // 1. Motor Base & Anti-Slip Feet
  const baseGeo = makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.052 * S, 3, roleProfile.smoothness, 0.88);
  const motorBase = markNamedPart(makeMesh('blender_motor_base', baseGeo, matBody));
  motorBase.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(motorBase);
  baseGeo.dispose();

  const plinthTrimGeo = makeRoundedBox(L.baseW * 1.01, 0.036 * S, L.baseD * 1.01, 0.016 * S, 2, 2.5);
  const plinthTrim = makeMesh('blender_base_trim', plinthTrimGeo, matRubber);
  plinthTrim.position.set(0, L.footH + 0.018 * S, 0);
  animGroup.add(plinthTrim);
  plinthTrimGeo.dispose();

  const footGeo = makeRoundedBox(0.072 * S, L.footH + 0.008 * S, 0.072 * S, 0.014 * S, 2, 2.5);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`blender_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.36), (L.footH + 0.008 * S) * 0.5, sz * (L.baseD * 0.34));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Brushed Steel Neck Collar & Drive Cushion Pad
  const collarGeo = makeLatheProfile([
    [0, -0.014 * S],
    [L.rCollar * 1.06, -0.014 * S],
    [L.rCollar * 1.06, 0.014 * S],
    [L.rCollar * 0.96, L.collarH],
    [0, L.collarH]
  ], 24);
  const neckCollar = markNamedPart(makeMesh('blender_neck_collar', collarGeo, matMetal));
  neckCollar.position.set(0, L.baseTopY, 0);
  animGroup.add(neckCollar);
  collarGeo.dispose();

  const padGeo = makeLatheProfile([
    [0, 0],
    [L.rJarBot * 0.96, 0],
    [L.rJarBot * 0.96, 0.018 * S],
    [0, 0.018 * S]
  ], 20);
  const drivePad = makeMesh('blender_drive_pad', padGeo, matRubber);
  drivePad.position.set(0, L.baseTopY + L.collarH - 0.004 * S, 0);
  animGroup.add(drivePad);
  padGeo.dispose();

  // 3. Front Control Console, OLED Screen, Rotary Dial & Tactile Buttons
  const ctrlBezelGeo = makeRoundedBox(0.24 * S, 0.21 * S, 0.056 * S, 0.016 * S, 2, 2.6);
  const ctrlBezel = markNamedPart(makeMesh('blender_control_bezel', ctrlBezelGeo, matRubber));
  mountOnBounds(ctrlBezel, motorBase, '+z', 0.022 * S, [0, -0.008 * S, 0], animGroup);
  ctrlBezelGeo.dispose();

  const oledRecessGeo = makeRecessedPanel(0.185 * S, 0.068 * S, 0.016 * S, 0.012 * S, 0.010 * S, 0.004 * S);
  const oledRecess = makeMesh('blender_oled_frame', oledRecessGeo, matMetal);
  mountOnBounds(oledRecess, ctrlBezel, '+z', 0.006 * S, [0, 0.054 * S, 0], animGroup);
  oledRecessGeo.dispose();

  const matOledDecal = makeCanvasDecal('mat_blender_oled_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0E131B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = glowHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('SPD 04', 28, h * 0.56, w * 0.48);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.fillText('SMOOTHIE', 28, h * 0.84, w * 0.48);
    for (let i = 0; i < 5; i++) {
      ctx2d.fillStyle = i < 4 ? glowHex : '#2D3748';
      ctx2d.fillRect(w * 0.56 + i * 38, h * 0.28 + (4 - i) * 10, 26, h * 0.56 - (4 - i) * 10);
    }
  }, {
    width: 512, height: 192, transparent: false, roughness: 0.14, metalness: 0.08,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
  });
  mountSurfaceDecal('blender_oled_screen', oledRecess, matOledDecal, [0.155 * S, 0.044 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const bezelFrontZ = ctrlBezel.position.z + 0.028 * S;
  const dialY = ctrlBezel.position.y - 0.036 * S;
  const ledRingGeo = new THREE.TorusGeometry(0.044 * S, 0.0055 * S, 8, 24);
  const ledRing = makeMesh('blender_dial_led_ring', ledRingGeo, matGlow, false);
  ledRing.position.set(0, dialY, bezelFrontZ + 0.003 * S);
  animGroup.add(ledRing);
  ledRingGeo.dispose();

  const dialPivot = markNamedPart(mountPivotAtLocal('dial_pivot', animGroup, [0, dialY, bezelFrontZ + 0.006 * S], {
    role: 'control_dial', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-135, 135] }
  }));
  const dialBodyGeo = makeLatheProfile([
    [0, 0],
    [0.038 * S, 0],
    [0.038 * S, 0.026 * S],
    [0.033 * S, 0.032 * S],
    [0, 0.032 * S]
  ], 20);
  const dialBody = makeMesh('blender_speed_dial', dialBodyGeo, matMetal);
  dialBody.rotation.x = Math.PI * 0.5;
  dialPivot.add(dialBody);
  dialBodyGeo.dispose();

  const dialPointer = makeMesh('blender_dial_pointer', makeRoundedBox(0.007 * S, 0.018 * S, 0.006 * S, 0.002 * S, 1, 2.5), matRubber);
  dialPointer.position.set(0, 0.018 * S, 0.033 * S);
  dialPivot.add(dialPointer);

  const btnGeo = makeRoundedBox(0.030 * S, 0.024 * S, 0.018 * S, 0.006 * S, 2, 2.5);
  const pipGeo = new THREE.SphereGeometry(0.0045 * S, 8, 6);
  for (const [bName, bx] of [['pulse', -0.078 * S], ['power', 0.078 * S]]) {
    const btn = makeMesh(`blender_btn_${bName}`, btnGeo, matMetal);
    btn.position.set(bx, dialY, bezelFrontZ + 0.005 * S);
    animGroup.add(btn);
    const pip = makeMesh(`blender_pip_${bName}`, pipGeo, matGlow, false);
    pip.position.set(bx, dialY + 0.022 * S, bezelFrontZ + 0.004 * S);
    animGroup.add(pip);
  }
  btnGeo.dispose();
  pipGeo.dispose();

  // 4. Rear Cooling Vent & Power Cord Strain Relief (Back-3/4 Polish)
  const rearVentGeo = makeRecessedPanel(0.22 * S, 0.12 * S, 0.024 * S, 0.016 * S, 0.016 * S, 0.006 * S, { face: '-z' });
  const rearVent = markNamedPart(makeMesh('blender_rear_vent', rearVentGeo, matRubber));
  mountOnBounds(rearVent, motorBase, '-z', 0.012 * S, [0, 0.02 * S, 0], animGroup);
  rearVentGeo.dispose();

  const louverGeo = makeRoundedBox(0.18 * S, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.5);
  for (let i = 0; i < 4; i++) {
    const louver = makeMesh(`blender_rear_louver_${i + 1}`, louverGeo, matMetal);
    louver.position.set(0, rearVent.position.y - 0.030 * S + i * 0.020 * S, rearVent.position.z - 0.006 * S);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const cordGrommet = makeMesh('blender_cord_grommet', makeRoundedBox(0.044 * S, 0.044 * S, 0.036 * S, 0.010 * S, 2, 2.5), matRubber);
  mountOnBounds(cordGrommet, motorBase, '-z', 0.010 * S, [0, -0.095 * S, 0], animGroup);

  const cordTailGeo = makeTaperedTube([
    [0, cordGrommet.position.y, cordGrommet.position.z - 0.010 * S],
    [0.02 * S, cordGrommet.position.y - 0.02 * S, cordGrommet.position.z - 0.055 * S],
    [0.075 * S, L.footH + 0.015 * S, cordGrommet.position.z - 0.042 * S],
    [0.115 * S, L.footH + 0.014 * S, cordGrommet.position.z + 0.012 * S]
  ], 0.011 * S, 14, 8, { capEnds: true });
  animGroup.add(makeMesh('blender_power_cord', cordTailGeo, matRubber));
  cordTailGeo.dispose();

  // 5. Borosilicate Glass Pitcher, Locking Skirt, Spout & Ergonomic Handle
  const skirtGeo = makeLatheProfile([
    [0, 0],
    [L.rJarBot * 1.05, 0],
    [L.rJarBot * 1.07, 0.038 * S],
    [L.rJarBot * 1.02, 0.052 * S],
    [0, 0.052 * S]
  ], 24);
  const jarSkirt = markNamedPart(makeMesh('blender_jar_skirt', skirtGeo, matRubber));
  jarSkirt.position.set(0, L.jarBotY - 0.006 * S, 0);
  animGroup.add(jarSkirt);
  skirtGeo.dispose();

  const jarGeo = makeLatheProfile([
    [0, 0],
    [L.rJarBot, 0],
    [L.rJarBot * 1.03, L.jarH * 0.16],
    [L.rJarTop * 0.96, L.jarH * 0.88],
    [L.rJarTop, L.jarH],
    [0, L.jarH]
  ], 28);
  const jarMesh = markNamedPart(makeMesh('blender_glass_pitcher', jarGeo, matGlass));
  jarMesh.position.set(0, L.jarBotY, 0);
  animGroup.add(jarMesh);
  jarGeo.dispose();

  const spoutGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.025 * S, 0.032 * S],
    [0.052 * S, 0.032 * S],
    [0.018 * S, -0.042 * S],
    [-0.025 * S, -0.042 * S]
  ], 0.054 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 2 }));
  const spoutMesh = markNamedPart(makeMesh('blender_pour_spout', spoutGeo, matGlass));
  spoutMesh.position.set(-L.rJarTop - 0.012 * S, L.jarTopY - 0.036 * S, 0);
  spoutMesh.rotation.y = Math.PI;
  animGroup.add(spoutMesh);
  spoutGeo.dispose();

  const ribGeo = makeRoundedBox(0.014 * S, L.jarH * 0.72, 0.018 * S, 0.004 * S, 1, 2.5);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const rMid = (L.rJarBot + L.rJarTop) * 0.46;
    const rib = makeMesh(`blender_baffle_rib_${i + 1}`, ribGeo, matGlass, false);
    rib.position.set(Math.cos(ang) * rMid, L.jarBotY + L.jarH * 0.46, Math.sin(ang) * rMid);
    rib.rotation.y = -ang;
    animGroup.add(rib);
  }
  ribGeo.dispose();

  const handlePts = [
    [L.rJarTop * 0.90, L.jarTopY - 0.065 * S, 0],
    [L.rJarTop + 0.098 * S, L.jarTopY - 0.085 * S, 0],
    [L.rJarTop + 0.110 * S, L.jarBotY + L.jarH * 0.52, 0],
    [L.rJarBot + 0.092 * S, L.jarBotY + 0.14 * S, 0],
    [L.rJarBot * 0.94, L.jarBotY + 0.095 * S, 0]
  ];
  const handleGeo = makeTaperedTube(handlePts, [0.022 * S, 0.024 * S, 0.026 * S, 0.023 * S, 0.020 * S], 18, 10, {
    profile: 'strap', aspect: 0.62, widthHint: [0, 0, 1], capEnds: true
  });
  const handleMesh = markNamedPart(makeMesh('blender_handle', handleGeo, matRubber));
  animGroup.add(handleMesh);
  handleGeo.dispose();

  const handleMountGeo = makeRoundedBox(0.036 * S, 0.044 * S, 0.048 * S, 0.008 * S, 2, 2.5);
  const handleMountTop = makeMesh('blender_handle_collar_top', handleMountGeo, matMetal);
  handleMountTop.position.set(L.rJarTop * 0.95, L.jarTopY - 0.065 * S, 0);
  const handleMountBot = makeMesh('blender_handle_collar_bot', handleMountGeo, matMetal);
  handleMountBot.position.set(L.rJarBot * 0.98, L.jarBotY + 0.095 * S, 0);
  animGroup.add(handleMountTop, handleMountBot);
  handleMountGeo.dispose();

  const matMeasureDecal = makeCanvasDecal('mat_blender_measure_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.lineWidth = 4;
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'left';
    const labels = ['MAX', '1000', '750', '500', '250'];
    for (let i = 0; i < labels.length; i++) {
      const y = 34 + i * 52;
      ctx2d.beginPath();
      ctx2d.moveTo(24, y);
      ctx2d.lineTo(i === 0 ? 96 : 74, y);
      ctx2d.stroke();
      ctx2d.fillText(labels[i], 106, y + 8, w - 120);
    }
  }, { width: 256, height: 288, transparent: true, alphaTest: 0.25, roughness: 0.30, metalness: 0.05 });
  mountSurfaceDecal('blender_measure_scale', jarMesh, matMeasureDecal, [0.11 * S, L.jarH * 0.56], {
    face: '+z', conformToSurface: 'auto', surfaceOffset: 0.0045 * S, offsetUV: [0, 0.02 * S], parent: animGroup
  });

  // 6. Rotary 4-Blade Stainless Steel Assembly (blade_pivot)
  const bladePivot = markNamedPart(mountPivotAtLocal('blade_pivot', animGroup, [0, L.jarBotY + 0.048 * S, 0], {
    role: 'rotor', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
    idleMotion: { spinRpm: 180, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));
  const hubGeo = makeLatheProfile([
    [0, -0.022 * S],
    [0.032 * S, -0.022 * S],
    [0.026 * S, 0.022 * S],
    [0.016 * S, 0.036 * S],
    [0, 0.038 * S]
  ], 14);
  bladePivot.add(makeMesh('blender_blade_hub', hubGeo, matMetal));
  hubGeo.dispose();

  const bladeWingGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0.012 * S, -0.010 * S],
    [0.092 * S, -0.016 * S],
    [0.098 * S, 0.008 * S],
    [0.012 * S, 0.014 * S]
  ], 0.006 * S, 0.002 * S, { axis: 'y', cornerRadius: 0.003 * S, bevelSegments: 1 }));
  for (let i = 0; i < 4; i++) {
    const wing = makeMesh(`blender_blade_wing_${i + 1}`, bladeWingGeo, matMetal);
    wing.rotation.y = i * Math.PI * 0.5;
    wing.rotation.z = i % 2 === 0 ? 0.34 : -0.18;
    wing.position.y = i % 2 === 0 ? 0.012 * S : 0.002 * S;
    bladePivot.add(wing);
  }
  bladeWingGeo.dispose();

  // 7. Optional Swirled Smoothie Fill & Garnish
  if (hasSmoothieFill) {
    const fillH = L.jarH * 0.64;
    const rFillBot = L.rJarBot - 0.014 * S;
    const rFillTop = (L.rJarBot + (L.rJarTop - L.rJarBot) * 0.64) - 0.014 * S;
    const smoothieGeo = makeLatheProfile([
      [0, 0.014 * S],
      [rFillBot, 0.014 * S],
      [rFillTop, fillH],
      [rFillTop * 0.58, fillH + 0.012 * S],
      [0, fillH - 0.006 * S]
    ], 24);
    const smoothieMesh = markNamedPart(makeMesh('blender_smoothie_fill', smoothieGeo, matSmoothie));
    smoothieMesh.position.set(0, L.jarBotY, 0);
    animGroup.add(smoothieMesh);
    smoothieGeo.dispose();

    const swirlGeo = makeSmoothBlob(rFillTop * 0.55, {
      wSeg: 12, hSeg: 8, amp: 0.10, freq: 3.2, scaleX: 1.0, scaleY: 0.24, scaleZ: 1.0, seed: 11
    });
    const swirlMesh = makeMesh('blender_smoothie_foam', swirlGeo, matGarnish);
    swirlMesh.position.set(0, L.jarBotY + fillH + 0.006 * S, 0);
    animGroup.add(swirlMesh);
    swirlGeo.dispose();

    const berryGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
    for (const [bi, bx, bz] of [[1, -0.042 * S, 0.028 * S], [2, 0.048 * S, -0.022 * S]]) {
      const berry = makeMesh(`blender_garnish_berry_${bi}`, berryGeo, matGarnish);
      berry.position.set(bx, L.jarBotY + fillH + 0.014 * S, bz);
      animGroup.add(berry);
    }
    berryGeo.dispose();
  }

  // 8. Sculpted Lid Assembly (lid_pivot, prismatic_slide +Y) & Optional Tamper/Filler Cap
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.jarTopY, 0], {
    role: 'lid_slide', kind: 'prismatic_slide', order: 'XYZ', axes: ['y'],
    limitsMeters: { y: [0, 0.18 * S] }, defaultOpenRatio: 0
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_lift_offset', { rot: [0, 0, 0], pos: [0, 0, 0] });

  const lidGeo = makeLatheProfile([
    [0, -0.022 * S],
    [L.rJarTop * 0.92, -0.022 * S],
    [L.rJarTop * 0.92, 0.0],
    [L.rJarTop * 1.06, 0.0],
    [L.rJarTop * 1.06, 0.036 * S],
    [L.rJarTop * 0.90, L.lidH * 0.78],
    [L.rJarTop * 0.42, L.lidH],
    [0, L.lidH]
  ], 28);
  const lidMesh = markNamedPart(makeMesh('blender_lid_cap', lidGeo, matRubber));
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidRingGeo = new THREE.TorusGeometry(L.rJarTop * 0.98, 0.010 * S, 8, 28);
  const lidRing = makeMesh('blender_lid_trim_ring', lidRingGeo, matMetal);
  lidRing.rotation.x = Math.PI * 0.5;
  lidRing.position.y = 0.036 * S;
  lidOffset.add(lidRing);
  lidRingGeo.dispose();

  const lidTab = makeMesh('blender_lid_spout_tab', makeRoundedBox(0.068 * S, 0.024 * S, 0.064 * S, 0.008 * S, 2, 2.5), matRubber);
  lidTab.position.set(-L.rJarTop - 0.008 * S, 0.018 * S, 0);
  lidOffset.add(lidTab);

  let topAnchorY = L.lidTopY;
  if (hasTamperAndSpoutCap) {
    const capGeo = makeLatheProfile([
      [0, 0],
      [0.056 * S, 0],
      [0.052 * S, 0.044 * S],
      [0.044 * S, 0.052 * S],
      [0, 0.052 * S]
    ], 18);
    const fillerCap = markNamedPart(makeMesh('blender_filler_cap', capGeo, matGlass));
    fillerCap.position.y = L.lidH - 0.012 * S;
    lidOffset.add(fillerCap);
    capGeo.dispose();

    const tamperGeo = makeLatheProfile([
      [0, -0.016 * S],
      [0.020 * S, -0.016 * S],
      [0.016 * S, 0.072 * S],
      [0.042 * S, 0.088 * S],
      [0.032 * S, 0.168 * S],
      [0.022 * S, 0.184 * S],
      [0, 0.186 * S]
    ], 16);
    const tamperMesh = markNamedPart(makeMesh('blender_tamper_wand', tamperGeo, matRubber));
    tamperMesh.position.y = L.lidH + 0.028 * S;
    lidOffset.add(tamperMesh);
    tamperGeo.dispose();
    topAnchorY = L.lidTopY + 0.21 * S;
  } else {
    const plugGeo = makeLatheProfile([
      [0, 0],
      [0.054 * S, 0],
      [0.050 * S, 0.020 * S],
      [0, 0.022 * S]
    ], 18);
    const flushPlug = markNamedPart(makeMesh('blender_lid_center_plug', plugGeo, matMetal));
    flushPlug.position.y = L.lidH - 0.008 * S;
    lidOffset.add(flushPlug);
    plugGeo.dispose();
  }

  // 9. Sockets & Analytical Colliders
  addSocket('label_anchor', animGroup, [0, topAnchorY + 0.14 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.014 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(motorBase, {
    name: 'col_blender_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(jarMesh, {
    name: 'col_blender_jar',
    type: 'capsule',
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