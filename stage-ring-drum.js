// Asset: stage_ring_drum | Pack: music_stage | OpenPoly3D V1.0 Recipe
// Ceremonial stage ring drum with brass jingles, painted drumhead, articulated tilt cradle, and side mallet rack.

export const meta = {
  id: 'stage_ring_drum',
  name: 'Stage Ring Drum',
  pack: 'music_stage',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.55,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['musical_instrument', 'interactive_percussion', 'tilting_cradle', 'customizable_colorway'],
  sceneTags: ['music', 'stage', 'drum', 'ring_drum', 'percussion', 'instrument', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown of the ring drum hoop for clip-on stage mics or small percussion accents',
    slot_1: 'Front center of the striking drumhead for impact VFX or status markers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_maple',
      options: ['crimson_maple', 'royal_walnut', 'obsidian_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    drumDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.58,
      min: 0.46,
      max: 0.74,
      step: 0.04
    },
    jingleCount: {
      type: 'number',
      group: 'structure',
      default: 8,
      min: 6,
      max: 12,
      step: 2
    },
    hasMalletRack: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    tiltAmount: {
      type: 'number',
      group: 'state',
      default: 0.25,
      min: 0.0,
      max: 1.0,
      step: 0.05
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Crimson Maple Stage Drum',
      values: { colorway: 'crimson_maple', accentColor: '', drumDiameter: 0.58, jingleCount: 8, hasMalletRack: true, tiltAmount: 0.25, nightMode: false }
    },
    compact_min: {
      label: 'Compact Studio Ring Drum',
      values: { colorway: 'royal_walnut', accentColor: '', drumDiameter: 0.46, jingleCount: 6, hasMalletRack: false, tiltAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Festival Ring Drum',
      values: { colorway: 'obsidian_gold', accentColor: '', drumDiameter: 0.74, jingleCount: 12, hasMalletRack: true, tiltAmount: 0.5, nightMode: false }
    },
    night_or_state: {
      label: 'Stage Spotlight Night Drum',
      values: { colorway: 'obsidian_gold', accentColor: '#00E5FF', drumDiameter: 0.62, jingleCount: 10, hasMalletRack: true, tiltAmount: 0.6, nightMode: true }
    },
    alt_silhouette: {
      label: 'Wide Open Walnut Frame Drum',
      values: { colorway: 'royal_walnut', accentColor: '#FF9E2C', drumDiameter: 0.66, jingleCount: 8, hasMalletRack: false, tiltAmount: 0.35, nightMode: false }
    }
  },
  relatedAssets: [
    'stage_mallet_stand',
    'concert_floor_monitor',
    'brass_cymbal_tripod',
    'acoustic_stage_stool'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeLatheProfile, makeStrutBetween, makeTaperedTube,
    makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['crimson_maple', 'royal_walnut', 'obsidian_gold'], 'crimson_maple');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const drumDiameter = clamp(options.drumDiameter, 0.46, 0.74, 0.58);
  const rawJingles = clampInt(options.jingleCount, 6, 12, 8);
  const jingleCount = rawJingles % 2 === 0 ? rawJingles : rawJingles + 1;
  const hasMalletRack = options.hasMalletRack !== undefined ? Boolean(options.hasMalletRack) : true;
  const tiltAmount = clamp(options.tiltAmount, 0.0, 1.0, 0.25);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, drumDiameter, jingleCount, hasMalletRack, tiltAmount, nightMode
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
    crimson_maple: { shell: '#A8323E', stand: '#8A5A36', skin: '#F2E4C8', brass: '#D8A64A', iron: '#353C46', felt: '#FFF4E0', glow: '#FF9E2C' },
    royal_walnut:  { shell: '#6E4226', stand: '#54321D', skin: '#EFE0C2', brass: '#CFA04C', iron: '#2F353F', felt: '#C93B4B', glow: '#FFD166' },
    obsidian_gold: { shell: '#2D323C', stand: '#232730', skin: '#E6DCC8', brass: '#E2B44F', iron: '#4B5462', felt: '#2F6FD6', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_maple;
  const glowHex = resolveHex(accentColor, pal.glow);

  const rDrum = drumDiameter * 0.5;
  const shellThick = 0.032;
  const rInner = rDrum - shellThick;
  const drumD = Math.max(0.16, drumDiameter * 0.30);
  const headRecess = 0.018;
  const cradleHalfW = rDrum + 0.056;
  const footSpreadX = cradleHalfW + 0.075;
  const footSpreadZ = 0.24;
  const drumCenterY = Math.max(0.72, rDrum + 0.38);
  const stretcherY = 0.22;
  const footH = 0.042;
  const rJingle = 0.024;
  const rMalletHead = 0.026;

  const L = strictLayout({
    rDrum, shellThick, rInner, drumD, headRecess,
    cradleHalfW, footSpreadX, footSpreadZ, drumCenterY,
    stretcherY, footH, rJingle, rMalletHead, jingleCount
  });

  const matShell = makeMat('mat_drum_shell', 'wood_natural', {
    color: pal.shell, roughness: 0.64, metalness: 0.03, weathering: roleProfile.weatheringPreset
  });
  const matStand = makeMat('mat_drum_stand', 'wood_natural', {
    color: pal.stand, roughness: 0.72, metalness: 0.02
  });
  const matSkin = makeMat('mat_drum_skin', 'organic_skin', {
    color: pal.skin, roughness: 0.82, metalness: 0.01, microKind: 'leather'
  });
  const matBrass = makeMat('mat_drum_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_drum_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.52, hdrMetalness: 0.84
  });
  const matFelt = makeMat('mat_drum_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
  });
  const matGlow = makeMat('mat_drum_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.12,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_maple;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_drum_shell) matByName.mat_drum_shell.color.set(p.shell);
    if (matByName.mat_drum_stand) matByName.mat_drum_stand.color.set(p.stand);
    if (matByName.mat_drum_skin) matByName.mat_drum_skin.color.set(p.skin);
    if (matByName.mat_drum_brass) matByName.mat_drum_brass.color.set(p.brass);
    if (matByName.mat_drum_iron) matByName.mat_drum_iron.color.set(p.iron);
    if (matByName.mat_drum_felt) matByName.mat_drum_felt.color.set(p.felt);
    if (matByName.mat_drum_glow) {
      matByName.mat_drum_glow.color.set(g);
      setDayEmissive(matByName.mat_drum_glow, g, 0.16);
      setNightEmissive(matByName.mat_drum_glow, g, 1.45);
    }
  });

  // ---- 1. Stage Cradle Stand (A-Frame Legs, Feet, Ferrules, Stretchers, Trunnion Clamps) ----
  const footGeo = makeLatheProfile([
    [0, 0], [0.036, 0], [0.038, 0.014], [0.028, L.footH], [0, L.footH]
  ], lodSeg(12, 8));
  const ferruleGeo = makeLatheProfile([
    [0, 0], [0.027, 0], [0.025, 0.048], [0, 0.048]
  ], lodSeg(12, 8));
  const yokeBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.054, 0.095, 0.082, 0.012, 2, 2.4));
  const knobGeo = makeLatheProfile([
    [0, 0], [0.014, 0], [0.014, 0.022], [0.028, 0.026], [0.030, 0.048], [0.024, 0.054], [0, 0.054]
  ], lodSeg(12, 8));

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const topPos = [sx * L.cradleHalfW, L.drumCenterY - 0.022, 0];

    for (const sz of [-1, 1]) {
      const fb = sz > 0 ? 'f' : 'b';
      const footX = sx * L.footSpreadX;
      const footZ = sz * L.footSpreadZ;

      const foot = markNamedPart(makeMesh(`stand_foot_${side}_${fb}`, footGeo, matIron));
      foot.position.set(footX, 0, footZ);
      const ferrule = makeMesh(`stand_ferrule_${side}_${fb}`, ferruleGeo, matBrass);
      ferrule.position.set(footX, L.footH - 0.004, footZ);
      animGroup.add(foot, ferrule);

      makeStrutBetween(
        `stand_leg_${side}_${fb}`,
        [footX, L.footH + 0.01, footZ],
        topPos,
        [0.022, 0.019],
        matStand,
        { parent: animGroup, embed: 0.018, radialSeg: lodSeg(10, 6) }
      );
    }

    const tTie = (L.stretcherY - L.footH) / (L.drumCenterY - 0.022 - L.footH);
    const tieX = sx * (L.footSpreadX + (L.cradleHalfW - L.footSpreadX) * tTie);
    const tieZ = L.footSpreadZ * (1 - tTie);
    makeStrutBetween(
      `stand_side_tie_${side}`,
      [tieX, L.stretcherY, -tieZ],
      [tieX, L.stretcherY, tieZ],
      0.016,
      matStand,
      { parent: animGroup, embed: 0.016, radialSeg: lodSeg(8, 6) }
    );

    const yokeBlock = markNamedPart(makeMesh(`stand_trunnion_housing_${side}`, yokeBlockGeo, matIron));
    yokeBlock.position.set(sx * L.cradleHalfW, L.drumCenterY, 0);
    animGroup.add(yokeBlock);

    const clampKnob = makeMesh(`stand_tension_knob_${side}`, knobGeo, matBrass);
    clampKnob.position.set(sx * (L.cradleHalfW + 0.022), L.drumCenterY, 0);
    clampKnob.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    animGroup.add(clampKnob);

    const padCap = makeMesh(`stand_trunnion_pad_${side}`, makeRoundedBox(0.016, 0.064, 0.064, 0.005, 1, 2.5), matFelt);
    padCap.position.set(sx * (L.cradleHalfW - 0.026), L.drumCenterY, 0);
    animGroup.add(padCap);
  }

  const tCross = (L.stretcherY - L.footH) / (L.drumCenterY - 0.022 - L.footH);
  const crossX = L.footSpreadX + (L.cradleHalfW - L.footSpreadX) * tCross;
  makeStrutBetween(
    'stand_center_stretcher',
    [-crossX, L.stretcherY, 0],
    [crossX, L.stretcherY, 0],
    0.020,
    matStand,
    { parent: animGroup, embed: 0.018, radialSeg: lodSeg(10, 6) }
  );

  const badgePlate = makeMesh('stand_stretcher_badge', bakeConvexEdgeHighlight(makeRoundedBox(0.14, 0.044, 0.044, 0.008, 2, 2.5)), matBrass);
  badgePlate.position.set(0, L.stretcherY, 0);
  animGroup.add(badgePlate);

  footGeo.dispose();
  ferruleGeo.dispose();
  yokeBlockGeo.dispose();
  knobGeo.dispose();

  // ---- 2. Articulated Ring Drum Pivot (Zeroed Rest Pose) ----
  const drumTiltPivot = markNamedPart(mountPivotAtLocal('drum_tilt_pivot', animGroup, [0, L.drumCenterY, 0], {
    role: 'drum_tilt',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-45, 35] },
    defaultOpenRatio: tiltAmount
  }));
  const tiltRad = -tiltAmount * 0.52;
  const drumTiltOff = makeOffsetGroup(drumTiltPivot, 'drum_tilt_offset', { rot: [tiltRad, 0, 0] });

  // Watertight ring shell via closed cross-section LatheProfile
  const halfD = L.drumD * 0.5;
  const shellSeg = lodSeg(32, 18);
  const shellGeo = makeLatheProfile([
    [L.rInner, -halfD + 0.008],
    [L.rInner + 0.006, -halfD],
    [L.rDrum - 0.006, -halfD],
    [L.rDrum, -halfD + 0.010],
    [L.rDrum + 0.004, 0],
    [L.rDrum, halfD - 0.010],
    [L.rDrum - 0.006, halfD],
    [L.rInner + 0.006, halfD],
    [L.rInner, halfD - 0.008],
    [L.rInner, -halfD + 0.008]
  ], shellSeg);
  const drumShell = markNamedPart(makeMesh('ring_drum_shell', shellGeo, matShell));
  drumShell.rotation.x = Math.PI * 0.5;
  drumTiltOff.add(drumShell);
  shellGeo.dispose();

  // Front & Rear Brass Bezel Hoops
  const hoopGeo = makeLatheProfile([
    [L.rInner + 0.002, -0.010],
    [L.rDrum + 0.008, -0.010],
    [L.rDrum + 0.010, 0.006],
    [L.rInner + 0.004, 0.010],
    [L.rInner + 0.002, -0.010]
  ], shellSeg);
  for (const [tag, sz] of [['front', 1], ['rear', -1]]) {
    const hoop = markNamedPart(makeMesh(`ring_drum_hoop_${tag}`, hoopGeo, matBrass));
    hoop.rotation.x = Math.PI * 0.5;
    hoop.position.set(0, 0, sz * (halfD - 0.004));
    drumTiltOff.add(hoop);
  }
  hoopGeo.dispose();

  // Front & Rear Taut Drumheads
  const headThick = 0.012;
  const headGeo = makeLatheProfile([
    [0, -headThick * 0.5],
    [L.rInner + 0.008, -headThick * 0.5],
    [L.rInner + 0.008, headThick * 0.5],
    [0, headThick * 0.5]
  ], shellSeg);
  const frontHead = markNamedPart(makeMesh('ring_drum_head_front', headGeo, matSkin));
  frontHead.rotation.x = Math.PI * 0.5;
  frontHead.position.set(0, 0, halfD - L.headRecess);
  drumTiltOff.add(frontHead);

  const rearHead = markNamedPart(makeMesh('ring_drum_head_rear', headGeo, matSkin));
  rearHead.rotation.x = Math.PI * 0.5;
  rearHead.position.set(0, 0, -(halfD - L.headRecess));
  drumTiltOff.add(rearHead);
  headGeo.dispose();

  // Front Painted Sunburst Ring Decal (512px circular decal strictly inside flat drumhead)
  const matFrontDecal = makeCanvasDecal('mat_drum_front_decal', (ctx2d, w, h) => {
    const cx = w * 0.5, cy = h * 0.5, rMax = w * 0.46;
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = '#7A282E';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.90, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#C9963A';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.72, 0, Math.PI * 2);
    ctx2d.stroke();

    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      ctx2d.strokeStyle = i % 2 === 0 ? '#9B2D35' : '#C9963A';
      ctx2d.lineWidth = i % 2 === 0 ? 7 : 4;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a) * rMax * 0.34, cy + Math.sin(a) * rMax * 0.34);
      ctx2d.lineTo(cx + Math.cos(a) * rMax * 0.66, cy + Math.sin(a) * rMax * 0.66);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#B83842';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.24, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#E6B84C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.11, 0, Math.PI * 2);
    ctx2d.fill();
  }, { size: 512, clipCircle: true, roughness: 0.76, metalness: 0.08 });

  const decalDiam = L.rInner * 1.72;
  mountSurfaceDecal('ring_drum_front_motif', frontHead, matFrontDecal, [decalDiam, decalDiam], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.0045,
    parent: drumTiltOff
  });

  // Back 3/4 Rich Detail: Rear Crossed Tension Cords & Center Grip Ring
  const rearCordZ = -(halfD - L.headRecess + 0.008);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI + Math.PI * 0.125;
    const x0 = Math.cos(a) * (L.rInner * 0.94);
    const y0 = Math.sin(a) * (L.rInner * 0.94);
    makeStrutBetween(
      `drum_rear_cord_${i + 1}`,
      [x0, y0, rearCordZ],
      [-x0, -y0, rearCordZ],
      0.0055,
      matStand,
      { parent: drumTiltOff, embed: 0.006, radialSeg: 6 }
    );
  }
  const rearRing = makeMesh('drum_rear_grip_ring', new THREE.TorusGeometry(0.052, 0.011, 8, 16), matBrass);
  rearRing.position.set(0, 0, rearCordZ - 0.008);
  drumTiltOff.add(rearRing);

  // Side Trunnion Mount Plates & Axle Pins Bridging Drum Shell to Cradle Arms
  const trunnionPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022, 0.072, 0.086, 0.006, 1, 2.5));
  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const plate = makeMesh(`drum_trunnion_plate_${side}`, trunnionPlateGeo, matBrass);
    plate.position.set(sx * (L.rDrum + 0.002), 0, 0);
    drumTiltOff.add(plate);

    makeStrutBetween(
      `drum_trunnion_axle_${side}`,
      [sx * (L.rDrum - 0.012), 0, 0],
      [sx * (L.cradleHalfW + 0.010), 0, 0],
      0.014,
      matIron,
      { parent: drumTiltOff, embed: 0.012, radialSeg: 8 }
    );
  }
  trunnionPlateGeo.dispose();

  // ---- 3. Perimeter Brass Jingles, Tension Lugs & Night Tempo Gems ----
  const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.032, 0.026, L.drumD * 0.62, 0.006, 1, 2.5));
  const jingleGeo = new THREE.CylinderGeometry(L.rJingle, L.rJingle, 0.005, lodSeg(10, 8));
  const pinGeo = new THREE.CylinderGeometry(0.004, 0.004, 0.042, 6);
  const gemGeo = new THREE.SphereGeometry(0.010, 8, 6);

  for (let i = 0; i < L.jingleCount; i++) {
    const ang = ((i + 0.5) / L.jingleCount) * Math.PI * 2;
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);

    const lug = makeMesh(`drum_lug_${i + 1}`, lugGeo, matBrass);
    lug.position.set(ca * (L.rDrum + 0.006), sa * (L.rDrum + 0.006), 0);
    lug.rotation.z = ang;
    drumTiltOff.add(lug);

    const jDist = L.rDrum + 0.022;
    const pin = makeMesh(`drum_jingle_pin_${i + 1}`, pinGeo, matIron);
    pin.position.set(ca * jDist, sa * jDist, 0);
    pin.rotation.z = ang + Math.PI * 0.5;
    drumTiltOff.add(pin);

    for (const [jIdx, jOff] of [[1, -0.006], [2, 0.006]]) {
      const disc = makeMesh(`drum_jingle_${i + 1}_${jIdx}`, jingleGeo, matBrass);
      disc.position.set(ca * jDist - sa * jOff, sa * jDist + ca * jOff, 0);
      disc.rotation.z = ang + Math.PI * 0.5;
      drumTiltOff.add(disc);
    }

    if (i % 2 === 0) {
      const gem = makeMesh(`drum_tempo_gem_${i + 1}`, gemGeo, matGlow, false);
      gem.position.set(ca * (L.rDrum + 0.012), sa * (L.rDrum + 0.012), halfD - 0.012);
      drumTiltOff.add(gem);
    }
  }
  lugGeo.dispose();
  jingleGeo.dispose();
  pinGeo.dispose();
  gemGeo.dispose();

  // ---- 4. Optional Asymmetric Side Mallet Rack & Twin Felt Mallets ----
  if (hasMalletRack) {
    const rackY = 0.46;
    const tRack = (rackY - L.footH) / (L.drumCenterY - 0.022 - L.footH);
    const legX = -(L.footSpreadX + (L.cradleHalfW - L.footSpreadX) * tRack);
    const legZ = L.footSpreadZ * (1 - tRack);

    const clampRing = markNamedPart(makeMesh('mallet_rack_clamp', makeRoundedBox(0.056, 0.044, 0.056, 0.008, 1, 2.5), matIron));
    clampRing.position.set(legX, rackY, legZ);
    animGroup.add(clampRing);

    const cupX = legX - 0.068;
    const cupZ = legZ + 0.018;
    makeStrutBetween('mallet_rack_arm', [legX, rackY, legZ], [cupX, rackY, cupZ], 0.010, matBrass, { parent: animGroup, embed: 0.012, radialSeg: 8 });

    const holsterGeo = makeLatheProfile([
      [0, -0.075], [0.026, -0.075], [0.032, 0.055], [0.026, 0.055], [0.020, -0.065], [0, -0.065]
    ], lodSeg(12, 8));
    const holster = markNamedPart(makeMesh('mallet_rack_holster', holsterGeo, matBrass));
    holster.position.set(cupX, rackY - 0.01, cupZ);
    animGroup.add(holster);
    holsterGeo.dispose();

    const feltGeo = makeSmoothBlob(L.rMalletHead, { wSeg: 10, hSeg: 8, amp: 0.04, freq: 2.5, scaleY: 0.92, seed: 11 });
    const shaftGeo = makeTaperedTube([[0, -0.06, 0], [0, 0.24, 0]], [0.006, 0.0085], 8, 8);
    for (const [mIdx, dx, dz, rz, rx] of [[1, -0.008, -0.006, 0.08, -0.04], [2, 0.009, 0.007, -0.06, 0.06]]) {
      const mGroup = new THREE.Group();
      mGroup.name = `stage_mallet_${mIdx}`;
      mGroup.position.set(cupX + dx, rackY + 0.01, cupZ + dz);
      mGroup.rotation.set(rx, 0, rz);
      const shaft = makeMesh(`mallet_shaft_${mIdx}`, shaftGeo, matStand);
      const head = makeMesh(`mallet_head_${mIdx}`, feltGeo, matFelt);
      head.position.set(0, 0.245, 0);
      mGroup.add(shaft, head);
      animGroup.add(mGroup);
    }
    feltGeo.dispose();
    shaftGeo.dispose();
  }

  // ---- 5. Sockets & Analytical Colliders ----
  addSocket('top_stack', drumTiltOff, [0, L.rDrum + 0.012, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', drumTiltOff, [0, 0, halfD - L.headRecess + 0.01], [0, 0, 0], {
    accepts: ['vfx_impact', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_stage_ring_drum',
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