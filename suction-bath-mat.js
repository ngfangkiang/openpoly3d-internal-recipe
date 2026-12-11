// Asset: suction_bath_mat | Pack: interior | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi ergonomic suction bath mat with flared underside cups, drainage ports, tactile tread patterns, optional heel scrubber, and night-glow safety rim.

export const meta = {
  id: 'suction_bath_mat',
  name: 'Suction Bath Mat',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'anti_slip_surface', 'customizable_colorway'],
  sceneTags: ['bathroom', 'bath_mat', 'interior', 'spa', 'rubber', 'suction', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of the bath mat for placing bath toys, slippers, or spa props',
    wall_mount: 'Front hanging grommet eyelet for drying hook attachment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'spa_aqua',
      options: ['spa_aqua', 'pebble_slate', 'coral_peach']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    matLength: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.58,
      max: 1.00,
      step: 0.06
    },
    matPattern: {
      type: 'select',
      group: 'structure',
      default: 'pebble_spa',
      options: ['pebble_spa', 'wave_rib', 'grid_comfort']
    },
    hasScrubZone: {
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
      min: 0.80,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Spa Aqua Pebble Mat',
      values: { colorway: 'spa_aqua', accentColor: '', matLength: 0.78, matPattern: 'pebble_spa', hasScrubZone: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Shower Mat',
      values: { colorway: 'pebble_slate', accentColor: '', matLength: 0.58, matPattern: 'wave_rib', hasScrubZone: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Full Tub Spa Mat',
      values: { colorway: 'spa_aqua', accentColor: '', matLength: 1.00, matPattern: 'pebble_spa', hasScrubZone: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Night-Glow Comfort Mat',
      values: { colorway: 'pebble_slate', accentColor: '#00E5FF', matLength: 0.78, matPattern: 'grid_comfort', hasScrubZone: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Coral Wave Spa Mat',
      values: { colorway: 'coral_peach', accentColor: '#FF9E2C', matLength: 0.88, matPattern: 'wave_rib', hasScrubZone: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'ceramic_soap_dispenser',
    'wooden_bath_caddy',
    'bamboo_towel_rack',
    'rubber_duck_toy'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, rand, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['spa_aqua', 'pebble_slate', 'coral_peach'], 'spa_aqua');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const matLength = clamp(options.matLength, 0.58, 1.00, 0.78);
  const matPattern = pick(options.matPattern, ['pebble_spa', 'wave_rib', 'grid_comfort'], 'pebble_spa');
  const hasScrubZone = options.hasScrubZone !== undefined ? Boolean(options.hasScrubZone) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.30, 1.0);

  setAppliedOptions({ colorway, accentColor, matLength, matPattern, hasScrubZone, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    spa_aqua:     { body: '#5CC4BE', cup: '#3D9C98', pebble: '#8CE0DA', scrub: '#E8F7F6', steel: '#C2CDD8', water: '#A6E8FA', glow: '#00E5FF' },
    pebble_slate: { body: '#5D6A78', cup: '#3D4752', pebble: '#8493A3', scrub: '#D8E0E8', steel: '#B8C4D0', water: '#9FDDF5', glow: '#00E5FF' },
    coral_peach:  { body: '#E88A78', cup: '#C46454', pebble: '#F5B5A6', scrub: '#FFF0E8', steel: '#D4A24C', water: '#B5E8FA', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.spa_aqua;
  const glowHex = resolveHex(accentColor, pal.glow);

  const cupCols = matLength >= 0.90 ? 6 : (matLength <= 0.64 ? 4 : 5);
  const cupRows = 3;
  const matW = matLength * S;
  const matD = 0.44 * S;
  const cupH = 0.020 * S;
  const slabH = 0.022 * S;
  const slabCenterY = cupH + slabH * 0.5;
  const slabTopY = cupH + slabH;
  const tabW = 0.14 * S;
  const tabD = 0.085 * S;
  const tabH = 0.010 * S;
  const L = strictLayout({
    S, matW, matD, cupH, slabH, slabCenterY, slabTopY,
    rCup: 0.022 * S, rHole: 0.015 * S, rRim: 0.011 * S,
    rGrommet: 0.014 * S, rPebble: 0.026 * S, rBead: 0.008 * S,
    cupCols, cupRows, tabW, tabD, tabH
  });

  const matBody = makeMat('mat_bath_body', 'primary_surface', {
    color: pal.body, roughness: 0.72, metalness: 0.02, microKind: 'rubber', weathering: roleProfile.weatheringPreset
  });
  const matCup = makeMat('mat_suction_cup', 'secondary_trim', {
    color: pal.cup, roughness: 0.36, metalness: 0.04, microKind: 'rubber'
  });
  const matPebble = makeMat('mat_pebble_pad', 'secondary_trim', {
    color: pal.pebble, roughness: 0.84, metalness: 0.01, microKind: 'rubber'
  });
  const matScrub = makeMat('mat_scrub_bristle', 'cloth_accent', {
    color: pal.scrub, roughness: 0.88, metalness: 0.01, microKind: 'rubber'
  });
  const matSteel = makeMat('mat_drain_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
  });
  const matWater = makeMat('mat_water_bead', 'glass_clear', {
    color: pal.water, roughness: 0.10, metalness: 0.08, transparent: true, opacity: 0.58, depthWrite: false
  });
  const matGlow = makeMat('mat_temp_strip', 'emissive_core', {
    color: glowHex, roughness: 0.18, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.spa_aqua;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_bath_body) matByName.mat_bath_body.color.set(p.body);
    if (matByName.mat_suction_cup) matByName.mat_suction_cup.color.set(p.cup);
    if (matByName.mat_pebble_pad) matByName.mat_pebble_pad.color.set(p.pebble);
    if (matByName.mat_scrub_bristle) matByName.mat_scrub_bristle.color.set(p.scrub);
    if (matByName.mat_drain_steel) matByName.mat_drain_steel.color.set(p.steel);
    if (matByName.mat_water_bead) matByName.mat_water_bead.color.set(p.water);
    if (matByName.mat_temp_strip) {
      matByName.mat_temp_strip.color.set(gHex);
      setDayEmissive(matByName.mat_temp_strip, gHex, 0.16);
      setNightEmissive(matByName.mat_temp_strip, gHex, 1.40);
    }
  });

  // 1. Primary Mat Body with True Drainage Holes
  const halfW = L.matW * 0.5;
  const halfD = L.matD * 0.5;
  const outerPts = [
    [-halfW, -halfD], [halfW, -halfD], [halfW, halfD], [-halfW, halfD]
  ];
  const drainCoords = [];
  for (const sx of [-1, 0, 1]) {
    for (const sz of [-1, 1]) {
      drainCoords.push([sx * L.matW * 0.28, sz * L.matD * 0.26]);
    }
  }
  const holeLoops = drainCoords.map(([hx, hz]) => {
    const pts = [];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      pts.push([hx + Math.cos(a) * L.rHole, hz + Math.sin(a) * L.rHole]);
    }
    return pts;
  });

  const slabGeo = makeBeveledExtrude(outerPts, L.slabH - 0.008 * S, 0.004 * S, {
    axis: 'y', cornerRadius: 0.075 * S, cornerSegments: 4,
    bevelDepth: 0.004 * S, bevelSegments: 2, smoothBevel: true, holes: holeLoops
  });
  const slabMesh = markNamedPart(makeMesh('mat_main_slab', slabGeo, matBody));
  slabMesh.position.set(0, L.slabCenterY, 0);
  animGroup.add(slabMesh);
  slabGeo.dispose();

  // 2. Perimeter Anti-Curl Bumper Lip
  const rimPts = [];
  const rx = halfW - 0.008 * S;
  const rz = halfD - 0.008 * S;
  const rCorner = 0.068 * S;
  const corners = [
    [rx - rCorner, rz - rCorner, 0, Math.PI * 0.5],
    [-(rx - rCorner), rz - rCorner, Math.PI * 0.5, Math.PI],
    [-(rx - rCorner), -(rz - rCorner), Math.PI, Math.PI * 1.5],
    [rx - rCorner, -(rz - rCorner), Math.PI * 1.5, Math.PI * 2]
  ];
  for (const [cx, cz, a0, a1] of corners) {
    for (let i = 0; i <= 4; i++) {
      const a = a0 + ((a1 - a0) * i) / 4;
      rimPts.push([cx + Math.cos(a) * rCorner, L.slabCenterY + 0.002 * S, cz + Math.sin(a) * rCorner]);
    }
  }
  const rimGeo = makeTaperedTube(rimPts, L.rRim, 48, 8, { closed: true, profile: 'round' });
  const rimMesh = markNamedPart(makeMesh('mat_perimeter_lip', rimGeo, matCup));
  animGroup.add(rimMesh);
  rimGeo.dispose();

  // 3. Flared Underside Suction Cup Array (Grounded at y = 0)
  const cupGeo = makeLatheProfile([
    [0, 0],
    [L.rCup, 0.002 * S],
    [L.rCup * 0.92, 0.007 * S],
    [L.rCup * 0.48, L.cupH * 0.72],
    [L.rCup * 0.44, L.cupH + 0.008 * S],
    [0, L.cupH + 0.008 * S]
  ], 10);
  const xSpan = L.matW - 0.13 * S;
  const zSpan = L.matD - 0.12 * S;
  for (let ix = 0; ix < L.cupCols; ix++) {
    const ux = L.cupCols > 1 ? ix / (L.cupCols - 1) - 0.5 : 0;
    for (let iz = 0; iz < L.cupRows; iz++) {
      const uz = L.cupRows > 1 ? iz / (L.cupRows - 1) - 0.5 : 0;
      const cup = makeMesh(`suction_cup_${ix + 1}_${iz + 1}`, cupGeo, matCup);
      cup.position.set(ux * xSpan, 0, uz * zSpan);
      animGroup.add(cup);
    }
  }
  cupGeo.dispose();

  // 4. Drainage Port Trim Rings
  const drainRingGeo = new THREE.TorusGeometry(L.rHole + 0.003 * S, 0.004 * S, 6, 12);
  drainCoords.forEach(([hx, hz], idx) => {
    const ring = makeMesh(`drain_ring_${idx + 1}`, drainRingGeo, matSteel);
    ring.rotation.x = Math.PI * 0.5;
    ring.position.set(hx, L.slabTopY + 0.001 * S, hz);
    animGroup.add(ring);
  });
  drainRingGeo.dispose();

  // 5. Rear Tub-Drain Arch Collar (Back 3/4 Detail)
  const archPts = [];
  const rArch = 0.068 * S;
  for (let i = 0; i <= 8; i++) {
    const a = (i / 8) * Math.PI;
    archPts.push([Math.cos(a) * rArch, L.slabTopY + 0.005 * S, -halfD + 0.022 * S + Math.sin(a) * (rArch * 0.58)]);
  }
  const archGeo = makeTaperedTube(archPts, 0.007 * S, 16, 8, { profile: 'round' });
  const archMesh = markNamedPart(makeMesh('rear_drain_collar', archGeo, matSteel));
  animGroup.add(archMesh);
  archGeo.dispose();

  // 6. Front Pull-Tab, Chrome Hanging Grommet & Certification Decal
  const tabPts = [
    [-L.tabW * 0.5, -L.tabD * 0.5], [L.tabW * 0.5, -L.tabD * 0.5],
    [L.tabW * 0.38, L.tabD * 0.5], [-L.tabW * 0.38, L.tabD * 0.5]
  ];
  const tabGeo = makeBeveledExtrude(tabPts, L.tabH - 0.004 * S, 0.002 * S, {
    axis: 'y', cornerRadius: 0.018 * S, cornerSegments: 3, bevelDepth: 0.002 * S, bevelSegments: 1
  });
  const pullTab = markNamedPart(makeMesh('front_pull_tab', tabGeo, matCup));
  pullTab.position.set(0, L.slabCenterY, halfD + L.tabD * 0.32);
  animGroup.add(pullTab);
  tabGeo.dispose();

  const grommetGeo = new THREE.TorusGeometry(L.rGrommet, 0.0045 * S, 8, 14);
  const grommet = markNamedPart(makeMesh('hanging_grommet_ring', grommetGeo, matSteel));
  grommet.rotation.x = Math.PI * 0.5;
  grommet.position.set(0, L.slabCenterY, halfD + L.tabD * 0.68);
  animGroup.add(grommet);
  grommetGeo.dispose();

  const matBadgeDecal = makeCanvasDecal('mat_antislip_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E3A40';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#8CE0DA';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ANTI-SLIP SPA', w * 0.5, h * 0.52, w - 32);
  }, { width: 256, height: 96, roughness: 0.32, metalness: 0.12 });
  mountSurfaceDecal('mat_badge_decal', pullTab, matBadgeDecal, [0.095 * S, 0.036 * S], {
    face: '+y',
    offsetUV: [0, 0.008 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 7. Parametric Surface Tread Pattern (Structure Knob)
  const treadMinX = hasScrubZone ? -L.matW * 0.36 : -L.matW * 0.38;
  const treadMaxX = hasScrubZone ? L.matW * 0.16 : L.matW * 0.38;
  const treadSpanX = treadMaxX - treadMinX;
  const treadCenterX = (treadMinX + treadMaxX) * 0.5;

  if (matPattern === 'pebble_spa') {
    const padGeo = makeRoundedBox(treadSpanX * 0.94, 0.010 * S, L.matD * 0.42, 0.008 * S, 2, 2.3);
    const padMesh = markNamedPart(makeMesh('tread_massage_base', padGeo, matPebble));
    padMesh.position.set(treadCenterX, L.slabTopY + 0.003 * S, 0);
    animGroup.add(padMesh);
    padGeo.dispose();

    const pebCols = hasScrubZone ? 4 : 5;
    const pebRows = 3;
    const pebGeo = makeSmoothBlob(L.rPebble, {
      wSeg: 10, hSeg: 7, amp: 0.06, freq: 2.6, scaleX: 1.18, scaleY: 0.36, scaleZ: 0.92, seed: 11
    });
    for (let ix = 0; ix < pebCols; ix++) {
      const ux = pebCols > 1 ? ix / (pebCols - 1) - 0.5 : 0;
      for (let iz = 0; iz < pebRows; iz++) {
        const uz = pebRows > 1 ? iz / (pebRows - 1) - 0.5 : 0;
        const peb = makeMesh(`spa_pebble_${ix + 1}_${iz + 1}`, pebGeo, matPebble);
        peb.position.set(
          treadCenterX + ux * (treadSpanX * 0.78) + (rand() - 0.5) * 0.010 * S,
          L.slabTopY + 0.008 * S,
          uz * (L.matD * 0.28) + (rand() - 0.5) * 0.008 * S
        );
        peb.rotation.y = (rand() - 0.5) * 0.45;
        animGroup.add(peb);
      }
    }
    pebGeo.dispose();
  } else if (matPattern === 'wave_rib') {
    const ribCount = 7;
    const ribGeo = makeRoundedBox(0.024 * S, 0.011 * S, L.matD * 0.52, 0.008 * S, 2, 2.4);
    for (let i = 0; i < ribCount; i++) {
      const u = ribCount > 1 ? i / (ribCount - 1) - 0.5 : 0;
      const rib = makeMesh(`wave_grip_rib_${i + 1}`, ribGeo, matPebble);
      rib.position.set(treadCenterX + u * (treadSpanX * 0.86), L.slabTopY + 0.004 * S, Math.sin(u * Math.PI * 2) * 0.016 * S);
      animGroup.add(rib);
    }
    ribGeo.dispose();
  } else {
    const cols = hasScrubZone ? 3 : 4;
    const rows = 3;
    const cellW = (treadSpanX * 0.84) / cols - 0.014 * S;
    const cellD = (L.matD * 0.44) / rows - 0.012 * S;
    const cellGeo = bakeConvexEdgeHighlight(makeRoundedBox(cellW, 0.011 * S, cellD, 0.006 * S, 2, 2.5));
    for (let ix = 0; ix < cols; ix++) {
      const ux = cols > 1 ? ix / (cols - 1) - 0.5 : 0;
      for (let iz = 0; iz < rows; iz++) {
        const uz = rows > 1 ? iz / (rows - 1) - 0.5 : 0;
        const cell = makeMesh(`grid_cushion_${ix + 1}_${iz + 1}`, cellGeo, matPebble);
        cell.position.set(treadCenterX + ux * (treadSpanX * 0.72), L.slabTopY + 0.004 * S, uz * (L.matD * 0.30));
        animGroup.add(cell);
      }
    }
    cellGeo.dispose();
  }

  // 8. Optional Asymmetric Heel-Scrubber Pad & Water Beads (Structure Knob)
  if (hasScrubZone) {
    const scrubX = L.matW * 0.32;
    const scrubW = L.matW * 0.22;
    const scrubD = L.matD * 0.56;
    const scrubBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(scrubW, 0.012 * S, scrubD, 0.014 * S, 2, 2.3));
    const scrubBase = markNamedPart(makeMesh('heel_scrub_pad', scrubBaseGeo, matScrub));
    scrubBase.position.set(scrubX, L.slabTopY + 0.005 * S, 0);
    animGroup.add(scrubBase);
    scrubBaseGeo.dispose();

    const nubGeo = new THREE.CylinderGeometry(0.0045 * S, 0.0065 * S, 0.012 * S, 6);
    for (let ix = 0; ix < 3; ix++) {
      for (let iz = 0; iz < 4; iz++) {
        const nub = makeMesh(`scrub_bristle_${ix + 1}_${iz + 1}`, nubGeo, matScrub);
        nub.position.set(
          scrubX + (ix - 1) * (scrubW * 0.28),
          L.slabTopY + 0.013 * S,
          (iz - 1.5) * (scrubD * 0.21)
        );
        animGroup.add(nub);
      }
    }
    nubGeo.dispose();

    const beadGeo = new THREE.SphereGeometry(L.rBead, 8, 6);
    const beadOffsets = [[-0.04, 0.14], [0.06, -0.15], [-0.18, -0.16], [0.15, 0.15]];
    beadOffsets.forEach(([bx, bz], idx) => {
      const bead = makeMesh(`water_bead_${idx + 1}`, beadGeo, matWater, false);
      bead.scale.set(1.15, 0.55, 1.15);
      bead.position.set(bx * S, L.slabTopY + L.rBead * 0.35, bz * S);
      animGroup.add(bead);
    });
    beadGeo.dispose();
  }

  // 9. Localized Thermochromic / Night-Glow Safety Indicator Strip (<= 10% Accent)
  const stripGeo = makeRoundedBox(L.matW * 0.26, 0.008 * S, 0.012 * S, 0.003 * S, 1, 2.6);
  const stripMesh = markNamedPart(makeMesh('temp_safety_strip', stripGeo, matGlow, false));
  stripMesh.position.set(0, L.slabTopY + 0.003 * S, halfD - 0.036 * S);
  animGroup.add(stripMesh);
  stripGeo.dispose();

  const dotGeo = new THREE.SphereGeometry(0.007 * S, 8, 6);
  for (const [idx, sgn] of [[1, -1], [2, 1]]) {
    const dot = makeMesh(`night_guide_dot_${idx}`, dotGeo, matGlow, false);
    dot.scale.set(1.0, 0.5, 1.0);
    dot.position.set(sgn * (L.matW * 0.18), L.slabTopY + 0.003 * S, halfD - 0.036 * S);
    animGroup.add(dot);
  }
  dotGeo.dispose();

  // 10. Sockets & Analytical Physics Collider
  addSocket('top_stack', animGroup, [0, L.slabTopY + 0.012 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('wall_mount', animGroup, [0, L.slabCenterY, halfD + L.tabD * 0.68], [0, 0, 0], {
    accepts: ['prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_suction_bath_mat',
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
    alignMode: 'auto-bottom',
    rigMetrics: {}
  });
}