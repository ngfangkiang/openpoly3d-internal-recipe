// Asset: cyberpunk_ramen_neon_billboard | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop (luminaire_signage) | Rig: static_diorama + core_pivot holo emitter
// Silhouettes: Concrete plinth + twin steel stanchions + recessed cyber ramen screen + cantilevered neon blade + 3D holographic ramen bowl

export const meta = {
  id: 'cyberpunk_ramen_neon_billboard',
  name: 'Holographic Cyberpunk Ramen Neon Billboard',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'illuminated_signage', 'holographic_projector', 'customizable_colorway'],
  sceneTags: ['cyberpunk', 'ramen', 'neon', 'billboard', 'hologram', 'signage', 'scifi', 'street'],
  region: ['east_asia'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top maintenance deck center for stacking roof drones, antennas, or status beacons',
    slot_1: 'Right-flank utility rail mount for auxiliary junction boxes or street sensors',
    front_entry: 'Front curb base anchor for street clutter, menus, or ground VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'neo_tokyo',
      options: ['neo_tokyo', 'shinjuku_amber', 'acid_jade']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    billboardHeight: {
      type: 'number',
      group: 'proportion',
      default: 3.2,
      min: 2.6,
      max: 4.0,
      step: 0.2
    },
    hasHoloProjector: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSideNeonBlade: {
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
      label: 'Neo-Tokyo Ramen Hero',
      values: { colorway: 'neo_tokyo', accentColor: '', billboardHeight: 3.2, hasHoloProjector: true, hasSideNeonBlade: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Alley Sign',
      values: { colorway: 'shinjuku_amber', accentColor: '', billboardHeight: 2.6, hasHoloProjector: false, hasSideNeonBlade: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Plaza Tower Sign',
      values: { colorway: 'neo_tokyo', accentColor: '#FF3B6B', billboardHeight: 4.0, hasHoloProjector: true, hasSideNeonBlade: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Neon Glow',
      values: { colorway: 'neo_tokyo', accentColor: '#00E5FF', billboardHeight: 3.4, hasHoloProjector: true, hasSideNeonBlade: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Jade Blade Street Sign',
      values: { colorway: 'acid_jade', accentColor: '#FF9E2C', billboardHeight: 3.0, hasHoloProjector: false, hasSideNeonBlade: true, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'cyberpunk_ramen_vending_machine',
    'neon_street_lantern_post',
    'cyberpunk_noodle_stool',
    'holo_alley_traffic_bollard'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['neo_tokyo', 'shinjuku_amber', 'acid_jade'], 'neo_tokyo');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const billboardHeight = clamp(options.billboardHeight, 2.6, 4.0, 3.2);
  const hasHoloProjector = options.hasHoloProjector !== undefined ? Boolean(options.hasHoloProjector) : true;
  const hasSideNeonBlade = options.hasSideNeonBlade !== undefined ? Boolean(options.hasSideNeonBlade) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, billboardHeight, hasHoloProjector, hasSideNeonBlade, nightMode, scale: scaleVal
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
    neo_tokyo: {
      chassis: '#2A303E',
      steel: '#4C5668',
      concrete: '#58606E',
      copper: '#D49A48',
      neonPrimary: '#FF3B6B',
      neonSecondary: '#00E5FF',
      holoWarm: '#FF9E2C',
      screenBg: '#120C24'
    },
    shinjuku_amber: {
      chassis: '#302A28',
      steel: '#5A524C',
      concrete: '#645E58',
      copper: '#E0A84B',
      neonPrimary: '#FF6B2B',
      neonSecondary: '#FFD147',
      holoWarm: '#FF3B6B',
      screenBg: '#1E110A'
    },
    acid_jade: {
      chassis: '#223134',
      steel: '#445C60',
      concrete: '#526064',
      copper: '#C9A452',
      neonPrimary: '#00E696',
      neonSecondary: '#00E5FF',
      holoWarm: '#FF9E2C',
      screenBg: '#0A1E1C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.neo_tokyo;
  const secondaryHex = resolveHex(accentColor, pal.neonSecondary);

  const S = scaleVal;
  const totalH = billboardHeight * S;
  const plinthW = 1.92 * S;
  const plinthH = 0.24 * S;
  const plinthD = 0.76 * S;
  const boardW = 2.04 * S;
  const boardH = 1.24 * S;
  const boardD = 0.26 * S;
  const frameBorder = 0.085 * S;
  const screenRecess = 0.055 * S;
  const holoReserve = hasHoloProjector ? 0.86 * S : 0.16 * S;
  const boardTopY = Math.max(plinthH + 0.75 * S + boardH, totalH - holoReserve);
  const boardBotY = boardTopY - boardH;
  const boardCenterY = boardBotY + boardH * 0.5;
  const pylonSpanX = boardW * 0.34;
  const pylonW = 0.13 * S;
  const pylonD = 0.15 * S;
  const roofTopY = boardTopY + 0.05 * S;
  const holoDishY = roofTopY;
  const holoCenterY = roofTopY + 0.44 * S;
  const sideBladeW = 0.34 * S;
  const sideBladeH = boardH * 1.12;
  const sideBladeD = 0.12 * S;
  const sideBladeX = boardW * 0.5 + 0.14 * S + sideBladeW * 0.5;
  const smoothness = clamp(roleProfile.smoothness, 2.2, 2.65, 2.45);

  const L = strictLayout({
    S, totalH, plinthW, plinthH, plinthD,
    boardW, boardH, boardD, frameBorder, screenRecess,
    boardTopY, boardBotY, boardCenterY, pylonSpanX, pylonW, pylonD,
    roofTopY, holoDishY, holoCenterY,
    sideBladeW, sideBladeH, sideBladeD, sideBladeX,
    smoothness, hasHoloProjector, hasSideNeonBlade
  });

  const matConcrete = makeMat('mat_billboard_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone'
  });
  const matChassis = makeMat('mat_billboard_chassis', 'primary_surface', {
    color: pal.chassis, roughness: 0.44, metalness: 0.42, hdrMetalness: 0.76,
    microTexture: true, microKind: 'panel_lines'
  });
  const matSteel = makeMat('mat_billboard_steel', 'secondary_trim', {
    color: pal.steel, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86
  });
  const matCopper = makeMat('mat_billboard_copper', 'metal_hardware', {
    color: pal.copper, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matGlass = makeMat('mat_billboard_glass', 'glass_clear', {
    color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.22, depthWrite: false
  });
  const matNeonPrimary = makeMat('mat_neon_primary', 'emissive_core', {
    color: pal.neonPrimary, roughness: 0.14, metalness: 0.08,
    emissive: pal.neonPrimary, emissiveIntensity: nightMode ? 1.65 : 0.48,
    dayEmissive: pal.neonPrimary, dayEmissiveIntensity: 0.48,
    nightEmissive: pal.neonPrimary, nightEmissiveIntensity: 1.65
  });
  const matNeonSecondary = makeMat('mat_neon_secondary', 'emissive_core', {
    color: secondaryHex, roughness: 0.14, metalness: 0.08,
    emissive: secondaryHex, emissiveIntensity: nightMode ? 1.55 : 0.44,
    dayEmissive: secondaryHex, dayEmissiveIntensity: 0.44,
    nightEmissive: secondaryHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matHoloBowl = makeMat('mat_holo_bowl', 'emissive_core', {
    color: secondaryHex, roughness: 0.12, metalness: 0.10,
    transparent: true, opacity: 0.72, depthWrite: false,
    emissive: secondaryHex, emissiveIntensity: nightMode ? 1.48 : 0.46,
    dayEmissive: secondaryHex, dayEmissiveIntensity: 0.46,
    nightEmissive: secondaryHex, nightEmissiveIntensity: 1.48,
    nightUseAccent: true
  });
  const matHoloWarm = makeMat('mat_holo_warm', 'emissive_core', {
    color: pal.holoWarm, roughness: 0.14, metalness: 0.08,
    transparent: true, opacity: 0.78, depthWrite: false,
    emissive: pal.holoWarm, emissiveIntensity: nightMode ? 1.42 : 0.42,
    dayEmissive: pal.holoWarm, dayEmissiveIntensity: 0.42,
    nightEmissive: pal.holoWarm, nightEmissiveIntensity: 1.42
  });
  const matHoloBeam = makeMat('mat_holo_beam', 'glass_clear', {
    color: secondaryHex, roughness: 0.16, metalness: 0.05,
    transparent: true, opacity: 0.20, depthWrite: false,
    emissive: secondaryHex, emissiveIntensity: nightMode ? 1.05 : 0.30,
    dayEmissive: secondaryHex, dayEmissiveIntensity: 0.30,
    nightEmissive: secondaryHex, nightEmissiveIntensity: 1.05,
    nightUseAccent: true
  });

  const matScreenDecal = makeCanvasDecal('mat_ramen_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.screenBg;
    ctx2d.fillRect(0, 0, w, h);

    // Subtle cyber grid
    ctx2d.strokeStyle = 'rgba(0, 229, 255, 0.16)';
    ctx2d.lineWidth = 2;
    for (let gx = 0; gx <= w; gx += 32) {
      ctx2d.beginPath(); ctx2d.moveTo(gx, 0); ctx2d.lineTo(gx, h); ctx2d.stroke();
    }
    for (let gy = 0; gy <= h; gy += 32) {
      ctx2d.beginPath(); ctx2d.moveTo(0, gy); ctx2d.lineTo(w, gy); ctx2d.stroke();
    }

    // Neon inner border
    ctx2d.strokeStyle = pal.neonPrimary;
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.strokeStyle = secondaryHex;
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(22, 22, w - 44, h - 44);

    // Stylized glowing ramen bowl emblem on left third
    const bx = w * 0.24;
    const by = h * 0.62;
    ctx2d.fillStyle = pal.neonPrimary;
    ctx2d.beginPath();
    ctx2d.arc(bx, by, 56, 0, Math.PI, false);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(bx - 52, by - 8, 104, 12);

    // Chopsticks & steam waves
    ctx2d.strokeStyle = pal.holoWarm;
    ctx2d.lineWidth = 6;
    ctx2d.beginPath(); ctx2d.moveTo(bx - 12, by - 12); ctx2d.lineTo(bx + 54, by - 76); ctx2d.stroke();
    ctx2d.beginPath(); ctx2d.moveTo(bx + 6, by - 12); ctx2d.lineTo(bx + 62, by - 60); ctx2d.stroke();

    ctx2d.strokeStyle = secondaryHex;
    ctx2d.lineWidth = 4;
    for (const sx of [-28, -4, 20]) {
      ctx2d.beginPath();
      ctx2d.moveTo(bx + sx, by - 20);
      ctx2d.bezierCurveTo(bx + sx - 10, by - 42, bx + sx + 10, by - 58, bx + sx, by - 80);
      ctx2d.stroke();
    }

    // Typography on right two-thirds (always pass maxWidth!)
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillStyle = secondaryHex;
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.fillText('CYBER RAMEN', w * 0.44, h * 0.34, w * 0.50);

    ctx2d.fillStyle = pal.neonPrimary;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('NEO-NOODLE 24H', w * 0.44, h * 0.58, w * 0.50);

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('SECT-09 // HOT BROTH & HOLO-BAR', w * 0.44, h * 0.78, w * 0.50);
  }, {
    width: 512, height: 256,
    transparent: false,
    roughness: 0.24, metalness: 0.08,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.15 : 0.38,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.38,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.15
  });

  const matSideDecal = makeCanvasDecal('mat_side_blade_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.screenBg;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = secondaryHex;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);

    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    const letters = ['R', 'A', 'M', 'E', 'N'];
    ctx2d.font = 'bold 64px sans-serif';
    for (let i = 0; i < letters.length; i++) {
      ctx2d.fillStyle = i % 2 === 0 ? pal.neonPrimary : secondaryHex;
      ctx2d.fillText(letters[i], w * 0.5, 68 + i * 78, w - 36);
    }
    ctx2d.fillStyle = pal.holoWarm;
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('24H', w * 0.5, h - 42, w - 36);
  }, {
    width: 160, height: 512,
    transparent: false,
    roughness: 0.24, metalness: 0.08,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.10 : 0.36,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.36,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.10
  });

  const matHazardDecal = makeCanvasDecal('mat_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#242830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#E6A82E';
    for (let x = -h; x < w + h; x += 40) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, h);
      ctx2d.lineTo(x + 20, h);
      ctx2d.lineTo(x + 20 + h, 0);
      ctx2d.lineTo(x + h, 0);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#181B22';
    ctx2d.fillRect(w * 0.16, h * 0.18, w * 0.68, h * 0.64);
    ctx2d.strokeStyle = '#E6A82E';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(w * 0.16, h * 0.18, w * 0.68, h * 0.64);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.fillText('HIGH VOLTAGE', w * 0.5, h * 0.5, w * 0.60);
  }, { width: 256, height: 80, transparent: false, roughness: 0.56, metalness: 0.06 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.neo_tokyo;
    const sHex = rHex(applied.accentColor, p.neonSecondary);
    if (matByName.mat_billboard_concrete) matByName.mat_billboard_concrete.color.set(p.concrete);
    if (matByName.mat_billboard_chassis) matByName.mat_billboard_chassis.color.set(p.chassis);
    if (matByName.mat_billboard_steel) matByName.mat_billboard_steel.color.set(p.steel);
    if (matByName.mat_billboard_copper) matByName.mat_billboard_copper.color.set(p.copper);
    if (matByName.mat_neon_primary) {
      matByName.mat_neon_primary.color.set(p.neonPrimary);
      setDayEmissive(matByName.mat_neon_primary, p.neonPrimary, 0.48);
      setNightEmissive(matByName.mat_neon_primary, p.neonPrimary, 1.65);
    }
    if (matByName.mat_neon_secondary) {
      matByName.mat_neon_secondary.color.set(sHex);
      setDayEmissive(matByName.mat_neon_secondary, sHex, 0.44);
      setNightEmissive(matByName.mat_neon_secondary, sHex, 1.55);
    }
    if (matByName.mat_holo_bowl) {
      matByName.mat_holo_bowl.color.set(sHex);
      setDayEmissive(matByName.mat_holo_bowl, sHex, 0.46);
      setNightEmissive(matByName.mat_holo_bowl, sHex, 1.48);
    }
    if (matByName.mat_holo_warm) {
      matByName.mat_holo_warm.color.set(p.holoWarm);
      setDayEmissive(matByName.mat_holo_warm, p.holoWarm, 0.42);
      setNightEmissive(matByName.mat_holo_warm, p.holoWarm, 1.42);
    }
    if (matByName.mat_holo_beam) {
      matByName.mat_holo_beam.color.set(sHex);
      setDayEmissive(matByName.mat_holo_beam, sHex, 0.30);
      setNightEmissive(matByName.mat_holo_beam, sHex, 1.05);
    }
    if (matByName.mat_ramen_screen_decal) {
      setDayEmissive(matByName.mat_ramen_screen_decal, '#FFFFFF', 0.38);
      setNightEmissive(matByName.mat_ramen_screen_decal, '#FFFFFF', 1.15);
    }
    if (matByName.mat_side_blade_decal) {
      setDayEmissive(matByName.mat_side_blade_decal, '#FFFFFF', 0.36);
      setNightEmissive(matByName.mat_side_blade_decal, '#FFFFFF', 1.10);
    }
  });

  // 1. Heavy Concrete Curb Plinth & Bolted Footings
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.024 * S, 2, L.smoothness, 0.94));
  const plinthMesh = markNamedPart(makeMesh('billboard_plinth', plinthGeo, matConcrete));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  mountSurfaceDecal('plinth_front_hazard', plinthMesh, matHazardDecal, [L.plinthW * 0.56, L.plinthH * 0.52], {
    face: '+z',
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW * 1.95, 0.045 * S, L.pylonD * 1.95, 0.010 * S, 1, 2.8));
  const pylonGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW, L.boardBotY - L.plinthH + 0.08 * S, L.pylonD, 0.016 * S, 2, L.smoothness));
  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.pylonW * 1.38, 0.075 * S, L.pylonD * 1.38, 0.012 * S, 1, 2.8));
  const rRivet = 0.014 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  const pylonMeshes = [plinthMesh];
  for (const [sTag, sx] of [['l', 1], ['r', -1]]) {
    const px = sx * L.pylonSpanX;
    const flange = makeMesh(`pylon_flange_${sTag}`, flangeGeo, matSteel);
    flange.position.set(px, L.plinthH + 0.016 * S, 0);
    animGroup.add(flange);

    const pylon = markNamedPart(makeMesh(`support_pylon_${sTag}`, pylonGeo, matChassis));
    pylon.position.set(px, L.plinthH + (L.boardBotY - L.plinthH) * 0.5 + 0.02 * S, 0);
    animGroup.add(pylon);
    pylonMeshes.push(pylon);

    const collar = makeMesh(`pylon_top_collar_${sTag}`, collarGeo, matSteel);
    collar.position.set(px, L.boardBotY - 0.025 * S, 0);
    animGroup.add(collar);

    for (const rx of [-1, 1]) {
      for (const rz of [-1, 1]) {
        const bolt = makeMesh(`flange_bolt_${sTag}_${rx > 0 ? 'p' : 'n'}_${rz > 0 ? 'f' : 'b'}`, rivetGeo, matCopper);
        bolt.position.set(px + rx * L.pylonW * 0.72, L.plinthH + 0.040 * S, rz * L.pylonD * 0.72);
        animGroup.add(bolt);
      }
    }
  }
  flangeGeo.dispose(); pylonGeo.dispose(); collarGeo.dispose(); rivetGeo.dispose();

  // Structural X-Bracing Truss & Cyber Power Junction Box
  const trussLowY = L.plinthH + 0.14 * S;
  const trussHighY = L.boardBotY - 0.12 * S;
  const rTruss = 0.020 * S;
  makeStrutBetween('pylon_brace_a', [-L.pylonSpanX, trussLowY, -0.025 * S], [L.pylonSpanX, trussHighY, -0.025 * S], rTruss, matSteel, { embed: 0.02 * S, parent: animGroup });
  makeStrutBetween('pylon_brace_b', [L.pylonSpanX, trussLowY, 0.025 * S], [-L.pylonSpanX, trussHighY, 0.025 * S], rTruss, matSteel, { embed: 0.02 * S, parent: animGroup });

  const powerW = 0.56 * S;
  const powerH = Math.min(0.46 * S, (L.boardBotY - L.plinthH) * 0.62);
  const powerD = 0.34 * S;
  const powerGeo = bakeConvexEdgeHighlight(makeRecessedPanel(powerW, powerH, powerD, 0.04 * S, 0.024 * S, 0.012 * S, { face: '+z' }));
  const powerBox = markNamedPart(makeMesh('power_transformer_box', powerGeo, matSteel));
  powerBox.position.set(-L.pylonSpanX * 0.32, L.plinthH + powerH * 0.5 - 0.01 * S, -0.02 * S);
  animGroup.add(powerBox);
  powerGeo.dispose();

  const statusLedGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
  const statusLed = makeMesh('power_status_led', statusLedGeo, matNeonSecondary, false);
  statusLed.position.set(-L.pylonSpanX * 0.32 + powerW * 0.24, L.plinthH + powerH * 0.68, powerD * 0.5 - 0.028 * S);
  animGroup.add(statusLed);
  statusLedGeo.dispose();

  const powerCableGeo = makeTaperedTube([
    [-L.pylonSpanX * 0.32, L.plinthH + powerH * 0.85, -powerD * 0.38],
    [-L.pylonSpanX * 0.38, L.plinthH + powerH + 0.14 * S, -powerD * 0.52],
    [-L.pylonSpanX * 0.22, L.boardBotY - 0.08 * S, -L.boardD * 0.42],
    [-L.pylonSpanX * 0.18, L.boardCenterY - 0.14 * S, -L.boardD * 0.46]
  ], 0.024 * S, 16, 8);
  const powerCable = markNamedPart(makeMesh('rear_power_conduit', powerCableGeo, matCopper));
  animGroup.add(powerCable);
  powerCableGeo.dispose();

  // 2. Main Recessed Billboard Chassis & Full-Bleed Display
  const chassisGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.boardW, L.boardH, L.boardD, L.frameBorder, L.screenRecess, 0.018 * S, { face: '+z' }));
  const boardChassis = markNamedPart(makeMesh('billboard_chassis', chassisGeo, matChassis));
  boardChassis.position.set(0, L.boardCenterY, 0);
  animGroup.add(boardChassis);
  chassisGeo.dispose();

  const screenW = L.boardW - L.frameBorder * 2.08;
  const screenH = L.boardH - L.frameBorder * 2.08;
  mountSurfaceDecal('billboard_main_screen', boardChassis, matScreenDecal, [screenW, screenH], {
    face: '+z',
    insideRecess: true,
    recessDepth: L.screenRecess,
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // Protective Front Glass Pane (proud of screen decal, recessed inside bezel)
  const glassGeo = makeRoundedBox(screenW, screenH, 0.012 * S, 0.004 * S, 1, 2.5);
  const glassPane = markNamedPart(makeMesh('billboard_front_glass', glassGeo, matGlass, false));
  glassPane.position.set(0, L.boardCenterY, L.boardD * 0.5 - L.screenRecess * 0.24);
  animGroup.add(glassPane);
  glassGeo.dispose();

  // Sculpted 3D Neon Framing Tubes & Standoff Clips
  const rNeon = 0.018 * S;
  const neonZ = L.boardD * 0.5 + 0.024 * S;
  const neonTopGeo = makeTaperedTube([
    [-L.boardW * 0.46, L.boardTopY - 0.036 * S, neonZ],
    [0, L.boardTopY - 0.036 * S, neonZ],
    [L.boardW * 0.46, L.boardTopY - 0.036 * S, neonZ]
  ], rNeon, 12, 8);
  const neonTop = markNamedPart(makeMesh('neon_bar_top', neonTopGeo, matNeonPrimary, false));
  animGroup.add(neonTop);
  neonTopGeo.dispose();

  const neonBotGeo = makeTaperedTube([
    [-L.boardW * 0.46, L.boardBotY + 0.036 * S, neonZ],
    [0, L.boardBotY + 0.036 * S, neonZ],
    [L.boardW * 0.46, L.boardBotY + 0.036 * S, neonZ]
  ], rNeon, 12, 8);
  const neonBot = markNamedPart(makeMesh('neon_bar_bottom', neonBotGeo, matNeonSecondary, false));
  animGroup.add(neonBot);
  neonBotGeo.dispose();

  for (const [nIdx, nx] of [[1, -L.boardW * 0.34], [2, L.boardW * 0.34]]) {
    makeStrutBetween(`neon_clip_top_${nIdx}`, [nx, L.boardTopY - 0.036 * S, L.boardD * 0.44], [nx, L.boardTopY - 0.036 * S, neonZ], 0.009 * S, matSteel, { embed: 0.008 * S, parent: animGroup });
    makeStrutBetween(`neon_clip_bot_${nIdx}`, [nx, L.boardBotY + 0.036 * S, L.boardD * 0.44], [nx, L.boardBotY + 0.036 * S, neonZ], 0.009 * S, matSteel, { embed: 0.008 * S, parent: animGroup });
  }

  // Top Canopy Visor Hood & Twin Down-Firing Spotlight Pods
  const visorGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.08 * S, 0.04 * S],
    [0.34 * S, -0.02 * S],
    [0.32 * S, -0.065 * S],
    [-0.08 * S, -0.02 * S]
  ], L.boardW * 0.96, 0.010 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }));
  const visorHood = markNamedPart(makeMesh('billboard_visor_hood', visorGeo, matSteel));
  visorHood.position.set(0, L.boardTopY + 0.015 * S, L.boardD * 0.34);
  animGroup.add(visorHood);
  visorGeo.dispose();

  const spotGeo = makeLatheProfile([
    [0, -0.045 * S], [0.032 * S, -0.045 * S], [0.048 * S, 0.035 * S], [0.042 * S, 0.045 * S], [0, 0.045 * S]
  ], 10);
  const spotLensGeo = new THREE.SphereGeometry(0.034 * S, 8, 6);
  for (const [sTag, sx] of [['l', 0.30], ['r', -0.30]]) {
    const spotX = sx * L.boardW;
    const spotY = L.boardTopY - 0.035 * S;
    const spotZ = L.boardD * 0.5 + 0.18 * S;
    makeStrutBetween(`spot_arm_${sTag}`, [spotX, L.boardTopY + 0.01 * S, L.boardD * 0.46], [spotX, spotY + 0.02 * S, spotZ], 0.012 * S, matSteel, { embed: 0.012 * S, parent: animGroup });
    const spot = makeMesh(`spotlight_pod_${sTag}`, spotGeo, matChassis);
    spot.position.set(spotX, spotY, spotZ);
    spot.rotation.x = Math.PI * 0.68;
    animGroup.add(spot);

    const lens = makeMesh(`spotlight_lens_${sTag}`, spotLensGeo, matNeonSecondary, false);
    lens.position.set(spotX, spotY - 0.024 * S, spotZ - 0.018 * S);
    animGroup.add(lens);
  }
  spotGeo.dispose(); spotLensGeo.dispose();

  // 3. Back-3/4 Polish: Rear Service Hatch, Ribs, Cooling Unit & Comms Antenna
  const backHatchGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.boardW * 0.52, L.boardH * 0.58, 0.045 * S, 0.04 * S, 0.02 * S, 0.01 * S, { face: '-z' }));
  const backHatch = markNamedPart(makeMesh('rear_service_hatch', backHatchGeo, matSteel));
  backHatch.position.set(0, L.boardCenterY, -L.boardD * 0.5 - 0.014 * S);
  animGroup.add(backHatch);
  backHatchGeo.dispose();

  mountSurfaceDecal('rear_hazard_decal', backHatch, matHazardDecal, [L.boardW * 0.34, L.boardH * 0.14], {
    face: '-z',
    insideRecess: true,
    recessDepth: 0.02 * S,
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  const rearRibGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.055 * S, L.boardH * 0.86, 0.042 * S, 0.008 * S, 1, 2.8));
  for (const [rIdx, rx] of [[1, -L.boardW * 0.38], [2, L.boardW * 0.38]]) {
    const rib = makeMesh(`rear_stiffener_rib_${rIdx}`, rearRibGeo, matSteel);
    rib.position.set(rx, L.boardCenterY, -L.boardD * 0.5 - 0.012 * S);
    animGroup.add(rib);
  }
  rearRibGeo.dispose();

  // Right-flank (-X) Asymmetric Cyberpunk Cooling Vent & Whip Antenna
  const acW = 0.16 * S;
  const acH = 0.44 * S;
  const acD = 0.24 * S;
  const acGeo = bakeConvexEdgeHighlight(makeRecessedPanel(acW, acH, acD, 0.032 * S, 0.032 * S, 0.010 * S, { upAxis: '-x' }));
  const acUnit = markNamedPart(makeMesh('side_cooling_unit', acGeo, matSteel));
  acUnit.position.set(-L.boardW * 0.5 - acW * 0.42, L.boardCenterY - 0.16 * S, -0.01 * S);
  animGroup.add(acUnit);
  acGeo.dispose();

  const louverGeo = makeRoundedBox(0.028 * S, 0.020 * S, acD * 0.70, 0.004 * S, 1, 2.5);
  for (let li = 0; li < 4; li++) {
    const louver = makeMesh(`cooling_louver_${li + 1}`, louverGeo, matChassis);
    louver.position.set(-L.boardW * 0.5 - acW * 0.78, L.boardCenterY - 0.28 * S + li * 0.078 * S, -0.01 * S);
    louver.rotation.z = 0.22;
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const antBaseX = -L.boardW * 0.44;
  const antTopY = L.roofTopY + 0.62 * S;
  makeStrutBetween('comms_antenna_mast', [antBaseX, L.boardTopY - 0.02 * S, -0.04 * S], [antBaseX - 0.04 * S, antTopY, -0.04 * S], [0.018 * S, 0.007 * S], matSteel, { embed: 0.016 * S, parent: animGroup });
  const beaconTipGeo = new THREE.SphereGeometry(0.022 * S, 8, 6);
  const beaconTip = makeMesh('comms_antenna_beacon', beaconTipGeo, matNeonPrimary, false);
  beaconTip.position.set(antBaseX - 0.04 * S, antTopY + 0.01 * S, -0.04 * S);
  animGroup.add(beaconTip);
  beaconTipGeo.dispose();

  // Top Deck Maintenance Grating Strips
  const deckStripGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW * 0.88, 0.026 * S, 0.095 * S, 0.006 * S, 1, 2.6));
  const deckStrip = makeMesh('roof_deck_grating', deckStripGeo, matSteel);
  deckStrip.position.set(0, L.boardTopY + 0.010 * S, -0.02 * S);
  animGroup.add(deckStrip);
  deckStripGeo.dispose();

  // 4. Optional Structure Knob: Cantilevered Vertical Neon Blade Sign (+X)
  const chassisColliders = [boardChassis];
  if (hasSideNeonBlade) {
    const bladeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sideBladeW, L.sideBladeH, L.sideBladeD, 0.018 * S, 2, L.smoothness));
    const sideBlade = markNamedPart(makeMesh('side_neon_blade', bladeGeo, matChassis));
    sideBlade.position.set(L.sideBladeX, L.boardCenterY + 0.04 * S, 0);
    animGroup.add(sideBlade);
    chassisColliders.push(sideBlade);
    bladeGeo.dispose();

    for (const [bIdx, by] of [[1, L.boardCenterY + L.boardH * 0.28], [2, L.boardCenterY - L.boardH * 0.24]]) {
      makeStrutBetween(`side_blade_bracket_${bIdx}`, [L.boardW * 0.48, by, 0], [L.sideBladeX - L.sideBladeW * 0.42, by, 0], 0.024 * S, matCopper, { embed: 0.022 * S, parent: animGroup });
    }

    mountSurfaceDecal('side_blade_front_decal', sideBlade, matSideDecal, [L.sideBladeW * 0.80, L.sideBladeH * 0.86], {
      face: '+z',
      surfaceOffset: 0.005 * S,
      parent: animGroup
    });
    mountSurfaceDecal('side_blade_back_decal', sideBlade, matSideDecal, [L.sideBladeW * 0.80, L.sideBladeH * 0.86], {
      face: '-z',
      surfaceOffset: 0.005 * S,
      parent: animGroup
    });

    const bladeRimGeo = makeTaperedTube([
      [L.sideBladeX + L.sideBladeW * 0.5 + 0.016 * S, L.boardCenterY + 0.04 * S - L.sideBladeH * 0.44, 0],
      [L.sideBladeX + L.sideBladeW * 0.5 + 0.016 * S, L.boardCenterY + 0.04 * S + L.sideBladeH * 0.44, 0]
    ], 0.014 * S, 10, 8);
    const bladeRim = makeMesh('side_blade_neon_edge', bladeRimGeo, matNeonPrimary, false);
    animGroup.add(bladeRim);
    bladeRimGeo.dispose();
  }

  // 5. Optional Structure Knob: Top 3D Holographic Ramen Bowl Projector (`core_pivot`)
  if (hasHoloProjector) {
    const dishGeo = makeLatheProfile([
      [0, 0],
      [0.24 * S, 0],
      [0.22 * S, 0.045 * S],
      [0.16 * S, 0.095 * S],
      [0.12 * S, 0.075 * S],
      [0, 0.068 * S]
    ], 16);
    const emitterDish = markNamedPart(makeMesh('holo_emitter_dish', dishGeo, matSteel));
    emitterDish.position.set(0, L.holoDishY - 0.01 * S, 0);
    animGroup.add(emitterDish);
    dishGeo.dispose();

    const emitterRingGeo = new THREE.TorusGeometry(0.14 * S, 0.016 * S, 8, 20);
    const emitterRing = makeMesh('holo_emitter_ring', emitterRingGeo, matNeonSecondary, false);
    emitterRing.rotation.x = Math.PI * 0.5;
    emitterRing.position.set(0, L.holoDishY + 0.088 * S, 0);
    animGroup.add(emitterRing);
    emitterRingGeo.dispose();

    const beamGeo = new THREE.CylinderGeometry(0.32 * S, 0.11 * S, 0.36 * S, 16, 1, true);
    const beamCone = makeMesh('holo_projection_beam', beamGeo, matHoloBeam, false);
    beamCone.position.set(0, L.holoDishY + 0.25 * S, 0);
    animGroup.add(beamCone);
    beamGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, L.holoCenterY, 0], {
      role: 'energy_core',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: { y: [-360, 360] },
      idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0.04, bobHz: 0.85 }
    }));

    // Floating 3D Holographic Ramen Bowl
    const bowlGeo = makeLatheProfile([
      [0, -0.11 * S],
      [0.11 * S, -0.11 * S],
      [0.12 * S, -0.07 * S],
      [0.24 * S, 0.02 * S],
      [0.27 * S, 0.085 * S],
      [0.24 * S, 0.095 * S],
      [0.21 * S, 0.03 * S],
      [0, 0.015 * S]
    ], 18);
    const holoBowl = markNamedPart(makeMesh('holo_ramen_bowl', bowlGeo, matHoloBowl, false));
    holoBowl.userData.allowFloat = true;
    corePivot.add(holoBowl);
    bowlGeo.dispose();

    // Wavy Holographic Noodle Mound & Narutomaki Garnish
    const noodleGeo = makeSmoothBlob(0.18 * S, {
      wSeg: 14, hSeg: 10, amp: 0.10, freq: 3.4, scaleX: 1.08, scaleY: 0.42, scaleZ: 1.08, seed: 19
    });
    const holoNoodles = makeMesh('holo_ramen_noodles', noodleGeo, matHoloWarm, false);
    holoNoodles.position.set(0, 0.065 * S, 0);
    holoNoodles.userData.allowFloat = true;
    corePivot.add(holoNoodles);
    noodleGeo.dispose();

    const narutoGeo = new THREE.CylinderGeometry(0.058 * S, 0.058 * S, 0.018 * S, 12);
    const naruto = makeMesh('holo_naruto_garnish', narutoGeo, matNeonPrimary, false);
    naruto.position.set(0.08 * S, 0.115 * S, 0.06 * S);
    naruto.rotation.set(0.32, 0.2, -0.26);
    naruto.userData.allowFloat = true;
    corePivot.add(naruto);
    narutoGeo.dispose();

    // Twin Floating Holographic Chopsticks
    const stickAGeo = makeTaperedTube([
      [-0.04 * S, 0.09 * S, 0.02 * S],
      [0.26 * S, 0.27 * S, 0.06 * S]
    ], [0.008 * S, 0.015 * S], 8, 6);
    const stickA = makeMesh('holo_chopstick_a', stickAGeo, matNeonPrimary, false);
    stickA.userData.allowFloat = true;
    corePivot.add(stickA);
    stickAGeo.dispose();

    const stickBGeo = makeTaperedTube([
      [0.02 * S, 0.09 * S, -0.02 * S],
      [0.30 * S, 0.22 * S, -0.03 * S]
    ], [0.008 * S, 0.015 * S], 8, 6);
    const stickB = makeMesh('holo_chopstick_b', stickBGeo, matNeonPrimary, false);
    stickB.userData.allowFloat = true;
    corePivot.add(stickB);
    stickBGeo.dispose();

    // Curling Holographic Steam Ribbons & Orbiting Holo-Ring
    for (const [stIdx, sx, sz] of [[1, -0.08, 0.03], [2, 0.04, -0.05]]) {
      const steamGeo = makeTaperedTube([
        [sx * S, 0.13 * S, sz * S],
        [(sx - 0.03) * S, 0.21 * S, (sz + 0.02) * S],
        [(sx + 0.03) * S, 0.29 * S, (sz - 0.01) * S],
        [sx * S, 0.36 * S, sz * S]
      ], [0.016 * S, 0.020 * S, 0.014 * S, 0.005 * S], 12, 6, { profile: 'ribbon', aspect: 0.45 });
      const steam = makeMesh(`holo_steam_curl_${stIdx}`, steamGeo, matHoloBowl, false);
      steam.userData.allowFloat = true;
      corePivot.add(steam);
      steamGeo.dispose();
    }

    const orbitRingGeo = new THREE.TorusGeometry(0.35 * S, 0.010 * S, 8, 28);
    const orbitRing = makeMesh('holo_orbit_ring', orbitRingGeo, matNeonSecondary, false);
    orbitRing.rotation.set(Math.PI * 0.44, 0.15, 0.12);
    orbitRing.userData.allowFloat = true;
    corePivot.add(orbitRing);
    orbitRingGeo.dispose();
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.roofTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.boardW * 0.5 - 0.16 * S, L.boardCenterY, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('front_entry', animGroup, [0, 0, L.plinthD * 0.5 + 0.12 * S], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(pylonMeshes, {
    name: 'col_billboard_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(chassisColliders, {
    name: 'col_billboard_chassis',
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