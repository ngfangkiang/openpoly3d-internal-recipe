// Asset: hanging_copper_pots_rack | Pack: interior | OpenPoly3D V1.0 Recipe
// Ceiling-suspended wrought-iron & oak artisan pot rack with hammered copper cookware,
// forged S-hooks, top shelf storage, and optional warm Edison under-rack pendant lights.

export const meta = {
  id: 'hanging_copper_pots_rack',
  name: 'Hanging Copper Pots Rack',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'ceiling',
    clearanceRadius: 0.85,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_ceiling', 'kitchen_storage', 'decorative_lighting', 'customizable_colorway'],
  sceneTags: ['kitchen', 'copper', 'pots', 'rack', 'interior', 'cookware', 'artisan'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center of the upper slatted rack shelf for stacking extra pots, baskets, or herbs',
    slot_1: 'Front hanging rail hook position for additional utensils or small pans',
    slot_2: 'Rear hanging rail hook position for additional utensils or small pans'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'french_copper',
      options: ['french_copper', 'aged_verdigris', 'brushed_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.32,
      min: 0.96,
      max: 1.64,
      step: 0.08
    },
    hasTopStorage: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasUnderLights: {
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
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'French Bistro Copper',
      values: { colorway: 'french_copper', accentColor: '', rackWidth: 1.32, hasTopStorage: true, hasUnderLights: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Galley Rack',
      values: { colorway: 'brushed_brass', accentColor: '', rackWidth: 0.96, hasTopStorage: false, hasUnderLights: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Chef Island Rack',
      values: { colorway: 'french_copper', accentColor: '', rackWidth: 1.64, hasTopStorage: true, hasUnderLights: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Evening Bistro Glow',
      values: { colorway: 'aged_verdigris', accentColor: '#FF9E2C', rackWidth: 1.40, hasTopStorage: true, hasUnderLights: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Patina Display',
      values: { colorway: 'aged_verdigris', accentColor: '#FFB84D', rackWidth: 1.16, hasTopStorage: false, hasUnderLights: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'butcher_block_kitchen_island',
    'vintage_cast_iron_stove',
    'wall_mounted_spice_shelf',
    'artisan_copper_tea_kettle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['french_copper', 'aged_verdigris', 'brushed_brass'], 'french_copper');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackWidth = clamp(options.rackWidth, 0.96, 1.64, 1.32);
  const hasTopStorage = options.hasTopStorage !== undefined ? Boolean(options.hasTopStorage) : true;
  const hasUnderLights = options.hasUnderLights !== undefined ? Boolean(options.hasUnderLights) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, rackWidth, hasTopStorage, hasUnderLights, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    french_copper:  { copper: '#C96A3B', copperDark: '#9A4A24', iron: '#2E333B', brass: '#D4A24C', wood: '#825532', tin: '#C4CCD4', crock: '#EAE0D0', herb: '#4B7D44', glow: '#FF9E2C' },
    aged_verdigris: { copper: '#B86A4A', copperDark: '#5B7C6E', iron: '#2A3036', brass: '#C79B4B', wood: '#6B482B', tin: '#B5BEC7', crock: '#DDD4C3', herb: '#3D6B48', glow: '#FFB14A' },
    brushed_brass:  { copper: '#D4A048', copperDark: '#A3762C', iron: '#343A44', brass: '#E2BA64', wood: '#9C6B3F', tin: '#CFD6DE', crock: '#F2EBE0', herb: '#568C48', glow: '#FFD27A' }
  };
  const pal = PALETTES[colorway] || PALETTES.french_copper;
  const glowHex = resolveHex(accentColor, pal.glow);

  const rackW = rackWidth * S;
  const rackD = 0.56 * S;
  const frameH = 0.068 * S;
  const frameThick = 0.026 * S;
  const rackY = 0.78 * S;
  const ceilingY = 1.44 * S;
  const railDrop = 0.056 * S;
  const railY = rackY - frameH * 0.5 - railDrop;
  const railZ = rackD * 0.43;
  const railX = rackW * 0.455;
  const chainX = rackW * 0.34;
  const chainZ = rackD * 0.36;
  const shelfTopY = rackY + 0.018 * S;
  const rPipe = 0.011 * S;
  const rHookWire = 0.0055 * S;

  const L = strictLayout({
    S, rackW, rackD, frameH, frameThick, rackY, ceilingY, railDrop, railY,
    railZ, railX, chainX, chainZ, shelfTopY, rPipe, rHookWire,
    hasTopStorage, hasUnderLights
  });

  const matCopper = makeMat('mat_pot_copper', 'primary_surface', {
    color: pal.copper, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.92,
    microKind: 'metal', normalScale: 0.35
  });
  const matCopperDark = makeMat('mat_pot_copper_dark', 'primary_surface', {
    color: pal.copperDark, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.86,
    microKind: 'metal', normalScale: 0.45
  });
  const matIron = makeMat('mat_rack_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.44, metalness: 0.52, hdrMetalness: 0.84,
    microKind: 'metal', normalScale: 0.40
  });
  const matBrass = makeMat('mat_rack_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matTin = makeMat('mat_pot_tin', 'secondary_trim', {
    color: pal.tin, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.88
  });
  const matWood = makeMat('mat_rack_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood'
  });
  const matCrock = makeMat('mat_shelf_crock', 'stone_mineral', {
    color: pal.crock, roughness: 0.46, metalness: 0.02
  });
  const matHerb = makeMat('mat_shelf_herb', 'cloth_accent', {
    color: pal.herb, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_bulb_glass', 'glass_clear', {
    color: '#FFF6E5', roughness: 0.10, metalness: 0.08,
    transparent: true, opacity: 0.34, depthWrite: false
  });
  const matGlow = makeMat('mat_bulb_filament', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.french_copper;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pot_copper) matByName.mat_pot_copper.color.set(p.copper);
    if (matByName.mat_pot_copper_dark) matByName.mat_pot_copper_dark.color.set(p.copperDark);
    if (matByName.mat_rack_iron) matByName.mat_rack_iron.color.set(p.iron);
    if (matByName.mat_rack_brass) matByName.mat_rack_brass.color.set(p.brass);
    if (matByName.mat_pot_tin) matByName.mat_pot_tin.color.set(p.tin);
    if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
    if (matByName.mat_shelf_crock) matByName.mat_shelf_crock.color.set(p.crock);
    if (matByName.mat_shelf_herb) matByName.mat_shelf_herb.color.set(p.herb);
    if (matByName.mat_bulb_filament) {
      matByName.mat_bulb_filament.color.set(gHex);
      setDayEmissive(matByName.mat_bulb_filament, gHex, 0.24);
      setNightEmissive(matByName.mat_bulb_filament, gHex, 1.65);
    }
  });

  function makeRoundedRectPts(halfW, halfD, rCorner, segs = 4) {
    const pts = [];
    const r = Math.min(rCorner, halfW * 0.45, halfD * 0.45);
    const corners = [
      [halfW - r, halfD - r, 0, Math.PI * 0.5],
      [-halfW + r, halfD - r, Math.PI * 0.5, Math.PI],
      [-halfW + r, -halfD + r, Math.PI, Math.PI * 1.5],
      [halfW - r, -halfD + r, Math.PI * 1.5, Math.PI * 2]
    ];
    for (const [cx, cz, a0, a1] of corners) {
      for (let i = 0; i <= segs; i++) {
        const a = a0 + (a1 - a0) * (i / segs);
        pts.push([cx + Math.cos(a) * r, cz + Math.sin(a) * r]);
      }
    }
    return pts;
  }

  function buildSHook(name, x, z, yawRad) {
    const pts = [
      [0, 0.018 * S, -0.012 * S],
      [0, 0.022 * S, 0.008 * S],
      [0, 0.004 * S, 0.014 * S],
      [0, -0.020 * S, 0.0],
      [0, -0.044 * S, -0.013 * S],
      [0, -0.062 * S, 0.0],
      [0, -0.056 * S, 0.014 * S]
    ];
    const hookGeo = makeTaperedTube(pts, L.rHookWire, 14, 8, { capEnds: true });
    const hook = makeMesh(name, hookGeo, matIron);
    hook.position.set(x, L.railY, z);
    hook.rotation.y = yawRad;
    animGroup.add(hook);
    hookGeo.dispose();
    return L.railY - 0.058 * S;
  }

  // ---- 1. Primary Wrought-Iron Frame Band & Slatted Grid Shelf ----
  const outerPts = makeRoundedRectPts(L.rackW * 0.5, L.rackD * 0.5, 0.14 * S, 4);
  const innerPts = makeRoundedRectPts(L.rackW * 0.5 - L.frameThick, L.rackD * 0.5 - L.frameThick, 0.115 * S, 4).reverse();
  const frameGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(outerPts, L.frameH, 0.005 * S, {
    axis: 'y', holes: [innerPts], bevelSegments: 2
  }));
  const frameMesh = markNamedPart(makeMesh('rack_outer_frame', frameGeo, matIron));
  frameMesh.position.set(0, L.rackY, 0);
  animGroup.add(frameMesh);
  frameGeo.dispose();

  // Rivet accents along outer front/back frame faces
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const sz of [-1, 1]) {
    for (const [ri, rxFrac] of [-0.36, -0.18, 0.18, 0.36].entries()) {
      const rv = makeMesh(`rack_frame_rivet_${sz > 0 ? 'f' : 'b'}_${ri + 1}`, rivetGeo, matBrass);
      rv.position.set(L.rackW * rxFrac, L.rackY, sz * (L.rackD * 0.5 + 0.003 * S));
      animGroup.add(rv);
    }
  }
  rivetGeo.dispose();

  // Inner longitudinal bars (lower tier) + cross oak slats (upper tier, stepped in Y for zero Z-fighting)
  const innerSpanX = L.rackW - L.frameThick * 1.4;
  const innerSpanZ = L.rackD - L.frameThick * 1.4;
  const longBarGeo = makeRoundedBox(innerSpanX, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.5);
  for (const [bi, bz] of [-L.rackD * 0.24, 0, L.rackD * 0.24].entries()) {
    const bar = makeMesh(`rack_long_bar_${bi + 1}`, longBarGeo, matIron);
    bar.position.set(0, L.rackY - 0.008 * S, bz);
    animGroup.add(bar);
  }
  longBarGeo.dispose();

  const slatCount = Math.max(5, Math.round(rackWidth / 0.20));
  const slatGeo = makeRoundedBox(0.036 * S, 0.014 * S, innerSpanZ, 0.004 * S, 1, 2.5);
  for (let i = 0; i < slatCount; i++) {
    const t = slatCount > 1 ? i / (slatCount - 1) : 0.5;
    const sx = (t - 0.5) * (L.rackW - 0.28 * S);
    const slat = makeMesh(`rack_oak_slat_${i + 1}`, slatGeo, matWood);
    slat.position.set(sx, L.rackY + 0.009 * S, 0);
    animGroup.add(slat);
  }
  slatGeo.dispose();

  // Front & back brass maker medallions with canvas decals
  const matPlaqueDecal = makeCanvasDecal('mat_atelier_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2818';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2BA64';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F7E2B2';
    ctx2d.font = 'bold 26px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ATELIER CUIVRE', w * 0.5, h * 0.42, w - 36);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 16px Georgia, serif';
    ctx2d.fillText('PARIS · 1894', w * 0.5, h * 0.72, w - 48);
  }, { width: 256, height: 112, roughness: 0.30, metalness: 0.30, transparent: false });

  const plaqueBackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.088 * S, 0.018 * S, 0.008 * S, 2, 2.5));
  for (const sz of [1, -1]) {
    const tag = sz > 0 ? 'front' : 'back';
    const plaque = markNamedPart(makeMesh(`rack_plaque_${tag}`, plaqueBackGeo, matBrass));
    plaque.position.set(0, L.rackY, sz * (L.rackD * 0.5 + 0.008 * S));
    animGroup.add(plaque);
    mountSurfaceDecal(`rack_plaque_decal_${tag}`, plaque, matPlaqueDecal, [0.19 * S, 0.072 * S], {
      face: sz > 0 ? '+z' : '-z',
      surfaceOffset: 0.004 * S,
      parent: animGroup
    });
  }
  plaqueBackGeo.dispose();

  // ---- 2. Ceiling Rosettes & Inverted-V Forged Suspension Chains ----
  const rosetteGeo = makeLatheProfile([
    [0, 0], [0.068 * S, 0], [0.072 * S, 0.016 * S], [0.056 * S, 0.026 * S],
    [0.036 * S, 0.044 * S], [0.022 * S, 0.052 * S], [0, 0.052 * S]
  ], 16);
  const chainLinkGeo = new THREE.TorusGeometry(0.018 * S, 0.0055 * S, 6, 12);
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.032 * S, 0.034 * S, 0.007 * S, 1, 2.5));

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const rx = sx * L.chainX;
    const rosette = markNamedPart(makeMesh(`ceiling_rosette_${side}`, rosetteGeo, matIron));
    rosette.position.set(rx, L.ceilingY - 0.052 * S, 0);
    rosette.rotation.x = Math.PI;
    rosette.position.y = L.ceilingY;
    animGroup.add(rosette);

    const apexRing = makeMesh(`ceiling_apex_ring_${side}`, chainLinkGeo, matBrass);
    apexRing.position.set(rx, L.ceilingY - 0.052 * S, 0);
    animGroup.add(apexRing);

    for (const sz of [-1, 1]) {
      const fb = sz > 0 ? 'f' : 'b';
      const pBot = [rx, L.rackY + L.frameH * 0.5 + 0.008 * S, sz * L.chainZ];
      const pTop = [rx, L.ceilingY - 0.050 * S, 0];
      const lug = makeMesh(`rack_chain_lug_${side}_${fb}`, lugGeo, matBrass);
      lug.position.set(pBot[0], L.rackY + L.frameH * 0.5 + 0.006 * S, pBot[2]);
      animGroup.add(lug);

      makeStrutBetween(`suspension_rod_${side}_${fb}`, pBot, pTop, 0.0065 * S, matIron, {
        parent: animGroup, embed: 0.016 * S, radialSeg: 8
      });

      for (let li = 1; li <= 4; li++) {
        const u = li / 5;
        const lx = pBot[0] + (pTop[0] - pBot[0]) * u;
        const ly = pBot[1] + (pTop[1] - pBot[1]) * u;
        const lz = pBot[2] + (pTop[2] - pBot[2]) * u;
        const link = makeMesh(`chain_link_${side}_${fb}_${li}`, chainLinkGeo, matIron);
        link.position.set(lx, ly, lz);
        link.rotation.y = li % 2 === 0 ? 0 : Math.PI * 0.5;
        animGroup.add(link);
      }
    }
  }
  rosetteGeo.dispose();
  chainLinkGeo.dispose();
  lugGeo.dispose();

  // ---- 3. Lower Brass Hanging Rail & Forged Drop Brackets ----
  const railSpanX = L.railX * 2 + 0.02 * S;
  const railSpanZ = L.railZ * 2 + 0.02 * S;
  const frontBackRailGeo = makeRoundedBox(railSpanX, L.rPipe * 2, L.rPipe * 2, L.rPipe * 0.85, 2, 2.4);
  const sideRailGeo = makeRoundedBox(L.rPipe * 2, L.rPipe * 2, railSpanZ, L.rPipe * 0.85, 2, 2.4);

  for (const sz of [-1, 1]) {
    const rMesh = markNamedPart(makeMesh(`hang_rail_${sz > 0 ? 'front' : 'back'}`, frontBackRailGeo, matBrass));
    rMesh.position.set(0, L.railY, sz * L.railZ);
    animGroup.add(rMesh);
  }
  for (const sx of [-1, 1]) {
    const sMesh = makeMesh(`hang_rail_${sx > 0 ? 'l' : 'r'}`, sideRailGeo, matBrass);
    sMesh.position.set(sx * L.railX, L.railY + 0.006 * S, 0);
    animGroup.add(sMesh);
  }
  frontBackRailGeo.dispose();
  sideRailGeo.dispose();

  for (const sz of [-1, 1]) {
    for (const [bi, bx] of [-L.rackW * 0.34, 0, L.rackW * 0.34].entries()) {
      makeStrutBetween(
        `rail_drop_bracket_${sz > 0 ? 'f' : 'b'}_${bi + 1}`,
        [bx, L.rackY - L.frameH * 0.5 + 0.008 * S, sz * (L.rackD * 0.5 - L.frameThick * 0.5)],
        [bx, L.railY, sz * L.railZ],
        0.008 * S, matIron, { parent: animGroup, embed: 0.012 * S, radialSeg: 8 }
      );
    }
  }

  // ---- 4. Hero Hanging Copper Cookware (Hooked Directly onto S-Hooks) ----
  function addHangingSkillet(name, x, z, yawRad, rPan, panDepth, handleLen, matOuter) {
    const hookBotY = buildSHook(`${name}_hook`, x, z, yawRad);
    const grp = new THREE.Group();
    grp.name = `${name}_group`;
    grp.position.set(x, hookBotY, z);
    grp.rotation.set(0.08 * (z >= 0 ? 1 : -1), yawRad, (rand() - 0.5) * 0.06);

    const hGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, handleLen, 0.012 * S, 0.005 * S, 1, 2.5));
    const handle = makeMesh(`${name}_handle`, hGeo, matBrass);
    handle.position.set(0, -handleLen * 0.5 + 0.008 * S, 0);
    grp.add(handle);
    hGeo.dispose();

    const eyelet = makeMesh(`${name}_eyelet`, new THREE.TorusGeometry(0.014 * S, 0.0045 * S, 6, 12), matBrass);
    eyelet.position.set(0, 0.002 * S, 0);
    grp.add(eyelet);

    const panCenterY = -handleLen - rPan * 0.86;
    const outerGeo = makeLatheProfile([
      [0, 0], [rPan * 0.78, 0], [rPan * 0.88, panDepth * 0.22],
      [rPan, panDepth * 0.88], [rPan * 1.04, panDepth],
      [rPan * 0.94, panDepth], [rPan * 0.84, panDepth * 0.25], [0, panDepth * 0.16]
    ], 22);
    const panMesh = markNamedPart(makeMesh(`${name}_body`, outerGeo, matOuter));
    panMesh.rotation.x = Math.PI * 0.5;
    panMesh.position.set(0, panCenterY, -panDepth * 0.35);
    grp.add(panMesh);
    outerGeo.dispose();

    const tinGeo = makeLatheProfile([
      [0, 0], [rPan * 0.80, 0.004 * S], [rPan * 0.92, panDepth * 0.78], [0, panDepth * 0.78]
    ], 18);
    const tinMesh = makeMesh(`${name}_lining`, tinGeo, matTin);
    tinMesh.rotation.x = Math.PI * 0.5;
    tinMesh.position.set(0, panCenterY, -panDepth * 0.16);
    grp.add(tinMesh);
    tinGeo.dispose();

    const rivetPlate = makeMesh(`${name}_rivet_pad`, makeRoundedBox(0.044 * S, 0.028 * S, 0.014 * S, 0.004 * S, 1, 2.5), matBrass);
    rivetPlate.position.set(0, -handleLen + 0.005 * S, 0.002 * S);
    grp.add(rivetPlate);

    animGroup.add(grp);
  }

  function addHangingSaucepan(name, x, z, yawRad, rPot, potDepth, handleLen) {
    const hookBotY = buildSHook(`${name}_hook`, x, z, yawRad);
    const grp = new THREE.Group();
    grp.name = `${name}_group`;
    grp.position.set(x, hookBotY, z);
    grp.rotation.set(0.06 * (z >= 0 ? 1 : -1), yawRad, (rand() - 0.5) * 0.05);

    const hGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, handleLen, 0.012 * S, 0.005 * S, 1, 2.5));
    const handle = makeMesh(`${name}_handle`, hGeo, matBrass);
    handle.position.set(0, -handleLen * 0.5 + 0.008 * S, 0);
    grp.add(handle);
    hGeo.dispose();

    const eyelet = makeMesh(`${name}_eyelet`, new THREE.TorusGeometry(0.013 * S, 0.0045 * S, 6, 12), matBrass);
    eyelet.position.set(0, 0.002 * S, 0);
    grp.add(eyelet);

    const potCenterY = -handleLen - rPot * 0.88;
    const potGeo = makeLatheProfile([
      [0, 0], [rPot * 0.86, 0], [rPot * 0.96, potDepth * 0.14],
      [rPot, potDepth * 0.90], [rPot * 1.06, potDepth],
      [rPot * 0.93, potDepth], [rPot * 0.88, potDepth * 0.14], [0, potDepth * 0.10]
    ], 22);
    const potMesh = markNamedPart(makeMesh(`${name}_body`, potGeo, matCopper));
    potMesh.rotation.x = Math.PI * 0.5;
    potMesh.position.set(0, potCenterY, -potDepth * 0.45);
    grp.add(potMesh);
    potGeo.dispose();

    const rimBand = makeMesh(`${name}_rim_band`, new THREE.TorusGeometry(rPot * 0.99, 0.007 * S, 8, 22), matCopperDark);
    rimBand.position.set(0, potCenterY, -potDepth * 0.05);
    grp.add(rimBand);

    animGroup.add(grp);
  }

  function addHangingUtensil(name, x, z, yawRad, kind) {
    const hookBotY = buildSHook(`${name}_hook`, x, z, yawRad);
    const grp = new THREE.Group();
    grp.name = `${name}_group`;
    grp.position.set(x, hookBotY, z);
    grp.rotation.set(0, yawRad, (rand() - 0.5) * 0.06);

    const shaftLen = 0.24 * S;
    const shaft = makeMesh(`${name}_shaft`, makeRoundedBox(0.014 * S, shaftLen, 0.008 * S, 0.003 * S, 1, 2.4), matBrass);
    shaft.position.set(0, -shaftLen * 0.5 + 0.006 * S, 0);
    grp.add(shaft);

    if (kind === 'ladle') {
      const bowlGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0.006 * S], [0.044 * S, 0.028 * S],
        [0.046 * S, 0.044 * S], [0.039 * S, 0.044 * S], [0.024 * S, 0.012 * S], [0, 0.008 * S]
      ], 16);
      const bowl = markNamedPart(makeMesh(`${name}_bowl`, bowlGeo, matCopper));
      bowl.rotation.x = Math.PI * 0.45;
      bowl.position.set(0, -shaftLen - 0.022 * S, -0.018 * S);
      grp.add(bowl);
      bowlGeo.dispose();
    } else {
      const discGeo = makeLatheProfile([
        [0, 0], [0.048 * S, 0.005 * S], [0.052 * S, 0.012 * S], [0, 0.010 * S]
      ], 16);
      const disc = markNamedPart(makeMesh(`${name}_skimmer`, discGeo, matCopperDark));
      disc.rotation.x = Math.PI * 0.5;
      disc.position.set(0, -shaftLen - 0.038 * S, -0.004 * S);
      grp.add(disc);
      discGeo.dispose();
    }
    animGroup.add(grp);
  }

  // Front rail cookware (3 staggered hero pieces)
  addHangingSkillet('copper_skillet_lg', -L.rackW * 0.30, L.railZ, 0, 0.132 * S, 0.046 * S, 0.165 * S, matCopper);
  addHangingSaucepan('copper_saucepan_mid', 0, L.railZ, 0, 0.102 * S, 0.105 * S, 0.155 * S);
  addHangingSkillet('copper_pan_sm', L.rackW * 0.30, L.railZ, 0, 0.094 * S, 0.038 * S, 0.135 * S, matCopperDark);

  // Back rail cookware (2 balanced pieces facing -Z for rich back_34 view)
  addHangingSkillet('copper_saute_back', -L.rackW * 0.23, -L.railZ, Math.PI, 0.122 * S, 0.054 * S, 0.16 * S, matCopper);
  addHangingSaucepan('copper_colander_back', L.rackW * 0.23, -L.railZ, Math.PI, 0.110 * S, 0.095 * S, 0.145 * S);

  // End rail utensils (left ladle, right skimmer)
  addHangingUtensil('copper_ladle_l', -L.railX, 0, -Math.PI * 0.5, 'ladle');
  addHangingUtensil('copper_skimmer_r', L.railX, 0, Math.PI * 0.5, 'skimmer');

  // ---- 5. Optional Top Shelf Cookware & Herb Crock (hasTopStorage) ----
  if (hasTopStorage) {
    // Upright copper Dutch oven / stockpot on left side of top shelf
    const potX = -L.rackW * 0.25;
    const potZ = 0.01 * S;
    const rStock = 0.118 * S;
    const stockH = 0.145 * S;
    const stockGeo = makeLatheProfile([
      [0, 0], [rStock * 0.88, 0], [rStock, 0.022 * S],
      [rStock, stockH - 0.015 * S], [rStock * 1.05, stockH],
      [rStock * 0.94, stockH], [0, stockH - 0.01 * S]
    ], 22);
    const stockPot = markNamedPart(makeMesh('top_copper_stockpot', stockGeo, matCopper));
    stockPot.position.set(potX, L.shelfTopY - 0.004 * S, potZ);
    animGroup.add(stockPot);
    stockGeo.dispose();

    const lidGeo = makeLatheProfile([
      [0, 0.042 * S], [rStock * 0.55, 0.034 * S], [rStock * 0.98, 0.010 * S],
      [rStock * 1.04, 0], [0, 0]
    ], 22);
    const stockLid = makeMesh('top_stockpot_lid', lidGeo, matCopperDark);
    stockLid.position.set(potX, L.shelfTopY + stockH - 0.008 * S, potZ);
    animGroup.add(stockLid);

    const lidArch = makeMesh('top_stockpot_lid_handle', new THREE.TorusGeometry(0.032 * S, 0.0065 * S, 6, 14, Math.PI), matBrass);
    lidArch.position.set(potX, L.shelfTopY + stockH + 0.028 * S, potZ);
    animGroup.add(lidArch);

    for (const sx of [-1, 1]) {
      const ear = makeMesh(`top_stockpot_ear_${sx > 0 ? 'l' : 'r'}`, new THREE.TorusGeometry(0.026 * S, 0.0065 * S, 6, 12), matBrass);
      ear.position.set(potX + sx * (rStock + 0.012 * S), L.shelfTopY + stockH * 0.68, potZ);
      ear.rotation.x = Math.PI * 0.32;
      animGroup.add(ear);
    }

    // Stacked spare copper lids in center of top shelf
    for (let li = 0; li < 2; li++) {
      const lidStack = makeMesh(`top_spare_lid_${li + 1}`, lidGeo, li === 0 ? matCopper : matCopperDark);
      lidStack.position.set(L.rackW * 0.03 + li * 0.012 * S, L.shelfTopY - 0.003 * S + li * 0.026 * S, -0.02 * S);
      lidStack.scale.setScalar(0.92 - li * 0.14);
      animGroup.add(lidStack);
    }
    const spareKnob = makeMesh('top_spare_lid_knob', new THREE.TorusGeometry(0.024 * S, 0.0055 * S, 6, 12, Math.PI), matBrass);
    spareKnob.position.set(L.rackW * 0.03 + 0.012 * S, L.shelfTopY + 0.052 * S, -0.02 * S);
    animGroup.add(spareKnob);
    lidGeo.dispose();

    // Cream ceramic herb & wooden spoon crock on right side of top shelf
    const crockX = L.rackW * 0.27;
    const crockZ = 0.015 * S;
    const crockGeo = makeLatheProfile([
      [0, 0], [0.056 * S, 0], [0.068 * S, 0.055 * S], [0.064 * S, 0.125 * S],
      [0.070 * S, 0.142 * S], [0.056 * S, 0.142 * S], [0.052 * S, 0.024 * S], [0, 0.020 * S]
    ], 18);
    const crock = markNamedPart(makeMesh('top_ceramic_crock', crockGeo, matCrock));
    crock.position.set(crockX, L.shelfTopY - 0.004 * S, crockZ);
    animGroup.add(crock);
    crockGeo.dispose();

    const spoonGeo = makeRoundedBox(0.016 * S, 0.19 * S, 0.008 * S, 0.004 * S, 1, 2.4);
    const spoon = makeMesh('top_wooden_spoon', spoonGeo, matWood);
    spoon.position.set(crockX + 0.022 * S, L.shelfTopY + 0.135 * S, crockZ - 0.012 * S);
    spoon.rotation.set(-0.14, 0.25, -0.22);
    animGroup.add(spoon);
    spoonGeo.dispose();

    const herbGeo = makeSmoothBlob(0.042 * S, {
      wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.4, scaleX: 1.0, scaleY: 1.35, scaleZ: 0.9, seed: 19
    });
    for (const [hi, hx, hz, rotZ] of [[1, -0.020, 0.012, 0.18], [2, 0.006, -0.016, -0.10], [3, -0.004, 0.020, 0.05]]) {
      const tuft = makeMesh(`top_herb_tuft_${hi}`, herbGeo, matHerb);
      tuft.position.set(crockX + hx * S, L.shelfTopY + 0.155 * S, crockZ + hz * S);
      tuft.rotation.set((rand() - 0.5) * 0.2, hi * 1.1, rotZ);
      animGroup.add(tuft);
    }
    herbGeo.dispose();
  }

  // ---- 6. Optional Under-Rack Warm Edison Pendant Lights (hasUnderLights) ----
  if (hasUnderLights) {
    const capGeo = makeLatheProfile([
      [0, 0], [0.022 * S, 0], [0.024 * S, 0.026 * S], [0.014 * S, 0.044 * S], [0, 0.044 * S]
    ], 12);
    const globeGeo = makeLatheProfile([
      [0, 0], [0.026 * S, 0.010 * S], [0.036 * S, 0.034 * S],
      [0.024 * S, 0.068 * S], [0.016 * S, 0.082 * S], [0, 0.082 * S]
    ], 14);
    const filGeo = new THREE.TorusGeometry(0.011 * S, 0.0035 * S, 6, 12);

    for (const sx of [-1, 1]) {
      const side = sx > 0 ? 'l' : 'r';
      const lx = sx * L.rackW * 0.21;
      const stemTopY = L.rackY - 0.006 * S;
      const socketY = L.rackY - 0.068 * S;

      makeStrutBetween(`under_light_stem_${side}`, [lx, stemTopY, 0], [lx, socketY, 0], 0.006 * S, matBrass, {
        parent: animGroup, embed: 0.012 * S, radialSeg: 8
      });

      const cap = markNamedPart(makeMesh(`under_light_socket_${side}`, capGeo, matBrass));
      cap.position.set(lx, socketY - 0.022 * S, 0);
      animGroup.add(cap);

      const fil = makeMesh(`under_light_filament_${side}`, filGeo, matGlow, false);
      fil.position.set(lx, socketY - 0.064 * S, 0);
      animGroup.add(fil);

      const globe = makeMesh(`under_light_globe_${side}`, globeGeo, matGlass, false);
      globe.position.set(lx, socketY - 0.100 * S, 0);
      animGroup.add(globe);
    }
    capGeo.dispose();
    globeGeo.dispose();
    filGeo.dispose();
  }

  // ---- 7. Sockets & Analytical Physics Collider ----
  addSocket('top_stack', animGroup, [0, L.shelfTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.rackW * 0.15, L.railY, L.railZ], [0, 0, 0], {
    accepts: ['prop_small', 'tool']
  });
  addSocket('slot_2', animGroup, [L.rackW * 0.15, L.railY, -L.railZ], [0, 0, 0], {
    accepts: ['prop_small', 'tool']
  });

  addAutoCollider(animGroup, {
    name: 'col_pot_rack_main',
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