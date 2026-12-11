// Asset: retro_pinball_table | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'retro_pinball_table',
  name: 'Retro Arcade Pinball Table',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.85,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_arcade', 'articulated_controls', 'customizable_colorway'],
  sceneTags: ['arcade', 'pinball', 'retro', 'game', 'neon', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Playfield center lane for pinball orb or bonus multiplier VFX',
    top_stack: 'Top of backbox cabinet for arcade trophies, plushies, or signage',
    slot_1: 'Front lockdown bar right corner for token cup or drink coaster'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'cosmic_neon',
      options: ['cosmic_neon', 'classic_cherry', 'cyber_gold']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cabinetWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.70,
      min: 0.62,
      max: 0.82,
      step: 0.04
    },
    hasTopperMarquee: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    bumperCount: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    flipperAction: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Cosmic Neon Hero',
      values: { colorway: 'cosmic_neon', accentColor: '', cabinetWidth: 0.70, hasTopperMarquee: true, bumperCount: 3, flipperAction: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Cherry Classic',
      values: { colorway: 'classic_cherry', accentColor: '', cabinetWidth: 0.62, hasTopperMarquee: false, bumperCount: 2, flipperAction: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Widebody Cyber Gold',
      values: { colorway: 'cyber_gold', accentColor: '', cabinetWidth: 0.82, hasTopperMarquee: true, bumperCount: 4, flipperAction: 0.7, nightMode: false }
    },
    night_or_state: {
      label: 'Midnight Arcade Glow',
      values: { colorway: 'cosmic_neon', accentColor: '#00E5FF', cabinetWidth: 0.74, hasTopperMarquee: true, bumperCount: 3, flipperAction: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Flat-Top Tournament Pro',
      values: { colorway: 'classic_cherry', accentColor: '#FF9E2C', cabinetWidth: 0.78, hasTopperMarquee: false, bumperCount: 4, flipperAction: 0.3, nightMode: false }
    }
  },
  relatedAssets: [
    'retro_arcade_cabinet',
    'arcade_token_dispenser',
    'neon_game_room_sign',
    'cushioned_arcade_stool'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['cosmic_neon', 'classic_cherry', 'cyber_gold'], 'cosmic_neon');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cabinetWidth = clamp(options.cabinetWidth, 0.62, 0.82, 0.70);
  const hasTopperMarquee = options.hasTopperMarquee !== undefined ? Boolean(options.hasTopperMarquee) : true;
  const bumperCount = clampInt(options.bumperCount, 2, 4, 3);
  const flipperAction = clamp(options.flipperAction, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, cabinetWidth, hasTopperMarquee, bumperCount, flipperAction, nightMode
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
    cosmic_neon:    { body: '#24345A', trim: '#FF3B6B', dark: '#2A2E38', metal: '#C2CDD8', glow: '#00E5FF', deck: '#182340' },
    classic_cherry: { body: '#A82838', trim: '#F2B83B', dark: '#2F2B28', metal: '#C8D0D8', glow: '#FF9E2C', deck: '#1E2C3E' },
    cyber_gold:     { body: '#2B313C', trim: '#D4A24C', dark: '#1F232A', metal: '#D4B46A', glow: '#FF3B6B', deck: '#1A242E' }
  };
  const pal = PALETTES[colorway] || PALETTES.cosmic_neon;
  const glowHex = resolveHex(accentColor, pal.glow);

  const cabW = cabinetWidth;
  const cabD = 1.22;
  const cabH = 0.34;
  const legH = 0.66;
  const footH = 0.028;
  const wallT = 0.044;
  const recessD = 0.16;
  const cabBotY = legH;
  const cabTopY = legH + cabH;
  const innerW = cabW - wallT * 2;
  const innerD = cabD - wallT * 2;
  const deckSlopeRad = 0.075;
  const deckMidY = cabTopY - 0.095;
  const bbW = cabW + 0.05;
  const bbH = 0.64;
  const bbD = 0.27;
  const bbBotY = cabTopY - 0.02;
  const bbTopY = bbBotY + bbH;
  const bbZ = -cabD * 0.5 + bbD * 0.48;
  const coinDoorW = 0.24;
  const coinDoorH = 0.22;
  const rLeg = 0.024;
  const rFoot = 0.032;
  const rBumper = 0.044;
  const rBall = 0.014;
  const rKnob = 0.020;
  const rSpeaker = 0.052;
  const sm = clamp(roleProfile.smoothness, 2.2, 2.6, 2.35);

  const L = strictLayout({
    cabW, cabD, cabH, legH, footH, wallT, recessD, cabBotY, cabTopY,
    innerW, innerD, deckSlopeRad, deckMidY,
    bbW, bbH, bbD, bbBotY, bbTopY, bbZ,
    coinDoorW, coinDoorH, rLeg, rFoot, rBumper, rBall, rKnob, rSpeaker, sm
  });

  const matCab = makeMat('mat_pinball_cab', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.05, weathering: 'subtle'
  });
  const matTrim = makeMat('mat_pinball_trim', 'cloth_accent', {
    color: pal.trim, roughness: 0.46, metalness: 0.08
  });
  const matDark = makeMat('mat_pinball_dark', 'wood_natural', {
    color: pal.dark, roughness: 0.78, metalness: 0.03
  });
  const matRubber = makeMat('mat_pinball_rubber', 'secondary_trim', {
    color: '#2B2F36', roughness: 0.86, metalness: 0.0, microTexture: true, microKind: 'rubber'
  });
  const matChrome = makeMat('mat_pinball_chrome', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matGlass = makeMat('mat_pinball_glass', 'glass_clear', {
    color: '#AEE4FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_pinball_glow', 'emissive_core', {
    color: glowHex, roughness: 0.16, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.40 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.40,
    nightUseAccent: true
  });
  const matButton = makeMat('mat_pinball_button', 'emissive_core', {
    color: '#FF5252', roughness: 0.20, metalness: 0.08,
    emissive: '#FF5252', emissiveIntensity: nightMode ? 1.15 : 0.18,
    dayEmissive: '#FF5252', dayEmissiveIntensity: 0.18,
    nightEmissive: '#FF5252', nightEmissiveIntensity: 1.15
  });

  const matBackglass = makeCanvasDecal('mat_pinball_backglass', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#161B38');
    grad.addColorStop(0.55, '#34245C');
    grad.addColorStop(1, '#1A2D4D');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 3;
    for (let i = 1; i <= 5; i++) {
      const y = h * 0.55 + i * (h * 0.085);
      ctx2d.beginPath();
      ctx2d.moveTo(16, y);
      ctx2d.lineTo(w - 16, y);
      ctx2d.stroke();
    }

    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.42, h * 0.20, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#FF3B6B';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('STAR NOVA', w * 0.5, h * 0.28, w - 56);

    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 28px monospace';
    ctx2d.fillText('HIGH SCORE 884,200', w * 0.5, h * 0.78, w - 64);
  }, {
    width: 512, height: 384, roughness: 0.28, metalness: 0.08, transparent: false,
    dayEmissive: '#38466E', dayEmissiveIntensity: 0.24,
    nightEmissive: '#8CE8FF', nightEmissiveIntensity: 1.05
  });

  const matPlayfield = makeCanvasDecal('mat_pinball_playfield', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#182442';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);

    ctx2d.strokeStyle = '#FF3B6B';
    ctx2d.lineWidth = 6;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.46, h * 0.34, w * 0.26, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#FF9E2C';
    for (let i = 0; i < 3; i++) {
      const cy = h * (0.56 + i * 0.09);
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.46, cy - 18);
      ctx2d.lineTo(w * 0.54, cy + 12);
      ctx2d.lineTo(w * 0.38, cy + 12);
      ctx2d.closePath();
      ctx2d.fill();
    }

    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('2X BONUS', w * 0.46, h * 0.46, w - 80);

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('JACKPOT', w * 0.46, h * 0.22, w - 80);

    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.84, h * 0.14);
    ctx2d.lineTo(w * 0.84, h * 0.90);
    ctx2d.stroke();
  }, {
    width: 512, height: 512, roughness: 0.34, metalness: 0.06, transparent: false,
    dayEmissive: '#1D2B4C', dayEmissiveIntensity: 0.14,
    nightEmissive: '#4AB8FF', nightEmissiveIntensity: 0.65
  });

  const matSideArt = makeCanvasDecal('mat_pinball_side_art', (ctx2d, w, h) => {
    ctx2d.fillStyle = 'rgba(0,0,0,0)';
    ctx2d.clearRect(0, 0, w, h);

    ctx2d.fillStyle = '#FF3B6B';
    ctx2d.beginPath();
    ctx2d.moveTo(20, h * 0.72);
    ctx2d.lineTo(w * 0.72, h * 0.20);
    ctx2d.lineTo(w - 20, h * 0.28);
    ctx2d.lineTo(w * 0.34, h * 0.84);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.beginPath();
    ctx2d.moveTo(46, h * 0.82);
    ctx2d.lineTo(w * 0.78, h * 0.34);
    ctx2d.lineTo(w - 18, h * 0.42);
    ctx2d.lineTo(w * 0.42, h * 0.90);
    ctx2d.closePath();
    ctx2d.fill();

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NOVA PINBALL', w * 0.5, h * 0.50, w - 48);
  }, { width: 512, height: 192, roughness: 0.42, metalness: 0.08 });

  const matDmd = makeCanvasDecal('mat_pinball_dmd', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#140C08';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#3B2818';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(4, 4, w - 8, h - 8);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 42px monospace';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('BALL 1   042,500', w * 0.5, h * 0.52, w - 24);
  }, {
    width: 384, height: 96, roughness: 0.24, metalness: 0.08, transparent: false,
    dayEmissive: '#FF9E2C', dayEmissiveIntensity: 0.35,
    nightEmissive: '#FF9E2C', nightEmissiveIntensity: 1.30
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.cosmic_neon;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_pinball_cab) matByName.mat_pinball_cab.color.set(p.body);
    if (matByName.mat_pinball_trim) matByName.mat_pinball_trim.color.set(p.trim);
    if (matByName.mat_pinball_dark) matByName.mat_pinball_dark.color.set(p.dark);
    if (matByName.mat_pinball_chrome) matByName.mat_pinball_chrome.color.set(p.metal);
    if (matByName.mat_pinball_glow) {
      matByName.mat_pinball_glow.color.set(gHex);
      setDayEmissive(matByName.mat_pinball_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_pinball_glow, gHex, 1.40);
    }
    if (matByName.mat_pinball_button) {
      setDayEmissive(matByName.mat_pinball_button, '#FF5252', 0.18);
      setNightEmissive(matByName.mat_pinball_button, '#FF5252', 1.15);
    }
    if (matByName.mat_pinball_backglass) {
      setDayEmissive(matByName.mat_pinball_backglass, '#38466E', 0.24);
      setNightEmissive(matByName.mat_pinball_backglass, '#8CE8FF', 1.05);
    }
    if (matByName.mat_pinball_playfield) {
      setDayEmissive(matByName.mat_pinball_playfield, '#1D2B4C', 0.14);
      setNightEmissive(matByName.mat_pinball_playfield, '#4AB8FF', 0.65);
    }
    if (matByName.mat_pinball_dmd) {
      setDayEmissive(matByName.mat_pinball_dmd, '#FF9E2C', 0.35);
      setNightEmissive(matByName.mat_pinball_dmd, '#FF9E2C', 1.30);
    }
  });

  // 1. Main Cabinet Shell (Hollow Playfield Cavity)
  const cabGeo = makeRecessedPanel(L.cabW, L.cabH, L.cabD, L.wallT, L.recessD, 0.014, { upAxis: '+y' });
  const cabMesh = markNamedPart(makeMesh('pinball_cabinet', cabGeo, matCab));
  cabMesh.position.set(0, L.cabBotY + L.cabH * 0.5, 0);
  animGroup.add(cabMesh);
  cabGeo.dispose();

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    mountSurfaceDecal(`cabinet_side_art_${sideTag}`, cabMesh, matSideArt, [L.cabD * 0.72, L.cabH * 0.66], {
      face: sx > 0 ? '+x' : '-x',
      surfaceOffset: 0.0045,
      parent: animGroup
    });
  }

  // Chrome side rails & front lockdown bar
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026, 0.032, L.cabD + 0.016, 0.008, 2, L.sm));
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const rail = makeMesh(`side_rail_${tag}`, railGeo, matChrome);
    rail.position.set(sx * (L.cabW * 0.5 + 0.004), L.cabTopY + 0.004, 0);
    animGroup.add(rail);
  }
  railGeo.dispose();

  const lockbarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW + 0.032, 0.044, 0.072, 0.014, 2, L.sm));
  const lockbar = markNamedPart(makeMesh('front_lockdown_bar', lockbarGeo, matChrome));
  lockbar.position.set(0, L.cabTopY + 0.006, L.cabD * 0.5 + 0.012);
  animGroup.add(lockbar);
  lockbarGeo.dispose();

  // Exterior left/right flipper push buttons
  const btnBezelGeo = makeLatheProfile([
    [0, 0], [0.024, 0], [0.024, 0.008], [0.018, 0.016], [0, 0.016]
  ], 14);
  for (const [tag, sx] of [['l', 1], ['r', -1]]) {
    const btn = makeMesh(`flipper_btn_${tag}`, btnBezelGeo, matButton, false);
    btn.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
    btn.position.set(sx * (L.cabW * 0.5 - 0.004), L.cabTopY - 0.085, L.cabD * 0.5 - 0.14);
    animGroup.add(btn);
  }
  btnBezelGeo.dispose();

  // 2. Four Chrome Arcade Legs, Leveling Pads & Corner Mounting Brackets
  const legProfile = makeLatheProfile([
    [0, 0], [L.rLeg * 0.72, 0], [L.rLeg * 0.80, L.legH * 0.45],
    [L.rLeg * 1.15, L.legH + 0.08], [0, L.legH + 0.08]
  ], 10);
  const footGeo = makeLatheProfile([
    [0, 0], [L.rFoot, 0], [L.rFoot * 0.96, L.footH * 0.6], [L.rLeg * 0.78, L.footH], [0, L.footH]
  ], 12);
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068, 0.13, 0.068, 0.010, 2, L.sm));
  const boltGeo = new THREE.SphereGeometry(0.011, 8, 6);

  for (const [tx, sx] of [['l', 1], ['r', -1]]) {
    for (const [tz, sz] of [['f', 1], ['b', -1]]) {
      const lx = sx * (L.cabW * 0.5 - 0.018);
      const lz = sz * (L.cabD * 0.5 - 0.024);

      const foot = makeMesh(`leg_foot_${tx}_${tz}`, footGeo, matRubber);
      foot.position.set(lx, 0, lz);
      animGroup.add(foot);

      const leg = makeMesh(`arcade_leg_${tx}_${tz}`, legProfile, matChrome);
      leg.position.set(lx, L.footH - 0.006, lz);
      animGroup.add(leg);

      const bracket = makeMesh(`leg_bracket_${tx}_${tz}`, bracketGeo, matChrome);
      bracket.position.set(sx * (L.cabW * 0.5 - 0.012), L.cabBotY + 0.068, sz * (L.cabD * 0.5 - 0.012));
      animGroup.add(bracket);

      const bolt = makeMesh(`leg_bolt_${tx}_${tz}`, boltGeo, matDark);
      bolt.position.set(sx * (L.cabW * 0.5 + 0.020), L.cabBotY + 0.068, sz * (L.cabD * 0.5 - 0.012));
      animGroup.add(bolt);
    }
  }
  legProfile.dispose(); footGeo.dispose(); bracketGeo.dispose(); boltGeo.dispose();

  // 3. Front Recessed Coin-Door Alcove + Articulated Coin Door (door_l_pivot)
  const coinAlcoveGeo = makeRecessedPanel(L.coinDoorW + 0.04, L.coinDoorH + 0.04, 0.048, 0.020, 0.032, 0.008, { face: '+z' });
  const coinAlcove = markNamedPart(makeMesh('coin_door_alcove', coinAlcoveGeo, matDark));
  coinAlcove.position.set(-0.04, L.cabBotY + L.cabH * 0.48, L.cabD * 0.5 - 0.010);
  animGroup.add(coinAlcove);
  coinAlcoveGeo.dispose();

  const coinDoorPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [
    -0.04 - L.coinDoorW * 0.5, L.cabBotY + L.cabH * 0.48, L.cabD * 0.5 + 0.010
  ], {
    role: 'coin_door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-110, 0] },
    defaultOpenRatio: 0
  }));

  const doorPanelGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.coinDoorW, L.coinDoorH, 0.018, 0.006, 2, L.sm));
  const doorPanel = makeMesh('coin_door_panel', doorPanelGeo, matDark);
  doorPanel.position.set(L.coinDoorW * 0.5, 0, 0.004);
  coinDoorPivot.add(doorPanel);
  doorPanelGeo.dispose();

  const coinSlotGeo = makeRoundedBox(0.036, 0.046, 0.014, 0.004, 1, 2.4);
  for (const [si, sx] of [[1, 0.075], [2, 0.165]]) {
    const slot = makeMesh(`coin_return_btn_${si}`, coinSlotGeo, matButton, false);
    slot.position.set(sx, 0.032, 0.014);
    coinDoorPivot.add(slot);
  }
  coinSlotGeo.dispose();

  // 4. Spring-Loaded Ball Plunger (prismatic_slide)
  const plungerCollarGeo = makeLatheProfile([
    [0, 0], [0.026, 0], [0.026, 0.014], [0.018, 0.026], [0, 0.026]
  ], 14);
  const plungerCollar = makeMesh('plunger_housing', plungerCollarGeo, matChrome);
  plungerCollar.rotation.x = Math.PI * 0.5;
  plungerCollar.position.set(L.cabW * 0.5 - 0.095, L.cabBotY + L.cabH * 0.52, L.cabD * 0.5 - 0.006);
  animGroup.add(plungerCollar);
  plungerCollarGeo.dispose();

  const plungerPivot = markNamedPart(mountPivotAtLocal('plunger_pivot', animGroup, [
    L.cabW * 0.5 - 0.095, L.cabBotY + L.cabH * 0.52, L.cabD * 0.5 + 0.012
  ], {
    role: 'ball_plunger',
    kind: 'prismatic_slide',
    axes: ['z'],
    slideAxis: [0, 0, 1],
    limitsMeters: { z: [0, 0.08] },
    defaultOpenRatio: flipperAction
  }));
  const plungerOffset = makeOffsetGroup(plungerPivot, 'plunger_pull_offset', {
    pos: [0, 0, flipperAction * 0.055]
  });

  const rodGeo = makeLatheProfile([
    [0, 0], [0.008, 0], [0.008, 0.068], [L.rKnob, 0.076], [L.rKnob, 0.098], [0, 0.106]
  ], 14);
  const plungerRod = makeMesh('plunger_rod', rodGeo, matChrome);
  plungerRod.rotation.x = Math.PI * 0.5;
  plungerOffset.add(plungerRod);
  rodGeo.dispose();

  const knobTipGeo = new THREE.SphereGeometry(L.rKnob * 0.96, 12, 10);
  const knobTip = makeMesh('plunger_knob', knobTipGeo, matRubber);
  knobTip.position.set(0, 0, 0.095);
  plungerOffset.add(knobTip);
  knobTipGeo.dispose();

  // 5. Sloped Playfield Deck + Bumpers, Slingshots, Flippers & Wireform Rail
  const playfieldGroup = makeGroup('playfield_slope_group');
  playfieldGroup.position.set(0, L.deckMidY, 0);
  playfieldGroup.rotation.x = L.deckSlopeRad;
  animGroup.add(playfieldGroup);

  const deckGeo = makeRoundedBox(L.innerW - 0.008, 0.022, L.innerD - 0.008, 0.006, 1, 2.2);
  const deckMesh = markNamedPart(makeMesh('playfield_deck', deckGeo, matDark));
  deckMesh.position.set(0, -0.011, 0);
  playfieldGroup.add(deckMesh);
  deckGeo.dispose();

  mountSurfaceDecal('playfield_art_decal', deckMesh, matPlayfield, [L.innerW - 0.024, L.innerD - 0.024], {
    face: '+y',
    surfaceOffset: 0.0035,
    parent: playfieldGroup
  });

  // Pop-bumper mushroom assemblies (controlled by bumperCount knob)
  const bumperCapGeo = makeLatheProfile([
    [0, 0.016], [L.rBumper * 0.55, 0.016], [L.rBumper, 0.024],
    [L.rBumper * 0.95, 0.036], [L.rBumper * 0.45, 0.044], [0, 0.046]
  ], 16);
  const bumperSkirtGeo = makeLatheProfile([
    [0, 0], [L.rBumper * 0.85, 0], [L.rBumper * 0.72, 0.018], [0, 0.018]
  ], 14);

  const bumperCoords = bumperCount === 2
    ? [[-0.10, -0.24], [0.06, -0.20]]
    : bumperCount === 3
      ? [[-0.12, -0.26], [0.08, -0.26], [-0.02, -0.11]]
      : [[-0.13, -0.29], [0.08, -0.29], [-0.11, -0.12], [0.07, -0.12]];

  for (const [idx, [bx, bz]] of bumperCoords.entries()) {
    const skirt = makeMesh(`pop_bumper_skirt_${idx + 1}`, bumperSkirtGeo, matGlow, false);
    skirt.position.set(bx, 0.001, bz);
    playfieldGroup.add(skirt);

    const cap = makeMesh(`pop_bumper_cap_${idx + 1}`, bumperCapGeo, matTrim);
    cap.position.set(bx, 0.001, bz);
    playfieldGroup.add(cap);
  }
  bumperCapGeo.dispose(); bumperSkirtGeo.dispose();

  // Slingshot kicker triangles
  const slingGeoL = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.085, 0.14], [0.012, 0.155]],
    0.028, 0.005, { axis: 'y', cornerRadius: 0.010, bevelSegments: 1 }
  ));
  const slingL = makeMesh('slingshot_l', slingGeoL, matTrim);
  slingL.position.set(-L.innerW * 0.34, 0.014, 0.14);
  playfieldGroup.add(slingL);
  slingGeoL.dispose();

  const slingGeoR = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [-0.085, 0.14], [-0.012, 0.155]],
    0.028, 0.005, { axis: 'y', cornerRadius: 0.010, bevelSegments: 1 }
  ));
  const slingR = makeMesh('slingshot_r', slingGeoR, matTrim);
  slingR.position.set(L.innerW * 0.25, 0.014, 0.14);
  playfieldGroup.add(slingR);
  slingGeoR.dispose();

  // Upper rollover lane dividers & chrome wireform shooter guide
  const dividerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012, 0.026, 0.11, 0.004, 1, 2.2));
  for (const [di, dx] of [[1, -0.11], [2, -0.02], [3, 0.07]]) {
    const div = makeMesh(`rollover_lane_${di}`, dividerGeo, matChrome);
    div.position.set(dx, 0.013, -L.innerD * 0.38);
    playfieldGroup.add(div);
  }
  dividerGeo.dispose();

  const shooterLaneX = L.innerW * 0.5 - 0.068;
  const wirePoints = [
    [shooterLaneX, 0.018, L.innerD * 0.44],
    [shooterLaneX, 0.018, -L.innerD * 0.28],
    [shooterLaneX - 0.04, 0.022, -L.innerD * 0.43],
    [0.0, 0.024, -L.innerD * 0.46],
    [-L.innerW * 0.38, 0.022, -L.innerD * 0.42],
    [-L.innerW * 0.44, 0.018, -L.innerD * 0.22]
  ];
  const wireGeo = makeTaperedTube(wirePoints, 0.006, { tubularSeg: 28, radialSeg: 8, capEnds: true });
  const wireRail = markNamedPart(makeMesh('chrome_wireform_rail', wireGeo, matChrome));
  playfieldGroup.add(wireRail);
  wireGeo.dispose();

  // Left drop target bank
  const targetGeo = makeRoundedBox(0.014, 0.032, 0.032, 0.003, 1, 2.2);
  for (let ti = 0; ti < 3; ti++) {
    const tgt = makeMesh(`drop_target_${ti + 1}`, targetGeo, matGlow, false);
    tgt.position.set(-L.innerW * 0.44, 0.016, -0.06 + ti * 0.046);
    playfieldGroup.add(tgt);
  }
  targetGeo.dispose();

  // Chrome pinball orb waiting in shooter lane
  const ballGeo = new THREE.SphereGeometry(L.rBall, 14, 12);
  const pinballOrb = markNamedPart(makeMesh('pinball_orb', ballGeo, matChrome));
  pinballOrb.position.set(shooterLaneX + 0.030, L.rBall + 0.001, L.innerD * 0.34);
  playfieldGroup.add(pinballOrb);
  ballGeo.dispose();

  // Articulated Left & Right Flippers
  const flipperGeoL = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, -0.016], [0.115, -0.008], [0.115, 0.008], [0, 0.016], [-0.016, 0]],
    0.024, 0.004, { axis: 'y', cornerRadius: 0.006, bevelSegments: 1 }
  ));
  const flipperPivotL = markNamedPart(mountPivotAtLocal('flipper_l_pivot', playfieldGroup, [-0.145, 0.014, 0.34], {
    role: 'flipper_left',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-35, 35] },
    defaultOpenRatio: flipperAction
  }));
  const flipperOffsetL = makeOffsetGroup(flipperPivotL, 'flipper_l_offset', {
    rot: [0, -0.32 + flipperAction * 0.56, 0]
  });
  const flipperMeshL = makeMesh('flipper_bat_l', flipperGeoL, matTrim);
  flipperOffsetL.add(flipperMeshL);
  flipperGeoL.dispose();

  const flipperGeoR = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, -0.016], [-0.115, -0.008], [-0.115, 0.008], [0, 0.016], [0.016, 0]],
    0.024, 0.004, { axis: 'y', cornerRadius: 0.006, bevelSegments: 1 }
  ));
  const flipperPivotR = markNamedPart(mountPivotAtLocal('flipper_r_pivot', playfieldGroup, [0.095, 0.014, 0.34], {
    role: 'flipper_right',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-35, 35] },
    defaultOpenRatio: flipperAction
  }));
  const flipperOffsetR = makeOffsetGroup(flipperPivotR, 'flipper_r_offset', {
    rot: [0, 0.32 - flipperAction * 0.56, 0]
  });
  const flipperMeshR = makeMesh('flipper_bat_r', flipperGeoR, matTrim);
  flipperOffsetR.add(flipperMeshR);
  flipperGeoR.dispose();

  // Top Clear Playfield Glass Pane
  const pfGlassGeo = makeRoundedBox(L.innerW + 0.014, 0.008, L.innerD + 0.014, 0.003, 1, 2.0);
  const pfGlass = markNamedPart(makeMesh('playfield_glass', pfGlassGeo, matGlass, false));
  pfGlass.position.set(0, L.cabTopY - 0.008, 0);
  animGroup.add(pfGlass);
  pfGlassGeo.dispose();

  // 6. Backbox Head Cabinet, Illuminated Backglass, Speakers & Rear Service Panel
  const bbGeo = makeRecessedPanel(L.bbW, L.bbH, L.bbD, 0.044, 0.042, 0.014, { face: '+z' });
  const bbMesh = markNamedPart(makeMesh('backbox_cabinet', bbGeo, matCab));
  bbMesh.position.set(0, L.bbBotY + L.bbH * 0.5, L.bbZ);
  animGroup.add(bbMesh);
  bbGeo.dispose();

  // Illuminated Backglass Art Board inside upper recess
  const bgBoardGeo = makeRoundedBox(L.bbW - 0.096, L.bbH * 0.66, 0.014, 0.004, 1, 2.0);
  const bgBoard = markNamedPart(makeMesh('backglass_board', bgBoardGeo, matDark));
  bgBoard.position.set(0, L.bbBotY + L.bbH * 0.61, L.bbZ + L.bbD * 0.5 - 0.032);
  animGroup.add(bgBoard);
  bgBoardGeo.dispose();

  mountSurfaceDecal('backglass_art_decal', bgBoard, matBackglass, [L.bbW - 0.104, L.bbH * 0.64], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  // Backbox Front Clear Glass
  const bbGlassGeo = makeRoundedBox(L.bbW - 0.094, L.bbH * 0.66, 0.006, 0.002, 1, 2.0);
  const bbGlass = makeMesh('backbox_glass', bbGlassGeo, matGlass, false);
  bbGlass.position.set(0, L.bbBotY + L.bbH * 0.61, L.bbZ + L.bbD * 0.5 - 0.012);
  animGroup.add(bbGlass);
  bbGlassGeo.dispose();

  // Speaker & DMD Score Strip Panel below backglass
  const spkBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.bbW - 0.092, L.bbH * 0.22, 0.024, 0.006, 1, 2.4));
  const spkBar = markNamedPart(makeMesh('speaker_dmd_panel', spkBarGeo, matDark));
  spkBar.position.set(0, L.bbBotY + L.bbH * 0.17, L.bbZ + L.bbD * 0.5 - 0.022);
  animGroup.add(spkBar);
  spkBarGeo.dispose();

  mountSurfaceDecal('dmd_score_decal', spkBar, matDmd, [L.bbW * 0.44, L.bbH * 0.14], {
    face: '+z',
    surfaceOffset: 0.0045,
    parent: animGroup
  });

  const spkGrilleGeo = makeLatheProfile([
    [0, 0], [L.rSpeaker, 0], [L.rSpeaker, 0.008], [L.rSpeaker * 0.82, 0.014], [0, 0.014]
  ], 16);
  for (const [tag, sx] of [['l', -1], ['r', 1]]) {
    const spk = makeMesh(`speaker_grille_${tag}`, spkGrilleGeo, matChrome);
    spk.rotation.x = Math.PI * 0.5;
    spk.position.set(sx * (L.bbW * 0.34), L.bbBotY + L.bbH * 0.17, L.bbZ + L.bbD * 0.5 - 0.010);
    animGroup.add(spk);
  }
  spkGrilleGeo.dispose();

  // Back-3/4 Polish: Rear Service Access Plate, Ventilation Louvers & Power Cord Port
  const rearDoorGeo = makeRecessedPanel(L.bbW * 0.72, L.bbH * 0.68, 0.024, 0.026, 0.012, 0.006, { face: '-z' });
  const rearDoor = makeMesh('backbox_service_panel', rearDoorGeo, matDark);
  rearDoor.position.set(0, L.bbBotY + L.bbH * 0.50, L.bbZ - L.bbD * 0.5 + 0.004);
  animGroup.add(rearDoor);
  rearDoorGeo.dispose();

  const louverGeo = makeRoundedBox(L.bbW * 0.46, 0.014, 0.014, 0.004, 1, 2.2);
  for (let li = 0; li < 4; li++) {
    const louver = makeMesh(`rear_vent_louver_${li + 1}`, louverGeo, matChrome);
    louver.position.set(0, L.bbBotY + L.bbH * (0.34 + li * 0.095), L.bbZ - L.bbD * 0.5 - 0.006);
    animGroup.add(louver);
  }
  louverGeo.dispose();

  const powerBoxGeo = makeRoundedBox(0.11, 0.08, 0.028, 0.006, 1, 2.2);
  const powerBox = makeMesh('rear_power_box', powerBoxGeo, matDark);
  powerBox.position.set(L.cabW * 0.24, L.cabBotY + L.cabH * 0.42, -L.cabD * 0.5 - 0.008);
  animGroup.add(powerBox);
  powerBoxGeo.dispose();

  // 7. Optional Sculpted Topper Marquee Crown (hasTopperMarquee structure knob)
  if (hasTopperMarquee) {
    const topperPts = [
      [-L.bbW * 0.36, 0],
      [-L.bbW * 0.26, 0.13],
      [0, 0.18],
      [L.bbW * 0.26, 0.13],
      [L.bbW * 0.36, 0]
    ];
    const topperGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
      topperPts, 0.044, 0.010, { axis: 'z', cornerRadius: 0.018, bevelSegments: 2 }
    ));
    const topperMesh = markNamedPart(makeMesh('topper_marquee_crest', topperGeo, matTrim));
    topperMesh.position.set(0, L.bbTopY - 0.012, L.bbZ + 0.02);
    animGroup.add(topperMesh);
    topperGeo.dispose();

    const neonTubePts = [
      [-L.bbW * 0.30, L.bbTopY + 0.018, L.bbZ + 0.048],
      [-L.bbW * 0.18, L.bbTopY + 0.105, L.bbZ + 0.048],
      [0, L.bbTopY + 0.140, L.bbZ + 0.048],
      [L.bbW * 0.18, L.bbTopY + 0.105, L.bbZ + 0.048],
      [L.bbW * 0.30, L.bbTopY + 0.018, L.bbZ + 0.048]
    ];
    const neonTubeGeo = makeTaperedTube(neonTubePts, 0.011, { tubularSeg: 20, radialSeg: 8, capEnds: true });
    const neonTube = makeMesh('topper_neon_arch', neonTubeGeo, matGlow, false);
    animGroup.add(neonTube);
    neonTubeGeo.dispose();

    const podGeo = makeLatheProfile([
      [0, 0], [0.026, 0], [0.032, 0.038], [0.020, 0.068], [0, 0.068]
    ], 12);
    for (const [tag, sx] of [['l', -1], ['r', 1]]) {
      const pod = makeMesh(`topper_spotlight_${tag}`, podGeo, matChrome);
      pod.position.set(sx * (L.bbW * 0.40), L.bbTopY - 0.008, L.bbZ + 0.03);
      pod.rotation.z = sx * -0.22;
      animGroup.add(pod);
    }
    podGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Colliders
  addSocket('interior_socket', playfieldGroup, [0, 0.018, 0.02], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, hasTopperMarquee ? L.bbTopY + 0.17 : L.bbTopY, L.bbZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.cabW * 0.36, L.cabTopY + 0.028, L.cabD * 0.5 + 0.012], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([cabMesh, lockbar], {
    name: 'col_pinball_cabinet',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(bbMesh, {
    name: 'col_pinball_backbox',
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