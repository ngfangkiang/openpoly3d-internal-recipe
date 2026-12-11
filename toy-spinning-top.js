// Asset: toy_spinning_top | Pack: boardgame_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi lacquered wooden & brass toy spinning top with gyro flywheel ring,
// recessed star-crest medallions, glowing finial core, and optional wooden launch cradle with coiled cord.

export const meta = {
  id: 'toy_spinning_top',
  name: 'Toy Spinning Top',
  pack: 'boardgame_pack',
  archetype: 'loot_pickup',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.28,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['collectible_pickup', 'interactive_toy', 'customizable_colorway'],
  sceneTags: ['toy', 'spinning_top', 'boardgame', 'pickup', 'gyro', 'vinyl_chibi', 'wood'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    pickup_center: 'Center of mass on the spinning top equator for pickup or hand-carry attachment'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_circus',
      options: ['classic_circus', 'royal_lacquer', 'neon_gyro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.26,
      max: 0.44,
      step: 0.02
    },
    hasLaunchStand: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasGyroRing: {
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
      label: 'Classic Circus Top',
      values: { colorway: 'classic_circus', accentColor: '', bodyWidth: 0.34, hasLaunchStand: true, hasGyroRing: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Pocket Wooden Top',
      values: { colorway: 'classic_circus', accentColor: '', bodyWidth: 0.26, hasLaunchStand: false, hasGyroRing: false, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Championship Gyro',
      values: { colorway: 'royal_lacquer', accentColor: '', bodyWidth: 0.44, hasLaunchStand: true, hasGyroRing: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Luminous Neon Gyro',
      values: { colorway: 'neon_gyro', accentColor: '#00E5FF', bodyWidth: 0.36, hasLaunchStand: true, hasGyroRing: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Stripped Racing Top',
      values: { colorway: 'royal_lacquer', accentColor: '#FF9E2C', bodyWidth: 0.40, hasLaunchStand: false, hasGyroRing: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'wooden_chess_knight',
    'painted_polyhedral_dice_set',
    'brass_hourglass_timer',
    'vintage_jack_in_the_box'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
    mountPivotAtLocal, makeMat, makeMesh, makeLatheProfile, makeRoundedBox,
    makeBeveledExtrude, makeTaperedTube, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_circus', 'royal_lacquer', 'neon_gyro'], 'classic_circus');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.26, 0.44, 0.34);
  const hasLaunchStand = options.hasLaunchStand !== undefined ? Boolean(options.hasLaunchStand) : true;
  const hasGyroRing = options.hasGyroRing !== undefined ? Boolean(options.hasGyroRing) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasLaunchStand, hasGyroRing, nightMode, scale: S
  });

  const roleProfile = inferPropVfxRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    rarity: colorway === 'neon_gyro' ? 'epic' : (colorway === 'royal_lacquer' ? 'legendary' : 'rare')
  });

  const PALETTES = {
    classic_circus: {
      primary: '#C93B4B',
      stripe: '#FFF6E5',
      equator: '#2F6FD6',
      wood: '#9C6B3F',
      brass: '#D4A24C',
      steel: '#B8C4D0',
      cord: '#E2C285',
      gem: '#FF9E2C'
    },
    royal_lacquer: {
      primary: '#2F6FD6',
      stripe: '#FFF6E5',
      equator: '#C93B4B',
      wood: '#6E4726',
      brass: '#E6B84C',
      steel: '#B8C4D0',
      cord: '#D4A24C',
      gem: '#FF3B6B'
    },
    neon_gyro: {
      primary: '#3A414A',
      stripe: '#B8C4D0',
      equator: '#2F6FD6',
      wood: '#5A3A22',
      brass: '#D4A24C',
      steel: '#C4D0DC',
      cord: '#525964',
      gem: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_circus;
  const gemHex = resolveHex(accentColor, pal.gem);

  const rBelly = (bodyWidth * 0.5) * S;
  const tipH = 0.052 * S;
  const equatorY = 0.178 * S;
  const crownTopY = 0.258 * S;
  const handleTopY = 0.368 * S;
  const standTopY = hasLaunchStand ? 0.044 * S : 0;
  const tipY = hasLaunchStand ? 0.024 * S : 0;
  const rStand = rBelly * 1.14;
  const rCrownFlat = rBelly * 0.46;
  const L = strictLayout({
    S, rBelly, tipH, equatorY, crownTopY, handleTopY, standTopY, tipY, rStand, rCrownFlat,
    hasLaunchStand, hasGyroRing
  });

  const matBody = makeMat('mat_top_body', 'primary_surface', {
    color: pal.primary, roughness: 0.36, metalness: 0.04,
    clearcoat: 0.45, clearcoatRoughness: 0.18, aoAxis: 'radial_y', weathering: 'none'
  });
  const matStripe = makeMat('mat_top_stripe', 'secondary_trim', {
    color: pal.stripe, roughness: 0.40, metalness: 0.04,
    clearcoat: 0.35, clearcoatRoughness: 0.22, aoAxis: 'radial_y', weathering: 'none'
  });
  const matEquator = makeMat('mat_top_equator', 'secondary_trim', {
    color: pal.equator, roughness: 0.38, metalness: 0.05,
    clearcoat: 0.38, clearcoatRoughness: 0.20, aoAxis: 'radial_y', weathering: 'none'
  });
  const matWood = makeMat('mat_top_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, microKind: 'wood', weathering: roleProfile.weatheringPreset
  });
  const matBrass = makeMat('mat_top_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoAxis: 'radial_y'
  });
  const matSteel = makeMat('mat_top_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoAxis: 'radial_y'
  });
  const matCord = makeMat('mat_top_cord', 'cloth_accent', {
    color: pal.cord, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matGem = makeMat('mat_top_gem', 'emissive_core', {
    color: gemHex, roughness: 0.12, metalness: 0.15,
    emissive: gemHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
    nightEmissive: gemHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_circus;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_top_body) matByName.mat_top_body.color.set(p.primary);
    if (matByName.mat_top_stripe) matByName.mat_top_stripe.color.set(p.stripe);
    if (matByName.mat_top_equator) matByName.mat_top_equator.color.set(p.equator);
    if (matByName.mat_top_wood) matByName.mat_top_wood.color.set(p.wood);
    if (matByName.mat_top_brass) matByName.mat_top_brass.color.set(p.brass);
    if (matByName.mat_top_steel) matByName.mat_top_steel.color.set(p.steel);
    if (matByName.mat_top_cord) matByName.mat_top_cord.color.set(p.cord);
    if (matByName.mat_top_gem) {
      matByName.mat_top_gem.color.set(gHex);
      setDayEmissive(matByName.mat_top_gem, gHex, 0.22);
      setNightEmissive(matByName.mat_top_gem, gHex, 1.45);
    }
  });

  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.tipY, 0], {
    role: 'spinner_rotor',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 240, spinAxis: 'y' }
  }));

  const tipGeo = makeLatheProfile([
    [0, 0],
    [0.010 * S, 0.005 * S],
    [0.014 * S, 0.016 * S],
    [0.022 * S, L.tipH * 0.84],
    [0.026 * S, L.tipH],
    [0, L.tipH]
  ], 16);
  rotorPivot.add(markNamedPart(makeMesh('top_steel_tip', tipGeo, matSteel)));
  tipGeo.dispose();

  const tipCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.tipH - 0.006 * S],
    [0.032 * S, L.tipH - 0.004 * S],
    [0.036 * S, L.tipH + 0.010 * S],
    [0.030 * S, L.tipH + 0.018 * S],
    [0, L.tipH + 0.018 * S]
  ], 18));
  rotorPivot.add(makeMesh('top_tip_collar', tipCollarGeo, matBrass));
  tipCollarGeo.dispose();

  const lowerConeGeo = makeLatheProfile([
    [0, L.tipH + 0.010 * S],
    [0.032 * S, L.tipH + 0.012 * S],
    [L.rBelly * 0.42, 0.095 * S],
    [L.rBelly * 0.78, 0.138 * S],
    [L.rBelly * 0.96, 0.164 * S],
    [0, 0.164 * S]
  ], 24);
  rotorPivot.add(markNamedPart(makeMesh('top_lower_cone', lowerConeGeo, matBody)));
  lowerConeGeo.dispose();

  const lowerStripeGeo = makeLatheProfile([
    [L.rBelly * 0.44, 0.098 * S],
    [L.rBelly * 0.50, 0.100 * S],
    [L.rBelly * 0.75, 0.130 * S],
    [L.rBelly * 0.69, 0.132 * S],
    [L.rBelly * 0.44, 0.098 * S]
  ], 24);
  rotorPivot.add(makeMesh('top_lower_stripe', lowerStripeGeo, matStripe));
  lowerStripeGeo.dispose();

  const equatorBandGeo = makeLatheProfile([
    [0, 0.158 * S],
    [L.rBelly * 0.96, 0.160 * S],
    [L.rBelly * 1.00, L.equatorY],
    [L.rBelly * 0.96, 0.198 * S],
    [0, 0.198 * S]
  ], 24);
  rotorPivot.add(markNamedPart(makeMesh('top_equator_band', equatorBandGeo, matEquator)));
  equatorBandGeo.dispose();

  const upperCrownGeo = makeLatheProfile([
    [0, 0.192 * S],
    [L.rBelly * 0.95, 0.194 * S],
    [L.rBelly * 0.88, 0.222 * S],
    [L.rBelly * 0.68, 0.246 * S],
    [L.rCrownFlat, L.crownTopY],
    [0, L.crownTopY]
  ], 24);
  rotorPivot.add(markNamedPart(makeMesh('top_upper_crown', upperCrownGeo, matBody)));
  upperCrownGeo.dispose();

  const crownStripeGeo = makeLatheProfile([
    [L.rBelly * 0.65, 0.244 * S],
    [L.rBelly * 0.72, 0.246 * S],
    [L.rBelly * 0.85, 0.228 * S],
    [L.rBelly * 0.79, 0.226 * S],
    [L.rBelly * 0.65, 0.244 * S]
  ], 24);
  rotorPivot.add(makeMesh('top_crown_stripe', crownStripeGeo, matStripe));
  crownStripeGeo.dispose();

  const crownTrimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [L.rCrownFlat * 0.84, L.crownTopY - 0.002 * S],
    [L.rCrownFlat * 1.02, L.crownTopY - 0.002 * S],
    [L.rCrownFlat * 1.00, L.crownTopY + 0.010 * S],
    [L.rCrownFlat * 0.86, L.crownTopY + 0.010 * S],
    [L.rCrownFlat * 0.84, L.crownTopY - 0.002 * S]
  ], 20));
  rotorPivot.add(makeMesh('top_crown_trim_ring', crownTrimGeo, matBrass));
  crownTrimGeo.dispose();

  const spindleCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.crownTopY - 0.006 * S],
    [0.044 * S, L.crownTopY - 0.004 * S],
    [0.046 * S, L.crownTopY + 0.014 * S],
    [0.034 * S, L.crownTopY + 0.022 * S],
    [0, L.crownTopY + 0.022 * S]
  ], 18));
  rotorPivot.add(makeMesh('top_spindle_collar', spindleCollarGeo, matBrass));
  spindleCollarGeo.dispose();

  const spindleGeo = makeLatheProfile([
    [0, L.crownTopY + 0.010 * S],
    [0.030 * S, L.crownTopY + 0.014 * S],
    [0.024 * S, L.crownTopY + 0.046 * S],
    [0.038 * S, L.crownTopY + 0.078 * S],
    [0.042 * S, L.handleTopY - 0.018 * S],
    [0.028 * S, L.handleTopY],
    [0, L.handleTopY]
  ], 18);
  rotorPivot.add(markNamedPart(makeMesh('top_spindle_handle', spindleGeo, matWood)));
  spindleGeo.dispose();

  const spindleCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, L.handleTopY - 0.008 * S],
    [0.032 * S, L.handleTopY - 0.006 * S],
    [0.030 * S, L.handleTopY + 0.008 * S],
    [0.020 * S, L.handleTopY + 0.014 * S],
    [0, L.handleTopY + 0.014 * S]
  ], 16));
  rotorPivot.add(makeMesh('top_spindle_cap', spindleCapGeo, matBrass));
  spindleCapGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', rotorPivot, [0, L.handleTopY + 0.010 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: -120, spinAxis: 'y' }
  }));

  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
  const crownGem = markNamedPart(makeMesh('top_crown_gem', gemGeo, matGem, false));
  crownGem.position.set(0, 0.018 * S, 0);
  crownGem.scale.set(0.92, 1.18, 0.92);
  corePivot.add(crownGem);
  gemGeo.dispose();

  const bezelGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.030 * S, 0.014 * S, 0.030 * S, 0.004 * S, 1, 2.6));
  const pipGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
  for (let i = 0; i < 4; i++) {
    const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const rPip = L.rBelly * 0.72;
    const bx = Math.cos(ang) * rPip;
    const bz = Math.sin(ang) * rPip;
    const bezel = makeMesh(`top_pip_bezel_${i + 1}`, bezelGeo, matBrass);
    bezel.position.set(bx, 0.240 * S, bz);
    bezel.rotation.y = -ang;
    rotorPivot.add(bezel);

    const pip = makeMesh(`top_glow_pip_${i + 1}`, pipGeo, matGem, false);
    pip.position.set(bx, 0.250 * S, bz);
    pip.rotation.y = -ang;
    rotorPivot.add(pip);
  }
  bezelGeo.dispose();
  pipGeo.dispose();

  const matCrestDecal = makeCanvasDecal('mat_top_crest_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.46;
    ctx2d.fillStyle = '#2A3548';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad - 10, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.beginPath();
    for (let k = 0; k < 10; k++) {
      const a = (k * Math.PI) / 5 - Math.PI * 0.5;
      const rr = k % 2 === 0 ? rad * 0.66 : rad * 0.28;
      const px = cx + Math.cos(a) * rr;
      const py = cy + Math.sin(a) * rr;
      if (k === 0) ctx2d.moveTo(px, py);
      else ctx2d.lineTo(px, py);
    }
    ctx2d.closePath();
    ctx2d.fill();
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.18, 0, Math.PI * 2);
    ctx2d.fill();
  }, { size: 256, clipCircle: true, roughness: 0.30, metalness: 0.22 });

  const badgeGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, -0.006 * S],
    [0.032 * S, -0.006 * S],
    [0.034 * S, 0.004 * S],
    [0.029 * S, 0.008 * S],
    [0, 0.008 * S]
  ], 18));
  badgeGeo.rotateX(Math.PI * 0.5);
  for (const [bTag, sz] of [['front', 1], ['back', -1]]) {
    const badge = makeMesh(`top_crest_badge_${bTag}`, badgeGeo, matBrass);
    badge.position.set(0, 0.220 * S, sz * (L.rBelly * 0.87));
    if (sz < 0) badge.rotation.y = Math.PI;
    rotorPivot.add(badge);

    mountSurfaceDecal(`top_crest_decal_${bTag}`, badge, matCrestDecal, [0.050 * S, 0.050 * S], {
      face: sz > 0 ? '+z' : '-z',
      shape: 'circle',
      surfaceOffset: 0.003 * S,
      parent: rotorPivot
    });
  }
  badgeGeo.dispose();

  if (L.hasGyroRing) {
    const gyroRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rBelly * 0.96, L.equatorY - 0.014 * S],
      [L.rBelly * 1.07, L.equatorY - 0.011 * S],
      [L.rBelly * 1.09, L.equatorY],
      [L.rBelly * 1.07, L.equatorY + 0.011 * S],
      [L.rBelly * 0.96, L.equatorY + 0.014 * S],
      [L.rBelly * 0.96, L.equatorY - 0.014 * S]
    ], 28));
    rotorPivot.add(markNamedPart(makeMesh('top_gyro_ring', gyroRingGeo, matBrass)));
    gyroRingGeo.dispose();

    const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3 + Math.PI / 6;
      const rivet = makeMesh(`top_gyro_rivet_${i + 1}`, rivetGeo, matSteel);
      rivet.position.set(Math.cos(a) * L.rBelly * 1.085, L.equatorY, Math.sin(a) * L.rBelly * 1.085);
      rotorPivot.add(rivet);
    }
    rivetGeo.dispose();

    const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
      [0, -0.010 * S],
      [0.032 * S, -0.007 * S],
      [0.040 * S, 0.002 * S],
      [0.022 * S, 0.012 * S],
      [0, 0.010 * S]
    ], 0.014 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }));
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI) * 0.5;
      const fin = makeMesh(`top_gyro_fin_${i + 1}`, finGeo, matEquator);
      fin.position.set(Math.cos(a) * L.rBelly * 1.03, L.equatorY, Math.sin(a) * L.rBelly * 1.03);
      fin.rotation.y = -a;
      rotorPivot.add(fin);
    }
    finGeo.dispose();
  }

  if (L.hasLaunchStand) {
    const standGeo = makeLatheProfile([
      [0, 0.008 * S],
      [L.rStand * 0.96, 0.008 * S],
      [L.rStand * 1.02, 0.022 * S],
      [L.rStand * 0.98, L.standTopY],
      [0.056 * S, L.standTopY],
      [0.044 * S, L.tipY + 0.004 * S],
      [0, L.tipY]
    ], 28);
    animGroup.add(markNamedPart(makeMesh('stand_wood_plinth', standGeo, matWood)));
    standGeo.dispose();

    const standRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [L.rStand * 0.98, 0.016 * S],
      [L.rStand * 1.045, 0.020 * S],
      [L.rStand * 1.045, 0.034 * S],
      [L.rStand * 0.98, 0.036 * S],
      [L.rStand * 0.98, 0.016 * S]
    ], 28));
    animGroup.add(makeMesh('stand_brass_rim', standRimGeo, matBrass));
    standRimGeo.dispose();

    const cupGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, L.tipY - 0.006 * S],
      [0.042 * S, L.tipY - 0.004 * S],
      [0.054 * S, L.standTopY + 0.004 * S],
      [0.044 * S, L.standTopY + 0.004 * S],
      [0.026 * S, L.tipY + 0.002 * S],
      [0, L.tipY]
    ], 20));
    animGroup.add(markNamedPart(makeMesh('stand_pivot_cup', cupGeo, matBrass)));
    cupGeo.dispose();

    const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.014 * S, 0.044 * S, 0.005 * S, 1, 2.6));
    for (let i = 0; i < 4; i++) {
      const a = (i * Math.PI * 0.5) + Math.PI * 0.25;
      const foot = makeMesh(`stand_foot_${i + 1}`, footGeo, matBrass);
      foot.position.set(Math.cos(a) * L.rStand * 0.78, 0.007 * S, Math.sin(a) * L.rStand * 0.78);
      foot.rotation.y = -a;
      animGroup.add(foot);
    }
    footGeo.dispose();

    const cordPts = [];
    const rCordBase = L.rStand * 0.74;
    for (let k = 0; k <= 16; k++) {
      const u = k / 16;
      const a = -0.35 + u * Math.PI * 1.15;
      const rr = rCordBase + Math.sin(u * Math.PI * 2) * 0.010 * S;
      cordPts.push([Math.cos(a) * rr, L.standTopY + 0.006 * S, Math.sin(a) * rr]);
    }
    const cordGeo = makeTaperedTube(cordPts, 0.0065 * S, 20, 8, { profile: 'round', capEnds: true });
    animGroup.add(markNamedPart(makeMesh('stand_launch_cord', cordGeo, matCord)));
    cordGeo.dispose();

    const toggleGeo = makeLatheProfile([
      [0, -0.026 * S],
      [0.011 * S, -0.024 * S],
      [0.013 * S, -0.012 * S],
      [0.009 * S, 0],
      [0.013 * S, 0.012 * S],
      [0.011 * S, 0.024 * S],
      [0, 0.026 * S]
    ], 12);
    toggleGeo.rotateZ(Math.PI * 0.5);
    const toggle = makeMesh('stand_pull_toggle', toggleGeo, matWood);
    const endPt = cordPts[0];
    toggle.position.set(endPt[0] + 0.012 * S, L.standTopY + 0.012 * S, endPt[2] + 0.008 * S);
    toggle.rotation.y = 0.45;
    animGroup.add(toggle);
    toggleGeo.dispose();
  }

  addSocket('pickup_center', animGroup, [0, L.tipY + L.equatorY, 0], [0, 0, 0], {
    provides: 'pickup'
  });

  addAutoCollider(animGroup, {
    name: 'col_top_main',
    type: 'capsule',
    axis: 'y',
    parentNode: animGroup,
    layer: 'pickup'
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