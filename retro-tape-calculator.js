// Asset: retro_tape_calculator | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Blueprint: Chunky retro desktop printing calculator with sloped tactile keypad, VFD screen, hollow ink-ribbon bay, hinged cover lid, and rotary rear paper tape roll.
export const meta = {
  id: 'retro_tape_calculator',
  name: 'Retro Tape Calculator',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.42,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'interactive_prop', 'customizable_colorway'],
  sceneTags: ['retro', 'calculator', 'office', 'tech', 'printing', 'desk', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 26, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the hollow printer ink-ribbon bay for spare spools or diagnostic tokens',
    top_stack: 'Top surface of the hinged ribbon cover for small desk props or sticky notes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'putty_classic',
      options: ['putty_classic', 'braun_graphite', 'mint_retro']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bodyWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.48,
      min: 0.42,
      max: 0.58,
      step: 0.02
    },
    hasPaperRoll: {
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
      label: 'Classic Putty Desk Printer',
      values: { colorway: 'putty_classic', accentColor: '', bodyWidth: 0.48, hasPaperRoll: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Graphite Unit',
      values: { colorway: 'braun_graphite', accentColor: '', bodyWidth: 0.42, hasPaperRoll: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Wide Mint Ledger Machine',
      values: { colorway: 'mint_retro', accentColor: '', bodyWidth: 0.58, hasPaperRoll: true, openAmount: 0.7, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late-Night Audit Glow',
      values: { colorway: 'braun_graphite', accentColor: '#00E5FF', bodyWidth: 0.50, hasPaperRoll: true, openAmount: 0.5, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Service Bench Mode',
      values: { colorway: 'putty_classic', accentColor: '#FF9E2C', bodyWidth: 0.54, hasPaperRoll: false, openAmount: 0.8, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'retro_crt_terminal',
    'mechanical_desk_stapler',
    'rotary_office_telephone',
    'vintage_cassette_deck'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeBeveledExtrude, makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['putty_classic', 'braun_graphite', 'mint_retro'], 'putty_classic');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.42, 0.58, 0.48);
  const hasPaperRoll = options.hasPaperRoll !== undefined ? Boolean(options.hasPaperRoll) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasPaperRoll, openAmount, nightMode, scale: scaleVal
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
    putty_classic: {
      body: '#DCD5C7',
      trim: '#464B53',
      keyLight: '#F4EFE4',
      keyDark: '#59606B',
      heroKey: '#D95338',
      altKey: '#2E7D6B',
      steel: '#B8C4D0',
      paper: '#FBF7EC',
      vfd: '#39F2C6'
    },
    braun_graphite: {
      body: '#3B4048',
      trim: '#23272D',
      keyLight: '#C8CDD4',
      keyDark: '#2E333A',
      heroKey: '#E67E22',
      altKey: '#3B82C4',
      steel: '#A6B2BF',
      paper: '#F7F3E8',
      vfd: '#00E5FF'
    },
    mint_retro: {
      body: '#A9CEC2',
      trim: '#3D524E',
      keyLight: '#F6F4EC',
      keyDark: '#4D645F',
      heroKey: '#E05A47',
      altKey: '#E2A63B',
      steel: '#C4CFD9',
      paper: '#FDF9EF',
      vfd: '#6BFFB8'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.putty_classic;
  const vfdHex = resolveHex(accentColor, pal.vfd);
  const heroKeyHex = resolveHex(accentColor, pal.heroKey);

  const S = scaleVal;
  const bodyW = bodyWidth * S;
  const bodyD = 0.58 * S;
  const halfD = bodyD * 0.5;
  const footH = 0.016 * S;
  const splitZ = -0.02 * S;
  const rearBoxD = halfD + splitZ;
  const rearBoxH = 0.142 * S;
  const rearBoxZ = (-halfD + splitZ) * 0.5;
  const consoleW = bodyW - 0.008 * S;
  const uRear = splitZ - 0.018 * S;
  const uSlopeStart = 0.025 * S;
  const uFront = halfD;
  const vRear = rearBoxH - 0.016 * S;
  const vSlopeStart = 0.092 * S;
  const vFront = 0.042 * S;
  const deckPitch = Math.atan2(vSlopeStart - vFront, uFront - uSlopeStart);
  const deckMidY = footH + (vSlopeStart + vFront) * 0.5;
  const deckMidZ = (uSlopeStart + uFront) * 0.5;
  const deckLen = Math.hypot(uFront - uSlopeStart, vSlopeStart - vFront);
  const lidHingeY = footH + rearBoxH;
  const lidHingeZ = -halfD + 0.032 * S;
  const lidD = (splitZ - 0.012 * S) - lidHingeZ;
  const lidW = bodyW - 0.024 * S;
  const lidThick = 0.024 * S;
  const rRoll = 0.056 * S;
  const rCore = 0.016 * S;
  const rollW = Math.min(bodyW * 0.36, 0.165 * S);
  const rollY = footH + rearBoxH + 0.052 * S;
  const rollZ = -halfD - rRoll - 0.028 * S;
  const rWire = 0.0055 * S;
  const rSpool = 0.036 * S;
  const rPlaten = 0.016 * S;
  const rLed = 0.008 * S;
  const keyH = 0.024 * S;

  const L = strictLayout({
    S, bodyW, bodyD, halfD, footH, splitZ, rearBoxD, rearBoxH, rearBoxZ,
    consoleW, uRear, uSlopeStart, uFront, vRear, vSlopeStart, vFront,
    deckPitch, deckMidY, deckMidZ, deckLen,
    lidHingeY, lidHingeZ, lidD, lidW, lidThick,
    rRoll, rCore, rollW, rollY, rollZ, rWire, rSpool, rPlaten, rLed, keyH,
    hasPaperRoll
  });

  const matBody = makeMat('mat_calc_body', 'primary_surface', {
    color: pal.body, roughness: 0.46, metalness: 0.04,
    microTexture: true, microKind: 'panel_lines', weathering: roleProfile.weatheringPreset
  });
  const matTrim = makeMat('mat_calc_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.64, metalness: 0.06,
    microTexture: true, microKind: 'rubber'
  });
  const matRubber = makeMat('mat_calc_rubber', 'secondary_trim', {
    color: '#25282E', roughness: 0.84, metalness: 0.02,
    microTexture: true, microKind: 'rubber'
  });
  const matKeyLight = makeMat('mat_calc_key_light', 'primary_surface', {
    color: pal.keyLight, roughness: 0.38, metalness: 0.04
  });
  const matKeyDark = makeMat('mat_calc_key_dark', 'secondary_trim', {
    color: pal.keyDark, roughness: 0.42, metalness: 0.05
  });
  const matKeyHero = makeMat('mat_calc_key_hero', 'cloth_accent', {
    color: heroKeyHex, roughness: 0.36, metalness: 0.04
  });
  const matKeyAlt = makeMat('mat_calc_key_alt', 'cloth_accent', {
    color: pal.altKey, roughness: 0.38, metalness: 0.04
  });
  const matSteel = makeMat('mat_calc_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matPaper = makeMat('mat_calc_paper', 'cloth_accent', {
    color: pal.paper, roughness: 0.88, metalness: 0.0
  });
  const matRibbonBlack = makeMat('mat_calc_ribbon_black', 'secondary_trim', {
    color: '#202328', roughness: 0.78, metalness: 0.04
  });
  const matRibbonRed = makeMat('mat_calc_ribbon_red', 'cloth_accent', {
    color: '#C63637', roughness: 0.72, metalness: 0.04
  });
  const matGlass = makeMat('mat_calc_glass', 'glass_clear', {
    color: '#AEE8F8', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.26, depthWrite: false, side: THREE.FrontSide
  });
  const matPowerLed = makeMat('mat_calc_power_led', 'emissive_core', {
    color: vfdHex, roughness: 0.14, metalness: 0.10,
    emissive: vfdHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: vfdHex, dayEmissiveIntensity: 0.28,
    nightEmissive: vfdHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matVfdScreen = makeCanvasDecal('mat_calc_vfd_screen', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0D1719';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1D3338';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#183034';
    ctx2d.fillRect(22, 22, w - 44, 28);
    ctx2d.fillStyle = '#7CEFD6';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('M  GT  PRINT  TAX+', 32, 43, w - 64);
    ctx2d.fillStyle = '#39F2C6';
    ctx2d.font = 'bold 74px monospace';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('12,845.50', w - 28, 128, w - 56);
    ctx2d.fillStyle = '#FF7A59';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('ITEM 08', 32, 162, 160);
    ctx2d.fillStyle = '#39F2C6';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('DEC 2  5/4', w - 28, 162, 200);
  }, {
    width: 512, height: 192,
    roughness: 0.16, metalness: 0.08,
    transparent: false,
    emissive: vfdHex, emissiveIntensity: nightMode ? 1.25 : 0.26,
    dayEmissive: vfdHex, dayEmissiveIntensity: 0.26,
    nightEmissive: vfdHex, nightEmissiveIntensity: 1.25,
    nightUseAccent: true
  });

  const matBrandBadge = makeCanvasDecal('mat_calc_brand_badge', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#252930';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C9A45C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#F2EDE2';
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('DIGI-PRINT 12P', w * 0.5, 40, w - 24);
  }, { width: 256, height: 64, roughness: 0.28, metalness: 0.35, transparent: false });

  const matSpecPlate = makeCanvasDecal('mat_calc_spec_plate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2C3138';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#9EA8B4';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#E6ECF2';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('MODEL DP-1200  AC 240V 50Hz', 20, 42, w - 40);
    ctx2d.fillStyle = '#B8C2CC';
    ctx2d.font = '18px monospace';
    ctx2d.fillText('SER NO. 84-09271  MADE FOR DESK', 20, 74, w - 40);
    ctx2d.fillStyle = '#D95338';
    ctx2d.fillRect(20, 92, w - 40, 12);
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.30, transparent: false });

  const matReceiptDecal = makeCanvasDecal('mat_calc_receipt_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FBF7EC';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#252A30';
    ctx2d.font = 'bold 24px monospace';
    ctx2d.textAlign = 'right';
    ctx2d.fillText('450.00 +', w - 20, 46, w - 40);
    ctx2d.fillText('1,290.50 +', w - 20, 88, w - 40);
    ctx2d.fillStyle = '#C63637';
    ctx2d.fillText('185.00 -', w - 20, 130, w - 40);
    ctx2d.fillStyle = '#252A30';
    ctx2d.fillText('11,290.00 +', w - 20, 172, w - 40);
    ctx2d.fillRect(20, 190, w - 40, 4);
    ctx2d.fillStyle = '#C63637';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('12,845.50 *', w - 20, 228, w - 40);
  }, { width: 256, height: 256, roughness: 0.88, metalness: 0.0, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.putty_classic;
    const vHex = rHex(applied.accentColor, p.vfd);
    const hHex = rHex(applied.accentColor, p.heroKey);
    if (matByName.mat_calc_body) matByName.mat_calc_body.color.set(p.body);
    if (matByName.mat_calc_trim) matByName.mat_calc_trim.color.set(p.trim);
    if (matByName.mat_calc_key_light) matByName.mat_calc_key_light.color.set(p.keyLight);
    if (matByName.mat_calc_key_dark) matByName.mat_calc_key_dark.color.set(p.keyDark);
    if (matByName.mat_calc_key_hero) matByName.mat_calc_key_hero.color.set(hHex);
    if (matByName.mat_calc_key_alt) matByName.mat_calc_key_alt.color.set(p.altKey);
    if (matByName.mat_calc_steel) matByName.mat_calc_steel.color.set(p.steel);
    if (matByName.mat_calc_paper) matByName.mat_calc_paper.color.set(p.paper);
    if (matByName.mat_calc_power_led) {
      matByName.mat_calc_power_led.color.set(vHex);
      setDayEmissive(matByName.mat_calc_power_led, vHex, 0.28);
      setNightEmissive(matByName.mat_calc_power_led, vHex, 1.45);
    }
    if (matByName.mat_calc_vfd_screen) {
      setDayEmissive(matByName.mat_calc_vfd_screen, vHex, 0.26);
      setNightEmissive(matByName.mat_calc_vfd_screen, vHex, 1.25);
    }
  });

  // 1. Rubber Feet (4 corners grounded at y = 0)
  const footGeo = makeRoundedBox(0.054 * S, L.footH, 0.054 * S, 0.008 * S, 1, 2.4);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`calc_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.bodyW * 0.5 - 0.052 * S), L.footH * 0.5, sz * (L.halfD - 0.052 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // 2. Primary Body: Hollow Rear Printer Bay + Sloped Front Console Wedge
  const rearHousingGeo = makeRecessedPanel(
    L.bodyW, L.rearBoxH, L.rearBoxD,
    0.032 * S, L.rearBoxH * 0.62, 0.014 * S,
    { upAxis: '+y' }
  );
  const rearHousing = markNamedPart(makeMesh('calc_printer_housing', rearHousingGeo, matBody));
  rearHousing.position.set(0, L.footH + L.rearBoxH * 0.5, L.rearBoxZ);
  animGroup.add(rearHousing);
  rearHousingGeo.dispose();

  const consolePts = [
    [L.uRear, 0],
    [L.uFront, 0],
    [L.uFront, L.vFront],
    [L.uSlopeStart, L.vSlopeStart],
    [L.uRear, L.vRear]
  ];
  const consoleGeo = makeBeveledExtrude(consolePts, L.consoleW, 0.012 * S, {
    axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2
  });
  const consoleMesh = markNamedPart(makeMesh('calc_console_body', consoleGeo, matBody));
  consoleMesh.position.set(0, L.footH, 0);
  animGroup.add(consoleMesh);
  consoleGeo.dispose();

  // Side accent trim rails (stepped proud by 6mm)
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.024 * S, L.bodyD * 0.86, 0.005 * S, 1, 2.5));
  for (const sx of [-1, 1]) {
    const rail = makeMesh(`calc_side_rail_${sx > 0 ? 'l' : 'r'}`, railGeo, matTrim);
    rail.position.set(sx * (L.bodyW * 0.5 + 0.004 * S), L.footH + 0.032 * S, 0.01 * S);
    animGroup.add(rail);
  }
  railGeo.dispose();

  // Asymmetric right-flank pen/stylus clip holder (hero micro-asymmetry)
  const penClipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.026 * S, 0.085 * S, 0.006 * S, 1, 2.5));
  const penClip = makeMesh('calc_side_pen_clip', penClipGeo, matSteel);
  penClip.position.set(-(L.bodyW * 0.5 + 0.010 * S), L.footH + 0.078 * S, L.rearBoxZ + 0.01 * S);
  animGroup.add(penClip);
  penClipGeo.dispose();

  // 3. Tilted VFD Display Hood, Opaque Screen Decal & Clear Glass Lens
  const dispW = L.bodyW * 0.62;
  const dispH = 0.072 * S;
  const dispD = 0.048 * S;
  const dispGroup = markNamedPart(makeGroup('calc_display_hood'));
  dispGroup.position.set(-L.bodyW * 0.12, L.footH + L.vSlopeStart + 0.026 * S, L.uSlopeStart - 0.016 * S);
  dispGroup.rotation.x = -0.34;
  animGroup.add(dispGroup);

  const dispBezelGeo = makeRecessedPanel(dispW, dispH, dispD, 0.012 * S, 0.018 * S, 0.008 * S, { face: '+z' });
  const dispBezel = makeMesh('calc_display_bezel', dispBezelGeo, matTrim);
  dispGroup.add(dispBezel);
  dispBezelGeo.dispose();

  mountSurfaceDecal('calc_vfd_screen', dispBezel, matVfdScreen, [dispW - 0.028 * S, dispH - 0.026 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.014 * S,
    surfaceOffset: 0.003 * S,
    parent: dispGroup
  });

  const dispGlassGeo = makeRoundedBox(dispW - 0.024 * S, dispH - 0.022 * S, 0.006 * S, 0.002 * S, 1, 2.2);
  const dispGlass = makeMesh('calc_display_glass', dispGlassGeo, matGlass, false);
  dispGlass.position.set(0, 0, dispD * 0.5 - 0.006 * S);
  dispGroup.add(dispGlass);
  dispGlassGeo.dispose();

  // Power LED + Brand Nameplate beside display
  const ledBezelGeo = makeLatheProfile([
    [0, 0], [L.rLed * 1.45, 0], [L.rLed * 1.45, 0.008 * S], [L.rLed * 1.15, 0.011 * S], [0, 0.011 * S]
  ], 12);
  const ledBezel = makeMesh('calc_power_led_bezel', ledBezelGeo, matSteel);
  ledBezel.position.set(L.bodyW * 0.32, L.footH + L.vSlopeStart + 0.016 * S, L.uSlopeStart - 0.014 * S);
  ledBezel.rotation.x = L.deckPitch;
  animGroup.add(ledBezel);
  ledBezelGeo.dispose();

  const ledLens = makeMesh('calc_power_led', new THREE.SphereGeometry(L.rLed, 10, 8), matPowerLed, false);
  ledLens.position.set(L.bodyW * 0.32, L.footH + L.vSlopeStart + 0.024 * S, L.uSlopeStart - 0.012 * S);
  animGroup.add(ledLens);

  const badgePlateGeo = makeRoundedBox(L.bodyW * 0.24, 0.028 * S, 0.010 * S, 0.003 * S, 1, 2.4);
  const badgePlate = makeMesh('calc_brand_plate', badgePlateGeo, matTrim);
  badgePlate.position.set(L.bodyW * 0.30, L.footH + L.vSlopeStart + 0.044 * S, L.uSlopeStart - 0.044 * S);
  badgePlate.rotation.x = -0.34;
  animGroup.add(badgePlate);
  badgePlateGeo.dispose();

  mountSurfaceDecal('calc_brand_decal', badgePlate, matBrandBadge, [L.bodyW * 0.22, 0.024 * S], {
    face: '+z',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  // 4. Sloped Keyboard Deck: Recessed Switch Plate, Slide Switches & Chunky Keycap Matrix
  const deckGroup = markNamedPart(makeGroup('calc_keyboard_deck'));
  deckGroup.position.set(0, L.deckMidY, L.deckMidZ);
  deckGroup.rotation.x = L.deckPitch;
  animGroup.add(deckGroup);

  const keyWellW = L.consoleW - 0.044 * S;
  const keyWellD = L.deckLen - 0.042 * S;
  const keyWellGeo = makeRoundedBox(keyWellW, 0.014 * S, keyWellD, 0.006 * S, 1, 2.4);
  const keyWell = makeMesh('calc_key_well', keyWellGeo, matTrim);
  keyWell.position.set(0, -0.003 * S, 0);
  deckGroup.add(keyWell);
  keyWellGeo.dispose();

  // Tactile slide switches along top-left of deck (Print/NP, Decimal, Round)
  const swTrackGeo = makeRoundedBox(0.056 * S, 0.010 * S, 0.018 * S, 0.003 * S, 1, 2.4);
  const swKnobGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.018 * S, 0.014 * S, 0.003 * S, 1, 2.6));
  for (let i = 0; i < 3; i++) {
    const sx = -keyWellW * 0.34 + i * (keyWellW * 0.22);
    const sz = -keyWellD * 0.42;
    const track = makeMesh(`calc_switch_track_${i + 1}`, swTrackGeo, matRubber);
    track.position.set(sx, 0.004 * S, sz);
    deckGroup.add(track);
    const knob = makeMesh(`calc_switch_knob_${i + 1}`, swKnobGeo, i === 0 ? matKeyHero : matSteel);
    knob.position.set(sx + (i === 1 ? 0.012 * S : -0.010 * S), 0.013 * S, sz);
    deckGroup.add(knob);
  }
  swTrackGeo.dispose();
  swKnobGeo.dispose();

  // Sculpted Keycap Matrix (5 columns x 4 rows, with iconic tall Hero '+' key & wide '0' key)
  const cols = 5;
  const rows = 4;
  const padX = 0.012 * S;
  const usableW = keyWellW - padX * 2;
  const colStep = usableW / cols;
  const keyW = colStep * 0.80;
  const keyD = 0.036 * S;
  const rowStartZ = -keyWellD * 0.22;
  const rowStepZ = (keyWellD * 0.62) / (rows - 1);

  const stdKeyGeo = makeRoundedBox(keyW, L.keyH, keyD, 0.0055 * S, { segments: 1, smoothness: 2.35, taper: 0.82 });
  const tallKeyGeo = makeRoundedBox(keyW, L.keyH * 1.12, keyD + rowStepZ, 0.006 * S, { segments: 1, smoothness: 2.35, taper: 0.84 });
  const wideKeyGeo = makeRoundedBox(keyW + colStep, L.keyH, keyD, 0.0055 * S, { segments: 1, smoothness: 2.35, taper: 0.84 });

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      // Skip cells occupied by tall '+' key (col 4, rows 2 & 3) and wide '0' key (row 3, cols 1 & 2)
      if (c === 4 && r === 3) continue;
      if (r === 3 && c === 2) continue;

      const kx = -usableW * 0.5 + (c + 0.5) * colStep;
      const kz = rowStartZ + r * rowStepZ;

      if (c === 4 && r === 2) {
        const plusKey = markNamedPart(makeMesh('calc_key_plus_hero', tallKeyGeo, matKeyHero));
        plusKey.position.set(kx, L.keyH * 0.48, kz + rowStepZ * 0.5);
        deckGroup.add(plusKey);
        continue;
      }
      if (r === 3 && c === 1) {
        const zeroKey = makeMesh('calc_key_zero_wide', wideKeyGeo, matKeyLight);
        zeroKey.position.set(kx + colStep * 0.5, L.keyH * 0.42, kz);
        deckGroup.add(zeroKey);
        continue;
      }

      let kMat = matKeyLight;
      if (c === 0 && r === 0) kMat = matKeyHero;
      else if (c === 0 && r === 1) kMat = matKeyAlt;
      else if (c === 0 || c === 4 || r === 0) kMat = matKeyDark;

      const keyMesh = makeMesh(`calc_key_r${r + 1}_c${c + 1}`, stdKeyGeo, kMat);
      keyMesh.position.set(kx, L.keyH * 0.42, kz);
      deckGroup.add(keyMesh);
    }
  }
  stdKeyGeo.dispose();
  tallKeyGeo.dispose();
  wideKeyGeo.dispose();

  // 5. Interior Printer Mechanism inside Hollow Bay (Visible when lid opens!)
  const bayFloorY = L.footH + L.rearBoxH * 0.40;
  const platenGeo = makeLatheProfile([
    [0, -L.rollW * 0.54], [L.rPlaten, -L.rollW * 0.54],
    [L.rPlaten, L.rollW * 0.54], [0, L.rollW * 0.54]
  ], 14);
  const platen = markNamedPart(makeMesh('calc_print_platen', platenGeo, matRubber));
  platen.rotation.z = Math.PI * 0.5;
  platen.position.set(0, bayFloorY + L.rPlaten + 0.012 * S, L.rearBoxZ - 0.036 * S);
  animGroup.add(platen);
  platenGeo.dispose();

  const printHeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.032 * S, 0.038 * S, 0.005 * S, 1, 2.6));
  const printHead = makeMesh('calc_print_head', printHeadGeo, matSteel);
  printHead.position.set(0.018 * S, bayFloorY + 0.024 * S, L.rearBoxZ + 0.014 * S);
  animGroup.add(printHead);
  printHeadGeo.dispose();

  const spoolGeo = makeLatheProfile([
    [0, 0], [L.rSpool, 0], [L.rSpool, 0.005 * S], [L.rSpool * 0.72, 0.006 * S],
    [L.rSpool * 0.72, 0.024 * S], [L.rSpool, 0.025 * S], [L.rSpool, 0.030 * S], [0, 0.030 * S]
  ], 16);
  const spoolL = markNamedPart(makeMesh('calc_ribbon_spool_l', spoolGeo, matRibbonBlack));
  spoolL.position.set(L.bodyW * 0.25, bayFloorY + 0.002 * S, L.rearBoxZ + 0.018 * S);
  animGroup.add(spoolL);
  const spoolR = markNamedPart(makeMesh('calc_ribbon_spool_r', spoolGeo, matRibbonRed));
  spoolR.position.set(-L.bodyW * 0.25, bayFloorY + 0.002 * S, L.rearBoxZ + 0.018 * S);
  animGroup.add(spoolR);
  spoolGeo.dispose();

  const ribbonBandGeo = makeTaperedTube([
    [L.bodyW * 0.25, bayFloorY + 0.018 * S, L.rearBoxZ + 0.018 * S],
    [0.04 * S, bayFloorY + 0.020 * S, L.rearBoxZ - 0.016 * S],
    [-0.04 * S, bayFloorY + 0.020 * S, L.rearBoxZ - 0.016 * S],
    [-L.bodyW * 0.25, bayFloorY + 0.018 * S, L.rearBoxZ + 0.018 * S]
  ], 0.006 * S, 12, 6, { profile: 'ribbon', aspect: 2.2, normalHint: [0, 1, 0] });
  const ribbonBand = makeMesh('calc_ink_ribbon_band', ribbonBandGeo, matRibbonBlack);
  animGroup.add(ribbonBand);
  ribbonBandGeo.dispose();

  // 6. Hinged Ribbon Cover Lid (`lid_pivot` -> `lid_open_offset`)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-75, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.25, 0, 0] });

  const lidGeo = makeRoundedBox(L.lidW, L.lidThick, L.lidD, 0.008 * S, { segments: 1, smoothness: 2.4, taper: 0.94 });
  const lidMesh = markNamedPart(makeMesh('calc_ribbon_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidThick * 0.5, L.lidD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidWindowGeo = makeRoundedBox(L.lidW * 0.58, 0.008 * S, L.lidD * 0.42, 0.003 * S, 1, 2.2);
  const lidWindow = makeMesh('calc_lid_window', lidWindowGeo, matGlass, false);
  lidWindow.position.set(0, L.lidThick + 0.001 * S, L.lidD * 0.56);
  lidOffset.add(lidWindow);
  lidWindowGeo.dispose();

  const tearBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.rollW + 0.032 * S, 0.008 * S, 0.018 * S, 0.002 * S, 1, 3.0));
  const tearBar = markNamedPart(makeMesh('calc_tear_bar', tearBarGeo, matSteel));
  tearBar.position.set(0, L.lidThick + 0.005 * S, 0.022 * S);
  tearBar.rotation.x = -0.22;
  lidOffset.add(tearBar);
  tearBarGeo.dispose();

  const lidLatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.010 * S, 0.016 * S, 0.003 * S, 1, 2.6));
  const lidLatch = makeMesh('calc_lid_latch', lidLatchGeo, matTrim);
  lidLatch.position.set(0, L.lidThick * 0.5, L.lidD + 0.004 * S);
  lidOffset.add(lidLatch);
  lidLatchGeo.dispose();

  // 7. Rear Wire Paper-Roll Cradle, Rotary Paper Roll & Printed Receipt Tape (hasPaperRoll)
  if (L.hasPaperRoll) {
    const armX = L.rollW * 0.5 + 0.014 * S;
    for (const sx of [-1, 1]) {
      const wirePts = [
        [sx * armX, L.footH + L.rearBoxH * 0.55, -L.halfD + 0.018 * S],
        [sx * armX, L.footH + L.rearBoxH * 0.72, -L.halfD - 0.028 * S],
        [sx * armX, L.rollY, L.rollZ]
      ];
      const wireGeo = makeTaperedTube(wirePts, L.rWire, 12, 8, { capEnds: true });
      const wireArm = makeMesh(`calc_cradle_arm_${sx > 0 ? 'l' : 'r'}`, wireGeo, matSteel);
      animGroup.add(wireArm);
      wireGeo.dispose();
    }

    const axleGeo = makeLatheProfile([
      [0, -(armX + 0.006 * S)], [L.rWire * 1.15, -(armX + 0.006 * S)],
      [L.rWire * 1.15, armX + 0.006 * S], [0, armX + 0.006 * S]
    ], 10);
    const axle = makeMesh('calc_roll_axle', axleGeo, matSteel);
    axle.rotation.z = Math.PI * 0.5;
    axle.position.set(0, L.rollY, L.rollZ);
    animGroup.add(axle);
    axleGeo.dispose();

    const rollPivot = markNamedPart(mountPivotAtLocal('paper_roll_pivot', animGroup, [0, L.rollY, L.rollZ], {
      role: 'paper_roll',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-360, 360] }
    }));

    const rollGeo = makeLatheProfile([
      [0, -L.rollW * 0.5], [L.rRoll, -L.rollW * 0.5],
      [L.rRoll, L.rollW * 0.5], [0, L.rollW * 0.5]
    ], 22);
    const rollMesh = markNamedPart(makeMesh('calc_paper_roll', rollGeo, matPaper));
    rollMesh.rotation.z = Math.PI * 0.5;
    rollPivot.add(rollMesh);
    rollGeo.dispose();

    const coreGeo = makeLatheProfile([
      [0, -(L.rollW * 0.5 + 0.003 * S)], [L.rCore, -(L.rollW * 0.5 + 0.003 * S)],
      [L.rCore, L.rollW * 0.5 + 0.003 * S], [0, L.rollW * 0.5 + 0.003 * S]
    ], 12);
    const coreMesh = makeMesh('calc_paper_core', coreGeo, matTrim);
    coreMesh.rotation.z = Math.PI * 0.5;
    rollPivot.add(coreMesh);
    coreGeo.dispose();

    // Paper feed bridge entering rear slot
    const feedStripGeo = makeTaperedTube([
      [0, L.rollY - L.rRoll * 0.45, L.rollZ + L.rRoll * 0.72],
      [0, L.footH + L.rearBoxH * 0.86, -L.halfD - 0.010 * S],
      [0, L.footH + L.rearBoxH * 0.78, -L.halfD + 0.020 * S]
    ], L.rollW * 0.46, 10, 6, { profile: 'ribbon', aspect: 0.05, normalHint: [0, 1, 0] });
    const feedStrip = makeMesh('calc_paper_feed_strip', feedStripGeo, matPaper);
    animGroup.add(feedStrip);
    feedStripGeo.dispose();

    // Emerging printed receipt curl anchored cleanly behind the tear bar on lidOffset
    const tapeH = 0.145 * S;
    const tapeGeo = makeSubdividedSheet(L.rollW * 0.92, tapeH, 0.0025 * S, {
      segX: 4, segY: 10, curveZ: -0.042 * S, slopeZ: -0.025 * S, centered: false
    });
    const tapeMesh = markNamedPart(makeMesh('calc_printed_tape', tapeGeo, matPaper));
    tapeMesh.position.set(0, L.lidThick + 0.002 * S, 0.012 * S);
    lidOffset.add(tapeMesh);
    tapeGeo.dispose();

    mountSurfaceDecal('calc_receipt_print', tapeMesh, matReceiptDecal, [L.rollW * 0.84, tapeH * 0.84], {
      face: '+z',
      surfaceOffset: 0.003 * S,
      conformToSurface: 'auto',
      parent: lidOffset
    });
  }

  // 8. Back-3/4 Polish: Rear Ventilation Louvers, Power Strain-Relief Grommet & Spec Nameplate
  const ventGeo = makeRoundedBox(L.bodyW * 0.34, 0.008 * S, 0.010 * S, 0.002 * S, 1, 2.2);
  for (let v = 0; v < 4; v++) {
    const vent = makeMesh(`calc_rear_vent_${v + 1}`, ventGeo, matTrim);
    vent.position.set(L.bodyW * 0.18, L.footH + 0.036 * S + v * 0.018 * S, -L.halfD - 0.002 * S);
    animGroup.add(vent);
  }
  ventGeo.dispose();

  const grommetGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.014 * S, 0.018 * S], [0.009 * S, 0.032 * S], [0, 0.032 * S]
  ], 10);
  const grommet = makeMesh('calc_power_grommet', grommetGeo, matRubber);
  grommet.rotation.x = -Math.PI * 0.5;
  grommet.position.set(-L.bodyW * 0.34, L.footH + 0.038 * S, -L.halfD + 0.008 * S);
  animGroup.add(grommet);
  grommetGeo.dispose();

  mountSurfaceDecal('calc_rear_spec_plate', rearHousing, matSpecPlate, [L.bodyW * 0.34, 0.056 * S], {
    face: '-z',
    offsetUV: [-L.bodyW * 0.14, 0.010 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 9. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, bayFloorY + 0.035 * S, L.rearBoxZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidThick + 0.004 * S, L.lidD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_calc_body',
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