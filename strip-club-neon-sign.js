// Asset: strip_club_neon_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Wall-mounted retro nightlife neon marquee with 3D glass tubes, chase bulbs, rear transformer, and modular crown/sub-banner/arrow hardware.
export const meta = {
  id: 'strip_club_neon_sign',
  name: 'Strip Club Neon Sign',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 1.45,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['wall_mounted', 'emissive_signage', 'day_night_reactive', 'customizable_colorway'],
  sceneTags: ['neon', 'sign', 'club', 'nightlife', 'marquee', 'billboard', 'urban', 'street'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear wall anchor plane (+Z outward normal, +Y up) for mounting onto building facades',
    top_stack: 'Top center of sign cabinet hood for small urban props or status beacons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'velvet_magenta',
      options: ['velvet_magenta', 'miami_vice', 'midnight_amber']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    signWidth: {
      type: 'number',
      group: 'proportion',
      default: 2.4,
      min: 1.6,
      max: 3.2,
      step: 0.2
    },
    marqueeStyle: {
      type: 'select',
      group: 'structure',
      default: 'crown_arrow',
      options: ['crown_arrow', 'double_banner', 'minimal_box']
    },
    hasSideArrow: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Velvet Magenta Crown',
      values: { colorway: 'velvet_magenta', accentColor: '', signWidth: 2.4, marqueeStyle: 'crown_arrow', hasSideArrow: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Alley Box',
      values: { colorway: 'midnight_amber', accentColor: '', signWidth: 1.6, marqueeStyle: 'minimal_box', hasSideArrow: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Miami Double Marquee',
      values: { colorway: 'miami_vice', accentColor: '', signWidth: 3.2, marqueeStyle: 'double_banner', hasSideArrow: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'After-Hours Neon Glow',
      values: { colorway: 'velvet_magenta', accentColor: '#FF3B6B', signWidth: 2.6, marqueeStyle: 'crown_arrow', hasSideArrow: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Double Banner Lounge',
      values: { colorway: 'miami_vice', accentColor: '#00E5FF', signWidth: 2.2, marqueeStyle: 'double_banner', hasSideArrow: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'velvet_rope_stanchion',
    'retro_marquee_canopy',
    'alley_neon_arrow_sign',
    'street_transformer_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['velvet_magenta', 'miami_vice', 'midnight_amber'], 'velvet_magenta');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const signWidth = clamp(options.signWidth, 1.6, 3.2, 2.4);
  const marqueeStyle = pick(options.marqueeStyle, ['crown_arrow', 'double_banner', 'minimal_box'], 'crown_arrow');
  const hasSideArrow = options.hasSideArrow !== undefined ? Boolean(options.hasSideArrow) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, signWidth, marqueeStyle, hasSideArrow, nightMode, scale: scaleVal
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
    velvet_magenta: {
      cabinet: '#2B2233',
      backing: '#1B1522',
      trim: '#D4A24C',
      iron: '#3A414A',
      neonA: '#FF3B6B',
      neonB: '#00E5FF',
      bulb: '#FFE082',
      faceBg: '#191021'
    },
    miami_vice: {
      cabinet: '#243040',
      backing: '#141D28',
      trim: '#C4D0DC',
      iron: '#353D47',
      neonA: '#00E5FF',
      neonB: '#FF4DA6',
      bulb: '#FFF1B8',
      faceBg: '#101B29'
    },
    midnight_amber: {
      cabinet: '#302520',
      backing: '#1E1613',
      trim: '#D9A44E',
      iron: '#3B3735',
      neonA: '#FF9E2C',
      neonB: '#FF3B6B',
      bulb: '#FFD56B',
      faceBg: '#1F130E'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.velvet_magenta;
  const neonAHex = resolveHex(accentColor, pal.neonA);
  const neonBHex = pal.neonB;

  const S = scaleVal;
  const signW = signWidth * S;
  const signH = 1.06 * S;
  const cabinetD = 0.24 * S;
  const wallStandOff = 0.20 * S;
  const cabBackZ = wallStandOff;
  const cabCenterZ = wallStandOff + cabinetD * 0.5;
  const cabFrontZ = wallStandOff + cabinetD;
  const bezelBorder = 0.088 * S;
  const recessDepth = 0.072 * S;
  const innerW = signW - bezelBorder * 2.04;
  const innerH = signH - bezelBorder * 2.04;
  const faceBackZ = cabFrontZ - recessDepth + 0.012 * S;
  const neonZ = faceBackZ + 0.036 * S;
  const subSignW = signWidth * 0.62 * S;
  const subSignH = 0.34 * S;
  const subSignD = 0.16 * S;
  const subSignGap = 0.16 * S;
  const subSignY = -(signH * 0.5 + subSignGap + subSignH * 0.5);
  const crownW = Math.min(signW * 0.58, 1.38 * S);
  const crownH = 0.36 * S;
  const arrowLen = 0.64 * S;
  const arrowH = 0.50 * S;
  const rTube = 0.016 * S;
  const rBulb = 0.021 * S;
  const rConduit = 0.018 * S;
  const rRivet = 0.011 * S;

  const L = strictLayout({
    S, signW, signH, cabinetD, wallStandOff, cabBackZ, cabCenterZ, cabFrontZ,
    bezelBorder, recessDepth, innerW, innerH, faceBackZ, neonZ,
    subSignW, subSignH, subSignD, subSignGap, subSignY,
    crownW, crownH, arrowLen, arrowH,
    rTube, rBulb, rConduit, rRivet,
    hasCrown: marqueeStyle === 'crown_arrow',
    hasSubBanner: marqueeStyle === 'double_banner',
    hasSideArrow
  });

  const matCabinet = makeMat('mat_sign_cabinet', 'primary_surface', {
    color: pal.cabinet,
    roughness: 0.44,
    metalness: 0.30,
    hdrMetalness: 0.58,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: roleProfile.weatheringPreset
  });
  const matBacking = makeMat('mat_sign_backing', 'stone_mineral', {
    color: pal.backing,
    roughness: 0.86,
    metalness: 0.04,
    microTexture: true,
    microKind: 'metal'
  });
  const matTrim = makeMat('mat_sign_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_sign_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.50,
    metalness: 0.50,
    hdrMetalness: 0.82
  });
  const matNeonA = makeMat('mat_neon_primary', 'emissive_core', {
    color: neonAHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: neonAHex,
    emissiveIntensity: nightMode ? 1.85 : 0.34,
    dayEmissive: neonAHex,
    dayEmissiveIntensity: 0.34,
    nightEmissive: neonAHex,
    nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });
  const matNeonB = makeMat('mat_neon_secondary', 'emissive_core', {
    color: neonBHex,
    roughness: 0.12,
    metalness: 0.10,
    emissive: neonBHex,
    emissiveIntensity: nightMode ? 1.60 : 0.28,
    dayEmissive: neonBHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: neonBHex,
    nightEmissiveIntensity: 1.60
  });
  const matBulb = makeMat('mat_marquee_bulb', 'emissive_core', {
    color: pal.bulb,
    roughness: 0.14,
    metalness: 0.08,
    emissive: pal.bulb,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: pal.bulb,
    dayEmissiveIntensity: 0.22,
    nightEmissive: pal.bulb,
    nightEmissiveIntensity: 1.45
  });
  const matInsulator = makeMat('mat_neon_insulator', 'glass_clear', {
    color: '#D8F2FF',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.42,
    depthWrite: false
  });

  const matMainDecal = makeCanvasDecal('mat_sign_main_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.faceBg;
    ctx2d.fillRect(0, 0, w, h);
    const grad = ctx2d.createRadialGradient(w * 0.5, h * 0.5, 16, w * 0.5, h * 0.5, w * 0.52);
    grad.addColorStop(0, 'rgba(255, 59, 107, 0.28)');
    grad.addColorStop(0.6, 'rgba(0, 229, 255, 0.08)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0.35)');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = neonBHex;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.strokeStyle = neonAHex;
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(28, 28, w - 56, h - 56);

    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillStyle = '#FFE8F0';
    ctx2d.font = 'bold 74px sans-serif';
    ctx2d.fillText('VELVET CLUB', w * 0.5, h * 0.44, w - 110);

    ctx2d.fillStyle = neonBHex;
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('LIVE LOUNGE  •  OPEN LATE', w * 0.5, h * 0.74, w - 120);
  }, {
    width: 512,
    height: 256,
    transparent: false,
    roughness: 0.36,
    metalness: 0.08,
    dayEmissive: neonAHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: neonAHex,
    nightEmissiveIntensity: 0.65,
    nightUseAccent: true
  });

  const matSubDecal = makeCanvasDecal('mat_sign_sub_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.faceBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = neonAHex;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillStyle = '#FFF3D6';
    ctx2d.font = 'bold 44px sans-serif';
    ctx2d.fillText('VIP  •  LIVE SHOW', w * 0.5, h * 0.52, w - 44);
  }, {
    width: 256,
    height: 128,
    transparent: false,
    roughness: 0.36,
    metalness: 0.08,
    dayEmissive: neonBHex,
    dayEmissiveIntensity: 0.12,
    nightEmissive: neonBHex,
    nightEmissiveIntensity: 0.58
  });

  const matWarningDecal = makeCanvasDecal('mat_transformer_warning_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2C12E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1D1F24';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#1D1F24';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('HIGH VOLTAGE', w * 0.5, h * 0.38, w - 28);
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('NEON 12KV', w * 0.5, h * 0.70, w - 28);
  }, {
    width: 192,
    height: 96,
    transparent: false,
    roughness: 0.55,
    metalness: 0.06
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.velvet_magenta;
    const nAHex = rHex(applied.accentColor, p.neonA);
    if (matByName.mat_sign_cabinet) matByName.mat_sign_cabinet.color.set(p.cabinet);
    if (matByName.mat_sign_backing) matByName.mat_sign_backing.color.set(p.backing);
    if (matByName.mat_sign_trim) matByName.mat_sign_trim.color.set(p.trim);
    if (matByName.mat_sign_iron) matByName.mat_sign_iron.color.set(p.iron);
    if (matByName.mat_neon_primary) {
      matByName.mat_neon_primary.color.set(nAHex);
      setDayEmissive(matByName.mat_neon_primary, nAHex, 0.34);
      setNightEmissive(matByName.mat_neon_primary, nAHex, 1.85);
    }
    if (matByName.mat_neon_secondary) {
      matByName.mat_neon_secondary.color.set(p.neonB);
      setDayEmissive(matByName.mat_neon_secondary, p.neonB, 0.28);
      setNightEmissive(matByName.mat_neon_secondary, p.neonB, 1.60);
    }
    if (matByName.mat_marquee_bulb) {
      matByName.mat_marquee_bulb.color.set(p.bulb);
      setDayEmissive(matByName.mat_marquee_bulb, p.bulb, 0.22);
      setNightEmissive(matByName.mat_marquee_bulb, p.bulb, 1.45);
    }
    if (matByName.mat_sign_main_decal) {
      setDayEmissive(matByName.mat_sign_main_decal, nAHex, 0.14);
      setNightEmissive(matByName.mat_sign_main_decal, nAHex, 0.65);
    }
    if (matByName.mat_sign_sub_decal) {
      setDayEmissive(matByName.mat_sign_sub_decal, p.neonB, 0.12);
      setNightEmissive(matByName.mat_sign_sub_decal, p.neonB, 0.58);
    }
  });

  // 1. Primary Recessed Marquee Cabinet & Stepped Outer Chrome/Brass Bezel
  const cabGeo = makeRecessedPanel(L.signW, L.signH, L.cabinetD, L.bezelBorder, L.recessDepth, 0.020 * S, { upAxis: '+z' });
  const cabMesh = markNamedPart(makeMesh('sign_cabinet_shell', cabGeo, matCabinet));
  cabMesh.position.set(0, 0, L.cabCenterZ);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  const bezelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.signW + 0.036 * S, L.signH + 0.036 * S, 0.056 * S, 0.064 * S, 0.044 * S, 0.015 * S,
    { upAxis: '+z', omitBack: true }
  ));
  const bezelMesh = markNamedPart(makeMesh('sign_outer_bezel', bezelGeo, matTrim));
  bezelMesh.position.set(0, 0, L.cabFrontZ - 0.016 * S);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const facePanelGeo = makeRoundedBox(L.innerW, L.innerH, 0.022 * S, 0.006 * S, 1, 2.4);
  const facePanel = markNamedPart(makeMesh('sign_face_backing', facePanelGeo, matBacking));
  facePanel.position.set(0, 0, L.faceBackZ);
  animGroup.add(facePanel);
  facePanelGeo.dispose();

  mountSurfaceDecal('sign_main_decal', facePanel, matMainDecal, [L.innerW * 0.94, L.innerH * 0.90], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Sculpted 3D Neon Glass Tubes, Ceramic Standoffs & Electrode Boots
  const bx = L.innerW * 0.455;
  const by = L.innerH * 0.425;
  const bc = 0.06 * S;
  const borderPts = [
    [-bx + bc, by, L.neonZ],
    [bx - bc, by, L.neonZ],
    [bx, by - bc, L.neonZ],
    [bx, -by + bc, L.neonZ],
    [bx - bc, -by, L.neonZ],
    [-bx + bc, -by, L.neonZ],
    [-bx, -by + bc, L.neonZ],
    [-bx, by - bc, L.neonZ]
  ];
  const neonBorderGeo = makeTaperedTube(borderPts, L.rTube, lodSeg(48, 24), lodSeg(8, 6), { closed: true });
  const neonBorder = markNamedPart(makeMesh('neon_border_loop', neonBorderGeo, matNeonA, false));
  animGroup.add(neonBorder);
  neonBorderGeo.dispose();

  const railHalfW = L.innerW * 0.36;
  const topRailGeo = makeTaperedTube(
    [[-railHalfW, by * 0.62, L.neonZ + 0.008 * S], [0, by * 0.66, L.neonZ + 0.008 * S], [railHalfW, by * 0.62, L.neonZ + 0.008 * S]],
    L.rTube * 0.88, lodSeg(18, 10), lodSeg(8, 6)
  );
  const topRail = markNamedPart(makeMesh('neon_accent_bar_top', topRailGeo, matNeonB, false));
  animGroup.add(topRail);
  topRailGeo.dispose();

  const botRailGeo = makeTaperedTube(
    [[-railHalfW, -by * 0.68, L.neonZ + 0.008 * S], [0, -by * 0.72, L.neonZ + 0.008 * S], [railHalfW, -by * 0.68, L.neonZ + 0.008 * S]],
    L.rTube * 0.88, lodSeg(18, 10), lodSeg(8, 6)
  );
  const botRail = markNamedPart(makeMesh('neon_accent_bar_bot', botRailGeo, matNeonB, false));
  animGroup.add(botRail);
  botRailGeo.dispose();

  // Left & Right Sculpted 3D Neon Art-Deco Diamond Motifs
  const rDia = 0.088 * S;
  const diaX = L.innerW * 0.385;
  for (const [dIdx, sx] of [[1, -1], [2, 1]]) {
    const cx = sx * diaX;
    const diaPts = [
      [cx, rDia * 1.25, L.neonZ + 0.012 * S],
      [cx + rDia * 0.78, 0, L.neonZ + 0.012 * S],
      [cx, -rDia * 1.25, L.neonZ + 0.012 * S],
      [cx - rDia * 0.78, 0, L.neonZ + 0.012 * S]
    ];
    const diaGeo = makeTaperedTube(diaPts, L.rTube * 0.80, lodSeg(16, 10), lodSeg(6, 5), { closed: true });
    animGroup.add(makeMesh(`neon_diamond_emblem_${dIdx}`, diaGeo, matNeonB, false));
    diaGeo.dispose();
  }

  // Ceramic Glass Standoff Insulators anchoring neon tubes into the backing panel
  const standoffCoords = [
    [-bx * 0.65, by], [0, by], [bx * 0.65, by],
    [-bx * 0.65, -by], [0, -by], [bx * 0.65, -by]
  ];
  for (const [si, [px, py]] of standoffCoords.entries()) {
    makeStrutBetween(
      `neon_standoff_${si + 1}`,
      [px, py, L.faceBackZ],
      [px, py, L.neonZ],
      [0.009 * S, 0.007 * S],
      matInsulator,
      { embed: 0.008 * S, radialSeg: 6, shadow: false, parent: animGroup }
    );
  }

  // 3. Marquee Chase Bulbs along Top & Bottom Bezel Rails
  const bulbSocketGeo = makeLatheProfile([
    [0, 0], [L.rBulb * 0.92, 0], [L.rBulb * 0.96, 0.016 * S], [L.rBulb * 0.72, 0.022 * S], [0, 0.022 * S]
  ], lodSeg(10, 6));
  const bulbDomeGeo = makeLatheProfile([
    [0, 0.016 * S], [L.rBulb * 0.72, 0.018 * S], [L.rBulb, 0.036 * S], [L.rBulb * 0.78, 0.056 * S], [0, 0.062 * S]
  ], lodSeg(10, 6));
  const bulbCount = Math.max(5, Math.round(signWidth * 3.2));
  const bulbSpan = L.signW - 0.16 * S;
  const bulbZ = L.cabFrontZ + 0.006 * S;
  for (const [rowTag, ry] of [['top', L.signH * 0.5 - 0.034 * S], ['bot', -L.signH * 0.5 + 0.034 * S]]) {
    for (let i = 0; i < bulbCount; i++) {
      const u = bulbCount > 1 ? i / (bulbCount - 1) - 0.5 : 0;
      const bxPos = u * bulbSpan;
      const sock = makeMesh(`marquee_socket_${rowTag}_${i + 1}`, bulbSocketGeo, matTrim, false);
      sock.rotation.x = Math.PI * 0.5;
      sock.position.set(bxPos, ry, bulbZ);
      animGroup.add(sock);

      const dome = makeMesh(`marquee_bulb_${rowTag}_${i + 1}`, bulbDomeGeo, matBulb, false);
      dome.rotation.x = Math.PI * 0.5;
      dome.position.set(bxPos, ry, bulbZ);
      animGroup.add(dome);
    }
  }
  bulbSocketGeo.dispose();
  bulbDomeGeo.dispose();

  // 4. Top Weather Hood & Cooling Louver Ribs (Top-Down Detail)
  const hoodGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [
      [-L.cabinetD * 0.52, 0],
      [L.cabinetD * 0.62, 0],
      [L.cabinetD * 0.68, -0.026 * S],
      [L.cabinetD * 0.54, 0.044 * S],
      [-L.cabinetD * 0.52, 0.048 * S]
    ],
    L.signW + 0.06 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const hoodMesh = markNamedPart(makeMesh('sign_weather_hood', hoodGeo, matIron));
  hoodMesh.position.set(0, L.signH * 0.5 + 0.008 * S, L.cabCenterZ);
  animGroup.add(hoodMesh);
  hoodGeo.dispose();

  const ventRibGeo = makeRoundedBox(0.28 * S, 0.022 * S, L.cabinetD * 0.66, 0.006 * S, 1, 2.4);
  for (const [vi, vx] of [[1, -L.signW * 0.34], [2, 0], [3, L.signW * 0.34]]) {
    const rib = makeMesh(`sign_top_vent_${vi}`, ventRibGeo, matTrim);
    rib.position.set(vx, L.signH * 0.5 + 0.048 * S, L.cabCenterZ - 0.012 * S);
    animGroup.add(rib);
  }
  ventRibGeo.dispose();

  // 5. Rear Wall-Mount Brackets, Structural Struts, Transformer Box & Conduit (Back-3/4 Detail)
  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, L.signH * 0.78, 0.028 * S, 0.008 * S, 1, 2.8));
  const boltGeo = new THREE.CylinderGeometry(L.rRivet, L.rRivet, 0.018 * S, 6);
  const mountHalfX = L.signW * 0.36;
  for (const [sideTag, sx] of [['l', -1], ['r', 1]]) {
    const fx = sx * mountHalfX;
    const flange = markNamedPart(makeMesh(`wall_flange_${sideTag}`, flangeGeo, matIron));
    flange.position.set(fx, 0, 0.014 * S);
    animGroup.add(flange);

    for (const [bi, byOff] of [[1, L.signH * 0.31], [2, -L.signH * 0.31]]) {
      const bolt = makeMesh(`wall_bolt_${sideTag}_${bi}`, boltGeo, matTrim, false);
      bolt.rotation.x = Math.PI * 0.5;
      bolt.position.set(fx, byOff, 0.030 * S);
      animGroup.add(bolt);
    }

    makeStrutBetween(
      `wall_arm_top_${sideTag}`,
      [fx, L.signH * 0.24, 0.018 * S],
      [fx, L.signH * 0.24, L.cabBackZ + 0.016 * S],
      0.024 * S, matIron, { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      `wall_arm_bot_${sideTag}`,
      [fx, -L.signH * 0.24, 0.018 * S],
      [fx, -L.signH * 0.24, L.cabBackZ + 0.016 * S],
      0.024 * S, matIron, { embed: 0.014 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      `wall_brace_diag_${sideTag}`,
      [fx, -L.signH * 0.22, 0.022 * S],
      [fx, L.signH * 0.20, L.cabBackZ + 0.012 * S],
      0.016 * S, matIron, { embed: 0.014 * S, radialSeg: 6, parent: animGroup }
    );
  }
  flangeGeo.dispose();
  boltGeo.dispose();

  // Rear High-Voltage Transformer Box + Cooling Fins + Warning Decal + Conduit Pipe
  const txW = 0.44 * S;
  const txH = 0.34 * S;
  const txD = 0.14 * S;
  const txGeo = bakeConvexEdgeHighlight(makeRoundedBox(txW, txH, txD, 0.016 * S, 1, 2.6));
  const txBox = markNamedPart(makeMesh('rear_transformer_box', txGeo, matIron));
  txBox.position.set(0, -0.02 * S, L.cabBackZ - txD * 0.46);
  animGroup.add(txBox);
  txGeo.dispose();

  mountSurfaceDecal('rear_warning_decal', txBox, matWarningDecal, [txW * 0.72, txH * 0.46], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const conduitPts = [
    [-txW * 0.45, -0.02 * S, L.cabBackZ - txD * 0.42],
    [-mountHalfX * 0.55, -0.06 * S, L.cabBackZ * 0.52],
    [-mountHalfX * 0.92, -0.08 * S, 0.032 * S],
    [-mountHalfX, -0.08 * S, 0.012 * S]
  ];
  const conduitGeo = makeTaperedTube(conduitPts, L.rConduit, lodSeg(16, 10), lodSeg(8, 6));
  const conduitMesh = markNamedPart(makeMesh('rear_power_conduit', conduitGeo, matTrim));
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  // 6. Structure Module A: Art-Deco Top Crown Crest (`marqueeStyle === 'crown_arrow'`)
  if (L.hasCrown) {
    const cHalfW = L.crownW * 0.5;
    const crownPts = [
      [-cHalfW, 0],
      [-cHalfW * 0.78, L.crownH * 0.52],
      [-cHalfW * 0.42, L.crownH * 0.52],
      [-cHalfW * 0.28, L.crownH],
      [cHalfW * 0.28, L.crownH],
      [cHalfW * 0.42, L.crownH * 0.52],
      [cHalfW * 0.78, L.crownH * 0.52],
      [cHalfW, 0]
    ];
    const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      crownPts, 0.14 * S, 0.014 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 1 }
    ));
    const crownMesh = markNamedPart(makeMesh('sign_top_crown', crownGeo, matCabinet));
    crownMesh.position.set(0, L.signH * 0.5 + 0.032 * S, L.cabCenterZ);
    animGroup.add(crownMesh);
    crownGeo.dispose();

    const crownNeonPts = [
      [-cHalfW * 0.84, L.signH * 0.5 + 0.075 * S, L.cabCenterZ + 0.086 * S],
      [-cHalfW * 0.62, L.signH * 0.5 + L.crownH * 0.52, L.cabCenterZ + 0.086 * S],
      [-cHalfW * 0.22, L.signH * 0.5 + L.crownH * 0.92, L.cabCenterZ + 0.086 * S],
      [cHalfW * 0.22, L.signH * 0.5 + L.crownH * 0.92, L.cabCenterZ + 0.086 * S],
      [cHalfW * 0.62, L.signH * 0.5 + L.crownH * 0.52, L.cabCenterZ + 0.086 * S],
      [cHalfW * 0.84, L.signH * 0.5 + 0.075 * S, L.cabCenterZ + 0.086 * S]
    ];
    const crownNeonGeo = makeTaperedTube(crownNeonPts, L.rTube * 0.92, lodSeg(24, 14), lodSeg(8, 6));
    const crownNeon = markNamedPart(makeMesh('crown_neon_arch', crownNeonGeo, matNeonA, false));
    animGroup.add(crownNeon);
    crownNeonGeo.dispose();

    for (const [rayIdx, rx] of [[1, -0.14 * S], [2, 0], [3, 0.14 * S]]) {
      const topY = L.signH * 0.5 + L.crownH + (rayIdx === 2 ? 0.14 * S : 0.08 * S);
      makeStrutBetween(
        `crown_finial_ray_${rayIdx}`,
        [rx * 0.65, L.signH * 0.5 + L.crownH - 0.02 * S, L.cabCenterZ],
        [rx * 1.45, topY, L.cabCenterZ],
        [0.016 * S, 0.008 * S], matTrim, { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
      );
    }
  }

  // 7. Structure Module B: Suspended Secondary Sub-Banner (`marqueeStyle === 'double_banner'`)
  if (L.hasSubBanner) {
    const subCabGeo = makeRecessedPanel(L.subSignW, L.subSignH, L.subSignD, 0.044 * S, 0.036 * S, 0.012 * S, { upAxis: '+z' });
    const subCab = markNamedPart(makeMesh('sub_banner_cabinet', subCabGeo, matCabinet));
    subCab.position.set(0, L.subSignY, L.cabCenterZ);
    animGroup.add(subCab);
    subCabGeo.dispose();

    const subBackGeo = makeRoundedBox(L.subSignW - 0.095 * S, L.subSignH - 0.095 * S, 0.018 * S, 0.005 * S, 1, 2.4);
    const subBack = makeMesh('sub_banner_backing', subBackGeo, matBacking);
    subBack.position.set(0, L.subSignY, L.cabCenterZ + L.subSignD * 0.5 - 0.028 * S);
    animGroup.add(subBack);
    subBackGeo.dispose();

    mountSurfaceDecal('sub_banner_decal', subBack, matSubDecal, [(L.subSignW - 0.11 * S) * 0.94, (L.subSignH - 0.11 * S) * 0.88], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const subNeonZ = L.cabCenterZ + L.subSignD * 0.5 + 0.012 * S;
    const subTubeGeo = makeTaperedTube(
      [[-L.subSignW * 0.44, L.subSignY - L.subSignH * 0.36, subNeonZ], [L.subSignW * 0.44, L.subSignY - L.subSignH * 0.36, subNeonZ]],
      L.rTube * 0.85, lodSeg(12, 8), lodSeg(6, 5)
    );
    animGroup.add(makeMesh('sub_banner_neon_bar', subTubeGeo, matNeonB, false));
    subTubeGeo.dispose();

    const chainHalfX = L.subSignW * 0.36;
    for (const [cTag, sx] of [['l', -1], ['r', 1]]) {
      makeStrutBetween(
        `sub_banner_hanger_${cTag}`,
        [sx * chainHalfX, -L.signH * 0.5 + 0.01 * S, L.cabCenterZ],
        [sx * chainHalfX, L.subSignY + L.subSignH * 0.5 - 0.01 * S, L.cabCenterZ],
        0.016 * S, matTrim, { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
      );
    }
  }

  // 8. Structure Module C: Cantilevered Asymmetric Side Neon Arrow (`hasSideArrow`)
  if (L.hasSideArrow) {
    const ax0 = L.signW * 0.5 - 0.02 * S;
    const arrowPts = [
      [0, L.arrowH * 0.24],
      [L.arrowLen * 0.56, L.arrowH * 0.24],
      [L.arrowLen * 0.56, L.arrowH * 0.50],
      [L.arrowLen, 0],
      [L.arrowLen * 0.56, -L.arrowH * 0.50],
      [L.arrowLen * 0.56, -L.arrowH * 0.24],
      [0, -L.arrowH * 0.24]
    ];
    const arrowGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      arrowPts, 0.13 * S, 0.012 * S, { axis: 'z', cornerRadius: 0.010 * S, bevelSegments: 1 }
    ));
    const arrowMesh = markNamedPart(makeMesh('side_pointer_arrow', arrowGeo, matCabinet));
    arrowMesh.position.set(ax0, 0.04 * S, L.cabCenterZ);
    animGroup.add(arrowMesh);
    arrowGeo.dispose();

    const aNeonZ = L.cabCenterZ + 0.082 * S;
    const aNeonPts = [
      [ax0 + 0.05 * S, 0.04 * S + L.arrowH * 0.16, aNeonZ],
      [ax0 + L.arrowLen * 0.58, 0.04 * S + L.arrowH * 0.16, aNeonZ],
      [ax0 + L.arrowLen * 0.58, 0.04 * S + L.arrowH * 0.36, aNeonZ],
      [ax0 + L.arrowLen * 0.92, 0.04 * S, aNeonZ],
      [ax0 + L.arrowLen * 0.58, 0.04 * S - L.arrowH * 0.36, aNeonZ],
      [ax0 + L.arrowLen * 0.58, 0.04 * S - L.arrowH * 0.16, aNeonZ],
      [ax0 + 0.05 * S, 0.04 * S - L.arrowH * 0.16, aNeonZ]
    ];
    const aNeonGeo = makeTaperedTube(aNeonPts, L.rTube * 0.85, lodSeg(28, 16), lodSeg(6, 5));
    const aNeon = markNamedPart(makeMesh('side_arrow_neon_tube', aNeonGeo, matNeonB, false));
    animGroup.add(aNeon);
    aNeonGeo.dispose();

    const arrowBulbGeo = new THREE.SphereGeometry(L.rBulb * 0.90, 8, 6);
    for (let bi = 0; bi < 4; bi++) {
      const ab = makeMesh(`side_arrow_bulb_${bi + 1}`, arrowBulbGeo, matBulb, false);
      ab.position.set(ax0 + (0.12 + bi * 0.145) * S, 0.04 * S, aNeonZ + 0.008 * S);
      animGroup.add(ab);
    }
    arrowBulbGeo.dispose();

    makeStrutBetween(
      'side_arrow_brace_top',
      [L.signW * 0.5 - 0.04 * S, L.signH * 0.38, L.cabCenterZ],
      [ax0 + L.arrowLen * 0.42, 0.04 * S + L.arrowH * 0.22, L.cabCenterZ],
      0.015 * S, matIron, { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
    );
    makeStrutBetween(
      'side_arrow_brace_bot',
      [L.signW * 0.5 - 0.04 * S, -L.signH * 0.36, L.cabCenterZ],
      [ax0 + L.arrowLen * 0.42, 0.04 * S - L.arrowH * 0.22, L.cabCenterZ],
      0.015 * S, matIron, { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
    );
  }

  // 9. Sockets & Analytical Physics Collider
  const topStackY = L.signH * 0.5 + (L.hasCrown ? L.crownH + 0.04 * S : 0.06 * S);
  addSocket('wall_mount', animGroup, [0, 0, 0], [0, 0, 0], {
    provides: 'prop_small'
  });
  addSocket('top_stack', animGroup, [0, topStackY, L.cabCenterZ], [0, 0, 0], {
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