// Asset: rooftop_billboard_frame | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Blueprint: Stylized rooftop steel billboard frame with recessed poster bay, rear A-frame truss,
// overhead floodlight booms, optional front maintenance catwalk + side ladder, and night illumination.

export const meta = {
  id: 'rooftop_billboard_frame',
  name: 'Rooftop Billboard Frame',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 2.2,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'rooftop_signage', 'illuminated_prop', 'customizable_colorway'],
  sceneTags: ['city', 'rooftop', 'billboard', 'signage', 'steel', 'urban', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of billboard crown rail for antennas, beacons, or rooftop props',
    slot_1: 'Front lower-left catwalk anchor for maintenance gear or spotlight props',
    slot_2: 'Front lower-right catwalk anchor for maintenance gear or spotlight props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'industrial_steel',
      options: ['industrial_steel', 'cyber_cobalt', 'retro_crimson']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 3.4,
      min: 2.4,
      max: 4.4,
      step: 0.2
    },
    hasCatwalk: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    lampCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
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
      label: 'Industrial Rooftop Frame',
      values: { colorway: 'industrial_steel', accentColor: '', boardWidth: 3.4, hasCatwalk: true, lampCount: 3, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Retro Signboard',
      values: { colorway: 'retro_crimson', accentColor: '', boardWidth: 2.4, hasCatwalk: false, lampCount: 2, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Skyline Billboard',
      values: { colorway: 'cyber_cobalt', accentColor: '', boardWidth: 4.4, hasCatwalk: true, lampCount: 4, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Floodlit Billboard',
      values: { colorway: 'cyber_cobalt', accentColor: '#00E5FF', boardWidth: 3.6, hasCatwalk: true, lampCount: 3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Quad-Lamp Open Frame',
      values: { colorway: 'retro_crimson', accentColor: '#FF9E2C', boardWidth: 3.0, hasCatwalk: false, lampCount: 4, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'neon_street_sign',
    'rooftop_water_tower',
    'industrial_hvac_unit',
    'street_bus_shelter'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
    makeTaperedTube, makeLatheProfile, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['industrial_steel', 'cyber_cobalt', 'retro_crimson'], 'industrial_steel');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 2.4, 4.4, 3.4);
  const hasCatwalk = options.hasCatwalk !== undefined ? Boolean(options.hasCatwalk) : true;
  const lampCount = clampInt(options.lampCount, 2, 4, 3);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardWidth, hasCatwalk, lampCount, nightMode, scale: scaleVal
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
    industrial_steel: {
      frame: '#525964',
      iron: '#323842',
      trim: '#D4A24C',
      backing: '#7A828E',
      concrete: '#8F969E',
      lamp: '#FFF3D6',
      posterBg: '#1F2A38',
      posterStripe: '#FF9E2C',
      posterInk: '#FFF6E5'
    },
    cyber_cobalt: {
      frame: '#2B3A55',
      iron: '#1F2633',
      trim: '#00B8D4',
      backing: '#4B5B73',
      concrete: '#7D8694',
      lamp: '#00E5FF',
      posterBg: '#121D30',
      posterStripe: '#00E5FF',
      posterInk: '#EEF5FB'
    },
    retro_crimson: {
      frame: '#8F333E',
      iron: '#363238',
      trim: '#E6B84C',
      backing: '#6F686D',
      concrete: '#968E84',
      lamp: '#FFBE55',
      posterBg: '#2A1D24',
      posterStripe: '#E65C4F',
      posterInk: '#FFF6E5'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.industrial_steel;
  const lampHex = resolveHex(accentColor, pal.lamp);
  const beaconHex = '#FF3B6B';

  const S = scaleVal;
  const boardW = boardWidth * S;
  const boardH = 1.72 * S;
  const boardD = 0.22 * S;
  const legH = 1.42 * S;
  const plinthH = 0.18 * S;
  const plinthW = 0.36 * S;
  const plinthD = 0.36 * S;
  const boardCenterY = legH + boardH * 0.5;
  const boardTopY = legH + boardH;
  const colSpanX = boardW * 0.36;
  const colZ = -boardD * 0.5 - 0.085 * S;
  const rearAnchorZ = -1.08 * S;
  const catwalkD = 0.48 * S;
  const catwalkY = legH - 0.06 * S;
  const catwalkZ = boardD * 0.5 + catwalkD * 0.5 + 0.04 * S;
  const railH = 0.58 * S;
  const smoothness = Math.min(2.65, Math.max(2.15, roleProfile.smoothness || 2.45));

  const L = strictLayout({
    S, boardW, boardH, boardD, legH, plinthH, plinthW, plinthD,
    boardCenterY, boardTopY, colSpanX, colZ, rearAnchorZ,
    catwalkD, catwalkY, catwalkZ, railH, hasCatwalk, lampCount
  });

  const matFrame = makeMat('mat_billboard_frame', 'primary_surface', {
    color: pal.frame, roughness: 0.44, metalness: 0.44, hdrMetalness: 0.78, weathering: 'subtle'
  });
  const matIron = makeMat('mat_billboard_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88,
    microTexture: true, microKind: 'panel_lines', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_billboard_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.28, metalness: 0.50, hdrMetalness: 0.84
  });
  const matBacking = makeMat('mat_billboard_backing', 'primary_surface', {
    color: pal.backing, roughness: 0.54, metalness: 0.38, hdrMetalness: 0.70,
    microTexture: true, microKind: 'panel_lines'
  });
  const matConcrete = makeMat('mat_billboard_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02,
    microTexture: true, microKind: 'stone', weathering: 'subtle'
  });
  const matLampLens = makeMat('mat_billboard_lamp_lens', 'emissive_core', {
    color: lampHex, roughness: 0.14, metalness: 0.12,
    emissive: lampHex, emissiveIntensity: nightMode ? 1.65 : 0.16,
    dayEmissive: lampHex, dayEmissiveIntensity: 0.16,
    nightEmissive: lampHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matBeacon = makeMat('mat_billboard_beacon', 'emissive_core', {
    color: beaconHex, roughness: 0.12, metalness: 0.10,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.55
  });

  const matPosterDecal = makeCanvasDecal('mat_billboard_poster_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.posterBg;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.fillStyle = pal.posterStripe;
    ctx2d.beginPath();
    ctx2d.moveTo(0, h * 0.78);
    ctx2d.lineTo(w, h * 0.62);
    ctx2d.lineTo(w, h);
    ctx2d.lineTo(0, h);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.strokeStyle = 'rgba(255, 255, 255, 0.14)';
    ctx2d.lineWidth = 2;
    for (let gx = 48; gx < w; gx += 48) {
      ctx2d.beginPath();
      ctx2d.moveTo(gx, 16);
      ctx2d.lineTo(gx, h - 16);
      ctx2d.stroke();
    }

    ctx2d.strokeStyle = pal.posterInk;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(16, 16, w - 32, h - 32);

    ctx2d.fillStyle = pal.posterStripe;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.17, h * 0.42, h * 0.20, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = pal.posterBg;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.17, h * 0.42, h * 0.10, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = pal.posterInk;
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('METRO SKYLINE', w * 0.31, h * 0.38, w * 0.61);

    ctx2d.fillStyle = pal.posterInk;
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('SECTOR 04 · ROOFTOP DISPLAY', w * 0.31, h * 0.56, w * 0.61);

    ctx2d.fillStyle = pal.posterBg;
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('UNIT B-12', w - 32, h * 0.87, w * 0.35);
  }, {
    width: 512, height: 256,
    roughness: 0.42, metalness: 0.05,
    transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 0.38 : 0.04,
    dayEmissive: '#141B24', dayEmissiveIntensity: 0.04,
    nightEmissive: '#EBF4FF', nightEmissiveIntensity: 0.38
  });

  const matHazardDecal = makeCanvasDecal('mat_billboard_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252B33';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#EAB308';
    ctx2d.fillRect(0, 0, w, 24);
    ctx2d.fillStyle = '#181C22';
    for (let sx = -24; sx < w + 24; sx += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(sx, 0);
      ctx2d.lineTo(sx + 14, 0);
      ctx2d.lineTo(sx + 4, 24);
      ctx2d.lineTo(sx - 10, 24);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#EAB308';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(8, 32, w - 16, h - 40);
    ctx2d.fillStyle = '#F8FAFC';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('240V POWER', w * 0.5, h * 0.62, w - 36);
  }, { width: 256, height: 128, roughness: 0.48, metalness: 0.12 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.industrial_steel;
    const lHex = rHex(applied.accentColor, p.lamp);
    if (matByName.mat_billboard_frame) matByName.mat_billboard_frame.color.set(p.frame);
    if (matByName.mat_billboard_iron) matByName.mat_billboard_iron.color.set(p.iron);
    if (matByName.mat_billboard_trim) matByName.mat_billboard_trim.color.set(p.trim);
    if (matByName.mat_billboard_backing) matByName.mat_billboard_backing.color.set(p.backing);
    if (matByName.mat_billboard_concrete) matByName.mat_billboard_concrete.color.set(p.concrete);
    if (matByName.mat_billboard_lamp_lens) {
      matByName.mat_billboard_lamp_lens.color.set(lHex);
      setDayEmissive(matByName.mat_billboard_lamp_lens, lHex, 0.16);
      setNightEmissive(matByName.mat_billboard_lamp_lens, lHex, 1.65);
    }
    if (matByName.mat_billboard_beacon) {
      setDayEmissive(matByName.mat_billboard_beacon, beaconHex, 0.22);
      setNightEmissive(matByName.mat_billboard_beacon, beaconHex, 1.55);
    }
    if (matByName.mat_billboard_poster_decal) {
      setDayEmissive(matByName.mat_billboard_poster_decal, '#141B24', 0.04);
      setNightEmissive(matByName.mat_billboard_poster_decal, '#EBF4FF', 0.38);
    }
  });

  // 1. Primary Billboard Housing & Recessed Poster Panel
  const frameGeo = bakeConvexEdgeHighlight(
    makeRecessedPanel(L.boardW, L.boardH, L.boardD, 0.11 * S, 0.068 * S, 0.022 * S, { upAxis: '+z' })
  );
  const frameMesh = markNamedPart(makeMesh('billboard_frame', frameGeo, matFrame));
  frameMesh.position.set(0, L.boardCenterY, 0);
  animGroup.add(frameMesh);
  frameGeo.dispose();

  const innerBoardW = L.boardW - 0.24 * S;
  const innerBoardH = L.boardH - 0.24 * S;
  const innerBoardD = 0.032 * S;
  const innerBoardGeo = makeRoundedBox(innerBoardW, innerBoardH, innerBoardD, 0.008 * S, 1, smoothness);
  const innerBoard = markNamedPart(makeMesh('billboard_display_board', innerBoardGeo, matBacking));
  innerBoard.position.set(0, L.boardCenterY, L.boardD * 0.5 - 0.068 * S + innerBoardD * 0.5 + 0.008 * S);
  animGroup.add(innerBoard);
  innerBoardGeo.dispose();

  mountSurfaceDecal('billboard_poster_face', innerBoard, matPosterDecal, [innerBoardW * 0.96, innerBoardH * 0.94], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const crownGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.boardW + 0.08 * S, 0.075 * S, L.boardD + 0.045 * S, 0.016 * S, 1, smoothness)
  );
  const crownMesh = markNamedPart(makeMesh('billboard_crown_rail', crownGeo, matTrim));
  crownMesh.position.set(0, L.boardTopY + 0.028 * S, 0);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const lowerSillGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.boardW + 0.06 * S, 0.068 * S, L.boardD + 0.036 * S, 0.014 * S, 1, smoothness)
  );
  const lowerSill = markNamedPart(makeMesh('billboard_lower_sill', lowerSillGeo, matTrim));
  lowerSill.position.set(0, L.legH - 0.022 * S, 0);
  animGroup.add(lowerSill);
  lowerSillGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.18 * S, 0.18 * S, L.boardD + 0.04 * S, 0.014 * S, 1, smoothness)
  );
  const rRivet = 0.013 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const bTag = `${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`;
      const br = makeMesh(`billboard_corner_bracket_${bTag}`, bracketGeo, matIron);
      br.position.set(sx * (L.boardW * 0.5 - 0.055 * S), L.boardCenterY + sy * (L.boardH * 0.5 - 0.055 * S), 0);
      animGroup.add(br);

      const rv = makeMesh(`billboard_corner_rivet_${bTag}`, rivetGeo, matTrim);
      rv.position.set(sx * (L.boardW * 0.5 - 0.045 * S), L.boardCenterY + sy * (L.boardH * 0.5 - 0.045 * S), L.boardD * 0.5 + 0.022 * S);
      animGroup.add(rv);
    }
  }
  bracketGeo.dispose();
  rivetGeo.dispose();

  // Rear horizontal corrugated backing ribs (back_34 detail)
  const ribGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW - 0.16 * S, 0.058 * S, 0.042 * S, 0.010 * S, 1, smoothness));
  for (const [ri, ry] of [L.boardCenterY - 0.54 * S, L.boardCenterY, L.boardCenterY + 0.54 * S].entries()) {
    const rib = makeMesh(`billboard_rear_purlin_${ri + 1}`, ribGeo, matIron);
    rib.position.set(0, ry, -L.boardD * 0.5 - 0.014 * S);
    animGroup.add(rib);
  }
  ribGeo.dispose();

  // 2. Concrete Rooftop Plinths, Main Steel Columns & Rear A-Frame Truss
  const plinthGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.024 * S, 1, smoothness, 0.88)
  );
  const footPlateGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.24 * S, 0.032 * S, 0.24 * S, 0.008 * S, 1, smoothness)
  );
  const rBolt = 0.014 * S;
  const boltGeo = new THREE.CylinderGeometry(rBolt, rBolt, 0.028 * S, 6);
  const colH = L.boardTopY - L.plinthH - 0.06 * S;
  const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, colH, 0.13 * S, 0.018 * S, 1, smoothness));
  const rStrut = 0.036 * S;
  const rBrace = 0.024 * S;

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const px = sx * L.colSpanX;

    // Front concrete plinth + bolted footplate
    const fPlinth = makeMesh(`plinth_front_${side}`, plinthGeo, matConcrete);
    fPlinth.position.set(px, L.plinthH * 0.5, L.colZ);
    animGroup.add(fPlinth);

    const fPlate = makeMesh(`footplate_front_${side}`, footPlateGeo, matIron);
    fPlate.position.set(px, L.plinthH + 0.012 * S, L.colZ);
    animGroup.add(fPlate);

    // Rear concrete plinth + bolted footplate
    const rPlinth = makeMesh(`plinth_rear_${side}`, plinthGeo, matConcrete);
    rPlinth.position.set(px, L.plinthH * 0.5, L.rearAnchorZ);
    animGroup.add(rPlinth);

    const rPlate = makeMesh(`footplate_rear_${side}`, footPlateGeo, matIron);
    rPlate.position.set(px, L.plinthH + 0.012 * S, L.rearAnchorZ);
    animGroup.add(rPlate);

    for (const bx of [-1, 1]) {
      for (const bz of [-1, 1]) {
        const bolt = makeMesh(`anchor_bolt_${side}_${bx > 0 ? 'a' : 'b'}_${bz > 0 ? 'f' : 'r'}`, boltGeo, matTrim);
        bolt.position.set(px + bx * 0.085 * S, L.plinthH + 0.028 * S, L.colZ + bz * 0.085 * S);
        animGroup.add(bolt);
      }
    }

    // Main vertical steel column
    const col = markNamedPart(makeMesh(`main_column_${side}`, colGeo, matIron));
    col.position.set(px, L.plinthH + colH * 0.5 - 0.01 * S, L.colZ);
    animGroup.add(col);

    // Heavy diagonal rear raker strut
    makeStrutBetween(
      `rear_raker_${side}`,
      [px, L.plinthH + 0.01 * S, L.rearAnchorZ],
      [px, L.boardTopY - 0.24 * S, L.colZ],
      [rStrut * 1.15, rStrut],
      matFrame,
      { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
    );

    // Mid-height horizontal tie beam between front column and rear raker
    const midY = L.legH * 0.86;
    const tMid = (midY - L.plinthH) / (L.boardTopY - 0.24 * S - L.plinthH);
    const midRearZ = L.rearAnchorZ + (L.colZ - L.rearAnchorZ) * tMid;
    makeStrutBetween(
      `truss_tie_mid_${side}`,
      [px, midY, L.colZ],
      [px, midY, midRearZ],
      rBrace * 1.1,
      matIron,
      { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
    );

    // Lower knee brace from front column base to rear raker mid
    makeStrutBetween(
      `truss_knee_${side}`,
      [px, L.plinthH + 0.06 * S, L.colZ],
      [px, midY, midRearZ],
      rBrace,
      matIron,
      { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
    );
  }
  plinthGeo.dispose();
  footPlateGeo.dispose();
  boltGeo.dispose();
  colGeo.dispose();

  // Horizontal cross-beam & offset X-bracing between left & right columns
  makeStrutBetween(
    'truss_cross_lower',
    [-L.colSpanX, L.legH * 0.86, L.colZ],
    [L.colSpanX, L.legH * 0.86, L.colZ],
    rBrace * 1.2,
    matIron,
    { embed: 0.025 * S, radialSeg: 8, parent: animGroup }
  );
  makeStrutBetween(
    'truss_x_brace_a',
    [-L.colSpanX, L.plinthH + 0.10 * S, L.colZ - 0.018 * S],
    [L.colSpanX, L.legH * 0.86, L.colZ - 0.018 * S],
    rBrace * 0.88,
    matFrame,
    { embed: 0.022 * S, radialSeg: 6, parent: animGroup }
  );
  makeStrutBetween(
    'truss_x_brace_b',
    [L.colSpanX, L.plinthH + 0.10 * S, L.colZ + 0.018 * S],
    [-L.colSpanX, L.legH * 0.86, L.colZ + 0.018 * S],
    rBrace * 0.88,
    matFrame,
    { embed: 0.022 * S, radialSeg: 6, parent: animGroup }
  );

  // 3. Overhead Floodlight Booms (lampCount: 2..4)
  const lampHoodGeo = bakeConvexEdgeHighlight(
    makeRoundedBox(0.24 * S, 0.095 * S, 0.16 * S, 0.018 * S, 1, smoothness, 0.72)
  );
  const lampLensGeo = makeRoundedBox(0.19 * S, 0.022 * S, 0.12 * S, 0.006 * S, 1, smoothness);
  const lampMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.06 * S, 0.10 * S, 0.012 * S, 1, smoothness));
  const lampSpan = L.boardW * 0.74;

  for (let i = 0; i < L.lampCount; i++) {
    const u = L.lampCount > 1 ? i / (L.lampCount - 1) - 0.5 : 0;
    const lx = u * lampSpan;

    const mount = makeMesh(`lamp_mount_${i + 1}`, lampMountGeo, matIron);
    mount.position.set(lx, L.boardTopY + 0.065 * S, 0);
    animGroup.add(mount);

    const armGeo = makeTaperedTube(
      [
        [lx, L.boardTopY + 0.05 * S, 0],
        [lx, L.boardTopY + 0.25 * S, 0.10 * S],
        [lx, L.boardTopY + 0.30 * S, 0.36 * S],
        [lx, L.boardTopY + 0.25 * S, 0.58 * S]
      ],
      [0.022 * S, 0.020 * S, 0.018 * S, 0.016 * S],
      10, 8, { capEnds: true }
    );
    const armMesh = makeMesh(`lamp_arm_${i + 1}`, armGeo, matIron);
    animGroup.add(armMesh);
    armGeo.dispose();

    const hood = markNamedPart(makeMesh(`lamp_hood_${i + 1}`, lampHoodGeo, matFrame));
    hood.position.set(lx, L.boardTopY + 0.22 * S, 0.60 * S);
    hood.rotation.x = 0.58;
    animGroup.add(hood);

    const lens = makeMesh(`lamp_lens_${i + 1}`, lampLensGeo, matLampLens, false);
    lens.position.set(lx, L.boardTopY + 0.18 * S, 0.57 * S);
    lens.rotation.x = 0.58;
    animGroup.add(lens);
  }
  lampHoodGeo.dispose();
  lampLensGeo.dispose();
  lampMountGeo.dispose();

  // 4. Hero Asymmetry: Top-Right Aviation Beacon, Top-Left Antenna, Rear-Left Electrical Box
  const beaconX = L.boardW * 0.44;
  const beaconMastGeo = makeLatheProfile([
    [0, 0], [0.048 * S, 0], [0.048 * S, 0.03 * S], [0.022 * S, 0.05 * S],
    [0.020 * S, 0.30 * S], [0.046 * S, 0.32 * S], [0.046 * S, 0.35 * S], [0, 0.35 * S]
  ], 12);
  const beaconMast = markNamedPart(makeMesh('aviation_beacon_mast', beaconMastGeo, matIron));
  beaconMast.position.set(beaconX, L.boardTopY + 0.055 * S, -0.02 * S);
  animGroup.add(beaconMast);
  beaconMastGeo.dispose();

  const beaconDomeGeo = makeLatheProfile([
    [0, 0], [0.042 * S, 0], [0.044 * S, 0.04 * S], [0.032 * S, 0.08 * S], [0, 0.095 * S]
  ], 12);
  const beaconDome = markNamedPart(makeMesh('aviation_beacon_dome', beaconDomeGeo, matBeacon, false));
  beaconDome.position.set(beaconX, L.boardTopY + 0.40 * S, -0.02 * S);
  animGroup.add(beaconDome);
  beaconDomeGeo.dispose();

  const antX = -L.boardW * 0.45;
  const antBaseGeo = makeRoundedBox(0.08 * S, 0.08 * S, 0.08 * S, 0.012 * S, 1, smoothness);
  const antBase = makeMesh('antenna_mount_base', antBaseGeo, matIron);
  antBase.position.set(antX, L.boardTopY + 0.08 * S, -0.02 * S);
  animGroup.add(antBase);
  antBaseGeo.dispose();
  makeStrutBetween(
    'rooftop_antenna_whip',
    [antX, L.boardTopY + 0.10 * S, -0.02 * S],
    [antX - 0.04 * S, L.boardTopY + 0.56 * S, -0.04 * S],
    [0.014 * S, 0.006 * S],
    matTrim,
    { embed: 0.02 * S, radialSeg: 6, parent: animGroup }
  );

  // Electrical junction box on left main column + conduit tube
  const jBoxGeo = bakeConvexEdgeHighlight(
    makeRecessedPanel(0.32 * S, 0.42 * S, 0.16 * S, 0.028 * S, 0.018 * S, 0.012 * S, { upAxis: '-z' })
  );
  const jBox = markNamedPart(makeMesh('electrical_junction_box', jBoxGeo, matFrame));
  jBox.position.set(-L.colSpanX, L.legH * 0.52, L.colZ - 0.13 * S);
  animGroup.add(jBox);
  jBoxGeo.dispose();

  mountSurfaceDecal('junction_box_hazard_plate', jBox, matHazardDecal, [0.24 * S, 0.12 * S], {
    face: '-z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const conduitGeo = makeTaperedTube(
    [
      [-L.colSpanX, L.legH * 0.34, L.colZ - 0.12 * S],
      [-L.colSpanX - 0.10 * S, L.legH * 0.24, L.colZ - 0.10 * S],
      [-L.colSpanX - 0.10 * S, L.plinthH - 0.02 * S, L.colZ - 0.04 * S]
    ],
    0.016 * S, 8, 6, { capEnds: true }
  );
  const conduitMesh = makeMesh('power_conduit_pipe', conduitGeo, matIron);
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  // 5. Optional Front Maintenance Catwalk & Side Access Ladder (hasCatwalk structure knob)
  if (L.hasCatwalk) {
    const deckW = L.boardW * 0.96;
    const deckGeo = bakeConvexEdgeHighlight(
      makeRoundedBox(deckW, 0.052 * S, L.catwalkD, 0.012 * S, 1, smoothness)
    );
    const deckMesh = markNamedPart(makeMesh('catwalk_deck', deckGeo, matIron));
    deckMesh.position.set(0, L.catwalkY, L.catwalkZ);
    animGroup.add(deckMesh);
    deckGeo.dispose();

    // Cantilever support arms under catwalk
    const supportXs = [-L.colSpanX, 0, L.colSpanX];
    for (const [si, sx] of supportXs.entries()) {
      makeStrutBetween(
        `catwalk_bracket_horiz_${si + 1}`,
        [sx, L.catwalkY - 0.025 * S, L.colZ],
        [sx, L.catwalkY - 0.025 * S, L.catwalkZ + L.catwalkD * 0.44],
        0.026 * S,
        matFrame,
        { embed: 0.022 * S, radialSeg: 6, parent: animGroup }
      );
      if (si !== 1) {
        makeStrutBetween(
          `catwalk_bracket_diag_${si + 1}`,
          [sx, L.catwalkY - 0.36 * S, L.colZ],
          [sx, L.catwalkY - 0.025 * S, L.catwalkZ + L.catwalkD * 0.34],
          0.022 * S,
          matIron,
          { embed: 0.022 * S, radialSeg: 6, parent: animGroup }
        );
      }
    }

    // Front safety guardrail posts & horizontal rails
    const frontRailZ = L.catwalkZ + L.catwalkD * 0.44;
    const postCount = 5;
    const rPost = 0.018 * S;
    for (let pi = 0; pi < postCount; pi++) {
      const pu = pi / (postCount - 1) - 0.5;
      const px = pu * (deckW - 0.08 * S);
      makeStrutBetween(
        `catwalk_post_${pi + 1}`,
        [px, L.catwalkY + 0.01 * S, frontRailZ],
        [px, L.catwalkY + L.railH, frontRailZ],
        rPost,
        matTrim,
        { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
      );
    }

    // Top and mid rails along front
    for (const [ryIdx, ryOff] of [L.railH, L.railH * 0.52].entries()) {
      makeStrutBetween(
        `catwalk_front_rail_${ryIdx + 1}`,
        [-deckW * 0.5 + 0.04 * S, L.catwalkY + ryOff, frontRailZ],
        [deckW * 0.5 - 0.04 * S, L.catwalkY + ryOff, frontRailZ],
        rPost * 0.92,
        matTrim,
        { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
      );
    }

    // Left end safety return rail (right end opens to access ladder)
    const leftEndX = -deckW * 0.5 + 0.04 * S;
    makeStrutBetween(
      'catwalk_end_rail_top',
      [leftEndX, L.catwalkY + L.railH, frontRailZ],
      [leftEndX, L.catwalkY + L.railH, L.boardD * 0.5],
      rPost * 0.92,
      matTrim,
      { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
    );

    // Side access ladder on +X side
    const ladZ = L.catwalkZ;
    const ladX = deckW * 0.5 + 0.045 * S;
    const ladHalfSpanZ = 0.14 * S;
    const ladFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.10 * S, 0.03 * S, 0.36 * S, 0.008 * S, 1, smoothness));
    const ladFoot = makeMesh('ladder_foot_plate', ladFootGeo, matIron);
    ladFoot.position.set(ladX, 0.015 * S, ladZ);
    animGroup.add(ladFoot);
    ladFootGeo.dispose();

    for (const [li, sz] of [-1, 1].entries()) {
      makeStrutBetween(
        `ladder_stile_${li + 1}`,
        [ladX, 0.02 * S, ladZ + sz * ladHalfSpanZ],
        [ladX, L.catwalkY + L.railH * 0.65, ladZ + sz * ladHalfSpanZ],
        0.017 * S,
        matIron,
        { embed: 0.012 * S, radialSeg: 6, parent: animGroup }
      );
      makeStrutBetween(
        `ladder_tie_${li + 1}`,
        [deckW * 0.5 - 0.02 * S, L.catwalkY, ladZ + sz * ladHalfSpanZ],
        [ladX, L.catwalkY, ladZ + sz * ladHalfSpanZ],
        0.015 * S,
        matIron,
        { embed: 0.015 * S, radialSeg: 6, parent: animGroup }
      );
    }

    const rungCount = 6;
    for (let ri = 0; ri < rungCount; ri++) {
      const ry = 0.22 * S + ri * ((L.catwalkY - 0.12 * S) / (rungCount - 1));
      makeStrutBetween(
        `ladder_rung_${ri + 1}`,
        [ladX, ry, ladZ - ladHalfSpanZ],
        [ladX, ry, ladZ + ladHalfSpanZ],
        0.012 * S,
        matTrim,
        { embed: 0.01 * S, radialSeg: 6, parent: animGroup }
      );
    }
  }

  // 6. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.boardTopY + 0.068 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.boardW * 0.30, L.hasCatwalk ? L.catwalkY + 0.03 * S : L.legH - 0.05 * S, L.hasCatwalk ? L.catwalkZ : L.boardD * 0.5 + 0.08 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_2', animGroup, [L.boardW * 0.30, L.hasCatwalk ? L.catwalkY + 0.03 * S : L.legH - 0.05 * S, L.hasCatwalk ? L.catwalkZ : L.boardD * 0.5 + 0.08 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });

  addCollider({
    name: 'col_billboard_main',
    type: 'box',
    parentNode: animGroup,
    center: [0, (L.boardTopY + 0.12 * S) * 0.5, L.hasCatwalk ? 0.10 * S : 0],
    halfExtents: [L.boardW * 0.52, (L.boardTopY + 0.12 * S) * 0.5, L.hasCatwalk ? 0.42 * S : 0.20 * S],
    layer: 'prop'
  });
  addCollider({
    name: 'col_rear_truss',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.boardCenterY * 0.52, (L.colZ + L.rearAnchorZ) * 0.5],
    halfExtents: [L.colSpanX + 0.18 * S, L.boardCenterY * 0.52, Math.abs(L.colZ - L.rearAnchorZ) * 0.55],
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