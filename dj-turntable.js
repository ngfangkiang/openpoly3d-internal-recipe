// Asset: dj_turntable | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Direct-drive vinyl DJ turntable with spinning platter, S-tonearm, pitch fader, and hinged smoked dust cover.
// Rig: hinge_mechanism (lid_pivot + platter_pivot + tonearm_pivot + pitch_fader_pivot).

export const meta = {
  id: 'dj_turntable',
  name: 'DJ Turntable',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'openable_lid', 'rotary_platter', 'audio_equipment', 'customizable_colorway'],
  sceneTags: ['dj', 'turntable', 'vinyl', 'music', 'retro_tech', 'club', 'audio', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top center of dust cover or vinyl platter for stacking headphones or small props',
    interior_socket: 'Center spindle over the vinyl platter for mounting 45rpm adapters or slipmats',
    slot_1: 'Rear phono/power I/O bay for RCA audio patch cords or mixer links'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'club_obsidian',
      options: ['club_obsidian', 'silver_classic', 'gold_edition']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    deckWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.56,
      min: 0.48,
      max: 0.66,
      step: 0.02
    },
    hasDustCover: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.35,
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
      label: 'Club Obsidian Deck',
      values: { colorway: 'club_obsidian', accentColor: '', deckWidth: 0.56, hasDustCover: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Open-Top Silver',
      values: { colorway: 'silver_classic', accentColor: '', deckWidth: 0.48, hasDustCover: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Gold Edition Deck',
      values: { colorway: 'gold_edition', accentColor: '', deckWidth: 0.66, hasDustCover: true, openAmount: 0.75, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Afterhours Neon Booth',
      values: { colorway: 'club_obsidian', accentColor: '#00E5FF', deckWidth: 0.58, hasDustCover: true, openAmount: 0.60, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Battle Mode Silver Deck',
      values: { colorway: 'silver_classic', accentColor: '#FF3B6B', deckWidth: 0.62, hasDustCover: false, openAmount: 0.0, nightMode: true, scale: 1.0 }
    }
  },
  relatedAssets: [
    'dj_mixer_console',
    'studio_monitor_speaker',
    'vinyl_record_crate',
    'dj_over_ear_headphones'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeBeveledExtrude, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['club_obsidian', 'silver_classic', 'gold_edition'], 'club_obsidian');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const deckWidth = clamp(options.deckWidth, 0.48, 0.66, 0.56);
  const hasDustCover = options.hasDustCover !== undefined ? Boolean(options.hasDustCover) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, deckWidth, hasDustCover, openAmount, nightMode, scale: scaleVal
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
    club_obsidian:  { plinth: '#2A2F38', rubber: '#1C2027', metal: '#B8C4D0', darkMetal: '#3A414A', vinyl: '#181B20', led: '#00E5FF', label: '#E04B5A', brass: '#D4A24C' },
    silver_classic: { plinth: '#B8C2CE', rubber: '#232830', metal: '#D6DEE8', darkMetal: '#444C57', vinyl: '#16191E', led: '#FF3B6B', label: '#FF9E2C', brass: '#D4A24C' },
    gold_edition:   { plinth: '#23262E', rubber: '#181A20', metal: '#D4A24C', darkMetal: '#3B3428', vinyl: '#17191E', led: '#FF9E2C', label: '#D4A24C', brass: '#E8BC5A' }
  };
  const pal = PALETTES[colorway] || PALETTES.club_obsidian;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const deckW = deckWidth * S;
  const deckD = 0.44 * S;
  const footH = 0.026 * S;
  const rFoot = 0.030 * S;
  const subBaseH = 0.030 * S;
  const plinthH = 0.056 * S;
  const deckTopY = footH + subBaseH + plinthH - 0.004 * S;
  const platterX = -deckW * 0.135;
  const platterZ = -0.006 * S;
  const rPlatter = Math.min(deckD * 0.415, deckW * 0.325);
  const platterH = 0.024 * S;
  const rVinyl = rPlatter * 0.91;
  const vinylH = 0.006 * S;
  const rLabel = rVinyl * 0.35;
  const rSpindle = 0.0065 * S;
  const spindleH = 0.022 * S;
  const armBaseX = deckW * 0.315;
  const armBaseZ = -deckD * 0.235;
  const rArmBase = 0.046 * S;
  const armPivotY = deckTopY + 0.036 * S;
  const faderX = deckW * 0.415;
  const faderZ = deckD * 0.135;
  const faderSlotLen = 0.125 * S;
  const lidHingeY = deckTopY;
  const lidHingeZ = -deckD * 0.5 + 0.008 * S;
  const coverH = 0.074 * S;
  const coverW = deckW - 0.012 * S;
  const coverD = deckD - 0.012 * S;
  const smoothness = roleProfile.smoothness || 2.45;

  const L = strictLayout({
    S, deckW, deckD, footH, rFoot, subBaseH, plinthH, deckTopY,
    platterX, platterZ, rPlatter, platterH, rVinyl, vinylH, rLabel,
    rSpindle, spindleH, armBaseX, armBaseZ, rArmBase, armPivotY,
    faderX, faderZ, faderSlotLen, lidHingeY, lidHingeZ,
    coverH, coverW, coverD, smoothness, hasDustCover, openAmount
  });

  const matPlinth = makeMat('mat_deck_plinth', 'primary_surface', {
    color: pal.plinth,
    roughness: colorway === 'silver_classic' ? 0.34 : 0.44,
    metalness: colorway === 'silver_classic' ? 0.48 : 0.34,
    hdrMetalness: colorway === 'silver_classic' ? 0.82 : 0.58,
    microTexture: true,
    microKind: 'metal',
    normalScale: 0.14
  });
  const matRubber = makeMat('mat_deck_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.86,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber',
    normalScale: 0.28
  });
  const matMetal = makeMat('mat_deck_metal', 'metal_hardware', {
    color: pal.metal,
    roughness: 0.24,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal',
    normalScale: 0.10
  });
  const matDarkMetal = makeMat('mat_deck_dark_metal', 'metal_hardware', {
    color: pal.darkMetal,
    roughness: 0.34,
    metalness: 0.52,
    hdrMetalness: 0.84
  });
  const matBrass = makeMat('mat_deck_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.25,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matVinyl = makeMat('mat_deck_vinyl', 'secondary_trim', {
    color: pal.vinyl,
    roughness: 0.26,
    metalness: 0.08,
    clearcoat: 0.35,
    clearcoatRoughness: 0.22
  });
  const matGlass = makeMat('mat_deck_cover_glass', 'glass_clear', {
    color: '#A8B8C8',
    roughness: 0.10,
    metalness: 0.08,
    transparent: true,
    opacity: 0.28,
    side: THREE.FrontSide,
    depthWrite: false
  });
  const matLed = makeMat('mat_deck_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.65 : 0.28,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matRcaRed = makeMat('mat_rca_red', 'cloth_accent', { color: '#C93B4B', roughness: 0.42, metalness: 0.06 });
  const matRcaWhite = makeMat('mat_rca_white', 'cloth_accent', { color: '#E8EEF4', roughness: 0.42, metalness: 0.06 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.club_obsidian;
    const lHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_deck_plinth) matByName.mat_deck_plinth.color.set(p.plinth);
    if (matByName.mat_deck_rubber) matByName.mat_deck_rubber.color.set(p.rubber);
    if (matByName.mat_deck_metal) matByName.mat_deck_metal.color.set(p.metal);
    if (matByName.mat_deck_dark_metal) matByName.mat_deck_dark_metal.color.set(p.darkMetal);
    if (matByName.mat_deck_brass) matByName.mat_deck_brass.color.set(p.brass);
    if (matByName.mat_deck_led) {
      matByName.mat_deck_led.color.set(lHex);
      setDayEmissive(matByName.mat_deck_led, lHex, 0.28);
      setNightEmissive(matByName.mat_deck_led, lHex, 1.65);
    }
  });

  // 1. Primary Chassis: Shock-Absorbing Feet + Rubber Isolation Base + Chamfered Top Plinth
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.86, 0],
    [L.rFoot, L.footH * 0.28],
    [L.rFoot * 0.94, L.footH * 0.72],
    [L.rFoot * 0.78, L.footH + 0.008 * S],
    [0, L.footH + 0.008 * S]
  ], lodSeg(16, 10));
  const footRingGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 1.03, 0],
    [L.rFoot * 1.03, L.footH * 0.24],
    [0, L.footH * 0.24]
  ], lodSeg(16, 10));

  for (const [fxIdx, sx] of [-1, 1].entries()) {
    for (const [fzIdx, sz] of [-1, 1].entries()) {
      const fx = sx * (L.deckW * 0.5 - 0.056 * S);
      const fz = sz * (L.deckD * 0.5 - 0.056 * S);
      const foot = makeMesh(`deck_foot_${fxIdx}_${fzIdx}`, footGeo, matRubber);
      foot.position.set(fx, 0, fz);
      animGroup.add(foot);

      const footRing = makeMesh(`deck_foot_ring_${fxIdx}_${fzIdx}`, footRingGeo, matMetal);
      footRing.position.set(fx, L.footH * 0.34, fz);
      animGroup.add(footRing);
    }
  }
  footGeo.dispose();
  footRingGeo.dispose();

  const subBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.deckW - 0.022 * S, L.subBaseH, L.deckD - 0.022 * S, 0.012 * S, 2, L.smoothness, 1.02
  ));
  const subBaseMesh = markNamedPart(makeMesh('deck_isolation_base', subBaseGeo, matRubber));
  subBaseMesh.position.set(0, L.footH + L.subBaseH * 0.5, 0);
  animGroup.add(subBaseMesh);
  subBaseGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.deckW, L.plinthH, L.deckD, 0.014 * S, 2, L.smoothness
  ));
  const plinthMesh = markNamedPart(makeMesh('deck_top_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.footH + L.subBaseH + L.plinthH * 0.5 - 0.004 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // Recessed Platter Well Collar
  const wellCollarGeo = makeLatheProfile([
    [0, 0],
    [L.rPlatter + 0.014 * S, 0],
    [L.rPlatter + 0.010 * S, 0.006 * S],
    [0, 0.006 * S]
  ], lodSeg(32, 18));
  const wellCollar = makeMesh('platter_well_collar', wellCollarGeo, matDarkMetal);
  wellCollar.position.set(L.platterX, L.deckTopY - 0.002 * S, L.platterZ);
  animGroup.add(wellCollar);
  wellCollarGeo.dispose();

  // 2. Rotary Platter & Vinyl Record Assembly (platter_pivot)
  const platterPivot = markNamedPart(mountPivotAtLocal('platter_pivot', animGroup, [L.platterX, L.deckTopY + 0.002 * S, L.platterZ], {
    role: 'rotor_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 33.3, spinAxis: 'y' }
  }));

  const platterGeo = makeLatheProfile([
    [0, 0],
    [L.rPlatter, 0],
    [L.rPlatter, 0.0045 * S],
    [L.rPlatter * 0.945, L.platterH - 0.0025 * S],
    [L.rPlatter * 0.935, L.platterH],
    [0, L.platterH]
  ], lodSeg(36, 20));
  const platterMesh = markNamedPart(makeMesh('turntable_platter', platterGeo, matMetal));
  platterPivot.add(platterMesh);
  platterGeo.dispose();

  // Strobe Dot Accent Band around sloped platter rim
  const strobeBandGeo = makeLatheProfile([
    [L.rPlatter * 0.976, 0.006 * S],
    [L.rPlatter * 0.986, 0.008 * S],
    [L.rPlatter * 0.974, 0.014 * S],
    [L.rPlatter * 0.964, 0.016 * S]
  ], lodSeg(32, 18));
  const strobeBand = makeMesh('platter_strobe_band', strobeBandGeo, matDarkMetal);
  platterPivot.add(strobeBand);
  strobeBandGeo.dispose();

  // Slipmat + 12-inch Vinyl LP
  const slipmatGeo = makeLatheProfile([
    [0, 0],
    [L.rPlatter * 0.925, 0],
    [L.rPlatter * 0.925, 0.003 * S],
    [0, 0.003 * S]
  ], lodSeg(32, 18));
  const slipmatMesh = makeMesh('platter_slipmat', slipmatGeo, matRubber);
  slipmatMesh.position.set(0, L.platterH - 0.0005 * S, 0);
  platterPivot.add(slipmatMesh);
  slipmatGeo.dispose();

  const vinylGeo = makeLatheProfile([
    [0, 0],
    [L.rVinyl, 0],
    [L.rVinyl, L.vinylH * 0.65],
    [L.rVinyl * 0.988, L.vinylH],
    [0, L.vinylH]
  ], lodSeg(36, 20));
  const vinylMesh = markNamedPart(makeMesh('vinyl_record_disc', vinylGeo, matVinyl));
  vinylMesh.position.set(0, L.platterH + 0.002 * S, 0);
  platterPivot.add(vinylMesh);
  vinylGeo.dispose();

  // Subtle Concentric Vinyl Groove Rings
  for (const [gIdx, gFrac] of [0.82, 0.66, 0.48].entries()) {
    const grooveRing = makeMesh(
      `vinyl_groove_ring_${gIdx}`,
      new THREE.TorusGeometry(L.rVinyl * gFrac, 0.0014 * S, 6, lodSeg(32, 18)),
      matDarkMetal,
      false
    );
    grooveRing.rotation.x = Math.PI / 2;
    grooveRing.position.set(0, L.platterH + L.vinylH + 0.0018 * S, 0);
    platterPivot.add(grooveRing);
  }

  // Circular Vinyl Record Label Decal
  const matVinylLabel = makeCanvasDecal('mat_vinyl_label_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rad = w * 0.48;
    ctx2d.fillStyle = pal.label;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#181B20';
    ctx2d.fillRect(0, cy - h * 0.14, w, h * 0.28);

    ctx2d.strokeStyle = '#FFF6E5';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rad * 0.86, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SIDE A', cx, cy - 42, w * 0.65);
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.fillText('33 RPM STEREO', cx, cy + 56, w * 0.70);

    ctx2d.fillStyle = '#B8C4D0';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, w * 0.09, 0, Math.PI * 2);
    ctx2d.fill();
  }, { width: 256, height: 256, roughness: 0.52, metalness: 0.06, clipCircle: true });

  mountSurfaceDecal('vinyl_center_label', vinylMesh, matVinylLabel, [L.rLabel * 1.92, L.rLabel * 1.92], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0022 * S,
    parent: platterPivot
  });

  // Machined Chrome Center Spindle
  const spindleGeo = makeLatheProfile([
    [0, 0],
    [L.rSpindle * 1.45, 0],
    [L.rSpindle * 1.45, 0.004 * S],
    [L.rSpindle, 0.006 * S],
    [L.rSpindle * 0.92, L.spindleH - 0.004 * S],
    [L.rSpindle * 0.45, L.spindleH],
    [0, L.spindleH]
  ], lodSeg(14, 10));
  const spindleMesh = markNamedPart(makeMesh('platter_spindle', spindleGeo, matMetal));
  spindleMesh.position.set(0, L.platterH + L.vinylH + 0.001 * S, 0);
  platterPivot.add(spindleMesh);
  spindleGeo.dispose();

  // 3. Tonearm Gimbal Base & Articulated S-Shaped Tonearm (tonearm_pivot)
  const armBaseGeo = makeLatheProfile([
    [0, 0],
    [L.rArmBase, 0],
    [L.rArmBase, 0.009 * S],
    [L.rArmBase * 0.84, 0.015 * S],
    [L.rArmBase * 0.80, 0.022 * S],
    [0, 0.022 * S]
  ], lodSeg(24, 14));
  const armBaseMesh = markNamedPart(makeMesh('tonearm_gimbal_base', armBaseGeo, matDarkMetal));
  armBaseMesh.position.set(L.armBaseX, L.deckTopY - 0.003 * S, L.armBaseZ);
  animGroup.add(armBaseMesh);
  armBaseGeo.dispose();

  const antiSkateGeo = makeLatheProfile([
    [0, 0],
    [0.015 * S, 0],
    [0.015 * S, 0.016 * S],
    [0.013 * S, 0.018 * S],
    [0, 0.018 * S]
  ], lodSeg(14, 10));
  const antiSkateKnob = makeMesh('tonearm_antiskate_dial', antiSkateGeo, matMetal);
  antiSkateKnob.position.set(L.armBaseX + L.rArmBase * 0.62, L.deckTopY + 0.012 * S, L.armBaseZ + L.rArmBase * 0.36);
  animGroup.add(antiSkateKnob);
  antiSkateGeo.dispose();

  // Tonearm Rest Post & Clip (Stationary on Plinth)
  const restX = L.armBaseX - 0.010 * S;
  const restZ = L.armBaseZ + 0.088 * S;
  makeStrutBetween('tonearm_rest_post', [restX, L.deckTopY - 0.004 * S, restZ], [restX, L.armPivotY - 0.006 * S, restZ], 0.0055 * S, matDarkMetal, { parent: animGroup });
  const restClipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.012 * S, 0.014 * S, 0.003 * S, 1, 2.4));
  const restClip = makeMesh('tonearm_rest_clip', restClipGeo, matRubber);
  restClip.position.set(restX, L.armPivotY - 0.005 * S, restZ);
  animGroup.add(restClip);
  restClipGeo.dispose();

  // Tonearm Pivot (Zeroed Rest Pose; preview play angle via makeOffsetGroup)
  const tonearmPivot = markNamedPart(mountPivotAtLocal('tonearm_pivot', animGroup, [L.armBaseX, L.armPivotY, L.armBaseZ], {
    role: 'arm_yaw',
    kind: 'rigid_pivot',
    order: 'YXZ',
    axes: ['y'],
    limitsDeg: { y: [-34, 4] }
  }));
  const armPlayYaw = -L.openAmount * 0.36;
  const tonearmOffset = makeOffsetGroup(tonearmPivot, 'tonearm_play_offset', { rot: [0, armPlayYaw, 0] });

  // Gimbal Yoke Arch
  const gimbalYokeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.028 * S, 0.028 * S, 0.006 * S, 1, 2.4));
  const gimbalYoke = makeMesh('tonearm_gimbal_yoke', gimbalYokeGeo, matMetal);
  gimbalYoke.position.set(0, -0.004 * S, 0);
  tonearmOffset.add(gimbalYoke);
  gimbalYokeGeo.dispose();

  // Counterweight Cylinder (Rear -Z)
  const cwGeo = makeLatheProfile([
    [0, 0],
    [0.017 * S, 0],
    [0.018 * S, 0.006 * S],
    [0.018 * S, 0.026 * S],
    [0.015 * S, 0.030 * S],
    [0, 0.030 * S]
  ], lodSeg(16, 10));
  const cwMesh = markNamedPart(makeMesh('tonearm_counterweight', cwGeo, matDarkMetal));
  cwMesh.rotation.x = -Math.PI / 2;
  cwMesh.position.set(0, 0, -0.028 * S);
  tonearmOffset.add(cwMesh);
  cwGeo.dispose();

  // Iconic S-Shaped Tonearm Wand
  const armPoints = [
    [0, 0, -0.048 * S],
    [0, 0, 0.020 * S],
    [0.006 * S, 0, 0.072 * S],
    [-0.004 * S, 0, 0.125 * S],
    [-0.024 * S, -0.002 * S, 0.168 * S],
    [-0.038 * S, -0.004 * S, 0.194 * S]
  ];
  const armGeo = makeTaperedTube(armPoints, 0.0048 * S, lodSeg(20, 12), lodSeg(10, 6), { capEnds: true });
  const armMesh = markNamedPart(makeMesh('tonearm_s_wand', armGeo, matMetal));
  tonearmOffset.add(armMesh);
  armGeo.dispose();

  // Sculpted Headshell + Cartridge + Finger Lift
  const headshellGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.012 * S, 0.046 * S, 0.003 * S, 1, 2.4));
  const headshell = markNamedPart(makeMesh('tonearm_headshell', headshellGeo, matDarkMetal));
  headshell.position.set(-0.044 * S, -0.004 * S, 0.214 * S);
  headshell.rotation.y = -0.34;
  tonearmOffset.add(headshell);
  headshellGeo.dispose();

  const cartGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.011 * S, 0.026 * S, 0.002 * S, 1, 2.2));
  const cartMesh = makeMesh('tonearm_cartridge', cartGeo, matBrass);
  cartMesh.position.set(-0.045 * S, -0.011 * S, 0.218 * S);
  cartMesh.rotation.y = -0.34;
  tonearmOffset.add(cartMesh);
  cartGeo.dispose();

  makeStrutBetween(
    'tonearm_finger_lift',
    [-0.034 * S, -0.002 * S, 0.212 * S],
    [-0.016 * S, 0.006 * S, 0.224 * S],
    0.0026 * S,
    matMetal,
    { parent: tonearmOffset }
  );

  // 4. Pitch Tempo Fader (Prismatic Slide: pitch_fader_pivot)
  const faderWellGeo = makeRecessedPanel(0.036 * S, 0.014 * S, L.faderSlotLen, 0.007 * S, 0.009 * S, 0.0025 * S, { upAxis: '+y' });
  const faderWell = markNamedPart(makeMesh('pitch_fader_well', faderWellGeo, matDarkMetal));
  faderWell.position.set(L.faderX, L.deckTopY - 0.002 * S, L.faderZ);
  animGroup.add(faderWell);
  faderWellGeo.dispose();

  const pitchFaderPivot = markNamedPart(mountPivotAtLocal('pitch_fader_pivot', animGroup, [L.faderX, L.deckTopY + 0.007 * S, L.faderZ], {
    role: 'fader_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [-0.042 * S, 0.042 * S] },
    defaultOpenRatio: 0.5
  }));
  const faderOffset = makeOffsetGroup(pitchFaderPivot, 'pitch_fader_offset', { pos: [0, 0, (L.openAmount - 0.35) * 0.032 * S] });

  const faderCapGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.012 * S, -0.016 * S], [0.012 * S, -0.016 * S], [0.012 * S, 0.016 * S], [-0.012 * S, 0.016 * S]],
    0.014 * S, 0.003 * S, { axis: 'y', cornerRadius: 0.003 * S, bevelSegments: 1 }
  ));
  const faderCap = markNamedPart(makeMesh('pitch_fader_cap', faderCapGeo, matMetal));
  faderCap.position.set(0, 0.005 * S, 0);
  faderOffset.add(faderCap);
  faderCapGeo.dispose();

  const faderNotchGeo = makeRoundedBox(0.022 * S, 0.004 * S, 0.004 * S, 0.001 * S, 1, 2.2);
  const faderNotch = makeMesh('pitch_fader_notch', faderNotchGeo, matRubber);
  faderNotch.position.set(0, 0.013 * S, 0);
  faderOffset.add(faderNotch);
  faderNotchGeo.dispose();

  const pitchLedGeo = makeRoundedBox(0.008 * S, 0.005 * S, 0.008 * S, 0.002 * S, 1, 2.2);
  const pitchLed = makeMesh('pitch_quartz_led', pitchLedGeo, matLed, false);
  pitchLed.position.set(L.faderX - 0.026 * S, L.deckTopY + 0.0025 * S, L.faderZ);
  animGroup.add(pitchLed);
  pitchLedGeo.dispose();

  // Pitch Scale Decal next to Fader
  const matPitchDecal = makeCanvasDecal('mat_pitch_scale_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#D8E2EC';
    ctx2d.strokeStyle = '#D8E2EC';
    ctx2d.lineWidth = 3;
    for (let i = 0; i <= 8; i++) {
      const y = 20 + (h - 40) * (i / 8);
      const len = i === 4 ? 34 : (i % 2 === 0 ? 24 : 14);
      ctx2d.beginPath();
      ctx2d.moveTo(w - 10, y);
      ctx2d.lineTo(w - 10 - len, y);
      ctx2d.stroke();
    }
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('-8', 8, 28, w * 0.45);
    ctx2d.fillText('0', 14, h * 0.5 + 7, w * 0.45);
    ctx2d.fillText('+8', 6, h - 14, w * 0.45);
  }, { width: 128, height: 256, roughness: 0.40, metalness: 0.10 });

  mountSurfaceDecal('pitch_scale_marking', plinthMesh, matPitchDecal, [0.036 * S, L.faderSlotLen * 0.92], {
    face: '+y',
    offsetUV: [L.faderX - 0.038 * S, -L.faderZ],
    surfaceOffset: 0.0025 * S,
    parent: animGroup
  });

  // 5. Front-Left Tactile Controls (Start/Stop, 33/45 RPM, Strobe Tower) & Rear-Left 45 Adapter
  const startX = -L.deckW * 0.39;
  const startZ = L.deckD * 0.35;
  const startBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.016 * S, 0.044 * S, 0.004 * S, 1, 2.4));
  const startBtn = markNamedPart(makeMesh('deck_start_stop_btn', startBtnGeo, matMetal));
  startBtn.position.set(startX, L.deckTopY + 0.006 * S, startZ);
  animGroup.add(startBtn);
  startBtnGeo.dispose();

  const startLedGeo = makeRoundedBox(0.036 * S, 0.004 * S, 0.006 * S, 0.0015 * S, 1, 2.0);
  const startLed = makeMesh('deck_start_led', startLedGeo, matLed, false);
  startLed.position.set(startX, L.deckTopY + 0.015 * S, startZ - 0.010 * S);
  animGroup.add(startLed);
  startLedGeo.dispose();

  const rpmBtnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.012 * S, 0.016 * S, 0.003 * S, 1, 2.2));
  for (const [rIdx, rx] of [-0.016 * S, 0.016 * S].entries()) {
    const rpmBtn = makeMesh(`deck_rpm_btn_${rIdx === 0 ? '33' : '45'}`, rpmBtnGeo, matDarkMetal);
    rpmBtn.position.set(startX + rx, L.deckTopY + 0.005 * S, startZ - 0.038 * S);
    animGroup.add(rpmBtn);
  }
  rpmBtnGeo.dispose();

  // Strobe Illuminator Tower + Power Switch
  const strobeX = -L.deckW * 0.405;
  const strobeZ = L.deckD * 0.21;
  const strobeTowerGeo = makeLatheProfile([
    [0, 0],
    [0.022 * S, 0],
    [0.020 * S, 0.020 * S],
    [0.014 * S, 0.026 * S],
    [0, 0.026 * S]
  ], lodSeg(16, 10));
  const strobeTower = markNamedPart(makeMesh('deck_strobe_tower', strobeTowerGeo, matDarkMetal));
  strobeTower.position.set(strobeX, L.deckTopY - 0.002 * S, strobeZ);
  animGroup.add(strobeTower);
  strobeTowerGeo.dispose();

  const strobeLensGeo = new THREE.SphereGeometry(0.0085 * S, 10, 8);
  const strobeLens = makeMesh('deck_strobe_lens', strobeLensGeo, matLed, false);
  strobeLens.position.set(strobeX + 0.014 * S, L.deckTopY + 0.016 * S, strobeZ - 0.008 * S);
  animGroup.add(strobeLens);
  strobeLensGeo.dispose();

  // Front-Right Popup Target Stylus Lamp
  const targetLampX = L.deckW * 0.19;
  const targetLampZ = L.deckD * 0.36;
  const lampPostGeo = makeLatheProfile([
    [0, 0],
    [0.013 * S, 0],
    [0.012 * S, 0.028 * S],
    [0.010 * S, 0.032 * S],
    [0, 0.032 * S]
  ], lodSeg(14, 10));
  const lampPost = markNamedPart(makeMesh('stylus_target_lamp', lampPostGeo, matMetal));
  lampPost.position.set(targetLampX, L.deckTopY - 0.002 * S, targetLampZ);
  animGroup.add(lampPost);
  lampPostGeo.dispose();

  const lampBulbGeo = new THREE.SphereGeometry(0.007 * S, 10, 8);
  const lampBulb = makeMesh('stylus_target_led', lampBulbGeo, matLed, false);
  lampBulb.position.set(targetLampX - 0.007 * S, L.deckTopY + 0.025 * S, targetLampZ - 0.006 * S);
  animGroup.add(lampBulb);
  lampBulbGeo.dispose();

  // Rear-Left Docked Brass 45 RPM Adapter Puck
  const adapterGeo = makeLatheProfile([
    [0, 0],
    [0.024 * S, 0],
    [0.024 * S, 0.009 * S],
    [0.020 * S, 0.011 * S],
    [0.009 * S, 0.011 * S],
    [0.009 * S, 0.004 * S],
    [0, 0.004 * S]
  ], lodSeg(18, 12));
  const adapterPuck = markNamedPart(makeMesh('deck_45rpm_adapter', adapterGeo, matBrass));
  adapterPuck.position.set(-L.deckW * 0.405, L.deckTopY - 0.002 * S, -L.deckD * 0.35);
  animGroup.add(adapterPuck);
  adapterGeo.dispose();

  // 6. Front & Back-3/4 Details: Brand Badge + Recessed Rear Phono/Power I/O Panel
  const matFrontBadge = makeCanvasDecal('mat_deck_front_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1B2028';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('DIRECT DRIVE 1200X', w * 0.5, h * 0.62, w - 24);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.35, transparent: false });

  mountSurfaceDecal('deck_front_badge', plinthMesh, matFrontBadge, [0.145 * S, 0.028 * S], {
    face: '+z',
    offsetUV: [-L.deckW * 0.14, 0],
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // Rear Recessed I/O Bay (-Z)
  const rearBayGeo = makeRecessedPanel(0.18 * S, 0.036 * S, 0.018 * S, 0.006 * S, 0.010 * S, 0.0025 * S, { upAxis: '-z' });
  const rearBay = markNamedPart(makeMesh('rear_io_bay', rearBayGeo, matDarkMetal));
  rearBay.position.set(-L.deckW * 0.12, L.footH + L.subBaseH + L.plinthH * 0.46, -L.deckD * 0.5 - 0.002 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const rcaJackGeo = makeLatheProfile([
    [0, 0],
    [0.0085 * S, 0],
    [0.0085 * S, 0.012 * S],
    [0.0055 * S, 0.015 * S],
    [0, 0.015 * S]
  ], lodSeg(12, 8));
  const rcaL = makeMesh('rear_rca_left', rcaJackGeo, matRcaWhite);
  rcaL.rotation.x = -Math.PI / 2;
  rcaL.position.set(-L.deckW * 0.12 - 0.048 * S, L.footH + L.subBaseH + L.plinthH * 0.46, -L.deckD * 0.5 - 0.004 * S);
  animGroup.add(rcaL);

  const rcaR = makeMesh('rear_rca_right', rcaJackGeo, matRcaRed);
  rcaR.rotation.x = -Math.PI / 2;
  rcaR.position.set(-L.deckW * 0.12 - 0.022 * S, L.footH + L.subBaseH + L.plinthH * 0.46, -L.deckD * 0.5 - 0.004 * S);
  animGroup.add(rcaR);

  const gndPost = makeMesh('rear_gnd_post', rcaJackGeo, matBrass);
  gndPost.rotation.x = -Math.PI / 2;
  gndPost.position.set(-L.deckW * 0.12 + 0.008 * S, L.footH + L.subBaseH + L.plinthH * 0.46, -L.deckD * 0.5 - 0.004 * S);
  animGroup.add(gndPost);
  rcaJackGeo.dispose();

  const iecSocketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.022 * S, 0.014 * S, 0.003 * S, 1, 2.2));
  const iecSocket = makeMesh('rear_power_iec', iecSocketGeo, matRubber);
  iecSocket.position.set(-L.deckW * 0.12 + 0.052 * S, L.footH + L.subBaseH + L.plinthH * 0.46, -L.deckD * 0.5 - 0.005 * S);
  animGroup.add(iecSocket);
  iecSocketGeo.dispose();

  const matRearSpec = makeCanvasDecal('mat_deck_rear_spec', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E232B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#7A8594';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#D8E2EC';
    ctx2d.font = 'bold 18px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('PHONO L/R · GND · AC IN', w * 0.5, h * 0.58, w - 20);
  }, { width: 256, height: 64, roughness: 0.42, metalness: 0.18, transparent: false });

  mountSurfaceDecal('deck_rear_spec_plate', plinthMesh, matRearSpec, [0.135 * S, 0.026 * S], {
    face: '-z',
    offsetUV: [L.deckW * 0.19, 0],
    surfaceOffset: 0.004 * S,
    parent: animGroup
  });

  // 7. Hinged Smoked Acrylic Dust Cover (lid_pivot, controlled by hasDustCover)
  let topStackHost = animGroup;
  let topStackPos = [L.platterX, L.deckTopY + L.platterH + L.vinylH + 0.008 * S, L.platterZ];

  if (L.hasDustCover) {
    const hingeBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.024 * S, 0.018 * S, 0.004 * S, 1, 2.4));
    for (const [hIdx, hx] of [-L.deckW * 0.30, L.deckW * 0.30].entries()) {
      const hingeBase = makeMesh(`rear_hinge_bracket_${hIdx === 0 ? 'l' : 'r'}`, hingeBaseGeo, matMetal);
      hingeBase.position.set(hx, L.lidHingeY - 0.008 * S, -L.deckD * 0.5 - 0.003 * S);
      animGroup.add(hingeBase);
    }
    hingeBaseGeo.dispose();

    const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
      role: 'lid_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-85, 0] },
      defaultOpenRatio: L.openAmount
    }));
    const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-L.openAmount * 1.18, 0, 0] });

    const coverGeo = makeRecessedPanel(L.coverW, L.coverH, L.coverD, 0.012 * S, L.coverH - 0.011 * S, 0.009 * S, { upAxis: '-y' });
    const coverMesh = markNamedPart(makeMesh('dust_cover_hood', coverGeo, matGlass, false));
    coverMesh.position.set(0, L.coverH * 0.5, L.coverD * 0.5 - 0.002 * S);
    lidOffset.add(coverMesh);
    coverGeo.dispose();

    const hingeLeafGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.022 * S, 0.010 * S, 0.003 * S, 1, 2.2));
    const bumperGeo = new THREE.SphereGeometry(0.006 * S, 8, 6);
    for (const [hIdx, hx] of [-L.deckW * 0.30, L.deckW * 0.30].entries()) {
      const leaf = makeMesh(`lid_hinge_leaf_${hIdx === 0 ? 'l' : 'r'}`, hingeLeafGeo, matMetal);
      leaf.position.set(hx, 0.012 * S, -0.002 * S);
      lidOffset.add(leaf);
    }
    for (const [bIdx, bx] of [-L.coverW * 0.42, L.coverW * 0.42].entries()) {
      const bumper = makeMesh(`lid_front_bumper_${bIdx === 0 ? 'l' : 'r'}`, bumperGeo, matRubber);
      bumper.position.set(bx, 0.003 * S, L.coverD - 0.010 * S);
      lidOffset.add(bumper);
    }
    hingeLeafGeo.dispose();
    bumperGeo.dispose();

    topStackHost = lidOffset;
    topStackPos = [0, L.coverH, L.coverD * 0.5 - 0.002 * S];
  }

  // 8. Standard Sockets & Analytical Collider
  addSocket('top_stack', topStackHost, topStackPos, [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', platterPivot, [0, L.platterH + L.vinylH + 0.006 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [-L.deckW * 0.12, L.footH + L.subBaseH + L.plinthH * 0.46, -L.deckD * 0.5 - 0.012 * S], [0, Math.PI, 0], {
    accepts: ['pipe_port', 'prop_small']
  });

  addAutoCollider([subBaseMesh, plinthMesh], {
    name: 'col_turntable_chassis',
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