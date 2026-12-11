// Asset: rice_cooker_pot | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'rice_cooker_pot',
  name: 'Electric Rice Cooker Pot',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.34,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'openable_container', 'kitchen_appliance', 'customizable_colorway'],
  sceneTags: ['kitchen', 'appliance', 'rice_cooker', 'pot', 'cooking', 'prop', 'retro_tech'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside removable inner pot cavity for steamed rice, steamer tray, or food pickups',
    top_stack: 'Top center of closed lid for placing a measuring cup or small kitchen prop',
    slot_1: 'Right-side clip mount for rice paddle scoop or kitchen utensil'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cream_classic',
      options: ['cream_classic', 'cherry_retro', 'slate_ih']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    potRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.22,
      min: 0.18,
      max: 0.28,
      step: 0.01
    },
    hasRiceAndPaddle: {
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
      label: 'Classic Cream Cooker',
      values: { colorway: 'cream_classic', accentColor: '', potRadius: 0.22, hasRiceAndPaddle: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Mini Solo IH Pot',
      values: { colorway: 'slate_ih', accentColor: '', potRadius: 0.18, hasRiceAndPaddle: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Family Feast Cherry',
      values: { colorway: 'cherry_retro', accentColor: '', potRadius: 0.28, hasRiceAndPaddle: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late-Night Keep Warm',
      values: { colorway: 'slate_ih', accentColor: '#00E5FF', potRadius: 0.23, hasRiceAndPaddle: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open Empty Pot',
      values: { colorway: 'cherry_retro', accentColor: '#FF9E2C', potRadius: 0.26, hasRiceAndPaddle: false, openAmount: 0.6, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'rice_measuring_cup',
    'bamboo_steamer_basket',
    'ceramic_rice_bowl',
    'electric_water_kettle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeBeveledExtrude, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cream_classic', 'cherry_retro', 'slate_ih'], 'cream_classic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const potRadius = clamp(options.potRadius, 0.18, 0.28, 0.22);
  const hasRiceAndPaddle = options.hasRiceAndPaddle !== undefined ? Boolean(options.hasRiceAndPaddle) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, potRadius, hasRiceAndPaddle, openAmount, nightMode, scale: scaleVal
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
    cream_classic: { body: '#F4EDE1', lid: '#FFF8EE', trim: '#C8CFD8', dark: '#39404A', inner: '#2C313A', copper: '#D49A52', led: '#FF7A2F', paddle: '#FFF6E8' },
    cherry_retro:  { body: '#C93B4B', lid: '#E85360', trim: '#D6DDE6', dark: '#333842', inner: '#282C34', copper: '#DFA653', led: '#FFCA3A', paddle: '#FFF5E4' },
    slate_ih:      { body: '#454D59', lid: '#586270', trim: '#B8C4D0', dark: '#252A32', inner: '#20242B', copper: '#C98F49', led: '#00E5FF', paddle: '#DCE4EE' }
  };
  const pal = PALETTES[colorway] || PALETTES.cream_classic;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const rBody = potRadius * S;
  const footH = 0.022 * S;
  const bodyH = 0.245 * S;
  const bodyTopY = footH + bodyH;
  const lidH = 0.088 * S;
  const lidHingeY = bodyTopY + 0.004 * S;
  const lidHingeZ = -rBody * 0.96;
  const rInnerPot = rBody * 0.80;
  const rVent = 0.044 * S;
  const handleY = bodyTopY - 0.055 * S;
  const rHandleArc = rBody + 0.036 * S;
  const rFoot = 0.024 * S;

  const L = strictLayout({
    S, rBody, footH, bodyH, bodyTopY, lidH, lidHingeY, lidHingeZ,
    rInnerPot, rVent, handleY, rHandleArc, rFoot, hasRiceAndPaddle
  });

  const matBody = makeMat('mat_cooker_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.06, clearcoat: 0.25, clearcoatRoughness: 0.30
  });
  const matLid = makeMat('mat_cooker_lid', 'primary_surface', {
    color: pal.lid, roughness: 0.38, metalness: 0.06, clearcoat: 0.30, clearcoatRoughness: 0.26
  });
  const matTrim = makeMat('mat_cooker_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_cooker_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.62, metalness: 0.08, microTexture: true, microKind: 'panel_lines'
  });
  const matRubber = makeMat('mat_cooker_rubber', 'secondary_trim', {
    color: '#2B3038', roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matInnerPot = makeMat('mat_inner_pot', 'metal_hardware', {
    color: pal.inner, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.84
  });
  const matCopper = makeMat('mat_inner_copper', 'metal_hardware', {
    color: pal.copper, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matSilicone = makeMat('mat_lid_gasket', 'secondary_trim', {
    color: '#EAE3D6', roughness: 0.72, metalness: 0.02
  });
  const matRice = makeMat('mat_steamed_rice', 'organic_skin', {
    color: '#FFF8EB', roughness: 0.84, metalness: 0.01, microTexture: true, microKind: 'cork'
  });
  const matPaddle = makeMat('mat_rice_paddle', 'secondary_trim', {
    color: pal.paddle, roughness: 0.52, metalness: 0.03, microTexture: true, microKind: 'knurled_grip'
  });
  const matGlass = makeMat('mat_drip_cup_glass', 'glass_clear', {
    color: '#CFE8F5', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.52, depthWrite: false
  });
  const matLed = makeMat('mat_cooker_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matDisplayDecal = makeCanvasDecal('mat_cooker_display_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#121822';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#38465A';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    ctx2d.fillStyle = '#1D2938';
    ctx2d.fillRect(26, 26, w - 52, h * 0.54);

    ctx2d.fillStyle = '#7CE8FF';
    ctx2d.font = 'bold 76px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('18:45', w * 0.5, h * 0.40, w - 84);

    ctx2d.fillStyle = '#FFAE42';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('WHITE  •  WARM  •  QUICK', w * 0.5, h * 0.78, w - 64);

    ctx2d.fillStyle = '#47D18C';
    ctx2d.beginPath();
    ctx2d.arc(62, h * 0.40, 11, 0, Math.PI * 2);
    ctx2d.fill();
  }, {
    width: 512, height: 256, roughness: 0.14, metalness: 0.08, transparent: false,
    dayEmissive: '#3C88A8', dayEmissiveIntensity: 0.22,
    nightEmissive: '#6CE0FF', nightEmissiveIntensity: 0.95
  });

  const matSteamDecal = makeCanvasDecal('mat_steam_vent_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D6DDE6';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#FF9E2C';
    ctx2d.lineWidth = 8;
    for (const dx of [-36, 0, 36]) {
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5 + dx, h * 0.56);
      ctx2d.quadraticCurveTo(w * 0.5 + dx - 10, h * 0.42, w * 0.5 + dx, h * 0.28);
      ctx2d.stroke();
    }
    ctx2d.fillStyle = '#FFAE42';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HOT STEAM', w * 0.5, h * 0.74, w * 0.68);
  }, { width: 256, height: 256, roughness: 0.28, metalness: 0.20, clipCircle: true });

  const matSpecDecal = makeCanvasDecal('mat_rear_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E6E9EE';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#4A5260';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#262C36';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MODEL RC-1800  •  230V 50Hz', w * 0.5, h * 0.36, w - 36);
    ctx2d.font = '20px monospace';
    ctx2d.fillText('CAPACITY 1.8L  •  700W IH', w * 0.5, h * 0.68, w - 36);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.18 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cream_classic;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_cooker_body) matByName.mat_cooker_body.color.set(p.body);
    if (matByName.mat_cooker_lid) matByName.mat_cooker_lid.color.set(p.lid);
    if (matByName.mat_cooker_trim) matByName.mat_cooker_trim.color.set(p.trim);
    if (matByName.mat_cooker_dark) matByName.mat_cooker_dark.color.set(p.dark);
    if (matByName.mat_inner_pot) matByName.mat_inner_pot.color.set(p.inner);
    if (matByName.mat_inner_copper) matByName.mat_inner_copper.color.set(p.copper);
    if (matByName.mat_rice_paddle) matByName.mat_rice_paddle.color.set(p.paddle);
    if (matByName.mat_cooker_led) {
      matByName.mat_cooker_led.color.set(lHex);
      setDayEmissive(matByName.mat_cooker_led, lHex, 0.28);
      setNightEmissive(matByName.mat_cooker_led, lHex, 1.45);
    }
    if (matByName.mat_cooker_display_decal) {
      setDayEmissive(matByName.mat_cooker_display_decal, '#3C88A8', 0.22);
      setNightEmissive(matByName.mat_cooker_display_decal, '#6CE0FF', 0.95);
    }
  });

  const radialSeg = lodSeg(32, 18);

  // 1. Hollow Double-Walled Outer Cooker Body (watertight lathe vessel)
  const bodyGeo = makeLatheProfile([
    [0, L.footH],
    [L.rBody * 0.84, L.footH],
    [L.rBody * 0.94, L.footH + 0.018 * S],
    [L.rBody * 1.01, L.footH + L.bodyH * 0.24],
    [L.rBody * 1.02, L.footH + L.bodyH * 0.68],
    [L.rBody * 0.985, L.bodyTopY - 0.016 * S],
    [L.rBody * 0.95, L.bodyTopY],
    [L.rBody * 0.85, L.bodyTopY],
    [L.rBody * 0.835, L.bodyTopY - 0.018 * S],
    [L.rBody * 0.825, L.footH + 0.048 * S],
    [L.rBody * 0.72, L.footH + 0.042 * S],
    [0, L.footH + 0.042 * S]
  ], radialSeg);
  const bodyMesh = markNamedPart(makeMesh('cooker_outer_body', bodyGeo, matBody));
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Lower dark base skirt ring & upper brushed stainless rim collar
  const skirtGeo = makeLatheProfile([
    [L.rBody * 0.80, L.footH - 0.002 * S],
    [L.rBody * 0.92, L.footH + 0.004 * S],
    [L.rBody * 0.975, L.footH + 0.032 * S],
    [L.rBody * 0.955, L.footH + 0.040 * S],
    [L.rBody * 0.80, L.footH + 0.038 * S]
  ], radialSeg);
  const skirtMesh = makeMesh('cooker_base_skirt', skirtGeo, matDark);
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  const collarGeo = makeLatheProfile([
    [L.rBody * 0.86, L.bodyTopY - 0.004 * S],
    [L.rBody * 0.995, L.bodyTopY - 0.004 * S],
    [L.rBody * 1.005, L.bodyTopY - 0.022 * S],
    [L.rBody * 0.985, L.bodyTopY - 0.032 * S],
    [L.rBody * 0.86, L.bodyTopY - 0.016 * S]
  ], radialSeg);
  const collarMesh = markNamedPart(makeMesh('cooker_upper_collar', collarGeo, matTrim));
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // 4 Anti-Slip Rubber Feet
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.92, 0],
    [L.rFoot, 0.006 * S],
    [L.rFoot * 0.88, L.footH + 0.010 * S],
    [0, L.footH + 0.010 * S]
  ], 12);
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const fDist = L.rBody * 0.68;
    const foot = makeMesh(`cooker_foot_${i + 1}`, footGeo, matRubber);
    foot.position.set(Math.cos(ang) * fDist, 0, Math.sin(ang) * fDist);
    animGroup.add(foot);
  }
  footGeo.dispose();

  // 2. Removable Hollow Non-Stick Inner Cooking Pot + Copper Rim Accent
  const potBotY = L.footH + 0.048 * S;
  const potTopY = L.bodyTopY + 0.003 * S;
  const innerPotGeo = makeLatheProfile([
    [0, potBotY],
    [L.rInnerPot * 0.82, potBotY],
    [L.rInnerPot * 0.96, potBotY + 0.026 * S],
    [L.rInnerPot, potTopY - 0.016 * S],
    [L.rInnerPot * 1.07, potTopY],
    [L.rInnerPot * 1.05, potTopY + 0.006 * S],
    [L.rInnerPot * 0.94, potTopY + 0.005 * S],
    [L.rInnerPot * 0.92, potTopY - 0.014 * S],
    [L.rInnerPot * 0.90, potBotY + 0.032 * S],
    [L.rInnerPot * 0.74, potBotY + 0.012 * S],
    [0, potBotY + 0.012 * S]
  ], radialSeg);
  const innerPotMesh = markNamedPart(makeMesh('inner_cooking_pot', innerPotGeo, matInnerPot));
  animGroup.add(innerPotMesh);
  innerPotGeo.dispose();

  const potRimGeo = new THREE.TorusGeometry(L.rInnerPot * 1.02, 0.007 * S, 8, radialSeg);
  const potRimMesh = makeMesh('inner_pot_copper_rim', potRimGeo, matCopper);
  potRimMesh.rotation.x = Math.PI * 0.5;
  potRimMesh.position.set(0, potTopY + 0.003 * S, 0);
  animGroup.add(potRimMesh);
  potRimGeo.dispose();

  // Subtle Water-Level Measurement Rings inside pot
  const markRingGeo = new THREE.TorusGeometry(L.rInnerPot * 0.905, 0.0025 * S, 6, radialSeg);
  for (const [mIdx, frac] of [0.42, 0.68].entries()) {
    const ring = makeMesh(`inner_pot_level_mark_${mIdx + 1}`, markRingGeo, matTrim, false);
    ring.rotation.x = Math.PI * 0.5;
    ring.position.set(0, potBotY + (potTopY - potBotY) * frac, 0);
    animGroup.add(ring);
  }
  markRingGeo.dispose();

  // Optional Fluffy Steamed Rice Mound + Side-Mounted Rice Paddle
  if (L.hasRiceAndPaddle) {
    const riceGeo = makeSmoothBlob(L.rInnerPot * 0.85, {
      wSeg: 16, hSeg: 10, amp: 0.045, freq: 6.5, scaleX: 1.0, scaleY: 0.34, scaleZ: 1.0, seed: 19
    });
    const riceMesh = markNamedPart(makeMesh('steamed_rice_mound', riceGeo, matRice));
    riceMesh.position.set(0, potTopY - 0.056 * S, 0);
    animGroup.add(riceMesh);
    riceGeo.dispose();

    // Side Paddle Clip Bracket (+X side)
    const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.068 * S, 0.046 * S, 0.008 * S, 2, roleProfile.smoothness));
    const clipMesh = makeMesh('paddle_holder_clip', clipGeo, matTrim);
    clipMesh.position.set(L.rBody + 0.006 * S, L.footH + L.bodyH * 0.52, 0.02 * S);
    animGroup.add(clipMesh);
    clipGeo.dispose();

    // Sculpted Rice Paddle (Shamoji) seated in holder
    const paddleGroup = markNamedPart(K.makeGroup('rice_paddle_assembly'));
    paddleGroup.position.set(L.rBody + 0.028 * S, L.footH + L.bodyH * 0.56, 0.02 * S);
    paddleGroup.rotation.set(0.06, 0, -0.10);
    animGroup.add(paddleGroup);

    const handleGeo = makeTaperedTube(
      [[0, -0.075 * S, 0], [0.004 * S, -0.02 * S, 0], [0.002 * S, 0.03 * S, 0]],
      [0.011 * S, 0.009 * S, 0.008 * S],
      10, 8, { profile: 'strap', aspect: 0.55 }
    );
    const paddleHandle = makeMesh('rice_paddle_handle', handleGeo, matPaddle);
    paddleGroup.add(paddleHandle);
    handleGeo.dispose();

    const bladeGeo = makeBeveledExtrude([
      [-0.012 * S, 0.024 * S],
      [0.012 * S, 0.024 * S],
      [0.036 * S, 0.065 * S],
      [0.034 * S, 0.115 * S],
      [0, 0.132 * S],
      [-0.034 * S, 0.115 * S],
      [-0.036 * S, 0.065 * S]
    ], 0.009 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 });
    const paddleBlade = makeMesh('rice_paddle_blade', bladeGeo, matPaddle);
    paddleBlade.position.set(0.002 * S, 0, 0);
    paddleGroup.add(paddleBlade);
    bladeGeo.dispose();
  }

  // 3. Front Ergonomic Control Panel Console (+Z face)
  const panelW = Math.min(L.rBody * 1.12, 0.24 * S);
  const panelH = 0.132 * S;
  const panelD = 0.062 * S;
  const panelY = L.footH + L.bodyH * 0.54;
  const panelZ = L.rBody * 0.90;

  const panelHost = K.makeGroup('control_panel_group');
  panelHost.position.set(0, panelY, panelZ);
  panelHost.rotation.x = -0.16;
  animGroup.add(panelHost);

  const consoleGeo = bakeConvexEdgeHighlight(makeRoundedBox(panelW, panelH, panelD, 0.016 * S, 2, roleProfile.smoothness));
  const consoleMesh = markNamedPart(makeMesh('control_panel_housing', consoleGeo, matDark));
  panelHost.add(consoleMesh);
  consoleGeo.dispose();

  const screenW = panelW * 0.74;
  const screenH = panelH * 0.44;
  const screenGeo = makeRecessedPanel(screenW, screenH, 0.016 * S, 0.008 * S, 0.007 * S, 0.003 * S, { face: '+z' });
  const screenMesh = markNamedPart(makeMesh('control_lcd_bezel', screenGeo, matTrim));
  screenMesh.position.set(0, panelH * 0.17, panelD * 0.5 + 0.002 * S);
  panelHost.add(screenMesh);
  screenGeo.dispose();

  mountSurfaceDecal('control_lcd_display', screenMesh, matDisplayDecal, [screenW - 0.018 * S, screenH - 0.016 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.006 * S,
    surfaceOffset: 0.002 * S,
    parent: panelHost
  });

  // Hero COOK Button + Glowing LED Ring + Warm/Menu Buttons
  const cookBtnGeo = makeLatheProfile([
    [0, 0], [0.021 * S, 0], [0.021 * S, 0.010 * S], [0.016 * S, 0.014 * S], [0, 0.014 * S]
  ], 18);
  const cookBtn = markNamedPart(makeMesh('control_cook_button', cookBtnGeo, matTrim));
  cookBtn.rotation.x = Math.PI * 0.5;
  cookBtn.position.set(0, -panelH * 0.24, panelD * 0.5 - 0.001 * S);
  panelHost.add(cookBtn);
  cookBtnGeo.dispose();

  const ledRingGeo = new THREE.TorusGeometry(0.023 * S, 0.004 * S, 8, 20);
  const ledRing = markNamedPart(makeMesh('control_cook_led_ring', ledRingGeo, matLed, false));
  ledRing.position.set(0, -panelH * 0.24, panelD * 0.5 + 0.004 * S);
  panelHost.add(ledRing);
  ledRingGeo.dispose();

  const auxBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.018 * S, 0.014 * S, 0.005 * S, 1, 2.4));
  for (const [bIdx, bx] of [-panelW * 0.28, panelW * 0.28].entries()) {
    const btn = makeMesh(`control_aux_button_${bIdx + 1}`, auxBtnGeo, matTrim);
    btn.position.set(bx, -panelH * 0.24, panelD * 0.5 + 0.002 * S);
    panelHost.add(btn);
  }
  auxBtnGeo.dispose();

  // Front Upper Lid Release Latch Button
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.024 * S, 0.028 * S, 0.006 * S, 2, 2.5));
  const latchBtn = markNamedPart(makeMesh('lid_release_button', latchGeo, matTrim));
  latchBtn.position.set(0, L.bodyTopY - 0.018 * S, L.rBody * 0.985);
  animGroup.add(latchBtn);
  latchGeo.dispose();

  // 4. Rear Hinge Knuckle, Drip Collector Cup, Power Inlet & Spec Plate (-Z back_34 detail)
  const hingeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.048 * S, 0.044 * S, 0.010 * S, 2, 2.4));
  const hingeBase = makeMesh('rear_hinge_housing', hingeBaseGeo, matDark);
  hingeBase.position.set(0, L.bodyTopY - 0.014 * S, -L.rBody * 0.94);
  animGroup.add(hingeBase);
  hingeBaseGeo.dispose();

  const hingePinGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.098 * S, 12);
  const hingePin = makeMesh('rear_hinge_pin', hingePinGeo, matTrim);
  hingePin.rotation.z = Math.PI * 0.5;
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  // Translucent Rear Condensation Drip Collector Cup
  const dripCupGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.068 * S, 0.032 * S, 0.009 * S, 2, 2.2));
  const dripCup = markNamedPart(makeMesh('rear_condensation_cup', dripCupGeo, matGlass, false));
  dripCup.position.set(0, L.bodyTopY - 0.072 * S, -L.rBody * 1.00);
  animGroup.add(dripCup);
  dripCupGeo.dispose();

  // Recessed IEC Power Inlet Port (lower-back right)
  const portGeo = makeRecessedPanel(0.052 * S, 0.036 * S, 0.022 * S, 0.006 * S, 0.012 * S, 0.003 * S, { face: '-z' });
  const portMesh = makeMesh('rear_power_inlet', portGeo, matDark);
  portMesh.position.set(-L.rBody * 0.44, L.footH + 0.055 * S, -L.rBody * 0.88);
  portMesh.rotation.y = 0.42;
  animGroup.add(portMesh);
  portGeo.dispose();

  const prongGeo = new THREE.BoxGeometry(0.004 * S, 0.010 * S, 0.012 * S);
  for (const [pIdx, [px, py]] of [[-0.010, -0.004], [0, 0.006], [0.010, -0.004]].entries()) {
    const prong = makeMesh(`power_inlet_prong_${pIdx + 1}`, prongGeo, matTrim, false);
    prong.position.set(px * S, py * S, -0.004 * S);
    portMesh.add(prong);
  }
  prongGeo.dispose();

  // Rear Spec Plate Decal (lower-back left)
  const specMountGeo = makeRoundedBox(0.082 * S, 0.042 * S, 0.008 * S, 0.002 * S, 1, 2.0);
  const specMount = makeMesh('rear_spec_plate', specMountGeo, matTrim);
  specMount.position.set(L.rBody * 0.44, L.footH + 0.072 * S, -L.rBody * 0.89);
  specMount.rotation.y = -0.42;
  animGroup.add(specMount);
  specMountGeo.dispose();

  mountSurfaceDecal('rear_spec_decal', specMount, matSpecDecal, [0.074 * S, 0.034 * S], {
    face: '-z',
    surfaceOffset: 0.003 * S,
    parent: specMount
  });

  // 5. Articulated Bail Carry Handle (handle_pivot -> folded cleanly behind waist)
  const bossGeo = new THREE.CylinderGeometry(0.018 * S, 0.022 * S, 0.024 * S, 12);
  for (const sx of [-1, 1]) {
    const boss = makeMesh(`handle_boss_${sx > 0 ? 'l' : 'r'}`, bossGeo, matTrim);
    boss.rotation.z = Math.PI * 0.5;
    boss.position.set(sx * (L.rBody + 0.004 * S), L.handleY, 0);
    animGroup.add(boss);
  }
  bossGeo.dispose();

  const handlePivot = markNamedPart(mountPivotAtLocal('handle_pivot', animGroup, [0, L.handleY, 0], {
    role: 'carry_handle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-110, 110] },
    defaultOpenRatio: 0
  }));
  // Sink resting angle (-102 deg) so bail handle rests behind rear waist, clearing lid opening sweep
  const handleOffset = makeOffsetGroup(handlePivot, 'handle_rest_offset', { rot: [-1.78, 0, 0] });

  const bailPts = [];
  const bailSegs = 18;
  for (let i = 0; i <= bailSegs; i++) {
    const t = i / bailSegs;
    const ang = Math.PI * (1 - t);
    bailPts.push([
      Math.cos(ang) * (L.rBody + 0.014 * S),
      Math.sin(ang) * L.rHandleArc,
      0
    ]);
  }
  const bailGeo = makeTaperedTube(bailPts, 0.011 * S, 24, 10, { profile: 'strap', aspect: 0.72, normalHint: [0, 0, 1] });
  const bailMesh = markNamedPart(makeMesh('carry_handle_bail', bailGeo, matDark));
  handleOffset.add(bailMesh);
  bailGeo.dispose();

  const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.026 * S, 0.026 * S, 0.008 * S, 2, 2.4));
  const gripMesh = makeMesh('carry_handle_grip', gripGeo, matBody);
  gripMesh.position.set(0, L.rHandleArc, 0);
  handleOffset.add(gripMesh);
  gripGeo.dispose();

  // 6. Articulated Hinged Lid (lid_pivot -> lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidCenterZ = -L.lidHingeZ; // maps lid center back to [0, 0, 0] in world space when closed

  // Watertight Hollow-Underside Domed Lid Shell
  const lidGeo = makeLatheProfile([
    [0, 0.018 * S],
    [L.rBody * 0.76, 0.018 * S],
    [L.rBody * 0.85, 0.006 * S],
    [L.rBody * 0.96, 0.0],
    [L.rBody * 1.005, 0.010 * S],
    [L.rBody * 0.985, 0.038 * S],
    [L.rBody * 0.86, L.lidH * 0.78],
    [L.rBody * 0.56, L.lidH * 0.96],
    [0, L.lidH]
  ], radialSeg);
  const lidMesh = markNamedPart(makeMesh('cooker_domed_lid', lidGeo, matLid));
  lidMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Lid Outer Chrome Accent Band & Inner Stainless Condensation Plate + Silicone Gasket
  const lidBandGeo = new THREE.TorusGeometry(L.rBody * 0.992, 0.006 * S, 8, radialSeg);
  const lidBand = makeMesh('lid_rim_band', lidBandGeo, matTrim);
  lidBand.rotation.x = Math.PI * 0.5;
  lidBand.position.set(0, 0.014 * S, lidCenterZ);
  lidOffset.add(lidBand);
  lidBandGeo.dispose();

  const innerPlateGeo = makeLatheProfile([
    [0, 0.006 * S],
    [L.rBody * 0.74, 0.006 * S],
    [L.rBody * 0.78, 0.014 * S],
    [0, 0.014 * S]
  ], radialSeg);
  const innerPlate = markNamedPart(makeMesh('lid_inner_plate', innerPlateGeo, matTrim));
  innerPlate.position.set(0, 0, lidCenterZ);
  lidOffset.add(innerPlate);
  innerPlateGeo.dispose();

  const gasketGeo = new THREE.TorusGeometry(L.rBody * 0.79, 0.009 * S, 8, radialSeg);
  const gasketMesh = makeMesh('lid_silicone_gasket', gasketGeo, matSilicone);
  gasketMesh.rotation.x = Math.PI * 0.5;
  gasketMesh.position.set(0, 0.008 * S, lidCenterZ);
  lidOffset.add(gasketMesh);
  gasketGeo.dispose();

  // Hinge Arm Bridge connecting lid back to hinge pin
  const lidArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.032 * S, 0.056 * S, 0.008 * S, 1, 2.2));
  const lidArm = makeMesh('lid_hinge_arm', lidArmGeo, matDark);
  lidArm.position.set(0, 0.018 * S, 0.018 * S);
  lidOffset.add(lidArm);
  lidArmGeo.dispose();

  // Top Removable Steam Vent Cap + Circular Warning Decal (top_down focal detail)
  const ventGeo = makeLatheProfile([
    [0, 0],
    [L.rVent * 1.08, 0],
    [L.rVent * 1.04, 0.022 * S],
    [L.rVent * 0.90, 0.028 * S],
    [0, 0.028 * S]
  ], 20);
  const ventMesh = markNamedPart(makeMesh('lid_steam_vent_cap', ventGeo, matTrim));
  ventMesh.position.set(0, L.lidH - 0.014 * S, lidCenterZ - L.rBody * 0.34);
  lidOffset.add(ventMesh);
  ventGeo.dispose();

  mountSurfaceDecal('lid_steam_vent_decal', ventMesh, matSteamDecal, [L.rVent * 1.56, L.rVent * 1.56], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.003 * S,
    parent: lidOffset
  });

  // Top Lid Front Accent Brow & Latch Tongue
  const browGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.014 * S, 0.065 * S, 0.005 * S, 1, 2.4));
  const browMesh = makeMesh('lid_front_brow_trim', browGeo, matTrim);
  browMesh.position.set(0, 0.044 * S, lidCenterZ + L.rBody * 0.78);
  browMesh.rotation.x = 0.42;
  lidOffset.add(browMesh);
  browGeo.dispose();

  // Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, potBotY + 0.06 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.004 * S, lidCenterZ + L.rBody * 0.14], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.rBody + 0.028 * S, L.footH + L.bodyH * 0.56, 0.02 * S], [0, Math.PI * 0.5, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider(bodyMesh, {
    name: 'col_cooker_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(lidMesh, {
    name: 'col_cooker_lid',
    type: 'box',
    parentNode: lidOffset,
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