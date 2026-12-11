// Asset: laboratory_hazard_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | RigClass: static_diorama | Stylized Industrial Lab Hazard Stanchion
// Includes recessed hazard display, 512px canvas warning signage, optional strobe beacon cage & sub-placard

export const meta = {
  id: 'laboratory_hazard_sign',
  name: 'Laboratory Hazard Sign',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'hazard_signage', 'emissive_beacon', 'customizable_colorway'],
  sceneTags: ['laboratory', 'hazard', 'sign', 'biohazard', 'industrial', 'sci-fi', 'warning'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown of sign frame or beacon cap for status markers or sensor attachments',
    front_entry: 'Floor-level front approach anchor facing +Z in front of the weighted base',
    slot_1: 'Front display center for holographic alerts or warning VFX overlays'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'biohazard_amber',
      options: ['biohazard_amber', 'radiation_cobalt', 'chemical_crimson']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    signHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.4,
      min: 1.8,
      max: 3.0,
      step: 0.1
    },
    hasBeaconLight: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSubPlacard: {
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
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Biohazard Amber Stanchion',
      values: {
        colorway: 'biohazard_amber',
        accentColor: '',
        signHeight: 2.4,
        hasBeaconLight: true,
        hasSubPlacard: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Minimal Lab Post',
      values: {
        colorway: 'radiation_cobalt',
        accentColor: '',
        signHeight: 1.8,
        hasBeaconLight: false,
        hasSubPlacard: false,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Tall Containment Pylon',
      values: {
        colorway: 'chemical_crimson',
        accentColor: '',
        signHeight: 3.0,
        hasBeaconLight: true,
        hasSubPlacard: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Lockdown Alert Beacon',
      values: {
        colorway: 'biohazard_amber',
        accentColor: '#FF9E2C',
        signHeight: 2.5,
        hasBeaconLight: true,
        hasSubPlacard: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Cleanroom Cobalt Beacon',
      values: {
        colorway: 'radiation_cobalt',
        accentColor: '#00E5FF',
        signHeight: 2.2,
        hasBeaconLight: true,
        hasSubPlacard: false,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'laboratory_containment_drum',
    'wall_mounted_emergency_shower',
    'laboratory_decontamination_gate',
    'portable_radiation_scanner'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeFaceted,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['biohazard_amber', 'radiation_cobalt', 'chemical_crimson'], 'biohazard_amber');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const signHeight = clamp(options.signHeight, 1.8, 3.0, 2.4);
  const hasBeaconLight = options.hasBeaconLight !== undefined ? Boolean(options.hasBeaconLight) : true;
  const hasSubPlacard = options.hasSubPlacard !== undefined ? Boolean(options.hasSubPlacard) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, signHeight, hasBeaconLight, hasSubPlacard, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    biohazard_amber: {
      housing: '#E6A822',
      frame: '#3A414A',
      plinth: '#2E333B',
      steel: '#B8C4D0',
      emissive: '#FF9E2C',
      decalBg: '#F4C430',
      decalHeader: '#1F2329',
      decalAccent: '#1F2329',
      bannerText: 'BIOHAZARD',
      subCode: 'BSL-3 CONTAINMENT'
    },
    radiation_cobalt: {
      housing: '#2F6FD6',
      frame: '#363E4A',
      plinth: '#292F38',
      steel: '#C4D0DC',
      emissive: '#00E5FF',
      decalBg: '#E6F0FA',
      decalHeader: '#1A3A6E',
      decalAccent: '#1A3A6E',
      bannerText: 'RADIATION',
      subCode: 'SECTOR 04 · LAB ZONE'
    },
    chemical_crimson: {
      housing: '#C93B4B',
      frame: '#383C44',
      plinth: '#2B2E35',
      steel: '#B4C0CC',
      emissive: '#FF3B6B',
      decalBg: '#FFF4E6',
      decalHeader: '#9E1B2B',
      decalAccent: '#9E1B2B',
      bannerText: 'CORROSIVE',
      subCode: 'HAZMAT LEVEL 4'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.biohazard_amber;
  const glowHex = resolveHex(accentColor, pal.emissive);

  const S = scaleVal;
  const totalH = signHeight * S;
  const padH = 0.065 * S;
  const rPad = 0.36 * S;
  const plinthW = 0.48 * S;
  const plinthH = 0.14 * S;
  const plinthD = 0.42 * S;
  const rMast = 0.056 * S;
  const boardW = 0.78 * S;
  const boardH = 0.74 * S;
  const boardD = 0.11 * S;
  const beaconTotalH = hasBeaconLight ? 0.28 * S : 0;
  const boardTopY = totalH - beaconTotalH;
  const boardCenterY = boardTopY - boardH * 0.5;
  const boardBotY = boardTopY - boardH;
  const boardZ = 0.03 * S;
  const subW = 0.58 * S;
  const subH = 0.24 * S;
  const subD = 0.068 * S;
  const subCenterY = Math.max(padH + plinthH + 0.34 * S, boardBotY - 0.24 * S);
  const rDome = 0.082 * S;
  const rBolt = 0.022 * S;
  const topSocketY = hasBeaconLight ? boardTopY + 0.26 * S : boardTopY + 0.02 * S;

  const L = strictLayout({
    S, totalH, padH, rPad, plinthW, plinthH, plinthD, rMast,
    boardW, boardH, boardD, beaconTotalH, boardTopY, boardCenterY,
    boardBotY, boardZ, subW, subH, subD, subCenterY, rDome, rBolt,
    topSocketY
  });

  const smoothVal = roleProfile.smoothness || 2.4;
  const matHousing = makeMat('mat_sign_housing', 'primary_surface', {
    color: pal.housing,
    roughness: 0.44,
    metalness: 0.08,
    microTexture: true,
    microKind: 'panel_lines',
    weathering: 'subtle'
  });
  const matFrame = makeMat('mat_sign_frame', 'secondary_trim', {
    color: pal.frame,
    roughness: 0.58,
    metalness: 0.22,
    microTexture: true,
    microKind: 'metal',
    weathering: 'subtle'
  });
  const matPlinth = makeMat('mat_sign_plinth', 'stone_mineral', {
    color: pal.plinth,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber',
    weathering: 'subtle'
  });
  const matSteel = makeMat('mat_sign_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal'
  });
  const matGlass = makeMat('mat_beacon_glass', 'glass_clear', {
    color: glowHex,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.46,
    depthWrite: false,
    side: THREE.FrontSide,
    renderOrder: 4
  });
  const matEmissive = makeMat('mat_sign_emissive', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.15,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matHazardDecal = makeCanvasDecal('mat_sign_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.fillRect(0, 0, w, h);

    // Outer hazard chevron stripe border
    ctx2d.save();
    ctx2d.lineWidth = 22;
    ctx2d.strokeStyle = '#1E2228';
    ctx2d.strokeRect(11, 11, w - 22, h - 22);
    ctx2d.strokeStyle = pal.housing;
    ctx2d.setLineDash([28, 24]);
    ctx2d.strokeRect(11, 11, w - 22, h - 22);
    ctx2d.restore();

    // Inner dark framing rule
    ctx2d.strokeStyle = '#1E2228';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(30, 30, w - 60, h - 60);

    // Top danger header bar
    ctx2d.fillStyle = pal.decalHeader;
    ctx2d.fillRect(36, 36, w - 72, 86);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DANGER', w * 0.5, 80, w - 108);

    // Central warning triangle
    const cx = w * 0.5;
    const cy = h * 0.54;
    const triR = 122;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - triR);
    ctx2d.lineTo(cx + triR * 0.96, cy + triR * 0.72);
    ctx2d.lineTo(cx - triR * 0.96, cy + triR * 0.72);
    ctx2d.closePath();
    ctx2d.fillStyle = '#FFD13B';
    ctx2d.fill();
    ctx2d.lineWidth = 14;
    ctx2d.lineJoin = 'round';
    ctx2d.strokeStyle = pal.decalAccent;
    ctx2d.stroke();

    // Trefoil biohazard / lab hazard glyph inside triangle
    const gx = cx;
    const gy = cy + 16;
    ctx2d.fillStyle = pal.decalAccent;
    ctx2d.strokeStyle = pal.decalAccent;
    ctx2d.lineWidth = 10;
    for (let i = 0; i < 3; i++) {
      const a = -Math.PI * 0.5 + (i * Math.PI * 2) / 3;
      const ox = gx + Math.cos(a) * 28;
      const oy = gy + Math.sin(a) * 28;
      ctx2d.beginPath();
      ctx2d.arc(ox, oy, 26, 0, Math.PI * 2);
      ctx2d.stroke();
    }
    ctx2d.beginPath();
    ctx2d.arc(gx, gy, 15, 0, Math.PI * 2);
    ctx2d.fillStyle = '#FFD13B';
    ctx2d.fill();
    ctx2d.beginPath();
    ctx2d.arc(gx, gy, 8, 0, Math.PI * 2);
    ctx2d.fillStyle = pal.decalAccent;
    ctx2d.fill();

    // Footer label band
    ctx2d.fillStyle = pal.decalHeader;
    ctx2d.fillRect(36, h - 108, w - 72, 72);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText(pal.bannerText, w * 0.5, h - 82, w - 104);
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillStyle = '#FFD13B';
    ctx2d.fillText(pal.subCode, w * 0.5, h - 50, w - 104);
  }, {
    width: 512,
    height: 512,
    roughness: 0.36,
    metalness: 0.08,
    transparent: false,
    dayEmissive: '#000000',
    dayEmissiveIntensity: 0.0,
    nightEmissive: '#FFE8B8',
    nightEmissiveIntensity: 0.34
  });

  const matSubDecal = makeCanvasDecal('mat_sign_sub_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.housing;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('AUTHORIZED PERSONNEL', w * 0.5, h * 0.36, w - 48);
    ctx2d.fillStyle = pal.housing;
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('PPE & RESPIRATOR REQUIRED', w * 0.5, h * 0.68, w - 48);
  }, {
    width: 512,
    height: 192,
    roughness: 0.42,
    metalness: 0.06,
    transparent: false,
    dayEmissive: '#000000',
    dayEmissiveIntensity: 0.0,
    nightEmissive: '#FFF0C8',
    nightEmissiveIntensity: 0.22
  });

  const matRearSpecDecal = makeCanvasDecal('mat_sign_rear_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B313A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B8C4D0';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('LAB SAFETY UNIT', w * 0.5, h * 0.36, w - 36);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('INSPECTION ID · LAB-04', w * 0.5, h * 0.68, w - 36);
  }, {
    width: 256,
    height: 128,
    roughness: 0.46,
    metalness: 0.18,
    transparent: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.biohazard_amber;
    const gHex = rHex(applied.accentColor, p.emissive);
    if (matByName.mat_sign_housing) matByName.mat_sign_housing.color.set(p.housing);
    if (matByName.mat_sign_frame) matByName.mat_sign_frame.color.set(p.frame);
    if (matByName.mat_sign_plinth) matByName.mat_sign_plinth.color.set(p.plinth);
    if (matByName.mat_sign_steel) matByName.mat_sign_steel.color.set(p.steel);
    if (matByName.mat_beacon_glass) matByName.mat_beacon_glass.color.set(gHex);
    if (matByName.mat_sign_emissive) {
      matByName.mat_sign_emissive.color.set(gHex);
      setDayEmissive(matByName.mat_sign_emissive, gHex, 0.22);
      setNightEmissive(matByName.mat_sign_emissive, gHex, 1.45);
    }
    if (matByName.mat_sign_hazard_decal) {
      setDayEmissive(matByName.mat_sign_hazard_decal, '#000000', 0.0);
      setNightEmissive(matByName.mat_sign_hazard_decal, '#FFE8B8', 0.34);
    }
    if (matByName.mat_sign_sub_decal) {
      setDayEmissive(matByName.mat_sign_sub_decal, '#000000', 0.0);
      setNightEmissive(matByName.mat_sign_sub_decal, '#FFF0C8', 0.22);
    }
  });

  // 1. Primary Base Assembly (Weighted Octagonal Pad + Tapered Plinth + Corner Bolts + Bumpers)
  const octPts = [];
  for (let i = 0; i < 8; i++) {
    const ang = (i * Math.PI) / 4 + Math.PI / 8;
    octPts.push([Math.cos(ang) * L.rPad, Math.sin(ang) * L.rPad]);
  }
  const padGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(octPts, L.padH, 0.012 * S, {
    axis: 'y',
    cornerRadius: 0.025 * S,
    bevelSegments: 2
  }));
  const padMesh = markNamedPart(makeMesh('sign_base_pad', padGeo, matPlinth));
  padMesh.position.set(0, L.padH * 0.5, 0);
  animGroup.add(padMesh);
  padGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.022 * S, 2, smoothVal, 0.84));
  const plinthMesh = markNamedPart(makeMesh('sign_base_plinth', plinthGeo, matFrame));
  plinthMesh.position.set(0, L.padH + L.plinthH * 0.5 - 0.014 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const bumperGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.72, 0.046 * S, 0.036 * S, 0.010 * S, 2, smoothVal));
  for (const [bName, sz] of [['sign_base_bumper_f', 1], ['sign_base_bumper_b', -1]]) {
    const bumper = makeMesh(bName, bumperGeo, matHousing);
    bumper.position.set(0, L.padH + 0.042 * S, sz * (L.plinthD * 0.5 + 0.004 * S));
    animGroup.add(bumper);
  }
  bumperGeo.dispose();

  const boltGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rBolt * 1.25, 0],
    [L.rBolt * 1.25, 0.010 * S],
    [L.rBolt, 0.012 * S],
    [L.rBolt, 0.028 * S],
    [L.rBolt * 0.72, 0.034 * S],
    [0, 0.034 * S]
  ], 6));
  const boltOff = L.rPad * 0.68;
  for (const [idx, bx, bz] of [
    [1, boltOff, boltOff],
    [2, -boltOff, boltOff],
    [3, boltOff, -boltOff],
    [4, -boltOff, -boltOff]
  ]) {
    const bolt = makeMesh(`sign_base_bolt_${idx}`, boltGeo, matSteel);
    bolt.position.set(bx, L.padH - 0.008 * S, bz);
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // 2. Central Mast, Base Collar & Gusset Braces
  const collarY = L.padH + L.plinthH - 0.028 * S;
  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rMast * 2.15, 0],
    [L.rMast * 2.15, 0.032 * S],
    [L.rMast * 1.65, 0.048 * S],
    [L.rMast * 1.45, 0.105 * S],
    [L.rMast * 1.12, 0.118 * S],
    [0, 0.118 * S]
  ], 16));
  const collarMesh = markNamedPart(makeMesh('sign_post_collar', collarGeo, matSteel));
  collarMesh.position.set(0, collarY, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const mastTopY = L.boardTopY - 0.04 * S;
  const mastBaseY = L.padH;
  const mastH = mastTopY - mastBaseY;
  const mastGeo = makeLatheProfile([
    [0, 0],
    [L.rMast * 1.06, 0],
    [L.rMast * 1.06, mastH * 0.42],
    [L.rMast * 1.24, mastH * 0.43],
    [L.rMast * 1.24, mastH * 0.47],
    [L.rMast, mastH * 0.48],
    [L.rMast, mastH],
    [0, mastH]
  ], 16);
  const mastMesh = markNamedPart(makeMesh('sign_mast', mastGeo, matSteel));
  mastMesh.position.set(0, mastBaseY, 0);
  animGroup.add(mastMesh);
  mastGeo.dispose();

  const gussetPts = [
    [0, 0],
    [0.14 * S, 0],
    [0.02 * S, 0.16 * S],
    [0, 0.16 * S]
  ];
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(gussetPts, 0.026 * S, 0.005 * S, {
    axis: 'z',
    cornerRadius: 0.006 * S,
    bevelSegments: 1
  }));
  for (const [gName, sx] of [['sign_gusset_l', 1], ['sign_gusset_r', -1]]) {
    const gusset = makeMesh(gName, gussetGeo, matFrame);
    gusset.position.set(sx * (L.rMast * 0.85), collarY + 0.015 * S, 0);
    if (sx < 0) gusset.rotation.y = Math.PI;
    animGroup.add(gusset);
  }
  gussetGeo.dispose();

  // 3. Hero Hazard Sign Board (Recessed Front Bay + Outer Shroud + Corner Bumpers + Rear Spine)
  const frameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
    L.boardW, L.boardH, L.boardD,
    0.048 * S, 0.028 * S, 0.014 * S,
    { upAxis: '+z' }
  ));
  const frameMesh = markNamedPart(makeMesh('sign_board_frame', frameGeo, matFrame));
  frameMesh.position.set(0, L.boardCenterY, L.boardZ);
  animGroup.add(frameMesh);
  frameGeo.dispose();

  const backingGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.boardW + 0.036 * S,
    L.boardH + 0.036 * S,
    L.boardD - 0.024 * S,
    0.026 * S,
    2,
    smoothVal
  ));
  const backingMesh = markNamedPart(makeMesh('sign_board_backing', backingGeo, matHousing));
  backingMesh.position.set(0, L.boardCenterY, L.boardZ - 0.018 * S);
  animGroup.add(backingMesh);
  backingGeo.dispose();

  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.088 * S, L.boardD + 0.016 * S, 0.016 * S, 2, smoothVal));
  let cIdx = 0;
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      cIdx++;
      const corner = makeMesh(`sign_corner_guard_${cIdx}`, cornerGeo, matSteel);
      corner.position.set(
        sx * (L.boardW * 0.5 - 0.012 * S),
        L.boardCenterY + sy * (L.boardH * 0.5 - 0.012 * S),
        L.boardZ - 0.006 * S
      );
      animGroup.add(corner);
    }
  }
  cornerGeo.dispose();

  const ledGeo = makeRoundedBox(0.022 * S, L.boardH * 0.56, 0.026 * S, 0.008 * S, 2, 2.2);
  for (const [lName, sx] of [['sign_led_strip_l', 1], ['sign_led_strip_r', -1]]) {
    const led = makeMesh(lName, ledGeo, matEmissive, false);
    led.position.set(sx * (L.boardW * 0.5 + 0.018 * S), L.boardCenterY, L.boardZ - 0.014 * S);
    animGroup.add(led);
  }
  ledGeo.dispose();

  // Rear mounting spine, twin clamps & bolts (back_34 industrial detail)
  const spineGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.15 * S, L.boardH * 0.84, 0.068 * S, 0.012 * S, 2, smoothVal));
  const spineMesh = markNamedPart(makeMesh('sign_rear_spine', spineGeo, matFrame));
  spineMesh.position.set(0, L.boardCenterY, L.boardZ - L.boardD * 0.5 - 0.028 * S);
  animGroup.add(spineMesh);
  spineGeo.dispose();

  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.056 * S, 0.11 * S, 0.012 * S, 2, smoothVal));
  const rearBoltGeo = new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.026 * S, 6);
  for (const [clName, cyOff] of [['sign_clamp_top', L.boardH * 0.24], ['sign_clamp_bot', -L.boardH * 0.24]]) {
    const clampMesh = makeMesh(clName, clampGeo, matSteel);
    clampMesh.position.set(0, L.boardCenterY + cyOff, -0.022 * S);
    animGroup.add(clampMesh);
    for (const [bSide, sx] of [['l', 1], ['r', -1]]) {
      const rb = makeMesh(`${clName}_bolt_${bSide}`, rearBoltGeo, matFrame);
      rb.rotation.x = Math.PI * 0.5;
      rb.position.set(sx * 0.088 * S, L.boardCenterY + cyOff, -0.080 * S);
      animGroup.add(rb);
    }
  }
  clampGeo.dispose();
  rearBoltGeo.dispose();

  // Mount Front Hero Hazard Decal (inside recessed front bay) & Rear Inspection Plate Decal
  mountSurfaceDecal('sign_front_hazard_decal', frameMesh, matHazardDecal, [L.boardW - 0.106 * S, L.boardH - 0.106 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.028 * S,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  mountSurfaceDecal('sign_rear_spec_decal', backingMesh, matRearSpecDecal, [0.24 * S, 0.12 * S], {
    face: '-z',
    offsetUV: [0.20 * S, -0.18 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 4. Optional Top Laboratory Strobe Beacon & Protective Wire Guard Cage
  if (hasBeaconLight) {
    const bBaseY = L.boardTopY - 0.014 * S;
    const bCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rDome * 1.48, 0],
      [L.rDome * 1.48, 0.028 * S],
      [L.rDome * 1.24, 0.042 * S],
      [L.rDome * 1.18, 0.072 * S],
      [0, 0.072 * S]
    ], 16));
    const bCollar = markNamedPart(makeMesh('beacon_collar', bCollarGeo, matFrame));
    bCollar.position.set(0, bBaseY, L.boardZ - 0.012 * S);
    animGroup.add(bCollar);
    bCollarGeo.dispose();

    const bZ = L.boardZ - 0.012 * S;
    const domeBaseY = bBaseY + 0.068 * S;
    const domeH = 0.165 * S;

    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rDome * 0.56, 1)));
    const beaconCore = markNamedPart(makeMesh('beacon_core', coreGeo, matEmissive, false));
    beaconCore.position.set(0, domeBaseY + domeH * 0.44, bZ);
    animGroup.add(beaconCore);
    coreGeo.dispose();

    const domeGeo = makeLatheProfile([
      [0, 0],
      [L.rDome, 0],
      [L.rDome, domeH * 0.56],
      [L.rDome * 0.88, domeH * 0.82],
      [L.rDome * 0.54, domeH * 0.96],
      [0, domeH]
    ], 18);
    const beaconDome = markNamedPart(makeMesh('beacon_dome', domeGeo, matGlass, false));
    beaconDome.position.set(0, domeBaseY, bZ);
    beaconDome.renderOrder = 4;
    animGroup.add(beaconDome);
    domeGeo.dispose();

    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0],
      [L.rDome * 0.72, 0],
      [L.rDome * 0.68, 0.022 * S],
      [L.rDome * 0.44, 0.036 * S],
      [0, 0.036 * S]
    ], 14));
    const beaconCap = makeMesh('beacon_cap', capGeo, matSteel);
    beaconCap.position.set(0, domeBaseY + domeH - 0.010 * S, bZ);
    animGroup.add(beaconCap);
    capGeo.dispose();

    const rGuardBot = L.rDome * 1.24;
    const rGuardTop = L.rDome * 0.66;
    for (let i = 0; i < 4; i++) {
      const ang = (i * Math.PI) / 2 + Math.PI / 4;
      const pA = [Math.cos(ang) * rGuardBot, bBaseY + 0.056 * S, bZ + Math.sin(ang) * rGuardBot];
      const pB = [Math.cos(ang) * rGuardTop, domeBaseY + domeH + 0.008 * S, bZ + Math.sin(ang) * rGuardTop];
      makeStrutBetween(`beacon_guard_${i + 1}`, pA, pB, 0.009 * S, matSteel, {
        embed: 0.012 * S,
        radialSeg: 8,
        parent: animGroup
      });
    }

    const guardRingGeo = new THREE.TorusGeometry(L.rDome * 1.12, 0.0085 * S, 8, 18);
    const guardRing = makeMesh('beacon_guard_ring', guardRingGeo, matSteel);
    guardRing.rotation.x = Math.PI * 0.5;
    guardRing.position.set(0, domeBaseY + domeH * 0.52, bZ);
    animGroup.add(guardRing);
    guardRingGeo.dispose();
  }

  // 5. Optional Lower Sub-Placard & Asymmetric Side Conduit Junction Box
  if (hasSubPlacard) {
    const subFrameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
      L.subW, L.subH, L.subD,
      0.026 * S, 0.016 * S, 0.009 * S,
      { upAxis: '+z' }
    ));
    const subFrame = markNamedPart(makeMesh('sub_placard_frame', subFrameGeo, matFrame));
    subFrame.position.set(0, L.subCenterY, L.boardZ + 0.012 * S);
    animGroup.add(subFrame);
    subFrameGeo.dispose();

    for (const [bName, sx] of [['sub_placard_bracket_l', 1], ['sub_placard_bracket_r', -1]]) {
      makeStrutBetween(
        bName,
        [sx * 0.025 * S, L.subCenterY, 0],
        [sx * (L.subW * 0.28), L.subCenterY, L.boardZ - 0.004 * S],
        0.014 * S,
        matSteel,
        { embed: 0.016 * S, radialSeg: 8, parent: animGroup }
      );
    }

    mountSurfaceDecal('sub_placard_decal', subFrame, matSubDecal, [L.subW - 0.058 * S, L.subH - 0.058 * S], {
      face: '+z',
      insideRecess: true,
      recessDepth: 0.016 * S,
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    // Asymmetric side junction/power box on -X flank of mast
    const boxY = L.padH + L.plinthH + 0.44 * S;
    const boxX = -(L.rMast + 0.072 * S);
    const jBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.12 * S, 0.18 * S, 0.11 * S, 0.014 * S, 2, smoothVal));
    const jBox = markNamedPart(makeMesh('conduit_junction_box', jBoxGeo, matFrame));
    jBox.position.set(boxX, boxY, -0.01 * S);
    animGroup.add(jBox);
    jBoxGeo.dispose();

    const jLedGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
    const jLed = makeMesh('conduit_status_led', jLedGeo, matEmissive, false);
    jLed.position.set(boxX - 0.018 * S, boxY + 0.042 * S, 0.048 * S);
    animGroup.add(jLed);
    jLedGeo.dispose();

    const conduitPts = [
      [-L.rMast * 1.45, L.padH + L.plinthH * 0.5, -0.02 * S],
      [boxX - 0.01 * S, L.padH + L.plinthH + 0.16 * S, -0.02 * S],
      [boxX, boxY - 0.07 * S, -0.01 * S]
    ];
    const conduitGeo = makeTaperedTube(conduitPts, 0.014 * S, 12, 8);
    const conduitMesh = makeMesh('conduit_cable_lower', conduitGeo, matSteel);
    animGroup.add(conduitMesh);
    conduitGeo.dispose();

    const upperConduitPts = [
      [boxX, boxY + 0.07 * S, -0.01 * S],
      [boxX * 0.72, L.boardBotY - 0.08 * S, -0.03 * S],
      [-0.08 * S, L.boardCenterY - L.boardH * 0.25, L.boardZ - L.boardD * 0.5]
    ];
    const upperConduitGeo = makeTaperedTube(upperConduitPts, 0.013 * S, 14, 8);
    const upperConduitMesh = makeMesh('conduit_cable_upper', upperConduitGeo, matSteel);
    animGroup.add(upperConduitMesh);
    upperConduitGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.topSocketY, L.boardZ - 0.012 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, 0, L.rPad + 0.12 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [0, L.boardCenterY, L.boardZ + L.boardD * 0.5 + 0.02 * S], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addCollider({
    name: 'col_sign_base',
    type: 'box',
    parentNode: animGroup,
    center: [0, (L.padH + L.plinthH) * 0.5, 0],
    halfExtents: [L.rPad, (L.padH + L.plinthH) * 0.5, L.rPad],
    layer: 'prop'
  });
  addCollider({
    name: 'col_sign_upper',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.padH + L.plinthH + (L.totalH - L.padH - L.plinthH) * 0.5, L.boardZ * 0.5],
    halfExtents: [L.boardW * 0.54, (L.totalH - L.padH - L.plinthH) * 0.5, Math.max(L.boardD, 0.16 * S)],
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