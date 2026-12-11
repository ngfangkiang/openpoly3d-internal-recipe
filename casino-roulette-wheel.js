// Asset: casino_roulette_wheel | Pack: casual_minigame_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Monte Carlo mahogany & brass roulette wheel with 37-sector spinning rotor, physical frets, turret finial, optional winning-number marquee & chip tray.
// Rig: rotary_mechanism (rotor_pivot Y-spin) | Zeroed Rest Pose | Bottom-Only Ground Align.

export const meta = {
  id: 'casino_roulette_wheel',
  name: 'Casino Roulette Wheel',
  pack: 'casual_minigame_pack',
  archetype: 'interactive_prop',
  rigClass: 'rotary_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.62,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'rotary_mechanism', 'minigame_station', 'customizable_colorway'],
  sceneTags: ['casino', 'roulette', 'wheel', 'minigame', 'tabletop', 'luxury', 'brass', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 28, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top finial apex of the spinning brass turret for status markers or trophy accents',
    interior_socket: 'Inner pocket ring on the spinning wheelhead for ball or chip placement',
    slot_1: 'Front-right side apron tray for extra chip stacks or croupier accessories'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'monte_carlo_mahogany',
      options: ['monte_carlo_mahogany', 'emerald_royale', 'obsidian_vip']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    wheelDiameter: {
      type: 'number',
      group: 'proportion',
      default: 0.84,
      min: 0.68,
      max: 1.04,
      step: 0.04
    },
    hasMarqueeAndChips: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    wheelStyle: {
      type: 'select',
      group: 'structure',
      default: 'european_single_zero',
      options: ['european_single_zero', 'grand_crown']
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
      label: 'Monte Carlo Classic',
      values: { colorway: 'monte_carlo_mahogany', accentColor: '', wheelDiameter: 0.84, hasMarqueeAndChips: true, wheelStyle: 'european_single_zero', nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Tabletop Compact Wheel',
      values: { colorway: 'emerald_royale', accentColor: '', wheelDiameter: 0.68, hasMarqueeAndChips: false, wheelStyle: 'european_single_zero', nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand VIP Crown Wheel',
      values: { colorway: 'obsidian_vip', accentColor: '', wheelDiameter: 1.04, hasMarqueeAndChips: true, wheelStyle: 'grand_crown', nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Casino Glow',
      values: { colorway: 'obsidian_vip', accentColor: '#00E5FF', wheelDiameter: 0.88, hasMarqueeAndChips: true, wheelStyle: 'grand_crown', nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Bare Crown Wheelhead',
      values: { colorway: 'emerald_royale', accentColor: '#FF9E2C', wheelDiameter: 0.92, hasMarqueeAndChips: false, wheelStyle: 'grand_crown', nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'casino_chip_rack',
    'velvet_blackjack_table',
    'vintage_slot_machine',
    'croupier_betting_rake'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    mountPivotAtLocal, makeGroup,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeRecessedPanel, makeLatheProfile,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['monte_carlo_mahogany', 'emerald_royale', 'obsidian_vip'], 'monte_carlo_mahogany');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const wheelDiameter = clamp(options.wheelDiameter, 0.68, 1.04, 0.84);
  const hasMarqueeAndChips = options.hasMarqueeAndChips !== undefined ? Boolean(options.hasMarqueeAndChips) : true;
  const wheelStyle = pick(options.wheelStyle, ['european_single_zero', 'grand_crown'], 'european_single_zero');
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, wheelDiameter, hasMarqueeAndChips, wheelStyle, nightMode, scale: scaleVal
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
    monte_carlo_mahogany: { wood: '#6E3524', woodDark: '#472116', felt: '#1D6B42', brass: '#D8A84E', iron: '#343A44', chipA: '#C93242', chipB: '#285EC4', glow: '#FF9E2C' },
    emerald_royale:       { wood: '#5A3A24', woodDark: '#3A2416', felt: '#155C3D', brass: '#E2B85A', iron: '#2C3836', chipA: '#D93B4E', chipB: '#1E8E6E', glow: '#38E88C' },
    obsidian_vip:         { wood: '#2B2E36', woodDark: '#1C1F26', felt: '#6E1D2C', brass: '#C9B078', iron: '#232730', chipA: '#E03E52', chipB: '#3A78E8', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.monte_carlo_mahogany;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rOuter = (wheelDiameter * 0.5) * S;
  const footH = 0.028 * S;
  const plinthH = 0.056 * S;
  const bowlBaseY = footH + plinthH;
  const bowlH = 0.165 * S;
  const rimTopY = bowlBaseY + bowlH;
  const rRimInner = rOuter * 0.87;
  const rTrackMid = rOuter * 0.79;
  const rApronInner = rOuter * 0.70;
  const rPocketOuter = rOuter * 0.68;
  const rPocketMid = rOuter * 0.51;
  const rPocketInner = rOuter * 0.42;
  const rTurretBase = rOuter * 0.165;
  const rotorCenterY = bowlBaseY + 0.052 * S;
  const dialLocalY = 0.036 * S;
  const turretH = (wheelStyle === 'grand_crown' ? 0.175 : 0.148) * S;
  const turretTopY = dialLocalY + turretH;
  const rBall = 0.0155 * S;
  const marqueeZ = -(rOuter + 0.095 * S);
  const marqueePostH = rimTopY + 0.195 * S;
  const marqueeW = 0.24 * S;
  const marqueeH = 0.31 * S;
  const marqueeD = 0.052 * S;
  const trayAngle = Math.PI * 0.26;
  const trayDist = rOuter + 0.072 * S;
  const trayX = Math.sin(trayAngle) * trayDist;
  const trayZ = Math.cos(trayAngle) * trayDist;
  const rChip = 0.024 * S;
  const chipH = 0.0085 * S;
  const isGrandCrown = wheelStyle === 'grand_crown';

  const L = strictLayout({
    S, rOuter, footH, plinthH, bowlBaseY, bowlH, rimTopY,
    rRimInner, rTrackMid, rApronInner, rPocketOuter, rPocketMid, rPocketInner,
    rTurretBase, rotorCenterY, dialLocalY, turretH, turretTopY, rBall,
    marqueeZ, marqueePostH, marqueeW, marqueeH, marqueeD,
    trayX, trayZ, rChip, chipH, isGrandCrown, hasMarqueeAndChips
  });

  const matWood = makeMat('mat_roulette_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.62, metalness: 0.04, microKind: 'wood'
  });
  const matWoodDark = makeMat('mat_roulette_wood_dark', 'wood_natural', {
    color: pal.woodDark, roughness: 0.68, metalness: 0.03, microKind: 'wood'
  });
  const matFelt = makeMat('mat_roulette_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.88, metalness: 0.0, microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_roulette_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_roulette_iron', 'secondary_trim', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matIvory = makeMat('mat_roulette_ivory', 'primary_surface', {
    color: '#F8F2E4', roughness: 0.14, metalness: 0.04
  });
  const matChipA = makeMat('mat_chip_red', 'cloth_accent', {
    color: pal.chipA, roughness: 0.52, metalness: 0.02
  });
  const matChipB = makeMat('mat_chip_blue', 'cloth_accent', {
    color: pal.chipB, roughness: 0.52, metalness: 0.02
  });
  const matDollyGlass = makeMat('mat_dolly_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.62, depthWrite: false
  });
  const matGlow = makeMat('mat_roulette_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.15,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const EURO_NUMS = [
    0, 32, 15, 19, 4, 21, 2, 25, 17, 34, 6, 27, 13, 36, 11, 30, 8, 23, 10,
    5, 24, 16, 33, 1, 20, 14, 31, 9, 22, 18, 29, 7, 28, 12, 35, 3, 26
  ];
  const RED_SET = new Set([1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36]);

  const matDialDecal = makeCanvasDecal('mat_roulette_dial_decal', (ctx2d, w, h) => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rMax = w * 0.49;
    ctx2d.fillStyle = '#241812';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax, 0, Math.PI * 2);
    ctx2d.fill();

    const step = (Math.PI * 2) / EURO_NUMS.length;
    for (let i = 0; i < EURO_NUMS.length; i++) {
      const num = EURO_NUMS[i];
      const a0 = i * step - Math.PI * 0.5 - step * 0.5;
      const a1 = a0 + step;
      const fillCol = num === 0 ? '#1E8E4E' : (RED_SET.has(num) ? '#C62839' : '#1B1F26');

      ctx2d.fillStyle = fillCol;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.arc(cx, cy, rMax * 0.96, a0, a1);
      ctx2d.closePath();
      ctx2d.fill();

      ctx2d.strokeStyle = '#D8A84E';
      ctx2d.lineWidth = 2.2;
      ctx2d.beginPath();
      ctx2d.moveTo(cx + Math.cos(a0) * rMax * 0.54, cy + Math.sin(a0) * rMax * 0.54);
      ctx2d.lineTo(cx + Math.cos(a0) * rMax * 0.96, cy + Math.sin(a0) * rMax * 0.96);
      ctx2d.stroke();

      const midA = (a0 + a1) * 0.5;
      ctx2d.save();
      ctx2d.translate(cx + Math.cos(midA) * rMax * 0.85, cy + Math.sin(midA) * rMax * 0.85);
      ctx2d.rotate(midA + Math.PI * 0.5);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(String(num), 0, 0, 26);
      ctx2d.restore();
    }

    ctx2d.strokeStyle = '#E6BD68';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.96, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.73, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.fillStyle = '#5C2C1C';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.56, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#D8A84E';
    ctx2d.lineWidth = 5;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rMax * 0.56, 0, Math.PI * 2);
    ctx2d.stroke();
  }, { width: 512, height: 512, clipCircle: true, roughness: 0.34, metalness: 0.18 });

  const matMarqueeDecal = makeCanvasDecal('mat_marquee_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#14171F';
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = '#D8A84E';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);

    ctx2d.fillStyle = '#D8A84E';
    ctx2d.fillRect(16, 16, w - 32, 54);
    ctx2d.fillStyle = '#181410';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('ROULETTE', w * 0.5, 44, w - 44);

    const rows = [
      { n: '17', col: '#C92A3A', label: 'RED · ODD' },
      { n: '0',  col: '#1E8E4E', label: 'ZERO' },
      { n: '32', col: '#C92A3A', label: 'RED · EVEN' },
      { n: '8',  col: '#262B35', label: 'BLK · EVEN' },
      { n: '23', col: '#C92A3A', label: 'RED · ODD' }
    ];
    for (let i = 0; i < rows.length; i++) {
      const ry = 92 + i * 54;
      ctx2d.fillStyle = '#1D222D';
      ctx2d.fillRect(20, ry, w - 40, 44);
      ctx2d.fillStyle = rows[i].col;
      ctx2d.fillRect(26, ry + 5, 58, 34);
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.font = 'bold 24px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText(rows[i].n, 55, ry + 23, 50);

      ctx2d.fillStyle = '#E6D6B8';
      ctx2d.font = 'bold 18px sans-serif';
      ctx2d.textAlign = 'left';
      ctx2d.fillText(rows[i].label, 96, ry + 23, w - 120);
    }
  }, {
    width: 256, height: 384, transparent: false, roughness: 0.22, metalness: 0.08,
    emissive: '#FFE8B8', emissiveIntensity: nightMode ? 1.15 : 0.14,
    dayEmissive: '#FFE8B8', dayEmissiveIntensity: 0.14,
    nightEmissive: '#FFE8B8', nightEmissiveIntensity: 1.15
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.monte_carlo_mahogany;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_roulette_wood) matByName.mat_roulette_wood.color.set(p.wood);
    if (matByName.mat_roulette_wood_dark) matByName.mat_roulette_wood_dark.color.set(p.woodDark);
    if (matByName.mat_roulette_felt) matByName.mat_roulette_felt.color.set(p.felt);
    if (matByName.mat_roulette_brass) matByName.mat_roulette_brass.color.set(p.brass);
    if (matByName.mat_roulette_iron) matByName.mat_roulette_iron.color.set(p.iron);
    if (matByName.mat_chip_red) matByName.mat_chip_red.color.set(p.chipA);
    if (matByName.mat_chip_blue) matByName.mat_chip_blue.color.set(p.chipB);
    if (matByName.mat_roulette_glow) {
      matByName.mat_roulette_glow.color.set(gHex);
      setDayEmissive(matByName.mat_roulette_glow, gHex, 0.16);
      setNightEmissive(matByName.mat_roulette_glow, gHex, 1.35);
    }
    if (matByName.mat_marquee_screen) {
      setDayEmissive(matByName.mat_marquee_screen, '#FFE8B8', 0.14);
      setNightEmissive(matByName.mat_marquee_screen, '#FFE8B8', 1.15);
    }
  });

  // 1. Plinth & Feet (Static Base)
  const segRadial = lodSeg(32, 20);
  const plinthGeo = makeLatheProfile([
    [0, L.footH * 0.72],
    [L.rOuter * 0.90, L.footH * 0.72],
    [L.rOuter * 0.94, L.footH + L.plinthH * 0.25],
    [L.rOuter * 0.96, L.footH + L.plinthH * 0.78],
    [L.rOuter * 0.92, L.bowlBaseY + 0.008 * S],
    [0, L.bowlBaseY + 0.008 * S]
  ], segRadial, null, 34);
  const plinthMesh = markNamedPart(makeMesh('roulette_plinth', plinthGeo, matWoodDark));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const plinthTrimGeo = makeLatheProfile([
    [0, L.footH + L.plinthH * 0.34],
    [L.rOuter * 0.972, L.footH + L.plinthH * 0.34],
    [L.rOuter * 0.978, L.footH + L.plinthH * 0.56],
    [L.rOuter * 0.962, L.footH + L.plinthH * 0.64],
    [0, L.footH + L.plinthH * 0.64]
  ], segRadial, null, 30);
  const plinthTrim = makeMesh('roulette_plinth_brass_ring', plinthTrimGeo, matBrass);
  animGroup.add(plinthTrim);
  plinthTrimGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.footH + 0.008 * S, 0.088 * S, 0.012 * S, 2, roleProfile.smoothness));
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI * 0.5) + Math.PI * 0.25;
    const f = makeMesh(`roulette_foot_${i + 1}`, footGeo, matBrass);
    f.position.set(Math.cos(a) * L.rOuter * 0.78, (L.footH + 0.008 * S) * 0.5, Math.sin(a) * L.rOuter * 0.78);
    f.rotation.y = -a;
    animGroup.add(f);
  }
  footGeo.dispose();

  // 2. Sculpted Outer Mahogany Bowl & Ball Track
  const bowlGeo = makeLatheProfile([
    [0, L.bowlBaseY],
    [L.rOuter * 0.91, L.bowlBaseY],
    [L.rOuter * 0.985, L.bowlBaseY + L.bowlH * 0.32],
    [L.rOuter, L.bowlBaseY + L.bowlH * 0.76],
    [L.rOuter * 0.965, L.rimTopY],
    [L.rRimInner, L.rimTopY],
    [L.rOuter * 0.84, L.rimTopY - 0.026 * S],
    [L.rTrackMid, L.rimTopY - 0.044 * S],
    [L.rApronInner, L.bowlBaseY + 0.068 * S],
    [L.rPocketOuter * 0.98, L.bowlBaseY + 0.048 * S],
    [0, L.bowlBaseY + 0.048 * S]
  ], segRadial, null, 32);
  const bowlMesh = markNamedPart(makeMesh('roulette_bowl', bowlGeo, matWood));
  animGroup.add(bowlMesh);
  bowlGeo.dispose();

  // Outer Rim Brass Molding & Decorative Studs
  const rimCollarGeo = new THREE.TorusGeometry(L.rOuter * 0.94, 0.012 * S, 8, segRadial);
  const rimCollar = markNamedPart(makeMesh('roulette_rim_brass_collar', rimCollarGeo, matBrass));
  rimCollar.rotation.x = Math.PI * 0.5;
  rimCollar.position.set(0, L.rimTopY - 0.004 * S, 0);
  animGroup.add(rimCollar);
  rimCollarGeo.dispose();

  const baizeRingGeo = new THREE.TorusGeometry(L.rOuter * 0.96, 0.014 * S, 8, segRadial);
  const baizeRing = makeMesh('roulette_baize_collar', baizeRingGeo, matFelt);
  baizeRing.rotation.x = Math.PI * 0.5;
  baizeRing.position.set(0, L.bowlBaseY + 0.006 * S, 0);
  animGroup.add(baizeRing);
  baizeRingGeo.dispose();

  const studGeo = new THREE.SphereGeometry(0.011 * S, 8, 6);
  const pipGeo = new THREE.SphereGeometry(0.0085 * S, 8, 6);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const stud = makeMesh(`roulette_outer_stud_${i + 1}`, studGeo, matBrass);
    stud.position.set(Math.cos(a) * (L.rOuter - 0.003 * S), L.bowlBaseY + L.bowlH * 0.54, Math.sin(a) * (L.rOuter - 0.003 * S));
    animGroup.add(stud);

    const pip = makeMesh(`roulette_rim_led_${i + 1}`, pipGeo, matGlow, false);
    pip.position.set(Math.cos(a + Math.PI / 8) * (L.rRimInner + 0.014 * S), L.rimTopY + 0.002 * S, Math.sin(a + Math.PI / 8) * (L.rRimInner + 0.014 * S));
    animGroup.add(pip);
  }
  studGeo.dispose();
  pipGeo.dispose();

  // Ball Track Diamond Deflectors (Canoes)
  const deflectorCount = L.isGrandCrown ? 12 : 8;
  const defHGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.011 * S], [0.026 * S, 0], [0, -0.011 * S], [-0.026 * S, 0]],
    0.013 * S, 0.003 * S, { axis: 'y', cornerRadius: 0.003 * S, bevelSegments: 1 }
  ));
  for (let i = 0; i < deflectorCount; i++) {
    const a = (i / deflectorCount) * Math.PI * 2;
    const isVertical = i % 2 === 1;
    const def = makeMesh(`roulette_deflector_${i + 1}`, defHGeo, matBrass);
    const rDef = L.rApronInner + (L.rTrackMid - L.rApronInner) * 0.48;
    const yDef = L.bowlBaseY + 0.088 * S;
    def.position.set(Math.cos(a) * rDef, yDef, Math.sin(a) * rDef);
    def.rotation.y = -a + (isVertical ? 0 : Math.PI * 0.5);
    def.rotation.z = isVertical ? 0.38 : 0;
    def.rotation.x = isVertical ? 0 : 0.38;
    animGroup.add(def);
  }
  defHGeo.dispose();

  // 3. Spinning Rotor Assembly (rotor_pivot)
  const rotorPivot = markNamedPart(mountPivotAtLocal('rotor_pivot', animGroup, [0, L.rotorCenterY, 0], {
    role: 'wheel_rotor',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 16, spinAxis: 'y' }
  }));

  const rotorDishGeo = makeLatheProfile([
    [0, -0.012 * S],
    [L.rPocketOuter * 0.99, -0.012 * S],
    [L.rPocketOuter, L.dialLocalY],
    [0, L.dialLocalY]
  ], segRadial, null, 28);
  const rotorDish = markNamedPart(makeMesh('rotor_wheelhead_dish', rotorDishGeo, matWoodDark));
  rotorPivot.add(rotorDish);
  rotorDishGeo.dispose();

  mountSurfaceDecal('rotor_number_ring_decal', rotorDish, matDialDecal, [L.rPocketOuter * 1.92, L.rPocketOuter * 1.92], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.0038 * S,
    parent: rotorPivot
  });

  // Raised Brass Pocket Separator Ring & 3D Radial Frets
  const pocketRimGeo = new THREE.TorusGeometry(L.rPocketOuter * 0.72, 0.0065 * S, 8, segRadial);
  const pocketRim = makeMesh('rotor_pocket_brass_ring', pocketRimGeo, matBrass);
  pocketRim.rotation.x = Math.PI * 0.5;
  pocketRim.position.set(0, L.dialLocalY + 0.0055 * S, 0);
  rotorPivot.add(pocketRim);
  pocketRimGeo.dispose();

  const outerRotorTrimGeo = new THREE.TorusGeometry(L.rPocketOuter * 0.975, 0.008 * S, 8, segRadial);
  const outerRotorTrim = makeMesh('rotor_outer_brass_ring', outerRotorTrimGeo, matBrass);
  outerRotorTrim.rotation.x = Math.PI * 0.5;
  outerRotorTrim.position.set(0, L.dialLocalY + 0.004 * S, 0);
  rotorPivot.add(outerRotorTrim);
  outerRotorTrimGeo.dispose();

  const fretLen = (L.rPocketOuter * 0.71) - (L.rPocketOuter * 0.54);
  const fretMidR = L.rPocketOuter * 0.625;
  const fretGeo = bakeConvexEdgeHighlight(makeRoundedBox(fretLen, 0.011 * S, 0.0048 * S, 0.0014 * S, 1, 2.4));
  const fretCount = 19;
  for (let i = 0; i < fretCount; i++) {
    const a = (i / fretCount) * Math.PI * 2;
    const fret = makeMesh(`rotor_fret_${i + 1}`, fretGeo, matBrass);
    fret.position.set(Math.cos(a) * fretMidR, L.dialLocalY + 0.0065 * S, Math.sin(a) * fretMidR);
    fret.rotation.y = -a;
    rotorPivot.add(fret);
  }
  fretGeo.dispose();

  // Seated Ivory Roulette Ball inside Pocket
  const ballGeo = new THREE.SphereGeometry(L.rBall, 14, 10);
  const ballMesh = markNamedPart(makeMesh('roulette_ivory_ball', ballGeo, matIvory));
  ballMesh.position.set(0, L.dialLocalY + L.rBall * 0.82, L.rPocketOuter * 0.62);
  rotorPivot.add(ballMesh);
  ballGeo.dispose();

  // Central Conical Hub & Brass Turret
  const coneGeo = makeLatheProfile([
    [0, L.dialLocalY - 0.006 * S],
    [L.rPocketOuter * 0.54, L.dialLocalY - 0.006 * S],
    [L.rPocketOuter * 0.51, L.dialLocalY + 0.018 * S],
    [L.rTurretBase * 1.12, L.dialLocalY + 0.044 * S],
    [0, L.dialLocalY + 0.044 * S]
  ], segRadial, null, 28);
  const coneMesh = markNamedPart(makeMesh('rotor_center_cone', coneGeo, matWood));
  rotorPivot.add(coneMesh);
  coneGeo.dispose();

  const turretGeo = makeLatheProfile([
    [0, L.dialLocalY + 0.032 * S],
    [L.rTurretBase * 1.05, L.dialLocalY + 0.032 * S],
    [L.rTurretBase * 0.88, L.dialLocalY + 0.062 * S],
    [L.rTurretBase * 0.54, L.dialLocalY + 0.095 * S],
    [L.rTurretBase * 0.72, L.dialLocalY + 0.122 * S],
    [L.rTurretBase * 0.42, L.dialLocalY + L.turretH * 0.88],
    [L.rTurretBase * 0.14, L.turretTopY],
    [0, L.turretTopY]
  ], lodSeg(24, 16), null, 26);
  const turretMesh = markNamedPart(makeMesh('rotor_brass_turret', turretGeo, matBrass));
  rotorPivot.add(turretMesh);
  turretGeo.dispose();

  const armCount = L.isGrandCrown ? 6 : 4;
  const armLen = L.rOuter * 0.24;
  const armY = L.dialLocalY + 0.108 * S;
  const knobGeo = new THREE.SphereGeometry(0.0165 * S, 10, 8);
  for (let i = 0; i < armCount; i++) {
    const a = (i / armCount) * Math.PI * 2;
    const pA = [Math.cos(a) * L.rTurretBase * 0.35, armY, Math.sin(a) * L.rTurretBase * 0.35];
    const pB = [Math.cos(a) * armLen, armY + 0.012 * S, Math.sin(a) * armLen];
    makeStrutBetween(`turret_arm_${i + 1}`, pA, pB, [0.009 * S, 0.0065 * S], matBrass, {
      embed: 0.010 * S, radialSeg: 8, parent: rotorPivot
    });
    const knob = makeMesh(`turret_knob_${i + 1}`, knobGeo, matBrass);
    knob.position.set(pB[0], pB[1], pB[2]);
    rotorPivot.add(knob);
  }
  knobGeo.dispose();

  if (L.isGrandCrown) {
    const crownRingGeo = new THREE.TorusGeometry(L.rTurretBase * 0.52, 0.0085 * S, 8, 18);
    const crownRing = makeMesh('turret_crown_ring', crownRingGeo, matBrass);
    crownRing.rotation.x = Math.PI * 0.5;
    crownRing.position.set(0, L.turretTopY - 0.018 * S, 0);
    rotorPivot.add(crownRing);
    crownRingGeo.dispose();

    const crownGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.025 * S, 0)));
    const crownGem = markNamedPart(makeMesh('turret_crown_gem', crownGemGeo, matGlow, false));
    crownGem.position.set(0, L.turretTopY + 0.008 * S, 0);
    rotorPivot.add(crownGem);
    crownGemGeo.dispose();
  }

  // 4. Optional Rear Winning-Number Marquee & Front-Right Chip Tray (Structure Knob)
  let marqueeGroup = null;
  if (L.hasMarqueeAndChips) {
    marqueeGroup = makeGroup('marquee_assembly');
    animGroup.add(marqueeGroup);

    const mBaseGeo = makeLatheProfile([
      [0, 0],
      [0.088 * S, 0],
      [0.082 * S, 0.024 * S],
      [0.056 * S, 0.044 * S],
      [0, 0.044 * S]
    ], 18, null, 30);
    const mBase = markNamedPart(makeMesh('marquee_pedestal_base', mBaseGeo, matBrass));
    mBase.position.set(0, 0, L.marqueeZ);
    marqueeGroup.add(mBase);
    mBaseGeo.dispose();

    makeStrutBetween('marquee_plinth_bridge', [0, L.footH + L.plinthH * 0.45, -L.rOuter * 0.86], [0, 0.024 * S, L.marqueeZ], [0.024 * S, 0.020 * S], matIron, {
      embed: 0.024 * S, radialSeg: 8, parent: marqueeGroup
    });

    const mPostGeo = makeLatheProfile([
      [0, 0.032 * S],
      [0.024 * S, 0.032 * S],
      [0.019 * S, L.marqueePostH * 0.55],
      [0.028 * S, L.marqueePostH * 0.58],
      [0.017 * S, L.marqueePostH],
      [0, L.marqueePostH]
    ], 14, null, 28);
    const mPost = markNamedPart(makeMesh('marquee_stanchion_post', mPostGeo, matBrass));
    mPost.position.set(0, 0, L.marqueeZ);
    marqueeGroup.add(mPost);
    mPostGeo.dispose();

    const housingGeo = makeRecessedPanel(L.marqueeW, L.marqueeH, L.marqueeD, 0.024 * S, 0.014 * S, 0.008 * S, { upAxis: '+z' });
    const housingMesh = markNamedPart(makeMesh('marquee_display_housing', housingGeo, matWoodDark));
    housingMesh.position.set(0, L.marqueePostH + L.marqueeH * 0.42, L.marqueeZ);
    marqueeGroup.add(housingMesh);
    housingGeo.dispose();

    const bezelTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.marqueeW + 0.016 * S, 0.026 * S, L.marqueeD + 0.012 * S, 0.006 * S, 1, 2.8));
    const bezelTop = makeMesh('marquee_bezel_crown', bezelTrimGeo, matBrass);
    bezelTop.position.set(0, L.marqueePostH + L.marqueeH * 0.92 + 0.006 * S, L.marqueeZ);
    marqueeGroup.add(bezelTop);
    bezelTrimGeo.dispose();

    const rearPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.marqueeW * 0.78, L.marqueeH * 0.72, 0.012 * S, 0.004 * S, 1, 2.8));
    const rearPlate = makeMesh('marquee_rear_plate', rearPlateGeo, matIron);
    rearPlate.position.set(0, L.marqueePostH + L.marqueeH * 0.42, L.marqueeZ - L.marqueeD * 0.5 - 0.003 * S);
    marqueeGroup.add(rearPlate);
    rearPlateGeo.dispose();

    mountSurfaceDecal('marquee_number_board', housingMesh, matMarqueeDecal, [L.marqueeW - 0.056 * S, L.marqueeH - 0.056 * S], {
      face: '+z',
      insideRecess: true,
      recessDepth: 0.014 * S,
      surfaceOffset: 0.003 * S,
      parent: marqueeGroup
    });

    // Front-Right Chip & Dolly Tray
    const trayGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.165 * S, 0.028 * S, 0.135 * S, 0.010 * S, 2, 2.5));
    const trayMesh = markNamedPart(makeMesh('casino_chip_tray', trayGeo, matWoodDark));
    trayMesh.position.set(L.trayX, 0.014 * S, L.trayZ);
    trayMesh.rotation.y = Math.PI * 0.26;
    animGroup.add(trayMesh);
    trayGeo.dispose();

    const trayFeltGeo = makeRoundedBox(0.140 * S, 0.008 * S, 0.110 * S, 0.004 * S, 1, 2.4);
    const trayFelt = makeMesh('casino_chip_tray_felt', trayFeltGeo, matFelt);
    trayFelt.position.set(L.trayX, 0.029 * S, L.trayZ);
    trayFelt.rotation.y = Math.PI * 0.26;
    animGroup.add(trayFelt);
    trayFeltGeo.dispose();

    makeStrutBetween('chip_tray_bridge', [Math.sin(trayAngle) * L.rOuter * 0.85, L.footH + 0.008 * S, Math.cos(trayAngle) * L.rOuter * 0.85], [L.trayX, 0.016 * S, L.trayZ], [0.020 * S, 0.016 * S], matBrass, {
      embed: 0.022 * S, radialSeg: 8, parent: animGroup
    });

    const chipGeo = makeLatheProfile([
      [0, 0],
      [L.rChip, 0],
      [L.rChip, L.chipH],
      [0, L.chipH]
    ], 14, null, 28);
    const stackSpecs = [
      { ox: -0.032 * S, oz: -0.014 * S, count: 5, mat: matChipA, tag: 'a' },
      { ox: 0.026 * S, oz: -0.020 * S, count: 4, mat: matChipB, tag: 'b' }
    ];
    for (const st of stackSpecs) {
      for (let c = 0; c < st.count; c++) {
        const chip = makeMesh(`casino_chip_${st.tag}_${c + 1}`, chipGeo, st.mat);
        const jx = (rand() - 0.5) * 0.003 * S;
        const jz = (rand() - 0.5) * 0.003 * S;
        chip.position.set(L.trayX + st.ox + jx, 0.032 * S + c * (L.chipH * 0.96), L.trayZ + st.oz + jz);
        animGroup.add(chip);
      }
    }
    chipGeo.dispose();

    const dollyGeo = makeLatheProfile([
      [0, 0],
      [0.016 * S, 0],
      [0.014 * S, 0.012 * S],
      [0.007 * S, 0.036 * S],
      [0.013 * S, 0.056 * S],
      [0.008 * S, 0.068 * S],
      [0, 0.072 * S]
    ], 14, null, 26);
    const dollyMesh = markNamedPart(makeMesh('croupier_glass_dolly', dollyGeo, matDollyGlass, false));
    dollyMesh.position.set(L.trayX + 0.010 * S, 0.031 * S, L.trayZ + 0.028 * S);
    animGroup.add(dollyMesh);
    dollyGeo.dispose();
  }

  // 5. Sockets & Analytical Colliders
  addSocket('top_stack', rotorPivot, [0, L.turretTopY + (L.isGrandCrown ? 0.028 * S : 0.004 * S), 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('interior_socket', rotorPivot, [0, L.dialLocalY + 0.014 * S, L.rPocketMid], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_1', animGroup, [L.trayX, 0.034 * S, L.trayZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider([plinthMesh, bowlMesh, rotorDish, turretMesh], {
    name: 'col_roulette_wheel',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (marqueeGroup) {
    addAutoCollider(marqueeGroup, {
      name: 'col_roulette_marquee',
      type: 'box',
      parentNode: animGroup,
      layer: 'prop'
    });
  }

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