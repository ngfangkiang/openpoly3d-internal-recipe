// Asset: digital_rice_cooker | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Interactive countertop digital rice cooker with hinged vaulted lid, hollow pot cavity, LCD fascia, and side paddle holster.

export const meta = {
  id: 'digital_rice_cooker',
  name: 'Digital Rice Cooker',
  pack: 'retro_tech',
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
  affordances: ['placeable_surface', 'openable_container', 'kitchen_appliance', 'customizable_colorway'],
  sceneTags: ['kitchen', 'appliance', 'rice_cooker', 'digital', 'countertop', 'retro_tech', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside inner non-stick cooking pot for steamed rice, steamer tray, or food pickups',
    top_stack: 'Top center of closed lid for stacking measuring cups or small kitchen props',
    slot_1: 'Left-side holster bracket for mounting a rice serving paddle or kitchen utensil'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'pearl_white',
      options: ['pearl_white', 'brushed_steel', 'sakura_cream', 'matte_obsidian']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cookerWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.30,
      max: 0.46,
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
      min: 0.75,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Pearl White Smart Cooker',
      values: { colorway: 'pearl_white', accentColor: '', cookerWidth: 0.36, hasRiceAndPaddle: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sakura 3-Cup',
      values: { colorway: 'sakura_cream', accentColor: '', cookerWidth: 0.30, hasRiceAndPaddle: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Family Steel 10-Cup Open',
      values: { colorway: 'brushed_steel', accentColor: '', cookerWidth: 0.46, hasRiceAndPaddle: true, openAmount: 0.65, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Obsidian Night Keep-Warm',
      values: { colorway: 'matte_obsidian', accentColor: '#00E5FF', cookerWidth: 0.38, hasRiceAndPaddle: true, openAmount: 0.45, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Empty Chef Cooker',
      values: { colorway: 'brushed_steel', accentColor: '#FF9E2C', cookerWidth: 0.42, hasRiceAndPaddle: false, openAmount: 0.85, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'electric_pour_over_kettle',
    'smart_air_fryer',
    'ceramic_rice_bowl_set',
    'bamboo_steamer_basket'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['pearl_white', 'brushed_steel', 'sakura_cream', 'matte_obsidian'], 'pearl_white');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cookerWidth = clamp(options.cookerWidth, 0.30, 0.46, 0.36);
  const hasRiceAndPaddle = options.hasRiceAndPaddle !== undefined ? Boolean(options.hasRiceAndPaddle) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, cookerWidth, hasRiceAndPaddle, openAmount, nightMode, scale: scaleVal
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
    pearl_white:    { body: '#F4F1EA', trim: '#4A525D', metal: '#CFD7E0', pot: '#353B45', copper: '#C98B53', led: '#00E5FF', lcdBg: '#102532', lcdFg: '#7DF3FF' },
    brushed_steel:  { body: '#C4CCD4', trim: '#2E343D', metal: '#DCE3EB', pot: '#2C313A', copper: '#D4A24C', led: '#FF9E2C', lcdBg: '#1D2228', lcdFg: '#FFD17A' },
    sakura_cream:   { body: '#F7E1DB', trim: '#7A5F5E', metal: '#E6CEB5', pot: '#3D373B', copper: '#D69A6B', led: '#FF5E8A', lcdBg: '#2A1D24', lcdFg: '#FFB3C9' },
    matte_obsidian: { body: '#323842', trim: '#1F242B', metal: '#9AA4B2', pot: '#242930', copper: '#B87A44', led: '#00E5FF', lcdBg: '#0B1620', lcdFg: '#5CEEFF' }
  };
  const pal = PALETTES[colorway] || PALETTES.pearl_white;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const bodyW = cookerWidth * S;
  const bodyD = cookerWidth * 1.12 * S;
  const bodyH = 0.205 * S;
  const footH = 0.022 * S;
  const skirtH = 0.036 * S;
  const wallThick = Math.max(0.032 * S, bodyW * 0.105);
  const lidH = 0.044 * S;
  const lidArchH = 0.036 * S;
  const lidHingeY = footH + bodyH;
  const lidHingeZ = -bodyD * 0.5 + 0.012 * S;
  const rPot = Math.min(bodyW, bodyD) * 0.5 - wallThick - 0.008 * S;
  const rVent = 0.044 * S;
  const rFoot = 0.024 * S;
  const handleY = footH + bodyH * 0.64;
  const handleZ = -0.018 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);

  const L = strictLayout({
    S, bodyW, bodyD, bodyH, footH, skirtH, wallThick,
    lidH, lidArchH, lidHingeY, lidHingeZ,
    rPot, rVent, rFoot, handleY, handleZ, smooth
  });

  const matBody = makeMat('mat_cooker_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.05, clearcoat: 0.22, clearcoatRoughness: 0.34,
    aoMode: 'warm', weathering: 'none'
  });
  const matTrim = makeMat('mat_cooker_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.64, metalness: 0.06, microTexture: true, microKind: 'panel_lines'
  });
  const matMetal = makeMat('mat_cooker_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
  });
  const matPot = makeMat('mat_cooker_pot', 'metal_hardware', {
    color: pal.pot, roughness: 0.30, metalness: 0.50, hdrMetalness: 0.82
  });
  const matCopper = makeMat('mat_cooker_copper', 'metal_hardware', {
    color: pal.copper, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
  });
  const matRubber = makeMat('mat_cooker_rubber', 'stone_mineral', {
    color: '#2B3038', roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_cooker_glass', 'glass_clear', {
    color: '#D8EEF8', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.44, depthWrite: false
  });
  const matRice = makeMat('mat_cooker_rice', 'cloth_accent', {
    color: '#FAF6EE', roughness: 0.84, metalness: 0.0
  });
  const matPaddle = makeMat('mat_cooker_paddle', 'primary_surface', {
    color: '#FDFBF7', roughness: 0.48, metalness: 0.02
  });
  const matLed = makeMat('mat_cooker_led', 'emissive_core', {
    color: ledHex, roughness: 0.14, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.32,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matLcdDecal = makeCanvasDecal('mat_cooker_lcd', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.lcdBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.lcdFg;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    ctx2d.fillStyle = pal.lcdFg;
    ctx2d.font = 'bold 112px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('0:35', w * 0.5, h * 0.44, w - 64);

    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('WHITE RICE  •  KEEP WARM', w * 0.5, h * 0.80, w - 48);

    ctx2d.fillStyle = 'rgba(255,255,255,0.22)';
    ctx2d.fillRect(28, 26, 92, 24);
    ctx2d.fillStyle = pal.lcdFg;
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('IH PRO', 74, 38, 84);
  }, {
    width: 512, height: 256, roughness: 0.18, metalness: 0.08, transparent: false,
    dayEmissive: pal.lcdFg, dayEmissiveIntensity: 0.24,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.15,
    nightUseAccent: true
  });

  const matVentDecal = makeCanvasDecal('mat_cooker_vent_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4DCE6';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#E6ECF2';
    for (const sx of [-0.18, 0, 0.18]) {
      ctx2d.fillRect(w * (0.5 + sx) - 8, h * 0.28, 16, h * 0.26);
    }
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('STEAM', w * 0.5, h * 0.72, w * 0.62);
  }, { width: 256, height: 256, roughness: 0.34, metalness: 0.35, clipCircle: true });

  const matSpecDecal = makeCanvasDecal('mat_cooker_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#DCE2E8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#38404A';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#1E242B';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MODEL RC-500D IH', 20, 34, w - 40);
    ctx2d.font = '18px monospace';
    ctx2d.fillText('220-240V ~ 50Hz  860W', 20, 68, w - 40);
    ctx2d.fillText('CAP: 1.8L  CE  IPX1', 20, 98, w - 40);
  }, { width: 256, height: 128, roughness: 0.42, metalness: 0.22, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.pearl_white;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_cooker_body) matByName.mat_cooker_body.color.set(p.body);
    if (matByName.mat_cooker_trim) matByName.mat_cooker_trim.color.set(p.trim);
    if (matByName.mat_cooker_metal) matByName.mat_cooker_metal.color.set(p.metal);
    if (matByName.mat_cooker_pot) matByName.mat_cooker_pot.color.set(p.pot);
    if (matByName.mat_cooker_copper) matByName.mat_cooker_copper.color.set(p.copper);
    if (matByName.mat_cooker_led) {
      matByName.mat_cooker_led.color.set(lHex);
      setDayEmissive(matByName.mat_cooker_led, lHex, 0.32);
      setNightEmissive(matByName.mat_cooker_led, lHex, 1.45);
    }
    if (matByName.mat_cooker_lcd) {
      setDayEmissive(matByName.mat_cooker_lcd, p.lcdFg, 0.24);
      setNightEmissive(matByName.mat_cooker_lcd, lHex, 1.15);
    }
  });

  // 1. Feet & Lower Thermal Skirt
  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot * 0.88, 0], [L.rFoot, L.footH * 0.45],
    [L.rFoot * 0.92, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 14);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`cooker_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.36), 0, sz * (L.bodyD * 0.36));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const skirtGeo = makeRoundedBox(L.bodyW * 0.96, L.skirtH, L.bodyD * 0.96, 0.018 * S, { segments: 2, smoothness: L.smooth, taper: 1.04 });
  const skirtMesh = markNamedPart(makeMesh('cooker_base_skirt', skirtGeo, matTrim));
  skirtMesh.position.set(0, L.footH + L.skirtH * 0.5, 0);
  animGroup.add(skirtMesh);
  skirtGeo.dispose();

  // 2. Main Hollow Cooker Body & Upper Rim Collar
  const bodyGeo = makeRecessedPanel(L.bodyW, L.bodyH - L.skirtH * 0.5, L.bodyD, L.wallThick, (L.bodyH - L.skirtH * 0.5) * 0.82, 0.026 * S, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('cooker_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.footH + L.skirtH * 0.5 + (L.bodyH - L.skirtH * 0.5) * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  const collarPts = [
    [-L.bodyW * 0.48, L.lidHingeY - 0.008 * S, -L.bodyD * 0.48],
    [ L.bodyW * 0.48, L.lidHingeY - 0.008 * S, -L.bodyD * 0.48],
    [ L.bodyW * 0.48, L.lidHingeY - 0.008 * S,  L.bodyD * 0.48],
    [-L.bodyW * 0.48, L.lidHingeY - 0.008 * S,  L.bodyD * 0.48]
  ];
  const collarGeo = bakeConvexEdgeHighlight(makeTaperedTube(collarPts, 0.011 * S, 24, 8, { closed: true, profile: 'strap', aspect: 0.72 }));
  const collarMesh = markNamedPart(makeMesh('cooker_rim_collar', collarGeo, matMetal));
  animGroup.add(collarMesh);
  collarGeo.dispose();

  // 3. Inner Non-Stick Cooking Pot & Thermal Copper Rim
  const potH = (L.bodyH - L.skirtH * 0.5) * 0.76;
  const potY0 = L.lidHingeY - potH - 0.006 * S;
  const potGeo = makeLatheProfile([
    [0, 0], [L.rPot * 0.72, 0], [L.rPot * 0.94, potH * 0.18],
    [L.rPot * 0.96, potH * 0.92], [L.rPot * 1.06, potH],
    [L.rPot * 0.91, potH], [L.rPot * 0.88, potH * 0.20],
    [L.rPot * 0.68, 0.014 * S], [0, 0.014 * S]
  ], 24);
  const potMesh = markNamedPart(makeMesh('cooker_inner_pot', potGeo, matPot));
  potMesh.position.set(0, potY0, 0);
  animGroup.add(potMesh);
  potGeo.dispose();

  const potRimGeo = new THREE.TorusGeometry(L.rPot * 1.01, 0.0055 * S, 8, 24);
  const potRimMesh = makeMesh('cooker_pot_copper_rim', potRimGeo, matCopper);
  potRimMesh.rotation.x = Math.PI / 2;
  potRimMesh.position.set(0, potY0 + potH - 0.002 * S, 0);
  animGroup.add(potRimMesh);
  potRimGeo.dispose();

  // 4. Optional Steamed Rice Mound & Side Paddle Holster + Scoop
  if (hasRiceAndPaddle) {
    const riceGeo = makeSmoothBlob(L.rPot * 0.78, {
      wSeg: 14, hSeg: 10, amp: 0.05, freq: 5.2, scaleX: 1.04, scaleY: 0.34, scaleZ: 1.04, seed: 19
    });
    const riceMesh = markNamedPart(makeMesh('cooker_steamed_rice', riceGeo, matRice));
    riceMesh.position.set(0, potY0 + potH * 0.66, 0);
    animGroup.add(riceMesh);
    riceGeo.dispose();

    const holsterGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.068 * S, 0.044 * S, 0.008 * S, { segments: 2, smoothness: L.smooth }));
    const holsterMesh = markNamedPart(makeMesh('cooker_paddle_holster', holsterGeo, matTrim));
    holsterMesh.position.set(L.bodyW * 0.5 + 0.010 * S, L.footH + L.bodyH * 0.48, 0.035 * S);
    animGroup.add(holsterMesh);
    holsterGeo.dispose();

    const paddleHeadGeo = makeBeveledExtrude([
      [-0.028 * S, 0], [0.028 * S, 0], [0.036 * S, 0.052 * S],
      [0.022 * S, 0.088 * S], [-0.022 * S, 0.088 * S], [-0.036 * S, 0.052 * S]
    ], 0.008 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.008 * S, bevelSegments: 1 });
    const paddleHead = markNamedPart(makeMesh('cooker_rice_paddle_head', paddleHeadGeo, matPaddle));
    paddleHead.position.set(L.bodyW * 0.5 + 0.024 * S, L.footH + L.bodyH * 0.56, 0.035 * S);
    paddleHead.rotation.set(0.08, Math.PI / 2, -0.14);
    animGroup.add(paddleHead);
    paddleHeadGeo.dispose();

    const paddleHandleGeo = makeTaperedTube([
      [0, -0.072 * S, 0], [0, -0.025 * S, 0.004 * S], [0, 0.012 * S, 0]
    ], [0.009 * S, 0.007 * S, 0.008 * S], 10, 8, { profile: 'strap', aspect: 0.55 });
    const paddleHandle = makeMesh('cooker_rice_paddle_handle', paddleHandleGeo, matPaddle);
    paddleHandle.position.set(L.bodyW * 0.5 + 0.018 * S, L.footH + L.bodyH * 0.54, 0.035 * S);
    paddleHandle.rotation.z = -0.14;
    animGroup.add(paddleHandle);
    paddleHandleGeo.dispose();
  }

  // 5. Sloped Front Digital Control Fascia (+Z Hero Face)
  const fasciaW = L.bodyW * 0.72;
  const fasciaH = 0.105 * S;
  const fasciaD = 0.036 * S;
  const fasciaPivot = makeOffsetGroup(animGroup, 'control_fascia_group', {
    rot: [-0.32, 0, 0],
    pos: [0, L.footH + L.bodyH * 0.62, L.bodyD * 0.5 + 0.004 * S]
  });

  const fasciaGeo = bakeConvexEdgeHighlight(makeRoundedBox(fasciaW, fasciaH, fasciaD, 0.012 * S, { segments: 2, smoothness: L.smooth }));
  const fasciaMesh = markNamedPart(makeMesh('cooker_control_fascia', fasciaGeo, matTrim));
  fasciaPivot.add(fasciaMesh);
  fasciaGeo.dispose();

  const lcdBezelGeo = makeRoundedBox(fasciaW * 0.68, fasciaH * 0.46, 0.012 * S, 0.005 * S, { segments: 1, smoothness: 2.6 });
  const lcdBezel = markNamedPart(makeMesh('cooker_lcd_bezel', lcdBezelGeo, matMetal));
  lcdBezel.position.set(0, fasciaH * 0.16, fasciaD * 0.5 + 0.001 * S);
  fasciaPivot.add(lcdBezel);
  lcdBezelGeo.dispose();

  mountSurfaceDecal('cooker_lcd_screen', lcdBezel, matLcdDecal, [fasciaW * 0.62, fasciaH * 0.38], {
    face: '+z',
    surfaceOffset: 0.003 * S,
    parent: fasciaPivot
  });

  const startBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.058 * S, 0.022 * S, 0.014 * S, 0.006 * S, { segments: 1, smoothness: 2.5 }));
  const startBtn = markNamedPart(makeMesh('cooker_btn_start', startBtnGeo, matMetal));
  startBtn.position.set(0, -fasciaH * 0.25, fasciaD * 0.5 + 0.004 * S);
  fasciaPivot.add(startBtn);
  startBtnGeo.dispose();

  const startLedGeo = makeRoundedBox(0.036 * S, 0.006 * S, 0.006 * S, 0.002 * S, { segments: 1, smoothness: 2.4 });
  const startLed = makeMesh('cooker_start_led', startLedGeo, matLed, false);
  startLed.position.set(0, -fasciaH * 0.25, fasciaD * 0.5 + 0.010 * S);
  fasciaPivot.add(startLed);
  startLedGeo.dispose();

  const sideBtnGeo = makeRoundedBox(0.028 * S, 0.018 * S, 0.012 * S, 0.005 * S, { segments: 1, smoothness: 2.4 });
  const pipGeo = new THREE.SphereGeometry(0.0045 * S, 8, 6);
  for (const [bIdx, bx] of [[1, -fasciaW * 0.32], [2, -fasciaW * 0.18], [3, fasciaW * 0.18], [4, fasciaW * 0.32]]) {
    const btn = makeMesh(`cooker_btn_fn_${bIdx}`, sideBtnGeo, matBody);
    btn.position.set(bx, -fasciaH * 0.25, fasciaD * 0.5 + 0.003 * S);
    fasciaPivot.add(btn);
  }
  for (const [pIdx, px] of [[1, -fasciaW * 0.28], [2, fasciaW * 0.28]]) {
    const pip = makeMesh(`cooker_status_pip_${pIdx}`, pipGeo, matLed, false);
    pip.position.set(px, -fasciaH * 0.09, fasciaD * 0.5 + 0.005 * S);
    fasciaPivot.add(pip);
  }
  sideBtnGeo.dispose();
  pipGeo.dispose();

  // Front Lid-Release Thumb Latch
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.024 * S, 0.026 * S, 0.007 * S, { segments: 2, smoothness: L.smooth }));
  const latchMesh = markNamedPart(makeMesh('cooker_lid_latch', latchGeo, matMetal));
  latchMesh.position.set(0, L.lidHingeY - 0.014 * S, L.bodyD * 0.5 + 0.008 * S);
  animGroup.add(latchMesh);
  latchGeo.dispose();

  // 6. Right-Side Condensation Dew Collector Cup (-X Hero Asymmetry)
  const cupBracketGeo = makeRoundedBox(0.022 * S, 0.056 * S, 0.042 * S, 0.006 * S, { segments: 1, smoothness: L.smooth });
  const cupBracket = makeMesh('cooker_dew_bracket', cupBracketGeo, matTrim);
  cupBracket.position.set(-L.bodyW * 0.5 - 0.004 * S, L.footH + L.bodyH * 0.58, -L.bodyD * 0.22);
  animGroup.add(cupBracket);
  cupBracketGeo.dispose();

  const cupGeo = makeRoundedBox(0.026 * S, 0.068 * S, 0.036 * S, 0.008 * S, { segments: 2, smoothness: L.smooth, taper: 1.08 });
  const cupMesh = markNamedPart(makeMesh('cooker_dew_collector', cupGeo, matGlass, false));
  cupMesh.position.set(-L.bodyW * 0.5 - 0.016 * S, L.footH + L.bodyH * 0.54, -L.bodyD * 0.22);
  animGroup.add(cupMesh);
  cupGeo.dispose();

  // 7. Rear Utility Bay (Back-3/4 Polish: IEC Power Socket, Louvers, Rating Plate, Hinge Knuckle)
  const powerBayGeo = makeRecessedPanel(0.058 * S, 0.038 * S, 0.022 * S, 0.008 * S, 0.014 * S, 0.004 * S, { upAxis: '-z' });
  const powerBay = markNamedPart(makeMesh('cooker_power_bay', powerBayGeo, matTrim));
  powerBay.position.set(-L.bodyW * 0.22, L.footH + L.skirtH + 0.036 * S, -L.bodyD * 0.5 - 0.002 * S);
  animGroup.add(powerBay);
  powerBayGeo.dispose();

  const prongGeo = makeRoundedBox(0.004 * S, 0.008 * S, 0.012 * S, 0.001 * S, { segments: 1 });
  for (const [pi, px, py] of [[1, -0.012, -0.004], [2, 0.012, -0.004], [3, 0, 0.006]]) {
    const prong = makeMesh(`cooker_iec_prong_${pi}`, prongGeo, matCopper);
    prong.position.set(-L.bodyW * 0.22 + px * S, L.footH + L.skirtH + 0.036 * S + py * S, -L.bodyD * 0.5 - 0.003 * S);
    animGroup.add(prong);
  }
  prongGeo.dispose();

  const louverGeo = makeRoundedBox(L.bodyW * 0.34, 0.007 * S, 0.010 * S, 0.002 * S, { segments: 1 });
  for (let li = 0; li < 4; li++) {
    const louver = makeMesh(`cooker_rear_louver_${li + 1}`, louverGeo, matTrim);
    louver.position.set(L.bodyW * 0.20, L.footH + L.skirtH + 0.016 * S + li * 0.015 * S, -L.bodyD * 0.5 - 0.002 * S);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  mountSurfaceDecal('cooker_spec_plate', bodyMesh, matSpecDecal, [0.11 * S, 0.052 * S], {
    face: '-z',
    offsetUV: [0, 0.025 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const hingeKnuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.038 * S, 0.040 * S, 0.012 * S, { segments: 2, smoothness: L.smooth }));
  const hingeKnuckle = markNamedPart(makeMesh('cooker_rear_hinge_housing', hingeKnuckleGeo, matTrim));
  hingeKnuckle.position.set(0, L.lidHingeY - 0.004 * S, -L.bodyD * 0.5 - 0.004 * S);
  animGroup.add(hingeKnuckle);
  hingeKnuckleGeo.dispose();

  // 8. Articulated Bail Carry Handle (Folded Rear-Low to Clear Full Lid Arc)
  const bossGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0], [0.018 * S, 0.018 * S], [0.013 * S, 0.024 * S], [0, 0.024 * S]
  ], 12);
  for (const sx of [-1, 1]) {
    const boss = makeMesh(`cooker_handle_boss_${sx > 0 ? 'l' : 'r'}`, bossGeo, matMetal);
    boss.rotation.z = sx > 0 ? -Math.PI / 2 : Math.PI / 2;
    boss.position.set(sx * (L.bodyW * 0.5 - 0.004 * S), L.handleY, L.handleZ);
    animGroup.add(boss);
  }
  bossGeo.dispose();

  const handlePivot = markNamedPart(mountPivotAtLocal('handle_pivot', animGroup, [0, L.handleY, L.handleZ], {
    role: 'carry_handle',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 80] }
  }));
  const handleOffset = makeOffsetGroup(handlePivot, 'handle_rest_offset', { rot: [0, 0, 0] });
  const hSpanX = L.bodyW * 0.5 + 0.020 * S;
  const hRearZ = -L.bodyD * 0.5 - 0.034 * S - L.handleZ;
  const bailGeo = makeTaperedTube([
    [-hSpanX, 0, 0],
    [-hSpanX, -0.010 * S, hRearZ * 0.55],
    [-hSpanX * 0.82, -0.016 * S, hRearZ],
    [0, -0.018 * S, hRearZ - 0.008 * S],
    [ hSpanX * 0.82, -0.016 * S, hRearZ],
    [ hSpanX, -0.010 * S, hRearZ * 0.55],
    [ hSpanX, 0, 0]
  ], 0.0095 * S, 24, 8, { profile: 'strap', aspect: 0.65 });
  const bailMesh = markNamedPart(makeMesh('cooker_carry_handle', bailGeo, matTrim));
  handleOffset.add(bailMesh);
  bailGeo.dispose();

  // 9. Hinged Domed Lid Assembly (Zeroed Rest Pose + Hollow Vault + Inner Plate + Top Steam Vent)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });
  const lidCenterZ = -L.lidHingeZ;

  const lidGeo = makeVaultedChestBox(L.bodyW * 0.97, L.bodyW * 0.88, L.lidH, L.bodyD * 0.97, L.bodyD * 0.88, L.lidArchH, {
    hollow: true, wallThickness: 0.024 * S
  });
  const lidMesh = markNamedPart(makeMesh('cooker_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, lidCenterZ);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Inner Stainless Condensation Plate & Silicone Gasket (Visible When Open)
  const innerPlateGeo = makeLatheProfile([
    [0, 0], [L.rPot * 0.92, 0], [L.rPot * 0.95, 0.008 * S], [0, 0.008 * S]
  ], 20);
  const innerPlate = markNamedPart(makeMesh('cooker_inner_lid_plate', innerPlateGeo, matMetal));
  innerPlate.position.set(0, 0.004 * S, lidCenterZ);
  lidOffset.add(innerPlate);
  innerPlateGeo.dispose();

  const gasketGeo = new THREE.TorusGeometry(L.rPot * 0.94, 0.0065 * S, 8, 24);
  const gasketMesh = makeMesh('cooker_lid_gasket', gasketGeo, matRubber);
  gasketMesh.rotation.x = Math.PI / 2;
  gasketMesh.position.set(0, 0.004 * S, lidCenterZ);
  lidOffset.add(gasketMesh);
  gasketGeo.dispose();

  // Top Lid Metallic Accent Strip & Removable Steam Vent Cap (Top-Down Hero Detail)
  const lidStripGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bodyW * 0.56, 0.010 * S, 0.024 * S, 0.004 * S, { segments: 1, smoothness: 2.5 }));
  const lidStrip = makeMesh('cooker_lid_accent_strip', lidStripGeo, matMetal);
  lidStrip.position.set(0, L.lidH + L.lidArchH - 0.006 * S, lidCenterZ + L.bodyD * 0.24);
  lidOffset.add(lidStrip);
  lidStripGeo.dispose();

  const ventCapGeo = makeLatheProfile([
    [0, 0], [L.rVent * 1.12, 0], [L.rVent * 1.06, 0.014 * S],
    [L.rVent * 0.88, 0.024 * S], [0, 0.024 * S]
  ], 20);
  const ventCap = markNamedPart(makeMesh('cooker_steam_vent_cap', ventCapGeo, matMetal));
  ventCap.position.set(0, L.lidH + L.lidArchH - 0.008 * S, lidCenterZ - L.bodyD * 0.14);
  lidOffset.add(ventCap);
  ventCapGeo.dispose();

  mountSurfaceDecal('cooker_steam_vent_icon', ventCap, matVentDecal, [L.rVent * 1.56, L.rVent * 1.56], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.003 * S,
    parent: lidOffset
  });

  // 10. Sockets & Analytical Physics Collider
  addSocket('interior_socket', animGroup, [0, potY0 + potH * 0.55, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.lidArchH + 0.006 * S, lidCenterZ + L.bodyD * 0.12], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.bodyW * 0.5 + 0.024 * S, L.footH + L.bodyH * 0.52, 0.035 * S], [0, Math.PI / 2, 0], {
    accepts: ['prop_small', 'tool']
  });

  addAutoCollider(animGroup, {
    name: 'col_cooker_body',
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