// Asset: illuminated_open_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Wall-mounted stylized neon/LED storefront OPEN sign with 3D sculpted tubes, recessed glass bay,
// side power transformer, optional rain visor awning, and overhead suspension chain bracket.

export const meta = {
  id: 'illuminated_open_sign',
  name: 'Illuminated Open Sign',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['wall_mounted', 'illuminated_signage', 'day_night_emissive', 'customizable_colorway'],
  sceneTags: ['sign', 'neon', 'open', 'storefront', 'shop', 'illuminated', 'billboard', 'retro'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 36, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of sign housing or visor for small decorative props or pigeons',
    slot_1: 'Front center of illuminated neon bay for ambient glow or spark VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'retro_diner',
      options: ['retro_diner', 'cyber_cafe', 'artisan_bistro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    signWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.08,
      min: 0.85,
      max: 1.35,
      step: 0.05
    },
    hasTopVisor: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasHangingChains: {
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
      min: 0.75,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Retro Diner Open Sign',
      values: { colorway: 'retro_diner', accentColor: '', signWidth: 1.08, hasTopVisor: true, hasHangingChains: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Flush Bistro Sign',
      values: { colorway: 'artisan_bistro', accentColor: '', signWidth: 0.85, hasTopVisor: false, hasHangingChains: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Cyber Cafe Sign',
      values: { colorway: 'cyber_cafe', accentColor: '', signWidth: 1.35, hasTopVisor: true, hasHangingChains: true, nightMode: false, scale: 1.3 }
    },
    night_or_state: {
      label: 'Midnight Neon Glow',
      values: { colorway: 'retro_diner', accentColor: '#00E5FF', signWidth: 1.15, hasTopVisor: true, hasHangingChains: false, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Hanging Bistro Open Sign',
      values: { colorway: 'artisan_bistro', accentColor: '#FF9E2C', signWidth: 1.0, hasTopVisor: false, hasHangingChains: true, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'neon_coffee_sign',
    'vintage_barber_pole',
    'storefront_menu_board',
    'wall_mounted_awning_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['retro_diner', 'cyber_cafe', 'artisan_bistro'], 'retro_diner');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const signWidth = clamp(options.signWidth, 0.85, 1.35, 1.08);
  const hasTopVisor = options.hasTopVisor !== undefined ? Boolean(options.hasTopVisor) : true;
  const hasHangingChains = options.hasHangingChains !== undefined ? Boolean(options.hasHangingChains) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, signWidth, hasTopVisor, hasHangingChains, nightMode, scale: scaleVal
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
    retro_diner: {
      housing: '#C93B4B',
      visor: '#FFF6E5',
      trim: '#2E333B',
      hardware: '#B8C4D0',
      iron: '#3A414A',
      neonMain: '#FF3B6B',
      neonBorder: '#00E5FF',
      pilot: '#3FB950',
      backdrop: '#1A1F2B'
    },
    cyber_cafe: {
      housing: '#2F6FD6',
      visor: '#3A414A',
      trim: '#1E2430',
      hardware: '#B8C4D0',
      iron: '#2E333B',
      neonMain: '#00E5FF',
      neonBorder: '#FF3B6B',
      pilot: '#FF9E2C',
      backdrop: '#121826'
    },
    artisan_bistro: {
      housing: '#3B8C5A',
      visor: '#6E4726',
      trim: '#2A2623',
      hardware: '#D4A24C',
      iron: '#3A3532',
      neonMain: '#FF9E2C',
      neonBorder: '#FFF6E5',
      pilot: '#3FB950',
      backdrop: '#1E1A18'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.retro_diner;
  const neonMainHex = resolveHex(accentColor, pal.neonMain);

  const S = scaleVal;
  const signW = signWidth * S;
  const signH = 0.52 * S;
  const signD = 0.14 * S;
  const border = 0.048 * S;
  const recessDepth = 0.068 * S;
  const innerW = signW - 2 * border;
  const innerH = signH - 2 * border;
  const wallPlateD = 0.024 * S;
  const standoffGap = 0.068 * S;
  const housingBackZ = wallPlateD + standoffGap;
  const housingCenterZ = housingBackZ + signD * 0.5;
  const housingFrontZ = housingBackZ + signD;
  const recessBackZ = housingFrontZ - recessDepth;
  const neonZ = recessBackZ + 0.028 * S;
  const glassZ = housingFrontZ - 0.014 * S;
  const housingCenterY = 0.36 * S;
  const rNeon = 0.0115 * S;
  const rBorder = 0.0082 * S;
  const rBolt = 0.014 * S;
  const rChain = 0.0075 * S;
  const rCable = 0.009 * S;
  const rLed = 0.010 * S;
  const txW = 0.064 * S;
  const txH = 0.17 * S;
  const txD = 0.095 * S;
  const txCenterX = -signW * 0.5 - txW * 0.44;
  const txCenterY = housingCenterY - 0.02 * S;
  const txCenterZ = housingCenterZ - 0.008 * S;

  const L = strictLayout({
    S, signW, signH, signD, border, recessDepth, innerW, innerH,
    wallPlateD, standoffGap, housingBackZ, housingCenterZ, housingFrontZ,
    recessBackZ, neonZ, glassZ, housingCenterY,
    rNeon, rBorder, rBolt, rChain, rCable, rLed,
    txW, txH, txD, txCenterX, txCenterY, txCenterZ,
    hasTopVisor, hasHangingChains
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matHousing = makeMat('mat_sign_housing', 'primary_surface', {
    color: pal.housing, roughness: 0.44, metalness: 0.14,
    microTexture: true, microKind: 'panel_lines'
  });
  const matVisor = makeMat('mat_sign_visor', 'primary_surface', {
    color: pal.visor, roughness: 0.48, metalness: 0.10,
    microTexture: true, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_sign_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.82, metalness: 0.04,
    microTexture: true, microKind: 'rubber'
  });
  const matHardware = makeMat('mat_sign_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_sign_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matGlass = makeMat('mat_sign_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.15,
    transparent: true, opacity: 0.22, depthWrite: false, side: THREE.FrontSide
  });
  const matNeonLetters = makeMat('mat_neon_letters', 'emissive_core', {
    color: neonMainHex, roughness: 0.14, metalness: 0.08,
    emissive: neonMainHex, emissiveIntensity: nightMode ? 1.75 : 0.45,
    dayEmissive: neonMainHex, dayEmissiveIntensity: 0.45,
    nightEmissive: neonMainHex, nightEmissiveIntensity: 1.75,
    nightUseAccent: true
  });
  const matNeonBorder = makeMat('mat_neon_border', 'emissive_core', {
    color: pal.neonBorder, roughness: 0.16, metalness: 0.08,
    emissive: pal.neonBorder, emissiveIntensity: nightMode ? 1.40 : 0.32,
    dayEmissive: pal.neonBorder, dayEmissiveIntensity: 0.32,
    nightEmissive: pal.neonBorder, nightEmissiveIntensity: 1.40
  });
  const matPilotLed = makeMat('mat_pilot_led', 'emissive_core', {
    color: pal.pilot, roughness: 0.12, metalness: 0.10,
    emissive: pal.pilot, emissiveIntensity: nightMode ? 1.50 : 0.35,
    dayEmissive: pal.pilot, dayEmissiveIntensity: 0.35,
    nightEmissive: pal.pilot, nightEmissiveIntensity: 1.50
  });

  const matBackdrop = makeCanvasDecal('mat_sign_backdrop', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.backdrop;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx2d.lineWidth = 2;
    for (let gx = 24; gx < w; gx += 24) {
      ctx2d.beginPath(); ctx2d.moveTo(gx, 0); ctx2d.lineTo(gx, h); ctx2d.stroke();
    }
    for (let gy = 24; gy < h; gy += 24) {
      ctx2d.beginPath(); ctx2d.moveTo(0, gy); ctx2d.lineTo(w, gy); ctx2d.stroke();
    }
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = 'rgba(255,246,229,0.72)';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('WELCOME  •  COME IN', w * 0.5, h - 34, w - 64);
  }, { width: 512, height: 256, roughness: 0.72, metalness: 0.05, transparent: false });

  const matSpecPlate = makeCanvasDecal('mat_spec_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2E333B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OPENPOLY NEON', w * 0.5, h * 0.36, w - 32);
    ctx2d.font = '15px monospace';
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.fillText('12V LED · IP65', w * 0.5, h * 0.68, w - 32);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.25 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.retro_diner;
    const nHex = rHex(applied.accentColor, p.neonMain);
    if (matByName.mat_sign_housing) matByName.mat_sign_housing.color.set(p.housing);
    if (matByName.mat_sign_visor) matByName.mat_sign_visor.color.set(p.visor);
    if (matByName.mat_sign_trim) matByName.mat_sign_trim.color.set(p.trim);
    if (matByName.mat_sign_hardware) matByName.mat_sign_hardware.color.set(p.hardware);
    if (matByName.mat_sign_iron) matByName.mat_sign_iron.color.set(p.iron);
    if (matByName.mat_neon_letters) {
      matByName.mat_neon_letters.color.set(nHex);
      setDayEmissive(matByName.mat_neon_letters, nHex, 0.45);
      setNightEmissive(matByName.mat_neon_letters, nHex, 1.75);
    }
    if (matByName.mat_neon_border) {
      matByName.mat_neon_border.color.set(p.neonBorder);
      setDayEmissive(matByName.mat_neon_border, p.neonBorder, 0.32);
      setNightEmissive(matByName.mat_neon_border, p.neonBorder, 1.40);
    }
    if (matByName.mat_pilot_led) {
      matByName.mat_pilot_led.color.set(p.pilot);
      setDayEmissive(matByName.mat_pilot_led, p.pilot, 0.35);
      setNightEmissive(matByName.mat_pilot_led, p.pilot, 1.50);
    }
  });

  // 1. Primary Sign Housing (Recessed Lightbox)
  const housingGeo = makeRecessedPanel(L.signW, L.signH, L.signD, L.border, L.recessDepth, 0.016 * S, { upAxis: '+z' });
  const housingMesh = markNamedPart(makeMesh('sign_housing', housingGeo, matHousing));
  housingMesh.position.set(0, L.housingCenterY, L.housingCenterZ);
  animGroup.add(housingMesh);
  housingGeo.dispose();

  mountSurfaceDecal('sign_backdrop_decal', housingMesh, matBackdrop, [L.innerW * 0.96, L.innerH * 0.96], {
    face: '+z',
    insideRecess: true,
    recessDepth: L.recessDepth,
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 2. Corner Bumpers, Front Rivets & Rear Ventilation Louvers
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.056 * S, L.signD + 0.016 * S, 0.012 * S, 2, smoothVal));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`;
      const bumper = makeMesh(`sign_corner_${tag}`, cornerGeo, matHardware);
      bumper.position.set(
        sx * (L.signW * 0.5 - 0.018 * S),
        L.housingCenterY + sy * (L.signH * 0.5 - 0.018 * S),
        L.housingCenterZ
      );
      animGroup.add(bumper);

      const rivet = makeMesh(`sign_rivet_${tag}`, rivetGeo, matIron);
      rivet.position.set(
        sx * (L.signW * 0.5 - 0.022 * S),
        L.housingCenterY + sy * (L.signH * 0.5 - 0.022 * S),
        L.housingFrontZ + 0.009 * S
      );
      animGroup.add(rivet);
    }
  }
  cornerGeo.dispose();
  rivetGeo.dispose();

  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW * 0.42, 0.018 * S, 0.014 * S, 0.004 * S, 1, 2.4));
  for (const [li, ly] of [[-1, -0.042], [0, 0], [1, 0.042]]) {
    const louver = makeMesh(`sign_rear_louver_${li + 2}`, louverGeo, matIron);
    louver.position.set(L.signW * 0.14, L.housingCenterY + ly * S, L.housingBackZ - 0.005 * S);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  mountSurfaceDecal('sign_rear_spec_plate', housingMesh, matSpecPlate, [0.18 * S, 0.09 * S], {
    face: '-z',
    offsetUV: [L.signW * 0.14, -0.11 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Sculpted 3D Neon Tubes ("OPEN") & Perimeter Glow Tube
  const lettersSpanW = L.innerW * 0.78;
  const slotW = lettersSpanW * 0.25;
  const hw = slotW * 0.34;
  const hh = L.innerH * 0.23;
  const letterCy = L.housingCenterY + 0.026 * S;
  const zBackAnchor = L.recessBackZ - 0.008 * S;

  const cxO = -slotW * 1.5;
  const cxP = -slotW * 0.5;
  const cxE = slotW * 0.5;
  const cxN = slotW * 1.5;

  // Letter O
  const ptsO = [];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    ptsO.push([cxO + Math.cos(a) * hw, letterCy + Math.sin(a) * hh, L.neonZ]);
  }
  const geoO = makeTaperedTube(ptsO, L.rNeon, 24, 8, { closed: true });
  animGroup.add(markNamedPart(makeMesh('neon_letter_o', geoO, matNeonLetters, false)));
  geoO.dispose();

  // Letter P
  const ptsP = [
    [cxP - hw, letterCy - hh, L.neonZ],
    [cxP - hw, letterCy + hh * 0.92, L.neonZ],
    [cxP - hw * 0.78, letterCy + hh, L.neonZ],
    [cxP + hw * 0.52, letterCy + hh, L.neonZ],
    [cxP + hw * 0.96, letterCy + hh * 0.76, L.neonZ],
    [cxP + hw, letterCy + hh * 0.48, L.neonZ],
    [cxP + hw * 0.90, letterCy + hh * 0.18, L.neonZ],
    [cxP + hw * 0.45, letterCy + hh * 0.02, L.neonZ],
    [cxP - hw * 0.85, letterCy + hh * 0.02, L.neonZ]
  ];
  const geoP = makeTaperedTube(ptsP, L.rNeon, 22, 8, { capEnds: true });
  animGroup.add(markNamedPart(makeMesh('neon_letter_p', geoP, matNeonLetters, false)));
  geoP.dispose();

  // Letter E (spine + mid bar)
  const ptsE = [
    [cxE + hw, letterCy + hh, L.neonZ],
    [cxE - hw * 0.82, letterCy + hh, L.neonZ],
    [cxE - hw, letterCy + hh * 0.82, L.neonZ],
    [cxE - hw, letterCy - hh * 0.82, L.neonZ],
    [cxE - hw * 0.82, letterCy - hh, L.neonZ],
    [cxE + hw, letterCy - hh, L.neonZ]
  ];
  const geoE = makeTaperedTube(ptsE, L.rNeon, 20, 8, { capEnds: true });
  animGroup.add(markNamedPart(makeMesh('neon_letter_e', geoE, matNeonLetters, false)));
  geoE.dispose();

  const ptsEMid = [
    [cxE - hw * 0.92, letterCy + hh * 0.04, L.neonZ],
    [cxE + hw * 0.68, letterCy + hh * 0.04, L.neonZ]
  ];
  const geoEMid = makeTaperedTube(ptsEMid, L.rNeon * 0.96, 8, 8, { capEnds: true });
  animGroup.add(makeMesh('neon_letter_e_bar', geoEMid, matNeonLetters, false));
  geoEMid.dispose();

  // Letter N
  const ptsN = [
    [cxN - hw, letterCy - hh, L.neonZ],
    [cxN - hw, letterCy + hh * 0.86, L.neonZ],
    [cxN - hw * 0.84, letterCy + hh, L.neonZ],
    [cxN + hw * 0.84, letterCy - hh, L.neonZ],
    [cxN + hw, letterCy - hh * 0.86, L.neonZ],
    [cxN + hw, letterCy + hh, L.neonZ]
  ];
  const geoN = makeTaperedTube(ptsN, L.rNeon, 22, 8, { capEnds: true });
  animGroup.add(markNamedPart(makeMesh('neon_letter_n', geoN, matNeonLetters, false)));
  geoN.dispose();

  // Perimeter Neon Border Tube
  const bx = L.innerW * 0.44;
  const by = L.innerH * 0.41;
  const cr = 0.032 * S;
  const borderZ = L.neonZ - 0.004 * S;
  const ptsBorder = [
    [-bx + cr, L.housingCenterY + by, borderZ],
    [bx - cr, L.housingCenterY + by, borderZ],
    [bx, L.housingCenterY + by - cr, borderZ],
    [bx, L.housingCenterY - by + cr, borderZ],
    [bx - cr, L.housingCenterY - by, borderZ],
    [-bx + cr, L.housingCenterY - by, borderZ],
    [-bx, L.housingCenterY - by + cr, borderZ],
    [-bx, L.housingCenterY + by - cr, borderZ]
  ];
  const geoBorder = makeTaperedTube(ptsBorder, L.rBorder, 32, 8, { closed: true });
  animGroup.add(markNamedPart(makeMesh('neon_border_tube', geoBorder, matNeonBorder, false)));
  geoBorder.dispose();

  // Rubber/Ceramic Tube Standoffs anchoring every letter & border cleanly to recessed backplate
  const standoffAnchors = [
    [cxO, letterCy + hh, L.neonZ], [cxO, letterCy - hh, L.neonZ],
    [cxP - hw, letterCy + hh * 0.6, L.neonZ], [cxP - hw, letterCy - hh * 0.7, L.neonZ],
    [cxE - hw, letterCy + hh * 0.6, L.neonZ], [cxE - hw, letterCy - hh * 0.6, L.neonZ],
    [cxN - hw, letterCy - hh * 0.6, L.neonZ], [cxN + hw, letterCy + hh * 0.6, L.neonZ],
    [-bx, L.housingCenterY + by - cr, borderZ], [bx, L.housingCenterY + by - cr, borderZ],
    [-bx, L.housingCenterY - by + cr, borderZ], [bx, L.housingCenterY - by + cr, borderZ]
  ];
  standoffAnchors.forEach(([ax, ay, az], idx) => {
    makeStrutBetween(
      `neon_standoff_${idx + 1}`,
      [ax, ay, zBackAnchor],
      [ax, ay, az],
      0.0055 * S,
      matTrim,
      { embed: 0.003 * S, radialSeg: 6, shadow: false, parent: animGroup }
    );
  });

  // 4. Protective Clear Front Glass Pane
  const glassGeo = makeRoundedBox(L.innerW * 0.985, L.innerH * 0.985, 0.008 * S, 0.003 * S, 1, 2.2);
  const glassMesh = markNamedPart(makeMesh('sign_front_glass', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.housingCenterY, L.glassZ);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  // 5. Rear Wall-Mount Plate, Standoff Struts, Junction Box & Power Conduit
  const wallPlateW = L.signW * 0.72;
  const wallPlateH = L.signH * 0.60;
  const wallPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(wallPlateW, wallPlateH, L.wallPlateD, 0.008 * S, 2, 2.5));
  const wallPlateMesh = markNamedPart(makeMesh('wall_mount_plate', wallPlateGeo, matIron));
  wallPlateMesh.position.set(0, L.housingCenterY, L.wallPlateD * 0.5);
  animGroup.add(wallPlateMesh);
  wallPlateGeo.dispose();

  const boltGeo = new THREE.SphereGeometry(L.rBolt, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`;
      const bxWall = sx * (wallPlateW * 0.5 - 0.042 * S);
      const byWall = L.housingCenterY + sy * (wallPlateH * 0.5 - 0.042 * S);

      const bolt = makeMesh(`wall_bolt_${tag}`, boltGeo, matHardware);
      bolt.position.set(bxWall, byWall, L.wallPlateD + 0.004 * S);
      animGroup.add(bolt);

      makeStrutBetween(
        `standoff_strut_${tag}`,
        [bxWall * 0.82, byWall * 0.98 + L.housingCenterY * 0.02, L.wallPlateD * 0.6],
        [bxWall * 0.82, byWall * 0.98 + L.housingCenterY * 0.02, L.housingBackZ + 0.015 * S],
        0.015 * S,
        matHardware,
        { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
      );
    }
  }
  boltGeo.dispose();

  // Rear wall electrical junction box (asymmetric right side)
  const jboxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.098 * S, 0.044 * S, 0.010 * S, 1, 2.5));
  const jboxMesh = markNamedPart(makeMesh('wall_junction_box', jboxGeo, matIron));
  const jboxX = -wallPlateW * 0.36;
  const jboxY = L.housingCenterY - 0.04 * S;
  jboxMesh.position.set(jboxX, jboxY, L.wallPlateD + 0.018 * S);
  animGroup.add(jboxMesh);
  jboxGeo.dispose();

  // 6. Side-Mounted Transformer & Toggle Switch Box (Hero Asymmetry)
  const txGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.txW, L.txH, L.txD, 0.012 * S, 2, smoothVal));
  const txMesh = markNamedPart(makeMesh('power_transformer_box', txGeo, matIron));
  txMesh.position.set(L.txCenterX, L.txCenterY, L.txCenterZ);
  animGroup.add(txMesh);
  txGeo.dispose();

  const finGeo = makeRoundedBox(0.012 * S, L.txH * 0.66, 0.010 * S, 0.003 * S, 1, 2.2);
  for (const [fi, fz] of [[-1, -0.024], [0, 0], [1, 0.024]]) {
    const fin = makeMesh(`transformer_fin_${fi + 2}`, finGeo, matHardware);
    fin.position.set(L.txCenterX - L.txW * 0.5 - 0.002 * S, L.txCenterY, L.txCenterZ + fz * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const switchBaseGeo = makeRoundedBox(0.024 * S, 0.036 * S, 0.016 * S, 0.004 * S, 1, 2.2);
  const switchBase = makeMesh('power_switch_base', switchBaseGeo, matTrim);
  switchBase.position.set(L.txCenterX, L.txCenterY - 0.032 * S, L.txCenterZ + L.txD * 0.5 + 0.004 * S);
  animGroup.add(switchBase);
  switchBaseGeo.dispose();

  const switchLeverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.010 * S, 0.028 * S, 0.020 * S, 0.004 * S, 1, 2.2));
  const switchLever = markNamedPart(makeMesh('power_switch_lever', switchLeverGeo, matHardware));
  switchLever.position.set(L.txCenterX, L.txCenterY - 0.026 * S, L.txCenterZ + L.txD * 0.5 + 0.016 * S);
  switchLever.rotation.x = -0.35;
  animGroup.add(switchLever);
  switchLeverGeo.dispose();

  const ledGeo = new THREE.SphereGeometry(L.rLed, 10, 8);
  const pilotLed = markNamedPart(makeMesh('pilot_led_bulb', ledGeo, matPilotLed, false));
  pilotLed.position.set(L.txCenterX, L.txCenterY + 0.042 * S, L.txCenterZ + L.txD * 0.5 + 0.004 * S);
  animGroup.add(pilotLed);
  ledGeo.dispose();

  // Curved rubber power conduit from wall junction box to transformer box
  const cablePts = [
    [jboxX, jboxY, L.wallPlateD + 0.032 * S],
    [jboxX - 0.08 * S, jboxY - 0.035 * S, L.wallPlateD + 0.048 * S],
    [L.txCenterX - 0.01 * S, L.txCenterY - 0.055 * S, L.housingBackZ + 0.02 * S],
    [L.txCenterX + 0.006 * S, L.txCenterY - 0.015 * S, L.txCenterZ]
  ];
  const cableGeo = makeTaperedTube(cablePts, L.rCable, 16, 8, { capEnds: true });
  animGroup.add(markNamedPart(makeMesh('power_conduit_cable', cableGeo, matTrim)));
  cableGeo.dispose();

  // 7. Optional Structure Knob: Sculpted Top Rain Visor Awning
  let topStackY = L.housingCenterY + L.signH * 0.5;
  if (L.hasTopVisor) {
    const visorOverhang = 0.115 * S;
    const visorProfile = [
      [L.housingBackZ + 0.01 * S, 0.026 * S],
      [L.housingFrontZ + visorOverhang * 0.45, 0.022 * S],
      [L.housingFrontZ + visorOverhang, -0.024 * S],
      [L.housingFrontZ + visorOverhang - 0.018 * S, -0.036 * S],
      [L.housingFrontZ + visorOverhang * 0.42, 0.004 * S],
      [L.housingBackZ + 0.01 * S, 0.004 * S]
    ];
    const visorGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(visorProfile, L.signW + 0.032 * S, 0.006 * S, {
      axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 2
    }));
    const visorMesh = markNamedPart(makeMesh('sign_top_visor', visorGeo, matVisor));
    visorMesh.position.set(0, L.housingCenterY + L.signH * 0.5 - 0.006 * S, 0);
    animGroup.add(visorMesh);
    visorGeo.dispose();

    const gussetGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.052 * S, 0.068 * S, 0.004 * S, 1, 2.4));
    for (const sx of [-1, 1]) {
      const gusset = makeMesh(`visor_gusset_${sx > 0 ? 'l' : 'r'}`, gussetGeo, matHardware);
      gusset.position.set(
        sx * (L.signW * 0.5 - 0.028 * S),
        L.housingCenterY + L.signH * 0.5 - 0.016 * S,
        L.housingFrontZ + 0.018 * S
      );
      animGroup.add(gusset);
    }
    gussetGeo.dispose();

    const topRivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
    for (const [ri, rx] of [[1, -L.signW * 0.34], [2, 0], [3, L.signW * 0.34]]) {
      const tr = makeMesh(`visor_rivet_${ri}`, topRivetGeo, matHardware);
      tr.position.set(rx, L.housingCenterY + L.signH * 0.5 + 0.022 * S, L.housingCenterZ + 0.03 * S);
      animGroup.add(tr);
    }
    topRivetGeo.dispose();
    topStackY = L.housingCenterY + L.signH * 0.5 + 0.026 * S;
  }

  // 8. Optional Structure Knob: Overhead Wall Bar & Twin Suspension Chains
  if (L.hasHangingChains) {
    const barY = L.housingCenterY + L.signH * 0.5 + 0.165 * S;
    const barW = L.signW * 0.84;
    const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(barW, 0.034 * S, L.wallPlateD, 0.008 * S, 2, 2.4));
    const barMesh = markNamedPart(makeMesh('hanging_wall_bar', barGeo, matIron));
    barMesh.position.set(0, barY, L.wallPlateD * 0.5);
    animGroup.add(barMesh);
    barGeo.dispose();

    const rosetteGeo = new THREE.SphereGeometry(0.019 * S, 10, 8);
    const eyeRingGeo = new THREE.TorusGeometry(0.020 * S, 0.006 * S, 8, 14);
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const anchorX = sx * (L.signW * 0.34);

      const rosette = makeMesh(`chain_rosette_${tag}`, rosetteGeo, matHardware);
      rosette.position.set(anchorX, barY, L.wallPlateD + 0.006 * S);
      animGroup.add(rosette);

      const eyeY = L.housingCenterY + L.signH * 0.5 + 0.012 * S;
      const eyeRing = makeMesh(`chain_eye_ring_${tag}`, eyeRingGeo, matHardware);
      eyeRing.position.set(anchorX, eyeY, L.housingCenterZ);
      animGroup.add(eyeRing);

      makeStrutBetween(
        `suspension_chain_${tag}`,
        [anchorX, barY, L.wallPlateD + 0.006 * S],
        [anchorX, eyeY + 0.008 * S, L.housingCenterZ],
        L.rChain,
        matHardware,
        { embed: 0.006 * S, radialSeg: 8, parent: animGroup }
      );
    }
    rosetteGeo.dispose();
    eyeRingGeo.dispose();
  }

  // 9. Sockets & Analytical Physics Collider
  addSocket('top_stack', animGroup, [0, topStackY, L.housingCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.housingCenterY, L.housingFrontZ + 0.02 * S], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_sign_body',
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