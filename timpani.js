// Asset: timpani | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Orchestral Concert Timpani (Kettle Drum) with Articulated Foot Tuning Pedal, Pitch Gauge & Mallets

export const meta = {
  id: 'timpani',
  name: 'Concert Timpani',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.56,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'musical_instrument', 'foot_pedal_tuning', 'customizable_colorway'],
  sceneTags: ['music', 'orchestra', 'stage', 'timpani', 'percussion', 'drum', 'instrument', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Center of the stretched timpani drumhead for strike VFX or resting mallets',
    top_stack: 'Upper drumhead rim plane for placing small stage accessories or covers',
    slot_1: 'Side suspension-ring accessory clip for spare timpani mallets or tuning key'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'hammered_copper',
      options: ['hammered_copper', 'symphony_brass', 'ebony_stage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bowlDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.74,
      min: 0.58,
      max: 0.86,
      step: 0.04
    },
    hasMallets: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    pedalPress: {
      type: 'number',
      group: 'state',
      default: 0.2,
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
      min: 0.85,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Hammered Copper 29-Inch',
      values: { colorway: 'hammered_copper', accentColor: '', bowlDiameter: 0.74, hasMallets: true, pedalPress: 0.2, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Piccolo Timpani',
      values: { colorway: 'symphony_brass', accentColor: '', bowlDiameter: 0.58, hasMallets: false, pedalPress: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand 32-Inch Bass Kettle',
      values: { colorway: 'hammered_copper', accentColor: '', bowlDiameter: 0.86, hasMallets: true, pedalPress: 0.85, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Evening Concert Pit',
      values: { colorway: 'ebony_stage', accentColor: '#FF9E2C', bowlDiameter: 0.78, hasMallets: true, pedalPress: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Brass Ensemble Kettle',
      values: { colorway: 'symphony_brass', accentColor: '#00E5FF', bowlDiameter: 0.70, hasMallets: false, pedalPress: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'orchestra_music_stand',
    'concert_grand_piano',
    'timpani_mallet_rack',
    'conductor_podium'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeLatheProfile, makeBeveledExtrude, makeStrutBetween,
    makeSmoothBlob, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['hammered_copper', 'symphony_brass', 'ebony_stage'], 'hammered_copper');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bowlDiameter = clamp(options.bowlDiameter, 0.58, 0.86, 0.74);
  const hasMallets = options.hasMallets !== undefined ? Boolean(options.hasMallets) : true;
  const pedalPress = clamp(options.pedalPress, 0.0, 1.0, 0.2);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({ colorway, accentColor, bowlDiameter, hasMallets, pedalPress, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    hammered_copper: { bowl: '#C66B3D', brass: '#D8A64A', chrome: '#C5CFD8', frame: '#2E343D', head: '#F3E9D8', felt: '#FAF5EB', wood: '#B8844A', glow: '#FF9E2C' },
    symphony_brass:  { bowl: '#C99B3B', brass: '#E2BA64', chrome: '#CFD7E0', frame: '#343A44', head: '#F6EFE0', felt: '#FFFDF7', wood: '#9C6B3F', glow: '#00E5FF' },
    ebony_stage:     { bowl: '#353B45', brass: '#D4A24C', chrome: '#B8C4D0', frame: '#1F232A', head: '#EDE4D3', felt: '#F5EFE4', wood: '#7A4F2B', glow: '#FF9E2C' }
  };
  const pal = PALETTES[colorway] || PALETTES.hammered_copper;
  const glowHex = resolveHex(accentColor, pal.glow);

  const rBowl = bowlDiameter * 0.5 * S;
  const rHead = rBowl * 0.965;
  const rHoop = rBowl + 0.022 * S;
  const rSusp = rBowl + 0.044 * S;
  const headY = 0.82 * S;
  const bowlBotY = 0.27 * S;
  const ringY = 0.73 * S;
  const hubY = 0.16 * S;
  const rHub = 0.12 * S;
  const legRadius = rBowl * 0.88 + 0.09 * S;
  const rCaster = 0.036 * S;
  const pedalZ = rBowl * 0.62 + 0.15 * S;
  const pedalPivotY = 0.115 * S;
  const L = strictLayout({
    S, rBowl, rHead, rHoop, rSusp, headY, bowlBotY, ringY,
    hubY, rHub, legRadius, rCaster, pedalZ, pedalPivotY,
    smooth: roleProfile.smoothness || 2.4
  });

  const matBowl = makeMat('mat_timpani_bowl', 'primary_surface', {
    color: pal.bowl, roughness: 0.27, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal'
  });
  const matBrass = makeMat('mat_timpani_brass', 'secondary_trim', {
    color: pal.brass, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.88
  });
  const matChrome = makeMat('mat_timpani_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.21, metalness: 0.58, hdrMetalness: 0.92
  });
  const matFrame = makeMat('mat_timpani_frame', 'metal_hardware', {
    color: pal.frame, roughness: 0.54, metalness: 0.42, hdrMetalness: 0.74, microKind: 'metal'
  });
  const matHead = makeMat('mat_timpani_head', 'secondary_trim', {
    color: pal.head, roughness: 0.68, metalness: 0.02, microKind: 'leather'
  });
  const matFelt = makeMat('mat_timpani_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matWood = makeMat('mat_timpani_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02
  });
  const matRubber = makeMat('mat_timpani_rubber', 'secondary_trim', {
    color: '#252930', roughness: 0.86, metalness: 0.02, microKind: 'rubber'
  });
  const matGlow = makeMat('mat_timpani_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.hammered_copper;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_timpani_bowl) matByName.mat_timpani_bowl.color.set(p.bowl);
    if (matByName.mat_timpani_brass) matByName.mat_timpani_brass.color.set(p.brass);
    if (matByName.mat_timpani_chrome) matByName.mat_timpani_chrome.color.set(p.chrome);
    if (matByName.mat_timpani_frame) matByName.mat_timpani_frame.color.set(p.frame);
    if (matByName.mat_timpani_head) matByName.mat_timpani_head.color.set(p.head);
    if (matByName.mat_timpani_felt) matByName.mat_timpani_felt.color.set(p.felt);
    if (matByName.mat_timpani_wood) matByName.mat_timpani_wood.color.set(p.wood);
    if (matByName.mat_timpani_glow) {
      matByName.mat_timpani_glow.color.set(g);
      setDayEmissive(matByName.mat_timpani_glow, g, 0.16);
      setNightEmissive(matByName.mat_timpani_glow, g, 1.35);
    }
    if (matByName.mat_timpani_gauge_decal) {
      setDayEmissive(matByName.mat_timpani_gauge_decal, g, 0.04);
      setNightEmissive(matByName.mat_timpani_gauge_decal, g, 0.72);
    }
  });

  // 1. Parabolic Copper Kettle Bowl + Acoustic Vent Ferrule
  const bowlH = L.headY - 0.014 * S - L.bowlBotY;
  const bowlPts = [[0, L.bowlBotY]];
  for (let i = 0; i <= 14; i++) {
    const t = i / 14;
    const y = L.bowlBotY + t * bowlH;
    const r = L.rBowl * Math.pow(Math.sin(t * Math.PI * 0.5), 0.62);
    bowlPts.push([Math.max(0.025 * S, r), y]);
  }
  bowlPts.push([L.rBowl * 0.995, L.headY - 0.010 * S]);
  bowlPts.push([0, L.headY - 0.010 * S]);
  const bowlGeo = makeLatheProfile(bowlPts, 28);
  const bowlMesh = markNamedPart(makeMesh('timpani_kettle_bowl', bowlGeo, matBowl));
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  const ventGeo = makeLatheProfile([
    [0, L.bowlBotY - 0.024 * S], [0.048 * S, L.bowlBotY - 0.024 * S],
    [0.056 * S, L.bowlBotY - 0.008 * S], [0.068 * S, L.bowlBotY + 0.018 * S], [0, L.bowlBotY + 0.018 * S]
  ], 14);
  const ventMesh = makeMesh('timpani_vent_ferrule', ventGeo, matBrass);
  animGroup.add(ventMesh);
  ventGeo.dispose();

  // 2. Stretched Drumhead + Playing-Zone Ring Decal
  const headGeo = makeLatheProfile([
    [0, L.headY - 0.018 * S],
    [L.rHead + 0.012 * S, L.headY - 0.018 * S],
    [L.rHead + 0.014 * S, L.headY - 0.003 * S],
    [L.rHead, L.headY],
    [0, L.headY]
  ], 28);
  const headMesh = markNamedPart(makeMesh('timpani_drumhead', headGeo, matHead));
  animGroup.add(headMesh);
  headGeo.dispose();

  const matHeadDecal = makeCanvasDecal('mat_timpani_head_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(130, 96, 62, 0.24)';
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.43, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.strokeStyle = 'rgba(130, 96, 62, 0.16)';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.31, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = 'rgba(110, 74, 42, 0.18)';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy + h * 0.26, w * 0.055, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = 'rgba(85, 58, 34, 0.42)';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SYMPHONIC', cx, cy - h * 0.30, w * 0.52);
  }, { size: 256, roughness: 0.68, metalness: 0.02, clipCircle: true });
  mountSurfaceDecal('timpani_head_markings', headMesh, matHeadDecal, [L.rHead * 1.72, L.rHead * 1.72], {
    face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 3. Stepped Counterhoop & Lower Suspension Ring
  const hoopGeo = makeLatheProfile([
    [L.rHead - 0.004 * S, L.headY - 0.012 * S],
    [L.rHoop + 0.008 * S, L.headY - 0.012 * S],
    [L.rHoop + 0.012 * S, L.headY + 0.004 * S],
    [L.rHoop + 0.002 * S, L.headY + 0.016 * S],
    [L.rHead + 0.004 * S, L.headY + 0.016 * S],
    [L.rHead - 0.004 * S, L.headY + 0.002 * S],
    [L.rHead - 0.004 * S, L.headY - 0.012 * S]
  ], 28);
  const hoopMesh = markNamedPart(makeMesh('timpani_counterhoop', hoopGeo, matChrome));
  animGroup.add(hoopMesh);
  hoopGeo.dispose();

  const suspRingGeo = makeLatheProfile([
    [L.rSusp - 0.014 * S, L.ringY - 0.016 * S],
    [L.rSusp + 0.014 * S, L.ringY - 0.016 * S],
    [L.rSusp + 0.018 * S, L.ringY],
    [L.rSusp + 0.014 * S, L.ringY + 0.016 * S],
    [L.rSusp - 0.014 * S, L.ringY + 0.016 * S],
    [L.rSusp - 0.014 * S, L.ringY - 0.016 * S]
  ], 28);
  const suspRingMesh = markNamedPart(makeMesh('timpani_suspension_ring', suspRingGeo, matFrame));
  animGroup.add(suspRingMesh);
  suspRingGeo.dispose();

  // 4. Cast-Iron Spider Base, 3 Outrigger Legs & Swivel Casters
  const hubGeo = makeLatheProfile([
    [0, L.hubY - 0.055 * S], [L.rHub * 0.92, L.hubY - 0.055 * S],
    [L.rHub * 1.12, L.hubY - 0.02 * S], [L.rHub, L.hubY + 0.05 * S],
    [L.rHub * 0.72, L.bowlBotY + 0.01 * S], [0, L.bowlBotY + 0.01 * S]
  ], 18);
  const hubMesh = markNamedPart(makeMesh('timpani_spider_hub', hubGeo, matFrame));
  animGroup.add(hubMesh);
  hubGeo.dispose();

  const lowerBraceY = L.hubY - 0.01 * S;
  const rLowerBrace = L.legRadius * 0.68;
  const braceGeo = new THREE.TorusGeometry(rLowerBrace, 0.014 * S, 8, 24);
  const braceMesh = makeMesh('timpani_lower_brace_ring', braceGeo, matFrame);
  braceMesh.rotation.x = Math.PI * 0.5;
  braceMesh.position.set(0, lowerBraceY, 0);
  animGroup.add(braceMesh);
  braceGeo.dispose();

  const wheelGeo = makeLatheProfile([
    [0, -0.016 * S], [L.rCaster * 0.85, -0.016 * S], [L.rCaster, -0.010 * S],
    [L.rCaster, 0.010 * S], [L.rCaster * 0.85, 0.016 * S], [0, 0.016 * S]
  ], 14);
  const wheelHubGeo = new THREE.CylinderGeometry(L.rCaster * 0.48, L.rCaster * 0.48, 0.036 * S, 10);
  const casterForkGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.056 * S, 0.048 * S, 0.008 * S, 1, 2.5));

  const legAnglesDeg = [60, 180, 300];
  for (let i = 0; i < legAnglesDeg.length; i++) {
    const ang = (legAnglesDeg[i] * Math.PI) / 180;
    const sx = Math.sin(ang);
    const sz = Math.cos(ang);
    const fx = sx * L.legRadius;
    const fz = sz * L.legRadius;

    makeStrutBetween(
      `timpani_base_leg_${i + 1}`,
      [sx * L.rHub * 0.72, L.hubY + 0.01 * S, sz * L.rHub * 0.72],
      [fx, L.rCaster * 2 + 0.024 * S, fz],
      [0.024 * S, 0.020 * S],
      matFrame,
      { parent: animGroup, embed: 0.016 * S }
    );

    const casterGrp = makeGroup(`timpani_caster_${i + 1}`);
    casterGrp.position.set(fx, L.rCaster, fz);
    casterGrp.rotation.y = ang;
    const fork = makeMesh(`timpani_caster_fork_${i + 1}`, casterForkGeo, matChrome);
    fork.position.set(0, L.rCaster * 0.85, 0);
    const wheel = makeMesh(`timpani_caster_wheel_${i + 1}`, wheelGeo, matRubber);
    wheel.rotation.z = Math.PI * 0.5;
    const wHub = makeMesh(`timpani_caster_hub_${i + 1}`, wheelHubGeo, matBrass);
    wHub.rotation.z = Math.PI * 0.5;
    casterGrp.add(fork, wheel, wHub);
    animGroup.add(casterGrp);
  }
  wheelGeo.dispose();
  wheelHubGeo.dispose();
  casterForkGeo.dispose();

  // 5. Six Vertical Tuning Struts, Lugs & T-Handle Tension Keys
  const lugBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.052 * S, 0.044 * S, 0.008 * S, 1, 2.5));
  const tStemGeo = makeLatheProfile([[0, 0], [0.009 * S, 0], [0.009 * S, 0.042 * S], [0.014 * S, 0.046 * S], [0, 0.046 * S]], 8);
  const tBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.016 * S, 0.016 * S, 0.006 * S, 1, 2.5));
  const isolGeo = makeRoundedBox(0.026 * S, 0.026 * S, 0.054 * S, 0.006 * S, 1, 2.4);

  for (let i = 0; i < 6; i++) {
    const ang = ((30 + i * 60) * Math.PI) / 180;
    const sx = Math.sin(ang);
    const sz = Math.cos(ang);
    const botX = sx * rLowerBrace;
    const botZ = sz * rLowerBrace;
    const topX = sx * L.rSusp;
    const topZ = sz * L.rSusp;

    makeStrutBetween(
      `timpani_strut_${i + 1}`,
      [botX, lowerBraceY, botZ],
      [topX, L.ringY, topZ],
      0.011 * S,
      matChrome,
      { parent: animGroup, embed: 0.014 * S }
    );
    makeStrutBetween(
      `timpani_tension_rod_${i + 1}`,
      [topX, L.ringY, topZ],
      [sx * (L.rHoop + 0.016 * S), L.headY + 0.010 * S, sz * (L.rHoop + 0.016 * S)],
      0.0075 * S,
      matChrome,
      { parent: animGroup, embed: 0.010 * S }
    );

    const isol = makeMesh(`timpani_isolator_${i + 1}`, isolGeo, matBrass);
    isol.position.set(sx * (L.rBowl + 0.020 * S), L.ringY, sz * (L.rBowl + 0.020 * S));
    isol.rotation.y = ang;
    animGroup.add(isol);

    const lugGrp = makeGroup(`timpani_lug_${i + 1}`);
    lugGrp.position.set(sx * (L.rHoop + 0.016 * S), L.headY - 0.004 * S, sz * (L.rHoop + 0.016 * S));
    lugGrp.rotation.y = ang;
    const lugBody = makeMesh(`timpani_lug_housing_${i + 1}`, lugBodyGeo, matBrass);
    const tStem = makeMesh(`timpani_tkey_stem_${i + 1}`, tStemGeo, matChrome);
    tStem.position.set(0, 0.016 * S, 0);
    const tBar = makeMesh(`timpani_tkey_bar_${i + 1}`, tBarGeo, matBrass);
    tBar.position.set(0, 0.062 * S, 0);
    lugGrp.add(lugBody, tStem, tBar);
    animGroup.add(lugGrp);
  }
  lugBodyGeo.dispose();
  tStemGeo.dispose();
  tBarGeo.dispose();
  isolGeo.dispose();

  // 6. Rear Master Fine-Tuner Knob & Maker's Nameplate (Back-3/4 Detail)
  const fineKnobGeo = makeLatheProfile([
    [0, 0], [0.014 * S, 0], [0.014 * S, 0.028 * S],
    [0.032 * S, 0.032 * S], [0.032 * S, 0.056 * S], [0.024 * S, 0.062 * S], [0, 0.062 * S]
  ], 14);
  const fineKnob = markNamedPart(makeMesh('timpani_fine_tuner', fineKnobGeo, matBrass));
  fineKnob.position.set(0, L.ringY + 0.016 * S, -L.rSusp - 0.008 * S);
  animGroup.add(fineKnob);
  fineKnobGeo.dispose();

  const rearPlaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.044 * S, 0.012 * S, 0.004 * S, 1, 2.5));
  const rearPlaque = makeMesh('timpani_rear_plaque', rearPlaqueGeo, matBrass);
  rearPlaque.position.set(0, L.ringY, -L.rSusp - 0.018 * S);
  animGroup.add(rearPlaque);
  rearPlaqueGeo.dispose();

  // 7. Front Cast-Iron Pedal Tower & Articulated Foot Tuning Pedal (lever_pivot)
  makeStrutBetween(
    'timpani_pedal_spine',
    [0, L.hubY - 0.01 * S, L.rHub * 0.72],
    [0, 0.075 * S, L.pedalZ],
    [0.028 * S, 0.024 * S],
    matFrame,
    { parent: animGroup, embed: 0.018 * S }
  );

  const towerFootGeo = makeRoundedBox(0.16 * S, 0.022 * S, 0.18 * S, 0.008 * S, 1, 2.5);
  const towerFoot = makeMesh('timpani_pedal_floor_pad', towerFootGeo, matRubber);
  towerFoot.position.set(0, 0.011 * S, L.pedalZ);
  animGroup.add(towerFoot);
  towerFootGeo.dispose();

  const towerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.14 * S, 0.13 * S, 0.014 * S, 2, L.smooth));
  const towerMesh = markNamedPart(makeMesh('timpani_pedal_tower', towerGeo, matFrame));
  towerMesh.position.set(0, 0.088 * S, L.pedalZ - 0.012 * S);
  animGroup.add(towerMesh);
  towerGeo.dispose();

  const ledStripGeo = makeRoundedBox(0.086 * S, 0.012 * S, 0.014 * S, 0.004 * S, 1, 2.4);
  const ledStrip = makeMesh('timpani_pedal_status_led', ledStripGeo, matGlow, false);
  ledStrip.position.set(0, 0.044 * S, L.pedalZ + 0.056 * S);
  animGroup.add(ledStrip);
  ledStripGeo.dispose();

  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.pedalPivotY, L.pedalZ + 0.012 * S], {
    role: 'tuning_pedal_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-20, 24] },
    defaultOpenRatio: pedalPress
  }));
  const pedalAngleRad = (-0.28 + pedalPress * 0.62);
  const pedalOff = makeOffsetGroup(leverPivot, 'pedal_press_offset', { rot: [pedalAngleRad, 0, 0] });

  const pedalPlateGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.048 * S, -0.095 * S], [0.048 * S, -0.095 * S], [0.058 * S, 0.115 * S], [-0.058 * S, 0.115 * S]],
    0.022 * S, 0.006 * S, { axis: 'y', cornerRadius: 0.014 * S, bevelSegments: 1 }
  ));
  const pedalPlate = markNamedPart(makeMesh('timpani_foot_pedal', pedalPlateGeo, matChrome));
  pedalPlate.position.set(0, 0.026 * S, 0.036 * S);
  pedalOff.add(pedalPlate);
  pedalPlateGeo.dispose();

  const treadGeo = makeRoundedBox(0.078 * S, 0.009 * S, 0.018 * S, 0.003 * S, 1, 2.4);
  for (let ti = 0; ti < 4; ti++) {
    const tread = makeMesh(`timpani_pedal_tread_${ti + 1}`, treadGeo, matRubber);
    tread.position.set(0, 0.041 * S, -0.028 * S + ti * 0.044 * S);
    pedalOff.add(tread);
  }
  treadGeo.dispose();

  const heelRestGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.096 * S, 0.022 * S, 0.024 * S, 0.006 * S, 1, 2.4));
  const heelRest = makeMesh('timpani_pedal_heel_stop', heelRestGeo, matBrass);
  heelRest.position.set(0, 0.044 * S, -0.058 * S);
  pedalOff.add(heelRest);
  heelRestGeo.dispose();

  makeStrutBetween(
    'timpani_pedal_link_rod',
    [0, 0.012 * S, -0.042 * S],
    [0, 0.055 * S, -0.14 * S],
    0.010 * S,
    matBrass,
    { parent: pedalOff, embed: 0.012 * S }
  );

  // 8. Stage Pitch Tuning Gauge (Upper Front-Right Rim Bracket)
  const gaugeAng = 0.42;
  const gX = Math.sin(gaugeAng) * (L.rSusp + 0.056 * S);
  const gZ = Math.cos(gaugeAng) * (L.rSusp + 0.056 * S);
  makeStrutBetween(
    'timpani_gauge_arm',
    [Math.sin(gaugeAng) * L.rSusp, L.ringY, Math.cos(gaugeAng) * L.rSusp],
    [gX, L.headY - 0.028 * S, gZ],
    0.009 * S,
    matChrome,
    { parent: animGroup, embed: 0.012 * S }
  );

  const gaugeGrp = makeGroup('timpani_pitch_gauge_group');
  gaugeGrp.position.set(gX, L.headY - 0.016 * S, gZ);
  gaugeGrp.rotation.y = gaugeAng;
  animGroup.add(gaugeGrp);

  const gaugeBoardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.058 * S, 0.020 * S, 0.007 * S, 2, 2.5));
  const gaugeBoard = markNamedPart(makeMesh('timpani_pitch_gauge', gaugeBoardGeo, matFrame));
  gaugeGrp.add(gaugeBoard);
  gaugeBoardGeo.dispose();

  const matGaugeDecal = makeCanvasDecal('mat_timpani_gauge_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#181C22';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D8A64A';
    ctx2d.lineWidth = 5;
    ctx2d.strokeRect(5, 5, w - 10, h - 10);
    const notes = ['F', 'G', 'A', 'Bb', 'C', 'D'];
    ctx2d.fillStyle = '#FFF3D6';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    for (let ni = 0; ni < notes.length; ni++) {
      const nx = 32 + (ni * (w - 64)) / (notes.length - 1);
      ctx2d.fillText(notes[ni], nx, h * 0.56, 36);
      ctx2d.fillStyle = '#D8A64A';
      ctx2d.fillRect(nx - 2, h * 0.68, 4, h * 0.18);
      ctx2d.fillStyle = '#FFF3D6';
    }
  }, {
    width: 256, height: 80, roughness: 0.24, metalness: 0.12, transparent: false,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.04,
    nightEmissive: glowHex, nightEmissiveIntensity: 0.72, nightUseAccent: true
  });
  mountSurfaceDecal('timpani_gauge_scale', gaugeBoard, matGaugeDecal, [0.182 * S, 0.044 * S], {
    face: '+z', surfaceOffset: 0.004 * S, parent: gaugeGrp
  });

  const pointerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.068 * S, 0.014 * S, 0.004 * S, 1, 2.4));
  const pointerMesh = makeMesh('timpani_gauge_pointer', pointerGeo, matGlow, false);
  pointerMesh.position.set((-0.072 + pedalPress * 0.144) * S, 0.004 * S, 0.012 * S);
  gaugeGrp.add(pointerMesh);
  pointerGeo.dispose();

  // 9. Optional Felt Timpani Mallets & Side Clip-On Mallet Holder (Structure Knob)
  if (hasMallets) {
    const shaftLen = 0.34 * S;
    const rShaft = 0.006 * S;
    const rFelt = 0.022 * S;
    const shaftGeo = makeLatheProfile([
      [0, 0], [rShaft * 0.9, 0], [rShaft, shaftLen * 0.85], [rShaft * 0.75, shaftLen], [0, shaftLen]
    ], 10);
    const feltGeo = makeSmoothBlob(rFelt, { wSeg: 10, hSeg: 8, amp: 0.04, freq: 2.5, scaleX: 1.0, scaleY: 1.12, scaleZ: 1.0, seed: 11 });
    const gripGeo = makeLatheProfile([[0, 0], [rShaft * 1.25, 0], [rShaft * 1.25, 0.024 * S], [0, 0.024 * S]], 10);

    const malletConfigs = [
      { id: '1', pos: [-L.rHead * 0.34, L.headY + rFelt * 0.85, L.rHead * 0.12], rot: [Math.PI * 0.5 - 0.03, 0.42, 0.06] },
      { id: '2', pos: [-L.rHead * 0.18, L.headY + rFelt * 0.85, L.rHead * 0.24], rot: [Math.PI * 0.5 - 0.03, 0.18, -0.05] }
    ];
    for (const mc of malletConfigs) {
      const mGrp = markNamedPart(makeGroup(`timpani_mallet_${mc.id}`));
      mGrp.position.set(mc.pos[0], mc.pos[1], mc.pos[2]);
      mGrp.rotation.set(mc.rot[0], mc.rot[1], mc.rot[2]);
      const shaft = makeMesh(`timpani_mallet_shaft_${mc.id}`, shaftGeo, matWood);
      shaft.position.set(0, -shaftLen * 0.5, 0);
      const felt = makeMesh(`timpani_mallet_head_${mc.id}`, feltGeo, matFelt);
      felt.position.set(0, shaftLen * 0.5, 0);
      const cap = makeMesh(`timpani_mallet_cap_${mc.id}`, gripGeo, matBrass);
      cap.position.set(0, -shaftLen * 0.5, 0);
      mGrp.add(shaft, felt, cap);
      animGroup.add(mGrp);
    }

    // Side Clip-On Mallet Quiver on -X Suspension Ring (Hero Asymmetry)
    const rackX = -(L.rSusp + 0.046 * S);
    makeStrutBetween(
      'timpani_mallet_rack_clamp',
      [-L.rSusp, L.ringY, 0],
      [rackX, L.ringY, 0],
      0.010 * S,
      matChrome,
      { parent: animGroup, embed: 0.012 * S }
    );
    const quiverGeo = makeLatheProfile([
      [0, -0.14 * S], [0.034 * S, -0.14 * S], [0.042 * S, 0.02 * S],
      [0.036 * S, 0.02 * S], [0.028 * S, -0.125 * S], [0, -0.125 * S]
    ], 14);
    const quiver = markNamedPart(makeMesh('timpani_mallet_quiver', quiverGeo, matFrame));
    quiver.position.set(rackX, L.ringY, 0);
    animGroup.add(quiver);
    quiverGeo.dispose();

    const spareMallet = makeGroup('timpani_mallet_spare');
    spareMallet.position.set(rackX, L.ringY - 0.08 * S, 0);
    spareMallet.rotation.set(0.08, 0, 0.06);
    const sShaft = makeMesh('timpani_spare_shaft', shaftGeo, matWood);
    const sFelt = makeMesh('timpani_spare_head', feltGeo, matFelt);
    sFelt.position.set(0, shaftLen, 0);
    spareMallet.add(sShaft, sFelt);
    animGroup.add(spareMallet);

    shaftGeo.dispose();
    feltGeo.dispose();
    gripGeo.dispose();
  }

  addSocket('tabletop_center', animGroup, [0, L.headY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_impact']
  });
  addSocket('top_stack', animGroup, [0, L.headY + 0.016 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-(L.rSusp + 0.046 * S), L.ringY + 0.02 * S, 0], [0, -Math.PI * 0.5, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_timpani_body',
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