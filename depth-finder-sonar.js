// Asset: depth_finder_sonar | Pack: fishing_cozy | OpenPoly3D V1.0 Recipe
// Marine depth finder & fishfinder sonar on gimbal bracket with hinged sun/weather cover
export const meta = {
  id: 'depth_finder_sonar',
  name: 'Depth Finder Sonar',
  pack: 'fishing_cozy',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_console', 'fishing_instrument', 'customizable_colorway'],
  sceneTags: ['fishing', 'boat', 'marine', 'sonar', 'depth_finder', 'prop', 'instrument', 'cozy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Front sonar display focal center for status ping VFX or overlays',
    top_stack: 'Top of hinged weather hood for small marine charms or compass props',
    slot_1: 'Deck mount side slot for small fishing tackle or sensor accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'deep_marine',
      options: ['deep_marine', 'coast_guard', 'brass_nautical']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    screenWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.36,
      min: 0.26,
      max: 0.46,
      step: 0.02
    },
    hasTransducerKit: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.75,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Marine Fishfinder Pro',
      values: { colorway: 'deep_marine', accentColor: '', screenWidth: 0.36, hasTransducerKit: true, openAmount: 0.75, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Stowed Unit',
      values: { colorway: 'coast_guard', accentColor: '', screenWidth: 0.26, hasTransducerKit: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Wide Chartplotter Rig',
      values: { colorway: 'brass_nautical', accentColor: '', screenWidth: 0.46, hasTransducerKit: true, openAmount: 0.85, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Night Fishing Sonar',
      values: { colorway: 'deep_marine', accentColor: '#00E5FF', screenWidth: 0.38, hasTransducerKit: true, openAmount: 0.8, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Minimal Console Display',
      values: { colorway: 'coast_guard', accentColor: '#FF9E2C', screenWidth: 0.34, hasTransducerKit: false, openAmount: 0.65, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'wooden_fishing_tackle_box',
    'marine_compass_binnacle',
    'boat_steering_helm',
    'cozy_bait_bucket'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeBeveledExtrude, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['deep_marine', 'coast_guard', 'brass_nautical'], 'deep_marine');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const screenWidth = clamp(options.screenWidth, 0.26, 0.46, 0.36);
  const hasTransducerKit = options.hasTransducerKit !== undefined ? Boolean(options.hasTransducerKit) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.75);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, screenWidth, hasTransducerKit, openAmount, nightMode, scale: scaleVal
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
    deep_marine:    { body: '#2B4257', trim: '#1E2A36', rubber: '#232830', metal: '#B8C4D0', brass: '#D4A24C', glow: '#00E5FF', keyAccent: '#FF9E2C' },
    coast_guard:    { body: '#D9533F', trim: '#F2EFE9', rubber: '#262B33', metal: '#C4CDD6', brass: '#E0B252', glow: '#38F29A', keyAccent: '#FFD166' },
    brass_nautical: { body: '#2F5249', trim: '#3D2E22', rubber: '#252320', metal: '#9AA8B5', brass: '#DDA84B', glow: '#FFB838', keyAccent: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.deep_marine;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);
  const keypadW = 0.088 * S;
  const bezelBorder = 0.018 * S;
  const screenW = screenWidth * S;
  const screenH = Math.max(0.18 * S, screenW * 0.66);
  const headW = screenW + keypadW + bezelBorder * 2.4;
  const headH = screenH + bezelBorder * 2.8;
  const headD = 0.115 * S;

  const padH = 0.010 * S;
  const basePlateH = 0.024 * S;
  const rBase = Math.max(0.085 * S, headW * 0.24);
  const pedestalH = 0.048 * S;
  const rPedestal = 0.036 * S;
  const gimbalBarH = 0.024 * S;
  const gimbalBarD = 0.056 * S;
  const gimbalArmW = 0.022 * S;
  const gimbalSpanW = headW + gimbalArmW * 2 + 0.018 * S;
  const gimbalBarY = padH + basePlateH + pedestalH;
  const gimbalArmH = headH * 0.56 + 0.038 * S;
  const gimbalY = gimbalBarY + gimbalBarH * 0.5 + gimbalArmH - 0.024 * S;

  const rKnob = 0.026 * S;
  const rDial = 0.020 * S;
  const rBolt = 0.008 * S;
  const rPod = 0.028 * S;
  const podLen = 0.135 * S;
  const rCable = 0.0065 * S;
  const rAnt = 0.0075 * S;

  const screenCenterX = -keypadW * 0.46;
  const keypadCenterX = headW * 0.5 - keypadW * 0.56;
  const lidHingeY = headH * 0.5;
  const lidHingeZ = -headD * 0.24;
  const podX = -(gimbalSpanW * 0.5 + rKnob + rPod + 0.045 * S);
  const podZ = 0.018 * S;

  const L = strictLayout({
    S, smooth, keypadW, bezelBorder, screenW, screenH, headW, headH, headD,
    padH, basePlateH, rBase, pedestalH, rPedestal, gimbalBarH, gimbalBarD,
    gimbalArmW, gimbalSpanW, gimbalBarY, gimbalArmH, gimbalY,
    rKnob, rDial, rBolt, rPod, podLen, rCable, rAnt,
    screenCenterX, keypadCenterX, lidHingeY, lidHingeZ, podX, podZ
  });

  const matBody = makeMat('mat_sonar_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.08, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_sonar_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.54, metalness: 0.12
  });
  const matRubber = makeMat('mat_sonar_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_sonar_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBrass = makeMat('mat_sonar_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.55, hdrMetalness: 0.88
  });
  const matGlass = makeMat('mat_sonar_glass', 'glass_clear', {
    color: '#AEE8FF', roughness: 0.10, metalness: 0.14,
    transparent: true, opacity: 0.22, depthWrite: false, side: THREE.FrontSide
  });
  const matLed = makeMat('mat_sonar_led', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matKeyGlow = makeMat('mat_sonar_key_glow', 'emissive_core', {
    color: pal.keyAccent, roughness: 0.36, metalness: 0.05,
    emissive: pal.keyAccent, emissiveIntensity: nightMode ? 1.15 : 0.16,
    dayEmissive: pal.keyAccent, dayEmissiveIntensity: 0.16,
    nightEmissive: pal.keyAccent, nightEmissiveIntensity: 1.15,
    nightUseAccent: false
  });

  const matScreen = makeCanvasDecal('mat_sonar_screen', (ctx2d, w, h) => {
    const bg = ctx2d.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#071B2B');
    bg.addColorStop(0.58, '#0D334D');
    bg.addColorStop(1, '#12425C');
    ctx2d.fillStyle = bg;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = 'rgba(0, 229, 255, 0.22)';
    ctx2d.lineWidth = 2;
    for (let i = 1; i <= 4; i++) {
      const gy = Math.round((h * 0.18) + i * (h * 0.17));
      ctx2d.beginPath();
      ctx2d.moveTo(14, gy);
      ctx2d.lineTo(w - 14, gy);
      ctx2d.stroke();
    }
    for (let i = 1; i <= 5; i++) {
      const gx = Math.round(i * (w / 6));
      ctx2d.beginPath();
      ctx2d.moveTo(gx, 46);
      ctx2d.lineTo(gx, h - 18);
      ctx2d.stroke();
    }

    ctx2d.beginPath();
    ctx2d.moveTo(0, h);
    const pts = [
      [0, h * 0.78], [w * 0.14, h * 0.74], [w * 0.28, h * 0.80],
      [w * 0.44, h * 0.69], [w * 0.60, h * 0.76], [w * 0.78, h * 0.65],
      [w * 0.90, h * 0.71], [w, h * 0.68], [w, h]
    ];
    for (const [px, py] of pts) ctx2d.lineTo(px, py);
    ctx2d.closePath();
    const bedGrad = ctx2d.createLinearGradient(0, h * 0.62, 0, h);
    bedGrad.addColorStop(0, '#FFD166');
    bedGrad.addColorStop(0.32, '#FF8C32');
    bedGrad.addColorStop(0.75, '#B83B1D');
    bedGrad.addColorStop(1, '#54190E');
    ctx2d.fillStyle = bedGrad;
    ctx2d.fill();

    ctx2d.strokeStyle = '#FFF3B0';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    for (let i = 0; i < pts.length - 1; i++) {
      const [px, py] = pts[i];
      if (i === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.stroke();

    const fishEchoes = [
      [w * 0.24, h * 0.44, 26, '#00E5FF'],
      [w * 0.50, h * 0.36, 32, '#5CFF8D'],
      [w * 0.67, h * 0.50, 22, '#FFD166'],
      [w * 0.38, h * 0.56, 20, '#00E5FF']
    ];
    for (const [fx, fy, fr, fc] of fishEchoes) {
      ctx2d.strokeStyle = fc;
      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.arc(fx, fy + fr * 0.4, fr, Math.PI * 1.18, Math.PI * 1.82);
      ctx2d.stroke();
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.beginPath();
      ctx2d.arc(fx, fy - fr * 0.58, 3.5, 0, Math.PI * 2);
      ctx2d.fill();
    }

    ctx2d.fillStyle = 'rgba(5, 16, 28, 0.82)';
    ctx2d.fillRect(0, 0, w, 56);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 2;
    ctx2d.beginPath();
    ctx2d.moveTo(0, 56);
    ctx2d.lineTo(w, 56);
    ctx2d.stroke();

    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.fillText('14.8m', 16, 40, 150);

    ctx2d.fillStyle = '#FFD166';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('21.4C  200kHz', 180, 36, 190);

    ctx2d.fillStyle = '#5CFF8D';
    ctx2d.font = 'bold 18px monospace';
    ctx2d.fillText('CHIRP', w - 92, 36, 80);

    ctx2d.fillStyle = 'rgba(190, 240, 255, 0.85)';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('5m', w - 44, Math.round(h * 0.34), 36);
    ctx2d.fillText('10m', w - 48, Math.round(h * 0.51), 40);
    ctx2d.fillText('15m', w - 48, Math.round(h * 0.68), 40);
  }, {
    width: 512, height: 340, roughness: 0.24, metalness: 0.05, transparent: false,
    emissive: glowHex, emissiveIntensity: nightMode ? 0.92 : 0.34,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.34,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.92,
    nightUseAccent: true
  });

  const matRearPlate = makeCanvasDecal('mat_sonar_rear_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B222A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9FB0C2';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#DCE6F0';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('SONAR-X200', 22, 44, w - 44);
    ctx2d.fillStyle = '#9FB0C2';
    ctx2d.font = 'bold 16px monospace';
    ctx2d.fillText('IPX7 MARINE  12V DC', 22, 74, w - 44);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillText('50/200 kHz CHIRP', 22, 102, w - 44);
  }, { width: 256, height: 128, roughness: 0.38, metalness: 0.25 });

  const matLidBadge = makeCanvasDecal('mat_sonar_lid_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#182430';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2EFE9';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('DEPTH FINDER', 20, 48, w - 40);
  }, { width: 256, height: 72, roughness: 0.42, metalness: 0.18 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.deep_marine;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_sonar_body) matByName.mat_sonar_body.color.set(p.body);
    if (matByName.mat_sonar_trim) matByName.mat_sonar_trim.color.set(p.trim);
    if (matByName.mat_sonar_rubber) matByName.mat_sonar_rubber.color.set(p.rubber);
    if (matByName.mat_sonar_metal) matByName.mat_sonar_metal.color.set(p.metal);
    if (matByName.mat_sonar_brass) matByName.mat_sonar_brass.color.set(p.brass);
    if (matByName.mat_sonar_led) {
      matByName.mat_sonar_led.color.set(gHex);
      setDayEmissive(matByName.mat_sonar_led, gHex, 0.24);
      setNightEmissive(matByName.mat_sonar_led, gHex, 1.45);
    }
    if (matByName.mat_sonar_key_glow) {
      matByName.mat_sonar_key_glow.color.set(p.keyAccent);
      setDayEmissive(matByName.mat_sonar_key_glow, p.keyAccent, 0.16);
      setNightEmissive(matByName.mat_sonar_key_glow, p.keyAccent, 1.15);
    }
    if (matByName.mat_sonar_screen) {
      setDayEmissive(matByName.mat_sonar_screen, gHex, 0.34);
      setNightEmissive(matByName.mat_sonar_screen, gHex, 0.92);
    }
  });

  // 1. Deck Mount Plinth, Rubber Gasket & Swivel Pedestal
  const baseGroup = makeGroup('deck_mount_base');
  animGroup.add(baseGroup);

  const padGeo = makeLatheProfile([
    [0, 0], [L.rBase * 1.04, 0], [L.rBase * 1.04, L.padH * 0.7],
    [L.rBase * 0.98, L.padH], [0, L.padH]
  ], 24);
  const padMesh = markNamedPart(makeMesh('deck_rubber_pad', padGeo, matRubber));
  baseGroup.add(padMesh);
  padGeo.dispose();

  const plateGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rBase, 0], [L.rBase, L.basePlateH * 0.55],
    [L.rBase * 0.90, L.basePlateH], [L.rPedestal * 1.25, L.basePlateH + 0.008 * S],
    [0, L.basePlateH + 0.008 * S]
  ], 24));
  const plateMesh = markNamedPart(makeMesh('deck_mount_plate', plateGeo, matTrim));
  plateMesh.position.set(0, L.padH - 0.002 * S, 0);
  baseGroup.add(plateMesh);
  plateGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.012 * S, 6);
  for (let i = 0; i < 4; i++) {
    const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
    const bx = Math.cos(ang) * L.rBase * 0.74;
    const bz = Math.sin(ang) * L.rBase * 0.74;
    const bolt = makeMesh(`deck_mount_bolt_${i + 1}`, boltGeo, matMetal);
    bolt.position.set(bx, L.padH + L.basePlateH + 0.003 * S, bz);
    baseGroup.add(bolt);
  }
  boltGeo.dispose();

  const pedGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rPedestal * 1.12, 0], [L.rPedestal * 0.92, L.pedestalH * 0.35],
    [L.rPedestal * 0.86, L.pedestalH * 0.72], [L.rPedestal * 1.08, L.pedestalH * 0.88],
    [L.rPedestal * 1.08, L.pedestalH + 0.012 * S], [0, L.pedestalH + 0.012 * S]
  ], 20));
  const pedMesh = markNamedPart(makeMesh('swivel_pedestal', pedGeo, matMetal));
  pedMesh.position.set(0, L.padH + L.basePlateH - 0.004 * S, 0);
  baseGroup.add(pedMesh);
  pedGeo.dispose();

  const collarGeo = makeLatheProfile([
    [0, 0], [L.rPedestal * 1.24, 0], [L.rPedestal * 1.28, 0.010 * S],
    [L.rPedestal * 1.24, 0.020 * S], [0, 0.020 * S]
  ], 18);
  const collarMesh = makeMesh('swivel_lock_collar', collarGeo, matBrass);
  collarMesh.position.set(0, L.padH + L.basePlateH + L.pedestalH * 0.38, 0);
  baseGroup.add(collarMesh);
  collarGeo.dispose();

  // 2. U-Shaped Gimbal Cradle & Knurled Side Thumbscrews
  const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gimbalSpanW, L.gimbalBarH, L.gimbalBarD, 0.008 * S, 2, L.smooth));
  const barMesh = markNamedPart(makeMesh('gimbal_base_bar', barGeo, matTrim));
  barMesh.position.set(0, L.gimbalBarY + L.gimbalBarH * 0.5, 0);
  baseGroup.add(barMesh);
  barGeo.dispose();

  const armPts = [
    [-L.gimbalBarD * 0.46, 0],
    [L.gimbalBarD * 0.46, 0],
    [L.gimbalBarD * 0.34, L.gimbalArmH],
    [-L.gimbalBarD * 0.34, L.gimbalArmH]
  ];
  const armGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(armPts, L.gimbalArmW, 0.005 * S, {
    axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2
  }));
  const knobGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rKnob * 0.55, 0], [L.rKnob * 0.55, 0.012 * S],
    [L.rKnob, 0.015 * S], [L.rKnob, 0.030 * S],
    [L.rKnob * 0.86, 0.036 * S], [0, 0.036 * S]
  ], 16));
  const knobCapGeo = new THREE.CylinderGeometry(L.rKnob * 0.46, L.rKnob * 0.46, 0.006 * S, 12);

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const armX = sx * (L.gimbalSpanW * 0.5 - L.gimbalArmW * 0.5);
    const armMesh = markNamedPart(makeMesh(`gimbal_arm_${sideTag}`, armGeo, matTrim));
    armMesh.position.set(armX, L.gimbalBarY + L.gimbalBarH * 0.35, 0);
    baseGroup.add(armMesh);

    const knobMesh = markNamedPart(makeMesh(`gimbal_thumbscrew_${sideTag}`, knobGeo, matRubber));
    knobMesh.position.set(sx * (L.gimbalSpanW * 0.5 - 0.004 * S), L.gimbalY, 0);
    knobMesh.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    baseGroup.add(knobMesh);

    const capMesh = makeMesh(`gimbal_knob_cap_${sideTag}`, knobCapGeo, matBrass);
    capMesh.position.set(sx * (L.gimbalSpanW * 0.5 + 0.032 * S), L.gimbalY, 0);
    capMesh.rotation.z = Math.PI * 0.5;
    baseGroup.add(capMesh);

    makeStrutBetween(
      `gimbal_trunnion_shaft_${sideTag}`,
      [sx * (L.gimbalSpanW * 0.5 - L.gimbalArmW * 0.5), L.gimbalY, 0],
      [sx * (L.headW * 0.5 - 0.010 * S), L.gimbalY, 0],
      0.011 * S,
      matMetal,
      { embed: 0.006 * S, radialSeg: 10, parent: baseGroup }
    );
  }
  armGeo.dispose();
  knobGeo.dispose();
  knobCapGeo.dispose();

  // 3. Tilting Sonar Display Head (`head_tilt_pivot`)
  const headTiltPivot = markNamedPart(mountPivotAtLocal('head_tilt_pivot', animGroup, [0, L.gimbalY, 0], {
    role: 'display_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-30, 25] }
  }));

  const bodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW, L.headH, L.headD, 0.022 * S, 2, L.smooth));
  const bodyMesh = markNamedPart(makeMesh('sonar_head_housing', bodyGeo, matBody));
  headTiltPivot.add(bodyMesh);
  bodyGeo.dispose();

  const bumperGeo = makeRoundedBox(L.headW + 0.010 * S, L.headH + 0.010 * S, 0.022 * S, 0.024 * S, 2, L.smooth);
  const bumperMesh = makeMesh('sonar_rubber_bumper', bumperGeo, matRubber);
  bumperMesh.position.set(0, 0, L.headD * 0.5 - 0.018 * S);
  headTiltPivot.add(bumperMesh);
  bumperGeo.dispose();

  // Recessed Front Display Bezel, 512px Sonar Screen & Glass Lens
  const bezelW = L.screenW + L.bezelBorder * 1.4;
  const bezelH = L.screenH + L.bezelBorder * 1.4;
  const bezelD = 0.030 * S;
  const bezelRecess = 0.014 * S;
  const bezelGeo = makeRecessedPanel(bezelW, bezelH, bezelD, L.bezelBorder * 0.72, bezelRecess, 0.006 * S, { face: '+z' });
  const bezelMesh = markNamedPart(makeMesh('sonar_screen_bezel', bezelGeo, matTrim));
  bezelMesh.position.set(L.screenCenterX, 0, L.headD * 0.5 + 0.004 * S);
  headTiltPivot.add(bezelMesh);
  bezelGeo.dispose();

  mountSurfaceDecal('sonar_screen_decal', bezelMesh, matScreen, [L.screenW * 0.96, L.screenH * 0.96], {
    face: '+z',
    insideRecess: true,
    recessDepth: bezelRecess,
    surfaceOffset: 0.003 * S,
    parent: headTiltPivot
  });

  const glassGeo = makeRoundedBox(L.screenW * 0.98, L.screenH * 0.98, 0.004 * S, 0.002 * S, 1, 2.2);
  const glassMesh = markNamedPart(makeMesh('sonar_screen_glass', glassGeo, matGlass, false));
  glassMesh.position.set(L.screenCenterX, 0, L.headD * 0.5 + 0.014 * S);
  headTiltPivot.add(glassMesh);
  glassGeo.dispose();

  // Right-Side Tactile Keypad, Rotary Gain Dial, Speaker Grille & Status LED
  const keypadPlateGeo = makeRoundedBox(L.keypadW * 0.86, L.headH * 0.82, 0.014 * S, 0.008 * S, 1, 2.5);
  const keypadPlate = markNamedPart(makeMesh('sonar_keypad_plate', keypadPlateGeo, matTrim));
  keypadPlate.position.set(L.keypadCenterX, 0, L.headD * 0.5 + 0.003 * S);
  headTiltPivot.add(keypadPlate);
  keypadPlateGeo.dispose();

  const dialGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [L.rDial * 1.12, 0], [L.rDial * 1.12, 0.008 * S],
    [L.rDial, 0.010 * S], [L.rDial * 0.96, 0.022 * S],
    [L.rDial * 0.82, 0.026 * S], [0, 0.026 * S]
  ], 16));
  const dialMesh = markNamedPart(makeMesh('sonar_gain_dial', dialGeo, matRubber));
  dialMesh.position.set(L.keypadCenterX, L.headH * 0.22, L.headD * 0.5 + 0.008 * S);
  dialMesh.rotation.x = Math.PI * 0.5;
  headTiltPivot.add(dialMesh);
  dialGeo.dispose();

  const dialRingGeo = new THREE.TorusGeometry(L.rDial * 0.96, 0.003 * S, 8, 16);
  const dialRing = makeMesh('sonar_gain_ring', dialRingGeo, matBrass);
  dialRing.position.set(L.keypadCenterX, L.headH * 0.22, L.headD * 0.5 + 0.014 * S);
  headTiltPivot.add(dialRing);
  dialRingGeo.dispose();

  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.016 * S, 0.012 * S, 0.004 * S, 1, 2.4));
  const btnPositions = [
    [-0.016, 0.02, matKeyGlow],
    [0.016, 0.02, matRubber],
    [-0.016, -0.028, matRubber],
    [0.016, -0.028, matRubber],
    [0.0, -0.072, matKeyGlow]
  ];
  btnPositions.forEach(([bx, by, bMat], idx) => {
    const btn = makeMesh(`sonar_button_${idx + 1}`, btnGeo, bMat);
    btn.position.set(L.keypadCenterX + bx * S, by * S, L.headD * 0.5 + 0.012 * S);
    headTiltPivot.add(btn);
  });
  btnGeo.dispose();

  const grilleGeo = makeRoundedBox(L.keypadW * 0.58, 0.0045 * S, 0.006 * S, 0.0015 * S, 1, 2.2);
  for (let i = 0; i < 3; i++) {
    const bar = makeMesh(`sonar_speaker_slot_${i + 1}`, grilleGeo, matRubber);
    bar.position.set(L.keypadCenterX, -L.headH * 0.30 - i * 0.011 * S, L.headD * 0.5 + 0.010 * S);
    headTiltPivot.add(bar);
  }
  grilleGeo.dispose();

  const ledBezelGeo = new THREE.CylinderGeometry(0.009 * S, 0.010 * S, 0.008 * S, 10);
  const ledBezel = makeMesh('sonar_led_bezel', ledBezelGeo, matMetal);
  ledBezel.position.set(L.keypadCenterX + 0.018 * S, L.headH * 0.36, L.headD * 0.5 + 0.010 * S);
  ledBezel.rotation.x = Math.PI * 0.5;
  headTiltPivot.add(ledBezel);
  ledBezelGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(0.0065 * S, 10, 8);
  const ledMesh = markNamedPart(makeMesh('sonar_status_led', ledGeo, matLed, false));
  ledMesh.position.set(L.keypadCenterX + 0.018 * S, L.headH * 0.36, L.headD * 0.5 + 0.014 * S);
  headTiltPivot.add(ledMesh);
  ledGeo.dispose();

  // Back-3/4 Polish: Rear Heatsink Fins, Waterproof Cable Glands & Serial Nameplate
  const finCount = 6;
  const finSpanW = L.headW * 0.52;
  const finGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, L.headH * 0.58, 0.022 * S, 0.003 * S, 1, 2.4));
  for (let i = 0; i < finCount; i++) {
    const t = finCount > 1 ? (i / (finCount - 1)) - 0.5 : 0;
    const fin = makeMesh(`rear_heatsink_fin_${i + 1}`, finGeo, matMetal);
    fin.position.set(-L.headW * 0.12 + t * finSpanW, L.headH * 0.08, -L.headD * 0.5 - 0.006 * S);
    headTiltPivot.add(fin);
  }
  finGeo.dispose();

  const glandGeo = makeLatheProfile([
    [0, 0], [0.015 * S, 0], [0.015 * S, 0.012 * S],
    [0.011 * S, 0.016 * S], [0.011 * S, 0.028 * S], [0, 0.028 * S]
  ], 12);
  for (const [gIdx, gx] of [[1, -L.headW * 0.28], [2, -L.headW * 0.14]]) {
    const gland = makeMesh(`rear_cable_gland_${gIdx}`, glandGeo, gIdx === 1 ? matBrass : matMetal);
    gland.position.set(gx, -L.headH * 0.28, -L.headD * 0.5 + 0.004 * S);
    gland.rotation.x = -Math.PI * 0.5;
    headTiltPivot.add(gland);
  }
  glandGeo.dispose();

  mountSurfaceDecal('sonar_rear_nameplate', bodyMesh, matRearPlate, [0.12 * S, 0.058 * S], {
    face: '-z',
    offsetUV: [-L.headW * 0.24, -L.headH * 0.18],
    surfaceOffset: 0.0045 * S,
    parent: headTiltPivot
  });

  // 4. Hinged Flip-Up Weather Cover / Glare Sun Hood (`lid_pivot` at upper-rear rim Z <= 0)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', headTiltPivot, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'weather_hood_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-105, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.32, 0, 0] });

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.036 * S, 10);
  for (const [hIdx, hx] of [[1, -L.headW * 0.30], [2, L.headW * 0.30]]) {
    const knuckle = makeMesh(`lid_hinge_knuckle_${hIdx}`, hingeKnuckleGeo, matMetal);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(hx, 0, 0);
    lidOffset.add(knuckle);
  }
  hingeKnuckleGeo.dispose();

  const lidDepth = (L.headD * 0.5 - L.lidHingeZ) + 0.028 * S;
  const lidThick = 0.016 * S;
  const lidTopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW + 0.016 * S, lidThick, lidDepth, 0.006 * S, 2, L.smooth));
  const lidTopMesh = markNamedPart(makeMesh('weather_hood_top', lidTopGeo, matTrim));
  lidTopMesh.position.set(0, lidThick * 0.5 + 0.004 * S, lidDepth * 0.5 - 0.006 * S);
  lidOffset.add(lidTopMesh);
  lidTopGeo.dispose();

  const shieldH = L.headH * 0.86;
  const shieldGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.headW + 0.016 * S, shieldH, lidThick, 0.007 * S, 2, L.smooth));
  const shieldMesh = markNamedPart(makeMesh('weather_hood_shield', shieldGeo, matTrim));
  shieldMesh.position.set(0, -shieldH * 0.5 + lidThick * 0.45, lidDepth - lidThick * 0.5 - 0.004 * S);
  lidOffset.add(shieldMesh);
  shieldGeo.dispose();

  const cheekGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, L.headH * 0.42, lidDepth * 0.52, 0.004 * S, 1, 2.4));
  for (const sx of [-1, 1]) {
    const cheek = makeMesh(`weather_hood_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matRubber);
    cheek.position.set(sx * (L.headW * 0.5 + 0.006 * S), -L.headH * 0.19, lidDepth * 0.72);
    lidOffset.add(cheek);
  }
  cheekGeo.dispose();

  const tabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.018 * S, 0.022 * S, 0.005 * S, 1, 2.5));
  const tabMesh = makeMesh('weather_hood_pull_tab', tabGeo, matBrass);
  tabMesh.position.set(0, -shieldH + 0.006 * S, lidDepth + 0.004 * S);
  lidOffset.add(tabMesh);
  tabGeo.dispose();

  mountSurfaceDecal('weather_hood_badge', shieldMesh, matLidBadge, [Math.min(0.18 * S, L.headW * 0.56), 0.052 * S], {
    face: '+z',
    offsetUV: [0, 0.025 * S],
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  // 5. Optional Transducer Pod, Coiled Cable & Side-Mounted Marine GPS Antenna (`hasTransducerKit`)
  if (hasTransducerKit) {
    const antBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.026 * S, 0.028 * S, 0.005 * S, 1, 2.4));
    const antX = L.headW * 0.5 + 0.018 * S;
    const antZ = -L.headD * 0.34;
    const antBracket = makeMesh('gps_antenna_bracket', antBracketGeo, matMetal);
    antBracket.position.set(antX, L.headH * 0.24, antZ);
    headTiltPivot.add(antBracket);
    antBracketGeo.dispose();

    const antGeo = makeLatheProfile([
      [0, 0], [L.rAnt * 1.45, 0], [L.rAnt * 1.45, 0.016 * S],
      [L.rAnt * 1.05, 0.022 * S], [L.rAnt * 0.90, 0.095 * S],
      [L.rAnt * 1.15, 0.112 * S], [0, 0.120 * S]
    ], 14);
    const antMesh = markNamedPart(makeMesh('gps_stubby_antenna', antGeo, matRubber));
    antMesh.position.set(antX + 0.006 * S, L.headH * 0.24 + 0.010 * S, antZ);
    headTiltPivot.add(antMesh);
    antGeo.dispose();

    const antCollarGeo = new THREE.CylinderGeometry(L.rAnt * 1.6, L.rAnt * 1.6, 0.010 * S, 12);
    const antCollar = makeMesh('gps_antenna_collar', antCollarGeo, matBrass);
    antCollar.position.set(antX + 0.006 * S, L.headH * 0.24 + 0.014 * S, antZ);
    headTiltPivot.add(antCollar);
    antCollarGeo.dispose();

    // Deck-side torpedo sonar transducer pod resting cleanly on y = 0
    const cradleH = 0.018 * S;
    const cradleGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rPod * 1.9, cradleH, L.podLen * 0.58, 0.005 * S, 1, 2.4));
    const cradleMesh = makeMesh('transducer_cradle', cradleGeo, matTrim);
    cradleMesh.position.set(L.podX, cradleH * 0.5, L.podZ);
    animGroup.add(cradleMesh);
    cradleGeo.dispose();

    const podGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, -L.podLen * 0.5],
      [L.rPod * 0.55, -L.podLen * 0.45],
      [L.rPod * 0.92, -L.podLen * 0.25],
      [L.rPod, L.podLen * 0.18],
      [L.rPod * 0.85, L.podLen * 0.40],
      [L.rPod * 0.35, L.podLen * 0.49],
      [0, L.podLen * 0.5]
    ], 16));
    const podMesh = markNamedPart(makeMesh('sonar_transducer_pod', podGeo, matBody));
    podMesh.position.set(L.podX, cradleH + L.rPod * 0.82, L.podZ);
    podMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(podMesh);
    podGeo.dispose();

    const podRingGeo = new THREE.TorusGeometry(L.rPod * 1.01, 0.004 * S, 8, 16);
    const podRing = makeMesh('transducer_brass_band', podRingGeo, matBrass);
    podRing.position.set(L.podX, cradleH + L.rPod * 0.82, L.podZ + L.podLen * 0.16);
    animGroup.add(podRing);
    podRingGeo.dispose();

    const cablePts = [
      [-L.headW * 0.28, L.gimbalY - L.headH * 0.28, -L.headD * 0.5 - 0.020 * S],
      [-L.headW * 0.36, L.gimbalY - L.headH * 0.34, -L.headD * 0.5 - 0.065 * S],
      [L.podX + 0.02 * S, L.gimbalBarY + 0.02 * S, -L.headD * 0.5 - 0.050 * S],
      [L.podX, cradleH + L.rPod * 0.72, L.podZ - L.podLen * 0.65],
      [L.podX, cradleH + L.rPod * 0.82, L.podZ - L.podLen * 0.42]
    ];
    const cableGeo = makeTaperedTube(cablePts, L.rCable, 24, 10, { capEnds: true });
    const cableMesh = markNamedPart(makeMesh('transducer_cable', cableGeo, matRubber));
    animGroup.add(cableMesh);
    cableGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', headTiltPivot, [L.screenCenterX, 0, L.headD * 0.5 + 0.020 * S], [0, 0, 0], {
    accepts: ['vfx_status', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, lidThick + 0.006 * S, lidDepth * 0.45], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.gimbalSpanW * 0.5 + 0.055 * S, 0, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(baseGroup, {
    name: 'col_sonar_mount',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(headTiltPivot, {
    name: 'col_sonar_head',
    type: 'box',
    parentNode: headTiltPivot,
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