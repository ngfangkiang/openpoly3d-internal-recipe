// Asset: cellulose_scrub_sponge | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
// Dual-layer ergonomic cellulose scrub sponge with abrasive scour pad, ceramic drain tray, and glossy soap suds.
// Archetype: web3d_showcase | RigClass: handheld_showcase | Pivot: bottom-center

export const meta = {
  id: 'cellulose_scrub_sponge',
  name: 'Cellulose Scrub Sponge',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.65,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'commercial_product', 'customizable_colorway'],
  sceneTags: ['sponge', 'cellulose', 'scrub', 'kitchen', 'cleaning', 'ecommerce', 'product', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Floating product callout and hygiene badge anchor above the scrub sponge'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_kitchen',
      options: ['classic_kitchen', 'ocean_fresh', 'eco_terracotta']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    spongeThickness: {
      type: 'number',
      group: 'proportion',
      default: 0.26,
      min: 0.18,
      max: 0.34,
      step: 0.02
    },
    hasDrainTray: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSoapSuds: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Kitchen Sponge & Tray',
      values: { colorway: 'classic_kitchen', accentColor: '', spongeThickness: 0.26, hasDrainTray: true, hasSoapSuds: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Slim Dry Refill Sponge',
      values: { colorway: 'ocean_fresh', accentColor: '', spongeThickness: 0.18, hasDrainTray: false, hasSoapSuds: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Jumbo Heavy-Duty Scrub Set',
      values: { colorway: 'eco_terracotta', accentColor: '', spongeThickness: 0.34, hasDrainTray: true, hasSoapSuds: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'UV-Clean Night Display',
      values: { colorway: 'ocean_fresh', accentColor: '#00E5FF', spongeThickness: 0.28, hasDrainTray: true, hasSoapSuds: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Dry Countertop Tray Display',
      values: { colorway: 'eco_terracotta', accentColor: '#FF9E2C', spongeThickness: 0.24, hasDrainTray: true, hasSoapSuds: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'dish_soap_pump_bottle',
    'bamboo_dish_brush',
    'microfiber_kitchen_cloth',
    'ceramic_sink_caddy'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile, makeMat, makeMesh, mountPivotAtLocal, mountOnBounds,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeSmoothBlob, makeFaceted,
    makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_kitchen', 'ocean_fresh', 'eco_terracotta'], 'classic_kitchen');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const spongeThickness = clamp(options.spongeThickness, 0.18, 0.34, 0.26);
  const hasDrainTray = options.hasDrainTray !== undefined ? Boolean(options.hasDrainTray) : true;
  const hasSoapSuds = options.hasSoapSuds !== undefined ? Boolean(options.hasSoapSuds) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, spongeThickness, hasDrainTray, hasSoapSuds, nightMode, scale: S
  });

  const PALETTES = {
    classic_kitchen: { cellulose: '#F2C94C', pore: '#C69222', scour: '#2E7D4A', seam: '#3F6A42', tray: '#F4F1EA', rubber: '#39414A', metal: '#B8C4D0', glow: '#00E5FF' },
    ocean_fresh:     { cellulose: '#7EC8E3', pore: '#4B97B8', scour: '#254E7A', seam: '#2F6894', tray: '#EEF5FB', rubber: '#2E3845', metal: '#C4D0DC', glow: '#00E5FF' },
    eco_terracotta:  { cellulose: '#E8B87D', pore: '#B67D42', scour: '#7A4932', seam: '#8F5E3F', tray: '#EFE7DC', rubber: '#4A3F38', metal: '#D4A24C', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_kitchen;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const footH = hasDrainTray ? 0.026 * S : 0;
  const trayH = hasDrainTray ? 0.115 * S : 0;
  const trayW = 1.08 * S;
  const trayD = 0.72 * S;
  const ribH = 0.022 * S;
  const spongeBaseY = hasDrainTray ? (footH + trayH * 0.56 + ribH - 0.008 * S) : 0;

  const spongeW = 0.88 * S;
  const spongeD = 0.54 * S;
  const spongeH = spongeThickness * S;
  const celluloseH = spongeH * 0.74;
  const scourH = spongeH * 0.26;
  const seamH = 0.014 * S;
  const spongeTopY = spongeBaseY + celluloseH + scourH;

  const L = strictLayout({
    S, footH, trayH, trayW, trayD, ribH,
    spongeBaseY, spongeW, spongeD, spongeH, celluloseH, scourH, seamH, spongeTopY
  });

  const matCellulose = makeMat('mat_sponge_cellulose', 'primary_surface', {
    color: pal.cellulose, roughness: 0.80, metalness: 0.02, microKind: 'cork', normalScale: 0.85
  });
  const matPore = makeMat('mat_sponge_pore', 'secondary_trim', {
    color: pal.pore, roughness: 0.88, metalness: 0.02
  });
  const matScour = makeMat('mat_sponge_scour', 'cloth_accent', {
    color: pal.scour, roughness: 0.90, metalness: 0.02, microKind: 'woven_basket', normalScale: 0.95
  });
  const matSeam = makeMat('mat_sponge_seam', 'secondary_trim', {
    color: pal.seam, roughness: 0.72, metalness: 0.04
  });
  const matTray = makeMat('mat_tray_ceramic', 'secondary_trim', {
    color: pal.tray, roughness: 0.34, metalness: 0.06, hdrClearcoat: 0.65
  });
  const matRubber = makeMat('mat_tray_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_tray_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matFoam = makeMat('mat_suds_foam', 'primary_surface', {
    color: '#F8FCFF', roughness: 0.36, metalness: 0.04, hdrClearcoat: 0.55
  });
  const matBubble = makeMat('mat_suds_bubble', 'glass_clear', {
    color: '#D8F4FF', roughness: 0.08, metalness: 0.12, transparent: true, opacity: 0.44, depthWrite: false
  });
  const matGlow = makeMat('mat_sponge_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_kitchen;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_sponge_cellulose) matByName.mat_sponge_cellulose.color.set(p.cellulose);
    if (matByName.mat_sponge_pore) matByName.mat_sponge_pore.color.set(p.pore);
    if (matByName.mat_sponge_scour) matByName.mat_sponge_scour.color.set(p.scour);
    if (matByName.mat_sponge_seam) matByName.mat_sponge_seam.color.set(p.seam);
    if (matByName.mat_tray_ceramic) matByName.mat_tray_ceramic.color.set(p.tray);
    if (matByName.mat_tray_rubber) matByName.mat_tray_rubber.color.set(p.rubber);
    if (matByName.mat_tray_metal) matByName.mat_tray_metal.color.set(p.metal);
    if (matByName.mat_sponge_glow) {
      matByName.mat_sponge_glow.color.set(g);
      setDayEmissive(matByName.mat_sponge_glow, g, 0.28);
      setNightEmissive(matByName.mat_sponge_glow, g, 1.45);
    }
  });

  // ---- Optional Slotted Ceramic & Silicone Drain Tray ----
  if (hasDrainTray) {
    const trayRecessGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, 0.068 * S, L.trayH * 0.48, 0.018 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('drain_tray_body', trayRecessGeo, matTray));
    trayMesh.position.set(0, L.footH + L.trayH * 0.5, 0);
    animGroup.add(trayMesh);
    trayRecessGeo.dispose();

    const footGeo = makeRoundedBox(0.12 * S, L.footH + 0.008 * S, 0.12 * S, 0.012 * S, 2, roleProfile.smoothness);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`tray_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
        foot.position.set(sx * (L.trayW * 0.39), L.footH * 0.5 + 0.002 * S, sz * (L.trayD * 0.37));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const ribGeo = makeRoundedBox(0.032 * S, L.ribH + 0.010 * S, L.trayD * 0.72, 0.008 * S, 2, 2.4);
    for (let i = 0; i < 5; i++) {
      const rx = (-0.34 + i * 0.17) * S;
      const rib = makeMesh(`tray_drain_rib_${i + 1}`, ribGeo, matTray);
      rib.position.set(rx, L.footH + L.trayH * 0.54 + L.ribH * 0.45, 0);
      animGroup.add(rib);
    }
    ribGeo.dispose();

    const spoutGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.038 * S, 0.16 * S, 0.010 * S, 2, 2.4));
    const spout = markNamedPart(makeMesh('tray_pour_spout', spoutGeo, matMetal));
    spout.position.set(L.trayW * 0.5 + 0.025 * S, L.footH + L.trayH * 0.72, 0);
    spout.rotation.z = -0.18;
    animGroup.add(spout);
    spoutGeo.dispose();

    const plaqueBezel = markNamedPart(makeMesh('tray_plaque_bezel', bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.072 * S, 0.036 * S, 0.010 * S, 2, 2.5)), matMetal));
    mountOnBounds(plaqueBezel, trayMesh, '+z', 0.010 * S, [0, -0.004 * S, 0], animGroup);

    const matPlaqueDecal = makeCanvasDecal('mat_sponge_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#182028';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = glowHex;
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(10, 10, w - 20, h - 20);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('ECO CELLULOSE', w * 0.5, h * 0.36, w - 48);
      ctx2d.fillStyle = '#9ED8E8';
      ctx2d.font = '600 22px sans-serif';
      ctx2d.fillText('DUAL-SCRUB · PLANT FIBER', w * 0.5, h * 0.70, w - 48);
    }, { width: 512, height: 128, roughness: 0.30, metalness: 0.15 });
    mountSurfaceDecal('tray_plaque_face', plaqueBezel, matPlaqueDecal, [0.31 * S, 0.052 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const uvBar = makeMesh('tray_uv_status_bar', makeRoundedBox(0.14 * S, 0.010 * S, 0.012 * S, 0.003 * S, 1, 2.2), matGlow, false);
    uvBar.position.set(0, L.footH + L.trayH * 0.90, L.trayD * 0.5 + 0.004 * S);
    animGroup.add(uvBar);
  }

  // ---- Primary Ergonomic Cellulose Sponge Body ----
  const hx = L.spongeW * 0.5;
  const hz = L.spongeD * 0.5;
  const waistZ = hz * 0.84;
  const spongeContour = [
    [-hx, -hz],
    [0, -waistZ],
    [hx, -hz],
    [hx * 1.02, 0],
    [hx, hz],
    [0, waistZ],
    [-hx, hz],
    [-hx * 1.02, 0]
  ];

  const cellGeo = makeBeveledExtrude(spongeContour, L.celluloseH, 0.016 * S, {
    axis: 'y', cornerRadius: 0.048 * S, cornerSegments: 3, bevelSegments: 2, smoothBevel: true
  });
  const cellMesh = markNamedPart(makeMesh('sponge_cellulose_core', cellGeo, matCellulose));
  cellMesh.position.set(0, L.spongeBaseY + L.celluloseH * 0.5, 0);
  animGroup.add(cellMesh);
  cellGeo.dispose();

  // ---- Bonding Seam & Top Abrasive Scouring Pad ----
  const seamContour = spongeContour.map(([x, z]) => [x * 0.985, z * 0.985]);
  const seamGeo = makeBeveledExtrude(seamContour, L.seamH, 0.004 * S, {
    axis: 'y', cornerRadius: 0.045 * S, cornerSegments: 2, bevelSegments: 1
  });
  const seamMesh = markNamedPart(makeMesh('sponge_bond_seam', seamGeo, matSeam));
  seamMesh.position.set(0, L.spongeBaseY + L.celluloseH - 0.002 * S, 0);
  animGroup.add(seamMesh);
  seamGeo.dispose();

  const scourContour = spongeContour.map(([x, z]) => [x * 0.975, z * 0.975]);
  const scourGeo = makeBeveledExtrude(scourContour, L.scourH, 0.012 * S, {
    axis: 'y', cornerRadius: 0.044 * S, cornerSegments: 3, bevelSegments: 2, smoothBevel: true
  });
  const scourMesh = markNamedPart(makeMesh('sponge_scour_pad', scourGeo, matScour));
  scourMesh.position.set(0, L.spongeBaseY + L.celluloseH + L.scourH * 0.5 - 0.004 * S, 0);
  animGroup.add(scourMesh);
  scourGeo.dispose();

  // ---- Top Abrasive Scrubbing Ribs (Top-Down Detail) ----
  const scrubRibGeo = makeRoundedBox(L.spongeW * 0.72, 0.012 * S, 0.022 * S, 0.004 * S, 1, 2.2);
  for (let i = 0; i < 5; i++) {
    const rz = (-0.16 + i * 0.08) * S;
    const rib = makeMesh(`sponge_scour_rib_${i + 1}`, scrubRibGeo, matScour);
    rib.position.set(0, L.spongeTopY - 0.003 * S, rz);
    animGroup.add(rib);
  }
  scrubRibGeo.dispose();

  // ---- Ergonomic Side Finger-Grip Trim Beads ----
  const gripGeo = makeRoundedBox(0.24 * S, 0.022 * S, 0.024 * S, 0.008 * S, 2, 2.3);
  for (const [gIdx, sz] of [[1, 1], [2, -1]]) {
    const grip = makeMesh(`sponge_waist_grip_${gIdx}`, gripGeo, matPore);
    grip.position.set(0, L.spongeBaseY + L.celluloseH * 0.50, sz * (waistZ - 0.004 * S));
    animGroup.add(grip);
  }
  gripGeo.dispose();

  // ---- Sculpted Porous Cellulose Dimples (All 4 Sides) ----
  const poreSpecs = [
    [-0.28, 0.38, 1, 0.024], [-0.12, 0.66, 1, 0.018], [0.16, 0.34, 1, 0.022], [0.31, 0.62, 1, 0.026],
    [-0.30, 0.58, -1, 0.025], [-0.14, 0.32, -1, 0.020], [0.14, 0.64, -1, 0.023], [0.29, 0.36, -1, 0.019]
  ];
  for (let i = 0; i < poreSpecs.length; i++) {
    const [pxFrac, pyFrac, sz, rPore] = poreSpecs[i];
    const px = pxFrac * S;
    const tWaist = Math.min(1, Math.abs(px) / hx);
    const wallZ = waistZ + (hz - waistZ) * tWaist;
    const poreGeo = makeSmoothBlob(rPore * S, { wSeg: 8, hSeg: 6, amp: 0.14, freq: 3.0, scaleX: 1.15, scaleY: 0.92, scaleZ: 0.45, seed: 11 + i });
    const pore = makeMesh(`sponge_pore_side_${i + 1}`, poreGeo, matPore, false);
    pore.position.set(px, L.spongeBaseY + L.celluloseH * pyFrac, sz * (wallZ - 0.006 * S));
    animGroup.add(pore);
    poreGeo.dispose();
  }

  const endPoreSpecs = [
    [1, -0.11, 0.42, 0.024], [1, 0.08, 0.64, 0.019], [1, 0.14, 0.34, 0.021],
    [-1, -0.10, 0.60, 0.023], [-1, 0.06, 0.36, 0.020], [-1, 0.13, 0.66, 0.018]
  ];
  for (let i = 0; i < endPoreSpecs.length; i++) {
    const [sx, pzFrac, pyFrac, rPore] = endPoreSpecs[i];
    const poreGeo = makeSmoothBlob(rPore * S, { wSeg: 8, hSeg: 6, amp: 0.14, freq: 3.0, scaleX: 0.45, scaleY: 0.95, scaleZ: 1.15, seed: 31 + i });
    const pore = makeMesh(`sponge_pore_end_${i + 1}`, poreGeo, matPore, false);
    pore.position.set(sx * (hx - 0.004 * S), L.spongeBaseY + L.celluloseH * pyFrac, pzFrac * S);
    animGroup.add(pore);
    poreGeo.dispose();
  }

  // ---- Corner Eco-Leaf Medallion Seal on Top-Left Scour Pad ----
  const badgeGeo = new THREE.CylinderGeometry(0.056 * S, 0.058 * S, 0.014 * S, 16);
  const badgeMesh = markNamedPart(makeMesh('sponge_eco_seal', badgeGeo, matMetal));
  badgeMesh.position.set(-L.spongeW * 0.32, L.spongeTopY - 0.001 * S, L.spongeD * 0.24);
  animGroup.add(badgeMesh);
  badgeGeo.dispose();

  // ---- Optional Glossy Soap Foam & Iridescent Bubbles ----
  if (hasSoapSuds) {
    const foamSpecs = [
      [0.24, 0.032, 0.11, 0.105, 1.25, 0.68, 1.05],
      [0.33, 0.018, 0.02, 0.078, 1.05, 0.72, 1.12],
      [0.16, 0.022, 0.17, 0.068, 1.12, 0.64, 0.95],
      [0.39, -0.045, 0.10, 0.058, 0.78, 1.15, 0.88]
    ];
    for (let i = 0; i < foamSpecs.length; i++) {
      const [fx, fy, fz, rFoam, sx, sy, sz] = foamSpecs[i];
      const foamGeo = makeSmoothBlob(rFoam * S, { wSeg: 12, hSeg: 9, amp: 0.12, freq: 2.8, scaleX: sx, scaleY: sy, scaleZ: sz, seed: 51 + i });
      const foam = makeMesh(`suds_foam_mound_${i + 1}`, foamGeo, matFoam);
      foam.position.set(fx * S, L.spongeTopY + fy * S, fz * S);
      animGroup.add(foam);
      foamGeo.dispose();
    }

    const bubbleSpecs = [
      [0.28, 0.076, 0.13, 0.034],
      [0.19, 0.064, 0.07, 0.026],
      [0.35, 0.058, -0.02, 0.024],
      [0.22, 0.048, 0.20, 0.020],
      [0.41, -0.010, 0.14, 0.022],
      [0.12, 0.036, 0.13, 0.018]
    ];
    for (let i = 0; i < bubbleSpecs.length; i++) {
      const [bx, by, bz, rBub] = bubbleSpecs[i];
      const bubGeo = new THREE.SphereGeometry(rBub * S, 12, 10);
      const bub = makeMesh(`suds_bubble_${i + 1}`, bubGeo, matBubble, false);
      bub.position.set(bx * S, L.spongeTopY + by * S, bz * S);
      animGroup.add(bub);
      bubGeo.dispose();
    }
  }

  // ---- Core Pivot (Hygiene Sparkle + Floating Bubbles) ----
  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0.24 * S, L.spongeTopY + 0.16 * S, 0.08 * S], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.016 * S, bobHz: 0.75 }
  }));

  const sparkleGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)));
  const sparkleMesh = makeMesh('sponge_clean_sparkle', sparkleGeo, matGlow, false);
  sparkleMesh.userData.allowFloat = true;
  corePivot.add(sparkleMesh);
  sparkleGeo.dispose();

  if (hasSoapSuds) {
    const floatSpecs = [
      [0.08, 0.04, 0.03, 0.026],
      [-0.07, 0.07, -0.04, 0.020],
      [0.02, 0.11, 0.05, 0.015]
    ];
    for (let i = 0; i < floatSpecs.length; i++) {
      const [fx, fy, fz, rFloat] = floatSpecs[i];
      const fGeo = new THREE.SphereGeometry(rFloat * S, 12, 10);
      const fBub = makeMesh(`suds_float_bubble_${i + 1}`, fGeo, matBubble, false);
      fBub.position.set(fx * S, fy * S, fz * S);
      fBub.userData.allowFloat = true;
      corePivot.add(fBub);
      fGeo.dispose();
    }
  }

  addSocket('label_anchor', animGroup, [0, L.spongeTopY + 0.24 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_sponge_showcase',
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