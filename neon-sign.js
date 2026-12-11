// Asset: neon_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Wall-mounted dual-tone neon signage
export const meta = {
  id: 'neon_sign',
  name: 'Stylized Neon Sign',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 1.15,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'emissive_signage', 'customizable_colorway'],
  sceneTags: ['neon', 'sign', 'signage', 'billboard', 'cyberpunk', 'retro', 'street', 'lighting'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the sign housing or rain hood for small props or spark VFX',
    slot_1: 'Front center emissive aura anchor for neon flicker or glow VFX',
    slot_2: 'Bottom center anchor for hanging accessories or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cyber_magenta',
      options: ['cyber_magenta', 'retro_diner', 'arcade_cyan']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    signWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.90,
      min: 1.40,
      max: 2.50,
      step: 0.10
    },
    hasRainHood: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    subSignMode: {
      type: 'select',
      group: 'structure',
      default: 'open_bar',
      options: ['none', 'open_bar', 'arrow_tab']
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
      label: 'Cyber Magenta Hero Sign',
      values: { colorway: 'cyber_magenta', accentColor: '', signWidth: 1.90, hasRainHood: true, subSignMode: 'open_bar', nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Diner Wall Sign',
      values: { colorway: 'retro_diner', accentColor: '', signWidth: 1.40, hasRainHood: false, subSignMode: 'none', nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Arcade Arrow Marquee',
      values: { colorway: 'arcade_cyan', accentColor: '', signWidth: 2.50, hasRainHood: true, subSignMode: 'arrow_tab', nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Neon Glow',
      values: { colorway: 'cyber_magenta', accentColor: '#00E5FF', signWidth: 2.00, hasRainHood: true, subSignMode: 'open_bar', nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open-Top Diner Arrow Sign',
      values: { colorway: 'retro_diner', accentColor: '#FF9E2C', signWidth: 2.20, hasRainHood: false, subSignMode: 'arrow_tab', nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'cyber_street_billboard',
    'retro_diner_marquee',
    'neon_open_window_sign',
    'street_lamp_post'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cyber_magenta', 'retro_diner', 'arcade_cyan'], 'cyber_magenta');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const signWidth = clamp(options.signWidth, 1.40, 2.50, 1.90);
  const hasRainHood = options.hasRainHood !== undefined ? Boolean(options.hasRainHood) : true;
  const subSignMode = pick(options.subSignMode, ['none', 'open_bar', 'arrow_tab'], 'open_bar');
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, signWidth, hasRainHood, subSignMode, nightMode, scale: scaleVal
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
    cyber_magenta: {
      cabinet: '#2A3142',
      backplate: '#191E2A',
      frame: '#B8C4D0',
      iron: '#3A414A',
      neonA: '#FF3B6B',
      neonB: '#00E5FF',
      title: 'CYBER ARCADE',
      subText: 'OPEN 24H'
    },
    retro_diner: {
      cabinet: '#3C5468',
      backplate: '#232832',
      frame: '#D4A24C',
      iron: '#433B36',
      neonA: '#FF9E2C',
      neonB: '#FF3B6B',
      title: 'STARLIGHT DINER',
      subText: 'HOT COFFEE'
    },
    arcade_cyan: {
      cabinet: '#263849',
      backplate: '#161F2B',
      frame: '#9FB3C8',
      iron: '#323A45',
      neonA: '#00E5FF',
      neonB: '#FF9E2C',
      title: 'NEON LOUNGE',
      subText: 'PLAY NOW'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cyber_magenta;
  const neonPrimaryHex = resolveHex(accentColor, pal.neonA);
  const neonSecondaryHex = pal.neonB;

  const S = scaleVal;
  const signW = signWidth * S;
  const signH = 0.92 * S;
  const cabinetD = 0.16 * S;
  const borderW = 0.085 * S;
  const recessD = 0.068 * S;
  const wallPlateD = 0.026 * S;
  const standoffD = 0.14 * S;
  const cabinetBackZ = wallPlateD + standoffD;
  const cabinetCenterZ = cabinetBackZ + cabinetD * 0.5;
  const cabinetFrontZ = cabinetBackZ + cabinetD;
  const recessFloorZ = cabinetFrontZ - recessD;
  const backplateThick = 0.016 * S;
  const backplateFrontZ = recessFloorZ + backplateThick;
  const innerW = signW - borderW * 2.12;
  const innerH = signH - borderW * 2.12;
  const neonZ = backplateFrontZ + 0.052 * S;
  const rTube = 0.017 * S;
  const rAccentTube = 0.014 * S;
  const rStandoff = 0.009 * S;
  const rRivet = 0.012 * S;
  const rBolt = 0.011 * S;
  const rArm = 0.018 * S;
  const rConduit = 0.016 * S;
  const transW = 0.36 * S;
  const transH = 0.24 * S;
  const transD = 0.095 * S;
  const subGap = 0.075 * S;
  const subW = signW * 0.54;
  const subH = 0.24 * S;
  const subD = 0.11 * S;
  const hoodD = cabinetD + 0.18 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.6, 2.4);

  const L = strictLayout({
    S, signW, signH, cabinetD, borderW, recessD,
    wallPlateD, standoffD, cabinetBackZ, cabinetCenterZ, cabinetFrontZ,
    recessFloorZ, backplateThick, backplateFrontZ, innerW, innerH, neonZ,
    rTube, rAccentTube, rStandoff, rRivet, rBolt, rArm, rConduit,
    transW, transH, transD, subGap, subW, subH, subD, hoodD, smooth
  });

  const matCabinet = makeMat('mat_sign_cabinet', 'primary_surface', {
    color: pal.cabinet,
    roughness: 0.46,
    metalness: 0.28,
    hdrMetalness: 0.55,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: 'subtle'
  });
  const matBackplate = makeMat('mat_sign_backplate', 'secondary_trim', {
    color: pal.backplate,
    roughness: 0.84,
    metalness: 0.04,
    aoBottom: 0.82,
    aoTop: 1.0
  });
  const matFrame = makeMat('mat_sign_frame', 'metal_hardware', {
    color: pal.frame,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal'
  });
  const matIron = makeMat('mat_sign_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matRubber = makeMat('mat_sign_rubber', 'secondary_trim', {
    color: '#22262E',
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matCeramic = makeMat('mat_sign_ceramic', 'stone_mineral', {
    color: '#E6E9EE',
    roughness: 0.32,
    metalness: 0.02
  });
  const matNeonPrimary = makeMat('mat_neon_primary', 'emissive_core', {
    color: neonPrimaryHex,
    roughness: 0.12,
    metalness: 0.08,
    emissive: neonPrimaryHex,
    emissiveIntensity: nightMode ? 1.75 : 0.24,
    dayEmissive: neonPrimaryHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: neonPrimaryHex,
    nightEmissiveIntensity: 1.75,
    nightUseAccent: true
  });
  const matNeonSecondary = makeMat('mat_neon_secondary', 'emissive_core', {
    color: neonSecondaryHex,
    roughness: 0.12,
    metalness: 0.08,
    emissive: neonSecondaryHex,
    emissiveIntensity: nightMode ? 1.45 : 0.20,
    dayEmissive: neonSecondaryHex,
    dayEmissiveIntensity: 0.20,
    nightEmissive: neonSecondaryHex,
    nightEmissiveIntensity: 1.45
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cyber_magenta;
    const pHex = rHex(applied.accentColor, p.neonA);
    const sHex = p.neonB;
    if (matByName.mat_sign_cabinet) matByName.mat_sign_cabinet.color.set(p.cabinet);
    if (matByName.mat_sign_backplate) matByName.mat_sign_backplate.color.set(p.backplate);
    if (matByName.mat_sign_frame) matByName.mat_sign_frame.color.set(p.frame);
    if (matByName.mat_sign_iron) matByName.mat_sign_iron.color.set(p.iron);
    if (matByName.mat_neon_primary) {
      matByName.mat_neon_primary.color.set(pHex);
      setDayEmissive(matByName.mat_neon_primary, pHex, 0.24);
      setNightEmissive(matByName.mat_neon_primary, pHex, 1.75);
    }
    if (matByName.mat_neon_secondary) {
      matByName.mat_neon_secondary.color.set(sHex);
      setDayEmissive(matByName.mat_neon_secondary, sHex, 0.20);
      setNightEmissive(matByName.mat_neon_secondary, sHex, 1.45);
    }
  });

  // 1. Primary Cabinet Housing & Inner Matte Backplate
  const cabinetGeo = makeRecessedPanel(L.signW, L.signH, L.cabinetD, L.borderW, L.recessD, 0.016 * S, { upAxis: '+z' });
  const cabinetMesh = markNamedPart(makeMesh('neon_sign_cabinet', cabinetGeo, matCabinet));
  cabinetMesh.position.set(0, 0, L.cabinetCenterZ);
  animGroup.add(cabinetMesh);
  cabinetGeo.dispose();

  const backplateGeo = makeRoundedBox(L.innerW, L.innerH, L.backplateThick, 0.012 * S, 1, L.smooth);
  const backplateMesh = markNamedPart(makeMesh('neon_sign_backplate', backplateGeo, matBackplate));
  backplateMesh.position.set(0, 0, L.recessFloorZ + L.backplateThick * 0.5);
  animGroup.add(backplateMesh);
  backplateGeo.dispose();

  // Outer corner L-brackets & chunky domed rivets
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.088 * S, L.cabinetD + 0.018 * S, 0.014 * S, 1, L.smooth));
  const rivetGeo = new THREE.SphereGeometry(L.rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`;
      const corner = makeMesh(`sign_corner_${tag}`, cornerGeo, matFrame);
      corner.position.set(sx * (L.signW * 0.5 - 0.036 * S), sy * (L.signH * 0.5 - 0.036 * S), L.cabinetCenterZ);
      animGroup.add(corner);

      const rivet = makeMesh(`sign_rivet_${tag}`, rivetGeo, matFrame);
      rivet.position.set(sx * (L.signW * 0.5 - 0.042 * S), sy * (L.signH * 0.5 - 0.042 * S), L.cabinetFrontZ + 0.008 * S);
      animGroup.add(rivet);
    }
  }
  cornerGeo.dispose();
  rivetGeo.dispose();

  // 2. Central Unobstructed Hero Backplate Decal
  const matHeroDecal = makeCanvasDecal('mat_sign_hero_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.backplate;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = neonSecondaryHex;
    ctx2d.lineWidth = 4;
    ctx2d.globalAlpha = 0.25;
    for (let gx = 32; gx < w; gx += 32) {
      ctx2d.beginPath(); ctx2d.moveTo(gx, 0); ctx2d.lineTo(gx, h); ctx2d.stroke();
    }
    for (let gy = 32; gy < h; gy += 32) {
      ctx2d.beginPath(); ctx2d.moveTo(0, gy); ctx2d.lineTo(w, gy); ctx2d.stroke();
    }
    ctx2d.globalAlpha = 1.0;
    ctx2d.strokeStyle = neonPrimaryHex;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.title, w * 0.5, h * 0.44, w - 56);
    ctx2d.fillStyle = neonSecondaryHex;
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('EST. 2088  •  LIVE', w * 0.5, h * 0.72, w - 80);
  }, {
    width: 512,
    height: 256,
    roughness: 0.45,
    metalness: 0.08,
    transparent: false,
    dayEmissive: neonPrimaryHex,
    dayEmissiveIntensity: 0.08,
    nightEmissive: neonPrimaryHex,
    nightEmissiveIntensity: 0.45
  });
  mountSurfaceDecal('sign_hero_decal', backplateMesh, matHeroDecal, [L.innerW * 0.56, L.innerH * 0.56], {
    face: '+z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 3. Sculpted 3D Neon Glass Tubes, Ceramic Standoffs & Rubber Electrode Boots
  const bx = L.innerW * 0.46;
  const by = L.innerH * 0.42;
  const cr = 0.065 * S;
  const borderPts = [
    [-bx + cr, by, L.neonZ],
    [0, by, L.neonZ],
    [bx - cr, by, L.neonZ],
    [bx, by - cr, L.neonZ],
    [bx, 0, L.neonZ],
    [bx, -by + cr, L.neonZ],
    [bx - cr, -by, L.neonZ],
    [0, -by, L.neonZ],
    [-bx + cr, -by, L.neonZ],
    [-bx, -by + cr, L.neonZ],
    [-bx, 0, L.neonZ],
    [-bx, by - cr, L.neonZ]
  ];
  const borderTubeGeo = makeTaperedTube(borderPts, L.rTube, 48, 8, { closed: true, profile: 'round' });
  const borderTubeMesh = markNamedPart(makeMesh('neon_border_tube', borderTubeGeo, matNeonPrimary, false));
  animGroup.add(borderTubeMesh);
  borderTubeGeo.dispose();

  // Left neon lightning bolt emblem (clear of central decal)
  const boltX = -L.innerW * 0.365;
  const boltPts = [
    [boltX + 0.025 * S, 0.21 * S, L.neonZ],
    [boltX - 0.032 * S, 0.03 * S, L.neonZ],
    [boltX + 0.024 * S, 0.015 * S, L.neonZ],
    [boltX - 0.028 * S, -0.20 * S, L.neonZ]
  ];
  const boltGeo = makeTaperedTube(boltPts, L.rAccentTube, 18, 8, { profile: 'round', capEnds: true });
  const boltMesh = markNamedPart(makeMesh('neon_bolt_tube', boltGeo, matNeonSecondary, false));
  animGroup.add(boltMesh);
  boltGeo.dispose();

  // Right neon diamond spark emblem (clear of central decal)
  const starX = L.innerW * 0.365;
  const starPts = [
    [starX, 0.19 * S, L.neonZ],
    [starX + 0.068 * S, 0, L.neonZ],
    [starX, -0.19 * S, L.neonZ],
    [starX - 0.068 * S, 0, L.neonZ]
  ];
  const starGeo = makeTaperedTube(starPts, L.rAccentTube, 24, 8, { closed: true, profile: 'round' });
  const starMesh = markNamedPart(makeMesh('neon_star_tube', starGeo, matNeonSecondary, false));
  animGroup.add(starMesh);
  starGeo.dispose();

  // Ceramic tube standoffs bridging backplate -> neon tubes
  const standoffCoords = [
    [-bx * 0.65, by], [bx * 0.65, by],
    [-bx * 0.65, -by], [bx * 0.65, -by],
    [-bx, 0], [bx, 0],
    [boltX, 0.02 * S], [starX, 0.14 * S], [starX, -0.14 * S]
  ];
  for (const [idx, [sx, sy]] of standoffCoords.entries()) {
    makeStrutBetween(
      `neon_standoff_${idx + 1}`,
      [sx, sy, L.backplateFrontZ - 0.010 * S],
      [sx, sy, L.neonZ],
      L.rStandoff,
      matCeramic,
      { radialSeg: 6, parent: animGroup }
    );
  }

  // Rubber electrode insulator boots at tube terminals
  const bootGeo = new THREE.CylinderGeometry(0.017 * S, 0.021 * S, 0.068 * S, 8);
  bootGeo.rotateX(Math.PI / 2);
  const bootCoords = [
    [boltX + 0.025 * S, 0.21 * S],
    [boltX - 0.028 * S, -0.20 * S],
    [-bx + cr, -by],
    [bx - cr, -by]
  ];
  for (const [idx, [ex, ey]] of bootCoords.entries()) {
    const boot = makeMesh(`neon_electrode_${idx + 1}`, bootGeo, matRubber);
    boot.position.set(ex, ey, L.backplateFrontZ + 0.024 * S);
    animGroup.add(boot);
  }
  bootGeo.dispose();

  // 4. Rear Wall-Mount Plates, Standoff Arms & High-Voltage Transformer (back_34 / top_down polish)
  const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.signH * 0.72, L.wallPlateD, 0.008 * S, 1, L.smooth));
  const boltGeoHex = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.016 * S, 6);
  boltGeoHex.rotateX(Math.PI / 2);
  const mountX = L.signW * 0.34;

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const plate = markNamedPart(makeMesh(`wall_mount_plate_${side}`, plateGeo, matIron));
    plate.position.set(sx * mountX, 0, L.wallPlateD * 0.5);
    animGroup.add(plate);

    for (const sy of [-1, 1]) {
      makeStrutBetween(
        `wall_standoff_arm_${side}_${sy > 0 ? 't' : 'b'}`,
        [sx * mountX, sy * L.signH * 0.22, L.wallPlateD * 0.5],
        [sx * mountX, sy * L.signH * 0.22, L.cabinetBackZ + 0.025 * S],
        L.rArm,
        matIron,
        { radialSeg: 8, parent: animGroup }
      );

      const bolt = makeMesh(`wall_bolt_${side}_${sy > 0 ? 't' : 'b'}`, boltGeoHex, matFrame);
      bolt.position.set(sx * mountX, sy * L.signH * 0.30, L.wallPlateD + 0.004 * S);
      animGroup.add(bolt);
    }
  }
  plateGeo.dispose();
  boltGeoHex.dispose();

  // High-voltage transformer box on rear cabinet face
  const transGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.transW, L.transH, L.transD, 0.014 * S, 1, L.smooth));
  const transMesh = markNamedPart(makeMesh('rear_transformer_box', transGeo, matIron));
  const transZ = L.cabinetBackZ - L.transD * 0.5 + 0.014 * S;
  transMesh.position.set(0, -0.04 * S, transZ);
  animGroup.add(transMesh);
  transGeo.dispose();

  const finGeo = makeRoundedBox(0.018 * S, L.transH * 0.78, L.transD * 0.72, 0.004 * S, 1, L.smooth);
  for (const sx of [-1, 1]) {
    for (const fi of [0, 1]) {
      const fin = makeMesh(`transformer_fin_${sx > 0 ? 'l' : 'r'}_${fi + 1}`, finGeo, matFrame);
      fin.position.set(sx * (L.transW * 0.5 + 0.006 * S + fi * 0.022 * S), -0.04 * S, transZ);
      animGroup.add(fin);
    }
  }
  finGeo.dispose();

  const matRatingDecal = makeCanvasDecal('mat_transformer_rating_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#D9A74A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1E222A';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#1E222A';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HIGH VOLTAGE', w * 0.5, h * 0.36, w - 32);
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('12kV · 60Hz', w * 0.5, h * 0.68, w - 32);
  }, { width: 256, height: 128, roughness: 0.38, metalness: 0.35, transparent: false });
  mountSurfaceDecal('transformer_rating_plate', transMesh, matRatingDecal, [L.transW * 0.72, L.transH * 0.56], {
    face: '-z',
    offsetUV: [0, 0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Side power junction box + toggle lever + curved armored conduit
  const juncGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.16 * S, 0.10 * S, 0.012 * S, 1, L.smooth));
  const juncMesh = markNamedPart(makeMesh('power_junction_box', juncGeo, matIron));
  const juncX = -L.signW * 0.5 - 0.032 * S;
  juncMesh.position.set(juncX, -L.signH * 0.22, L.cabinetCenterZ);
  animGroup.add(juncMesh);
  juncGeo.dispose();

  const leverGeo = new THREE.CylinderGeometry(0.008 * S, 0.008 * S, 0.065 * S, 6);
  const leverMesh = makeMesh('power_toggle_lever', leverGeo, matFrame);
  leverMesh.position.set(juncX - 0.044 * S, -L.signH * 0.22, L.cabinetCenterZ);
  leverMesh.rotation.z = 0.55;
  animGroup.add(leverMesh);
  leverGeo.dispose();

  const conduitPts = [
    [juncX + 0.01 * S, -L.signH * 0.16, L.cabinetCenterZ - 0.02 * S],
    [juncX - 0.01 * S, -L.signH * 0.04, L.cabinetBackZ - 0.03 * S],
    [-L.signW * 0.28, -0.04 * S, transZ],
    [-L.transW * 0.45, -0.04 * S, transZ]
  ];
  const conduitGeo = makeTaperedTube(conduitPts, L.rConduit, 20, 8, { profile: 'round', capEnds: true });
  const conduitMesh = markNamedPart(makeMesh('power_conduit_pipe', conduitGeo, matRubber));
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  // 5. Optional Top Rain Hood (Structure Knob #1)
  let topSocketY = L.signH * 0.5;
  if (hasRainHood) {
    const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW + 0.08 * S, 0.036 * S, L.hoodD, 0.010 * S, 1, L.smooth));
    const hoodMesh = markNamedPart(makeMesh('rain_hood_canopy', hoodGeo, matFrame));
    hoodMesh.position.set(0, L.signH * 0.5 + 0.026 * S, L.cabinetCenterZ + 0.075 * S);
    hoodMesh.rotation.x = 0.14;
    animGroup.add(hoodMesh);
    hoodGeo.dispose();

    const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[0, 0], [0.16 * S, -0.018 * S], [0, -0.14 * S]],
      0.024 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }
    ));
    for (const sx of [-1, 1]) {
      const gusset = makeMesh(`rain_hood_gusset_${sx > 0 ? 'l' : 'r'}`, gussetGeo, matIron);
      gusset.position.set(sx * (L.signW * 0.5 - 0.045 * S), L.signH * 0.5 + 0.012 * S, L.cabinetFrontZ - 0.015 * S);
      animGroup.add(gusset);
    }
    gussetGeo.dispose();
    topSocketY = L.signH * 0.5 + 0.056 * S;
  } else {
    const eyeboltGeo = new THREE.TorusGeometry(0.032 * S, 0.010 * S, 6, 12);
    for (const sx of [-1, 1]) {
      const eye = makeMesh(`top_eyebolt_${sx > 0 ? 'l' : 'r'}`, eyeboltGeo, matFrame);
      eye.position.set(sx * L.signW * 0.34, L.signH * 0.5 + 0.024 * S, L.cabinetCenterZ);
      animGroup.add(eye);
    }
    eyeboltGeo.dispose();
    topSocketY = L.signH * 0.5 + 0.056 * S;
  }

  // 6. Optional Bottom Hanging Sub-Plaque (Structure Knob #2)
  let bottomSocketY = -L.signH * 0.5;
  if (subSignMode !== 'none') {
    const subY = -L.signH * 0.5 - L.subGap - L.subH * 0.5;
    const rodX = subSignMode === 'open_bar' ? L.subW * 0.36 : L.subW * 0.28;
    for (const sx of [-1, 1]) {
      makeStrutBetween(
        `sub_sign_rod_${sx > 0 ? 'l' : 'r'}`,
        [sx * rodX, -L.signH * 0.5 + 0.022 * S, L.cabinetCenterZ],
        [sx * rodX, subY + L.subH * 0.5 - 0.022 * S, L.cabinetCenterZ],
        0.011 * S,
        matFrame,
        { radialSeg: 6, parent: animGroup }
      );
    }

    if (subSignMode === 'open_bar') {
      const subGeo = makeRecessedPanel(L.subW, L.subH, L.subD, 0.036 * S, 0.032 * S, 0.010 * S, { upAxis: '+z' });
      const subMesh = markNamedPart(makeMesh('sub_sign_housing', subGeo, matCabinet));
      subMesh.position.set(0, subY, L.cabinetCenterZ);
      animGroup.add(subMesh);
      subGeo.dispose();

      const subPlateGeo = makeRoundedBox(L.subW - 0.08 * S, L.subH - 0.08 * S, 0.014 * S, 0.008 * S, 1, L.smooth);
      const subPlate = makeMesh('sub_sign_backplate', subPlateGeo, matBackplate);
      const subPlateZ = L.cabinetCenterZ + L.subD * 0.5 - 0.032 * S + 0.007 * S;
      subPlate.position.set(0, subY, subPlateZ);
      animGroup.add(subPlate);
      subPlateGeo.dispose();

      const matSubDecal = makeCanvasDecal('mat_sub_sign_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = pal.backplate;
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = neonSecondaryHex;
        ctx2d.lineWidth = 6;
        ctx2d.strokeRect(8, 8, w - 16, h - 16);
        ctx2d.fillStyle = '#FFF6E5';
        ctx2d.font = 'bold 44px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';
        ctx2d.fillText(pal.subText, w * 0.5, h * 0.52, w - 36);
      }, {
        width: 256,
        height: 96,
        roughness: 0.42,
        metalness: 0.08,
        transparent: false,
        dayEmissive: neonSecondaryHex,
        dayEmissiveIntensity: 0.12,
        nightEmissive: neonSecondaryHex,
        nightEmissiveIntensity: 0.65
      });
      mountSurfaceDecal('sub_sign_decal', subPlate, matSubDecal, [L.subW * 0.72, L.subH * 0.56], {
        face: '+z',
        offsetUV: [0, 0],
        surfaceOffset: 0.0045 * S,
        parent: animGroup
      });

      const subNeonZ = L.cabinetCenterZ + L.subD * 0.5 + 0.004 * S;
      const sxHalf = L.subW * 0.43;
      const syHalf = L.subH * 0.34;
      const subTubePts = [
        [-sxHalf, syHalf, subNeonZ],
        [sxHalf, syHalf, subNeonZ],
        [sxHalf, -syHalf, subNeonZ],
        [-sxHalf, -syHalf, subNeonZ]
      ];
      const subTubeGeo = makeTaperedTube(subTubePts, L.rAccentTube * 0.85, 28, 8, { closed: true, profile: 'round' });
      const subTube = markNamedPart(makeMesh('sub_sign_neon_tube', subTubeGeo, matNeonSecondary, false));
      subTube.position.set(0, subY, 0);
      animGroup.add(subTube);
      subTubeGeo.dispose();
    } else {
      const aw = L.subW * 0.56;
      const ah = L.subH * 0.46;
      const arrowPts = [
        [-aw, ah * 0.56],
        [aw * 0.25, ah * 0.56],
        [aw * 0.25, ah],
        [aw, 0],
        [aw * 0.25, -ah],
        [aw * 0.25, -ah * 0.56],
        [-aw, -ah * 0.56]
      ];
      const arrowGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(arrowPts, L.subD, 0.010 * S, {
        axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2
      }));
      const arrowMesh = markNamedPart(makeMesh('sub_arrow_housing', arrowGeo, matCabinet));
      arrowMesh.position.set(0, subY, L.cabinetCenterZ);
      animGroup.add(arrowMesh);
      arrowGeo.dispose();

      const chevZ = L.cabinetCenterZ + L.subD * 0.5 + 0.018 * S;
      const chevPts = [
        [-aw * 0.62, 0, chevZ],
        [aw * 0.48, 0, chevZ],
        [aw * 0.14, ah * 0.52, chevZ]
      ];
      const chevGeo = makeTaperedTube(chevPts, L.rAccentTube, 18, 8, { profile: 'round', capEnds: true });
      const chevMesh = markNamedPart(makeMesh('sub_arrow_neon_top', chevGeo, matNeonSecondary, false));
      chevMesh.position.set(0, subY, 0);
      animGroup.add(chevMesh);
      chevGeo.dispose();

      const chevBotPts = [
        [aw * 0.48, 0, chevZ],
        [aw * 0.14, -ah * 0.52, chevZ]
      ];
      const chevBotGeo = makeTaperedTube(chevBotPts, L.rAccentTube, 10, 8, { profile: 'round', capEnds: true });
      const chevBotMesh = makeMesh('sub_arrow_neon_bot', chevBotGeo, matNeonSecondary, false);
      chevBotMesh.position.set(0, subY, 0);
      animGroup.add(chevBotMesh);
      chevBotGeo.dispose();

      for (const [si, [px, py]] of [[1, [-aw * 0.5, 0]], [2, [aw * 0.35, 0]]]) {
        makeStrutBetween(
          `sub_arrow_standoff_${si}`,
          [px, subY + py, L.cabinetCenterZ + L.subD * 0.42],
          [px, subY + py, chevZ],
          L.rStandoff,
          matCeramic,
          { radialSeg: 6, parent: animGroup }
        );
      }
    }
    bottomSocketY = subY - L.subH * 0.5;
  }

  // 7. Standard Sockets & Analytical Collider
  addSocket('top_stack', animGroup, [0, topSocketY, L.cabinetCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, 0, L.neonZ + 0.02 * S], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('slot_2', animGroup, [0, bottomSocketY, L.cabinetCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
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