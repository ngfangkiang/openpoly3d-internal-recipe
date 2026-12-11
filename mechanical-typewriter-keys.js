// Asset: mechanical_typewriter_keys | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Stepped mechanical typewriter keybank with sculpted chrome-ringed keycaps, hinged hood, and articulated key/typebar action.

export const meta = {
  id: 'mechanical_typewriter_keys',
  name: 'Mechanical Typewriter Keys',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.52,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_mechanism', 'openable_container', 'customizable_colorway'],
  sceneTags: ['retro', 'typewriter', 'keys', 'mechanical', 'vintage', 'desk', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Recessed ribbon and typebar well beneath the hinged inspection hood',
    top_stack: 'Upper center of the hinged ribbon hood for small desk accessories',
    slot_1: 'Rear paper feed crest behind the ribbon bay for sheets or notes'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'vintage_ebony',
      options: ['vintage_ebony', 'mint_olivetti', 'brass_steampunk']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    keybankWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.72,
      min: 0.56,
      max: 0.88,
      step: 0.04
    },
    hasTypebarBasket: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    keyPressAmount: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Vintage Ebony Typewriter',
      values: { colorway: 'vintage_ebony', accentColor: '', keybankWidth: 0.72, hasTypebarBasket: true, keyPressAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Mint Keydeck',
      values: { colorway: 'mint_olivetti', accentColor: '', keybankWidth: 0.56, hasTypebarBasket: false, keyPressAmount: 0.0, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Brass Automaton',
      values: { colorway: 'brass_steampunk', accentColor: '', keybankWidth: 0.88, hasTypebarBasket: true, keyPressAmount: 0.8, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Midnight Writer Desk',
      values: { colorway: 'vintage_ebony', accentColor: '#FF9E2C', keybankWidth: 0.76, hasTypebarBasket: true, keyPressAmount: 0.6, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Studio Keybank',
      values: { colorway: 'mint_olivetti', accentColor: '#00E5FF', keybankWidth: 0.80, hasTypebarBasket: false, keyPressAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'vintage_rotary_telephone',
    'brass_banker_desk_lamp',
    'retro_cassette_deck',
    'mechanical_desk_clock'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['vintage_ebony', 'mint_olivetti', 'brass_steampunk'], 'vintage_ebony');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const keybankWidth = clamp(options.keybankWidth, 0.56, 0.88, 0.72);
  const hasTypebarBasket = options.hasTypebarBasket !== undefined ? Boolean(options.hasTypebarBasket) : true;
  const keyPressAmount = clamp(options.keyPressAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, keybankWidth, hasTypebarBasket, keyPressAmount, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: 'interactive_prop',
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    vintage_ebony:   { chassis: '#2E333B', keyCap: '#FFF6E5', keyText: '#23272E', chrome: '#C4CFD9', brass: '#D4A24C', rubber: '#22262C', ribbon: '#8C2D38', jewel: '#FF9E2C' },
    mint_olivetti:   { chassis: '#5AA698', keyCap: '#F7F3E8', keyText: '#253330', chrome: '#CED8E2', brass: '#D9AE59', rubber: '#2B3136', ribbon: '#C93B4B', jewel: '#00E5FF' },
    brass_steampunk: { chassis: '#5A3A22', keyCap: '#2B2623', keyText: '#F2D28B', chrome: '#B8C4D0', brass: '#E0AE4E', rubber: '#1F1B18', ribbon: '#3B6E52', jewel: '#FF3B6B' }
  };
  const pal = PALETTES[colorway] || PALETTES.vintage_ebony;
  const jewelHex = resolveHex(accentColor, pal.jewel);

  const S = scaleVal;
  const smoothVal = roleProfile.smoothness || 2.35;
  const baseW = keybankWidth * S;
  const baseH = 0.135 * S;
  const baseD = 0.54 * S;
  const footH = 0.030 * S;
  const keyDeckY = footH + baseH;
  const basketW = baseW * 0.90;
  const basketH = 0.135 * S;
  const basketD = 0.22 * S;
  const basketZ = -baseD * 0.17;
  const hoodW = basketW * 0.96;
  const hoodD = basketD * 0.92;
  const hoodThick = 0.022 * S;
  const lidHingeY = keyDeckY + basketH - 0.010 * S;
  const lidHingeZ = basketZ - basketD * 0.44;
  const rKey = Math.min(0.030 * S, (baseW * 0.84) / 16.5);
  const keyPitchX = (baseW * 0.80) / 7;
  const rowPitchZ = 0.072 * S;
  const keyFrontZ = baseD * 0.255;
  const platenY = keyDeckY + basketH + 0.048 * S;
  const platenZ = lidHingeZ - 0.075 * S;
  const rPlaten = 0.038 * S;
  const L = strictLayout({
    S, smoothVal, baseW, baseH, baseD, footH, keyDeckY,
    basketW, basketH, basketD, basketZ, hoodW, hoodD, hoodThick,
    lidHingeY, lidHingeZ, rKey, keyPitchX, rowPitchZ, keyFrontZ,
    platenY, platenZ, rPlaten
  });

  const matChassis = makeMat('mat_tw_chassis', 'primary_surface', {
    color: pal.chassis, roughness: 0.40, metalness: 0.18, hdrMetalness: 0.36,
    clearcoat: 0.30, clearcoatRoughness: 0.28, microTexture: true, microKind: 'panel_lines'
  });
  const matRubber = makeMat('mat_tw_rubber', 'secondary_trim', {
    color: pal.rubber, roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matChrome = makeMat('mat_tw_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
  });
  const matBrass = makeMat('mat_tw_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
  });
  const matKeyCap = makeMat('mat_tw_keycap', 'primary_surface', {
    color: pal.keyCap, roughness: 0.14, metalness: 0.04, clearcoat: 0.45, clearcoatRoughness: 0.14
  });
  const matRibbon = makeMat('mat_tw_ribbon', 'cloth_accent', {
    color: pal.ribbon, roughness: 0.82, metalness: 0.02, microTexture: true, microKind: 'cloth_fold'
  });
  const matJewel = makeMat('mat_tw_indicator', 'emissive_core', {
    color: jewelHex, roughness: 0.12, metalness: 0.15,
    emissive: jewelHex, emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: jewelHex, dayEmissiveIntensity: 0.18,
    nightEmissive: jewelHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.vintage_ebony;
    const jHex = rHex(applied.accentColor, p.jewel);
    if (matByName.mat_tw_chassis) matByName.mat_tw_chassis.color.set(p.chassis);
    if (matByName.mat_tw_rubber) matByName.mat_tw_rubber.color.set(p.rubber);
    if (matByName.mat_tw_chrome) matByName.mat_tw_chrome.color.set(p.chrome);
    if (matByName.mat_tw_brass) matByName.mat_tw_brass.color.set(p.brass);
    if (matByName.mat_tw_keycap) matByName.mat_tw_keycap.color.set(p.keyCap);
    if (matByName.mat_tw_ribbon) matByName.mat_tw_ribbon.color.set(p.ribbon);
    if (matByName.mat_tw_indicator) {
      matByName.mat_tw_indicator.color.set(jHex);
      setDayEmissive(matByName.mat_tw_indicator, jHex, 0.18);
      setNightEmissive(matByName.mat_tw_indicator, jHex, 1.35);
    }
  });

  // 1. Primary Chassis Base & Four Rubber Bumper Feet
  const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW, L.baseH, L.baseD, 0.022 * S, 2, L.smoothVal, 0.96));
  const baseMesh = markNamedPart(makeMesh('tw_chassis_base', baseGeo, matChassis));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.039 * S, 0.010 * S],
    [0.034 * S, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], lodSeg(12, 8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`tw_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      foot.position.set(sx * (L.baseW * 0.5 - 0.062 * S), 0, sz * (L.baseD * 0.5 - 0.062 * S));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  // Recessed Front Keybed Tray (holds felt liner & keystems)
  const keybedW = L.baseW * 0.88;
  const keybedD = L.baseD * 0.50;
  const keybedGeo = makeRecessedPanel(keybedW, 0.034 * S, keybedD, 0.024 * S, 0.020 * S, 0.007 * S, { upAxis: '+y' });
  const keybedMesh = markNamedPart(makeMesh('tw_keybed_tray', keybedGeo, matRubber));
  keybedMesh.position.set(0, L.keyDeckY + 0.007 * S, L.baseD * 0.21);
  animGroup.add(keybedMesh);
  keybedGeo.dispose();

  // Sculpted Side Cheek Bolsters (stepped profile for iconic side & back_34 silhouette)
  const cheekPts = [
    [-L.baseD * 0.46, 0],
    [L.baseD * 0.45, 0],
    [L.baseD * 0.45, L.baseH * 0.72],
    [L.baseD * 0.04, L.baseH * 1.12],
    [-L.baseD * 0.04, L.baseH + L.basketH * 0.92],
    [-L.baseD * 0.46, L.baseH + L.basketH * 0.92]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.034 * S, 0.008 * S, {
    axis: 'x', cornerRadius: 0.014 * S, bevelSegments: 2
  }));
  for (const sx of [-1, 1]) {
    const cheek = makeMesh(`tw_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matChassis);
    cheek.position.set(sx * (L.baseW * 0.5 - 0.004 * S), L.footH + 0.010 * S, 0);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  // Upper Rear Hollow Basket Housing (true recessed cavity)
  const basketGeo = makeRecessedPanel(L.basketW, L.basketH, L.basketD, 0.032 * S, L.basketH * 0.72, 0.012 * S, { upAxis: '+y' });
  const basketMesh = markNamedPart(makeMesh('tw_basket_housing', basketGeo, matChassis));
  basketMesh.position.set(0, L.keyDeckY + L.basketH * 0.5 - 0.012 * S, L.basketZ);
  animGroup.add(basketMesh);
  basketGeo.dispose();

  // Rear Ventilation Louver Panel & Brass Rivets (back_34 detail)
  const rearVentGeo = makeRecessedPanel(L.baseW * 0.62, L.baseH * 0.56, 0.022 * S, 0.014 * S, 0.012 * S, 0.005 * S, { face: '-z' });
  const rearVent = makeMesh('tw_rear_vent_panel', rearVentGeo, matRubber);
  rearVent.position.set(0, L.footH + L.baseH * 0.50, -L.baseD * 0.5 - 0.004 * S);
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  const rRivet = 0.009 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);
  for (const sx of [-1, 1]) {
    const rFront = makeMesh(`tw_rivet_front_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
    rFront.position.set(sx * (L.baseW * 0.42), L.footH + L.baseH * 0.50, L.baseD * 0.5 + 0.004 * S);
    animGroup.add(rFront);
    const rBack = makeMesh(`tw_rivet_back_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
    rBack.position.set(sx * (L.baseW * 0.40), L.footH + L.baseH * 0.50, -L.baseD * 0.5 - 0.004 * S);
    animGroup.add(rBack);
  }
  rivetGeo.dispose();

  // Brass Status Indicator Jewel & Bezel on Right Shoulder (asymmetric focal accent)
  const jewelBezelGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.026 * S, 0.008 * S], [0.018 * S, 0.016 * S], [0, 0.016 * S]
  ], lodSeg(12, 8));
  const jewelBezel = makeMesh('tw_indicator_bezel', jewelBezelGeo, matBrass);
  jewelBezel.position.set(L.baseW * 0.36, L.keyDeckY + 0.016 * S, L.baseD * 0.02);
  animGroup.add(jewelBezel);
  jewelBezelGeo.dispose();

  const jewelGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0)));
  const jewelMesh = markNamedPart(makeMesh('tw_indicator_jewel', jewelGeo, matJewel, false));
  jewelMesh.position.set(L.baseW * 0.36, L.keyDeckY + 0.032 * S, L.baseD * 0.02);
  animGroup.add(jewelMesh);
  jewelGeo.dispose();

  // Front Brass Nameplate Decal & Rear Serial Decal
  const matNameplate = makeCanvasDecal('mat_tw_nameplate', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#231C14';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F2D28B';
    ctx2d.font = 'bold 28px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MONARCH NO.5', w * 0.5, h * 0.52, w - 32);
  }, { width: 256, height: 64, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('tw_front_nameplate', baseMesh, matNameplate, [0.22 * S, 0.052 * S], {
    face: '+z',
    offsetUV: [0, 0.0],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 2. Sculpted Mechanical Typewriter Keys (3 Staggered Rows + Articulated Hero Key Lever + Spacebar)
  const keyBezelGeo = makeLatheProfile([
    [0, 0], [L.rKey * 0.86, 0], [L.rKey * 1.02, 0.006 * S],
    [L.rKey * 1.04, 0.016 * S], [L.rKey * 0.94, 0.020 * S],
    [L.rKey * 0.82, 0.017 * S], [0, 0.017 * S]
  ], lodSeg(12, 8));
  const keyInsertGeo = makeLatheProfile([
    [0, 0.014 * S], [L.rKey * 0.84, 0.014 * S], [L.rKey * 0.84, 0.020 * S],
    [L.rKey * 0.65, 0.0215 * S], [0, 0.022 * S]
  ], lodSeg(12, 8));

  const makeKeyLegendDecal = (letter) => makeCanvasDecal(`mat_tw_key_${letter.toLowerCase()}`, (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.keyCap;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = pal.brass;
    ctx2d.lineWidth = 4;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = pal.keyText;
    ctx2d.font = 'bold 62px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(letter, w * 0.5, h * 0.54, w * 0.68);
  }, { width: 128, height: 128, roughness: 0.16, metalness: 0.04, clipCircle: true });

  const heroKeyDecals = {
    '1_1': makeKeyLegendDecal('T'),
    '1_2': makeKeyLegendDecal('Y'),
    '1_3': makeKeyLegendDecal('P'),
    '1_4': makeKeyLegendDecal('E'),
    '0_3': makeKeyLegendDecal('5')
  };

  // Hero Articulated Key Lever Pivot (middle key of home row depresses with keyPressAmount)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [0, L.keyDeckY + 0.012 * S, L.keyFrontZ - L.rowPitchZ - 0.11 * S], {
    role: 'key_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [0, 18] },
    defaultOpenRatio: keyPressAmount
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_press_offset', { rot: [keyPressAmount * 0.18, 0, 0] });

  const rowCounts = [7, 7, 6];
  for (let r = 0; r < rowCounts.length; r++) {
    const cols = rowCounts[r];
    const rowY = L.keyDeckY + 0.040 * S + (2 - r) * 0.028 * S;
    const rowZ = L.keyFrontZ - (2 - r) * L.rowPitchZ;
    const rowShiftX = r === 2 ? 0.0 : (r === 1 ? 0.0 : -L.keyPitchX * 0.14);

    for (let c = 0; c < cols; c++) {
      const kx = (c - (cols - 1) * 0.5) * L.keyPitchX + rowShiftX;
      const isHeroKey = r === 1 && c === 3;
      const stemH = (rowY - L.keyDeckY) + 0.018 * S;
      const stemGeo = new THREE.CylinderGeometry(0.0055 * S, 0.0068 * S, stemH, 6);

      if (isHeroKey) {
        const localZ = rowZ - (L.keyFrontZ - L.rowPitchZ - 0.11 * S);
        const localY = rowY - (L.keyDeckY + 0.012 * S);
        const arm = makeStrutBetween('tw_hero_lever_arm', [0, 0, 0], [kx, localY * 0.25, localZ], [0.006 * S, 0.005 * S], matChrome, {
          embed: 0.006 * S, radialSeg: 6, parent: leverOffset
        });
        arm.castShadow = true;

        const bezel = markNamedPart(makeMesh('tw_hero_key_bezel', keyBezelGeo, matBrass));
        bezel.position.set(kx, localY, localZ);
        leverOffset.add(bezel);

        const cap = makeMesh('tw_hero_key_cap', keyInsertGeo, matKeyCap);
        cap.position.set(kx, localY, localZ);
        leverOffset.add(cap);

        const stem = makeMesh('tw_hero_key_stem', stemGeo, matChrome);
        stem.position.set(kx, localY - stemH * 0.5 + 0.004 * S, localZ);
        leverOffset.add(stem);

        mountSurfaceDecal('tw_hero_key_legend', cap, heroKeyDecals['1_3'], [L.rKey * 1.48, L.rKey * 1.48], {
          face: '+y', shape: 'circle', surfaceOffset: 0.0025 * S, parent: leverOffset
        });
      } else {
        const bezel = makeMesh(`tw_key_bezel_${r}_${c}`, keyBezelGeo, matChrome);
        bezel.position.set(kx, rowY, rowZ);
        animGroup.add(bezel);

        const cap = makeMesh(`tw_key_cap_${r}_${c}`, keyInsertGeo, matKeyCap);
        cap.position.set(kx, rowY, rowZ);
        animGroup.add(cap);

        const stem = makeMesh(`tw_key_stem_${r}_${c}`, stemGeo, matChrome);
        stem.position.set(kx, rowY - stemH * 0.5 + 0.004 * S, rowZ);
        animGroup.add(stem);

        const decalKey = `${r}_${c}`;
        if (heroKeyDecals[decalKey]) {
          mountSurfaceDecal(`tw_key_legend_${r}_${c}`, cap, heroKeyDecals[decalKey], [L.rKey * 1.48, L.rKey * 1.48], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0025 * S, parent: animGroup
          });
        }
      }
      stemGeo.dispose();
    }
  }
  keyBezelGeo.dispose();
  keyInsertGeo.dispose();

  // Chunky Sculpted Spacebar & Twin Chrome Rocker Arms
  const spaceW = L.baseW * 0.48;
  const spaceY = L.keyDeckY + 0.036 * S;
  const spaceZ = L.keyFrontZ + 0.068 * S;
  const spaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(spaceW, 0.026 * S, 0.044 * S, 0.009 * S, 2, 2.4));
  const spaceMesh = markNamedPart(makeMesh('tw_spacebar', spaceGeo, matRubber));
  spaceMesh.position.set(0, spaceY, spaceZ);
  animGroup.add(spaceMesh);
  spaceGeo.dispose();

  const spaceTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(spaceW * 0.90, 0.008 * S, 0.012 * S, 0.003 * S, 1, 2.5));
  const spaceTrim = makeMesh('tw_spacebar_trim', spaceTrimGeo, matBrass);
  spaceTrim.position.set(0, spaceY + 0.014 * S, spaceZ);
  animGroup.add(spaceTrim);
  spaceTrimGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(`tw_spacebar_arm_${sx > 0 ? 'l' : 'r'}`,
      [sx * spaceW * 0.34, spaceY - 0.006 * S, spaceZ],
      [sx * spaceW * 0.34, L.keyDeckY - 0.004 * S, spaceZ - 0.045 * S],
      [0.007 * S, 0.007 * S], matChrome, { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
    );
  }

  // 3. Hinged Ribbon Inspection Hood (`lid_pivot` at upper-rear rim Z <= 0, Zeroed Rest Pose)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-75, 0] },
    defaultOpenRatio: keyPressAmount * 0.35
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-keyPressAmount * 0.35, 0, 0] });

  const hoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW, L.hoodThick, L.hoodD, 0.008 * S, 2, 2.35, 0.95));
  const hoodMesh = markNamedPart(makeMesh('tw_ribbon_hood', hoodGeo, matChassis));
  hoodMesh.position.set(0, L.hoodThick * 0.5, L.hoodD * 0.5);
  lidOffset.add(hoodMesh);
  hoodGeo.dispose();

  const hoodTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.hoodW * 0.84, 0.010 * S, 0.020 * S, 0.004 * S, 1, 2.6));
  const hoodTrim = makeMesh('tw_hood_front_trim', hoodTrimGeo, matBrass);
  hoodTrim.position.set(0, L.hoodThick + 0.003 * S, L.hoodD - 0.016 * S);
  lidOffset.add(hoodTrim);
  hoodTrimGeo.dispose();

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.044 * S, 8);
  hingeKnuckleGeo.rotateZ(Math.PI * 0.5);
  for (const sx of [-1, 1]) {
    const kn = makeMesh(`tw_hood_hinge_${sx > 0 ? 'l' : 'r'}`, hingeKnuckleGeo, matChrome);
    kn.position.set(sx * L.hoodW * 0.34, 0, 0);
    lidOffset.add(kn);
  }
  hingeKnuckleGeo.dispose();

  // 4. Optional Upper Typebar Basket, Dual Ribbon Spools & Platen Carriage (`hasTypebarBasket`)
  if (hasTypebarBasket) {
    const spoolY = L.keyDeckY + L.basketH * 0.42;
    const spoolGeo = makeLatheProfile([
      [0, 0], [0.056 * S, 0], [0.056 * S, 0.007 * S],
      [0.026 * S, 0.009 * S], [0.026 * S, 0.032 * S],
      [0.056 * S, 0.034 * S], [0.056 * S, 0.041 * S], [0, 0.041 * S]
    ], lodSeg(14, 10));
    const ribbonCoilGeo = new THREE.CylinderGeometry(0.044 * S, 0.044 * S, 0.022 * S, 12);
    for (const sx of [-1, 1]) {
      const spoolX = sx * L.basketW * 0.30;
      const spool = markNamedPart(makeMesh(`tw_ribbon_spool_${sx > 0 ? 'l' : 'r'}`, spoolGeo, matBrass));
      spool.position.set(spoolX, spoolY, L.basketZ);
      animGroup.add(spool);

      const coil = makeMesh(`tw_ribbon_coil_${sx > 0 ? 'l' : 'r'}`, ribbonCoilGeo, matRibbon);
      coil.position.set(spoolX, spoolY + 0.020 * S, L.basketZ);
      animGroup.add(coil);
    }
    spoolGeo.dispose();
    ribbonCoilGeo.dispose();

    const ribbonBandGeo = makeTaperedTube([
      [-L.basketW * 0.28, spoolY + 0.020 * S, L.basketZ + 0.018 * S],
      [0, spoolY + 0.032 * S, L.basketZ - 0.036 * S],
      [L.basketW * 0.28, spoolY + 0.020 * S, L.basketZ + 0.018 * S]
    ], 0.012 * S, 10, 6, { profile: 'ribbon', aspect: 0.18, normalHint: [0, 0, 1] });
    const ribbonBand = makeMesh('tw_ink_ribbon_strip', ribbonBandGeo, matRibbon);
    animGroup.add(ribbonBand);
    ribbonBandGeo.dispose();

    // Articulated Center Typebar Hammer (`typebar_pivot`)
    const typebarPivot = markNamedPart(mountPivotAtLocal('typebar_pivot', animGroup, [0, spoolY + 0.010 * S, L.basketZ + 0.048 * S], {
      role: 'typebar_hammer',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-72, 0] },
      defaultOpenRatio: keyPressAmount
    }));
    const typebarOffset = makeOffsetGroup(typebarPivot, 'typebar_strike_offset', { rot: [-keyPressAmount * 1.12, 0, 0] });
    makeStrutBetween('tw_hero_typebar_arm', [0, 0, 0], [0, 0.092 * S, -0.042 * S], [0.005 * S, 0.004 * S], matChrome, {
      embed: 0.005 * S, radialSeg: 6, parent: typebarOffset
    });
    const slugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.022 * S, 0.010 * S, 0.003 * S, 1, 2.5));
    const slug = makeMesh('tw_hero_typebar_slug', slugGeo, matBrass);
    slug.position.set(0, 0.096 * S, -0.046 * S);
    typebarOffset.add(slug);
    slugGeo.dispose();

    // Fan of Resting Typebar Strikers
    for (const angDeg of [-38, -26, -14, 14, 26, 38]) {
      const rad = (angDeg * Math.PI) / 180;
      const sx = Math.sin(rad);
      makeStrutBetween(`tw_typebar_fan_${angDeg > 0 ? 'p' : 'n'}${Math.abs(angDeg)}`,
        [sx * 0.055 * S, spoolY + 0.008 * S, L.basketZ + 0.045 * S],
        [sx * 0.145 * S, spoolY + 0.036 * S, L.basketZ + 0.012 * S],
        [0.004 * S, 0.0035 * S], matChrome, { embed: 0.006 * S, radialSeg: 6, parent: animGroup }
      );
    }

    // Rear Platen Carriage Roller, End Knobs, Paper Bail & Asymmetric Margin Bell
    const platenLen = L.baseW * 1.06;
    const platenGeo = makeLatheProfile([
      [0, -platenLen * 0.5], [L.rPlaten, -platenLen * 0.5],
      [L.rPlaten, platenLen * 0.5], [0, platenLen * 0.5]
    ], lodSeg(16, 10));
    platenGeo.rotateZ(Math.PI * 0.5);
    const platenMesh = markNamedPart(makeMesh('tw_platen_roller', platenGeo, matRubber));
    platenMesh.position.set(0, L.platenY, L.platenZ);
    animGroup.add(platenMesh);
    platenGeo.dispose();

    const knobGeo = makeLatheProfile([
      [0, 0], [0.026 * S, 0], [0.032 * S, 0.012 * S],
      [0.032 * S, 0.036 * S], [0.022 * S, 0.044 * S], [0, 0.044 * S]
    ], lodSeg(12, 8));
    for (const sx of [-1, 1]) {
      const kMesh = makeMesh(`tw_platen_knob_${sx > 0 ? 'l' : 'r'}`, knobGeo, matBrass);
      kMesh.rotation.z = sx > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
      kMesh.position.set(sx * (platenLen * 0.5 - 0.004 * S), L.platenY, L.platenZ);
      animGroup.add(kMesh);

      makeStrutBetween(`tw_platen_mount_${sx > 0 ? 'l' : 'r'}`,
        [sx * L.basketW * 0.44, L.keyDeckY + L.basketH * 0.55, L.basketZ - L.basketD * 0.34],
        [sx * platenLen * 0.44, L.platenY, L.platenZ],
        [0.014 * S, 0.012 * S], matChrome, { embed: 0.012 * S, radialSeg: 8, parent: animGroup }
      );
    }
    knobGeo.dispose();

    // Left Carriage Return Lever (macro asymmetric focal accent)
    const retLeverGeo = makeTaperedTube([
      [platenLen * 0.44, L.platenY + 0.010 * S, L.platenZ],
      [platenLen * 0.48, L.platenY + 0.044 * S, L.platenZ + 0.048 * S],
      [platenLen * 0.36, L.platenY + 0.046 * S, L.platenZ + 0.095 * S]
    ], [0.009 * S, 0.008 * S, 0.012 * S], 10, 8, { profile: 'round' });
    const retLever = markNamedPart(makeMesh('tw_carriage_return_lever', retLeverGeo, matChrome));
    animGroup.add(retLever);
    retLeverGeo.dispose();

    // Right Brass Margin Bell
    const bellGeo = makeLatheProfile([
      [0, 0], [0.036 * S, 0], [0.034 * S, 0.014 * S],
      [0.022 * S, 0.026 * S], [0, 0.030 * S]
    ], lodSeg(12, 8));
    const bell = makeMesh('tw_margin_bell', bellGeo, matBrass);
    bell.position.set(-L.basketW * 0.38, L.keyDeckY + L.basketH * 0.72, L.platenZ - 0.012 * S);
    animGroup.add(bell);
    bellGeo.dispose();
  }

  // 5. Standard Sockets & Analytical Collider
  addSocket('interior_socket', animGroup, [0, L.keyDeckY + L.basketH * 0.45, L.basketZ], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.hoodThick, L.hoodD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, hasTypebarBasket ? L.platenY + L.rPlaten : L.lidHingeY + 0.02 * S, hasTypebarBasket ? L.platenZ : L.lidHingeZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_typewriter_body',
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