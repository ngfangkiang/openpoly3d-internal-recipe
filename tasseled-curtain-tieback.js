// Asset: tasseled_curtain_tieback | Pack: interior | OpenPoly3D V1.0 Recipe
// Sculpted wall-rosette hook, twisted twin-strand braided cord loop, brooch cinch, and layered silk tassels.

export const meta = {
  id: 'tasseled_curtain_tieback',
  name: 'Tasseled Curtain Tieback',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.35,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['wall_mounted_decor', 'drapery_tieback', 'customizable_colorway'],
  sceneTags: ['interior', 'curtain', 'tieback', 'tassel', 'drapery', 'brass', 'velvet', 'cozy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear wall-rosette mounting face for snapping flush against window trim or wall',
    interior_socket: 'Center of the braided cord embrace loop for anchoring gathered curtain folds'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_velvet',
      options: ['crimson_velvet', 'emerald_brocade', 'ivory_champagne']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    drapeSpread: {
      type: 'number',
      group: 'proportion',
      default: 0.38,
      min: 0.28,
      max: 0.52,
      step: 0.04
    },
    hasTwinTassels: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasBeadedCollar: {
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
      label: 'Crimson Velvet Twin Tassel',
      values: { colorway: 'crimson_velvet', accentColor: '', drapeSpread: 0.38, hasTwinTassels: true, hasBeadedCollar: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Ivory Single Tassel',
      values: { colorway: 'ivory_champagne', accentColor: '', drapeSpread: 0.28, hasTwinTassels: false, hasBeadedCollar: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Emerald Salon Tieback',
      values: { colorway: 'emerald_brocade', accentColor: '', drapeSpread: 0.52, hasTwinTassels: true, hasBeadedCollar: true, nightMode: false, scale: 1.30 }
    },
    night_or_state: {
      label: 'Candlelit Crimson Tieback',
      values: { colorway: 'crimson_velvet', accentColor: '#FF9E2C', drapeSpread: 0.42, hasTwinTassels: true, hasBeadedCollar: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Emerald Single Brooch',
      values: { colorway: 'emerald_brocade', accentColor: '#00E5FF', drapeSpread: 0.46, hasTwinTassels: false, hasBeadedCollar: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'velvet_drapery_curtain_panel',
    'brass_curtain_rod_finial',
    'tufted_window_seat_cushion',
    'ornate_brass_wall_sconce'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, rand, strictLayout,
    makeMat, makeMesh, mountPivotAtLocal,
    makeLatheProfile, makeTaperedTube, makeBeveledExtrude, makeRoundedBox,
    makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_velvet', 'emerald_brocade', 'ivory_champagne'], 'crimson_velvet');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const drapeSpread = clamp(options.drapeSpread, 0.28, 0.52, 0.38);
  const hasTwinTassels = options.hasTwinTassels !== undefined ? Boolean(options.hasTwinTassels) : true;
  const hasBeadedCollar = options.hasBeadedCollar !== undefined ? Boolean(options.hasBeadedCollar) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, drapeSpread, hasTwinTassels, hasBeadedCollar, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
    sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    crimson_velvet:  { cord: '#8E2334', cordAlt: '#B63A4B', brass: '#D4A24C', bronze: '#5B432C', pearl: '#F7EBD6', gem: '#FF9E2C' },
    emerald_brocade: { cord: '#225945', cordAlt: '#367A5E', brass: '#DFB154', bronze: '#3F4742', pearl: '#EFE8D8', gem: '#00E5FF' },
    ivory_champagne: { cord: '#D8C7AE', cordAlt: '#E9DEC9', brass: '#C99A4E', bronze: '#6A5B49', pearl: '#FFF9F0', gem: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_velvet;
  const gemHex = resolveHex(accentColor, pal.gem);

  const rRosette = 0.068 * S;
  const rCord = 0.0135 * S;
  const rBulb = 0.032 * S;
  const rSkirt = 0.044 * S;
  const rCrown = 0.024 * S;
  const rBead = 0.0085 * S;
  const rHook = 0.010 * S;
  const tasselH = 0.30 * S;
  const cinchY = tasselH + 0.095 * S;
  const hookZ = -0.17 * S;
  const hookY = cinchY + 0.255 * S;
  const loopHalfW = drapeSpread * 0.5 * S;
  const loopDepth = 0.27 * S;
  const cradleZ = hookZ + 0.068 * S;
  const cradleY = hookY - 0.032 * S;
  const cinchZ = cradleZ + loopDepth;

  const L = strictLayout({
    S, rRosette, rCord, rBulb, rSkirt, rCrown, rBead, rHook,
    tasselH, cinchY, hookZ, hookY, loopHalfW, loopDepth, cradleZ, cradleY, cinchZ
  });

  const matCord = makeMat('mat_tieback_cord', 'cloth_accent', {
    color: pal.cord, roughness: 0.82, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matCordAlt = makeMat('mat_tieback_cord_alt', 'primary_surface', {
    color: pal.cordAlt, roughness: 0.76, metalness: 0.04, microTexture: true, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_tieback_brass', 'metal_hardware', {
    color: pal.brass, roughness: roleProfile.roughnessLadder?.metal ?? 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matBronze = makeMat('mat_tieback_bronze', 'secondary_trim', {
    color: pal.bronze, roughness: 0.36, metalness: 0.50, hdrMetalness: 0.84
  });
  const matPearl = makeMat('mat_tieback_pearl', 'secondary_trim', {
    color: pal.pearl, roughness: 0.18, metalness: 0.08, clearcoat: 0.45, clearcoatRoughness: 0.16
  });
  const matGem = makeMat('mat_tieback_gem', 'emissive_core', {
    color: gemHex, roughness: 0.10, metalness: 0.16,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.16,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_velvet;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_tieback_cord) matByName.mat_tieback_cord.color.set(p.cord);
    if (matByName.mat_tieback_cord_alt) matByName.mat_tieback_cord_alt.color.set(p.cordAlt);
    if (matByName.mat_tieback_brass) matByName.mat_tieback_brass.color.set(p.brass);
    if (matByName.mat_tieback_bronze) matByName.mat_tieback_bronze.color.set(p.bronze);
    if (matByName.mat_tieback_pearl) matByName.mat_tieback_pearl.color.set(p.pearl);
    if (matByName.mat_tieback_gem) {
      matByName.mat_tieback_gem.color.set(gHex);
      setDayEmissive(matByName.mat_tieback_gem, gHex, 0.16);
      setNightEmissive(matByName.mat_tieback_gem, gHex, 1.35);
    }
  });

  const rosetteGeo = makeLatheProfile([
    [0, -0.026 * S],
    [L.rRosette * 0.94, -0.026 * S],
    [L.rRosette, -0.014 * S],
    [L.rRosette * 0.96, 0.002 * S],
    [L.rRosette * 0.80, 0.014 * S],
    [L.rRosette * 0.62, 0.022 * S],
    [L.rRosette * 0.42, 0.025 * S],
    [0, 0.026 * S]
  ], 18);
  const rosetteMesh = markNamedPart(makeMesh('rosette_medallion', rosetteGeo, matBrass));
  rosetteMesh.rotation.x = Math.PI * 0.5;
  rosetteMesh.position.set(0, L.hookY, L.hookZ);
  animGroup.add(rosetteMesh);
  rosetteGeo.dispose();

  const backplateGeo = makeLatheProfile([
    [0, -0.032 * S],
    [L.rRosette * 0.86, -0.032 * S],
    [L.rRosette * 0.88, -0.020 * S],
    [0, -0.020 * S]
  ], 16);
  const backplateMesh = markNamedPart(makeMesh('rosette_backplate', backplateGeo, matBronze));
  backplateMesh.rotation.x = Math.PI * 0.5;
  backplateMesh.position.set(0, L.hookY, L.hookZ);
  animGroup.add(backplateMesh);
  backplateGeo.dispose();

  const rearMountGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.072 * S, 0.010 * S, 0.004 * S, 1, 2.6));
  const rearMount = makeMesh('rosette_rear_mount', rearMountGeo, matBronze);
  rearMount.position.set(0, L.hookY, L.hookZ - 0.032 * S);
  animGroup.add(rearMount);
  rearMountGeo.dispose();

  const screwGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
  for (const [sTag, sy] of [['top', 0.022 * S], ['bot', -0.022 * S]]) {
    const screw = makeMesh(`rosette_rear_screw_${sTag}`, screwGeo, matBrass);
    screw.position.set(0, L.hookY + sy, L.hookZ - 0.036 * S);
    animGroup.add(screw);
  }
  screwGeo.dispose();

  const bezelGeo = new THREE.TorusGeometry(L.rRosette * 0.72, 0.0065 * S, 8, 20);
  const bezelMesh = makeMesh('rosette_bezel', bezelGeo, matBronze);
  bezelMesh.position.set(0, L.hookY, L.hookZ + 0.016 * S);
  animGroup.add(bezelMesh);
  bezelGeo.dispose();

  const studGeo = new THREE.SphereGeometry(0.006 * S, 8, 6);
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const stud = makeMesh(`rosette_stud_${i}`, studGeo, matBrass);
    stud.position.set(
      Math.cos(ang) * L.rRosette * 0.86,
      L.hookY + Math.sin(ang) * L.rRosette * 0.86,
      L.hookZ + 0.009 * S
    );
    animGroup.add(stud);
  }
  studGeo.dispose();

  const matRosetteDecal = makeCanvasDecal('mat_rosette_filigree', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#5B432C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E8C06A';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.39, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#F2D07D';
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      ctx2d.beginPath();
      ctx2d.ellipse(cx + Math.cos(a) * w * 0.22, cy + Math.sin(a) * h * 0.22, 16, 7, a, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.fillStyle = '#FFF3C4';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.09, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.28, metalness: 0.42 });

  mountSurfaceDecal('rosette_crest_decal', rosetteMesh, matRosetteDecal, [L.rRosette * 0.96, L.rRosette * 0.96], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  const hookCollarGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.020 * S, 0.012 * S], [0.014 * S, 0.022 * S], [0, 0.022 * S]
  ], 12);
  const hookCollar = makeMesh('hook_collar', hookCollarGeo, matBrass);
  hookCollar.rotation.x = Math.PI * 0.5;
  hookCollar.position.set(0, L.hookY, L.hookZ + 0.014 * S);
  animGroup.add(hookCollar);
  hookCollarGeo.dispose();

  const hookPts = [
    [0, L.hookY, L.hookZ + 0.012 * S],
    [0, L.hookY - 0.006 * S, L.hookZ + 0.036 * S],
    [0, L.cradleY - 0.006 * S, L.cradleZ - 0.008 * S],
    [0, L.cradleY, L.cradleZ + 0.016 * S],
    [0, L.hookY + 0.012 * S, L.cradleZ + 0.032 * S],
    [0, L.hookY + 0.030 * S, L.cradleZ + 0.028 * S]
  ];
  const hookGeo = makeTaperedTube(hookPts, [L.rHook * 1.25, L.rHook, L.rHook * 1.05, L.rHook, L.rHook * 0.9, L.rHook * 0.85], 20, 10, { capEnds: true });
  const hookMesh = markNamedPart(makeMesh('hook_stem', hookGeo, matBrass));
  animGroup.add(hookMesh);
  hookGeo.dispose();

  const finialGeo = makeLatheProfile([
    [0, -0.006 * S], [0.011 * S, -0.002 * S], [0.017 * S, 0.010 * S],
    [0.014 * S, 0.022 * S], [0.006 * S, 0.030 * S], [0, 0.034 * S]
  ], 12);
  const finialMesh = markNamedPart(makeMesh('hook_finial', finialGeo, matBrass));
  finialMesh.position.set(0, L.hookY + 0.026 * S, L.cradleZ + 0.028 * S);
  animGroup.add(finialMesh);
  finialGeo.dispose();

  const hangerRingGeo = new THREE.TorusGeometry(0.020 * S, 0.0075 * S, 8, 16);
  const hangerRing = makeMesh('cord_hanger_loop', hangerRingGeo, matCord);
  hangerRing.rotation.y = Math.PI * 0.5;
  hangerRing.position.set(0, L.cradleY + 0.010 * S, L.cradleZ);
  animGroup.add(hangerRing);
  hangerRingGeo.dispose();

  const evalLoopPoint = (t) => {
    const theta = t * Math.PI * 2;
    const sinT = Math.sin(theta);
    const cosT = Math.cos(theta);
    const u = (1 - cosT) * 0.5;
    const x = sinT * L.loopHalfW * (0.35 + 0.65 * Math.sin(u * Math.PI));
    const z = L.cradleZ + u * L.loopDepth + Math.sin(u * Math.PI) * 0.045 * S;
    const y = L.cradleY * (1 - u) + L.cinchY * u - Math.sin(u * Math.PI) * 0.032 * S;
    return [x, y, z];
  };

  const sampleCount = 56;
  const twists = 16;
  const rHelix = L.rCord * 0.62;
  const strandPtsA = [];
  const strandPtsB = [];
  for (let i = 0; i < sampleCount; i++) {
    const t = i / sampleCount;
    const tNext = ((i + 1) % sampleCount) / sampleCount;
    const p = evalLoopPoint(t);
    const pN = evalLoopPoint(tNext);
    const tx = pN[0] - p[0];
    const ty = pN[1] - p[1];
    const tz = pN[2] - p[2];
    const tLen = Math.hypot(tx, ty, tz) || 1;
    const ux = tx / tLen, uy = ty / tLen, uz = tz / tLen;
    let nx = -uz, ny = 0, nz = ux;
    const nLen = Math.hypot(nx, ny, nz);
    if (nLen < 1e-4) { nx = 1; ny = 0; nz = 0; } else { nx /= nLen; nz /= nLen; }
    const bx = uy * nz - uz * ny;
    const by = uz * nx - ux * nz;
    const bz = ux * ny - uy * nx;
    const ph = t * Math.PI * 2 * twists;
    const cP = Math.cos(ph), sP = Math.sin(ph);
    strandPtsA.push([
      p[0] + (nx * cP + bx * sP) * rHelix,
      p[1] + (ny * cP + by * sP) * rHelix,
      p[2] + (nz * cP + bz * sP) * rHelix
    ]);
    strandPtsB.push([
      p[0] - (nx * cP + bx * sP) * rHelix,
      p[1] - (ny * cP + by * sP) * rHelix,
      p[2] - (nz * cP + bz * sP) * rHelix
    ]);
  }

  const strandGeoA = makeTaperedTube(strandPtsA, L.rCord * 0.88, 64, 8, { closed: true });
  const strandMeshA = markNamedPart(makeMesh('cord_strand_a', strandGeoA, matCord));
  animGroup.add(strandMeshA);
  strandGeoA.dispose();

  const strandGeoB = makeTaperedTube(strandPtsB, L.rCord * 0.88, 64, 8, { closed: true });
  const strandMeshB = markNamedPart(makeMesh('cord_strand_b', strandGeoB, matCordAlt));
  animGroup.add(strandMeshB);
  strandGeoB.dispose();

  const cinchGeo = makeLatheProfile([
    [0, -0.036 * S], [0.026 * S, -0.034 * S], [0.038 * S, -0.018 * S],
    [0.041 * S, 0], [0.038 * S, 0.018 * S], [0.026 * S, 0.034 * S], [0, 0.036 * S]
  ], 16);
  const cinchMesh = markNamedPart(makeMesh('cinch_knot_core', cinchGeo, matCordAlt));
  cinchMesh.position.set(0, L.cinchY, L.cinchZ);
  animGroup.add(cinchMesh);
  cinchGeo.dispose();

  const cinchRingGeo = new THREE.TorusGeometry(0.034 * S, 0.007 * S, 8, 18);
  for (const [bTag, by] of [['top', 0.024 * S], ['bot', -0.024 * S]]) {
    const band = makeMesh(`cinch_band_${bTag}`, cinchRingGeo, matBrass);
    band.rotation.x = Math.PI * 0.5;
    band.position.set(0, L.cinchY + by, L.cinchZ);
    animGroup.add(band);
  }
  cinchRingGeo.dispose();

  const broochPts = [
    [-0.024 * S, 0.030 * S], [0.024 * S, 0.030 * S],
    [0.032 * S, 0.012 * S], [0.032 * S, -0.012 * S],
    [0.024 * S, -0.030 * S], [-0.024 * S, -0.030 * S],
    [-0.032 * S, -0.012 * S], [-0.032 * S, 0.012 * S]
  ];
  const broochGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(broochPts, 0.014 * S, 0.004 * S, {
    axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 1
  }));
  const broochMesh = markNamedPart(makeMesh('cinch_brooch_frame', broochGeo, matBrass));
  broochMesh.position.set(0, L.cinchY, L.cinchZ + 0.038 * S);
  animGroup.add(broochMesh);
  broochGeo.dispose();

  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.018 * S, 0)));
  const broochGem = markNamedPart(makeMesh('cinch_brooch_gem', gemGeo, matGem, false));
  broochGem.scale.set(0.95, 1.25, 0.65);
  broochGem.position.set(0, L.cinchY, L.cinchZ + 0.048 * S);
  animGroup.add(broochGem);
  gemGeo.dispose();

  const buildTasselUnit = (prefix, parentPivot, unitScale, cordDrop) => {
    const uS = unitScale;
    const crownTopY = -cordDrop;
    const crownH = 0.034 * S * uS;
    const bulbH = 0.068 * S * uS;
    const neckH = 0.022 * S * uS;
    const skirtH = 0.168 * S * uS;

    const suspGeo = makeTaperedTube([
      [0, 0.018 * S, 0],
      [0, -cordDrop * 0.5, 0.003 * S],
      [0, crownTopY - 0.012 * S, 0]
    ], L.rCord * 0.68 * uS, 8, 8, { capEnds: true });
    const suspMesh = makeMesh(`${prefix}_cord`, suspGeo, matCord);
    parentPivot.add(suspMesh);
    suspGeo.dispose();

    const crownGeo = makeLatheProfile([
      [0, crownTopY + 0.006 * S],
      [0.011 * S * uS, crownTopY + 0.004 * S],
      [0.014 * S * uS, crownTopY - crownH * 0.35],
      [L.rCrown * uS, crownTopY - crownH],
      [0, crownTopY - crownH - 0.004 * S]
    ], 14);
    const crownMesh = markNamedPart(makeMesh(`${prefix}_crown`, crownGeo, matBrass));
    parentPivot.add(crownMesh);
    crownGeo.dispose();

    const bulbTopY = crownTopY - crownH + 0.006 * S;
    const bulbBotY = bulbTopY - bulbH;
    const bulbGeo = makeLatheProfile([
      [0, bulbTopY + 0.002 * S],
      [L.rCrown * 0.92 * uS, bulbTopY],
      [L.rBulb * 1.06 * uS, bulbTopY - bulbH * 0.42],
      [L.rBulb * 0.98 * uS, bulbTopY - bulbH * 0.72],
      [L.rCrown * 0.78 * uS, bulbBotY],
      [0, bulbBotY - 0.002 * S]
    ], 16);
    const bulbMesh = markNamedPart(makeMesh(`${prefix}_bulb`, bulbGeo, matCordAlt));
    parentPivot.add(bulbMesh);
    bulbGeo.dispose();

    const wrapGeo = wrapRibbonOnSurface(
      (_y, t) => L.rBulb * uS * (0.76 + 0.30 * Math.sin(t * Math.PI)),
      bulbBotY + 0.008 * S,
      bulbTopY - 0.008 * S,
      { turns: 3.5, samples: 40, thickness: 0.0045 * S * uS, width: 0.0065 * S * uS, embed: 0.001 * S, profile: 'strap' }
    );
    const wrapMesh = makeMesh(`${prefix}_wrap`, wrapGeo, matBrass);
    parentPivot.add(wrapMesh);
    wrapGeo.dispose();

    const neckY = bulbBotY - neckH * 0.45;
    const neckGeo = new THREE.TorusGeometry(L.rCrown * 0.88 * uS, 0.0085 * S * uS, 8, 16);
    const neckMesh = markNamedPart(makeMesh(`${prefix}_neck`, neckGeo, matBrass));
    neckMesh.rotation.x = Math.PI * 0.5;
    neckMesh.position.set(0, neckY, 0);
    parentPivot.add(neckMesh);
    neckGeo.dispose();

    if (hasBeadedCollar) {
      const beadGeo = new THREE.SphereGeometry(L.rBead * uS, 8, 6);
      const beadCount = 8;
      for (let b = 0; b < beadCount; b++) {
        const ang = (b / beadCount) * Math.PI * 2;
        const bead = makeMesh(`${prefix}_bead_${b}`, beadGeo, b % 2 === 0 ? matPearl : matBrass);
        bead.position.set(
          Math.cos(ang) * (L.rCrown * 1.12 * uS),
          neckY + 0.002 * S,
          Math.sin(ang) * (L.rCrown * 1.12 * uS)
        );
        parentPivot.add(bead);
      }
      beadGeo.dispose();
    }

    const skirtTopY = neckY + 0.006 * S;
    const skirtBotY = skirtTopY - skirtH;
    const skirtCoreGeo = makeLatheProfile([
      [0, skirtTopY + 0.002 * S],
      [L.rCrown * 0.78 * uS, skirtTopY],
      [L.rSkirt * 0.76 * uS, skirtTopY - skirtH * 0.45],
      [L.rSkirt * 0.90 * uS, skirtBotY + 0.012 * S],
      [L.rSkirt * 0.82 * uS, skirtBotY],
      [0, skirtBotY + 0.004 * S]
    ], 16);
    const skirtCore = markNamedPart(makeMesh(`${prefix}_skirt_core`, skirtCoreGeo, matCord));
    parentPivot.add(skirtCore);
    skirtCoreGeo.dispose();

    const strandCount = 10;
    for (let f = 0; f < strandCount; f++) {
      const ang = (f / strandCount) * Math.PI * 2 + (rand() - 0.5) * 0.08;
      const splayRTop = L.rCrown * 0.74 * uS;
      const splayRMid = L.rSkirt * (0.80 + (rand() - 0.5) * 0.06) * uS;
      const splayRBot = L.rSkirt * (0.98 + (rand() - 0.5) * 0.10) * uS;
      const dropJitter = (rand() - 0.5) * 0.008 * S;
      const fPts = [
        [Math.cos(ang) * splayRTop, skirtTopY + 0.002 * S, Math.sin(ang) * splayRTop],
        [Math.cos(ang + 0.05) * splayRMid, skirtTopY - skirtH * 0.48, Math.sin(ang + 0.05) * splayRMid],
        [Math.cos(ang + 0.10) * splayRBot, skirtBotY + dropJitter, Math.sin(ang + 0.10) * splayRBot]
      ];
      const rStrand = 0.0115 * S * uS;
      const fGeo = makeTaperedTube(fPts, [rStrand * 0.82, rStrand, rStrand * 0.88], 8, 6, { capEnds: true });
      const fMesh = makeMesh(`${prefix}_fringe_${f}`, fGeo, f % 3 === 0 ? matCordAlt : matCord);
      parentPivot.add(fMesh);
      fGeo.dispose();
    }
  };

  if (hasTwinTassels) {
    const tasselLPivot = markNamedPart(mountPivotAtLocal('tassel_l_pivot', animGroup, [0.044 * S, L.cinchY - 0.026 * S, L.cinchZ + 0.006 * S], {
      role: 'pendulum_sway',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-24, 24], z: [-24, 24] },
      idleMotion: { swayAmpDeg: 3.5, swayHz: 0.45 }
    }));
    buildTasselUnit('tassel_l', tasselLPivot, 0.90, 0.046 * S);

    const tasselRPivot = markNamedPart(mountPivotAtLocal('tassel_r_pivot', animGroup, [-0.044 * S, L.cinchY - 0.026 * S, L.cinchZ - 0.006 * S], {
      role: 'pendulum_sway',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-24, 24], z: [-24, 24] },
      idleMotion: { swayAmpDeg: 3.0, swayHz: 0.42 }
    }));
    buildTasselUnit('tassel_r', tasselRPivot, 1.0, 0.078 * S);
  } else {
    const tasselMainPivot = markNamedPart(mountPivotAtLocal('tassel_main_pivot', animGroup, [0, L.cinchY - 0.026 * S, L.cinchZ], {
      role: 'pendulum_sway',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-24, 24], z: [-24, 24] },
      idleMotion: { swayAmpDeg: 3.2, swayHz: 0.44 }
    }));
    buildTasselUnit('tassel_main', tasselMainPivot, 1.10, 0.058 * S);
  }

  addSocket('wall_mount', animGroup, [0, L.hookY, L.hookZ - 0.032 * S], [0, Math.PI, 0], {
    accepts: ['prop_small']
  });
  addSocket('interior_socket', animGroup, [0, (L.cradleY + L.cinchY) * 0.5, L.cradleZ + L.loopDepth * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_tieback_body',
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