// Asset: urban_neon_sign | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Freestanding urban neon marquee sign with recessed lightbox, 3D neon tubes, transformer & hanging sub-sign
export const meta = {
  id: 'urban_neon_sign',
  name: 'Urban Neon Sign',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'light_source', 'urban_signage', 'customizable_colorway'],
  sceneTags: ['urban', 'neon', 'sign', 'signage', 'billboard', 'street', 'cyberpunk', 'night'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of main sign cabinet for small rooftop props or status markers',
    wall_mount: 'Left stanchion side mount for street flyers, small boxes, or attachments'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cyber_cyan',
      options: ['cyber_cyan', 'retro_diner', 'tokyo_alley']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    signHeight: {
      type: 'number',
      group: 'proportion',
      default: 2.65,
      min: 2.20,
      max: 3.50,
      step: 0.10
    },
    hasTopCrown: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasHangingSubSign: {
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
      label: 'Cyber Cyan Marquee',
      values: { colorway: 'cyber_cyan', accentColor: '', signHeight: 2.65, hasTopCrown: true, hasHangingSubSign: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Street Sign',
      values: { colorway: 'retro_diner', accentColor: '', signHeight: 2.20, hasTopCrown: false, hasHangingSubSign: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Tokyo Alley Tower',
      values: { colorway: 'tokyo_alley', accentColor: '', signHeight: 3.40, hasTopCrown: true, hasHangingSubSign: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Neon Glow',
      values: { colorway: 'cyber_cyan', accentColor: '#FF3B6B', signHeight: 2.80, hasTopCrown: true, hasHangingSubSign: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Retro Diner Arrow Sign',
      values: { colorway: 'retro_diner', accentColor: '#FF9E2C', signHeight: 2.50, hasTopCrown: true, hasHangingSubSign: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'street_vending_machine',
    'urban_bus_stop_shelter',
    'cyberpunk_street_lamp',
    'alley_utility_transformer'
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

  const colorway = pick(options.colorway, ['cyber_cyan', 'retro_diner', 'tokyo_alley'], 'cyber_cyan');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const signHeight = clamp(options.signHeight, 2.20, 3.50, 2.65);
  const hasTopCrown = options.hasTopCrown !== undefined ? Boolean(options.hasTopCrown) : true;
  const hasHangingSubSign = options.hasHangingSubSign !== undefined ? Boolean(options.hasHangingSubSign) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, signHeight, hasTopCrown, hasHangingSubSign, nightMode, scale: scaleVal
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
    cyber_cyan: {
      cabinet: '#2C3545', trim: '#526074', steel: '#8B98A8', concrete: '#7A828E',
      neonPrimary: '#00E5FF', neonSecondary: '#FF3B6B', decalBg: '#121926', decalGlow: '#00C8E6',
      headline: 'NEON PLAZA', subline: 'OPEN 24H'
    },
    retro_diner: {
      cabinet: '#9E313E', trim: '#D4A24C', steel: '#B8C4D0', concrete: '#8A847A',
      neonPrimary: '#FF9E2C', neonSecondary: '#00E5FF', decalBg: '#1D1824', decalGlow: '#FF9E2C',
      headline: 'STAR DINER', subline: 'OPEN 24H'
    },
    tokyo_alley: {
      cabinet: '#232834', trim: '#3A414A', steel: '#7D8794', concrete: '#6B727D',
      neonPrimary: '#FF3B6B', neonSecondary: '#FFCA3A', decalBg: '#181422', decalGlow: '#FF3B6B',
      headline: 'NIGHT ARCADE', subline: 'GAME ON'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.cyber_cyan;
  const neonPrimaryHex = resolveHex(accentColor, pal.neonPrimary);
  const neonSecondaryHex = pal.neonSecondary;

  const S = scaleVal;
  const totalH = signHeight * S;
  const plinthW = 1.26 * S;
  const plinthH = 0.24 * S;
  const plinthD = 0.54 * S;
  const collarH = 0.044 * S;
  const postX = 0.44 * S;
  const rPost = 0.044 * S;
  const cabW = 1.38 * S;
  const cabH = 0.80 * S;
  const cabD = 0.26 * S;
  const crownReserveH = hasTopCrown ? 0.40 * S : 0.04 * S;
  const cabTopY = totalH - crownReserveH;
  const cabCenterY = cabTopY - cabH * 0.5;
  const cabBotY = cabTopY - cabH;
  const lowerBraceY = plinthH + collarH + 0.34 * S;
  const boxW = 0.28 * S;
  const boxH = 0.34 * S;
  const boxD = 0.22 * S;
  const boxCenterY = plinthH + collarH + 0.44 * S;
  const subW = 0.72 * S;
  const subH = 0.24 * S;
  const subD = 0.10 * S;
  const subCenterX = -0.10 * S;
  const subCenterY = cabBotY - 0.26 * S;
  const rTube = 0.014 * S;
  const smoothVal = roleProfile.smoothness || 2.4;

  const L = strictLayout({
    S, totalH, plinthW, plinthH, plinthD, collarH, postX, rPost,
    cabW, cabH, cabD, crownReserveH, cabTopY, cabCenterY, cabBotY,
    lowerBraceY, boxW, boxH, boxD, boxCenterY,
    subW, subH, subD, subCenterX, subCenterY, rTube, smoothVal
  });

  const matConcrete = makeMat('mat_sign_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matCabinet = makeMat('mat_sign_cabinet', 'primary_surface', {
    color: pal.cabinet, roughness: 0.46, metalness: 0.26, hdrMetalness: 0.52,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_sign_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.34, metalness: 0.48, hdrMetalness: 0.80,
    weathering: 'subtle'
  });
  const matSteel = makeMat('mat_sign_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
  });
  const matConduit = makeMat('mat_sign_conduit', 'metal_hardware', {
    color: '#2B313B', roughness: 0.72, metalness: 0.12,
    microTexture: true, microKind: 'rubber'
  });
  const matGlass = makeMat('mat_sign_glass', 'glass_clear', {
    color: '#CFEFFF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.22, depthWrite: false,
    side: THREE.FrontSide
  });
  const matNeonPrimary = makeMat('mat_neon_primary', 'emissive_core', {
    color: neonPrimaryHex, roughness: 0.14, metalness: 0.08,
    emissive: neonPrimaryHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
    dayEmissive: neonPrimaryHex, dayEmissiveIntensity: 0.32,
    nightEmissive: neonPrimaryHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matNeonSecondary = makeMat('mat_neon_secondary', 'emissive_core', {
    color: neonSecondaryHex, roughness: 0.14, metalness: 0.08,
    emissive: neonSecondaryHex, emissiveIntensity: nightMode ? 1.50 : 0.28,
    dayEmissive: neonSecondaryHex, dayEmissiveIntensity: 0.28,
    nightEmissive: neonSecondaryHex, nightEmissiveIntensity: 1.50
  });

  const matMarqueeDecal = makeCanvasDecal('mat_sign_marquee_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = neonPrimaryHex;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);
    ctx2d.strokeStyle = neonSecondaryHex;
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(30, 30, w - 60, h - 60);
    ctx2d.fillStyle = 'rgba(255,255,255,0.06)';
    for (let gy = 48; gy < h - 48; gy += 22) {
      ctx2d.fillRect(36, gy, w - 72, 2);
    }
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 58px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.headline, w * 0.5, h * 0.44, w - 96);
    ctx2d.fillStyle = neonPrimaryHex;
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('CITY DISTRICT 09 · EST. 2088', w * 0.5, h * 0.72, w - 110);
  }, {
    width: 512, height: 256, roughness: 0.32, metalness: 0.05,
    transparent: false,
    dayEmissive: pal.decalGlow, dayEmissiveIntensity: 0.14,
    nightEmissive: pal.decalGlow, nightEmissiveIntensity: 0.72,
    nightUseAccent: true
  });

  const matHazardDecal = makeCanvasDecal('mat_sign_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E6B83C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E232B';
    for (let sx = -h; sx < w + h; sx += 36) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, 0);
      ctx2d.lineTo(sx + 18, 0);
      ctx2d.lineTo(sx - 10, 28);
      ctx2d.lineTo(sx - 28, 28);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(10, 34, w - 20, h - 44);
    ctx2d.fillStyle = '#FFCA3A';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HIGH VOLTAGE', w * 0.5, h * 0.52, w - 36);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('440V NEON PSU', w * 0.5, h * 0.78, w - 36);
  }, { width: 256, height: 192, roughness: 0.52, metalness: 0.08 });

  const matSubDecal = makeCanvasDecal('mat_sign_sub_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.decalBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = neonSecondaryHex;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(pal.subline, w * 0.5, h * 0.52, w - 44);
  }, {
    width: 256, height: 128, roughness: 0.30, metalness: 0.05,
    transparent: false,
    dayEmissive: neonSecondaryHex, dayEmissiveIntensity: 0.16,
    nightEmissive: neonSecondaryHex, nightEmissiveIntensity: 0.85
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cyber_cyan;
    const nPrim = rHex(applied.accentColor, p.neonPrimary);
    const nSec = p.neonSecondary;
    if (matByName.mat_sign_concrete) matByName.mat_sign_concrete.color.set(p.concrete);
    if (matByName.mat_sign_cabinet) matByName.mat_sign_cabinet.color.set(p.cabinet);
    if (matByName.mat_sign_trim) matByName.mat_sign_trim.color.set(p.trim);
    if (matByName.mat_sign_steel) matByName.mat_sign_steel.color.set(p.steel);
    if (matByName.mat_neon_primary) {
      matByName.mat_neon_primary.color.set(nPrim);
      setDayEmissive(matByName.mat_neon_primary, nPrim, 0.32);
      setNightEmissive(matByName.mat_neon_primary, nPrim, 1.65);
    }
    if (matByName.mat_neon_secondary) {
      matByName.mat_neon_secondary.color.set(nSec);
      setDayEmissive(matByName.mat_neon_secondary, nSec, 0.28);
      setNightEmissive(matByName.mat_neon_secondary, nSec, 1.50);
    }
    if (matByName.mat_sign_marquee_decal) {
      setDayEmissive(matByName.mat_sign_marquee_decal, nPrim, 0.14);
      setNightEmissive(matByName.mat_sign_marquee_decal, nPrim, 0.72);
    }
    if (matByName.mat_sign_sub_decal) {
      setDayEmissive(matByName.mat_sign_sub_decal, nSec, 0.16);
      setNightEmissive(matByName.mat_sign_sub_decal, nSec, 0.85);
    }
  });

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.026 * S, {
    segments: 2, smoothness: L.smoothVal, taper: 0.94
  }));
  const plinthMesh = markNamedPart(makeMesh('sign_plinth_base', plinthGeo, matConcrete));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW * 0.90, L.collarH, L.plinthD * 0.84, 0.012 * S, {
    segments: 2, smoothness: L.smoothVal
  }));
  const collarMesh = markNamedPart(makeMesh('sign_plinth_collar', collarGeo, matTrim));
  collarMesh.position.set(0, L.plinthH + L.collarH * 0.5, 0);
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.032 * S, 0.20 * S, 0.008 * S, { segments: 1, smoothness: 2.5 }));
  const boltGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.018 * S, 6);
  const collarRingGeo = new THREE.CylinderGeometry(L.rPost * 1.42, L.rPost * 1.48, 0.048 * S, 10);

  const postNodes = [];
  for (const [idx, sx] of [-1, 1].entries()) {
    const sideTag = sx < 0 ? 'l' : 'r';
    const px = sx * L.postX;
    const flange = makeMesh(`sign_flange_${sideTag}`, flangeGeo, matSteel);
    flange.position.set(px, L.plinthH + L.collarH + 0.016 * S, 0);
    animGroup.add(flange);

    for (const bx of [-0.068 * S, 0.068 * S]) {
      for (const bz of [-0.068 * S, 0.068 * S]) {
        const bolt = makeMesh(`sign_flange_bolt_${idx}_${bx > 0 ? 'p' : 'n'}_${bz > 0 ? 'f' : 'b'}`, boltGeo, matTrim);
        bolt.position.set(px + bx, L.plinthH + L.collarH + 0.036 * S, bz);
        animGroup.add(bolt);
      }
    }

    const postMesh = markNamedPart(makeStrutBetween(
      `sign_post_${sideTag}`,
      [px, L.plinthH + 0.02 * S, 0],
      [px, L.cabBotY + 0.06 * S, 0],
      [L.rPost, L.rPost * 0.94],
      matSteel,
      { embed: 0.02 * S, radialSeg: 12, parent: animGroup }
    ));
    postNodes.push(postMesh);

    const upperCollar = makeMesh(`sign_post_collar_${sideTag}`, collarRingGeo, matTrim);
    upperCollar.position.set(px, L.cabBotY - 0.024 * S, 0);
    animGroup.add(upperCollar);

    makeStrutBetween(
      `sign_base_gusset_${sideTag}`,
      [px, L.plinthH + L.collarH + 0.24 * S, 0],
      [px - sx * 0.14 * S, L.plinthH + L.collarH + 0.02 * S, 0],
      0.018 * S,
      matTrim,
      { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
    );
  }
  flangeGeo.dispose();
  boltGeo.dispose();
  collarRingGeo.dispose();

  makeStrutBetween(
    'sign_lower_crossbar',
    [-L.postX, L.lowerBraceY, 0],
    [L.postX, L.lowerBraceY, 0],
    0.022 * S,
    matTrim,
    { embed: 0.024 * S, radialSeg: 10, parent: animGroup }
  );

  const txBoxGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, 0.026 * S, 0.022 * S, 0.010 * S, { face: '-z' });
  const txBoxMesh = markNamedPart(makeMesh('sign_transformer_box', txBoxGeo, matTrim));
  txBoxMesh.position.set(L.postX + 0.04 * S, L.boxCenterY, -0.08 * S);
  animGroup.add(txBoxMesh);
  txBoxGeo.dispose();

  mountSurfaceDecal('sign_transformer_hazard', txBoxMesh, matHazardDecal, [L.boxW * 0.74, L.boxH * 0.62], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    insideRecess: true,
    recessDepth: 0.022 * S,
    parent: animGroup
  });

  const leverGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.085 * S, 0.026 * S, 0.006 * S, { segments: 1, smoothness: 2.5 }));
  const leverMesh = makeMesh('sign_breaker_lever', leverGeo, matSteel);
  leverMesh.position.set(L.postX + 0.04 * S + L.boxW * 0.5 + 0.014 * S, L.boxCenterY + 0.02 * S, -0.08 * S);
  leverMesh.rotation.x = 0.28;
  animGroup.add(leverMesh);
  leverGeo.dispose();

  const statusLedGeo = new THREE.SphereGeometry(0.015 * S, 10, 8);
  const statusLed = makeMesh('sign_psu_status_led', statusLedGeo, matNeonPrimary, false);
  statusLed.position.set(L.postX + 0.04 * S, L.boxCenterY + L.boxH * 0.34, -0.08 * S + L.boxD * 0.5 + 0.006 * S);
  animGroup.add(statusLed);
  statusLedGeo.dispose();

  const conduitPts = [
    [L.postX + 0.04 * S, L.boxCenterY + L.boxH * 0.5 - 0.02 * S, -0.08 * S],
    [L.postX + 0.08 * S, L.boxCenterY + L.boxH * 0.5 + 0.14 * S, -0.11 * S],
    [L.postX + 0.10 * S, (L.boxCenterY + L.cabBotY) * 0.52, -0.09 * S],
    [L.postX + 0.06 * S, L.cabBotY - 0.08 * S, -0.05 * S],
    [L.postX + 0.02 * S, L.cabBotY + 0.03 * S, -0.03 * S]
  ];
  const conduitGeo = makeTaperedTube(conduitPts, 0.017 * S, 18, 8);
  const conduitMesh = markNamedPart(makeMesh('sign_power_conduit', conduitGeo, matConduit));
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  const cabGeo = makeRecessedPanel(L.cabW, L.cabH, L.cabD, 0.072 * S, 0.064 * S, 0.018 * S, { face: '+z' });
  const cabinetMesh = markNamedPart(makeMesh('sign_cabinet_housing', cabGeo, matCabinet));
  cabinetMesh.position.set(0, L.cabCenterY, 0);
  animGroup.add(cabinetMesh);
  cabGeo.dispose();

  const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.04 * S, 0.036 * S, L.cabD + 0.08 * S, 0.010 * S, {
    segments: 2, smoothness: L.smoothVal
  }));
  const hoodMesh = markNamedPart(makeMesh('sign_weather_hood', hoodGeo, matTrim));
  hoodMesh.position.set(0, L.cabTopY + 0.016 * S, 0.028 * S);
  animGroup.add(hoodMesh);
  hoodGeo.dispose();

  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, 0.085 * S, L.cabD + 0.024 * S, 0.012 * S, {
    segments: 1, smoothness: 2.5
  }));
  const rivetGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const cTag = `${sx < 0 ? 'l' : 'r'}_${sy < 0 ? 'b' : 't'}`;
      const corner = makeMesh(`sign_cab_corner_${cTag}`, cornerGeo, matSteel);
      corner.position.set(sx * (L.cabW * 0.5 - 0.026 * S), L.cabCenterY + sy * (L.cabH * 0.5 - 0.026 * S), 0);
      animGroup.add(corner);

      const rivetF = makeMesh(`sign_cab_rivet_f_${cTag}`, rivetGeo, matTrim);
      rivetF.position.set(sx * (L.cabW * 0.5 - 0.024 * S), L.cabCenterY + sy * (L.cabH * 0.5 - 0.024 * S), L.cabD * 0.5 + 0.014 * S);
      animGroup.add(rivetF);

      const rivetB = makeMesh(`sign_cab_rivet_b_${cTag}`, rivetGeo, matTrim);
      rivetB.position.set(sx * (L.cabW * 0.5 - 0.024 * S), L.cabCenterY + sy * (L.cabH * 0.5 - 0.024 * S), -L.cabD * 0.5 - 0.014 * S);
      animGroup.add(rivetB);
    }
  }
  cornerGeo.dispose();
  rivetGeo.dispose();

  const rearHatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.72, L.cabH * 0.68, 0.024 * S, 0.008 * S, {
    segments: 1, smoothness: 2.5
  }));
  const rearHatch = markNamedPart(makeMesh('sign_rear_access_hatch', rearHatchGeo, matTrim));
  rearHatch.position.set(0, L.cabCenterY, -L.cabD * 0.5 - 0.010 * S);
  animGroup.add(rearHatch);
  rearHatchGeo.dispose();

  const louverGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW * 0.52, 0.026 * S, 0.020 * S, 0.005 * S, {
    segments: 1, smoothness: 2.5
  }));
  for (const [li, lyOff] of [-0.14 * S, 0, 0.14 * S].entries()) {
    const louver = makeMesh(`sign_rear_louver_${li + 1}`, louverGeo, matSteel);
    louver.position.set(0, L.cabCenterY + lyOff, -L.cabD * 0.5 - 0.024 * S);
    louver.rotation.x = 0.25;
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const innerW = L.cabW - 0.16 * S;
  const innerH = L.cabH - 0.16 * S;
  const backplateZ = L.cabD * 0.5 - 0.056 * S;
  const backplateGeo = makeRoundedBox(innerW, innerH, 0.014 * S, 0.004 * S, { segments: 1, smoothness: 2.5 });
  const backplateMesh = markNamedPart(makeMesh('sign_display_backplate', backplateGeo, matConduit));
  backplateMesh.position.set(0, L.cabCenterY, backplateZ);
  animGroup.add(backplateMesh);
  backplateGeo.dispose();

  mountSurfaceDecal('sign_marquee_graphic', backplateMesh, matMarqueeDecal, [innerW * 0.94, innerH * 0.92], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const tubeZ = L.cabD * 0.5 - 0.026 * S;
  const ringHW = innerW * 0.455;
  const ringHH = innerH * 0.435;
  const borderPts = [
    [-ringHW, L.cabCenterY + ringHH, tubeZ],
    [ringHW, L.cabCenterY + ringHH, tubeZ],
    [ringHW, L.cabCenterY - ringHH, tubeZ],
    [-ringHW, L.cabCenterY - ringHH, tubeZ]
  ];
  const borderTubeGeo = makeTaperedTube(borderPts, L.rTube, 36, 8, { closed: true });
  const borderTube = markNamedPart(makeMesh('sign_neon_border_tube', borderTubeGeo, matNeonPrimary, false));
  animGroup.add(borderTube);
  borderTubeGeo.dispose();

  const barPtsTop = [
    [-ringHW * 0.72, L.cabCenterY + ringHH * 0.66, tubeZ],
    [ringHW * 0.42, L.cabCenterY + ringHH * 0.66, tubeZ]
  ];
  const barPtsBot = [
    [-ringHW * 0.72, L.cabCenterY - ringHH * 0.66, tubeZ],
    [ringHW * 0.42, L.cabCenterY - ringHH * 0.66, tubeZ]
  ];
  const barTopGeo = makeTaperedTube(barPtsTop, L.rTube * 0.85, 10, 8);
  const barBotGeo = makeTaperedTube(barPtsBot, L.rTube * 0.85, 10, 8);
  animGroup.add(makeMesh('sign_neon_bar_top', barTopGeo, matNeonSecondary, false));
  animGroup.add(makeMesh('sign_neon_bar_bot', barBotGeo, matNeonSecondary, false));
  barTopGeo.dispose();
  barBotGeo.dispose();

  const boltPts = [
    [ringHW * 0.64, L.cabCenterY + ringHH * 0.62, tubeZ],
    [ringHW * 0.50, L.cabCenterY + ringHH * 0.08, tubeZ],
    [ringHW * 0.70, L.cabCenterY + ringHH * 0.02, tubeZ],
    [ringHW * 0.54, L.cabCenterY - ringHH * 0.62, tubeZ]
  ];
  const boltTubeGeo = makeTaperedTube(boltPts, L.rTube * 0.92, 16, 8);
  const boltTube = markNamedPart(makeMesh('sign_neon_bolt_accent', boltTubeGeo, matNeonSecondary, false));
  animGroup.add(boltTube);
  boltTubeGeo.dispose();

  const standoffCoords = [
    [-ringHW, L.cabCenterY + ringHH],
    [ringHW, L.cabCenterY + ringHH],
    [ringHW, L.cabCenterY - ringHH],
    [-ringHW, L.cabCenterY - ringHH],
    [ringHW * 0.58, L.cabCenterY + ringHH * 0.34],
    [ringHW * 0.58, L.cabCenterY - ringHH * 0.34]
  ];
  for (const [si, [sxPos, syPos]] of standoffCoords.entries()) {
    makeStrutBetween(
      `sign_neon_standoff_${si + 1}`,
      [sxPos, syPos, backplateZ],
      [sxPos, syPos, tubeZ],
      0.007 * S,
      matConduit,
      { embed: 0.006 * S, radialSeg: 6, parent: animGroup }
    );
  }

  const glassGeo = makeRoundedBox(innerW + 0.012 * S, innerH + 0.012 * S, 0.008 * S, 0.002 * S, { segments: 1, smoothness: 2.5 });
  const glassMesh = markNamedPart(makeMesh('sign_front_glass', glassGeo, matGlass, false));
  glassMesh.position.set(0, L.cabCenterY, L.cabD * 0.5 - 0.008 * S);
  animGroup.add(glassMesh);
  glassGeo.dispose();

  if (hasTopCrown) {
    const crownX = -0.14 * S;
    const crownBaseY = L.cabTopY + 0.032 * S;
    const crownShape = [
      [-0.44 * S, 0],
      [0.24 * S, 0],
      [0.42 * S, 0.14 * S],
      [0.22 * S, 0.28 * S],
      [-0.32 * S, 0.26 * S],
      [-0.46 * S, 0.12 * S]
    ];
    const crownGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(crownShape, 0.076 * S, 0.012 * S, {
      axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2
    }));
    const crownMesh = markNamedPart(makeMesh('sign_top_arrow_crown', crownGeo, matCabinet));
    crownMesh.position.set(crownX, crownBaseY + 0.04 * S, 0);
    animGroup.add(crownMesh);
    crownGeo.dispose();

    for (const [bi, bxOff] of [-0.26 * S, 0.12 * S].entries()) {
      makeStrutBetween(
        `sign_crown_mount_${bi + 1}`,
        [crownX + bxOff, L.cabTopY + 0.01 * S, 0],
        [crownX + bxOff, crownBaseY + 0.07 * S, 0],
        0.020 * S,
        matSteel,
        { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
      );
    }

    const crownNeonPts = [
      [crownX - 0.34 * S, crownBaseY + 0.18 * S, 0.048 * S],
      [crownX + 0.22 * S, crownBaseY + 0.18 * S, 0.048 * S],
      [crownX + 0.34 * S, crownBaseY + 0.18 * S, 0.048 * S]
    ];
    const crownNeonGeo = makeTaperedTube(crownNeonPts, L.rTube * 0.9, 12, 8);
    animGroup.add(makeMesh('sign_crown_neon_tube', crownNeonGeo, matNeonSecondary, false));
    crownNeonGeo.dispose();

    const bulbGeo = new THREE.SphereGeometry(0.024 * S, 10, 8);
    for (const [bIdx, bx] of [-0.24 * S, -0.02 * S, 0.18 * S].entries()) {
      const bulb = makeMesh(`sign_crown_bulb_${bIdx + 1}`, bulbGeo, matNeonPrimary, false);
      bulb.position.set(crownX + bx, crownBaseY + 0.18 * S, 0.052 * S);
      animGroup.add(bulb);
    }
    bulbGeo.dispose();

    const antX = 0.46 * S;
    makeStrutBetween(
      'sign_top_antenna_mast',
      [antX, L.cabTopY + 0.01 * S, -0.02 * S],
      [antX, L.cabTopY + 0.36 * S, -0.02 * S],
      [0.014 * S, 0.007 * S],
      matSteel,
      { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );
    const beaconGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
    const beacon = makeMesh('sign_antenna_beacon', beaconGeo, matNeonSecondary, false);
    beacon.position.set(antX, L.cabTopY + 0.37 * S, -0.02 * S);
    animGroup.add(beacon);
    beaconGeo.dispose();
  }

  if (hasHangingSubSign) {
    const subGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.subW, L.subH, L.subD, 0.014 * S, {
      segments: 2, smoothness: L.smoothVal
    }));
    const subMesh = markNamedPart(makeMesh('sign_hanging_sub_blade', subGeo, matCabinet));
    subMesh.position.set(L.subCenterX, L.subCenterY, 0);
    animGroup.add(subMesh);
    subGeo.dispose();

    mountSurfaceDecal('sign_sub_decal_front', subMesh, matSubDecal, [L.subW * 0.86, L.subH * 0.76], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
    mountSurfaceDecal('sign_sub_decal_back', subMesh, matSubDecal, [L.subW * 0.86, L.subH * 0.76], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const chainRingGeo = new THREE.TorusGeometry(0.020 * S, 0.006 * S, 6, 12);
    for (const [ci, cxOff] of [-L.subW * 0.34, L.subW * 0.34].entries()) {
      const hx = L.subCenterX + cxOff;
      makeStrutBetween(
        `sign_sub_hanger_${ci + 1}`,
        [hx, L.cabBotY + 0.015 * S, 0],
        [hx, L.subCenterY + L.subH * 0.5 - 0.015 * S, 0],
        0.010 * S,
        matSteel,
        { embed: 0.018 * S, radialSeg: 8, parent: animGroup }
      );
      const ringTop = makeMesh(`sign_sub_ring_top_${ci + 1}`, chainRingGeo, matTrim);
      ringTop.position.set(hx, L.cabBotY - 0.025 * S, 0);
      animGroup.add(ringTop);

      const ringBot = makeMesh(`sign_sub_ring_bot_${ci + 1}`, chainRingGeo, matTrim);
      ringBot.position.set(hx, L.subCenterY + L.subH * 0.5 + 0.022 * S, 0);
      animGroup.add(ringBot);
    }
    chainRingGeo.dispose();

    const subNeonGeo = makeTaperedTube([
      [L.subCenterX - L.subW * 0.42, L.subCenterY - L.subH * 0.5 - 0.012 * S, L.subD * 0.32],
      [L.subCenterX + L.subW * 0.42, L.subCenterY - L.subH * 0.5 - 0.012 * S, L.subD * 0.32]
    ], L.rTube * 0.78, 12, 8);
    animGroup.add(makeMesh('sign_sub_neon_bar', subNeonGeo, matNeonPrimary, false));
    subNeonGeo.dispose();
  }

  addSocket('top_stack', animGroup, [0, L.cabTopY + 0.036 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('wall_mount', animGroup, [-L.postX - L.rPost - 0.01 * S, L.boxCenterY, 0], [0, -Math.PI / 2, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(plinthMesh, {
    name: 'col_sign_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(postNodes, {
    name: 'col_sign_posts',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(cabinetMesh, {
    name: 'col_sign_cabinet',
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