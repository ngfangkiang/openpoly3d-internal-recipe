// Asset: spray_paint_cans | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Stylized vinyl-chibi spray paint aerosol cans with removable overcap, sculpted fat-cap nozzles,
// optional industrial wood-and-steel carry caddy, high-res graphic labels, and UV-reactive night accents.

export const meta = {
  id: 'spray_paint_cans',
  name: 'Spray Paint Cans',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.36,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_material', 'customizable_colorway', 'stackable_prop'],
  sceneTags: ['spray_paint', 'aerosol', 'graffiti', 'street_art', 'workshop', 'crafting', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top of the hero spray can cap for stacking small props or paint markers',
    slot_1: 'Front-left slot for a spare nozzle cap or small crafting tool',
    slot_2: 'Rear-right slot for a rag, brush, or extra aerosol supply'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'street_neon',
      options: ['street_neon', 'workshop_classic', 'pastel_vinyl']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    canCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 1,
      max: 5,
      step: 1
    },
    hasCaddyTray: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    capLift: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.25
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
      max: 1.45,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Street Art Caddy Trio',
      values: { colorway: 'street_neon', accentColor: '', canCount: 3, hasCaddyTray: true, capLift: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Single Workshop Can',
      values: { colorway: 'workshop_classic', accentColor: '', canCount: 1, hasCaddyTray: false, capLift: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Full Five-Can Crate',
      values: { colorway: 'street_neon', accentColor: '#FF9E2C', canCount: 5, hasCaddyTray: true, capLift: 0.5, nightMode: false, scale: 1.35 }
    },
    night_or_state: {
      label: 'UV Glow Night Pack',
      values: { colorway: 'street_neon', accentColor: '#00E5FF', canCount: 4, hasCaddyTray: true, capLift: 1.0, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Loose Pastel Cluster',
      values: { colorway: 'pastel_vinyl', accentColor: '#FF3B6B', canCount: 3, hasCaddyTray: false, capLift: 0.75, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'graffiti_stencil_kit',
    'paint_roller_tray',
    'workshop_tool_crate',
    'street_art_backpack'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['street_neon', 'workshop_classic', 'pastel_vinyl'], 'street_neon');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const canCount = clampInt(options.canCount, 1, 5, 3);
  const hasCaddyTray = options.hasCaddyTray !== undefined ? Boolean(options.hasCaddyTray) : true;
  const capLift = clamp(options.capLift, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.45, 1.0);

  setAppliedOptions({
    colorway, accentColor, canCount, hasCaddyTray, capLift, nightMode, scale: scaleVal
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
    street_neon: {
      wood: '#8D5F38',
      steel: '#BCC7D4',
      iron: '#3A414A',
      rubber: '#2C313A',
      canBody: '#EEF3F8',
      nozzle: '#FFF6E5',
      paintA: '#FF3B6B',
      paintB: '#00C2E8',
      paintC: '#FFB82E',
      paintD: '#49C95B',
      paintE: '#9B5DE5',
      glow: '#00E5FF'
    },
    workshop_classic: {
      wood: '#7A502C',
      steel: '#B4C0CC',
      iron: '#383E47',
      rubber: '#2A2E35',
      canBody: '#E8E3D8',
      nozzle: '#F7F1E1',
      paintA: '#C93B4B',
      paintB: '#2F6FD6',
      paintC: '#D4A24C',
      paintD: '#3B8C5A',
      paintE: '#E07A2F',
      glow: '#FF9E2C'
    },
    pastel_vinyl: {
      wood: '#B0855B',
      steel: '#C8D3DF',
      iron: '#4C5460',
      rubber: '#3C424D',
      canBody: '#FFF9F0',
      nozzle: '#FFFFFF',
      paintA: '#FF7A9E',
      paintB: '#66D7E8',
      paintC: '#FFD166',
      paintD: '#7BD88F',
      paintE: '#B892FF',
      glow: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.street_neon;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rCan = 0.062 * S;
  const canBodyH = 0.252 * S;
  const domeH = 0.040 * S;
  const valveH = 0.015 * S;
  const rNozzle = 0.016 * S;
  const nozzleH = 0.024 * S;
  const overcapH = 0.066 * S;
  const capLiftMax = 0.092 * S;
  const trayWallT = 0.016 * S;
  const trayFloorH = 0.018 * S;
  const trayFootH = 0.012 * S;
  const trayH = 0.108 * S;
  const baseY = hasCaddyTray ? (trayFootH + trayFloorH - 0.002 * S) : 0;

  // Sum-of-radii non-overlapping cluster coordinates (min center dist >= 2*rCan + 0.020*S)
  const CAN_LAYOUTS = {
    1: [
      { x: 0, z: 0, hScale: 1.0, yaw: 0.05, capped: true }
    ],
    2: [
      { x: -0.074 * S, z: 0.012 * S, hScale: 1.0, yaw: 0.12, capped: true },
      { x: 0.074 * S, z: -0.014 * S, hScale: 0.94, yaw: -0.22, capped: false }
    ],
    3: [
      { x: 0, z: 0.060 * S, hScale: 1.0, yaw: 0.06, capped: true },
      { x: -0.078 * S, z: -0.068 * S, hScale: 0.95, yaw: 0.28, capped: false },
      { x: 0.078 * S, z: -0.068 * S, hScale: 1.03, yaw: -0.24, capped: true }
    ],
    4: [
      { x: -0.076 * S, z: 0.072 * S, hScale: 1.0, yaw: 0.08, capped: true },
      { x: 0.076 * S, z: 0.068 * S, hScale: 0.94, yaw: -0.18, capped: false },
      { x: -0.076 * S, z: -0.076 * S, hScale: 1.04, yaw: 0.31, capped: true },
      { x: 0.076 * S, z: -0.072 * S, hScale: 0.97, yaw: -0.26, capped: true }
    ],
    5: [
      { x: -0.080 * S, z: 0.076 * S, hScale: 1.0, yaw: 0.07, capped: true },
      { x: 0.080 * S, z: 0.076 * S, hScale: 0.94, yaw: -0.19, capped: false },
      { x: -0.148 * S, z: -0.068 * S, hScale: 0.98, yaw: 0.24, capped: true },
      { x: 0, z: -0.076 * S, hScale: 1.05, yaw: -0.09, capped: true },
      { x: 0.148 * S, z: -0.068 * S, hScale: 0.96, yaw: -0.32, capped: true }
    ]
  };
  const activeCans = CAN_LAYOUTS[canCount] || CAN_LAYOUTS[3];

  let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
  for (const c of activeCans) {
    if (c.x < minX) minX = c.x;
    if (c.x > maxX) maxX = c.x;
    if (c.z < minZ) minZ = c.z;
    if (c.z > maxZ) maxZ = c.z;
  }
  const trayPad = rCan + 0.024 * S;
  const trayInnerW = Math.max(0.22 * S, (maxX - minX) + trayPad * 2);
  const trayInnerD = Math.max(0.20 * S, (maxZ - minZ) + trayPad * 2);
  const trayW = trayInnerW + trayWallT * 2;
  const trayD = trayInnerD + trayWallT * 2;

  const L = strictLayout({
    S, canCount, hasCaddyTray,
    rCan, canBodyH, domeH, valveH, rNozzle, nozzleH, overcapH, capLiftMax,
    trayWallT, trayFloorH, trayFootH, trayH, trayInnerW, trayInnerD, trayW, trayD, baseY
  });

  // Materials (5-tier PBR roughness ladder >= 0.50 spread)
  const matWood = makeMat('mat_caddy_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.78, metalness: 0.02, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matSteel = makeMat('mat_can_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_caddy_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.54, hdrMetalness: 0.84
  });
  const matRubber = makeMat('mat_can_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matCanBody = makeMat('mat_can_body', 'primary_surface', {
    color: pal.canBody, roughness: 0.42, metalness: 0.08
  });
  const matNozzle = makeMat('mat_can_nozzle', 'primary_surface', {
    color: pal.nozzle, roughness: 0.48, metalness: 0.02
  });
  const matPaintA = makeMat('mat_paint_a', 'secondary_trim', { color: pal.paintA, roughness: 0.32, metalness: 0.06 });
  const matPaintB = makeMat('mat_paint_b', 'secondary_trim', { color: pal.paintB, roughness: 0.32, metalness: 0.06 });
  const matPaintC = makeMat('mat_paint_c', 'secondary_trim', { color: pal.paintC, roughness: 0.32, metalness: 0.06 });
  const matPaintD = makeMat('mat_paint_d', 'cloth_accent', { color: pal.paintD, roughness: 0.34, metalness: 0.05 });
  const matPaintE = makeMat('mat_paint_e', 'cloth_accent', { color: pal.paintE, roughness: 0.34, metalness: 0.05 });
  const paintMats = [matPaintA, matPaintB, matPaintC, matPaintD, matPaintE];
  const paintHexes = [pal.paintA, pal.paintB, pal.paintC, pal.paintD, pal.paintE];

  const matUvGlow = makeMat('mat_uv_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.12,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.35 : 0.14,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.street_neon;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_caddy_wood) matByName.mat_caddy_wood.color.set(p.wood);
    if (matByName.mat_can_steel) matByName.mat_can_steel.color.set(p.steel);
    if (matByName.mat_caddy_iron) matByName.mat_caddy_iron.color.set(p.iron);
    if (matByName.mat_can_rubber) matByName.mat_can_rubber.color.set(p.rubber);
    if (matByName.mat_can_body) matByName.mat_can_body.color.set(p.canBody);
    if (matByName.mat_can_nozzle) matByName.mat_can_nozzle.color.set(p.nozzle);
    if (matByName.mat_paint_a) matByName.mat_paint_a.color.set(p.paintA);
    if (matByName.mat_paint_b) matByName.mat_paint_b.color.set(p.paintB);
    if (matByName.mat_paint_c) matByName.mat_paint_c.color.set(p.paintC);
    if (matByName.mat_paint_d) matByName.mat_paint_d.color.set(p.paintD);
    if (matByName.mat_paint_e) matByName.mat_paint_e.color.set(p.paintE);
    if (matByName.mat_uv_glow) {
      matByName.mat_uv_glow.color.set(gHex);
      setDayEmissive(matByName.mat_uv_glow, gHex, 0.14);
      setNightEmissive(matByName.mat_uv_glow, gHex, 1.35);
    }
  });

  // Shared procedural lathe geometries (watertight [0, y0]..[0, y1] endpoints)
  const segRadial = lodSeg(20, 12);
  const rCanBase = L.rCan;

  const makeCanBodyGeo = (hBody) => makeLatheProfile([
    [0, 0],
    [rCanBase * 0.90, 0],
    [rCanBase * 0.97, 0.006 * S],
    [rCanBase * 1.01, 0.012 * S],
    [rCanBase * 0.99, 0.018 * S],
    [rCanBase, hBody * 0.18],
    [rCanBase, hBody * 0.92],
    [rCanBase * 0.985, hBody * 0.98],
    [rCanBase * 0.92, hBody],
    [0, hBody]
  ], segRadial);

  const makeShoulderDomeGeo = () => makeLatheProfile([
    [0, 0],
    [rCanBase * 0.95, 0],
    [rCanBase * 0.98, 0.005 * S],
    [rCanBase * 0.94, 0.011 * S],
    [rCanBase * 0.80, L.domeH * 0.55],
    [rCanBase * 0.56, L.domeH * 0.92],
    [rCanBase * 0.44, L.domeH],
    [0, L.domeH]
  ], segRadial);

  const makeColorRingGeo = () => makeLatheProfile([
    [0, 0],
    [rCanBase * 0.94, 0],
    [rCanBase * 1.02, 0.005 * S],
    [rCanBase * 1.02, 0.014 * S],
    [rCanBase * 0.91, 0.020 * S],
    [0, 0.020 * S]
  ], segRadial);

  const makeValveCupGeo = () => makeLatheProfile([
    [0, 0],
    [rCanBase * 0.43, 0],
    [rCanBase * 0.46, L.valveH * 0.45],
    [rCanBase * 0.42, L.valveH * 0.92],
    [rCanBase * 0.34, L.valveH],
    [0, L.valveH]
  ], lodSeg(16, 10));

  const makeNozzleGeo = () => makeLatheProfile([
    [0, 0],
    [L.rNozzle * 0.88, 0],
    [L.rNozzle, L.nozzleH * 0.18],
    [L.rNozzle * 1.02, L.nozzleH * 0.80],
    [L.rNozzle * 0.88, L.nozzleH],
    [0, L.nozzleH]
  ], lodSeg(14, 10));

  const makeOvercapGeo = () => makeLatheProfile([
    [0, 0],
    [rCanBase * 0.97, 0],
    [rCanBase * 0.99, 0.006 * S],
    [rCanBase * 0.975, L.overcapH * 0.84],
    [rCanBase * 0.92, L.overcapH * 0.96],
    [rCanBase * 0.82, L.overcapH],
    [0, L.overcapH]
  ], segRadial);

  const shoulderGeo = makeShoulderDomeGeo();
  const colorRingGeo = makeColorRingGeo();
  const valveCupGeo = makeValveCupGeo();
  const nozzleGeo = makeNozzleGeo();
  const overcapGeo = makeOvercapGeo();
  const stemGeo = new THREE.CylinderGeometry(0.0048 * S, 0.0052 * S, 0.016 * S, 8);
  const dotGeo = new THREE.SphereGeometry(0.0056 * S, 8, 6);
  const capBeadGeo = new THREE.TorusGeometry(rCanBase * 0.985, 0.0045 * S, 8, segRadial);
  const capTopDiscGeo = new THREE.CylinderGeometry(rCanBase * 0.62, rCanBase * 0.64, 0.005 * S, lodSeg(16, 10));
  const gripBandGeo = makeLatheProfile([
    [0, 0],
    [rCanBase * 1.012, 0],
    [rCanBase * 1.018, 0.004 * S],
    [rCanBase * 1.018, 0.026 * S],
    [rCanBase * 1.012, 0.030 * S],
    [0, 0.030 * S]
  ], segRadial);

  // Back barcode / mixing-ball instruction decal (shared across cans for back_34 polish)
  const matBackLabel = makeCanvasDecal('mat_can_back_label', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#F2F5F8';
    ctx2d.fillRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#1E232B';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SHAKE 60s', w * 0.5, 36, w - 32);
    // Stylized barcode stripes
    for (let i = 0; i < 18; i++) {
      const bw = (i % 3 === 0) ? 5 : 2;
      ctx2d.fillRect(22 + i * 8, 52, bw, 46);
    }
    ctx2d.font = 'bold 14px sans-serif';
    ctx2d.fillText('400ML · PRO', w * 0.5, 114, w - 32);
  }, { width: 192, height: 128, roughness: 0.68, metalness: 0.02 });

  // Optional Industrial Carry Caddy Tray (true hollow recessed cavity + twin side handles + corner brackets)
  if (L.hasCaddyTray) {
    const trayGeo = makeRecessedPanel(L.trayW, L.trayH, L.trayD, L.trayWallT, L.trayH - L.trayFloorH, 0.010 * S, { upAxis: '+y' });
    const trayMesh = markNamedPart(makeMesh('caddy_tray_box', trayGeo, matWood));
    trayMesh.position.set(0, L.trayFootH + L.trayH * 0.5, 0);
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, L.trayFootH, 0.034 * S, 0.005 * S, 1, 2.6));
    const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, L.trayH + 0.006 * S, 0.028 * S, 0.006 * S, 1, 2.8));
    const rivetGeo = new THREE.SphereGeometry(0.0055 * S, 8, 6);

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
        const foot = makeMesh(`caddy_foot_${tag}`, footGeo, matRubber);
        foot.position.set(sx * (L.trayW * 0.5 - 0.026 * S), L.trayFootH * 0.5, sz * (L.trayD * 0.5 - 0.026 * S));
        animGroup.add(foot);

        const brk = makeMesh(`caddy_bracket_${tag}`, bracketGeo, matSteel);
        brk.position.set(sx * (L.trayW * 0.5 - 0.008 * S), L.trayFootH + L.trayH * 0.5, sz * (L.trayD * 0.5 - 0.008 * S));
        animGroup.add(brk);

        const riv = makeMesh(`caddy_rivet_${tag}`, rivetGeo, matIron);
        riv.position.set(sx * (L.trayW * 0.5 - 0.006 * S), L.trayFootH + L.trayH * 0.78, sz * (L.trayD * 0.5 + 0.006 * S));
        animGroup.add(riv);
      }

      // Twin chunky side carry handles on +X and -X walls (clear of lifted caps!)
      const hMountX = sx * (L.trayW * 0.5);
      const hOutX = sx * (L.trayW * 0.5 + 0.028 * S);
      const hY = L.trayFootH + L.trayH * 0.62;
      const hHalfZ = Math.min(0.055 * S, L.trayD * 0.28);
      const hSide = sx > 0 ? 'l' : 'r';

      makeStrutBetween(`caddy_handle_post_f_${hSide}`, [hMountX, hY, hHalfZ], [hOutX, hY, hHalfZ], 0.0075 * S, matIron, { embedA: 0.012 * S, embedB: 0.004 * S, parent: animGroup });
      makeStrutBetween(`caddy_handle_post_b_${hSide}`, [hMountX, hY, -hHalfZ], [hOutX, hY, -hHalfZ], 0.0075 * S, matIron, { embedA: 0.012 * S, embedB: 0.004 * S, parent: animGroup });
      makeStrutBetween(`caddy_handle_bar_${hSide}`, [hOutX, hY, -hHalfZ - 0.004 * S], [hOutX, hY, hHalfZ + 0.004 * S], 0.010 * S, matRubber, { embed: 0.002 * S, parent: animGroup });
    }
    footGeo.dispose();
    bracketGeo.dispose();
    rivetGeo.dispose();

    // Front stencil nameplate decal on +Z tray wall
    const matTrayFrontDecal = makeCanvasDecal('mat_caddy_front_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#262B34';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = pal.paintC;
      ctx2d.lineWidth = 8;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('SPRAY KIT', w * 0.5, h * 0.58, w - 36);
      ctx2d.fillStyle = pal.paintA;
      ctx2d.fillRect(22, h - 22, w - 44, 8);
    }, { width: 256, height: 96, roughness: 0.52, metalness: 0.12 });

    mountSurfaceDecal('caddy_front_stencil', trayMesh, matTrayFrontDecal, [Math.min(0.18 * S, L.trayW * 0.62), 0.062 * S], {
      face: '+z',
      offsetUV: [0, 0],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    // Rear hazard/batch decal on -Z tray wall for back_34 visual richness
    const matTrayBackDecal = makeCanvasDecal('mat_caddy_back_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2A303A';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.fillStyle = pal.paintC;
      for (let i = -2; i < 10; i++) {
        ctx2d.beginPath();
        ctx2d.moveTo(i * 34, 0);
        ctx2d.lineTo(i * 34 + 16, 0);
        ctx2d.lineTo(i * 34 - 12, h);
        ctx2d.lineTo(i * 34 - 28, h);
        ctx2d.closePath();
        ctx2d.fill();
      }
      ctx2d.fillStyle = '#1E232B';
      ctx2d.fillRect(40, 20, w - 80, h - 40);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 24px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('AEROSOL', w * 0.5, h * 0.60, w - 96);
    }, { width: 256, height: 96, roughness: 0.56, metalness: 0.08 });

    mountSurfaceDecal('caddy_back_stencil', trayMesh, matTrayBackDecal, [Math.min(0.17 * S, L.trayW * 0.58), 0.056 * S], {
      face: '-z',
      offsetUV: [0, 0],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // Build each spray paint can
  let heroCapOffset = null;
  let heroTopLocalY = L.overcapH;

  for (let i = 0; i < activeCans.length; i++) {
    const cfg = activeCans[i];
    const hBody = L.canBodyH * cfg.hScale;
    const paintMat = paintMats[i % paintMats.length];
    const paintHex = paintHexes[i % paintHexes.length];

    const canGroup = markNamedPart(makeGroup(`spray_can_${i}`));
    canGroup.position.set(cfg.x, L.baseY, cfg.z);
    canGroup.rotation.y = cfg.yaw + (rand() - 0.5) * 0.08;
    animGroup.add(canGroup);

    // Primary sculpted body
    const bodyGeo = makeCanBodyGeo(hBody);
    const bodyMesh = makeMesh(`can_${i}_body`, bodyGeo, matCanBody);
    canGroup.add(bodyMesh);
    bodyGeo.dispose();

    // Matte rubberized lower grip band (ensures roughness spread >= 0.50 even in single-can compact_min)
    const gripBand = makeMesh(`can_${i}_grip_band`, gripBandGeo, matRubber);
    gripBand.position.set(0, 0.016 * S, 0);
    canGroup.add(gripBand);

    // Metallic brushed shoulder dome
    const shoulder = makeMesh(`can_${i}_shoulder`, shoulderGeo, matSteel);
    shoulder.position.set(0, hBody - 0.004 * S, 0);
    canGroup.add(shoulder);

    // Color-coded plastic collar ring on shoulder rim
    const ring = makeMesh(`can_${i}_color_ring`, colorRingGeo, paintMat);
    ring.position.set(0, hBody - 0.006 * S, 0);
    canGroup.add(ring);

    // Crimped metal valve cup
    const valveY = hBody + L.domeH - 0.004 * S;
    const valveCup = makeMesh(`can_${i}_valve_cup`, valveCupGeo, matSteel);
    valveCup.position.set(0, valveY, 0);
    canGroup.add(valveCup);

    // Valve stem + sculpted chunky fat-cap nozzle
    const stem = makeMesh(`can_${i}_valve_stem`, stemGeo, matNozzle);
    stem.position.set(0, valveY + L.valveH + 0.004 * S, 0);
    canGroup.add(stem);

    const nozzleY = valveY + L.valveH + 0.008 * S;
    const nozzle = makeMesh(`can_${i}_nozzle`, nozzleGeo, matNozzle);
    nozzle.position.set(0, nozzleY, 0);
    canGroup.add(nozzle);

    // Colored directional spray orifice dot facing +Z
    const nozzleDot = makeMesh(`can_${i}_nozzle_dot`, dotGeo, paintMat);
    nozzleDot.position.set(0, nozzleY + L.nozzleH * 0.56, L.rNozzle * 0.94);
    canGroup.add(nozzleDot);

    // Localized UV-reactive emissive indicator badge on shoulder collar (<= 10% surface area)
    const uvBadge = makeMesh(`can_${i}_uv_badge`, dotGeo, matUvGlow, false);
    uvBadge.scale.set(1.35, 0.85, 0.75);
    uvBadge.position.set(0, hBody + 0.005 * S, L.rCan * 0.99);
    canGroup.add(uvBadge);

    // Crisp 256x256 stylized front label decal conformed to cylinder front (+Z)
    const matFrontLabel = makeCanvasDecal(`mat_can_${i}_front_label`, (ctx2d, w, h) => {
      ctx2d.fillStyle = '#1E232B';
      ctx2d.fillRect(0, 0, w, h);
      // Top bold color header band
      ctx2d.fillStyle = paintHex;
      ctx2d.fillRect(0, 0, w, h * 0.42);
      // Stylized paint splatter circle
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.22, 26, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.fillStyle = paintHex;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.22, 13, 0, Math.PI * 2);
      ctx2d.fill();
      // Accent divider stripe
      ctx2d.fillStyle = glowHex;
      ctx2d.fillRect(0, h * 0.42, w, 10);
      // Bold typography with strict maxWidth
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('SPRAY', w * 0.5, h * 0.67, w - 24);
      ctx2d.fillStyle = paintHex;
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.fillText(`NO.0${i + 1} · MATTE`, w * 0.5, h * 0.86, w - 24);
    }, { width: 256, height: 256, roughness: 0.44, metalness: 0.05 });

    mountSurfaceDecal(`can_${i}_label_front`, bodyMesh, matFrontLabel, [L.rCan * 1.48, hBody * 0.56], {
      face: '+z',
      offsetUV: [0, 0.014 * S],
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: canGroup
    });

    // Back label decal on -Z for 360-degree visual completeness
    mountSurfaceDecal(`can_${i}_label_back`, bodyMesh, matBackLabel, [L.rCan * 1.24, hBody * 0.36], {
      face: '-z',
      offsetUV: [0, 0.012 * S],
      surfaceOffset: 0.0045 * S,
      conformToSurface: 'auto',
      parent: canGroup
    });

    // Overcap assembly
    const capSeatY = hBody + 0.004 * S;
    if (i === 0) {
      // Hero can has prismatic_slide cap_pivot (Zeroed Rest Pose; capLift sunk into offset group)
      const capPivot = markNamedPart(mountPivotAtLocal('cap_pivot', canGroup, [0, capSeatY, 0], {
        role: 'cap_slide',
        kind: 'prismatic_slide',
        axes: ['y'],
        slideAxis: [0, 1, 0],
        limitsMeters: { y: [0, L.capLiftMax] },
        defaultOpenRatio: capLift
      }));
      const capOffset = makeOffsetGroup(capPivot, 'cap_lift_offset', { pos: [0, capLift * L.capLiftMax, 0] });
      heroCapOffset = capOffset;

      const capMesh = makeMesh('can_0_overcap', overcapGeo, paintMat);
      capOffset.add(capMesh);

      const capBead = makeMesh('can_0_cap_bead', capBeadGeo, matSteel);
      capBead.rotation.x = Math.PI / 2;
      capBead.position.set(0, 0.005 * S, 0);
      capOffset.add(capBead);

      const capTopDot = makeMesh('can_0_cap_top_swatch', capTopDiscGeo, matNozzle);
      capTopDot.position.set(0, L.overcapH + 0.001 * S, 0);
      capOffset.add(capTopDot);
    } else if (cfg.capped) {
      const capMesh = makeMesh(`can_${i}_overcap`, overcapGeo, paintMat);
      capMesh.position.set(0, capSeatY, 0);
      canGroup.add(capMesh);

      const capBead = makeMesh(`can_${i}_cap_bead`, capBeadGeo, matSteel);
      capBead.rotation.x = Math.PI / 2;
      capBead.position.set(0, capSeatY + 0.005 * S, 0);
      canGroup.add(capBead);

      const capTopDot = makeMesh(`can_${i}_cap_top_swatch`, capTopDiscGeo, matNozzle);
      capTopDot.position.set(0, capSeatY + L.overcapH + 0.001 * S, 0);
      canGroup.add(capTopDot);
    }
  }

  // Tertiary storytelling details: 2 spare fat-cap nozzles placed flat on floor/tray rim with zero overlap
  const spareCoords = L.hasCaddyTray
    ? [
      [L.trayW * 0.5 + 0.036 * S, 0, L.trayD * 0.28],
      [-L.trayW * 0.5 - 0.036 * S, 0, L.trayD * 0.22]
    ]
    : [
      [L.rCan + 0.034 * S, 0, 0.052 * S],
      [-L.rCan - 0.034 * S, 0, 0.044 * S]
    ];

  for (let sIdx = 0; sIdx < spareCoords.length; sIdx++) {
    const [sx, sy, sz] = spareCoords[sIdx];
    const spareNozzle = makeMesh(`spare_nozzle_${sIdx + 1}_body`, nozzleGeo, matNozzle);
    spareNozzle.position.set(sx, sy, sz);
    spareNozzle.rotation.y = (sIdx === 0 ? -0.45 : 0.62);
    animGroup.add(spareNozzle);

    const spareDot = makeMesh(`spare_nozzle_${sIdx + 1}_dot`, dotGeo, paintMats[(sIdx + 1) % paintMats.length]);
    spareDot.position.set(
      sx + Math.sin(spareNozzle.rotation.y) * L.rNozzle * 0.94,
      sy + L.nozzleH * 0.56,
      sz + Math.cos(spareNozzle.rotation.y) * L.rNozzle * 0.94
    );
    animGroup.add(spareDot);
  }

  shoulderGeo.dispose();
  colorRingGeo.dispose();
  valveCupGeo.dispose();
  nozzleGeo.dispose();
  overcapGeo.dispose();
  stemGeo.dispose();
  dotGeo.dispose();
  capBeadGeo.dispose();
  capTopDiscGeo.dispose();
  gripBandGeo.dispose();

  // Standard sockets (canonical SocketTag enum)
  if (heroCapOffset) {
    addSocket('top_stack', heroCapOffset, [0, heroTopLocalY + 0.004 * S, 0], [0, 0, 0], {
      accepts: ['prop_small', 'pickup']
    });
  }
  addSocket('slot_1', animGroup, [spareCoords[1][0], 0.002 * S, spareCoords[1][2] - 0.04 * S], [0, 0, 0], {
    accepts: ['tool', 'pickup']
  });
  addSocket('slot_2', animGroup, [spareCoords[0][0], 0.002 * S, spareCoords[0][2] - 0.04 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  // Analytical physics collider
  addAutoCollider(animGroup, {
    name: 'col_spray_paint_cans',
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