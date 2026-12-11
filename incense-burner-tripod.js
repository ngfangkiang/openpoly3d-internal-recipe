// Asset: incense_burner_tripod | Pack: lighting_lamps | OpenPoly3D V1.0 Recipe
// Ceremonial tripod incense burner (ding censer) with hollow cauldron, cabriole legs, openwork hinged dome lid, and glowing ember core.
export const meta = {
  id: 'incense_burner_tripod',
  name: 'Incense Burner Tripod',
  pack: 'lighting_lamps',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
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
  affordances: ['placeable_floor', 'openable_container', 'light_source', 'customizable_colorway'],
  sceneTags: ['incense', 'censer', 'tripod', 'burner', 'temple', 'brass', 'brazier', 'lamp', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside hollow ash bowl for glowing embers, incense cones, or ritual status VFX',
    top_stack: 'Apex of the hinged openwork dome finial for rising incense smoke VFX or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'aged_bronze',
      options: ['aged_bronze', 'imperial_gilt', 'celadon_iron']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bowlRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.24,
      min: 0.18,
      max: 0.32,
      step: 0.02
    },
    hasIncenseBundle: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
      min: 0.0,
      max: 1.0,
      step: 0.1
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
      min: 0.7,
      max: 1.4,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Aged Bronze Tripod',
      values: { colorway: 'aged_bronze', accentColor: '', bowlRadius: 0.24, hasIncenseBundle: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Celadon Censer',
      values: { colorway: 'celadon_iron', accentColor: '', bowlRadius: 0.18, hasIncenseBundle: false, openAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Imperial Gilded Brazier',
      values: { colorway: 'imperial_gilt', accentColor: '', bowlRadius: 0.32, hasIncenseBundle: true, openAmount: 0.6, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Ember Vigil',
      values: { colorway: 'aged_bronze', accentColor: '#FF9E2C', bowlRadius: 0.26, hasIncenseBundle: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Temple Vessel',
      values: { colorway: 'celadon_iron', accentColor: '#00E5FF', bowlRadius: 0.30, hasIncenseBundle: false, openAmount: 0.3, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'hanging_temple_lantern',
    'carved_stone_altar_brazier',
    'brass_ritual_bell_stand',
    'wooden_incense_supply_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['aged_bronze', 'imperial_gilt', 'celadon_iron'], 'aged_bronze');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bowlRadius = clamp(options.bowlRadius, 0.18, 0.32, 0.24);
  const hasIncenseBundle = options.hasIncenseBundle !== undefined ? Boolean(options.hasIncenseBundle) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, bowlRadius, hasIncenseBundle, openAmount, nightMode, scale: scaleVal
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
    aged_bronze:   { body: '#6D5438', trim: '#D4A24C', iron: '#3A3D42', ash: '#9A968E', ember: '#FF6B2B', tassel: '#C93B4B', stick: '#B88450' },
    imperial_gilt: { body: '#B8893A', trim: '#F0C65A', iron: '#4A3928', ash: '#ABA59A', ember: '#FF9E2C', tassel: '#B8293D', stick: '#C4925A' },
    celadon_iron:  { body: '#4F6660', trim: '#C2A875', iron: '#2F363B', ash: '#8F9492', ember: '#FF7A38', tassel: '#2F6FD6', stick: '#9E7852' }
  };
  const pal = PALETTES[colorway] || PALETTES.aged_bronze;
  const emberHex = resolveHex(accentColor, pal.ember);

  const S = scaleVal;
  const rBowl = bowlRadius * S;
  const rNeck = rBowl * 0.80;
  const rRim = rBowl * 0.90;
  const rRimInner = rRim - 0.024 * S;
  const rInnerBot = rBowl * 0.68;
  const rFoot = rBowl * 0.88;
  const footPadH = 0.024 * S;
  const legH = 0.24 * S;
  const bowlBotY = legH;
  const bowlH = 0.25 * S;
  const bellyY = bowlBotY + bowlH * 0.44;
  const neckY = bowlBotY + bowlH * 0.84;
  const rimY = bowlBotY + bowlH;
  const ashFloorY = bowlBotY + bowlH * 0.34;
  const ashTopY = bowlBotY + bowlH * 0.66;
  const rLid = rRim * 0.94;
  const lidH = Math.max(0.16 * S, rBowl * 0.72);
  const finialH = 0.088 * S;
  const hingeZ = -rRim;

  const L = strictLayout({
    S, rBowl, rNeck, rRim, rRimInner, rInnerBot, rFoot,
    footPadH, legH, bowlBotY, bowlH, bellyY, neckY, rimY,
    ashFloorY, ashTopY, rLid, lidH, finialH, hingeZ
  });

  const matBody = makeMat('mat_censer_body', 'primary_surface', {
    color: pal.body, roughness: 0.32, metalness: 0.56, hdrMetalness: 0.88,
    microTexture: true, microKind: 'metal', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_censer_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92,
    microTexture: true, microKind: 'metal'
  });
  const matIron = makeMat('mat_censer_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.40, metalness: 0.52, hdrMetalness: 0.82
  });
  const matAsh = makeMat('mat_censer_ash', 'stone_mineral', {
    color: pal.ash, roughness: 0.90, metalness: 0.01,
    microTexture: true, microKind: 'stone'
  });
  const matCharcoal = makeMat('mat_censer_charcoal', 'stone_mineral', {
    color: '#2A282B', roughness: 0.88, metalness: 0.02
  });
  const matStick = makeMat('mat_incense_stick', 'wood_natural', {
    color: pal.stick, roughness: 0.74, metalness: 0.02,
    microTexture: true, microKind: 'wood'
  });
  const matTassel = makeMat('mat_censer_tassel', 'cloth_accent', {
    color: pal.tassel, roughness: 0.80, metalness: 0.02,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matEmber = makeMat('mat_censer_ember', 'emissive_core', {
    color: emberHex, roughness: 0.16, metalness: 0.08,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.65 : 0.32,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.32,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.aged_bronze;
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_censer_body) matByName.mat_censer_body.color.set(p.body);
    if (matByName.mat_censer_trim) matByName.mat_censer_trim.color.set(p.trim);
    if (matByName.mat_censer_iron) matByName.mat_censer_iron.color.set(p.iron);
    if (matByName.mat_censer_ash) matByName.mat_censer_ash.color.set(p.ash);
    if (matByName.mat_incense_stick) matByName.mat_incense_stick.color.set(p.stick);
    if (matByName.mat_censer_tassel) matByName.mat_censer_tassel.color.set(p.tassel);
    if (matByName.mat_censer_ember) {
      matByName.mat_censer_ember.color.set(eHex);
      setDayEmissive(matByName.mat_censer_ember, eHex, 0.32);
      setNightEmissive(matByName.mat_censer_ember, eHex, 1.65);
    }
  });

  // 1. Hollow watertight cauldron bowl (double-walled lathe with closed bottom & hollow interior)
  const bowlProfile = [
    [0, L.bowlBotY],
    [L.rBowl * 0.42, L.bowlBotY + 0.006 * S],
    [L.rBowl * 0.78, L.bowlBotY + L.bowlH * 0.16],
    [L.rBowl, L.bellyY],
    [L.rBowl * 0.96, L.bowlBotY + L.bowlH * 0.64],
    [L.rNeck, L.neckY],
    [L.rRim, L.rimY - 0.014 * S],
    [L.rRim, L.rimY],
    [L.rRimInner, L.rimY],
    [L.rRimInner - 0.008 * S, L.neckY],
    [L.rInnerBot, L.ashFloorY + 0.020 * S],
    [L.rInnerBot * 0.65, L.ashFloorY],
    [0, L.ashFloorY]
  ];
  const bowlGeo = makeLatheProfile(bowlProfile, 28, null, 38);
  const bowlMesh = markNamedPart(makeMesh('censer_bowl', bowlGeo, matBody));
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  // Raised belly collar band + 12 domed brass studs
  const bellyBandGeo = new THREE.TorusGeometry(L.rBowl + 0.003 * S, 0.011 * S, 8, 28);
  const bellyBand = markNamedPart(makeMesh('censer_belly_band', bellyBandGeo, matTrim));
  bellyBand.rotation.x = Math.PI / 2;
  bellyBand.position.set(0, L.bellyY, 0);
  animGroup.add(bellyBand);
  bellyBandGeo.dispose();

  const rimBandGeo = new THREE.TorusGeometry(L.rRim + 0.002 * S, 0.010 * S, 8, 28);
  const rimBand = markNamedPart(makeMesh('censer_rim_band', rimBandGeo, matTrim));
  rimBand.rotation.x = Math.PI / 2;
  rimBand.position.set(0, L.rimY - 0.010 * S, 0);
  animGroup.add(rimBand);
  rimBandGeo.dispose();

  const studGeo = new THREE.SphereGeometry(0.012 * S, 8, 6);
  for (let i = 0; i < 12; i++) {
    const ang = (i / 12) * Math.PI * 2 + Math.PI / 12;
    const stud = makeMesh(`censer_belly_stud_${i + 1}`, studGeo, matTrim);
    stud.position.set(Math.sin(ang) * (L.rBowl + 0.009 * S), L.bellyY, Math.cos(ang) * (L.rBowl + 0.009 * S));
    animGroup.add(stud);
  }
  studGeo.dispose();

  // Front ceremonial medallion boss + circular seal decal (+Z unobstructed)
  const rMedallion = Math.min(0.068 * S, L.rBowl * 0.28);
  const medBossGeo = makeLatheProfile([
    [0, 0],
    [rMedallion, 0],
    [rMedallion * 0.94, 0.016 * S],
    [rMedallion * 0.84, 0.022 * S],
    [0, 0.022 * S]
  ], 18, null, 35);
  const medBoss = markNamedPart(makeMesh('censer_front_medallion', medBossGeo, matTrim));
  medBoss.rotation.x = Math.PI / 2;
  medBoss.position.set(0, L.bellyY, L.rBowl - 0.004 * S);
  animGroup.add(medBoss);
  medBossGeo.dispose();

  const matSealDecal = makeCanvasDecal('mat_censer_seal_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.fillStyle = '#3B2B18';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.27, 0, Math.PI * 2);
    ctx2d.stroke();
    for (let k = 0; k < 8; k++) {
      const a = (k / 8) * Math.PI * 2;
      ctx2d.fillStyle = '#F0C65A';
      ctx2d.beginPath();
      ctx2d.arc(cx + Math.cos(a) * w * 0.34, cy + Math.sin(a) * h * 0.34, 6, 0, Math.PI * 2);
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#F0C65A';
    ctx2d.lineWidth = 7;
    ctx2d.strokeRect(cx - w * 0.11, cy - h * 0.11, w * 0.22, h * 0.22);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.35 });

  const decalDia = rMedallion * 1.56;
  mountSurfaceDecal('censer_seal_decal', medBoss, matSealDecal, [decalDia, decalDia], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Three sculpted cabriole tripod legs (front-left +60°, front-right -60°, rear 180°) + lower stretcher ring
  const footPadGeo = makeLatheProfile([
    [0, 0],
    [0.042 * S, 0],
    [0.038 * S, L.footPadH * 0.55],
    [0.028 * S, L.footPadH],
    [0, L.footPadH]
  ], 14, null, 35);
  const kneeBossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.058 * S, 0.052 * S, 0.014 * S, 2, 2.4));

  const legAngles = [
    ['fl', Math.PI / 3],
    ['fr', -Math.PI / 3],
    ['rear', Math.PI]
  ];
  for (const [tag, ang] of legAngles) {
    const sx = Math.sin(ang);
    const cz = Math.cos(ang);

    const footPad = makeMesh(`tripod_foot_${tag}`, footPadGeo, matIron);
    footPad.position.set(sx * L.rFoot, 0, cz * L.rFoot);
    animGroup.add(footPad);

    const legPts = [
      [sx * L.rFoot, L.footPadH * 0.65, cz * L.rFoot],
      [sx * (L.rFoot * 0.94), L.legH * 0.42, cz * (L.rFoot * 0.94)],
      [sx * (L.rBowl * 0.96), L.legH * 0.86, cz * (L.rBowl * 0.96)],
      [sx * (L.rBowl * 0.76), L.bowlBotY + L.bowlH * 0.24, cz * (L.rBowl * 0.76)]
    ];
    const legGeo = makeTaperedTube(legPts, [0.021 * S, 0.025 * S, 0.034 * S, 0.032 * S], 14, 10, {
      capEnds: true
    });
    const legMesh = markNamedPart(makeMesh(`tripod_leg_${tag}`, legGeo, matBody));
    animGroup.add(legMesh);
    legGeo.dispose();

    const kneeBoss = makeMesh(`tripod_knee_boss_${tag}`, kneeBossGeo, matTrim);
    kneeBoss.position.set(sx * (L.rBowl * 0.92), L.legH * 0.90, cz * (L.rBowl * 0.92));
    kneeBoss.rotation.y = ang;
    animGroup.add(kneeBoss);
  }
  footPadGeo.dispose();
  kneeBossGeo.dispose();

  const stretcherGeo = new THREE.TorusGeometry(L.rFoot * 0.92, 0.011 * S, 8, 24);
  const stretcherRing = markNamedPart(makeMesh('tripod_stretcher_ring', stretcherGeo, matIron));
  stretcherRing.rotation.x = Math.PI / 2;
  stretcherRing.position.set(0, L.legH * 0.42, 0);
  animGroup.add(stretcherRing);
  stretcherGeo.dispose();

  // 3. Twin upright loop handles on ±X outside lid sweep + asymmetric silk tassel on +X handle
  const cuffGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.026 * S, 0.044 * S, 0.008 * S, 1, 2.8));
  for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
    const handlePts = [
      [sgn * (L.rBowl * 0.90), L.bellyY + 0.022 * S, 0],
      [sgn * (L.rBowl + 0.056 * S), L.bellyY + 0.040 * S, 0],
      [sgn * (L.rBowl + 0.068 * S), L.rimY + 0.028 * S, 0],
      [sgn * (L.rRim + 0.028 * S), L.rimY + 0.056 * S, 0],
      [sgn * (L.rRim - 0.004 * S), L.rimY - 0.008 * S, 0]
    ];
    const handleGeo = makeTaperedTube(handlePts, [0.017 * S, 0.016 * S, 0.015 * S, 0.014 * S, 0.016 * S], 16, 10, {
      capEnds: true
    });
    const handleMesh = markNamedPart(makeMesh(`censer_handle_${sideTag}`, handleGeo, matTrim));
    animGroup.add(handleMesh);
    handleGeo.dispose();

    const cuff = makeMesh(`censer_handle_cuff_${sideTag}`, cuffGeo, matIron);
    cuff.position.set(sgn * (L.rBowl * 0.95), L.bellyY + 0.024 * S, 0);
    animGroup.add(cuff);
  }
  cuffGeo.dispose();

  // Asymmetric decorative silk tassel hanging from left (+X) handle
  const tasselRingGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 6, 12);
  const tasselRing = makeMesh('censer_tassel_ring', tasselRingGeo, matTrim);
  tasselRing.position.set(L.rBowl + 0.056 * S, L.bellyY + 0.020 * S, 0);
  animGroup.add(tasselRing);
  tasselRingGeo.dispose();

  const tasselGeo = makeLatheProfile([
    [0, -0.095 * S],
    [0.022 * S, -0.092 * S],
    [0.015 * S, -0.036 * S],
    [0.009 * S, -0.016 * S],
    [0.012 * S, -0.006 * S],
    [0, 0]
  ], 12, null, 30);
  const tasselMesh = markNamedPart(makeMesh('censer_silk_tassel', tasselGeo, matTassel));
  tasselMesh.position.set(L.rBowl + 0.056 * S, L.bellyY + 0.008 * S, 0);
  animGroup.add(tasselMesh);
  tasselGeo.dispose();

  // 4. Interior ash bed, glowing ember core, and optional incense stick bundle
  const ashGeo = makeLatheProfile([
    [0, L.ashFloorY - 0.004 * S],
    [L.rInnerBot * 0.98, L.ashFloorY + 0.008 * S],
    [L.rInnerBot * 0.92, L.ashTopY - 0.016 * S],
    [L.rInnerBot * 0.50, L.ashTopY],
    [0, L.ashTopY + 0.014 * S]
  ], 20, null, 35);
  const ashMesh = markNamedPart(makeMesh('censer_ash_bed', ashGeo, matAsh));
  animGroup.add(ashMesh);
  ashGeo.dispose();

  const emberCoreGeo = makeFaceted(new THREE.IcosahedronGeometry(0.044 * S, 1));
  const emberCore = markNamedPart(makeMesh('censer_ember_core', emberCoreGeo, matEmber, false));
  emberCore.scale.set(1.25, 0.52, 1.25);
  emberCore.position.set(0, L.ashTopY + 0.010 * S, 0);
  animGroup.add(emberCore);
  emberCoreGeo.dispose();

  const coalGeo = makeFaceted(new THREE.DodecahedronGeometry(0.026 * S, 0));
  const coalOffsets = [
    [1, -0.048, 0.008, 0.032],
    [2, 0.046, 0.009, 0.028],
    [3, -0.018, 0.010, -0.050],
    [4, 0.036, 0.007, -0.038]
  ];
  for (const [ci, cx, cy, cz] of coalOffsets) {
    const coal = makeMesh(`censer_charcoal_${ci}`, coalGeo, matCharcoal);
    coal.position.set(cx * S, L.ashTopY + cy * S, cz * S);
    coal.rotation.set(0.4 * ci, 0.9 * ci, 0.3 * ci);
    animGroup.add(coal);
  }
  coalGeo.dispose();

  if (hasIncenseBundle) {
    const maxStickH = Math.min(0.155 * S, L.rimY + L.lidH * 0.64 - L.ashTopY);
    const stickSpecs = [
      [1, -0.028 * S, 0.014 * S, -0.08, 0.05],
      [2, 0.004 * S, -0.016 * S, 0.03, -0.07],
      [3, 0.030 * S, 0.016 * S, 0.09, 0.06]
    ];
    const tipGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    for (const [si, bx, bz, tiltX, tiltZ] of stickSpecs) {
      const topX = bx + Math.sin(tiltX) * maxStickH;
      const topZ = bz + Math.sin(tiltZ) * maxStickH;
      const stickPts = [
        [bx, L.ashTopY - 0.016 * S, bz],
        [bx + (topX - bx) * 0.5, L.ashTopY + maxStickH * 0.5, bz + (topZ - bz) * 0.5],
        [topX, L.ashTopY + maxStickH, topZ]
      ];
      const stickGeo = makeTaperedTube(stickPts, [0.0055 * S, 0.0048 * S, 0.0042 * S], 6, 6, { capEnds: true });
      const stickMesh = makeMesh(`incense_stick_${si}`, stickGeo, matStick);
      animGroup.add(stickMesh);
      stickGeo.dispose();

      const tip = makeMesh(`incense_tip_${si}`, tipGeo, matEmber, false);
      tip.position.set(topX, L.ashTopY + maxStickH, topZ);
      animGroup.add(tip);
    }
    tipGeo.dispose();

    const coneGeo = makeLatheProfile([
      [0, 0],
      [0.018 * S, 0],
      [0.011 * S, 0.024 * S],
      [0.004 * S, 0.044 * S],
      [0, 0.048 * S]
    ], 10, null, 30);
    const coneMesh = markNamedPart(makeMesh('incense_cone', coneGeo, matStick));
    coneMesh.position.set(-0.058 * S, L.ashTopY - 0.004 * S, -0.018 * S);
    animGroup.add(coneMesh);
    coneGeo.dispose();
  }

  // 5. Rear hinge knuckle & front rim catch
  const hingeBarrelGeo = new THREE.CylinderGeometry(0.015 * S, 0.015 * S, 0.072 * S, 10);
  const hingeBarrel = markNamedPart(makeMesh('censer_hinge_knuckle', hingeBarrelGeo, matIron));
  hingeBarrel.rotation.z = Math.PI / 2;
  hingeBarrel.position.set(0, L.rimY, L.hingeZ - 0.004 * S);
  animGroup.add(hingeBarrel);
  hingeBarrelGeo.dispose();

  const frontCatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.042 * S, 0.028 * S, 0.024 * S, 0.006 * S, 1, 2.8));
  const frontCatch = makeMesh('censer_front_catch', frontCatchGeo, matIron);
  frontCatch.position.set(0, L.rimY - 0.010 * S, L.rRim + 0.008 * S);
  animGroup.add(frontCatch);
  frontCatchGeo.dispose();

  // 6. Articulated Openwork Dome Lid (Zeroed Rest Pose on lid_pivot, preview openAmount in lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.rimY, L.hingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const lidCenterZ = L.rRim;

  // Hollow lid base ring seating cleanly on rim
  const lidRingGeo = new THREE.TorusGeometry(L.rLid, 0.015 * S, 8, 28);
  const lidRing = markNamedPart(makeMesh('censer_lid_ring', lidRingGeo, matTrim));
  lidRing.rotation.x = Math.PI / 2;
  lidRing.position.set(0, 0.010 * S, lidCenterZ);
  lidOffset.add(lidRing);
  lidRingGeo.dispose();

  // Mid-dome openwork filigree belt
  const midDomeY = L.lidH * 0.50;
  const rMidDome = L.rLid * 0.72;
  const midRingGeo = new THREE.TorusGeometry(rMidDome, 0.010 * S, 8, 24);
  const midRing = makeMesh('censer_lid_mid_ring', midRingGeo, matBody);
  midRing.rotation.x = Math.PI / 2;
  midRing.position.set(0, midDomeY, lidCenterZ);
  lidOffset.add(midRing);
  midRingGeo.dispose();

  // 6 curved openwork meridian ribs forming ventilated dome cage
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const sx = Math.sin(a);
    const cz = Math.cos(a);
    const ribPts = [
      [sx * L.rLid, 0.010 * S, lidCenterZ + cz * L.rLid],
      [sx * (L.rLid * 0.90), L.lidH * 0.30, lidCenterZ + cz * (L.rLid * 0.90)],
      [sx * (L.rLid * 0.64), L.lidH * 0.66, lidCenterZ + cz * (L.rLid * 0.64)],
      [sx * (L.rLid * 0.24), L.lidH * 0.96, lidCenterZ + cz * (L.rLid * 0.24)]
    ];
    const ribGeo = makeTaperedTube(ribPts, [0.013 * S, 0.012 * S, 0.011 * S, 0.010 * S], 12, 8, { capEnds: true });
    const ribMesh = makeMesh(`censer_lid_rib_${i + 1}`, ribGeo, matBody);
    lidOffset.add(ribMesh);
    ribGeo.dispose();
  }

  // Crown lotus cap & sculpted finial knob (watertight closed lathe)
  const crownGeo = makeLatheProfile([
    [0, L.lidH * 0.86],
    [L.rLid * 0.32, L.lidH * 0.90],
    [L.rLid * 0.26, L.lidH + 0.012 * S],
    [0.022 * S, L.lidH + 0.026 * S],
    [0.036 * S, L.lidH + L.finialH * 0.56],
    [0.024 * S, L.lidH + L.finialH * 0.84],
    [0.008 * S, L.lidH + L.finialH],
    [0, L.lidH + L.finialH]
  ], 18, null, 35);
  const crownMesh = markNamedPart(makeMesh('censer_lid_finial', crownGeo, matTrim));
  crownMesh.position.set(0, 0, lidCenterZ);
  lidOffset.add(crownMesh);
  crownGeo.dispose();

  // Front lid pull tab
  const pullTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.022 * S, 0.030 * S, 0.007 * S, 1, 2.8));
  const pullTab = makeMesh('censer_lid_pull_tab', pullTabGeo, matTrim);
  pullTab.position.set(0, 0.016 * S, lidCenterZ + L.rLid + 0.014 * S);
  lidOffset.add(pullTab);
  pullTabGeo.dispose();

  // Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.ashTopY + 0.025 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.finialH, lidCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_incense_burner',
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