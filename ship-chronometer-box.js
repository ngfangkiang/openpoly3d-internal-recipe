// Asset: ship_chronometer_box | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Gimbaled marine chronometer inside a brass-bound hinged wooden box with viewing lid.
// Rig: hinge_mechanism (lid_pivot + nested 2-axis gimbal_outer_pivot -> gimbal_inner_pivot).

export const meta = {
  id: 'ship_chronometer_box',
  name: 'Ship Chronometer Box',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'precision_instrument', 'customizable_colorway'],
  sceneTags: ['chronometer', 'maritime', 'nautical', 'brass', 'clock', 'retro', 'box', 'instrument'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside box cavity above the gimbaled chronometer dial for status VFX or small relics',
    top_stack: 'Top center of the closed chronometer lid for stacking maps, compasses, or small props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mahogany_brass',
      options: ['mahogany_brass', 'teak_admiralty', 'ebony_observatory']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.58,
      min: 0.46,
      max: 0.74,
      step: 0.02
    },
    hasGlassTop: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.72,
      min: 0.0,
      max: 1.0,
      step: 0.05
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
      label: 'Mahogany Viewing Chronometer',
      values: { colorway: 'mahogany_brass', accentColor: '', boxWidth: 0.58, hasGlassTop: true, openAmount: 0.72, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Closed Admiralty Travel Box',
      values: { colorway: 'teak_admiralty', accentColor: '', boxWidth: 0.46, hasGlassTop: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Captain Chronometer',
      values: { colorway: 'mahogany_brass', accentColor: '', boxWidth: 0.74, hasGlassTop: true, openAmount: 0.85, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Observatory Radium Dial',
      values: { colorway: 'ebony_observatory', accentColor: '#00E5FF', boxWidth: 0.62, hasGlassTop: true, openAmount: 0.65, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Teak Compass-Crest Box',
      values: { colorway: 'teak_admiralty', accentColor: '#FF9E2C', boxWidth: 0.68, hasGlassTop: false, openAmount: 0.45, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'brass_maritime_sextant',
    'antique_ship_compass',
    'nautical_chart_tube',
    'brass_ship_barometer'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mahogany_brass', 'teak_admiralty', 'ebony_observatory'], 'mahogany_brass');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.46, 0.74, 0.58);
  const hasGlassTop = options.hasGlassTop !== undefined ? Boolean(options.hasGlassTop) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.72);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, hasGlassTop, openAmount, nightMode, scale: scaleVal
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
    mahogany_brass:    { wood: '#6F3524', woodDark: '#472116', brass: '#D8A648', steel: '#2D3A4E', velvet: '#1F5C43', lume: '#68F5A8', ivory: '#F7EFE0' },
    teak_admiralty:    { wood: '#9C6B3F', woodDark: '#6B4626', brass: '#E2B652', steel: '#364152', velvet: '#7C2632', lume: '#FFAE42', ivory: '#FBF3E4' },
    ebony_observatory: { wood: '#2D2A32', woodDark: '#1C1A20', brass: '#C9A258', steel: '#4A5B73', velvet: '#243B6B', lume: '#00E5FF', ivory: '#EFECE6' }
  };
  const pal = PALETTES[colorway] || PALETTES.mahogany_brass;
  const lumeHex = resolveHex(accentColor, pal.lume);

  const S = scaleVal;
  const baseW = boxWidth * S;
  const baseD = boxWidth * 0.94 * S;
  const baseH = 0.25 * S;
  const footH = 0.028 * S;
  const wallThick = 0.044 * S;
  const cavityDepth = 0.185 * S;
  const innerW = baseW - wallThick * 2;
  const innerD = baseD - wallThick * 2;
  const lidH = 0.098 * S;
  const lidCavityDepth = 0.072 * S;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -baseD * 0.5;
  const cavityFloorY = lidHingeY - cavityDepth;
  const rOuterGimbal = Math.min(innerW, innerD) * 0.42;
  const rBowl = rOuterGimbal * 0.80;
  const rDial = rBowl * 0.86;
  const gimbalY = lidHingeY - 0.078 * S;
  const bowlTopY = 0.056 * S;
  const rMedallion = Math.min(baseW, baseD) * 0.23;

  const L = strictLayout({
    S, baseW, baseD, baseH, footH, wallThick, cavityDepth, innerW, innerD,
    lidH, lidCavityDepth, lidHingeY, lidHingeZ, cavityFloorY,
    rOuterGimbal, rBowl, rDial, gimbalY, bowlTopY, rMedallion,
    hasGlassTop
  });

  const smooth = roleProfile.smoothness || 2.45;
  const weather = roleProfile.weatheringPreset || 'subtle';

  const matWood = makeMat('mat_chron_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.70, metalness: 0.03, weathering: weather
  });
  const matWoodDark = makeMat('mat_chron_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.74, metalness: 0.03, weathering: weather
  });
  const matBrass = makeMat('mat_chron_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90, weathering: weather
  });
  const matSteel = makeMat('mat_chron_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matVelvet = makeMat('mat_chron_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.90, metalness: 0.0, microTexture: true, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_chron_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.09, metalness: 0.14,
    transparent: true, opacity: 0.30, depthWrite: false, side: THREE.FrontSide
  });
  const matLume = makeMat('mat_chron_lume', 'emissive_core', {
    color: lumeHex, roughness: 0.18, metalness: 0.08,
    emissive: lumeHex, emissiveIntensity: nightMode ? 1.45 : 0.14,
    dayEmissive: lumeHex, dayEmissiveIntensity: 0.14,
    nightEmissive: lumeHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mahogany_brass;
    const lHex = rHex(applied.accentColor, p.lume);
    if (matByName.mat_chron_wood) matByName.mat_chron_wood.color.set(p.wood);
    if (matByName.mat_chron_wood_dark) matByName.mat_chron_wood_dark.color.set(p.woodDark);
    if (matByName.mat_chron_brass) matByName.mat_chron_brass.color.set(p.brass);
    if (matByName.mat_chron_steel) matByName.mat_chron_steel.color.set(p.steel);
    if (matByName.mat_chron_velvet) matByName.mat_chron_velvet.color.set(p.velvet);
    if (matByName.mat_chron_lume) {
      matByName.mat_chron_lume.color.set(lHex);
      setDayEmissive(matByName.mat_chron_lume, lHex, 0.14);
      setNightEmissive(matByName.mat_chron_lume, lHex, 1.45);
    }
    if (matByName.mat_chron_dial_decal) {
      setDayEmissive(matByName.mat_chron_dial_decal, lHex, 0.04);
      setNightEmissive(matByName.mat_chron_dial_decal, lHex, 0.55);
    }
  });

  // 1. Primary Box Base (True Hollow Cavity)
  const baseGeo = makeRecessedPanel(L.baseW, L.baseH, L.baseD, L.wallThick, L.cavityDepth, 0.012 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('chronometer_base', baseGeo, matWood));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const plinthGeo = makeRoundedBox(L.baseW + 0.022 * S, 0.028 * S, L.baseD + 0.022 * S, 0.009 * S, 2, smooth);
  const plinthMesh = markNamedPart(makeMesh('base_plinth_trim', plinthGeo, matWoodDark));
  plinthMesh.position.set(0, L.footH + 0.016 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // Velvet interior floor pad
  const linerGeo = makeRoundedBox(L.innerW - 0.010 * S, 0.016 * S, L.innerD - 0.010 * S, 0.005 * S, 1, 2.4);
  const linerMesh = markNamedPart(makeMesh('interior_velvet_liner', linerGeo, matVelvet));
  linerMesh.position.set(0, L.cavityFloorY + 0.008 * S, 0);
  animGroup.add(linerMesh);
  linerGeo.dispose();

  // 2. Feet, Brass Corner L-Brackets & 1.5x Rivets
  const footGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.038 * S, L.footH * 0.45], [0.030 * S, L.footH], [0, L.footH]
  ], 14));
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054 * S, 0.054 * S, 0.054 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.0075 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`box_foot_${tag}`, footGeo, matBrass);
      foot.position.set(sx * (L.baseW * 0.5 - 0.052 * S), 0, sz * (L.baseD * 0.5 - 0.052 * S));
      animGroup.add(foot);

      const brkBot = makeMesh(`corner_bracket_bot_${tag}`, bracketGeo, matBrass);
      brkBot.position.set(sx * (L.baseW * 0.5 - 0.018 * S), L.footH + 0.036 * S, sz * (L.baseD * 0.5 - 0.018 * S));
      animGroup.add(brkBot);

      const brkTop = makeMesh(`corner_bracket_top_${tag}`, bracketGeo, matBrass);
      brkTop.position.set(sx * (L.baseW * 0.5 - 0.018 * S), L.lidHingeY - 0.032 * S, sz * (L.baseD * 0.5 - 0.018 * S));
      animGroup.add(brkTop);

      const rivF = makeMesh(`corner_rivet_z_${tag}`, rivetGeo, matBrass);
      rivF.position.set(sx * (L.baseW * 0.5 - 0.022 * S), L.lidHingeY - 0.032 * S, sz * (L.baseD * 0.5 + 0.009 * S));
      animGroup.add(rivF);

      const rivS = makeMesh(`corner_rivet_x_${tag}`, rivetGeo, matBrass);
      rivS.position.set(sx * (L.baseW * 0.5 + 0.009 * S), L.lidHingeY - 0.032 * S, sz * (L.baseD * 0.5 - 0.022 * S));
      animGroup.add(rivS);
    }

    // Side recessed brass carrying handles
    const sTag = sx > 0 ? 'l' : 'r';
    const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.072 * S, 0.145 * S, 0.005 * S, 1, 2.6));
    const sidePlate = markNamedPart(makeMesh(`side_handle_plate_${sTag}`, plateGeo, matBrass));
    sidePlate.position.set(sx * (L.baseW * 0.5 + 0.002 * S), L.footH + L.baseH * 0.52, 0);
    animGroup.add(sidePlate);
    plateGeo.dispose();

    const bailGeo = makeTaperedTube([
      [0, 0.016 * S, -0.052 * S],
      [sx * 0.022 * S, -0.028 * S, -0.048 * S],
      [sx * 0.024 * S, -0.036 * S, 0],
      [sx * 0.022 * S, -0.028 * S, 0.048 * S],
      [0, 0.016 * S, 0.052 * S]
    ], 0.0085 * S, 16, 8, { capEnds: true });
    const bail = makeMesh(`side_handle_bail_${sTag}`, bailGeo, matBrass);
    bail.position.set(sx * (L.baseW * 0.5 + 0.006 * S), L.footH + L.baseH * 0.52, 0);
    animGroup.add(bail);
    bailGeo.dispose();
  }
  footGeo.dispose();
  bracketGeo.dispose();

  // 3. Front Keyhole Escutcheon, Release Button & Maker's Nameplate
  const escGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.046 * S, 0.036 * S], [0.046 * S, 0.036 * S], [0.038 * S, -0.034 * S], [0, -0.052 * S], [-0.038 * S, -0.034 * S]],
    0.016 * S, 0.004 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const escMesh = markNamedPart(makeMesh('front_escutcheon', escGeo, matBrass));
  escMesh.position.set(0, L.lidHingeY - 0.046 * S, L.baseD * 0.5 + 0.005 * S);
  animGroup.add(escMesh);
  escGeo.dispose();

  const btnGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.015 * S, 0.016 * S], [0.011 * S, 0.020 * S], [0, 0.020 * S]
  ], 14);
  const lockBtn = makeMesh('front_lock_button', btnGeo, matLume, false);
  lockBtn.rotation.x = Math.PI * 0.5;
  lockBtn.position.set(0, L.lidHingeY - 0.040 * S, L.baseD * 0.5 + 0.008 * S);
  animGroup.add(lockBtn);
  btnGeo.dispose();

  const matNameplate = makeCanvasDecal('mat_chron_nameplate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F5ECD8';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B88936';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#2B2218';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CHRONOMETER', w * 0.5, h * 0.36, w - 36);
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillStyle = '#5C4224';
    ctx2d.fillText('NO. 1842 · ADMIRALTY', w * 0.5, h * 0.70, w - 36);
  }, { width: 256, height: 96, roughness: 0.38, metalness: 0.12 });

  mountSurfaceDecal('box_front_nameplate', baseMesh, matNameplate, [L.baseW * 0.44, L.baseH * 0.26], {
    face: '+z',
    offsetUV: [0, -L.baseH * 0.17],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Rear brass butt hinges (Back-3/4 craftsmanship)
  const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.044 * S, 0.014 * S, 0.004 * S, 1, 2.8));
  const knuckleGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.072 * S, 10);
  for (const [hi, hx] of [[1, -L.baseW * 0.28], [2, L.baseW * 0.28]]) {
    const leaf = makeMesh(`rear_hinge_leaf_${hi}`, hingeLeafGeo, matBrass);
    leaf.position.set(hx, L.lidHingeY - 0.024 * S, L.lidHingeZ - 0.004 * S);
    animGroup.add(leaf);

    const knuckle = makeMesh(`rear_hinge_knuckle_${hi}`, knuckleGeo, matBrass);
    knuckle.rotation.z = Math.PI * 0.5;
    knuckle.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.009 * S);
    animGroup.add(knuckle);
  }
  hingeLeafGeo.dispose();
  knuckleGeo.dispose();

  // 4. Nested 2-Axis Brass Gimbal & Marine Chronometer Instrument
  for (const sx of [-1, 1]) {
    const trun = makeStrutBetween(
      `gimbal_trunnion_${sx > 0 ? 'l' : 'r'}`,
      [sx * (L.innerW * 0.5 + 0.010 * S), L.gimbalY, 0],
      [sx * (L.rOuterGimbal - 0.008 * S), L.gimbalY, 0],
      0.011 * S, matBrass, { embed: 0.006 * S, radialSeg: 10, parent: animGroup }
    );
    trun.castShadow = true;
  }

  const gimbalOuterPivot = markNamedPart(mountPivotAtLocal('gimbal_outer_pivot', animGroup, [0, L.gimbalY, 0], {
    role: 'gimbal_pitch',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-22, 22] }
  }));

  const gimbalRingGeo = new THREE.TorusGeometry(L.rOuterGimbal, 0.013 * S, 12, 32);
  const gimbalRingMesh = markNamedPart(makeMesh('gimbal_outer_ring', gimbalRingGeo, matBrass));
  gimbalRingMesh.rotation.x = Math.PI * 0.5;
  gimbalOuterPivot.add(gimbalRingMesh);
  gimbalRingGeo.dispose();

  for (const sz of [-1, 1]) {
    makeStrutBetween(
      `gimbal_inner_pin_${sz > 0 ? 'f' : 'b'}`,
      [0, 0, sz * (L.rOuterGimbal + 0.004 * S)],
      [0, 0, sz * (L.rBowl - 0.010 * S)],
      0.009 * S, matBrass, { embed: 0.005 * S, radialSeg: 8, parent: gimbalOuterPivot }
    );
  }

  const gimbalInnerPivot = markNamedPart(mountPivotAtLocal('gimbal_inner_pivot', gimbalOuterPivot, [0, 0, 0], {
    role: 'gimbal_roll',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['z'],
    limitsDeg: { z: [-22, 22] }
  }));

  // Weighted brass chronometer bowl (watertight lathe)
  const bowlGeo = makeLatheProfile([
    [0, -0.088 * S],
    [L.rBowl * 0.52, -0.088 * S],
    [L.rBowl * 0.86, -0.062 * S],
    [L.rBowl, -0.022 * S],
    [L.rBowl, L.bowlTopY - 0.010 * S],
    [L.rBowl * 1.04, L.bowlTopY],
    [L.rBowl * 0.96, L.bowlTopY + 0.014 * S],
    [L.rDial * 1.02, L.bowlTopY + 0.014 * S],
    [L.rDial * 1.02, L.bowlTopY - 0.004 * S],
    [0, L.bowlTopY - 0.004 * S]
  ], 32);
  const bowlMesh = markNamedPart(makeMesh('chronometer_bowl', bowlGeo, matBrass));
  gimbalInnerPivot.add(bowlMesh);
  bowlGeo.dispose();

  // Flat circular dial plate host for 512px circular decal
  const dialPlateGeo = makeLatheProfile([
    [0, 0],
    [L.rDial, 0],
    [L.rDial, 0.008 * S],
    [0, 0.008 * S]
  ], 28);
  const dialPlateMesh = markNamedPart(makeMesh('chronometer_dial_plate', dialPlateGeo, matSteel));
  dialPlateMesh.position.set(0, L.bowlTopY - 0.004 * S, 0);
  gimbalInnerPivot.add(dialPlateMesh);
  dialPlateGeo.dispose();

  const matDialDecal = makeCanvasDecal('mat_chron_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const r = w * 0.48;
    ctx2d.fillStyle = pal.ivory;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
    ctx2d.fill();

    // Outer railway minute track
    ctx2d.strokeStyle = '#1E1A16';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.94, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.lineWidth = 2;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, r * 0.87, 0, Math.PI * 2);
    ctx2d.stroke();

    for (let i = 0; i < 60; i++) {
      const ang = (i / 60) * Math.PI * 2 - Math.PI * 0.5;
      const isHour = i % 5 === 0;
      const r0 = r * (isHour ? 0.84 : 0.88);
      const r1 = r * 0.94;
      ctx2d.lineWidth = isHour ? 5 : 2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
      ctx2d.lineTo(cx + Math.cos(ang) * r1, cy + Math.sin(ang) * r1);
      ctx2d.stroke();
    }

    // Roman numerals
    const numerals = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
    ctx2d.fillStyle = '#181410';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    for (let i = 0; i < 12; i++) {
      const ang = (i / 12) * Math.PI * 2 - Math.PI * 0.5;
      const rn = r * 0.72;
      ctx2d.fillText(numerals[i], cx + Math.cos(ang) * rn, cy + Math.sin(ang) * rn, 52);
    }

    // Upper Power Reserve sub-dial (UP / DOWN)
    const subTopY = cy - r * 0.34;
    const rSub = r * 0.21;
    ctx2d.strokeStyle = '#383028';
    ctx2d.lineWidth = 2.5;
    ctx2d.beginPath();
    ctx2d.arc(cx, subTopY, rSub, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.font = 'bold 15px Georgia, serif';
    ctx2d.fillStyle = '#2B241E';
    ctx2d.fillText('UP   DOWN', cx, subTopY + rSub * 0.36, rSub * 1.6);
    ctx2d.strokeStyle = '#1D3E6E';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, subTopY);
    ctx2d.lineTo(cx - rSub * 0.55, subTopY - rSub * 0.45);
    ctx2d.stroke();

    // Lower Seconds sub-dial
    const subBotY = cy + r * 0.36;
    ctx2d.strokeStyle = '#383028';
    ctx2d.lineWidth = 2.5;
    ctx2d.beginPath();
    ctx2d.arc(cx, subBotY, rSub * 1.05, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.font = 'bold 14px monospace';
    ctx2d.fillText('60', cx, subBotY - rSub * 0.68, 36);
    ctx2d.fillText('30', cx, subBotY + rSub * 0.72, 36);
    ctx2d.strokeStyle = '#B8323B';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, subBotY);
    ctx2d.lineTo(cx + rSub * 0.62, subBotY - rSub * 0.35);
    ctx2d.stroke();

    // Maker's signature
    ctx2d.fillStyle = '#2A2218';
    ctx2d.font = 'italic bold 16px Georgia, serif';
    ctx2d.fillText('PARKINSON & FRODSHAM', cx, cy + r * 0.04, r * 1.15);
  }, {
    width: 512, height: 512, clipCircle: true, roughness: 0.36, metalness: 0.06,
    dayEmissive: lumeHex, dayEmissiveIntensity: 0.04,
    nightEmissive: lumeHex, nightEmissiveIntensity: 0.55,
    nightUseAccent: true
  });

  mountSurfaceDecal('chronometer_dial_decal', dialPlateMesh, matDialDecal, [L.rDial * 1.82, L.rDial * 1.82], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0045 * S,
    parent: gimbalInnerPivot
  });

  // Physical 3D blued-steel hands + central brass boss
  const handPivotY = L.bowlTopY + 0.011 * S;
  const hourHandGeo = makeRoundedBox(0.010 * S, 0.004 * S, L.rDial * 0.52, 0.002 * S, 1, 2.2);
  const hourHand = markNamedPart(makeMesh('chronometer_hour_hand', hourHandGeo, matSteel, false));
  hourHand.position.set(-L.rDial * 0.14, handPivotY, -L.rDial * 0.14);
  hourHand.rotation.y = Math.PI * 0.25;
  gimbalInnerPivot.add(hourHand);
  hourHandGeo.dispose();

  const minHandGeo = makeRoundedBox(0.007 * S, 0.004 * S, L.rDial * 0.78, 0.0018 * S, 1, 2.2);
  const minHand = markNamedPart(makeMesh('chronometer_minute_hand', minHandGeo, matSteel, false));
  minHand.position.set(L.rDial * 0.22, handPivotY + 0.004 * S, -L.rDial * 0.15);
  minHand.rotation.y = -Math.PI * 0.32;
  gimbalInnerPivot.add(minHand);
  minHandGeo.dispose();

  const capBoss = makeMesh('chronometer_center_boss', new THREE.CylinderGeometry(0.012 * S, 0.014 * S, 0.012 * S, 10), matBrass, false);
  capBoss.position.set(0, handPivotY + 0.002 * S, 0);
  gimbalInnerPivot.add(capBoss);

  // Night luminous cardinal pips around bezel inner lip
  const pipGeo = new THREE.SphereGeometry(0.0055 * S, 6, 6);
  for (let i = 0; i < 4; i++) {
    const ang = i * Math.PI * 0.5;
    const pip = makeMesh(`dial_lume_pip_${i}`, pipGeo, matLume, false);
    pip.position.set(Math.sin(ang) * L.rDial * 0.90, L.bowlTopY + 0.010 * S, Math.cos(ang) * L.rDial * 0.90);
    gimbalInnerPivot.add(pip);
  }
  pipGeo.dispose();

  // Domed crystal glass lens over dial
  const crystalGeo = makeLatheProfile([
    [0, 0.022 * S],
    [L.rDial * 0.45, 0.020 * S],
    [L.rDial * 0.82, 0.012 * S],
    [L.rDial * 0.99, 0.002 * S],
    [L.rDial * 0.99, 0],
    [0, 0]
  ], 28);
  const crystalMesh = markNamedPart(makeMesh('chronometer_crystal', crystalGeo, matGlass, false));
  crystalMesh.position.set(0, L.bowlTopY + 0.010 * S, 0);
  gimbalInnerPivot.add(crystalMesh);
  crystalGeo.dispose();

  // Interior corner accessories: brass gimbal lock thumbscrew + T-handle winding key
  const lockScrewGeo = makeLatheProfile([
    [0, 0], [0.010 * S, 0], [0.010 * S, 0.048 * S], [0.022 * S, 0.052 * S], [0.022 * S, 0.068 * S], [0, 0.068 * S]
  ], 14);
  const gimbalLock = markNamedPart(makeMesh('gimbal_lock_screw', lockScrewGeo, matBrass));
  gimbalLock.position.set(L.innerW * 0.39, L.cavityFloorY + 0.014 * S, L.innerD * 0.37);
  animGroup.add(gimbalLock);
  lockScrewGeo.dispose();

  const keyShaftGeo = new THREE.CylinderGeometry(0.007 * S, 0.009 * S, 0.068 * S, 10);
  const keyShaft = markNamedPart(makeMesh('winding_key_shaft', keyShaftGeo, matBrass));
  keyShaft.position.set(-L.innerW * 0.38, L.cavityFloorY + 0.046 * S, L.innerD * 0.36);
  animGroup.add(keyShaft);
  keyShaftGeo.dispose();

  const keyHandleGeo = makeRoundedBox(0.064 * S, 0.015 * S, 0.015 * S, 0.006 * S, 1, 2.6);
  const keyHandle = makeMesh('winding_key_handle', keyHandleGeo, matBrass);
  keyHandle.position.set(-L.innerW * 0.38, L.cavityFloorY + 0.080 * S, L.innerD * 0.36);
  keyHandle.rotation.y = Math.PI * 0.25;
  animGroup.add(keyHandle);
  keyHandleGeo.dispose();

  // 5. Hinged Lid Assembly (Zeroed Rest Pose + Preview Open Offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-102, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.62, 0, 0] });

  const lidGeo = makeRecessedPanel(L.baseW, L.lidH, L.baseD, L.wallThick, L.lidCavityDepth, 0.012 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('chronometer_lid', lidGeo, matWood));
  lidMesh.position.set(0, L.lidH * 0.5, L.baseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Lid brass corner caps + front latch lip
  const lidCapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.036 * S, 0.052 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cap = makeMesh(`lid_corner_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, lidCapGeo, matBrass);
      cap.position.set(
        sx * (L.baseW * 0.5 - 0.017 * S),
        L.lidH - 0.012 * S,
        L.baseD * 0.5 + sz * (L.baseD * 0.5 - 0.017 * S)
      );
      lidOffset.add(cap);

      const lidRiv = makeMesh(`lid_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matBrass);
      lidRiv.position.set(
        sx * (L.baseW * 0.5 - 0.022 * S),
        L.lidH + 0.008 * S,
        L.baseD * 0.5 + sz * (L.baseD * 0.5 - 0.022 * S)
      );
      lidOffset.add(lidRiv);
    }
  }
  lidCapGeo.dispose();
  rivetGeo.dispose();

  const haspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.034 * S, 0.016 * S, 0.005 * S, 1, 2.8));
  const lidHasp = makeMesh('lid_front_hasp', haspGeo, matBrass);
  lidHasp.position.set(0, 0.014 * S, L.baseD + 0.006 * S);
  lidOffset.add(lidHasp);
  haspGeo.dispose();

  if (L.hasGlassTop) {
    // Framed brass viewing window on top of lid
    const winW = L.baseW * 0.64;
    const winD = L.baseD * 0.64;
    const frameGeo = bakeConvexEdgeHighlight(makeRecessedPanel(winW, 0.024 * S, winD, 0.034 * S, 0.014 * S, 0.006 * S, { upAxis: '+y' }));
    const winFrame = markNamedPart(makeMesh('lid_viewing_frame', frameGeo, matBrass));
    winFrame.position.set(0, L.lidH + 0.008 * S, L.baseD * 0.5);
    lidOffset.add(winFrame);
    frameGeo.dispose();

    const paneGeo = makeRoundedBox(winW - 0.056 * S, 0.010 * S, winD - 0.056 * S, 0.003 * S, 1, 2.2);
    const winPane = markNamedPart(makeMesh('lid_viewing_glass', paneGeo, matGlass, false));
    winPane.position.set(0, L.lidH + 0.009 * S, L.baseD * 0.5);
    lidOffset.add(winPane);
    paneGeo.dispose();
  } else {
    // Solid crowned wooden top + inlaid circular brass compass-rose medallion
    const crownGeo = makeRoundedBox(L.baseW * 0.78, 0.022 * S, L.baseD * 0.78, 0.008 * S, 2, smooth);
    const lidCrown = markNamedPart(makeMesh('lid_wood_crown', crownGeo, matWoodDark));
    lidCrown.position.set(0, L.lidH + 0.008 * S, L.baseD * 0.5);
    lidOffset.add(lidCrown);
    crownGeo.dispose();

    const medGeo = makeLatheProfile([
      [0, 0], [L.rMedallion, 0], [L.rMedallion, 0.010 * S], [L.rMedallion * 0.92, 0.014 * S], [0, 0.014 * S]
    ], 24);
    const medMesh = markNamedPart(makeMesh('lid_brass_medallion', medGeo, matBrass));
    medMesh.position.set(0, L.lidH + 0.016 * S, L.baseD * 0.5);
    lidOffset.add(medMesh);
    medGeo.dispose();

    const matCompass = makeCanvasDecal('mat_lid_compass_decal', (ctx2d, w, h) => {
      drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
        bgColor: '#C89B42',
        primaryColor: '#3B2812',
        accentColor: '#FFF2CC'
      });
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.45 });

    mountSurfaceDecal('lid_compass_medallion_decal', medMesh, matCompass, [L.rMedallion * 1.78, L.rMedallion * 1.78], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: lidOffset
    });
  }

  // 6. Standard Sockets & Physics Collider
  addSocket('interior_socket', animGroup, [0, L.lidHingeY - 0.02 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + 0.024 * S, L.baseD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addAutoCollider(animGroup, {
    name: 'col_chronometer_box',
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