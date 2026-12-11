// Asset: painted_wooden_maracas | Pack: holiday | OpenPoly3D V1.0 Recipe
// Pair of hand-painted artisan wooden maracas with folk-art bands, spiral grip wrap,
// optional carved wooden display cradle with woven fiesta runner, and braided wrist tassels.

export const meta = {
  id: 'painted_wooden_maracas',
  name: 'Painted Wooden Maracas',
  pack: 'holiday',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'placeable_tabletop', 'handheld_instrument', 'customizable_colorway'],
  sceneTags: ['maracas', 'percussion', 'music', 'fiesta', 'holiday', 'painted_wood', 'artisan', 'folk_art'],
  region: ['latin_america', 'caribbean'],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    grip_l: 'Left maraca handle grip anchor for character hand attachment',
    grip_r: 'Right maraca handle grip anchor for character hand attachment',
    top_stack: 'Top center anchor above the maracas for musical note VFX or status icons'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'fiesta_crimson',
      options: ['fiesta_crimson', 'oaxaca_turquoise', 'carnival_marigold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    gourdFullness: {
      type: 'number',
      group: 'proportion',
      default: 1.0,
      min: 0.82,
      max: 1.22,
      step: 0.05
    },
    hasDisplayCradle: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasWristTassels: {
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
      label: 'Fiesta Crimson Pair',
      values: { colorway: 'fiesta_crimson', accentColor: '', gourdFullness: 1.0, hasDisplayCradle: true, hasWristTassels: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Floor Pair',
      values: { colorway: 'oaxaca_turquoise', accentColor: '', gourdFullness: 0.85, hasDisplayCradle: false, hasWristTassels: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Carnival Showcase',
      values: { colorway: 'carnival_marigold', accentColor: '', gourdFullness: 1.20, hasDisplayCradle: true, hasWristTassels: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Fiesta Night Glow',
      values: { colorway: 'oaxaca_turquoise', accentColor: '#FF9E2C', gourdFullness: 1.05, hasDisplayCradle: true, hasWristTassels: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Tasseled Tabletop Pair',
      values: { colorway: 'fiesta_crimson', accentColor: '#00E5FF', gourdFullness: 0.92, hasDisplayCradle: false, hasWristTassels: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_fiesta_guitar',
    'papel_picado_banner',
    'painted_ceramic_pinata',
    'artisan_bongo_drums'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeTaperedTube,
    wrapRibbonOnSurface, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['fiesta_crimson', 'oaxaca_turquoise', 'carnival_marigold'], 'fiesta_crimson');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const gourdFullness = clamp(options.gourdFullness, 0.82, 1.22, 1.0);
  const hasDisplayCradle = options.hasDisplayCradle !== undefined ? Boolean(options.hasDisplayCradle) : true;
  const hasWristTassels = options.hasWristTassels !== undefined ? Boolean(options.hasWristTassels) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, gourdFullness, hasDisplayCradle, hasWristTassels, nightMode, scale: S
  });

  const PALETTES = {
    fiesta_crimson: {
      gourdA: '#C93B4B',
      gourdB: '#E07A2F',
      stripe: '#FFF4D8',
      trim: '#2A8C78',
      woodHandle: '#9C6B3F',
      woodCradle: '#6E4726',
      brass: '#D4A24C',
      cloth: '#266B63',
      tassel: '#D93B4A',
      glow: '#FF9E2C'
    },
    oaxaca_turquoise: {
      gourdA: '#1F8E8B',
      gourdB: '#3A5BA0',
      stripe: '#FFF6E5',
      trim: '#D94B6A',
      woodHandle: '#A67548',
      woodCradle: '#5E3D22',
      brass: '#D9AE5B',
      cloth: '#8C2D4E',
      tassel: '#F2B83B',
      glow: '#00E5FF'
    },
    carnival_marigold: {
      gourdA: '#E59A24',
      gourdB: '#3B8C5A',
      stripe: '#FFF6E5',
      trim: '#C93B4B',
      woodHandle: '#946238',
      woodCradle: '#633F20',
      brass: '#DFB04F',
      cloth: '#9E323E',
      tassel: '#2F6FD6',
      glow: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.fiesta_crimson;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const rBulb = 0.095 * gourdFullness * S;
  const rPommel = 0.025 * S;
  const yBulbCenter = 0.255 * S;
  const yPommelCenter = -0.145 * S;
  const floorSinTilt = clamp((rBulb - rPommel) / (yBulbCenter - yPommelCenter), 0.05, 0.55, 0.175);
  const floorTiltPitch = Math.asin(floorSinTilt);
  const floorPivotY = rBulb - yBulbCenter * floorSinTilt;

  const L = strictLayout({
    S,
    gourdFullness,
    rBulb,
    rPommel,
    rHandleMid: 0.019 * S,
    rFerrule: 0.024 * S,
    rDot: 0.0095 * S,
    yPommelBot: -0.162 * S,
    yPommelCenter,
    yBulbCenter,
    yCrownTop: 0.368 * S,
    runnerW: 0.46 * S,
    runnerH: 0.014 * S,
    runnerD: 0.30 * S,
    plinthW: 0.34 * S,
    plinthH: 0.052 * S,
    plinthD: 0.22 * S,
    plinthTopY: 0.066 * S,
    cradlePivotY: 0.235 * S,
    cradleTiltZ: 0.42,
    cradleSepX: 0.022 * S,
    cradleSepZ: 0.056 * S,
    floorTiltPitch,
    floorPivotY,
    floorSepX: Math.max(0.132 * S, rBulb * 1.18 + 0.018 * S)
  });

  const matGourdA = makeMat('mat_maraca_gourd_a', 'primary_surface', {
    color: pal.gourdA, roughness: 0.34, metalness: 0.04, hdrClearcoat: 0.62, hdrClearcoatRoughness: 0.18
  });
  const matGourdB = makeMat('mat_maraca_gourd_b', 'primary_surface', {
    color: pal.gourdB, roughness: 0.34, metalness: 0.04, hdrClearcoat: 0.62, hdrClearcoatRoughness: 0.18
  });
  const matStripe = makeMat('mat_maraca_stripe', 'secondary_trim', {
    color: pal.stripe, roughness: 0.38, metalness: 0.02, hdrClearcoat: 0.45
  });
  const matTrim = makeMat('mat_maraca_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.36, metalness: 0.04, hdrClearcoat: 0.48
  });
  const matWoodHandle = makeMat('mat_maraca_handle_wood', 'wood_natural', {
    color: pal.woodHandle, roughness: 0.72, metalness: 0.02, microKind: 'wood'
  });
  const matWoodCradle = makeMat('mat_maraca_cradle_wood', 'wood_natural', {
    color: pal.woodCradle, roughness: 0.76, metalness: 0.02, microKind: 'wood'
  });
  const matBrass = makeMat('mat_maraca_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matCloth = makeMat('mat_maraca_cloth', 'cloth_accent', {
    color: pal.cloth, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matTassel = makeMat('mat_maraca_tassel', 'cloth_accent', {
    color: pal.tassel, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matGlowAccent = makeMat('mat_maraca_glow_accent', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.14,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.14,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.fiesta_crimson;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_maraca_gourd_a) matByName.mat_maraca_gourd_a.color.set(p.gourdA);
    if (matByName.mat_maraca_gourd_b) matByName.mat_maraca_gourd_b.color.set(p.gourdB);
    if (matByName.mat_maraca_stripe) matByName.mat_maraca_stripe.color.set(p.stripe);
    if (matByName.mat_maraca_trim) matByName.mat_maraca_trim.color.set(p.trim);
    if (matByName.mat_maraca_handle_wood) matByName.mat_maraca_handle_wood.color.set(p.woodHandle);
    if (matByName.mat_maraca_cradle_wood) matByName.mat_maraca_cradle_wood.color.set(p.woodCradle);
    if (matByName.mat_maraca_brass) matByName.mat_maraca_brass.color.set(p.brass);
    if (matByName.mat_maraca_cloth) matByName.mat_maraca_cloth.color.set(p.cloth);
    if (matByName.mat_maraca_tassel) matByName.mat_maraca_tassel.color.set(p.tassel);
    if (matByName.mat_maraca_glow_accent) {
      matByName.mat_maraca_glow_accent.color.set(gHex);
      setDayEmissive(matByName.mat_maraca_glow_accent, gHex, 0.14);
      setNightEmissive(matByName.mat_maraca_glow_accent, gHex, 1.35);
    }
  });

  const evalHandleRadius = (y) => {
    const t = clamp((y + 0.10 * S) / (0.20 * S), 0, 1, 0.5);
    return (0.0175 + 0.0038 * Math.sin(t * Math.PI) + 0.002 * t) * S;
  };

  const handleGeo = makeLatheProfile([
    [0, L.yPommelBot],
    [0.015 * S, -0.159 * S],
    [L.rPommel, L.yPommelCenter],
    [0.022 * S, -0.125 * S],
    [0.017 * S, -0.102 * S],
    [0.0185 * S, -0.060 * S],
    [0.0208 * S, -0.005 * S],
    [0.0195 * S, 0.055 * S],
    [0.022 * S, 0.105 * S],
    [0.020 * S, 0.132 * S],
    [0, 0.134 * S]
  ], 18);

  const ferruleGeo = makeLatheProfile([
    [0, 0.104 * S],
    [L.rFerrule, 0.106 * S],
    [L.rFerrule * 1.12, 0.114 * S],
    [L.rFerrule * 1.04, 0.124 * S],
    [L.rFerrule * 1.14, 0.132 * S],
    [0.024 * S, 0.138 * S],
    [0, 0.139 * S]
  ], 18);

  const gourdGeo = makeLatheProfile([
    [0, 0.122 * S],
    [0.023 * S, 0.126 * S],
    [0.036 * S, 0.148 * S],
    [0.064 * gourdFullness * S, 0.182 * S],
    [0.088 * gourdFullness * S, 0.218 * S],
    [L.rBulb, L.yBulbCenter],
    [0.089 * gourdFullness * S, 0.292 * S],
    [0.070 * gourdFullness * S, 0.328 * S],
    [0.041 * gourdFullness * S, 0.354 * S],
    [0.016 * S, 0.365 * S],
    [0, L.yCrownTop]
  ], 22);

  const bandRBot = 0.090 * gourdFullness * S;
  const bandRMid = L.rBulb + 0.0038 * S;
  const bandRTop = 0.091 * gourdFullness * S;
  const bandGeo = makeLatheProfile([
    [bandRBot - 0.005 * S, 0.228 * S],
    [bandRBot + 0.0035 * S, 0.228 * S],
    [bandRMid, L.yBulbCenter],
    [bandRTop + 0.0035 * S, 0.282 * S],
    [bandRTop - 0.005 * S, 0.282 * S]
  ], 22);

  const trimRingLowGeo = new THREE.TorusGeometry(0.089 * gourdFullness * S, 0.0052 * S, 8, 22);
  const trimRingHighGeo = new THREE.TorusGeometry(0.089 * gourdFullness * S, 0.0052 * S, 8, 22);

  const crownCapGeo = makeLatheProfile([
    [0, 0.352 * S],
    [0.036 * gourdFullness * S, 0.354 * S],
    [0.024 * gourdFullness * S, 0.366 * S],
    [0, 0.371 * S]
  ], 16);

  const crownFinialGeo = makeLatheProfile([
    [0, 0.367 * S],
    [0.011 * S, 0.369 * S],
    [0.013 * S, 0.377 * S],
    [0.007 * S, 0.384 * S],
    [0, 0.386 * S]
  ], 12);

  const gripWrapGeo = wrapRibbonOnSurface(evalHandleRadius, -0.092 * S, -0.006 * S, {
    turns: 4.5, samples: 38, thickness: 0.0038 * S, width: 0.013 * S, embed: 0.0012 * S, profile: 'strap'
  });
  const gripRingGeo = new THREE.TorusGeometry(0.0205 * S, 0.0038 * S, 6, 16);
  const eyeletGeo = new THREE.TorusGeometry(0.011 * S, 0.0032 * S, 6, 12);
  const dotGeo = new THREE.SphereGeometry(L.rDot, 8, 6);

  const tasselBeadGeo = makeLatheProfile([
    [0, -0.011 * S],
    [0.010 * S, -0.009 * S],
    [0.013 * S, 0],
    [0.010 * S, 0.009 * S],
    [0, 0.011 * S]
  ], 12);
  const tasselSkirtGeo = makeLatheProfile([
    [0, -0.044 * S],
    [0.018 * S, -0.042 * S],
    [0.014 * S, -0.020 * S],
    [0.008 * S, 0],
    [0, 0.003 * S]
  ], 14);
  const tasselCollarGeo = new THREE.TorusGeometry(0.0088 * S, 0.0028 * S, 6, 12);

  const matMotifDecal = makeCanvasDecal('mat_maraca_motif_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = pal.stripe;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = pal.trim;
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = pal.gourdA;
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      ctx2d.save();
      ctx2d.translate(cx + Math.cos(a) * w * 0.22, cy + Math.sin(a) * h * 0.22);
      ctx2d.rotate(a);
      ctx2d.beginPath();
      ctx2d.ellipse(0, 0, w * 0.11, h * 0.055, 0, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.restore();
    }

    ctx2d.fillStyle = glowHex;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.13, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 6;
    ctx2d.stroke();
  }, {
    width: 256, height: 256, clipCircle: true, roughness: 0.34, metalness: 0.06
  });

  const buildMaracaUnit = (side) => {
    const isLeft = side === 'l';
    const sgn = isLeft ? 1 : -1;
    const matPrimary = isLeft ? matGourdA : matGourdB;
    const matRingAlt = isLeft ? matTrim : matGourdA;

    const pivotPos = hasDisplayCradle
      ? [sgn * L.cradleSepX, L.cradlePivotY, sgn * L.cradleSepZ]
      : [sgn * L.floorSepX, L.floorPivotY, sgn * 0.022 * S];

    const offsetRot = hasDisplayCradle
      ? [sgn * 0.06, sgn * 0.10, -sgn * L.cradleTiltZ]
      : [Math.PI * 0.5 - L.floorTiltPitch, -sgn * 0.24, 0];

    const pivot = markNamedPart(mountPivotAtLocal(`maraca_${side}_pivot`, animGroup, pivotPos, {
      role: 'percussion_shake',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x', 'z'],
      limitsDeg: { x: [-35, 35], z: [-25, 25] }
    }));
    const host = makeOffsetGroup(pivot, `maraca_${side}_offset`, { rot: offsetRot });

    const handleMesh = markNamedPart(makeMesh(`maraca_${side}_handle`, handleGeo, matWoodHandle));
    const ferruleMesh = makeMesh(`maraca_${side}_ferrule`, ferruleGeo, matBrass);
    const gourdMesh = markNamedPart(makeMesh(`maraca_${side}_gourd`, gourdGeo, matPrimary));
    const bandMesh = makeMesh(`maraca_${side}_band`, bandGeo, matStripe);

    const trimLow = makeMesh(`maraca_${side}_trim_low`, trimRingLowGeo, matRingAlt);
    trimLow.rotation.x = Math.PI * 0.5;
    trimLow.position.set(0, 0.226 * S, 0);

    const trimHigh = makeMesh(`maraca_${side}_trim_high`, trimRingHighGeo, matRingAlt);
    trimHigh.rotation.x = Math.PI * 0.5;
    trimHigh.position.set(0, 0.284 * S, 0);

    const crownCap = makeMesh(`maraca_${side}_crown_cap`, crownCapGeo, matRingAlt);
    const crownFinial = makeMesh(`maraca_${side}_crown_finial`, crownFinialGeo, matBrass);

    const gripWrap = makeMesh(`maraca_${side}_grip_wrap`, gripWrapGeo, matCloth);
    const gripRingBot = makeMesh(`maraca_${side}_grip_ring_bot`, gripRingGeo, matBrass);
    gripRingBot.rotation.x = Math.PI * 0.5;
    gripRingBot.position.set(0, -0.094 * S, 0);
    const gripRingTop = makeMesh(`maraca_${side}_grip_ring_top`, gripRingGeo, matBrass);
    gripRingTop.rotation.x = Math.PI * 0.5;
    gripRingTop.position.set(0, -0.004 * S, 0);

    const eyelet = makeMesh(`maraca_${side}_eyelet`, eyeletGeo, matBrass);
    eyelet.position.set(0, L.yPommelBot - 0.005 * S, 0);

    host.add(
      handleMesh, ferruleMesh, gourdMesh, bandMesh,
      trimLow, trimHigh, crownCap, crownFinial,
      gripWrap, gripRingBot, gripRingTop, eyelet
    );

    for (let i = 0; i < 8; i++) {
      const ang = (i * Math.PI) / 4 + Math.PI / 8;
      const isGlow = i % 2 === 0;
      const dot = makeMesh(`maraca_${side}_stud_${i + 1}`, dotGeo, isGlow ? matGlowAccent : matBrass, !isGlow);
      const rRing = bandRMid - 0.002 * S;
      dot.position.set(Math.cos(ang) * rRing, L.yBulbCenter, Math.sin(ang) * rRing);
      host.add(dot);
    }

    const decalD = Math.min(0.068 * S, L.rBulb * 0.72);
    mountSurfaceDecal(`maraca_${side}_motif_decal`, gourdMesh, matMotifDecal, [decalD, decalD], {
      face: '+z',
      shape: 'circle',
      offsetUV: [0, 0.008 * S],
      surfaceOffset: 0.0055 * S,
      conformToSurface: 'auto',
      parent: host
    });

    if (hasWristTassels) {
      const cordGeo = makeTaperedTube([
        [0, L.yPommelBot - 0.006 * S, 0],
        [sgn * 0.022 * S, L.yPommelBot - 0.012 * S, -0.012 * S],
        [sgn * 0.048 * S, L.yPommelBot + 0.004 * S, -0.020 * S],
        [sgn * 0.036 * S, L.yPommelBot + 0.026 * S, -0.016 * S],
        [sgn * 0.008 * S, L.yPommelBot + 0.002 * S, -0.004 * S]
      ], 0.0038 * S, 18, 8);
      const cordMesh = makeMesh(`maraca_${side}_wrist_cord`, cordGeo, matCloth);
      host.add(cordMesh);
      cordGeo.dispose();

      const bead = makeMesh(`maraca_${side}_tassel_bead`, tasselBeadGeo, matWoodHandle);
      bead.position.set(sgn * 0.046 * S, L.yPommelBot + 0.004 * S, -0.020 * S);
      bead.rotation.z = sgn * 0.45;
      host.add(bead);

      const collar = makeMesh(`maraca_${side}_tassel_collar`, tasselCollarGeo, matBrass);
      collar.position.set(sgn * 0.052 * S, L.yPommelBot - 0.006 * S, -0.022 * S);
      collar.rotation.set(Math.PI * 0.5, 0, sgn * 0.35);
      host.add(collar);

      const skirt = makeMesh(`maraca_${side}_tassel_skirt`, tasselSkirtGeo, isLeft ? matTassel : matTrim);
      skirt.position.set(sgn * 0.052 * S, L.yPommelBot - 0.006 * S, -0.022 * S);
      skirt.rotation.z = sgn * 0.35;
      host.add(skirt);
    }

    addSocket(`grip_${side}`, host, [0, -0.048 * S, 0], [0, 0, 0], {
      provides: 'prop_small'
    });

    return { pivot, host };
  };

  buildMaracaUnit('l');
  buildMaracaUnit('r');

  handleGeo.dispose();
  ferruleGeo.dispose();
  gourdGeo.dispose();
  bandGeo.dispose();
  trimRingLowGeo.dispose();
  trimRingHighGeo.dispose();
  crownCapGeo.dispose();
  crownFinialGeo.dispose();
  gripWrapGeo.dispose();
  gripRingGeo.dispose();
  eyeletGeo.dispose();
  dotGeo.dispose();
  tasselBeadGeo.dispose();
  tasselSkirtGeo.dispose();
  tasselCollarGeo.dispose();

  if (hasDisplayCradle) {
    const runnerGeo = makeRoundedBox(L.runnerW, L.runnerH, L.runnerD, 0.005 * S, 2, roleProfile.smoothness);
    const runnerMesh = markNamedPart(makeMesh('maraca_fiesta_runner', runnerGeo, matCloth));
    runnerMesh.position.set(0, L.runnerH * 0.5, 0);
    animGroup.add(runnerMesh);
    runnerGeo.dispose();

    const fringeGeo = makeRoundedBox(0.026 * S, L.runnerH * 0.72, L.runnerD - 0.012 * S, 0.004 * S, 1, 2.4);
    for (const sx of [-1, 1]) {
      const fringe = makeMesh(`maraca_runner_fringe_${sx > 0 ? 'l' : 'r'}`, fringeGeo, matTassel);
      fringe.position.set(sx * (L.runnerW * 0.5 + 0.008 * S), L.runnerH * 0.36, 0);
      animGroup.add(fringe);
    }
    fringeGeo.dispose();

    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.012 * S, 2, 2.35, 0.94));
    const plinthMesh = markNamedPart(makeMesh('maraca_cradle_plinth', plinthGeo, matWoodCradle));
    plinthMesh.position.set(0, L.runnerH + L.plinthH * 0.5, 0);
    animGroup.add(plinthMesh);
    plinthGeo.dispose();

    const footGeo = makeRoundedBox(0.044 * S, 0.014 * S, 0.044 * S, 0.005 * S, 1, 2.5);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const foot = makeMesh(`maraca_plinth_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
        foot.position.set(sx * (L.plinthW * 0.42), L.runnerH + 0.007 * S, sz * (L.plinthD * 0.38));
        animGroup.add(foot);
      }
    }
    footGeo.dispose();

    const forkH = L.cradlePivotY - L.plinthTopY + 0.012 * S;
    const forkPts = [
      [-0.036 * S, 0],
      [0.036 * S, 0],
      [0.032 * S, forkH + 0.016 * S],
      [0.022 * S, forkH + 0.016 * S],
      [0.019 * S, forkH - 0.012 * S],
      [0, forkH - 0.019 * S],
      [-0.019 * S, forkH - 0.012 * S],
      [-0.022 * S, forkH + 0.016 * S],
      [-0.032 * S, forkH + 0.016 * S]
    ];
    const forkGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(forkPts, 0.028 * S, 0.005 * S, {
      axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2
    }));

    const padPts = [
      [-0.021 * S, forkH - 0.010 * S],
      [0, forkH - 0.017 * S],
      [0.021 * S, forkH - 0.010 * S],
      [0.021 * S, forkH - 0.002 * S],
      [0, forkH - 0.010 * S],
      [-0.021 * S, forkH - 0.002 * S]
    ];
    const padGeo = makeBeveledExtrude(padPts, 0.032 * S, 0.002 * S, {
      axis: 'z', cornerRadius: 0.002 * S, bevelSegments: 1
    });

    for (const [tag, sgn] of [['l', 1], ['r', -1]]) {
      const fork = markNamedPart(makeMesh(`maraca_cradle_fork_${tag}`, forkGeo, matWoodCradle));
      fork.position.set(sgn * L.cradleSepX, L.plinthTopY - 0.006 * S, sgn * L.cradleSepZ);
      animGroup.add(fork);

      const pad = makeMesh(`maraca_cradle_pad_${tag}`, padGeo, matCloth);
      pad.position.set(sgn * L.cradleSepX, L.plinthTopY - 0.006 * S, sgn * L.cradleSepZ);
      animGroup.add(pad);
    }
    forkGeo.dispose();
    padGeo.dispose();

    const plaqueBezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.036 * S, 0.014 * S, 0.004 * S, 2, 2.5));
    const plaqueBezel = markNamedPart(makeMesh('maraca_plaque_bezel', plaqueBezelGeo, matBrass));
    mountOnBounds(plaqueBezel, plinthMesh, '+z', 0.006 * S, [0, 0, 0], animGroup);
    plaqueBezelGeo.dispose();

    const matPlaqueDecal = makeCanvasDecal('mat_maraca_plaque_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#3B2314';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#FFF4D8';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('MARACAS', w * 0.5, h * 0.52, w - 36);
    }, {
      width: 256, height: 72, roughness: 0.30, metalness: 0.25,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.06,
      nightEmissive: glowHex, nightEmissiveIntensity: 0.55,
      nightUseAccent: true
    });
    mountSurfaceDecal('maraca_plaque_face', plaqueBezel, matPlaqueDecal, [0.118 * S, 0.026 * S], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  const topSocketY = hasDisplayCradle ? L.cradlePivotY + 0.36 * S : L.rBulb * 2.1 + 0.06 * S;
  addSocket('top_stack', animGroup, [0, topSocketY, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_maracas_main',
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