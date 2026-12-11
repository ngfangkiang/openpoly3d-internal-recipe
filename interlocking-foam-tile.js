// Asset: interlocking_foam_tile | Pack: gym_fitness | OpenPoly3D V1.0 Recipe
// Dual-layer EVA interlocking puzzle floor tile with dovetail teeth, beveled ramp borders, and pop-out grip medallion.
// Supports 4 colorways, snap-on edge strips, center inlay decal, and localized night zone markers.

export const meta = {
  id: 'interlocking_foam_tile',
  name: 'Interlocking EVA Foam Tile',
  pack: 'gym_fitness',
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
  affordances: ['placeable_floor', 'shock_absorbing_mat', 'modular_interlocking', 'customizable_colorway'],
  sceneTags: ['gym', 'fitness', 'foam', 'tile', 'mat', 'interlocking', 'eva', 'playroom', 'floor', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tile_center: 'Top center of foam tile for placing dumbbells, kettlebells, toys, or gym props',
    front_entry: 'Front interlocking seam edge (+Z) for snapping adjacent foam tiles',
    snap_left: 'Left interlocking seam edge (+X) for modular floor tiling',
    snap_right: 'Right interlocking seam edge (-X) for modular floor tiling'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'gym_charcoal',
      options: ['gym_charcoal', 'playroom_primary', 'dojo_tatami', 'studio_pastel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tileSize: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.48,
      max: 0.80,
      step: 0.04
    },
    hasEdgeBorders: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCenterInlay: {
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
      label: 'Pro Gym Charcoal Tile',
      values: { colorway: 'gym_charcoal', accentColor: '', tileSize: 0.62, hasEdgeBorders: true, hasCenterInlay: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Raw Playroom Puzzle Tile',
      values: { colorway: 'playroom_primary', accentColor: '', tileSize: 0.48, hasEdgeBorders: false, hasCenterInlay: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Dojo Tatami Mat',
      values: { colorway: 'dojo_tatami', accentColor: '', tileSize: 0.80, hasEdgeBorders: true, hasCenterInlay: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Studio Zone Tile',
      values: { colorway: 'gym_charcoal', accentColor: '#00E5FF', tileSize: 0.64, hasEdgeBorders: true, hasCenterInlay: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Pastel Interlock Core',
      values: { colorway: 'studio_pastel', accentColor: '#FF9E2C', tileSize: 0.68, hasEdgeBorders: false, hasCenterInlay: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'gym_kettlebell_set',
    'rubber_hex_dumbbell',
    'foam_roller_cylinder',
    'foldable_yoga_mat'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['gym_charcoal', 'playroom_primary', 'dojo_tatami', 'studio_pastel'], 'gym_charcoal');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tileSize = clamp(options.tileSize, 0.48, 0.80, 0.62);
  const hasEdgeBorders = options.hasEdgeBorders !== undefined ? Boolean(options.hasEdgeBorders) : true;
  const hasCenterInlay = options.hasCenterInlay !== undefined ? Boolean(options.hasCenterInlay) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.80, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, tileSize, hasEdgeBorders, hasCenterInlay, nightMode, scale: scaleVal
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
    gym_charcoal:     { primary: '#3A414A', secondary: '#525964', border: '#2E333B', backing: '#23272E', hardware: '#B8C4D0', glow: '#00E5FF' },
    playroom_primary: { primary: '#2F6FD6', secondary: '#E8B838', border: '#C93B4B', backing: '#3A414A', hardware: '#D4A24C', glow: '#FF9E2C' },
    dojo_tatami:      { primary: '#3B8C5A', secondary: '#C93B4B', border: '#2E333B', backing: '#262B32', hardware: '#D4A24C', glow: '#FF9E2C' },
    studio_pastel:    { primary: '#7CB8A6', secondary: '#F2C6B6', border: '#5A6B78', backing: '#3A414A', hardware: '#D4A24C', glow: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.gym_charcoal;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const coreSpan = tileSize * S;
  const halfSpan = coreSpan * 0.5;
  const backingH = 0.010 * S;
  const coreH = 0.026 * S;
  const toothOut = 0.034 * S;
  const toothIn = 0.028 * S;
  const borderW = 0.048 * S;
  const borderH = backingH + coreH;
  const quadPadH = 0.009 * S;
  const treadH = 0.005 * S;
  const topSurfaceY = backingH + coreH + quadPadH;
  const snapHalfW = hasEdgeBorders ? halfSpan + borderW : halfSpan + toothOut * 0.5;
  const rStud = 0.017 * S;
  const rMedallion = coreSpan * 0.145;
  const rInlayDisc = rMedallion * 0.78;
  const smoothVal = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const L = strictLayout({
    S, coreSpan, halfSpan, backingH, coreH, toothOut, toothIn,
    borderW, borderH, quadPadH, treadH, topSurfaceY, snapHalfW,
    rStud, rMedallion, rInlayDisc, smoothVal
  });

  const matPrimary = makeMat('mat_foam_primary', 'primary_surface', {
    color: pal.primary,
    roughness: 0.82,
    metalness: 0.02,
    microKind: 'rubber',
    weathering: 'subtle'
  });
  const matSecondary = makeMat('mat_foam_secondary', 'secondary_trim', {
    color: pal.secondary,
    roughness: 0.74,
    metalness: 0.03,
    microKind: 'rubber'
  });
  const matBorder = makeMat('mat_foam_border', 'secondary_trim', {
    color: pal.border,
    roughness: 0.78,
    metalness: 0.02,
    microKind: 'rubber'
  });
  const matBacking = makeMat('mat_foam_backing', 'stone_mineral', {
    color: pal.backing,
    roughness: 0.88,
    metalness: 0.01,
    microKind: 'rubber'
  });
  const matHardware = makeMat('mat_tile_hardware', 'metal_hardware', {
    color: pal.hardware,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matGlow = makeMat('mat_tile_zone_led', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.gym_charcoal;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_foam_primary) matByName.mat_foam_primary.color.set(p.primary);
    if (matByName.mat_foam_secondary) matByName.mat_foam_secondary.color.set(p.secondary);
    if (matByName.mat_foam_border) matByName.mat_foam_border.color.set(p.border);
    if (matByName.mat_foam_backing) matByName.mat_foam_backing.color.set(p.backing);
    if (matByName.mat_tile_hardware) matByName.mat_tile_hardware.color.set(p.hardware);
    if (matByName.mat_tile_zone_led) {
      matByName.mat_tile_zone_led.color.set(g);
      setDayEmissive(matByName.mat_tile_zone_led, g, 0.18);
      setNightEmissive(matByName.mat_tile_zone_led, g, 1.45);
    }
  });

  // Build 2D interlocking dovetail puzzle perimeter (3 teeth per side, alternating tab/notch)
  const buildDovetailOutline = (hSpan, outD, inD) => {
    const pts = [];
    const span = hSpan * 2;
    const neckHalf = span * 0.052;
    const tipHalf = span * 0.078;
    const slotCenters = [-span * 0.28, 0, span * 0.28];

    const appendEdge = (ax, ay, bx, by, nx, ny, pattern) => {
      const dx = bx - ax;
      const dy = by - ay;
      const len = Math.hypot(dx, dy);
      const tx = dx / len;
      const ty = dy / len;
      const midX = (ax + bx) * 0.5;
      const midY = (ay + by) * 0.5;
      pts.push([ax, ay]);
      for (let i = 0; i < slotCenters.length; i++) {
        const c = slotCenters[i];
        const dir = pattern[i];
        const depth = dir > 0 ? outD : -inD;
        const p1x = midX + tx * (c - neckHalf);
        const p1y = midY + ty * (c - neckHalf);
        const p2x = midX + tx * (c - tipHalf) + nx * depth;
        const p2y = midY + ty * (c - tipHalf) + ny * depth;
        const p3x = midX + tx * (c + tipHalf) + nx * depth;
        const p3y = midY + ty * (c + tipHalf) + ny * depth;
        const p4x = midX + tx * (c + neckHalf);
        const p4y = midY + ty * (c + neckHalf);
        pts.push([p1x, p1y], [p2x, p2y], [p3x, p3y], [p4x, p4y]);
      }
    };

    appendEdge(-hSpan, hSpan, hSpan, hSpan, 0, 1, [1, -1, 1]);
    appendEdge(hSpan, hSpan, hSpan, -hSpan, 1, 0, [1, -1, 1]);
    appendEdge(hSpan, -hSpan, -hSpan, -hSpan, 0, -1, [-1, 1, -1]);
    appendEdge(-hSpan, -hSpan, -hSpan, hSpan, -1, 0, [-1, 1, -1]);
    return pts;
  };

  // Primary: Dual-layer non-slip rubber backing + beveled EVA dovetail core
  const backingGeo = makeRoundedBox(L.coreSpan * 0.90, L.backingH, L.coreSpan * 0.90, 0.006 * S, 2, L.smoothVal);
  const backingMesh = markNamedPart(makeMesh('foam_backing_pad', backingGeo, matBacking));
  backingMesh.position.set(0, L.backingH * 0.5, 0);
  animGroup.add(backingMesh);
  backingGeo.dispose();

  const outlinePts = buildDovetailOutline(L.halfSpan, L.toothOut, L.toothIn);
  const coreGeo = makeBeveledExtrude(outlinePts, L.coreH, 0.005 * S, {
    axis: 'y',
    cornerRadius: 0.004 * S,
    cornerSegments: 2,
    bevelSegments: 2,
    smoothBevel: true
  });
  const coreMesh = markNamedPart(makeMesh('foam_tile_core', coreGeo, matPrimary));
  coreMesh.position.set(0, L.backingH + L.coreH * 0.5, 0);
  animGroup.add(coreMesh);
  coreGeo.dispose();

  // Secondary: 4 recessed quadrant cushion pads + 8 raised diamond-plate traction treads
  const quadSpan = L.coreSpan * 0.405;
  const quadOffset = L.coreSpan * 0.225;
  const quadGeo = makeRoundedBox(quadSpan, L.quadPadH, quadSpan, 0.008 * S, 2, L.smoothVal);
  const treadGeo = bakeConvexEdgeHighlight(makeRoundedBox(quadSpan * 0.42, L.treadH, 0.016 * S, 0.004 * S, 2, 2.3));
  const quadTopY = L.backingH + L.coreH + L.quadPadH * 0.5 - 0.001 * S;
  const treadY = L.topSurfaceY + L.treadH * 0.5 - 0.002 * S;

  let treadIdx = 1;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const qTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const qx = sx * quadOffset;
      const qz = sz * quadOffset;
      const quadMat = sx * sz > 0 ? matPrimary : matSecondary;
      const quad = markNamedPart(makeMesh(`foam_quad_${qTag}`, quadGeo, quadMat));
      quad.position.set(qx, quadTopY, qz);
      animGroup.add(quad);

      const rotAng = sx * sz > 0 ? Math.PI * 0.25 : -Math.PI * 0.25;
      for (const tOff of [-0.042 * S, 0.042 * S]) {
        const tread = makeMesh(`foam_tread_${treadIdx++}`, treadGeo, matSecondary);
        tread.position.set(qx + tOff * Math.cos(rotAng + Math.PI * 0.5), treadY, qz + tOff * Math.sin(rotAng + Math.PI * 0.5));
        tread.rotation.y = rotAng;
        animGroup.add(tread);
      }
    }
  }
  quadGeo.dispose();
  treadGeo.dispose();

  // Tertiary: 4 corner compression grommets + 4 side alignment runners + 4 dovetail accent lock keys
  const studGeo = makeLatheProfile([
    [0, 0],
    [L.rStud, 0],
    [L.rStud * 0.92, 0.006 * S],
    [L.rStud * 0.55, 0.007 * S],
    [0, 0.007 * S]
  ], 12);
  const runnerGeo = makeRoundedBox(L.coreSpan * 0.26, 0.006 * S, 0.014 * S, 0.003 * S, 1, 2.4);
  const lockKeyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.008 * S, 0.020 * S, 0.004 * S, 2, 2.3));

  const studInset = L.halfSpan - 0.056 * S;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const sTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const stud = makeMesh(`foam_corner_stud_${sTag}`, studGeo, matHardware);
      stud.position.set(sx * studInset, L.topSurfaceY - 0.002 * S, sz * studInset);
      animGroup.add(stud);
    }
  }

  const edgeSpecs = [
    ['n', 0, L.halfSpan - 0.018 * S, 0],
    ['s', 0, -(L.halfSpan - 0.018 * S), Math.PI],
    ['e', L.halfSpan - 0.018 * S, 0, Math.PI * 0.5],
    ['w', -(L.halfSpan - 0.018 * S), 0, -Math.PI * 0.5]
  ];
  for (const [eTag, ex, ez, eRotY] of edgeSpecs) {
    const runner = makeMesh(`foam_edge_runner_${eTag}`, runnerGeo, matBorder);
    runner.position.set(ex, L.backingH + L.coreH + 0.002 * S, ez);
    runner.rotation.y = eRotY;
    animGroup.add(runner);

    const lockKey = makeMesh(`foam_lock_key_${eTag}`, lockKeyGeo, matHardware);
    lockKey.position.set(ex * 0.94, L.backingH + L.coreH + 0.004 * S, ez * 0.94);
    lockKey.rotation.y = eRotY;
    animGroup.add(lockKey);
  }
  studGeo.dispose();
  runnerGeo.dispose();
  lockKeyGeo.dispose();

  // Structure Knob 1: Detachable snap-on beveled edge borders + corner bumper caps + night zone LED pips
  if (hasEdgeBorders) {
    const stripLen = L.coreSpan + L.borderW * 0.25;
    const stripGeo = makeRoundedBox(stripLen, L.borderH, L.borderW, 0.008 * S, 2, 2.4, 0.84);
    const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.borderW * 1.18, L.borderH + 0.003 * S, L.borderW * 1.18, 0.010 * S, 2, 2.4, 0.88));
    const ledGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);

    const stripDist = L.halfSpan + L.borderW * 0.46;
    const stripSpecs = [
      ['n', 0, stripDist, 0],
      ['s', 0, -stripDist, Math.PI],
      ['e', stripDist, 0, Math.PI * 0.5],
      ['w', -stripDist, 0, -Math.PI * 0.5]
    ];
    for (const [bTag, bx, bz, bRotY] of stripSpecs) {
      const strip = markNamedPart(makeMesh(`border_strip_${bTag}`, stripGeo, matBorder));
      strip.position.set(bx, L.borderH * 0.5, bz);
      strip.rotation.y = bRotY;
      animGroup.add(strip);
    }

    const cornerDist = L.halfSpan + L.borderW * 0.48;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const cTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const cap = markNamedPart(makeMesh(`border_corner_${cTag}`, cornerGeo, matBorder));
        cap.position.set(sx * cornerDist, (L.borderH + 0.003 * S) * 0.5, sz * cornerDist);
        animGroup.add(cap);

        const led = makeMesh(`border_led_${cTag}`, ledGeo, matGlow, false);
        led.scale.set(1.0, 0.45, 1.0);
        led.position.set(sx * cornerDist, L.borderH + 0.003 * S, sz * cornerDist);
        animGroup.add(led);
      }
    }
    stripGeo.dispose();
    cornerGeo.dispose();
    ledGeo.dispose();
  }

  // Structure Knob 2: Center pop-out foam medallion + metallic bezel + glowing ring + 256px grip decal
  if (hasCenterInlay) {
    const bezelGeo = makeLatheProfile([
      [0, 0],
      [L.rMedallion, 0],
      [L.rMedallion * 0.96, 0.009 * S],
      [L.rInlayDisc * 1.03, 0.010 * S],
      [0, 0.010 * S]
    ], 18);
    const bezelMesh = markNamedPart(makeMesh('center_inlay_bezel', bezelGeo, matHardware));
    bezelMesh.position.set(0, L.backingH + L.coreH + 0.001 * S, 0);
    animGroup.add(bezelMesh);
    bezelGeo.dispose();

    const discGeo = makeLatheProfile([
      [0, 0],
      [L.rInlayDisc, 0],
      [L.rInlayDisc * 0.94, 0.008 * S],
      [0, 0.008 * S]
    ], 18);
    const discMesh = markNamedPart(makeMesh('center_inlay_disc', discGeo, matSecondary));
    discMesh.position.set(0, L.backingH + L.coreH + 0.007 * S, 0);
    animGroup.add(discMesh);
    discGeo.dispose();

    const ringMesh = makeMesh(
      'center_inlay_ring',
      new THREE.TorusGeometry(L.rInlayDisc * 0.98, 0.0035 * S, 8, 24),
      matGlow,
      false
    );
    ringMesh.rotation.x = Math.PI * 0.5;
    ringMesh.position.set(0, L.backingH + L.coreH + 0.014 * S, 0);
    animGroup.add(ringMesh);

    const matInlayDecal = makeCanvasDecal('mat_tile_inlay_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      ctx2d.fillStyle = '#2A3038';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
      ctx2d.fill();

      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 8;
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, w * 0.40, 0, Math.PI * 2);
      ctx2d.stroke();

      ctx2d.strokeStyle = '#00E5FF';
      ctx2d.lineWidth = 5;
      ctx2d.beginPath();
      ctx2d.moveTo(cx - 46, cy - 18);
      ctx2d.lineTo(cx, cy - 48);
      ctx2d.lineTo(cx + 46, cy - 18);
      ctx2d.stroke();

      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('EVA PRO', cx, cy + 16, w * 0.68);

      ctx2d.fillStyle = '#B8C4D0';
      ctx2d.font = 'bold 18px sans-serif';
      ctx2d.fillText('SHOCK LOCK', cx, cy + 48, w * 0.62);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.40, metalness: 0.10 });

    const decalDia = L.rInlayDisc * 1.72;
    mountSurfaceDecal('center_inlay_decal', discMesh, matInlayDecal, [decalDia, decalDia], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // Standard sockets & analytical collider
  addSocket('tile_center', animGroup, [0, L.topSurfaceY + (hasCenterInlay ? 0.008 * S : 0), 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('front_entry', animGroup, [0, L.borderH * 0.5, L.snapHalfW], [0, 0, 0], {
    accepts: ['prop_small']
  });
  addSocket('snap_left', animGroup, [L.snapHalfW, L.borderH * 0.5, 0], [0, Math.PI * 0.5, 0], {
    accepts: ['prop_small']
  });
  addSocket('snap_right', animGroup, [-L.snapHalfW, L.borderH * 0.5, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_foam_tile',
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