// Asset: high_mast_floodlight | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Tapered polygonal steel high-mast tower with modular multi-tier LED floodlight gantry,
// recessed electrical cabinet, optional maintenance ladder & cage, and day/night emissive optics.

export const meta = {
  id: 'high_mast_floodlight',
  name: 'High Mast Floodlight',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'area_illumination', 'day_night_emissive', 'customizable_colorway'],
  sceneTags: ['lighting', 'floodlight', 'high_mast', 'stadium', 'industrial', 'port', 'lamp'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Crown mount for aviation beacon or lightning arrestor extension',
    wall_mount: 'Lower mast utility bracket for signage, CCTV, or auxiliary junction box',
    vfx_emitter: 'Primary floodlight beam origin centered in front of the luminaire gantry'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'galvanized_industrial',
      options: ['galvanized_industrial', 'port_hazard', 'stadium_graphite']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    mastHeight: {
      type: 'number',
      group: 'proportion',
      default: 4.0,
      min: 2.8,
      max: 4.8,
      step: 0.2
    },
    fixtureCount: {
      type: 'number',
      group: 'structure',
      default: 4,
      min: 2,
      max: 6,
      step: 2
    },
    hasMaintenanceLadder: {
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
      label: 'Galvanized 4-Lamp Mast',
      values: { colorway: 'galvanized_industrial', accentColor: '', mastHeight: 4.0, fixtureCount: 4, hasMaintenanceLadder: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Twin Yard Mast',
      values: { colorway: 'stadium_graphite', accentColor: '', mastHeight: 2.8, fixtureCount: 2, hasMaintenanceLadder: false, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Port 6-Lamp High Tower',
      values: { colorway: 'port_hazard', accentColor: '', mastHeight: 4.8, fixtureCount: 6, hasMaintenanceLadder: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Stadium Floods',
      values: { colorway: 'stadium_graphite', accentColor: '#FFF3C4', mastHeight: 4.2, fixtureCount: 4, hasMaintenanceLadder: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide 6-Lamp Hazard Array',
      values: { colorway: 'port_hazard', accentColor: '#00E5FF', mastHeight: 3.6, fixtureCount: 6, hasMaintenanceLadder: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'street_cobra_lamp',
    'portable_work_floodlight',
    'industrial_junction_cabinet',
    'bollard_pathway_light'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['galvanized_industrial', 'port_hazard', 'stadium_graphite'], 'galvanized_industrial');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const mastHeight = clamp(options.mastHeight, 2.8, 4.8, 4.0);
  const rawFixtures = clampInt(options.fixtureCount, 2, 6, 4);
  const fixtureCount = rawFixtures <= 2 ? 2 : (rawFixtures >= 6 ? 6 : 4);
  const hasMaintenanceLadder = options.hasMaintenanceLadder !== undefined ? Boolean(options.hasMaintenanceLadder) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, mastHeight, fixtureCount, hasMaintenanceLadder, nightMode, scale: scaleVal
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
    galvanized_industrial: {
      mast: '#A8B4C0',
      trim: '#3C444F',
      cabinet: '#D4A24C',
      concrete: '#7D848D',
      lens: '#FFF4D6',
      beacon: '#FF3B4E'
    },
    port_hazard: {
      mast: '#B5C0CB',
      trim: '#2E343D',
      cabinet: '#E69F24',
      concrete: '#737A83',
      lens: '#E8F7FF',
      beacon: '#FF5522'
    },
    stadium_graphite: {
      mast: '#4F5966',
      trim: '#262C34',
      cabinet: '#3B6EA8',
      concrete: '#6F7680',
      lens: '#FFF7E0',
      beacon: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.galvanized_industrial;
  const lensHex = resolveHex(accentColor, pal.lens);

  const S = scaleVal;
  const cols = fixtureCount === 6 ? 3 : 2;
  const rows = fixtureCount === 2 ? 1 : 2;
  const plinthH = 0.36 * S;
  const rPlinthBot = 0.48 * S;
  const rPlinthTop = 0.41 * S;
  const flangeH = 0.055 * S;
  const rFlange = 0.34 * S;
  const mastBaseY = plinthH + flangeH;
  const mastH = mastHeight * S;
  const rMastBot = 0.165 * S;
  const rMastTop = 0.082 * S;
  const cabW = 0.30 * S;
  const cabH = 0.44 * S;
  const cabD = 0.15 * S;
  const cabY = mastBaseY + 0.68 * S;
  const fixW = 0.32 * S;
  const fixH = 0.22 * S;
  const fixD = 0.16 * S;
  const colStep = 0.42 * S;
  const rowStep = 0.30 * S;
  const gantryW = (cols - 1) * colStep + fixW + 0.18 * S;
  const gantryY = mastH - 0.06 * S;
  const gantryZ = rMastTop + 0.15 * S;
  const rBolt = 0.022 * S;
  const rBeacon = 0.044 * S;

  const L = strictLayout({
    S, cols, rows, fixtureCount, hasMaintenanceLadder,
    plinthH, rPlinthBot, rPlinthTop, flangeH, rFlange,
    mastBaseY, mastH, rMastBot, rMastTop,
    cabW, cabH, cabD, cabY,
    fixW, fixH, fixD, colStep, rowStep,
    gantryW, gantryY, gantryZ, rBolt, rBeacon
  });

  const mastRadAt = (y) => {
    const t = Math.max(0, Math.min(1, (y - L.mastBaseY) / Math.max(0.1, L.mastH - L.mastBaseY)));
    return L.rMastBot + (L.rMastTop - L.rMastBot) * t;
  };

  const smoothVal = roleProfile.smoothness || 2.55;

  const matConcrete = makeMat('mat_mast_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
  });
  const matMast = makeMat('mat_mast_steel', 'metal_hardware', {
    color: pal.mast, roughness: 0.30, metalness: 0.55, hdrMetalness: 0.88, microKind: 'metal', weathering: 'subtle'
  });
  const matTrim = makeMat('mat_mast_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.40, metalness: 0.48, hdrMetalness: 0.80, microKind: 'panel_lines'
  });
  const matCabinet = makeMat('mat_mast_cabinet', 'primary_surface', {
    color: pal.cabinet, roughness: 0.44, metalness: 0.22, hdrMetalness: 0.45, microKind: 'panel_lines'
  });
  const matGlass = makeMat('mat_flood_glass', 'glass_clear', {
    color: '#D8F0FF', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.32, depthWrite: false
  });
  const matLens = makeMat('mat_flood_lens', 'emissive_core', {
    color: lensHex, roughness: 0.14, metalness: 0.08,
    emissive: lensHex, emissiveIntensity: nightMode ? 1.75 : 0.14,
    dayEmissive: lensHex, dayEmissiveIntensity: 0.14,
    nightEmissive: lensHex, nightEmissiveIntensity: 1.75,
    nightUseAccent: true
  });
  const matBeacon = makeMat('mat_beacon_glow', 'emissive_core', {
    color: pal.beacon, roughness: 0.14, metalness: 0.10,
    emissive: pal.beacon, emissiveIntensity: nightMode ? 1.50 : 0.18,
    dayEmissive: pal.beacon, dayEmissiveIntensity: 0.18,
    nightEmissive: pal.beacon, nightEmissiveIntensity: 1.50
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.galvanized_industrial;
    const lHex = rHex(applied.accentColor, p.lens);
    if (matByName.mat_mast_concrete) matByName.mat_mast_concrete.color.set(p.concrete);
    if (matByName.mat_mast_steel) matByName.mat_mast_steel.color.set(p.mast);
    if (matByName.mat_mast_trim) matByName.mat_mast_trim.color.set(p.trim);
    if (matByName.mat_mast_cabinet) matByName.mat_mast_cabinet.color.set(p.cabinet);
    if (matByName.mat_flood_lens) {
      matByName.mat_flood_lens.color.set(lHex);
      setDayEmissive(matByName.mat_flood_lens, lHex, 0.14);
      setNightEmissive(matByName.mat_flood_lens, lHex, 1.75);
    }
    if (matByName.mat_beacon_glow) {
      matByName.mat_beacon_glow.color.set(p.beacon);
      setDayEmissive(matByName.mat_beacon_glow, p.beacon, 0.18);
      setNightEmissive(matByName.mat_beacon_glow, p.beacon, 1.50);
    }
  });

  // 1. Concrete Plinth, Base Flange, Gussets & Anchor Bolts
  const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0],
    [L.rPlinthBot, 0],
    [L.rPlinthBot, L.plinthH * 0.28],
    [L.rPlinthBot * 0.94, L.plinthH * 0.34],
    [L.rPlinthTop + 0.02 * S, L.plinthH * 0.88],
    [L.rPlinthTop, L.plinthH],
    [0, L.plinthH]
  ], 8));
  const plinthMesh = markNamedPart(makeMesh('mast_concrete_plinth', plinthGeo, matConcrete));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const flangeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.plinthH - 0.012 * S],
    [L.rFlange, L.plinthH - 0.012 * S],
    [L.rFlange, L.mastBaseY - 0.008 * S],
    [L.rFlange - 0.014 * S, L.mastBaseY],
    [0, L.mastBaseY]
  ], 8));
  const flangeMesh = markNamedPart(makeMesh('mast_base_flange', flangeGeo, matTrim));
  animGroup.add(flangeMesh);
  flangeGeo.dispose();

  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [0, 0],
    [L.rFlange - L.rMastBot - 0.015 * S, 0],
    [L.rFlange - L.rMastBot - 0.03 * S, 0.045 * S],
    [0, 0.24 * S]
  ], 0.024 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }));
  for (let gi = 0; gi < 4; gi++) {
    const ang = (gi * Math.PI * 0.5) + Math.PI * 0.25;
    const gusset = makeMesh(`mast_base_gusset_${gi + 1}`, gussetGeo, matMast);
    gusset.position.set(
      Math.cos(ang) * (L.rMastBot - 0.016 * S),
      L.mastBaseY - 0.008 * S,
      -Math.sin(ang) * (L.rMastBot - 0.016 * S)
    );
    gusset.rotation.y = ang;
    animGroup.add(gusset);
  }
  gussetGeo.dispose();

  const boltGeo = new THREE.CylinderGeometry(L.rBolt, L.rBolt, 0.044 * S, 6);
  for (let bi = 0; bi < 8; bi++) {
    const ang = (bi * Math.PI * 0.25) + Math.PI * 0.125;
    const bolt = makeMesh(`mast_anchor_bolt_${bi + 1}`, boltGeo, matMast);
    bolt.position.set(
      Math.cos(ang) * (L.rFlange - 0.052 * S),
      L.mastBaseY + 0.014 * S,
      Math.sin(ang) * (L.rFlange - 0.052 * S)
    );
    animGroup.add(bolt);
  }
  boltGeo.dispose();

  // 2. Tapered Polygonal Mast Shaft & Slip-Joint Collars
  const mastGeo = makeLatheProfile([
    [0, L.mastBaseY - 0.02 * S],
    [L.rMastBot, L.mastBaseY - 0.02 * S],
    [L.rMastTop, L.mastH + 0.04 * S],
    [0, L.mastH + 0.04 * S]
  ], lodSeg(12, 8));
  const mastMesh = markNamedPart(makeMesh('mast_main_shaft', mastGeo, matMast));
  animGroup.add(mastMesh);
  mastGeo.dispose();

  for (const [ci, frac] of [[1, 0.28], [2, 0.56], [3, 0.82]]) {
    const cy = L.mastBaseY + (L.mastH - L.mastBaseY) * frac;
    const cr = mastRadAt(cy);
    const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, cy - 0.045 * S],
      [cr + 0.016 * S, cy - 0.045 * S],
      [cr + 0.022 * S, cy - 0.032 * S],
      [cr + 0.022 * S, cy + 0.032 * S],
      [cr + 0.014 * S, cy + 0.045 * S],
      [0, cy + 0.045 * S]
    ], lodSeg(12, 8)));
    const collar = makeMesh(`mast_slip_collar_${ci}`, collarGeo, matTrim);
    animGroup.add(collar);
    collarGeo.dispose();
  }

  // 3. Lower Electrical Winch Cabinet, Hazard Decal, Conduit & Rear Hatch
  const cabCenterZ = mastRadAt(L.cabY) + L.cabD * 0.5 - 0.028 * S;
  const cabGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.cabW, L.cabH, L.cabD, 0.024 * S, 0.022 * S, 0.010 * S, { upAxis: '+z' }));
  const cabMesh = markNamedPart(makeMesh('mast_control_cabinet', cabGeo, matCabinet));
  cabMesh.position.set(0, L.cabY, cabCenterZ);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  const doorGeo = makeRoundedBox(L.cabW - 0.056 * S, L.cabH - 0.056 * S, 0.018 * S, 0.006 * S, 1, smoothVal);
  const cabDoorMesh = makeMesh('mast_cabinet_door', doorGeo, matTrim);
  cabDoorMesh.position.set(0, L.cabY, cabCenterZ + L.cabD * 0.5 - 0.016 * S);
  animGroup.add(cabDoorMesh);
  doorGeo.dispose();

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.072 * S, 0.022 * S, 0.005 * S, 1, 2.8));
  const latchMesh = makeMesh('mast_cabinet_latch', latchGeo, matMast);
  latchMesh.position.set(-L.cabW * 0.34, L.cabY, cabCenterZ + L.cabD * 0.5 + 0.004 * S);
  animGroup.add(latchMesh);
  latchGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_mast_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F2B830';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1E232A';
    for (let i = -h; i < w + h; i += 28) {
      ctx2d.beginPath();
      ctx2d.moveTo(i, 0);
      ctx2d.lineTo(i + 14, 0);
      ctx2d.lineTo(i - 26, h);
      ctx2d.lineTo(i - 40, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#1E232A';
    ctx2d.fillRect(14, 24, w - 28, h - 48);
    ctx2d.strokeStyle = '#F2B830';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(18, 28, w - 36, h - 56);
    ctx2d.fillStyle = '#F2B830';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HIGH VOLT', w * 0.5, h * 0.42, w - 52);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('400V MAST', w * 0.5, h * 0.65, w - 52);
  }, { width: 256, height: 192, roughness: 0.38, metalness: 0.15 });
  mountSurfaceDecal('mast_cabinet_hazard_decal', cabDoorMesh, matHazardDecal, [0.18 * S, 0.135 * S], {
    face: '+z',
    offsetUV: [0, 0.05 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Side armored power conduit (asymmetric hero detail on +X)
  const conduitPts = [
    [L.cabW * 0.46, L.cabY - 0.10 * S, cabCenterZ - 0.01 * S],
    [L.cabW * 0.66, L.cabY - 0.14 * S, cabCenterZ - 0.02 * S],
    [L.cabW * 0.68, L.plinthH + 0.16 * S, cabCenterZ * 0.65],
    [L.rPlinthTop * 0.58, L.plinthH - 0.02 * S, cabCenterZ * 0.42]
  ];
  const conduitGeo = makeTaperedTube(conduitPts, 0.018 * S, lodSeg(14, 10), 8, { capEnds: true });
  const conduitMesh = markNamedPart(makeMesh('mast_power_conduit', conduitGeo, matTrim));
  animGroup.add(conduitMesh);
  conduitGeo.dispose();

  // Rear inspection hatch & grounding lug (back_34 detail on -Z)
  const hatchY = L.mastBaseY + 0.56 * S;
  const hatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.32 * S, 0.055 * S, 0.010 * S, 1, smoothVal));
  const hatchMesh = makeMesh('mast_rear_hatch', hatchGeo, matTrim);
  hatchMesh.position.set(0, hatchY, -(mastRadAt(hatchY) + 0.012 * S));
  animGroup.add(hatchMesh);
  hatchGeo.dispose();

  // 4. Optional Maintenance Ladder & Upper Safety Cage (-X side)
  if (L.hasMaintenanceLadder) {
    const ladY0 = L.mastBaseY + 0.32 * S;
    const ladY1 = L.mastH - 0.24 * S;
    const ladOff = 0.125 * S;
    const stileHalfZ = 0.105 * S;

    for (const [si, sz] of [[1, -stileHalfZ], [2, stileHalfZ]]) {
      const stilePts = [
        [-(mastRadAt(ladY0) + ladOff), ladY0, sz],
        [-(mastRadAt((ladY0 + ladY1) * 0.5) + ladOff), (ladY0 + ladY1) * 0.5, sz],
        [-(mastRadAt(ladY1) + ladOff), ladY1, sz]
      ];
      const stileGeo = makeTaperedTube(stilePts, 0.014 * S, lodSeg(12, 8), 8, { capEnds: true });
      const stileMesh = markNamedPart(makeMesh(`mast_ladder_stile_${si}`, stileGeo, matMast));
      animGroup.add(stileMesh);
      stileGeo.dispose();
    }

    const rungCount = Math.max(5, Math.floor((ladY1 - ladY0) / (0.36 * S)));
    for (let ri = 0; ri < rungCount; ri++) {
      const ry = ladY0 + ((ri + 0.5) / rungCount) * (ladY1 - ladY0);
      const rx = -(mastRadAt(ry) + ladOff);
      makeStrutBetween(`mast_ladder_rung_${ri + 1}`, [rx, ry, -stileHalfZ], [rx, ry, stileHalfZ], 0.010 * S, matTrim, {
        embed: 0.008 * S, radialSeg: 6, parent: animGroup
      });
      if (ri === 0 || ri === rungCount - 1 || ri % 3 === 0) {
        makeStrutBetween(`mast_ladder_bracket_${ri + 1}`, [0, ry, -stileHalfZ * 0.72], [rx, ry, -stileHalfZ], 0.011 * S, matTrim, {
          embed: 0.012 * S, radialSeg: 6, parent: animGroup
        });
        makeStrutBetween(`mast_ladder_bracket_b_${ri + 1}`, [0, ry, stileHalfZ * 0.72], [rx, ry, stileHalfZ], 0.011 * S, matTrim, {
          embed: 0.012 * S, radialSeg: 6, parent: animGroup
        });
      }
    }

    // 3 upper safety cage hoops
    for (const [hi, hf] of [[1, 0.68], [2, 0.83], [3, 0.96]]) {
      const hy = ladY0 + (ladY1 - ladY0) * hf;
      const hx = -(mastRadAt(hy) + ladOff);
      const rCage = 0.165 * S;
      const hoopPts = [
        [hx, hy, -stileHalfZ],
        [hx - rCage * 0.75, hy, -stileHalfZ * 1.15],
        [hx - rCage * 1.15, hy, 0],
        [hx - rCage * 0.75, hy, stileHalfZ * 1.15],
        [hx, hy, stileHalfZ]
      ];
      const hoopGeo = makeTaperedTube(hoopPts, 0.010 * S, 10, 6, { capEnds: true });
      const hoopMesh = makeMesh(`mast_cage_hoop_${hi}`, hoopGeo, matMast);
      animGroup.add(hoopMesh);
      hoopGeo.dispose();
    }
  }

  // 5. Crown Pulley Cap, Aviation Beacon & Lightning Rods
  const crownGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.mastH - 0.06 * S],
    [L.rMastTop + 0.052 * S, L.mastH - 0.06 * S],
    [L.rMastTop + 0.060 * S, L.mastH + 0.06 * S],
    [L.rMastTop + 0.036 * S, L.mastH + 0.14 * S],
    [0, L.mastH + 0.14 * S]
  ], lodSeg(12, 8)));
  const crownMesh = markNamedPart(makeMesh('mast_crown_cap', crownGeo, matTrim));
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const beaconBaseGeo = makeLatheProfile([
    [0, L.mastH + 0.13 * S],
    [L.rBeacon * 1.25, L.mastH + 0.13 * S],
    [L.rBeacon * 1.10, L.mastH + 0.19 * S],
    [0, L.mastH + 0.19 * S]
  ], 10);
  const beaconBase = makeMesh('mast_beacon_base', beaconBaseGeo, matTrim);
  animGroup.add(beaconBase);
  beaconBaseGeo.dispose();

  const beaconDomeGeo = new THREE.SphereGeometry(L.rBeacon, 10, 8);
  const beaconDome = markNamedPart(makeMesh('mast_aviation_beacon', beaconDomeGeo, matBeacon, false));
  beaconDome.position.set(0, L.mastH + 0.21 * S, 0);
  animGroup.add(beaconDome);
  beaconDomeGeo.dispose();

  for (const [li, lx] of [[1, -0.075 * S], [2, 0.075 * S]]) {
    makeStrutBetween(`mast_lightning_rod_${li}`, [lx, L.mastH + 0.10 * S, -0.02 * S], [lx * 1.15, L.mastH + 0.44 * S, -0.02 * S], [0.009 * S, 0.004 * S], matMast, {
      embed: 0.015 * S, radialSeg: 6, parent: animGroup
    });
  }

  // Structural neck & twin diagonal braces bridging mast to floodlight head pivot
  makeStrutBetween('mast_gantry_neck', [0, L.gantryY, -0.02 * S], [0, L.gantryY, L.gantryZ + 0.02 * S], 0.034 * S, matTrim, {
    embed: 0.02 * S, radialSeg: 8, parent: animGroup
  });
  for (const [bi, bx] of [[1, -1], [2, 1]]) {
    makeStrutBetween(
      `mast_gantry_brace_${bi}`,
      [bx * (L.rMastTop * 0.72), L.mastH - 0.48 * S, L.rMastTop * 0.55],
      [bx * Math.min(L.gantryW * 0.34, 0.32 * S), L.gantryY, L.gantryZ],
      0.022 * S,
      matMast,
      { embed: 0.02 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // Twin curved feeder cables from crown cap into rear of gantry
  for (const [fi, fx] of [[1, -0.06 * S], [2, 0.06 * S]]) {
    const cablePts = [
      [fx, L.mastH + 0.06 * S, L.rMastTop * 0.72],
      [fx * 1.4, L.mastH - 0.08 * S, L.gantryZ * 0.62],
      [fx * 1.6, L.gantryY - 0.02 * S, L.gantryZ - 0.02 * S]
    ];
    const cableGeo = makeTaperedTube(cablePts, 0.011 * S, 10, 6, { capEnds: true });
    const cableMesh = makeMesh(`mast_feeder_cable_${fi}`, cableGeo, matTrim);
    animGroup.add(cableMesh);
    cableGeo.dispose();
  }

  // 6. Floodlight Gantry Head Assembly (Zeroed Rest Pose Pivot + Downward Aim Offset)
  const headPivot = markNamedPart(mountPivotAtLocal('head_tilt_pivot', animGroup, [0, L.gantryY, L.gantryZ], {
    role: 'lamp_aim',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-20, 45] }
  }));
  const headOffset = makeOffsetGroup(headPivot, 'head_tilt_offset', { rot: [0.34, 0, 0] });

  const mainBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gantryW, 0.082 * S, 0.092 * S, 0.014 * S, 1, smoothVal));
  const mainBar = markNamedPart(makeMesh('gantry_crossbar_lower', mainBarGeo, matMast));
  headOffset.add(mainBar);
  mainBarGeo.dispose();

  if (L.rows === 2) {
    const upperBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.gantryW, 0.070 * S, 0.080 * S, 0.012 * S, 1, smoothVal));
    const upperBar = markNamedPart(makeMesh('gantry_crossbar_upper', upperBarGeo, matMast));
    upperBar.position.set(0, L.rowStep, 0);
    headOffset.add(upperBar);
    upperBarGeo.dispose();

    const stX = L.gantryW * 0.44;
    for (const [si, sx] of [[1, -stX], [2, stX]]) {
      makeStrutBetween(`gantry_stanchion_${si}`, [sx, 0, 0], [sx, L.rowStep, 0], 0.024 * S, matTrim, {
        embed: 0.015 * S, radialSeg: 8, parent: headOffset
      });
    }
  }

  // Rear LED driver & ballast box on -Z of gantry (back_34 & top_down silhouette detail)
  const driverGeo = bakeConvexEdgeHighlight(makeRoundedBox(Math.min(L.gantryW * 0.56, 0.46 * S), 0.14 * S, 0.11 * S, 0.014 * S, 1, smoothVal));
  const driverBox = markNamedPart(makeMesh('gantry_driver_box', driverGeo, matCabinet));
  driverBox.position.set(0, L.rows === 2 ? L.rowStep * 0.48 : 0.02 * S, -0.085 * S);
  headOffset.add(driverBox);
  driverGeo.dispose();

  // Modular Floodlight Luminaires (2, 4, or 6 units)
  const housingGeo = bakeConvexEdgeHighlight(makeRecessedPanel(L.fixW, L.fixH, L.fixD, 0.026 * S, 0.044 * S, 0.012 * S, { upAxis: '+z' }));
  const lensGeo = makeRoundedBox(L.fixW - 0.062 * S, L.fixH - 0.062 * S, 0.016 * S, 0.005 * S, 1, 2.6);
  const glassGeo = makeRoundedBox(L.fixW - 0.056 * S, L.fixH - 0.056 * S, 0.010 * S, 0.004 * S, 1, 2.6);
  const visorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.fixW + 0.014 * S, 0.018 * S, 0.095 * S, 0.005 * S, 1, 2.8));
  const finGeo = makeRoundedBox(L.fixW - 0.045 * S, 0.016 * S, 0.032 * S, 0.004 * S, 1, 2.8);
  const yokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.fixW * 0.62, 0.024 * S, 0.088 * S, 0.006 * S, 1, 2.8));

  let fixIdx = 0;
  for (let r = 0; r < L.rows; r++) {
    for (let c = 0; c < L.cols; c++) {
      fixIdx += 1;
      const fx = (c - (L.cols - 1) * 0.5) * L.colStep;
      const fy = r * L.rowStep;
      const fz = 0.125 * S;

      const yoke = makeMesh(`floodlight_yoke_${fixIdx}`, yokeGeo, matTrim);
      yoke.position.set(fx, fy, 0.045 * S);
      headOffset.add(yoke);

      const body = markNamedPart(makeMesh(`floodlight_housing_${fixIdx}`, housingGeo, matTrim));
      body.position.set(fx, fy + 0.015 * S, fz);
      headOffset.add(body);

      const lens = makeMesh(`floodlight_lens_${fixIdx}`, lensGeo, matLens, false);
      lens.position.set(fx, fy + 0.015 * S, fz + L.fixD * 0.5 - 0.032 * S);
      headOffset.add(lens);

      const glass = makeMesh(`floodlight_glass_${fixIdx}`, glassGeo, matGlass, false);
      glass.position.set(fx, fy + 0.015 * S, fz + L.fixD * 0.5 - 0.014 * S);
      headOffset.add(glass);

      const visor = makeMesh(`floodlight_visor_${fixIdx}`, visorGeo, matMast);
      visor.position.set(fx, fy + 0.015 * S + L.fixH * 0.5 + 0.006 * S, fz + 0.042 * S);
      visor.rotation.x = 0.16;
      headOffset.add(visor);

      for (const [fi, fOffY] of [[1, -0.055 * S], [2, 0], [3, 0.055 * S]]) {
        const fin = makeMesh(`floodlight_fin_${fixIdx}_${fi}`, finGeo, matMast);
        fin.position.set(fx, fy + 0.015 * S + fOffY, fz - L.fixD * 0.5 - 0.008 * S);
        headOffset.add(fin);
      }
    }
  }
  housingGeo.dispose(); lensGeo.dispose(); glassGeo.dispose();
  visorGeo.dispose(); finGeo.dispose(); yokeGeo.dispose();

  // 7. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.mastH + 0.25 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('wall_mount', animGroup, [0, L.cabY + 0.52 * S, mastRadAt(L.cabY + 0.52 * S) + 0.01 * S], [0, 0, 0], {
    accepts: ['prop_small', 'tool']
  });
  addSocket('vfx_emitter', headOffset, [0, (L.rows - 1) * L.rowStep * 0.5, 0.24 * S], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });

  addAutoCollider([plinthMesh, mastMesh, cabMesh], {
    name: 'col_mast_tower',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(headOffset, {
    name: 'col_floodlight_gantry',
    type: 'box',
    parentNode: headOffset,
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