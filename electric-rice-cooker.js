// Asset: electric_rice_cooker | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized vinyl-chibi countertop rice cooker with hinged domed lid, hollow inner pot, LCD panel, rear condensation cup, and optional steamed rice + bamboo paddle.
export const meta = {
  id: 'electric_rice_cooker',
  name: 'Electric Rice Cooker',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'interactive_appliance', 'customizable_colorway'],
  sceneTags: ['kitchen', 'appliance', 'rice_cooker', 'retro_tech', 'cooking', 'cozy', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the non-stick inner pot for steamed dishes, ingredients, or steam VFX',
    top_stack: 'Top center of the closed hinged lid for placing a measuring cup or small prop',
    slot_1: 'Top steam vent nozzle anchor for rising steam particle VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cream_classic',
      options: ['cream_classic', 'sakura_pastel', 'charcoal_pro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.30,
      min: 0.24,
      max: 0.38,
      step: 0.02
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Cream Cooker',
      values: { colorway: 'cream_classic', accentColor: '', bodyWidth: 0.30, hasRiceAndPaddle: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sakura Mini',
      values: { colorway: 'sakura_pastel', accentColor: '', bodyWidth: 0.24, hasRiceAndPaddle: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Family Charcoal Pro',
      values: { colorway: 'charcoal_pro', accentColor: '', bodyWidth: 0.38, hasRiceAndPaddle: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late-Night Keep Warm',
      values: { colorway: 'charcoal_pro', accentColor: '#00E5FF', bodyWidth: 0.32, hasRiceAndPaddle: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Sakura Empty Pot',
      values: { colorway: 'sakura_pastel', accentColor: '#FF9E2C', bodyWidth: 0.34, hasRiceAndPaddle: false, openAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'ceramic_rice_bowl',
    'electric_water_kettle',
    'bamboo_steamer_basket',
    'retro_pop_up_toaster'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeBeveledExtrude, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cream_classic', 'sakura_pastel', 'charcoal_pro'], 'cream_classic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.24, 0.38, 0.30);
  const hasRiceAndPaddle = options.hasRiceAndPaddle !== undefined ? Boolean(options.hasRiceAndPaddle) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasRiceAndPaddle, openAmount, nightMode, scale: scaleVal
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
    cream_classic: {
      body: '#F5EFE2',
      trim: '#4A433D',
      steel: '#C4CCD4',
      gold: '#D8B168',
      pot: '#2E343C',
      paddle: '#E6D2AE',
      led: '#FF5E3A'
    },
    sakura_pastel: {
      body: '#F4C9D1',
      trim: '#5C4B51',
      steel: '#D0D6DC',
      gold: '#E5B97B',
      pot: '#333842',
      paddle: '#F2E5D0',
      led: '#FF3B6B'
    },
    charcoal_pro: {
      body: '#3C434D',
      trim: '#242930',
      steel: '#AEB8C4',
      gold: '#D4A24C',
      pot: '#232830',
      paddle: '#C9B18A',
      led: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cream_classic;
  const ledHex = resolveHex(accentColor, pal.led);
  const warmHex = '#FF9E2C';

  const S = scaleVal;
  const rBody = bodyWidth * 0.5 * S;
  const footH = 0.018 * S;
  const bodyH = 0.205 * S;
  const collarH = 0.018 * S;
  const lidH = 0.056 * S;
  const lidHingeY = footH + bodyH + collarH * 0.35;
  const lidHingeZ = -rBody * 0.96;
  const rVent = Math.max(0.028 * S, rBody * 0.23);
  const panelW = rBody * 1.18;
  const panelH = bodyH * 0.44;
  const panelD = 0.032 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.8, 2.45);

  const L = strictLayout({
    S, rBody, footH, bodyH, collarH, lidH, lidHingeY, lidHingeZ,
    rVent, panelW, panelH, panelD, smooth, hasRiceAndPaddle
  });

  const matBody = makeMat('mat_cooker_body', 'primary_surface', {
    color: pal.body, roughness: 0.36, metalness: 0.06, aoMode: 'warm'
  });
  const matTrim = makeMat('mat_cooker_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.80, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_cooker_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGold = makeMat('mat_cooker_gold', 'metal_hardware', {
    color: pal.gold, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matPot = makeMat('mat_cooker_pot', 'metal_hardware', {
    color: pal.pot, roughness: 0.34, metalness: 0.48, hdrMetalness: 0.78
  });
  const matRice = makeMat('mat_cooker_rice', 'cloth_accent', {
    color: '#FFFBF0', roughness: 0.88, metalness: 0.0, aoMode: 'warm'
  });
  const matPaddle = makeMat('mat_cooker_paddle', 'wood_natural', {
    color: pal.paddle, roughness: 0.70, metalness: 0.02
  });
  const matGlass = makeMat('mat_cooker_glass', 'glass_clear', {
    color: '#D8EEF8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.34, depthWrite: false
  });
  const matLedCook = makeMat('mat_cooker_led_cook', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.12,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matLedWarm = makeMat('mat_cooker_led_warm', 'emissive_core', {
    color: warmHex, roughness: 0.14, metalness: 0.12,
    emissive: warmHex, emissiveIntensity: nightMode ? 1.15 : 0.16,
    dayEmissive: warmHex, dayEmissiveIntensity: 0.16,
    nightEmissive: warmHex, nightEmissiveIntensity: 1.15
  });

  const matDisplayDecal = makeCanvasDecal('mat_cooker_display', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#18242C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3A5364';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#8FE8FF';
    ctx2d.font = 'bold 46px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('28:00', w * 0.5, h * 0.44, w - 28);
    ctx2d.fillStyle = '#FFB84D';
    ctx2d.font = 'bold 16px sans-serif';
    ctx2d.fillText('WHITE RICE  •  WARM', w * 0.5, h * 0.78, w - 28);
  }, {
    width: 256, height: 128, roughness: 0.18, metalness: 0.08, transparent: false,
    dayEmissive: '#38B8D8', dayEmissiveIntensity: 0.18,
    nightEmissive: '#5CE1FF', nightEmissiveIntensity: 0.85
  });

  const matVentDecal = makeCanvasDecal('mat_cooker_vent_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#2C323B';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#12161B';
    for (let i = -1; i <= 1; i++) {
      ctx2d.fillRect(cx - w * 0.24, cy + i * h * 0.14 - 5, w * 0.48, 10);
    }
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('STEAM', cx, h * 0.84, w * 0.56);
  }, {
    width: 192, height: 192, roughness: 0.32, metalness: 0.25, clipCircle: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cream_classic;
    const cHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_cooker_body) matByName.mat_cooker_body.color.set(p.body);
    if (matByName.mat_cooker_trim) matByName.mat_cooker_trim.color.set(p.trim);
    if (matByName.mat_cooker_steel) matByName.mat_cooker_steel.color.set(p.steel);
    if (matByName.mat_cooker_gold) matByName.mat_cooker_gold.color.set(p.gold);
    if (matByName.mat_cooker_pot) matByName.mat_cooker_pot.color.set(p.pot);
    if (matByName.mat_cooker_paddle) matByName.mat_cooker_paddle.color.set(p.paddle);
    if (matByName.mat_cooker_led_cook) {
      matByName.mat_cooker_led_cook.color.set(cHex);
      setDayEmissive(matByName.mat_cooker_led_cook, cHex, 0.22);
      setNightEmissive(matByName.mat_cooker_led_cook, cHex, 1.45);
    }
    if (matByName.mat_cooker_led_warm) {
      setDayEmissive(matByName.mat_cooker_led_warm, warmHex, 0.16);
      setNightEmissive(matByName.mat_cooker_led_warm, warmHex, 1.15);
    }
    if (matByName.mat_cooker_display) {
      setDayEmissive(matByName.mat_cooker_display, '#38B8D8', 0.18);
      setNightEmissive(matByName.mat_cooker_display, '#5CE1FF', 0.85);
    }
  });

  const bodySeg = lodSeg(26, 16);
  const ringSeg = lodSeg(22, 14);

  const skirtGeo = makeLatheProfile([
    [0, 0],
    [L.rBody * 0.84, 0],
    [L.rBody * 0.92, 0.010 * S],
    [L.rBody * 0.94, 0.028 * S],
    [0, 0.028 * S]
  ], bodySeg);
  const skirtMesh = markNamedPart(makeMesh('cooker_base_skirt', skirtGeo, matTrim));
  skirtMesh.position.set(0, L.footH * 0.55, 0);
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.025 * S, L.footH * 0.45],
    [0.024 * S, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ], lodSeg(12, 8));
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI * 0.25;
    const foot = makeMesh(`cooker_foot_${i + 1}`, footGeo, matTrim);
    foot.position.set(Math.cos(a) * L.rBody * 0.72, 0, Math.sin(a) * L.rBody * 0.72);
    animGroup.add(foot);
  }
  footGeo.dispose();

  const shellGeo = makeLatheProfile([
    [0, 0],
    [L.rBody * 0.88, 0],
    [L.rBody * 0.97, 0.020 * S],
    [L.rBody * 1.00, L.bodyH * 0.46],
    [L.rBody * 0.985, L.bodyH * 0.88],
    [L.rBody * 0.94, L.bodyH],
    [L.rBody * 0.83, L.bodyH],
    [L.rBody * 0.81, L.bodyH * 0.94],
    [L.rBody * 0.81, L.bodyH * 0.24],
    [L.rBody * 0.70, L.bodyH * 0.18],
    [0, L.bodyH * 0.18]
  ], bodySeg);
  const shellMesh = markNamedPart(makeMesh('cooker_body_shell', shellGeo, matBody));
  shellMesh.position.set(0, L.footH, 0);
  animGroup.add(shellMesh);
  shellGeo.dispose();

  const makeClosedRingPts = (radius, count) => {
    const pts = [];
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      pts.push([Math.cos(a) * radius, 0, Math.sin(a) * radius]);
    }
    return pts;
  };

  const collarGeo = makeTaperedTube(makeClosedRingPts(L.rBody * 0.96, ringSeg), 0.011 * S, ringSeg, 8, {
    closed: true, profile: 'round'
  });
  const collarMesh = markNamedPart(makeMesh('cooker_rim_collar', collarGeo, matSteel));
  collarMesh.position.set(0, L.footH + L.bodyH + 0.002 * S, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const goldBandGeo = makeTaperedTube(makeClosedRingPts(L.rBody * 0.996, ringSeg), 0.0055 * S, ringSeg, 8, {
    closed: true, profile: 'round'
  });
  const goldBand = makeMesh('cooker_mid_trim_band', goldBandGeo, matGold);
  goldBand.position.set(0, L.footH + L.bodyH * 0.84, 0);
  animGroup.add(goldBand);
  goldBandGeo.dispose();

  const potGeo = makeLatheProfile([
    [0, L.bodyH * 0.22],
    [L.rBody * 0.66, L.bodyH * 0.22],
    [L.rBody * 0.77, L.bodyH * 0.34],
    [L.rBody * 0.77, L.bodyH * 0.95],
    [L.rBody * 0.84, L.bodyH * 0.99],
    [L.rBody * 0.85, L.bodyH * 1.03],
    [L.rBody * 0.75, L.bodyH * 1.03],
    [L.rBody * 0.73, L.bodyH * 0.95],
    [L.rBody * 0.73, L.bodyH * 0.36],
    [L.rBody * 0.62, L.bodyH * 0.27],
    [0, L.bodyH * 0.27]
  ], bodySeg);
  const potMesh = markNamedPart(makeMesh('inner_pot_bowl', potGeo, matPot));
  potMesh.position.set(0, L.footH, 0);
  animGroup.add(potMesh);
  potGeo.dispose();

  if (L.hasRiceAndPaddle) {
    const riceGeo = makeSmoothBlob(L.rBody * 0.56, {
      wSeg: 14, hSeg: 10, amp: 0.06, freq: 3.4, scaleX: 1.24, scaleY: 0.44, scaleZ: 1.24, seed: 11
    });
    const riceMesh = markNamedPart(makeMesh('steamed_rice_mound', riceGeo, matRice));
    riceMesh.position.set(0, L.footH + L.bodyH * 0.74, 0);
    animGroup.add(riceMesh);
    riceGeo.dispose();

    const puffGeo = makeSmoothBlob(L.rBody * 0.16, {
      wSeg: 8, hSeg: 6, amp: 0.10, freq: 2.8, scaleX: 1.2, scaleY: 0.6, scaleZ: 1.1, seed: 23
    });
    for (const [idx, px, py, pz] of [
      [1, -0.22 * L.rBody, 0.10 * L.bodyH, 0.14 * L.rBody],
      [2, 0.24 * L.rBody, 0.09 * L.bodyH, -0.10 * L.rBody],
      [3, 0.02 * L.rBody, 0.13 * L.bodyH, -0.18 * L.rBody]
    ]) {
      const puff = makeMesh(`rice_puff_${idx}`, puffGeo, matRice);
      puff.position.set(px, L.footH + L.bodyH * 0.76 + py, pz);
      animGroup.add(puff);
    }
    puffGeo.dispose();

    const cradleGroup = makeGroup('paddle_cradle_group');
    cradleGroup.position.set(L.rBody * 1.02, L.footH + L.bodyH * 0.50, 0.02 * S);
    animGroup.add(cradleGroup);

    const cradleClipGeo = makeRoundedBox(0.028 * S, 0.056 * S, 0.044 * S, 0.008 * S, 1, L.smooth);
    const cradleClip = markNamedPart(makeMesh('paddle_cradle_clip', cradleClipGeo, matGlass));
    cradleClip.position.set(0.006 * S, 0, 0);
    cradleGroup.add(cradleClip);
    cradleClipGeo.dispose();

    const cradleMountGeo = makeRoundedBox(0.018 * S, 0.038 * S, 0.030 * S, 0.005 * S, 1, L.smooth);
    const cradleMount = makeMesh('paddle_cradle_mount', cradleMountGeo, matTrim);
    cradleMount.position.set(-0.008 * S, 0, 0);
    cradleGroup.add(cradleMount);
    cradleMountGeo.dispose();

    const paddleHost = makeGroup('rice_paddle_host');
    paddleHost.position.set(0.014 * S, -0.005 * S, 0);
    paddleHost.rotation.set(0.06, 0, -0.12);
    cradleGroup.add(paddleHost);

    const scoopGeo = makeBeveledExtrude([
      [-0.024 * S, 0.015 * S],
      [0.024 * S, 0.015 * S],
      [0.032 * S, 0.058 * S],
      [0.024 * S, 0.095 * S],
      [0, 0.106 * S],
      [-0.024 * S, 0.095 * S],
      [-0.032 * S, 0.058 * S]
    ], 0.007 * S, 0.003 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 });
    const scoopMesh = markNamedPart(makeMesh('rice_paddle_scoop', scoopGeo, matPaddle));
    paddleHost.add(scoopMesh);
    scoopGeo.dispose();

    const handleTubeGeo = makeTaperedTube([
      [0, -0.072 * S, 0],
      [0, -0.025 * S, 0],
      [0, 0.024 * S, 0]
    ], [0.008 * S, 0.009 * S, 0.010 * S], 8, 8, { profile: 'strap', aspect: 0.65 });
    const handleTube = makeMesh('rice_paddle_handle', handleTubeGeo, matPaddle);
    paddleHost.add(handleTube);
    handleTubeGeo.dispose();
  }

  const panelGroup = makeGroup('control_panel_group');
  panelGroup.position.set(0, L.footH + L.bodyH * 0.44, L.rBody * 0.94);
  panelGroup.rotation.x = -0.26;
  animGroup.add(panelGroup);

  const panelBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.panelW, L.panelH, L.panelD, 0.012 * S, 2, L.smooth));
  const panelBezel = markNamedPart(makeMesh('control_panel_bezel', panelBezelGeo, matTrim));
  panelGroup.add(panelBezel);
  panelBezelGeo.dispose();

  const dispW = L.panelW * 0.66;
  const dispH = L.panelH * 0.44;
  const dispD = 0.014 * S;
  const dispBayGeo = makeRecessedPanel(dispW, dispH, dispD, 0.007 * S, 0.008 * S, 0.003 * S, { upAxis: '+z' });
  const dispBay = markNamedPart(makeMesh('control_display_bay', dispBayGeo, matSteel));
  dispBay.position.set(0, L.panelH * 0.14, L.panelD * 0.5 + dispD * 0.35);
  panelGroup.add(dispBay);
  dispBayGeo.dispose();

  mountSurfaceDecal('control_display_screen', dispBay, matDisplayDecal, [dispW * 0.82, dispH * 0.78], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.008 * S,
    surfaceOffset: 0.002 * S,
    parent: panelGroup
  });

  const dispGlassGeo = makeRoundedBox(dispW * 0.84, dispH * 0.80, 0.003 * S, 0.001 * S, 1, 2.2);
  const dispGlass = makeMesh('control_display_glass', dispGlassGeo, matGlass, false);
  dispGlass.position.set(0, L.panelH * 0.14, L.panelD * 0.5 + dispD * 0.86);
  panelGroup.add(dispGlass);
  dispGlassGeo.dispose();

  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.013 * S, 0.010 * S, 0.004 * S, 1, 2.4));
  const btnCookGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.016 * S, 0.012 * S, 0.005 * S, 1, 2.4));
  const btnPositions = [
    ['btn_menu', -L.panelW * 0.30, matSteel, btnGeo],
    ['btn_cook', 0, matGold, btnCookGeo],
    ['btn_warm', L.panelW * 0.30, matSteel, btnGeo]
  ];
  for (const [bName, bx, bMat, bGeo] of btnPositions) {
    const btn = markNamedPart(makeMesh(bName, bGeo, bMat));
    btn.position.set(bx, -L.panelH * 0.24, L.panelD * 0.5 + 0.003 * S);
    panelGroup.add(btn);
  }
  btnGeo.dispose();
  btnCookGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);
  const ledCook = markNamedPart(makeMesh('led_cook_indicator', ledGeo, matLedCook, false));
  ledCook.position.set(-0.014 * S, -L.panelH * 0.07, L.panelD * 0.5 + 0.004 * S);
  panelGroup.add(ledCook);

  const ledWarm = markNamedPart(makeMesh('led_warm_indicator', ledGeo, matLedWarm, false));
  ledWarm.position.set(0.014 * S, -L.panelH * 0.07, L.panelD * 0.5 + 0.004 * S);
  panelGroup.add(ledWarm);
  ledGeo.dispose();

  const releaseBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.024 * S, 0.022 * S, 0.008 * S, 1, L.smooth));
  const releaseBtn = markNamedPart(makeMesh('lid_release_btn', releaseBtnGeo, matGold));
  releaseBtn.position.set(0, L.lidHingeY - 0.012 * S, L.rBody * 0.99);
  animGroup.add(releaseBtn);
  releaseBtnGeo.dispose();

  const hingeBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.074 * S, 0.052 * S, 0.036 * S, 0.010 * S, 1, L.smooth));
  const hingeBlock = markNamedPart(makeMesh('rear_hinge_block', hingeBlockGeo, matTrim));
  hingeBlock.position.set(0, L.lidHingeY - 0.028 * S, -L.rBody * 0.96);
  animGroup.add(hingeBlock);
  hingeBlockGeo.dispose();

  const hingePinGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.084 * S, 10);
  hingePinGeo.rotateZ(Math.PI * 0.5);
  const hingePin = makeMesh('rear_hinge_pin', hingePinGeo, matSteel);
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  const dewCupGroup = makeGroup('condensation_cup_group');
  const dewAng = Math.PI * 1.24;
  dewCupGroup.position.set(Math.cos(dewAng) * L.rBody * 0.98, L.footH + L.bodyH * 0.62, Math.sin(dewAng) * L.rBody * 0.98);
  dewCupGroup.rotation.y = -dewAng + Math.PI * 0.5;
  animGroup.add(dewCupGroup);

  const dewCupGeo = makeRoundedBox(0.038 * S, 0.068 * S, 0.026 * S, 0.009 * S, 1, L.smooth);
  const dewCup = markNamedPart(makeMesh('condensation_cup', dewCupGeo, matGlass));
  dewCup.position.set(0, 0, 0.008 * S);
  dewCupGroup.add(dewCup);
  dewCupGeo.dispose();

  const dewClipGeo = makeRoundedBox(0.042 * S, 0.014 * S, 0.018 * S, 0.004 * S, 1, L.smooth);
  const dewClip = makeMesh('condensation_cup_clip', dewClipGeo, matTrim);
  dewClip.position.set(0, 0.026 * S, 0.002 * S);
  dewCupGroup.add(dewClip);
  dewClipGeo.dispose();

  const inletGeo = makeRecessedPanel(0.044 * S, 0.032 * S, 0.016 * S, 0.006 * S, 0.010 * S, 0.003 * S, { upAxis: '-z' });
  const inletMesh = markNamedPart(makeMesh('power_inlet_bay', inletGeo, matTrim));
  inletMesh.position.set(0, L.footH + 0.034 * S, -L.rBody * 0.94);
  animGroup.add(inletMesh);
  inletGeo.dispose();

  const prongGeo = makeRoundedBox(0.004 * S, 0.009 * S, 0.010 * S, 0.001 * S, 1, 2.2);
  for (const [pIdx, px, py] of [[1, -0.009 * S, -0.003 * S], [2, 0, 0.005 * S], [3, 0.009 * S, -0.003 * S]]) {
    const prong = makeMesh(`power_prong_${pIdx}`, prongGeo, matSteel);
    prong.position.set(px, L.footH + 0.034 * S + py, -L.rBody * 0.94 - 0.002 * S);
    animGroup.add(prong);
  }
  prongGeo.dispose();

  const handleBossGeo = makeRoundedBox(0.018 * S, 0.024 * S, 0.048 * S, 0.006 * S, 1, L.smooth);
  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const boss = makeMesh(`side_handle_boss_${sideTag}`, handleBossGeo, matTrim);
    boss.position.set(sx * (L.rBody * 0.98), L.footH + L.bodyH * 0.78, -0.035 * S);
    animGroup.add(boss);

    const earGeo = makeTaperedTube([
      [sx * (L.rBody * 0.96), L.footH + L.bodyH * 0.78, -0.056 * S],
      [sx * (L.rBody * 1.12), L.footH + L.bodyH * 0.77, -0.048 * S],
      [sx * (L.rBody * 1.12), L.footH + L.bodyH * 0.77, -0.022 * S],
      [sx * (L.rBody * 0.96), L.footH + L.bodyH * 0.78, -0.014 * S]
    ], 0.0085 * S, 12, 8, { profile: 'round' });
    const ear = markNamedPart(makeMesh(`side_handle_${sideTag}`, earGeo, matTrim));
    animGroup.add(ear);
    earGeo.dispose();
  }
  handleBossGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-92, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.43, 0, 0] });
  const lidCenterZ = -L.lidHingeZ;

  const lidDomeGeo = makeLatheProfile([
    [0, 0.006 * S],
    [L.rBody * 0.82, 0.006 * S],
    [L.rBody * 0.92, 0],
    [L.rBody * 1.005, 0.005 * S],
    [L.rBody * 1.01, L.lidH * 0.34],
    [L.rBody * 0.92, L.lidH * 0.74],
    [L.rBody * 0.70, L.lidH * 0.96],
    [L.rBody * 0.36, L.lidH],
    [0, L.lidH]
  ], bodySeg);
  const lidDome = markNamedPart(makeMesh('cooker_lid_dome', lidDomeGeo, matBody));
  lidDome.position.set(0, 0, lidCenterZ);
  lidOffset.add(lidDome);
  lidDomeGeo.dispose();

  const innerShieldGeo = makeLatheProfile([
    [0, 0.001 * S],
    [L.rBody * 0.74, 0.001 * S],
    [L.rBody * 0.78, 0.009 * S],
    [0, 0.009 * S]
  ], lodSeg(20, 12));
  const innerShield = markNamedPart(makeMesh('lid_inner_shield', innerShieldGeo, matSteel));
  innerShield.position.set(0, -0.003 * S, lidCenterZ);
  lidOffset.add(innerShield);
  innerShieldGeo.dispose();

  const gasketGeo = makeTaperedTube(makeClosedRingPts(L.rBody * 0.80, ringSeg), 0.0065 * S, ringSeg, 8, {
    closed: true, profile: 'round'
  });
  const gasketMesh = makeMesh('lid_silicone_gasket', gasketGeo, matTrim);
  gasketMesh.position.set(0, 0.001 * S, lidCenterZ);
  lidOffset.add(gasketMesh);
  gasketGeo.dispose();

  const lidTopRingGeo = makeTaperedTube(makeClosedRingPts(L.rBody * 0.74, ringSeg), 0.005 * S, ringSeg, 8, {
    closed: true, profile: 'round'
  });
  const lidTopRing = makeMesh('lid_top_accent_ring', lidTopRingGeo, matGold);
  lidTopRing.position.set(0, L.lidH * 0.94, lidCenterZ);
  lidOffset.add(lidTopRing);
  lidTopRingGeo.dispose();

  const ventZ = lidCenterZ - L.rBody * 0.28;
  const ventGeo = makeLatheProfile([
    [0, 0],
    [L.rVent * 1.04, 0],
    [L.rVent * 1.00, 0.012 * S],
    [L.rVent * 0.86, 0.020 * S],
    [0, 0.020 * S]
  ], lodSeg(18, 12));
  const ventMesh = markNamedPart(makeMesh('steam_vent_cap', ventGeo, matSteel));
  ventMesh.position.set(0, L.lidH * 0.92, ventZ);
  lidOffset.add(ventMesh);
  ventGeo.dispose();

  mountSurfaceDecal('steam_vent_top_decal', ventMesh, matVentDecal, [L.rVent * 1.50, L.rVent * 1.50], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0035 * S,
    parent: lidOffset
  });

  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.016 * S, 0.020 * S, 0.005 * S, 1, L.smooth));
  const claspMesh = makeMesh('lid_front_clasp', claspGeo, matSteel);
  claspMesh.position.set(0, 0.008 * S, lidCenterZ + L.rBody * 0.99);
  lidOffset.add(claspMesh);
  claspGeo.dispose();

  const carryPts = [];
  const carryR = L.rBody * 1.06;
  for (let i = 0; i <= 14; i++) {
    const t = i / 14;
    const ang = -Math.PI * 0.06 + t * (Math.PI * 1.12);
    const cx = Math.cos(ang) * carryR;
    const cz = lidCenterZ - Math.sin(ang) * (L.rBody * 0.72);
    const cy = L.lidH * 0.26 + Math.sin(ang) * (L.lidH * 0.62);
    carryPts.push([cx, cy, cz]);
  }
  const carryGeo = makeTaperedTube(carryPts, 0.0085 * S, 16, 8, { profile: 'strap', aspect: 1.35 });
  const carryHandle = markNamedPart(makeMesh('lid_carry_handle', carryGeo, matTrim));
  lidOffset.add(carryHandle);
  carryGeo.dispose();

  addSocket('interior_socket', animGroup, [0, L.footH + L.bodyH * 0.72, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.006 * S, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', lidOffset, [0, L.lidH * 0.92 + 0.024 * S, ventZ], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_rice_cooker_body',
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