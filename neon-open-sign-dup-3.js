// Asset: neon_open_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Wall-mounted / hanging stylized retro neon "OPEN" sign with 3D glass letters, recessed shadow-box, rear transformer, and day/night glow.
export const meta = {
  id: 'neon_open_sign',
  name: 'Neon Open Sign',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.72,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'emissive_signage', 'customizable_colorway', 'day_night_glow'],
  sceneTags: ['signage', 'neon', 'open', 'shop', 'diner', 'retro', 'night', 'lamp'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the sign cabinet for small decorative props or status VFX',
    wall_mount: 'Rear wall contact anchor at Z = 0 facing the mounting surface'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'retro_diner',
      options: ['retro_diner', 'cyber_arcade', 'bistro_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    signWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.15,
      min: 0.85,
      max: 1.50,
      step: 0.05
    },
    hasBorderTube: {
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Retro Diner Neon Sign',
      values: { colorway: 'retro_diner', accentColor: '', signWidth: 1.15, hasBorderTube: true, hasHangingChains: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Wall Bistro Sign',
      values: { colorway: 'bistro_brass', accentColor: '', signWidth: 0.85, hasBorderTube: false, hasHangingChains: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Arcade Marquee',
      values: { colorway: 'cyber_arcade', accentColor: '', signWidth: 1.50, hasBorderTube: true, hasHangingChains: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late-Night Diner Glow',
      values: { colorway: 'retro_diner', accentColor: '#FF3B6B', signWidth: 1.20, hasBorderTube: true, hasHangingChains: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Wall-Flush Cyber Sign',
      values: { colorway: 'cyber_arcade', accentColor: '#00E5FF', signWidth: 1.30, hasBorderTube: true, hasHangingChains: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'vintage_diner_menu_board',
    'street_sidewalk_a_frame_sign',
    'hanging_shop_lantern',
    'neon_coffee_cup_sign'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeTaperedTube,
    makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['retro_diner', 'cyber_arcade', 'bistro_brass'], 'retro_diner');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const signWidth = clamp(options.signWidth, 0.85, 1.50, 1.15);
  const hasBorderTube = options.hasBorderTube !== undefined ? Boolean(options.hasBorderTube) : true;
  const hasHangingChains = options.hasHangingChains !== undefined ? Boolean(options.hasHangingChains) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, signWidth, hasBorderTube, hasHangingChains, nightMode, scale: scaleVal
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
    retro_diner:  { body: '#2E394A', back: '#1B202B', trim: '#B8C4D0', dark: '#2A2F38', letter: '#FF3B6B', border: '#00E5FF', plaqueBg: '#1F2633', plaqueInk: '#FFF6E5' },
    cyber_arcade: { body: '#26233B', back: '#151424', trim: '#8E99B2', dark: '#1E1D2C', letter: '#00E5FF', border: '#FF3B6B', plaqueBg: '#19172E', plaqueInk: '#00E5FF' },
    bistro_brass: { body: '#2F463B', back: '#1B2620', trim: '#D4A24C', dark: '#322B24', letter: '#FF9E2C', border: '#FFF6E5', plaqueBg: '#23332B', plaqueInk: '#F2C97D' }
  };
  const pal = PALETTES[colorway] || PALETTES.retro_diner;
  const letterHex = resolveHex(accentColor, pal.letter);

  const S = scaleVal;
  const cabW = signWidth * S;
  const cabH = 0.56 * S;
  const cabD = 0.115 * S;
  const bezelW = 0.048 * S;
  const recessD = 0.046 * S;
  const rearDepth = 0.044 * S;
  const cabBackZ = 0.032 * S;
  const cabCenterZ = cabBackZ + cabD * 0.5;
  const cabFrontZ = cabBackZ + cabD;
  const recessFloorZ = cabFrontZ - recessD;
  const backplateZ = recessFloorZ + 0.012 * S;
  const tubeZ = backplateZ + 0.032 * S;
  const innerW = cabW - bezelW * 2;
  const innerH = cabH - bezelW * 2;
  const rTube = 0.0115 * S;
  const rBorder = 0.0092 * S;
  const rRivet = 0.0085 * S;
  const rCable = 0.0075 * S;
  const chainLen = 0.24 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.8, 2.45);

  const L = strictLayout({
    S, cabW, cabH, cabD, bezelW, recessD, rearDepth,
    cabBackZ, cabCenterZ, cabFrontZ, recessFloorZ, backplateZ, tubeZ,
    innerW, innerH, rTube, rBorder, rRivet, rCable, chainLen, smooth,
    hasBorderTube, hasHangingChains
  });

  const matCabinet = makeMat('mat_sign_cabinet', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.12, microKind: 'panel_lines'
  });
  const matBackplate = makeMat('mat_sign_backplate', 'secondary_trim', {
    color: pal.back, roughness: 0.86, metalness: 0.04
  });
  const matTrim = makeMat('mat_sign_trim', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDarkIron = makeMat('mat_sign_dark_iron', 'metal_hardware', {
    color: pal.dark, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matRubber = makeMat('mat_sign_rubber', 'secondary_trim', {
    color: '#22262E', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matSwitchRed = makeMat('mat_sign_switch_red', 'cloth_accent', {
    color: '#C93B4B', roughness: 0.42, metalness: 0.06
  });
  const matNeonLetter = makeMat('mat_neon_letters', 'emissive_core', {
    color: letterHex, roughness: 0.12, metalness: 0.08,
    emissive: letterHex, emissiveIntensity: nightMode ? 1.65 : 0.42,
    dayEmissive: letterHex, dayEmissiveIntensity: 0.42,
    nightEmissive: letterHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matNeonBorder = makeMat('mat_neon_border', 'emissive_core', {
    color: pal.border, roughness: 0.14, metalness: 0.08,
    emissive: pal.border, emissiveIntensity: nightMode ? 1.45 : 0.34,
    dayEmissive: pal.border, dayEmissiveIntensity: 0.34,
    nightEmissive: pal.border, nightEmissiveIntensity: 1.45
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.retro_diner;
    const lHex = rHex(applied.accentColor, p.letter);
    if (matByName.mat_sign_cabinet) matByName.mat_sign_cabinet.color.set(p.body);
    if (matByName.mat_sign_backplate) matByName.mat_sign_backplate.color.set(p.back);
    if (matByName.mat_sign_trim) matByName.mat_sign_trim.color.set(p.trim);
    if (matByName.mat_sign_dark_iron) matByName.mat_sign_dark_iron.color.set(p.dark);
    if (matByName.mat_neon_letters) {
      matByName.mat_neon_letters.color.set(lHex);
      setDayEmissive(matByName.mat_neon_letters, lHex, 0.42);
      setNightEmissive(matByName.mat_neon_letters, lHex, 1.65);
    }
    if (matByName.mat_neon_border) {
      matByName.mat_neon_border.color.set(p.border);
      setDayEmissive(matByName.mat_neon_border, p.border, 0.34);
      setNightEmissive(matByName.mat_neon_border, p.border, 1.45);
    }
  });

  const cabGeo = makeRecessedPanel(L.cabW, L.cabH, L.cabD, L.bezelW, L.recessD, 0.015 * S, { upAxis: '+z' });
  const cabMesh = markNamedPart(makeMesh('sign_cabinet', cabGeo, matCabinet));
  cabMesh.position.set(0, 0, L.cabCenterZ);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  const backplateGeo = makeRoundedBox(L.innerW - 0.012 * S, L.innerH - 0.012 * S, 0.016 * S, 0.006 * S, 1, 2.6);
  const backplateMesh = markNamedPart(makeMesh('sign_backplate', backplateGeo, matBackplate));
  backplateMesh.position.set(0, 0, L.recessFloorZ + 0.004 * S);
  animGroup.add(backplateMesh);
  backplateGeo.dispose();

  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.068 * S, L.cabD + 0.014 * S, 0.012 * S, 2, L.smooth));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const cx = sx * (L.cabW * 0.5 - 0.024 * S);
      const cy = sy * (L.cabH * 0.5 - 0.024 * S);
      const bumper = makeMesh(`sign_corner_${sx > 0 ? 'r' : 'l'}_${sy > 0 ? 't' : 'b'}`, cornerGeo, matTrim);
      bumper.position.set(cx, cy, L.cabCenterZ);
      animGroup.add(bumper);

      const rivet = makeMesh(`sign_rivet_${sx > 0 ? 'r' : 'l'}_${sy > 0 ? 't' : 'b'}`, rivetGeo, matDarkIron);
      rivet.position.set(cx, cy, L.cabFrontZ + 0.008 * S);
      animGroup.add(rivet);
    }
  }
  cornerGeo.dispose();
  rivetGeo.dispose();

  const plaqueW = Math.min(L.cabW * 0.44, 0.48 * S);
  const plaqueH = 0.044 * S;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.020 * S, 0.006 * S, 1, 2.8));
  const plaqueMesh = markNamedPart(makeMesh('sign_bottom_plaque', plaqueGeo, matTrim));
  plaqueMesh.position.set(0, -L.cabH * 0.5 + 0.012 * S, L.cabFrontZ + 0.006 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_sign_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.plaqueBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.trim;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = pal.plaqueInk;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('WELCOME · 24 HRS', w * 0.5, h * 0.52, w - 36);
  }, { width: 384, height: 64, roughness: 0.34, metalness: 0.18 });
  mountSurfaceDecal('sign_plaque_label', plaqueMesh, matPlaqueDecal, [plaqueW * 0.90, plaqueH * 0.78], {
    face: '+z',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const radSeg = lodSeg(10, 6);
  const bootGeo = new THREE.CylinderGeometry(L.rTube * 1.18, L.rTube * 1.36, 0.036 * S, 8);
  bootGeo.rotateX(Math.PI / 2);

  const addNeonStroke = (name, pts2d, closed, matTube, rVal, addBoots) => {
    const pts3d = pts2d.map(([px, py]) => [px, py, L.tubeZ]);
    const geo = makeTaperedTube(pts3d, rVal, lodSeg(pts2d.length * 4, 10), radSeg, {
      profile: 'round',
      closed: Boolean(closed),
      capEnds: !closed
    });
    const mesh = markNamedPart(makeMesh(name, geo, matTube, false));
    animGroup.add(mesh);
    geo.dispose();

    if (addBoots && !closed && pts2d.length >= 2) {
      for (const [bi, pt] of [[0, pts2d[0]], [1, pts2d[pts2d.length - 1]]]) {
        const boot = makeMesh(`${name}_boot_${bi}`, bootGeo, matRubber);
        boot.position.set(pt[0], pt[1], L.backplateZ + 0.016 * S);
        animGroup.add(boot);
      }
    }
  };

  const addStandoff = (name, x, y, rPin) => {
    makeStrutBetween(name, [x, y, L.backplateZ - 0.008 * S], [x, y, L.tubeZ], rPin, matRubber, {
      embed: 0.004 * S,
      radialSeg: 6,
      parent: animGroup
    });
  };

  const letterSpanW = L.innerW * (L.hasBorderTube ? 0.78 : 0.84);
  const letterStep = letterSpanW / 4;
  const letterW = letterStep * 0.68;
  const letterH = L.innerH * (L.hasBorderTube ? 0.56 : 0.64);
  const halfLH = letterH * 0.5;
  const halfLW = letterW * 0.5;
  const letterY = 0.014 * S;

  const xO = -1.5 * letterStep;
  const oPts = [];
  const oSteps = 16;
  for (let i = 0; i < oSteps; i++) {
    const a = (i / oSteps) * Math.PI * 2;
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    const px = xO + Math.sign(ca) * Math.pow(Math.abs(ca), 0.72) * halfLW;
    const py = letterY + Math.sign(sa) * Math.pow(Math.abs(sa), 0.72) * halfLH;
    oPts.push([px, py]);
  }
  addNeonStroke('neon_letter_o', oPts, true, matNeonLetter, L.rTube, false);
  addStandoff('standoff_o_top', xO, letterY + halfLH, 0.0052 * S);
  addStandoff('standoff_o_bot', xO, letterY - halfLH, 0.0052 * S);

  const xP = -0.5 * letterStep;
  const pLeft = xP - halfLW;
  const pRight = xP + halfLW;
  const pPts = [
    [pLeft, letterY - halfLH],
    [pLeft, letterY + halfLH],
    [pLeft + letterW * 0.64, letterY + halfLH],
    [pRight, letterY + halfLH * 0.64],
    [pRight, letterY + halfLH * 0.24],
    [pLeft + letterW * 0.64, letterY - halfLH * 0.04],
    [pLeft + letterW * 0.14, letterY - halfLH * 0.04]
  ];
  addNeonStroke('neon_letter_p', pPts, false, matNeonLetter, L.rTube, true);
  addStandoff('standoff_p_top', pLeft + letterW * 0.35, letterY + halfLH, 0.0052 * S);
  addStandoff('standoff_p_mid', pRight, letterY + halfLH * 0.44, 0.0052 * S);

  const xE = 0.5 * letterStep;
  const eLeft = xE - halfLW;
  const eRight = xE + halfLW;
  const eMainPts = [
    [eRight, letterY + halfLH],
    [eLeft, letterY + halfLH],
    [eLeft, letterY - halfLH],
    [eRight, letterY - halfLH]
  ];
  addNeonStroke('neon_letter_e_frame', eMainPts, false, matNeonLetter, L.rTube, true);
  const eMidPts = [
    [eLeft + letterW * 0.14, letterY + 0.004 * S],
    [eRight - letterW * 0.12, letterY + 0.004 * S]
  ];
  addNeonStroke('neon_letter_e_mid', eMidPts, false, matNeonLetter, L.rTube, true);
  addStandoff('standoff_e_spine', eLeft, letterY, 0.0052 * S);

  const xN = 1.5 * letterStep;
  const nLeft = xN - halfLW;
  const nRight = xN + halfLW;
  const nPts = [
    [nLeft, letterY - halfLH],
    [nLeft, letterY + halfLH],
    [nRight, letterY - halfLH],
    [nRight, letterY + halfLH]
  ];
  addNeonStroke('neon_letter_n', nPts, false, matNeonLetter, L.rTube, true);
  addStandoff('standoff_n_l', nLeft, letterY + halfLH * 0.25, 0.0052 * S);
  addStandoff('standoff_n_r', nRight, letterY - halfLH * 0.25, 0.0052 * S);

  if (L.hasBorderTube) {
    const bHW = L.innerW * 0.46;
    const bHH = L.innerH * 0.43;
    const bPts = [];
    const bSteps = 28;
    for (let i = 0; i < bSteps; i++) {
      const a = (i / bSteps) * Math.PI * 2;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const px = Math.sign(ca) * Math.pow(Math.abs(ca), 0.34) * bHW;
      const py = Math.sign(sa) * Math.pow(Math.abs(sa), 0.34) * bHH;
      bPts.push([px, py]);
    }
    addNeonStroke('neon_border_ring', bPts, true, matNeonBorder, L.rBorder, false);
    for (const [ci, cx, cy] of [
      [1, -bHW * 0.65, bHH], [2, bHW * 0.65, bHH],
      [3, -bHW * 0.65, -bHH], [4, bHW * 0.65, -bHH]
    ]) {
      addStandoff(`border_standoff_${ci}`, cx, cy, 0.0046 * S);
    }
  }
  bootGeo.dispose();

  const xformerW = L.cabW * 0.42;
  const xformerH = L.cabH * 0.46;
  const xformerGeo = bakeConvexEdgeHighlight(makeRoundedBox(xformerW, xformerH, L.rearDepth, 0.010 * S, 1, 2.8));
  const xformerMesh = markNamedPart(makeMesh('rear_transformer_box', xformerGeo, matDarkIron));
  xformerMesh.position.set(0, 0, L.rearDepth * 0.5);
  animGroup.add(xformerMesh);
  xformerGeo.dispose();

  const finGeo = makeRoundedBox(xformerW * 0.78, 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.4);
  for (const [fi, fy] of [[1, -0.055 * S], [2, 0], [3, 0.055 * S]]) {
    const fin = makeMesh(`rear_xformer_fin_${fi}`, finGeo, matTrim);
    fin.position.set(0, fy, 0.014 * S);
    animGroup.add(fin);
  }
  finGeo.dispose();

  const matRearSpec = makeCanvasDecal('mat_rear_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#202630';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2C97D';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('NEON TRANSFORMER', w * 0.5, h * 0.38, w - 28);
    ctx2d.fillStyle = '#DCE4EE';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('120V AC · 60Hz · UL', w * 0.5, h * 0.70, w - 28);
  }, { width: 256, height: 96, roughness: 0.42, metalness: 0.22 });
  mountSurfaceDecal('rear_spec_plate', xformerMesh, matRearSpec, [xformerW * 0.66, xformerH * 0.34], {
    face: '-z',
    offsetUV: [0, -xformerH * 0.24],
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.72, 0.032 * S, 0.036 * S, 0.006 * S, 1, 2.6));
  for (const [ci, cy] of [[1, L.cabH * 0.36], [2, -L.cabH * 0.36]]) {
    const cleat = makeMesh(`rear_wall_cleat_${ci}`, cleatGeo, matTrim);
    cleat.position.set(0, cy, 0.020 * S);
    animGroup.add(cleat);
  }
  cleatGeo.dispose();

  const switchBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.068 * S, 0.044 * S, 0.006 * S, 1, 2.8));
  const switchBox = markNamedPart(makeMesh('side_power_switch_box', switchBoxGeo, matDarkIron));
  switchBox.position.set(L.cabW * 0.5 + 0.008 * S, -0.06 * S, L.cabCenterZ);
  animGroup.add(switchBox);
  switchBoxGeo.dispose();

  const toggleGeo = makeRoundedBox(0.022 * S, 0.026 * S, 0.018 * S, 0.005 * S, 1, 2.4);
  const toggleLever = markNamedPart(makeMesh('side_power_toggle', toggleGeo, matSwitchRed));
  toggleLever.position.set(L.cabW * 0.5 + 0.022 * S, -0.056 * S, L.cabCenterZ);
  toggleLever.rotation.z = nightMode ? 0.32 : -0.32;
  animGroup.add(toggleLever);
  toggleGeo.dispose();

  const grommetGeo = new THREE.CylinderGeometry(0.014 * S, 0.016 * S, 0.022 * S, 8);
  const grommet = makeMesh('power_cord_grommet', grommetGeo, matRubber);
  grommet.position.set(xformerW * 0.28, -xformerH * 0.5 - 0.006 * S, 0.024 * S);
  animGroup.add(grommet);
  grommetGeo.dispose();

  const cordPts = [
    [xformerW * 0.28, -xformerH * 0.5 - 0.005 * S, 0.024 * S],
    [xformerW * 0.30, -L.cabH * 0.42, 0.026 * S],
    [xformerW * 0.36, -L.cabH * 0.50, 0.032 * S],
    [xformerW * 0.44, -L.cabH * 0.46, 0.028 * S]
  ];
  const cordGeo = makeTaperedTube(cordPts, L.rCable, lodSeg(14, 8), 6, { profile: 'round', capEnds: true });
  const cordMesh = markNamedPart(makeMesh('rear_power_cord', cordGeo, matRubber));
  animGroup.add(cordMesh);
  cordGeo.dispose();

  if (L.hasHangingChains) {
    const chainX = L.cabW * 0.34;
    const topBarY = L.cabH * 0.5 + L.chainLen;
    const barGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.84, 0.028 * S, 0.032 * S, 0.006 * S, 1, 2.8));
    const topBar = markNamedPart(makeMesh('hanging_top_bar', barGeo, matDarkIron));
    topBar.position.set(0, topBarY, L.cabCenterZ);
    animGroup.add(topBar);
    barGeo.dispose();

    const ringGeo = new THREE.TorusGeometry(0.018 * S, 0.0048 * S, 6, 12);
    const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.056 * S, 0.018 * S, 0.006 * S, 1, 2.6));
    const linkGeo = new THREE.TorusGeometry(0.013 * S, 0.0038 * S, 6, 10);

    for (const sx of [-1, 1]) {
      const side = sx > 0 ? 'r' : 'l';
      const hx = sx * chainX;

      const botRing = makeMesh(`chain_eye_bot_${side}`, ringGeo, matTrim);
      botRing.position.set(hx, L.cabH * 0.5 + 0.008 * S, L.cabCenterZ);
      animGroup.add(botRing);

      const topRing = makeMesh(`chain_eye_top_${side}`, ringGeo, matTrim);
      topRing.position.set(hx, topBarY - 0.014 * S, L.cabCenterZ);
      animGroup.add(topRing);

      makeStrutBetween(`chain_core_${side}`,
        [hx, L.cabH * 0.5 + 0.004 * S, L.cabCenterZ],
        [hx, topBarY - 0.008 * S, L.cabCenterZ],
        0.0036 * S, matTrim, { embed: 0.006 * S, radialSeg: 6, parent: animGroup }
      );

      for (let li = 0; li < 6; li++) {
        const ly = L.cabH * 0.5 + 0.034 * S + li * ((L.chainLen - 0.068 * S) / 5);
        const link = makeMesh(`chain_link_${side}_${li}`, linkGeo, matTrim);
        link.position.set(hx, ly, L.cabCenterZ);
        link.rotation.y = (li % 2) * (Math.PI / 2);
        animGroup.add(link);
      }

      const wallFlange = makeMesh(`hanging_wall_flange_${side}`, flangeGeo, matTrim);
      wallFlange.position.set(hx, topBarY, 0.009 * S);
      animGroup.add(wallFlange);

      makeStrutBetween(`hanging_wall_arm_${side}`,
        [hx, topBarY, 0.008 * S],
        [hx, topBarY, L.cabCenterZ],
        0.0085 * S, matDarkIron, { embed: 0.008 * S, radialSeg: 8, parent: animGroup }
      );
    }
    ringGeo.dispose();
    flangeGeo.dispose();
    linkGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.cabH * 0.5, L.cabCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('wall_mount', animGroup, [0, 0, 0], [0, Math.PI, 0], {
    accepts: ['prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_neon_sign_body',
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