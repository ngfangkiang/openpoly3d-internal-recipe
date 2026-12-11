// Asset: neon_open_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Wall-mounted illuminated shopfront OPEN sign with twin chains, 3D neon border, marquee hood, and lower plaque.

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
    clearanceRadius: 0.65,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'illuminated_signage', 'day_night_emissive', 'customizable_colorway'],
  sceneTags: ['signage', 'neon', 'open', 'shopfront', 'cafe', 'retail', 'diner', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top rim of the hanging sign frame for small decorative toppers or status VFX',
    slot_1: 'Bottom center hang point beneath the sign frame for chained tags or mini lanterns'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'retro_diner',
      options: ['retro_diner', 'cozy_cafe', 'cyber_arcade']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    signWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.92,
      min: 0.65,
      max: 1.20,
      step: 0.05
    },
    hasMarqueeHood: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideHoursTag: {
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
      label: 'Retro Diner Open Sign',
      values: { colorway: 'retro_diner', accentColor: '', signWidth: 0.92, hasMarqueeHood: true, hasSideHoursTag: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Cafe Window Sign',
      values: { colorway: 'cozy_cafe', accentColor: '', signWidth: 0.65, hasMarqueeHood: false, hasSideHoursTag: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Boulevard Marquee',
      values: { colorway: 'retro_diner', accentColor: '#FF3B6B', signWidth: 1.20, hasMarqueeHood: true, hasSideHoursTag: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Cyber Arcade Night Neon',
      values: { colorway: 'cyber_arcade', accentColor: '#00E5FF', signWidth: 0.95, hasMarqueeHood: true, hasSideHoursTag: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Open-Frame Bistro Sign',
      values: { colorway: 'cozy_cafe', accentColor: '#FF9E2C', signWidth: 1.05, hasMarqueeHood: false, hasSideHoursTag: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'cafe_chalkboard_aframe',
    'vintage_street_lantern',
    'shopfront_awning_canopy',
    'neon_coffee_cup_sign'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeTaperedTube, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['retro_diner', 'cozy_cafe', 'cyber_arcade'], 'retro_diner');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const signWidth = clamp(options.signWidth, 0.65, 1.20, 0.92);
  const hasMarqueeHood = options.hasMarqueeHood !== undefined ? Boolean(options.hasMarqueeHood) : true;
  const hasSideHoursTag = options.hasSideHoursTag !== undefined ? Boolean(options.hasSideHoursTag) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, signWidth, hasMarqueeHood, hasSideHoursTag, nightMode, scale: scaleVal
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
      frame: '#C93B4B',
      backing: '#1B2230',
      iron: '#3A414A',
      brass: '#D4A24C',
      wood: '#8F5E38',
      neonPrimary: '#FF3B6B',
      neonSecondary: '#00E5FF',
      bulb: '#FFE08A',
      tagText: '#FFF6E5'
    },
    cozy_cafe: {
      frame: '#2E6F40',
      backing: '#241D1A',
      iron: '#383430',
      brass: '#D9A74A',
      wood: '#9C6B3F',
      neonPrimary: '#FF9E2C',
      neonSecondary: '#FFF0B8',
      bulb: '#FFD27A',
      tagText: '#FFF6E5'
    },
    cyber_arcade: {
      frame: '#2C3448',
      backing: '#121626',
      iron: '#282E3A',
      brass: '#B8C4D0',
      wood: '#4B5568',
      neonPrimary: '#00E5FF',
      neonSecondary: '#FF3B6B',
      bulb: '#7CF3FF',
      tagText: '#E6F9FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.retro_diner;
  const neonMainHex = resolveHex(accentColor, pal.neonPrimary);
  const neonSubHex = pal.neonSecondary;

  const S = scaleVal;
  const signW = signWidth * S;
  const signH = 0.44 * S;
  const signD = 0.115 * S;
  const frameBorder = 0.044 * S;
  const recessDepth = 0.052 * S;
  const chainLen = 0.19 * S;
  const chainX = signW * 0.34;
  const hangZ = 0.24 * S;
  const plateD = 0.030 * S;
  const plateW = signW * 0.82;
  const plateH = 0.135 * S;
  const bracketY = 0.68 * S;
  const signLocalY = -(chainLen + signH * 0.5);
  const signTopLocalY = -chainLen;
  const signBotLocalY = -(chainLen + signH);
  const subChainLen = 0.085 * S;
  const subW = signW * 0.58;
  const subH = 0.125 * S;
  const subD = 0.034 * S;
  const subLocalY = signBotLocalY - subChainLen - subH * 0.5;
  const smooth = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, signW, signH, signD, frameBorder, recessDepth,
    chainLen, chainX, hangZ, plateD, plateW, plateH, bracketY,
    signLocalY, signTopLocalY, signBotLocalY,
    subChainLen, subW, subH, subD, subLocalY,
    hasMarqueeHood, hasSideHoursTag, smooth
  });

  const matFrame = makeMat('mat_sign_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.42, metalness: 0.16,
    microTexture: true, microKind: 'panel_lines'
  });
  const matIron = makeMat('mat_sign_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_sign_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matWood = makeMat('mat_sign_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02
  });
  const matGlass = makeMat('mat_sign_glass', 'glass_clear', {
    color: '#AEE4FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.22, depthWrite: false, side: THREE.FrontSide
  });
  const matNeonPrimary = makeMat('mat_neon_primary', 'emissive_core', {
    color: neonMainHex, roughness: 0.14, metalness: 0.08,
    emissive: neonMainHex, emissiveIntensity: nightMode ? 1.75 : 0.35,
    dayEmissive: neonMainHex, dayEmissiveIntensity: 0.35,
    nightEmissive: neonMainHex, nightEmissiveIntensity: 1.75,
    nightUseAccent: true
  });
  const matNeonSecondary = makeMat('mat_neon_secondary', 'emissive_core', {
    color: neonSubHex, roughness: 0.14, metalness: 0.08,
    emissive: neonSubHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: neonSubHex, dayEmissiveIntensity: 0.28,
    nightEmissive: neonSubHex, nightEmissiveIntensity: 1.45
  });
  const matMarqueeBulb = makeMat('mat_marquee_bulb', 'emissive_core', {
    color: pal.bulb, roughness: 0.16, metalness: 0.06,
    emissive: pal.bulb, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: pal.bulb, dayEmissiveIntensity: 0.22,
    nightEmissive: pal.bulb, nightEmissiveIntensity: 1.55
  });

  const matOpenDecal = makeCanvasDecal('mat_open_sign_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.backing;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = neonSubHex;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);

    ctx2d.strokeStyle = neonMainHex;
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(28, 28, w - 56, h - 56);

    ctx2d.fillStyle = neonMainHex;
    ctx2d.shadowColor = neonMainHex;
    ctx2d.shadowBlur = 18;
    ctx2d.font = '900 124px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OPEN', w * 0.5, h * 0.44, w - 96);

    ctx2d.shadowBlur = 8;
    ctx2d.shadowColor = neonSubHex;
    ctx2d.fillStyle = pal.tagText;
    ctx2d.font = '700 28px sans-serif';
    ctx2d.fillText('COME IN  •  WELCOME', w * 0.5, h * 0.78, w - 110);
  }, {
    width: 512, height: 256, transparent: false, roughness: 0.34, metalness: 0.06,
    emissive: neonMainHex, emissiveIntensity: nightMode ? 0.95 : 0.18,
    dayEmissive: neonMainHex, dayEmissiveIntensity: 0.18,
    nightEmissive: neonMainHex, nightEmissiveIntensity: 0.95,
    nightUseAccent: true
  });

  const matSubDecal = makeCanvasDecal('mat_sub_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A1D15';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = pal.tagText;
    ctx2d.font = '700 38px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DAILY  08:00 - 22:00', w * 0.5, h * 0.52, w - 44);
  }, { width: 256, height: 96, transparent: false, roughness: 0.55, metalness: 0.08 });

  const matRearSpecDecal = makeCanvasDecal('mat_rear_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B34';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6EDF3';
    ctx2d.font = '700 26px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NEON UNIT 120V', w * 0.5, h * 0.36, w - 36);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = '700 20px monospace';
    ctx2d.fillText('CLASS II WEATHERPROOF', w * 0.5, h * 0.70, w - 36);
  }, { width: 256, height: 128, transparent: false, roughness: 0.40, metalness: 0.25 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.retro_diner;
    const nMain = rHex(applied.accentColor, p.neonPrimary);
    if (matByName.mat_sign_frame) matByName.mat_sign_frame.color.set(p.frame);
    if (matByName.mat_sign_iron) matByName.mat_sign_iron.color.set(p.iron);
    if (matByName.mat_sign_brass) matByName.mat_sign_brass.color.set(p.brass);
    if (matByName.mat_sign_wood) matByName.mat_sign_wood.color.set(p.wood);
    if (matByName.mat_neon_primary) {
      matByName.mat_neon_primary.color.set(nMain);
      setDayEmissive(matByName.mat_neon_primary, nMain, 0.35);
      setNightEmissive(matByName.mat_neon_primary, nMain, 1.75);
    }
    if (matByName.mat_neon_secondary) {
      matByName.mat_neon_secondary.color.set(p.neonSecondary);
      setDayEmissive(matByName.mat_neon_secondary, p.neonSecondary, 0.28);
      setNightEmissive(matByName.mat_neon_secondary, p.neonSecondary, 1.45);
    }
    if (matByName.mat_marquee_bulb) {
      matByName.mat_marquee_bulb.color.set(p.bulb);
      setDayEmissive(matByName.mat_marquee_bulb, p.bulb, 0.22);
      setNightEmissive(matByName.mat_marquee_bulb, p.bulb, 1.55);
    }
    if (matByName.mat_open_sign_decal) {
      setDayEmissive(matByName.mat_open_sign_decal, nMain, 0.18);
      setNightEmissive(matByName.mat_open_sign_decal, nMain, 0.95);
    }
  });

  // --- Wall Mounting Assembly (Static on animGroup, z = 0 flush against wall) ---
  const backplateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plateW, L.plateH, L.plateD, 0.012 * S, 2, L.smooth));
  const backplateMesh = markNamedPart(makeMesh('wall_backplate', backplateGeo, matIron));
  backplateMesh.position.set(0, L.bracketY, L.plateD * 0.5);
  animGroup.add(backplateMesh);
  backplateGeo.dispose();

  const rBolt = 0.012 * S;
  const boltGeo = new THREE.SphereGeometry(rBolt, 8, 6);
  for (const [bIdx, bx, by] of [
    [1, -L.plateW * 0.42, L.bracketY + L.plateH * 0.28],
    [2, L.plateW * 0.42, L.bracketY + L.plateH * 0.28],
    [3, -L.plateW * 0.42, L.bracketY - L.plateH * 0.28],
    [4, L.plateW * 0.42, L.bracketY - L.plateH * 0.28]
  ]) {
    const bolt = makeMesh(`wall_bolt_${bIdx}`, boltGeo, matBrass);
    bolt.position.set(bx, by, L.plateD + 0.002 * S);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  const armLen = L.hangZ + 0.016 * S;
  const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.036 * S, armLen, 0.009 * S, 1, L.smooth));
  for (const sx of [-1, 1]) {
    const tag = sx < 0 ? 'r' : 'l';
    const arm = markNamedPart(makeMesh(`wall_arm_${tag}`, armGeo, matIron));
    arm.position.set(sx * L.chainX, L.bracketY, L.plateD * 0.5 + armLen * 0.5);
    animGroup.add(arm);

    makeStrutBetween(
      `wall_gusset_${tag}`,
      [sx * L.chainX, L.bracketY - L.plateH * 0.38, L.plateD * 0.6],
      [sx * L.chainX, L.bracketY - 0.006 * S, L.hangZ * 0.74],
      [0.011 * S, 0.010 * S],
      matIron,
      { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
    );
  }
  armGeo.dispose();

  const crossbarW = L.chainX * 2 + 0.12 * S;
  const crossbarGeo = makeTaperedTube(
    [[-crossbarW * 0.5, L.bracketY, L.hangZ], [crossbarW * 0.5, L.bracketY, L.hangZ]],
    0.015 * S, 8, lodSeg(10, 8), { capEnds: true }
  );
  const crossbarMesh = markNamedPart(makeMesh('hang_crossbar', crossbarGeo, matIron));
  animGroup.add(crossbarMesh);
  crossbarGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, 0], [0.018 * S, 0.004 * S], [0.025 * S, 0.022 * S],
    [0.014 * S, 0.042 * S], [0.019 * S, 0.056 * S], [0, 0.068 * S]
  ], lodSeg(12, 8));
  for (const sx of [-1, 1]) {
    const finial = makeMesh(`crossbar_finial_${sx < 0 ? 'r' : 'l'}`, finialGeo, matBrass);
    finial.position.set(sx * crossbarW * 0.5, L.bracketY, L.hangZ);
    finial.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    animGroup.add(finial);
  }
  finialGeo.dispose();

  const jBoxW = 0.095 * S;
  const jBoxH = 0.125 * S;
  const jBoxD = 0.052 * S;
  const jBoxX = L.plateW * 0.28;
  const jBoxY = L.bracketY - L.plateH * 0.5 - jBoxH * 0.5 + 0.012 * S;
  const jBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(jBoxW, jBoxH, jBoxD, 0.010 * S, 1, L.smooth));
  const jBoxMesh = markNamedPart(makeMesh('wall_junction_box', jBoxGeo, matIron));
  jBoxMesh.position.set(jBoxX, jBoxY, jBoxD * 0.5);
  animGroup.add(jBoxMesh);
  jBoxGeo.dispose();

  const powerCordGeo = makeTaperedTube([
    [jBoxX, jBoxY + jBoxH * 0.35, jBoxD * 0.55],
    [jBoxX + 0.03 * S, L.bracketY - 0.04 * S, L.hangZ * 0.38],
    [L.chainX, L.bracketY - 0.012 * S, L.hangZ * 0.62],
    [L.chainX, L.bracketY, L.hangZ]
  ], 0.0075 * S, 14, 8, { capEnds: true });
  animGroup.add(makeMesh('wall_power_cord', powerCordGeo, matIron));
  powerCordGeo.dispose();

  // --- Swinging Hanging Sign Pivot (Zeroed Rest Pose) ---
  const signPivot = markNamedPart(mountPivotAtLocal('sign_pivot', animGroup, [0, L.bracketY, L.hangZ], {
    role: 'sign_swing',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-16, 16] },
    idleMotion: { swayAmpDeg: 2.2, swayHz: 0.45 }
  }));

  const rRing = 0.020 * S;
  const ringGeo = new THREE.TorusGeometry(rRing, 0.006 * S, 8, 12);
  for (const sx of [-1, 1]) {
    const tag = sx < 0 ? 'r' : 'l';
    const topRing = makeMesh(`hang_ring_top_${tag}`, ringGeo, matBrass);
    topRing.position.set(sx * L.chainX, -0.012 * S, 0);
    signPivot.add(topRing);

    const botRing = makeMesh(`hang_ring_bot_${tag}`, ringGeo, matBrass);
    botRing.position.set(sx * L.chainX, L.signTopLocalY + 0.010 * S, 0);
    signPivot.add(botRing);

    makeStrutBetween(
      `hang_chain_${tag}`,
      [sx * L.chainX, -0.016 * S, 0],
      [sx * L.chainX, L.signTopLocalY + 0.010 * S, 0],
      0.0075 * S,
      matBrass,
      { embed: 0.012 * S, radialSeg: 8, parent: signPivot }
    );
  }
  ringGeo.dispose();

  // --- Primary Sign Housing (Hollow Recessed Front Bay) ---
  const housingGeo = makeRecessedPanel(
    L.signW, L.signH, L.signD, L.frameBorder, L.recessDepth, 0.018 * S, { upAxis: '+z' }
  );
  const housingMesh = markNamedPart(makeMesh('sign_housing', housingGeo, matFrame));
  housingMesh.position.set(0, L.signLocalY, 0);
  signPivot.add(housingMesh);
  housingGeo.dispose();

  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.056 * S, L.signD + 0.014 * S, 0.010 * S, 1, L.smooth));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const cTag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`;
      const cx = sx * (L.signW * 0.5 - 0.018 * S);
      const cy = L.signLocalY + sy * (L.signH * 0.5 - 0.018 * S);
      const cBracket = makeMesh(`sign_corner_${cTag}`, cornerGeo, matBrass);
      cBracket.position.set(cx, cy, 0);
      signPivot.add(cBracket);

      const rivet = makeMesh(`sign_rivet_${cTag}`, rivetGeo, matIron);
      rivet.position.set(cx, cy, L.signD * 0.5 + 0.008 * S);
      signPivot.add(rivet);
    }
  }
  cornerGeo.dispose();
  rivetGeo.dispose();

  // --- Front Recessed OPEN Display Decal ---
  const innerW = L.signW - L.frameBorder * 2.15;
  const innerH = L.signH - L.frameBorder * 2.15;
  mountSurfaceDecal('sign_front_display', housingMesh, matOpenDecal, [innerW, innerH], {
    face: '+z',
    insideRecess: true,
    recessDepth: L.recessDepth,
    surfaceOffset: 0.004 * S,
    parent: signPivot
  });

  // --- 3D Neon Border Tube & Accent Underline ---
  const recessBackZ = L.signD * 0.5 - L.recessDepth;
  const neonZ = recessBackZ + 0.022 * S;
  const nw = innerW * 0.44;
  const nh = innerH * 0.42;
  const nr = 0.032 * S;
  const borderPts = [
    [-nw + nr, L.signLocalY + nh, neonZ],
    [nw - nr, L.signLocalY + nh, neonZ],
    [nw, L.signLocalY + nh - nr, neonZ],
    [nw, L.signLocalY - nh + nr, neonZ],
    [nw - nr, L.signLocalY - nh, neonZ],
    [-nw + nr, L.signLocalY - nh, neonZ],
    [-nw, L.signLocalY - nh + nr, neonZ],
    [-nw, L.signLocalY + nh - nr, neonZ]
  ];
  const rTube = 0.0085 * S;
  const neonBorderGeo = makeTaperedTube(borderPts, rTube, 40, lodSeg(10, 8), { closed: true });
  const neonBorderMesh = markNamedPart(makeMesh('neon_border_tube', neonBorderGeo, matNeonPrimary, false));
  signPivot.add(neonBorderMesh);
  neonBorderGeo.dispose();

  for (const [sIdx, px, py] of [
    [1, -nw * 0.65, L.signLocalY + nh],
    [2, nw * 0.65, L.signLocalY + nh],
    [3, -nw * 0.65, L.signLocalY - nh],
    [4, nw * 0.65, L.signLocalY - nh],
    [5, -nw, L.signLocalY],
    [6, nw, L.signLocalY]
  ]) {
    makeStrutBetween(
      `neon_standoff_${sIdx}`,
      [px, py, recessBackZ - 0.006 * S],
      [px, py, neonZ],
      0.0045 * S,
      matIron,
      { embed: 0.006 * S, radialSeg: 6, shadow: false, parent: signPivot }
    );
  }

  const barY = L.signLocalY - innerH * 0.14;
  const barHalfW = innerW * 0.30;
  const neonBarGeo = makeTaperedTube(
    [[-barHalfW, barY, neonZ + 0.004 * S], [barHalfW, barY, neonZ + 0.004 * S]],
    0.007 * S, 10, 8, { capEnds: true }
  );
  const neonBarMesh = markNamedPart(makeMesh('neon_accent_bar', neonBarGeo, matNeonSecondary, false));
  signPivot.add(neonBarMesh);
  neonBarGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `neon_bar_standoff_${sx < 0 ? 'r' : 'l'}`,
      [sx * barHalfW * 0.72, barY, recessBackZ - 0.006 * S],
      [sx * barHalfW * 0.72, barY, neonZ + 0.004 * S],
      0.004 * S,
      matIron,
      { embed: 0.006 * S, radialSeg: 6, shadow: false, parent: signPivot }
    );
  }

  // --- Front Protective Glass Pane ---
  const glassGeo = makeRoundedBox(innerW * 0.99, innerH * 0.99, 0.006 * S, 0.002 * S, 1, 2.2);
  const glassMesh = markNamedPart(makeMesh('sign_front_glass', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.signLocalY, L.signD * 0.5 - 0.008 * S);
  signPivot.add(glassMesh);
  glassGeo.dispose();

  // --- Back-3/4 Polish: Rear Transformer Box, Cooling Fins, Toggle Switch & Spec Decal ---
  const txW = L.signW * 0.34;
  const txH = L.signH * 0.44;
  const txD = 0.044 * S;
  const txGeo = bakeConvexEdgeHighlight(makeRoundedBox(txW, txH, txD, 0.009 * S, 1, L.smooth));
  const txMesh = markNamedPart(makeMesh('rear_transformer_box', txGeo, matIron));
  txMesh.position.set(-L.signW * 0.14, L.signLocalY, -L.signD * 0.5 - txD * 0.42);
  signPivot.add(txMesh);
  txGeo.dispose();

  const finGeo = makeRoundedBox(txW * 0.78, 0.010 * S, 0.016 * S, 0.003 * S, 1, 2.4);
  for (let f = 0; f < 3; f++) {
    const fin = makeMesh(`rear_cooling_fin_${f + 1}`, finGeo, matBrass);
    fin.position.set(-L.signW * 0.14, L.signLocalY + (f - 1) * 0.036 * S, -L.signD * 0.5 - txD * 0.88);
    signPivot.add(fin);
  }
  finGeo.dispose();

  const switchGeo = makeRoundedBox(0.022 * S, 0.038 * S, 0.024 * S, 0.005 * S, 1, 2.2);
  const switchMesh = makeMesh('rear_power_switch', switchGeo, matBrass);
  switchMesh.position.set(L.signW * 0.22, L.signLocalY - L.signH * 0.18, -L.signD * 0.5 - 0.008 * S);
  signPivot.add(switchMesh);
  switchGeo.dispose();

  mountSurfaceDecal('rear_spec_plate', housingMesh, matRearSpecDecal, [L.signW * 0.28, L.signH * 0.28], {
    face: '-z',
    offsetUV: [L.signW * 0.20, L.signH * 0.14],
    surfaceOffset: 0.0045 * S,
    parent: signPivot
  });

  // --- Structure Knob 1: Top Marquee Hood & Vintage Chase Bulbs ---
  if (L.hasMarqueeHood) {
    const hoodW = L.signW + 0.048 * S;
    const hoodD = L.signD + 0.075 * S;
    const hoodH = 0.034 * S;
    const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(hoodW, hoodH, hoodD, 0.010 * S, 2, L.smooth));
    const hoodMesh = markNamedPart(makeMesh('marquee_hood', hoodGeo, matFrame));
    hoodMesh.position.set(0, L.signTopLocalY + 0.018 * S, 0.026 * S);
    hoodMesh.rotation.x = 0.16;
    signPivot.add(hoodMesh);
    hoodGeo.dispose();

    const bulbCount = Math.max(5, Math.round(signWidth * 6));
    const rBulb = 0.014 * S;
    const bulbGeo = new THREE.SphereGeometry(rBulb, 10, 8);
    const socketGeo = new THREE.CylinderGeometry(0.011 * S, 0.013 * S, 0.016 * S, 8);
    const spanW = L.signW * 0.80;
    for (let i = 0; i < bulbCount; i++) {
      const u = bulbCount === 1 ? 0 : (i / (bulbCount - 1)) * 2 - 1;
      const bx = u * spanW * 0.5;
      const bSock = makeMesh(`marquee_socket_${i + 1}`, socketGeo, matBrass);
      bSock.position.set(bx, L.signTopLocalY + 0.004 * S, L.signD * 0.5 + 0.016 * S);
      signPivot.add(bSock);

      const bulb = makeMesh(`marquee_bulb_${i + 1}`, bulbGeo, matMarqueeBulb, false);
      bulb.position.set(bx, L.signTopLocalY - 0.010 * S, L.signD * 0.5 + 0.016 * S);
      signPivot.add(bulb);
    }
    bulbGeo.dispose();
    socketGeo.dispose();
  }

  // --- Structure Knob 2: Suspended Lower Hours Plaque ---
  if (L.hasSideHoursTag) {
    const subChainX = L.subW * 0.34;
    const subRingGeo = new THREE.TorusGeometry(0.014 * S, 0.0045 * S, 8, 12);
    for (const sx of [-1, 1]) {
      const tag = sx < 0 ? 'r' : 'l';
      const rTop = makeMesh(`sub_ring_top_${tag}`, subRingGeo, matBrass);
      rTop.position.set(sx * subChainX, L.signBotLocalY - 0.006 * S, 0);
      signPivot.add(rTop);

      const rBot = makeMesh(`sub_ring_bot_${tag}`, subRingGeo, matBrass);
      rBot.position.set(sx * subChainX, L.subLocalY + L.subH * 0.5 + 0.006 * S, 0);
      signPivot.add(rBot);

      makeStrutBetween(
        `sub_chain_${tag}`,
        [sx * subChainX, L.signBotLocalY - 0.004 * S, 0],
        [sx * subChainX, L.subLocalY + L.subH * 0.5 + 0.004 * S],
        0.0055 * S,
        matBrass,
        { embed: 0.010 * S, radialSeg: 8, parent: signPivot }
      );
    }
    subRingGeo.dispose();

    const subBoardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.subW, L.subH, L.subD, 0.009 * S, 2, L.smooth));
    const subBoardMesh = markNamedPart(makeMesh('sub_plaque_board', subBoardGeo, matWood));
    subBoardMesh.position.set(0, L.subLocalY, 0);
    signPivot.add(subBoardMesh);
    subBoardGeo.dispose();

    mountSurfaceDecal('sub_plaque_front_decal', subBoardMesh, matSubDecal, [L.subW * 0.88, L.subH * 0.78], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: signPivot
    });

    const strapGeo = makeRoundedBox(0.022 * S, L.subH * 0.86, 0.008 * S, 0.003 * S, 1, 2.2);
    for (const sx of [-1, 1]) {
      const strap = makeMesh(`sub_rear_strap_${sx < 0 ? 'r' : 'l'}`, strapGeo, matBrass);
      strap.position.set(sx * subChainX, L.subLocalY, -L.subD * 0.5 - 0.002 * S);
      signPivot.add(strap);
    }
    strapGeo.dispose();
  }

  // --- Sockets & Analytical Colliders ---
  const topSocketY = L.hasMarqueeHood ? L.signTopLocalY + 0.042 * S : L.signTopLocalY;
  const botSocketY = L.hasSideHoursTag ? L.subLocalY - L.subH * 0.5 : L.signBotLocalY;

  addSocket('top_stack', signPivot, [0, topSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', signPivot, [0, botSocketY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_neon_open_sign',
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