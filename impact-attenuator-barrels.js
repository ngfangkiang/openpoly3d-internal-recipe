// Asset: impact_attenuator_barrels | Pack: destructible_debris | OpenPoly3D V1.0 Recipe
// Sand-filled highway gore crash-cushion barrel array with concrete plinth, steel curbs, and optional chevron beacon gantry.
export const meta = {
  id: 'impact_attenuator_barrels',
  name: 'Impact Attenuator Barrels',
  pack: 'destructible_debris',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.6,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'destructible_barrier', 'roadside_hazard', 'customizable_colorway'],
  sceneTags: ['highway', 'roadside', 'attenuator', 'barrels', 'crash_cushion', 'hazard', 'traffic', 'safety', 'destructible'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of lead attenuator barrel lid for mounting warning beacons, cones, or small props',
    front_entry: 'Front approach centerline (+Z) for aligning highway gore markers or lane guides'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'highway_yellow',
      options: ['highway_yellow', 'workzone_orange', 'tunnel_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    barrelHeight: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.80,
      max: 1.16,
      step: 0.04
    },
    scale: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.75,
      max: 1.35,
      step: 0.05
    },
    arrayRows: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasChevronSign: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Highway Gore Array',
      values: { colorway: 'highway_yellow', accentColor: '', barrelHeight: 0.96, scale: 1.0, arrayRows: 3, hasChevronSign: true, nightMode: false }
    },
    compact_min: {
      label: 'Compact 3-Barrel Buffer',
      values: { colorway: 'workzone_orange', accentColor: '', barrelHeight: 0.82, scale: 0.80, arrayRows: 2, hasChevronSign: false, nightMode: false }
    },
    grand_max: {
      label: 'Heavy Express 9-Barrel',
      values: { colorway: 'highway_yellow', accentColor: '', barrelHeight: 1.12, scale: 1.20, arrayRows: 4, hasChevronSign: true, nightMode: false }
    },
    night_or_state: {
      label: 'Night Beacon Attenuator',
      values: { colorway: 'tunnel_slate', accentColor: '#FF9E2C', barrelHeight: 0.98, scale: 1.0, arrayRows: 3, hasChevronSign: true, nightMode: true }
    },
    alt_silhouette: {
      label: 'Open Workzone Wedge',
      values: { colorway: 'workzone_orange', accentColor: '#00E5FF', barrelHeight: 0.90, scale: 1.05, arrayRows: 4, hasChevronSign: false, nightMode: false }
    }
  },
  relatedAssets: [
    'highway_concrete_jersey_barrier',
    'roadside_chevron_sign',
    'solar_traffic_beacon_cone',
    'steel_guardrail_end_terminal'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeStrutBetween,
    makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['highway_yellow', 'workzone_orange', 'tunnel_slate'], 'highway_yellow');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const barrelHeight = clamp(options.barrelHeight, 0.80, 1.16, 0.96);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);
  const arrayRows = clampInt(options.arrayRows, 2, 4, 3);
  const hasChevronSign = options.hasChevronSign !== undefined ? Boolean(options.hasChevronSign) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, barrelHeight, scale: scaleVal, arrayRows, hasChevronSign, nightMode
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
    highway_yellow: { barrel: '#F2B824', lid: '#2C3138', pad: '#7D848E', steel: '#8B96A4', steelDark: '#3A414A', reflect: '#FFF4CC', beacon: '#FF9E2C' },
    workzone_orange: { barrel: '#E86825', lid: '#272B31', pad: '#777D86', steel: '#8E98A4', steelDark: '#383E46', reflect: '#F4F8FC', beacon: '#FF9E2C' },
    tunnel_slate: { barrel: '#E5A922', lid: '#242930', pad: '#606873', steel: '#7D8896', steelDark: '#2E343D', reflect: '#D9F6FF', beacon: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.highway_yellow;
  const beaconHex = resolveHex(accentColor, pal.beacon);

  const S = scaleVal;
  const rBarrelBot = 0.245 * S;
  const rBarrelMid = 0.282 * S;
  const rBarrelTop = 0.305 * S;
  const rLid = 0.324 * S;
  const barrelH = barrelHeight * S;
  const lidH = 0.068 * S;
  const pitchX = rLid * 2 + 0.062 * S;
  const pitchZ = rLid * 2 + 0.052 * S;
  const padH = 0.084 * S;
  const maxCols = arrayRows >= 3 ? 3 : 2;
  const signClearZ = hasChevronSign ? 0.30 * S : 0.0;
  const padW = (maxCols - 1) * pitchX + rLid * 2 + 0.24 * S;
  const padD = (arrayRows - 1) * pitchZ + rLid * 2 + 0.28 * S + signClearZ;
  const frontRowZ = (arrayRows - 1) * pitchZ * 0.5 + signClearZ * 0.5;
  const rearRowZ = frontRowZ - (arrayRows - 1) * pitchZ;
  const signZ = rearRowZ - rLid - 0.16 * S;
  const signW = Math.min(padW * 0.82, 1.56 * S);
  const signH = 0.62 * S;
  const signPostH = barrelH + lidH + 0.58 * S;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.65, 2.5);

  const L = strictLayout({
    S, rBarrelBot, rBarrelMid, rBarrelTop, rLid, barrelH, lidH,
    pitchX, pitchZ, padH, maxCols, signClearZ, padW, padD,
    frontRowZ, rearRowZ, signZ, signW, signH, signPostH, smooth,
    arrayRows, hasChevronSign: hasChevronSign ? 1 : 0
  });

  const matBarrel = makeMat('mat_attenuator_barrel', 'primary_surface', {
    color: pal.barrel, roughness: 0.42, metalness: 0.04, weathering: 'subtle'
  });
  const matLid = makeMat('mat_attenuator_lid', 'secondary_trim', {
    color: pal.lid, roughness: 0.72, metalness: 0.04, microKind: 'rubber', weathering: 'subtle'
  });
  const matPad = makeMat('mat_gore_concrete', 'stone_mineral', {
    color: pal.pad, roughness: 0.88, metalness: 0.02, microKind: 'stone', weathering: 'subtle'
  });
  const matSteel = makeMat('mat_galvanized_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal', weathering: 'subtle'
  });
  const matSteelDark = makeMat('mat_dark_steel', 'metal_hardware', {
    color: pal.steelDark, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.84
  });
  const matReflect = makeMat('mat_reflective_band', 'emissive_core', {
    color: pal.reflect, roughness: 0.16, metalness: 0.14,
    emissive: pal.reflect, emissiveIntensity: nightMode ? 0.85 : 0.04,
    dayEmissive: pal.reflect, dayEmissiveIntensity: 0.04,
    nightEmissive: pal.reflect, nightEmissiveIntensity: 0.85
  });
  const matBeaconLens = makeMat('mat_beacon_lens', 'emissive_core', {
    color: beaconHex, roughness: 0.12, metalness: 0.12,
    emissive: beaconHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: beaconHex, dayEmissiveIntensity: 0.22,
    nightEmissive: beaconHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matSolarCell = makeMat('mat_solar_cell', 'glass_clear', {
    color: '#1E3A5F', roughness: 0.14, metalness: 0.38, hdrMetalness: 0.65
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.highway_yellow;
    const bHex = rHex(applied.accentColor, p.beacon);
    if (matByName.mat_attenuator_barrel) matByName.mat_attenuator_barrel.color.set(p.barrel);
    if (matByName.mat_attenuator_lid) matByName.mat_attenuator_lid.color.set(p.lid);
    if (matByName.mat_gore_concrete) matByName.mat_gore_concrete.color.set(p.pad);
    if (matByName.mat_galvanized_steel) matByName.mat_galvanized_steel.color.set(p.steel);
    if (matByName.mat_dark_steel) matByName.mat_dark_steel.color.set(p.steelDark);
    if (matByName.mat_reflective_band) {
      matByName.mat_reflective_band.color.set(p.reflect);
      setDayEmissive(matByName.mat_reflective_band, p.reflect, 0.04);
      setNightEmissive(matByName.mat_reflective_band, p.reflect, 0.85);
    }
    if (matByName.mat_beacon_lens) {
      matByName.mat_beacon_lens.color.set(bHex);
      setDayEmissive(matByName.mat_beacon_lens, bHex, 0.22);
      setNightEmissive(matByName.mat_beacon_lens, bHex, 1.55);
    }
  });

  // Concrete gore pad + front bumper apron + steel restraint curbs
  const padGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.padW, L.padH, L.padD, 0.018 * S, 2, L.smooth));
  const padMesh = markNamedPart(makeMesh('gore_concrete_pad', padGeo, matPad));
  padMesh.position.set(0, L.padH * 0.5, 0);
  animGroup.add(padMesh);
  padGeo.dispose();

  const apronW = L.rLid * 2 + 0.26 * S;
  const apronH = L.padH * 0.78;
  const apronD = 0.22 * S;
  const apronGeo = bakeConvexEdgeHighlight(makeRoundedBox(apronW, apronH, apronD, 0.016 * S, 2, L.smooth));
  const apronMesh = markNamedPart(makeMesh('gore_front_apron', apronGeo, matPad));
  apronMesh.position.set(0, apronH * 0.5, L.padD * 0.5 + apronD * 0.42);
  animGroup.add(apronMesh);
  apronGeo.dispose();

  const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.064 * S, L.padD - 0.14 * S, 0.010 * S, 1, 2.5));
  const rearStopGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.padW - 0.16 * S, 0.072 * S, 0.076 * S, 0.012 * S, 1, 2.5));
  const boltGeo = new THREE.CylinderGeometry(0.014 * S, 0.016 * S, 0.022 * S, 6);

  for (const sx of [-1, 1]) {
    const sideTag = sx > 0 ? 'l' : 'r';
    const curb = markNamedPart(makeMesh(`steel_curb_rail_${sideTag}`, curbGeo, matSteelDark));
    curb.position.set(sx * (L.padW * 0.5 - 0.058 * S), L.padH + 0.022 * S, 0);
    animGroup.add(curb);

    for (const [bi, bz] of [[1, -L.padD * 0.36], [2, 0], [3, L.padD * 0.36]]) {
      const bolt = makeMesh(`curb_anchor_bolt_${sideTag}_${bi}`, boltGeo, matSteel);
      bolt.position.set(sx * (L.padW * 0.5 - 0.058 * S), L.padH + 0.058 * S, bz);
      animGroup.add(bolt);
    }
  }
  const rearStop = markNamedPart(makeMesh('steel_rear_stop_beam', rearStopGeo, matSteelDark));
  rearStop.position.set(0, L.padH + 0.028 * S, -L.padD * 0.5 + 0.068 * S);
  animGroup.add(rearStop);
  curbGeo.dispose();
  rearStopGeo.dispose();
  boltGeo.dispose();

  // Shared barrel lathe geometries (watertight [0, y0] .. [0, y1])
  const radialSeg = lodSeg(16, 10);
  const bH = L.barrelH;
  const barrelProfile = [
    [0, 0],
    [L.rBarrelBot * 1.04, 0],
    [L.rBarrelBot * 1.04, bH * 0.055],
    [L.rBarrelBot, bH * 0.085],
    [L.rBarrelBot * 1.05, bH * 0.26],
    [L.rBarrelMid * 0.99, bH * 0.30],
    [L.rBarrelMid * 1.04, bH * 0.34],
    [L.rBarrelMid, bH * 0.38],
    [L.rBarrelMid * 1.01, bH * 0.58],
    [L.rBarrelMid * 1.055, bH * 0.62],
    [L.rBarrelTop * 0.97, bH * 0.66],
    [L.rBarrelTop * 1.01, bH * 0.88],
    [L.rBarrelTop * 1.045, bH * 0.95],
    [L.rBarrelTop * 0.96, bH],
    [0, bH]
  ];
  const barrelGeo = makeLatheProfile(barrelProfile, radialSeg, null, 38);

  const lH = L.lidH;
  const lidProfile = [
    [0, 0],
    [L.rLid * 0.96, 0],
    [L.rLid, lH * 0.22],
    [L.rLid, lH * 0.68],
    [L.rLid * 0.93, lH * 0.88],
    [L.rLid * 0.78, lH * 0.94],
    [L.rLid * 0.72, lH],
    [0, lH]
  ];
  const lidGeo = makeLatheProfile(lidProfile, radialSeg, null, 34);

  const rBand = L.rBarrelMid * 1.028;
  const bandProfile = [
    [0, bH * 0.40],
    [rBand, bH * 0.40],
    [rBand + 0.005 * S, bH * 0.42],
    [rBand + 0.005 * S, bH * 0.55],
    [rBand, bH * 0.57],
    [0, bH * 0.57]
  ];
  const bandGeo = makeLatheProfile(bandProfile, radialSeg, null, 30);

  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.056 * S, 0.072 * S, 0.008 * S, 1, 2.4));

  // Build wedge rows (row 0 = 1 lead barrel at +Z, row 1 = 2, row 2 = 3, row 3 = 3)
  const rowCounts = [1, 2, 3, 3].slice(0, L.arrayRows);
  const barrelCoords = [];
  let leadBarrelMesh = null;
  let leadLidMesh = null;
  let rearLeftBarrelMesh = null;
  let rearRightBarrelMesh = null;
  let barrelIdx = 0;

  for (let r = 0; r < rowCounts.length; r++) {
    const cols = rowCounts[r];
    const bz = L.frontRowZ - r * L.pitchZ;
    for (let c = 0; c < cols; c++) {
      barrelIdx++;
      const bx = (c - (cols - 1) * 0.5) * L.pitchX;
      barrelCoords.push({ row: r, col: c, cols, x: bx, z: bz });

      const body = makeMesh(`attenuator_barrel_${barrelIdx}`, barrelGeo, matBarrel);
      body.position.set(bx, L.padH - 0.008 * S, bz);
      if (r === 0) {
        markNamedPart(body);
        leadBarrelMesh = body;
      }
      if (r === rowCounts.length - 1 && c === 0) rearRightBarrelMesh = body;
      if (r === rowCounts.length - 1 && c === cols - 1) rearLeftBarrelMesh = body;
      animGroup.add(body);

      const band = makeMesh(`barrel_reflect_band_${barrelIdx}`, bandGeo, matReflect);
      band.position.set(bx, L.padH - 0.008 * S, bz);
      animGroup.add(band);

      const lid = makeMesh(`attenuator_lid_${barrelIdx}`, lidGeo, matLid);
      lid.position.set(bx, L.padH + L.barrelH - 0.022 * S, bz);
      if (r === 0) {
        markNamedPart(lid);
        leadLidMesh = lid;
      }
      animGroup.add(lid);

      for (const sx of [-1, 1]) {
        const latch = makeMesh(`lid_latch_${barrelIdx}_${sx > 0 ? 'l' : 'r'}`, latchGeo, matLid);
        latch.position.set(bx + sx * (L.rLid - 0.006 * S), L.padH + L.barrelH - 0.004 * S, bz);
        animGroup.add(latch);
      }
    }
  }
  barrelGeo.dispose();
  lidGeo.dispose();
  bandGeo.dispose();
  latchGeo.dispose();

  // Inter-row steel retention cables along outer flanks
  const tetherY = L.padH + L.barrelH * 0.34;
  for (let r = 0; r < rowCounts.length - 1; r++) {
    const currRow = barrelCoords.filter((b) => b.row === r);
    const nextRow = barrelCoords.filter((b) => b.row === r + 1);
    const cLeft = currRow[currRow.length - 1];
    const nLeft = nextRow[nextRow.length - 1];
    const cRight = currRow[0];
    const nRight = nextRow[0];

    makeStrutBetween(
      `restraint_cable_l_${r + 1}`,
      [cLeft.x + L.rBarrelMid * 0.88, tetherY, cLeft.z],
      [nLeft.x + L.rBarrelMid * 0.88, tetherY, nLeft.z],
      0.014 * S,
      matSteel,
      { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
    );
    makeStrutBetween(
      `restraint_cable_r_${r + 1}`,
      [cRight.x - L.rBarrelMid * 0.88, tetherY, cRight.z],
      [nRight.x - L.rBarrelMid * 0.88, tetherY, nRight.z],
      0.014 * S,
      matSteel,
      { embed: 0.022 * S, radialSeg: 8, parent: animGroup }
    );
  }

  // Asymmetric hero focal accent: left-flank roadside delineator reflector post
  const delinX = L.padW * 0.5 - 0.058 * S;
  const delinZ = L.frontRowZ - 0.14 * S;
  const delinPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.56 * S, 0.044 * S, 0.008 * S, 1, 2.4));
  const delinPost = markNamedPart(makeMesh('flank_delineator_post', delinPostGeo, matSteel));
  delinPost.position.set(delinX, L.padH + 0.27 * S, delinZ);
  animGroup.add(delinPost);
  delinPostGeo.dispose();

  const delinTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.12 * S, 0.052 * S, 0.008 * S, 1, 2.4));
  const delinTab = makeMesh('flank_delineator_reflector', delinTabGeo, matReflect);
  delinTab.position.set(delinX, L.padH + 0.46 * S, delinZ);
  animGroup.add(delinTab);
  delinTabGeo.dispose();

  // Stencil decals on lead barrel front, top cap, and rear barrels
  const matFrontStencil = makeCanvasDecal('mat_barrel_front_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2228';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F2B824';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2B824';
    ctx2d.font = 'bold 44px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('200 LB', w * 0.5, h * 0.40, w - 32);
    ctx2d.fillStyle = '#EEF3F8';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('SAND FILL', w * 0.5, h * 0.74, w - 32);
  }, { width: 256, height: 128, roughness: 0.36, metalness: 0.08 });

  if (leadBarrelMesh) {
    mountSurfaceDecal('lead_barrel_weight_stencil', leadBarrelMesh, matFrontStencil, [0.22 * S, 0.11 * S], {
      face: '+z',
      offsetUV: [0, 0.18 * S],
      surfaceOffset: 0.005 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });
  }

  const matTopDial = makeCanvasDecal('mat_barrel_top_emblem', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#252A32';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#F2B824';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2B824';
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - w * 0.24);
    ctx2d.lineTo(cx + w * 0.18, cy + w * 0.12);
    ctx2d.lineTo(cx - w * 0.18, cy + w * 0.12);
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#1E2228';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('!', cx, cy + w * 0.01, w * 0.3);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.42, metalness: 0.06 });

  if (leadLidMesh) {
    mountSurfaceDecal('lead_lid_hazard_dial', leadLidMesh, matTopDial, [L.rLid * 1.15, L.rLid * 1.15], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  const matRearStencil = makeCanvasDecal('mat_barrel_rear_stencil', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#222730';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D8E0EA';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2B824';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('700 LB', w * 0.5, h * 0.42, w - 28);
    ctx2d.fillStyle = '#D8E0EA';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('DOT-A1', w * 0.5, h * 0.75, w - 28);
  }, { width: 256, height: 128, roughness: 0.40, metalness: 0.08 });

  if (rearLeftBarrelMesh) {
    mountSurfaceDecal('rear_barrel_stencil_l', rearLeftBarrelMesh, matRearStencil, [0.20 * S, 0.10 * S], {
      face: '-z',
      offsetUV: [0, 0.16 * S],
      surfaceOffset: 0.005 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });
  }
  if (rearRightBarrelMesh && rearRightBarrelMesh !== rearLeftBarrelMesh) {
    mountSurfaceDecal('rear_barrel_stencil_r', rearRightBarrelMesh, matRearStencil, [0.20 * S, 0.10 * S], {
      face: '-z',
      offsetUV: [0, 0.16 * S],
      surfaceOffset: 0.005 * S,
      conformToSurface: 'auto',
      parent: animGroup
    });
  }

  // Optional rear chevron gore sign gantry + twin solar amber beacons
  if (hasChevronSign) {
    const postOffsetX = L.signW * 0.34;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, L.signPostH, 0.068 * S, 0.010 * S, 1, 2.5));
    const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.028 * S, 0.16 * S, 0.006 * S, 1, 2.5));
    const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.048 * S, 0.092 * S, 0.008 * S, 1, 2.5));

    const signCenterY = L.padH + L.signPostH - L.signH * 0.48;

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const post = markNamedPart(makeMesh(`chevron_sign_post_${sideTag}`, postGeo, matSteel));
      post.position.set(sx * postOffsetX, L.padH + L.signPostH * 0.5 - 0.012 * S, L.signZ);
      animGroup.add(post);

      const flange = makeMesh(`chevron_post_flange_${sideTag}`, flangeGeo, matSteelDark);
      flange.position.set(sx * postOffsetX, L.padH + 0.010 * S, L.signZ);
      animGroup.add(flange);

      for (const [ci, cy] of [[1, signCenterY - L.signH * 0.28], [2, signCenterY + L.signH * 0.28]]) {
        const clampMesh = makeMesh(`chevron_bracket_${sideTag}_${ci}`, clampGeo, matSteelDark);
        clampMesh.position.set(sx * postOffsetX, cy, L.signZ);
        animGroup.add(clampMesh);
      }
    }
    postGeo.dispose();
    flangeGeo.dispose();
    clampGeo.dispose();

    const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW * 0.90, 0.044 * S, 0.036 * S, 0.008 * S, 1, 2.5));
    for (const [ri, ry] of [[1, signCenterY - L.signH * 0.28], [2, signCenterY + L.signH * 0.28]]) {
      const rail = makeMesh(`chevron_rear_rail_${ri}`, railGeo, matSteel);
      rail.position.set(0, ry, L.signZ + 0.028 * S);
      animGroup.add(rail);
    }
    railGeo.dispose();

    const boardGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.signW, L.signH, 0.036 * S, 0.012 * S, 2, L.smooth));
    const boardMesh = markNamedPart(makeMesh('chevron_sign_board', boardGeo, matSteel));
    boardMesh.position.set(0, signCenterY, L.signZ + 0.062 * S);
    animGroup.add(boardMesh);
    boardGeo.dispose();

    const matChevronDecal = makeCanvasDecal('mat_chevron_gore_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F2B824';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = '#1E2228';
      const stripeW = 54;
      const midX = w * 0.5;
      for (let i = -2; i < 6; i++) {
        const ox = i * stripeW * 2;
        ctx2d.beginPath();
        ctx2d.moveTo(midX - ox, 16);
        ctx2d.lineTo(midX - ox - stripeW, 16);
        ctx2d.lineTo(midX - ox - stripeW - 76, h * 0.5);
        ctx2d.lineTo(midX - ox - stripeW, h - 16);
        ctx2d.lineTo(midX - ox, h - 16);
        ctx2d.lineTo(midX - ox - 76, h * 0.5);
        ctx2d.closePath();
        ctx2d.fill();

        ctx2d.beginPath();
        ctx2d.moveTo(midX + ox, 16);
        ctx2d.lineTo(midX + ox + stripeW, 16);
        ctx2d.lineTo(midX + ox + stripeW + 76, h * 0.5);
        ctx2d.lineTo(midX + ox + stripeW, h - 16);
        ctx2d.lineTo(midX + ox, h - 16);
        ctx2d.lineTo(midX + ox + 76, h * 0.5);
        ctx2d.closePath();
        ctx2d.fill();
      }
      ctx2d.strokeStyle = '#1E2228';
      ctx2d.lineWidth = 14;
      ctx2d.strokeRect(7, 7, w - 14, h - 14);
    }, { width: 512, height: 256, roughness: 0.24, metalness: 0.12 });

    mountSurfaceDecal('chevron_front_graphic', boardMesh, matChevronDecal, [L.signW * 0.94, L.signH * 0.90], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const matSignBackLabel = makeCanvasDecal('mat_sign_back_label', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#EAEFF5';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#2C3138';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(6, 6, w - 12, h - 12);
      ctx2d.fillStyle = '#1E2228';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('HWY SAFETY UNIT', w * 0.5, h * 0.38, w - 24);
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.fillText('INSPECTED 2026', w * 0.5, h * 0.72, w - 24);
    }, { width: 256, height: 128, roughness: 0.45, metalness: 0.05 });

    mountSurfaceDecal('chevron_back_inspection_tag', boardMesh, matSignBackLabel, [0.34 * S, 0.17 * S], {
      face: '-z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    // Twin solar amber strobe beacons atop the sign board
    const beaconBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.072 * S, 0.14 * S, 0.012 * S, 1, 2.4));
    const beaconLensGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.064 * S, 1)));
    const solarPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.018 * S, 0.12 * S, 0.004 * S, 1, 2.4));
    const beaconY = signCenterY + L.signH * 0.5 + 0.032 * S;

    for (const sx of [-1, 1]) {
      const sideTag = sx > 0 ? 'l' : 'r';
      const bx = sx * postOffsetX;
      const bBase = markNamedPart(makeMesh(`solar_beacon_base_${sideTag}`, beaconBaseGeo, matSteelDark));
      bBase.position.set(bx, beaconY, L.signZ + 0.056 * S);
      animGroup.add(bBase);

      const lens = makeMesh(`solar_beacon_lens_${sideTag}`, beaconLensGeo, matBeaconLens, false);
      lens.position.set(bx, beaconY + 0.076 * S, L.signZ + 0.056 * S);
      animGroup.add(lens);

      const solar = makeMesh(`solar_panel_${sideTag}`, solarPanelGeo, matSolarCell);
      solar.position.set(bx, beaconY + 0.044 * S, L.signZ - 0.034 * S);
      solar.rotation.x = -0.32;
      animGroup.add(solar);
    }
    beaconBaseGeo.dispose();
    beaconLensGeo.dispose();
    solarPanelGeo.dispose();
  }

  // Standard sockets & analytical collider
  addSocket('top_stack', animGroup, [0, L.padH + L.barrelH + L.lidH - 0.022 * S, L.frontRowZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status', 'pickup']
  });
  addSocket('front_entry', animGroup, [0, 0, L.padD * 0.5 + apronD * 0.92], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_impact']
  });
  addAutoCollider(animGroup, {
    name: 'col_attenuator_array',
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