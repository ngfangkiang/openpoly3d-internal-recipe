// Asset: chopstick_dispenser_box | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center
// Stylized tabletop chopstick dispenser box with hollow chamber, vaulted hinged lid, push-lever & side toothpick pod.

export const meta = {
  id: 'chopstick_dispenser_box',
  name: 'Chopstick Dispenser Box',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.24,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_tabletop', 'openable_container', 'dispensable_utensils', 'customizable_colorway'],
  sceneTags: ['chopstick', 'dispenser', 'box', 'kitchen', 'ramen', 'tabletop', 'retro', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the hollow dispenser chamber for chopstick bundles or utensil refills',
    top_stack: 'Top center of the closed dispenser lid for stacking condiment jars or menu stands',
    slot_1: 'Front dispensing cradle for a freshly dispensed pair of chopsticks'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'lacquer_vermilion',
      options: ['lacquer_vermilion', 'hinoki_natural', 'retro_mint_diner']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boxWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.30,
      min: 0.24,
      max: 0.38,
      step: 0.02
    },
    chopstickFill: {
      type: 'select',
      group: 'structure',
      default: 'full',
      options: ['full', 'half', 'empty']
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.0,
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
      label: 'Lacquer Ramen Dispenser',
      values: { colorway: 'lacquer_vermilion', accentColor: '', boxWidth: 0.30, chopstickFill: 'full', openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Hinoki Box',
      values: { colorway: 'hinoki_natural', accentColor: '', boxWidth: 0.24, chopstickFill: 'empty', openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Retro Mint Open',
      values: { colorway: 'retro_mint_diner', accentColor: '', boxWidth: 0.38, chopstickFill: 'full', openAmount: 0.65, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late-Night Izakaya Counter',
      values: { colorway: 'lacquer_vermilion', accentColor: '#FF9E2C', boxWidth: 0.32, chopstickFill: 'half', openAmount: 0.45, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Natural Half-Filled',
      values: { colorway: 'hinoki_natural', accentColor: '#00E5FF', boxWidth: 0.34, chopstickFill: 'half', openAmount: 0.25, nightMode: false, scale: 1.1 }
    }
  },
  relatedAssets: [
    'ramen_noodle_bowl',
    'soy_sauce_cruet_bottle',
    'ceramic_spoon_rest',
    'tabletop_napkin_holder'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeBeveledExtrude, makeLatheProfile, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['lacquer_vermilion', 'hinoki_natural', 'retro_mint_diner'], 'lacquer_vermilion');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boxWidth = clamp(options.boxWidth, 0.24, 0.38, 0.30);
  const chopstickFill = pick(options.chopstickFill, ['full', 'half', 'empty'], 'full');
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, boxWidth, chopstickFill, openAmount, nightMode, scale: scaleVal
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
    lacquer_vermilion: {
      body: '#B8332A',
      plinth: '#2E2A2B',
      trim: '#D4A24C',
      lever: '#F2C14E',
      stick: '#D9B37C',
      stickTip: '#5C3A21',
      rubber: '#2B2F36',
      glass: '#CFEBF7',
      led: '#FF9E2C'
    },
    hinoki_natural: {
      body: '#C69663',
      plinth: '#6E4726',
      trim: '#C89B4B',
      lever: '#C93B4B',
      stick: '#E8CFA6',
      stickTip: '#7C4D2B',
      rubber: '#34302D',
      glass: '#DCEEF5',
      led: '#00E5FF'
    },
    retro_mint_diner: {
      body: '#67B8A8',
      plinth: '#F2E8D5',
      trim: '#C2CDD8',
      lever: '#E04B3E',
      stick: '#DFBA82',
      stickTip: '#3B424C',
      rubber: '#2E333B',
      glass: '#D6F2FA',
      led: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.lacquer_vermilion;
  const ledHex = resolveHex(accentColor, pal.led);

  const S = scaleVal;
  const boxW = boxWidth * S;
  const boxH = 0.115 * S;
  const boxD = 0.145 * S;
  const footH = 0.014 * S;
  const wallThick = 0.016 * S;
  const cavityDepth = boxH * 0.74;
  const cavityFloorY = footH + boxH - cavityDepth;
  const lidH = 0.032 * S;
  const lidArchH = 0.022 * S;
  const lidHingeY = footH + boxH;
  const lidHingeZ = -boxD * 0.5;
  const rStick = 0.0052 * S;
  const stickLen = boxW - wallThick * 2 - 0.018 * S;
  const rFoot = 0.015 * S;
  const rPod = 0.022 * S;
  const podH = 0.078 * S;
  const smooth = clamp(roleProfile.smoothness, 2.15, 2.65, 2.35);

  const L = strictLayout({
    S, boxW, boxH, boxD, footH, wallThick, cavityDepth, cavityFloorY,
    lidH, lidArchH, lidHingeY, lidHingeZ, rStick, stickLen, rFoot, rPod, podH, smooth
  });

  const matBody = makeMat('mat_dispenser_body', 'primary_surface', {
    color: pal.body,
    roughness: colorway === 'hinoki_natural' ? 0.72 : 0.44,
    metalness: 0.04,
    microTexture: true,
    microKind: colorway === 'hinoki_natural' ? 'wood' : 'panel_lines',
    weathering: 'subtle'
  });
  const matPlinth = makeMat('mat_dispenser_plinth', 'secondary_trim', {
    color: pal.plinth,
    roughness: 0.58,
    metalness: 0.06
  });
  const matTrim = makeMat('mat_dispenser_trim', 'metal_hardware', {
    color: pal.trim,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matLever = makeMat('mat_dispenser_lever', 'cloth_accent', {
    color: pal.lever,
    roughness: 0.42,
    metalness: 0.06
  });
  const matStick = makeMat('mat_chopstick_bamboo', 'wood_natural', {
    color: pal.stick,
    roughness: 0.74,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood'
  });
  const matStickTip = makeMat('mat_chopstick_lacquer', 'wood_natural', {
    color: pal.stickTip,
    roughness: 0.46,
    metalness: 0.04
  });
  const matRubber = makeMat('mat_dispenser_rubber', 'secondary_trim', {
    color: pal.rubber,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'rubber'
  });
  const matGlass = makeMat('mat_dispenser_glass', 'glass_clear', {
    color: pal.glass,
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.38,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matLed = makeMat('mat_dispenser_led', 'emissive_core', {
    color: ledHex,
    roughness: 0.14,
    metalness: 0.15,
    emissive: ledHex,
    emissiveIntensity: nightMode ? 1.35 : 0.18,
    dayEmissive: ledHex,
    dayEmissiveIntensity: 0.18,
    nightEmissive: ledHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
    const p = PALETTES[applied.colorway] || PALETTES.lacquer_vermilion;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_dispenser_body) {
      matByName.mat_dispenser_body.color.set(p.body);
      setBasePbr(matByName.mat_dispenser_body, { roughness: applied.colorway === 'hinoki_natural' ? 0.72 : 0.44 });
    }
    if (matByName.mat_dispenser_plinth) matByName.mat_dispenser_plinth.color.set(p.plinth);
    if (matByName.mat_dispenser_trim) matByName.mat_dispenser_trim.color.set(p.trim);
    if (matByName.mat_dispenser_lever) matByName.mat_dispenser_lever.color.set(p.lever);
    if (matByName.mat_chopstick_bamboo) matByName.mat_chopstick_bamboo.color.set(p.stick);
    if (matByName.mat_chopstick_lacquer) matByName.mat_chopstick_lacquer.color.set(p.stickTip);
    if (matByName.mat_dispenser_rubber) matByName.mat_dispenser_rubber.color.set(p.rubber);
    if (matByName.mat_dispenser_glass) matByName.mat_dispenser_glass.color.set(p.glass);
    if (matByName.mat_dispenser_led) {
      matByName.mat_dispenser_led.color.set(gHex);
      setDayEmissive(matByName.mat_dispenser_led, gHex, 0.18);
      setNightEmissive(matByName.mat_dispenser_led, gHex, 1.35);
    }
  });

  // 1. Main hollow dispenser body (upward-opening recessed chamber)
  const bodyGeo = makeRecessedPanel(L.boxW, L.boxH, L.boxD, L.wallThick, L.cavityDepth, 0.008 * S, { upAxis: '+y' });
  const bodyMesh = markNamedPart(makeMesh('dispenser_body', bodyGeo, matBody));
  bodyMesh.position.set(0, L.footH + L.boxH * 0.5, 0);
  animGroup.add(bodyMesh);
  bodyGeo.dispose();

  // Stepped base plinth skirt (inset-free, proud by 0.012*S on X/Z)
  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boxW + 0.012 * S, 0.018 * S, L.boxD + 0.012 * S, 0.006 * S, 2, L.smooth));
  const plinthMesh = markNamedPart(makeMesh('dispenser_plinth', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.footH + 0.009 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  // 4 sculpted non-slip rubber feet with brass collars
  const footGeo = makeLatheProfile([
    [0, 0],
    [L.rFoot * 0.85, 0],
    [L.rFoot, L.footH * 0.35],
    [L.rFoot * 0.92, L.footH * 0.85],
    [L.rFoot * 0.72, L.footH + 0.005 * S],
    [0, L.footH + 0.005 * S]
  ], 14);
  const cornerGuardGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, L.boxH - 0.016 * S, 0.022 * S, 0.005 * S, 2, L.smooth));
  const rivetGeo = new THREE.SphereGeometry(0.0042 * S, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const foot = makeMesh(`dispenser_foot_${tag}`, footGeo, matRubber);
      foot.position.set(sx * (L.boxW * 0.5 - 0.026 * S), 0, sz * (L.boxD * 0.5 - 0.026 * S));
      animGroup.add(foot);

      const guard = makeMesh(`dispenser_corner_${tag}`, cornerGuardGeo, matTrim);
      guard.position.set(sx * (L.boxW * 0.5 - 0.004 * S), L.footH + L.boxH * 0.5 + 0.004 * S, sz * (L.boxD * 0.5 - 0.004 * S));
      animGroup.add(guard);

      const rivet = makeMesh(`dispenser_rivet_${tag}`, rivetGeo, matTrim);
      rivet.position.set(sx * (L.boxW * 0.5 - 0.002 * S), L.footH + L.boxH * 0.84, sz * (L.boxD * 0.5 + 0.006 * S));
      animGroup.add(rivet);
    }
  }
  footGeo.dispose();
  cornerGuardGeo.dispose();
  rivetGeo.dispose();

  // Interior cradle ribs inside the hollow chamber
  const cradleGeo = makeRoundedBox(0.012 * S, 0.012 * S, L.boxD - L.wallThick * 2 - 0.012 * S, 0.003 * S, 1, 2.4);
  for (const [ci, cx] of [[1, -L.boxW * 0.28], [2, L.boxW * 0.28]]) {
    const cradle = makeMesh(`chamber_cradle_${ci}`, cradleGeo, matPlinth);
    cradle.position.set(cx, L.cavityFloorY + 0.004 * S, 0);
    animGroup.add(cradle);
  }
  cradleGeo.dispose();

  // 2. Front dispensing catch tray + side catch cheeks
  const trayW = L.boxW * 0.84;
  const trayGeo = bakeConvexEdgeHighlight(makeRoundedBox(trayW, 0.014 * S, 0.036 * S, 0.005 * S, 2, L.smooth));
  const trayMesh = markNamedPart(makeMesh('front_dispense_tray', trayGeo, matPlinth));
  trayMesh.position.set(0, L.footH + 0.022 * S, L.boxD * 0.5 + 0.014 * S);
  animGroup.add(trayMesh);
  trayGeo.dispose();

  const trayLipGeo = bakeConvexEdgeHighlight(makeRoundedBox(trayW + 0.006 * S, 0.016 * S, 0.009 * S, 0.003 * S, 1, 2.4));
  const trayLip = makeMesh('front_dispense_lip', trayLipGeo, matTrim);
  trayLip.position.set(0, L.footH + 0.031 * S, L.boxD * 0.5 + 0.030 * S);
  animGroup.add(trayLip);
  trayLipGeo.dispose();

  const cheekPts = [
    [-0.016 * S, 0],
    [0.018 * S, 0],
    [0.018 * S, 0.018 * S],
    [0.006 * S, 0.026 * S],
    [-0.016 * S, 0.026 * S]
  ];
  const cheekGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(cheekPts, 0.010 * S, 0.0025 * S, {
    axis: 'x', cornerRadius: 0.003 * S, bevelSegments: 1
  }));
  for (const sx of [-1, 1]) {
    const cheek = makeMesh(`tray_cheek_${sx > 0 ? 'l' : 'r'}`, cheekGeo, matTrim);
    cheek.position.set(sx * (trayW * 0.5 - 0.004 * S), L.footH + 0.020 * S, L.boxD * 0.5 + 0.014 * S);
    animGroup.add(cheek);
  }
  cheekGeo.dispose();

  // 3. Sculpted chopsticks (analytical pyramid stacking inside chamber + dispensed front pair)
  if (chopstickFill !== 'empty') {
    const stickBodyGeo = makeLatheProfile([
      [0, -L.stickLen * 0.5],
      [L.rStick * 0.96, -L.stickLen * 0.5],
      [L.rStick, -L.stickLen * 0.44],
      [L.rStick * 0.88, 0],
      [L.rStick * 0.54, L.stickLen * 0.46],
      [L.rStick * 0.42, L.stickLen * 0.5],
      [0, L.stickLen * 0.5]
    ], 8);
    stickBodyGeo.rotateZ(-Math.PI * 0.5);

    const stickBandGeo = makeLatheProfile([
      [0, -L.stickLen * 0.47],
      [L.rStick * 1.04, -L.stickLen * 0.47],
      [L.rStick * 1.04, -L.stickLen * 0.22],
      [0, -L.stickLen * 0.22]
    ], 8);
    stickBandGeo.rotateZ(-Math.PI * 0.5);

    const zStep = L.rStick * 2.35;
    const yRowBase = L.cavityFloorY + 0.010 * S + L.rStick;
    const rowStepY = L.rStick * Math.sqrt(3) * 1.06;
    const rowCounts = chopstickFill === 'full' ? [5, 4, 3] : [5, 4];

    for (let row = 0; row < rowCounts.length; row++) {
      const count = rowCounts[row];
      const yPos = yRowBase + row * rowStepY;
      for (let col = 0; col < count; col++) {
        const zPos = (col - (count - 1) * 0.5) * zStep;
        const stickMat = (row + col) % 3 === 0 ? matStickTip : matStick;
        const stick = makeMesh(`chopstick_r${row}_c${col}`, stickBodyGeo, stickMat);
        stick.position.set(0, yPos, zPos);
        animGroup.add(stick);
      }
    }

    // Dispensed pair resting in the front catch tray
    const dispensedLen = Math.min(L.stickLen, trayW - 0.018 * S);
    const dispScaleX = dispensedLen / L.stickLen;
    for (const [di, dz] of [[1, 0.010 * S], [2, 0.022 * S]]) {
      const dStick = markNamedPart(makeMesh(`dispensed_chopstick_${di}`, stickBodyGeo, matStick));
      dStick.scale.set(dispScaleX, 1, 1);
      dStick.position.set(0, L.footH + 0.030 * S + L.rStick, L.boxD * 0.5 + dz);
      animGroup.add(dStick);

      const dBand = makeMesh(`dispensed_chopstick_grip_${di}`, stickBandGeo, matStickTip);
      dBand.scale.set(dispScaleX, 1, 1);
      dBand.position.set(0, L.footH + 0.030 * S + L.rStick, L.boxD * 0.5 + dz);
      animGroup.add(dBand);
    }

    stickBodyGeo.dispose();
    stickBandGeo.dispose();
  }

  // 4. Front brass escutcheon clasp plate + localized glowing press-ready LED
  const claspGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.028 * S, 0.016 * S],
    [0.028 * S, 0.016 * S],
    [0.022 * S, -0.018 * S],
    [0, -0.026 * S],
    [-0.022 * S, -0.018 * S]
  ], 0.010 * S, 0.0025 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }));
  const claspMesh = markNamedPart(makeMesh('front_clasp_plate', claspGeo, matTrim));
  claspMesh.position.set(0, L.lidHingeY - 0.018 * S, L.boxD * 0.5 + 0.004 * S);
  animGroup.add(claspMesh);
  claspGeo.dispose();

  const ledGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.0075 * S, 0)));
  const ledMesh = markNamedPart(makeMesh('status_indicator_led', ledGeo, matLed, false));
  ledMesh.position.set(0, L.lidHingeY - 0.018 * S, L.boxD * 0.5 + 0.011 * S);
  animGroup.add(ledMesh);
  ledGeo.dispose();

  // Front retro emblem decal (unobstructed center panel above dispense tray)
  const matLabelDecal = makeCanvasDecal('mat_dispenser_label_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#241E1C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.strokeStyle = '#F2C14E';
    ctx2d.lineWidth = 3;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);

    // Crossed chopstick emblem on left
    ctx2d.strokeStyle = '#F2C14E';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(54, h - 44);
    ctx2d.lineTo(126, 46);
    ctx2d.moveTo(68, h - 40);
    ctx2d.lineTo(138, 62);
    ctx2d.stroke();

    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 44px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CHOPSTICKS', w * 0.62, h * 0.42, w * 0.60);

    ctx2d.fillStyle = '#F2C14E';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('PRESS TO DISPENSE', w * 0.62, h * 0.72, w * 0.58);
  }, { width: 512, height: 192, roughness: 0.36, metalness: 0.18 });
  mountSurfaceDecal('front_label_decal', bodyMesh, matLabelDecal, [L.boxW * 0.54, L.boxH * 0.34], {
    face: '+z',
    offsetUV: [0, 0.004 * S],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Articulated right-side (-X) push-to-dispense lever (macro asymmetry #1)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', animGroup, [
    -L.boxW * 0.5 - 0.004 * S,
    L.footH + L.boxH * 0.48,
    L.boxD * 0.14
  ], {
    role: 'dispense_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-28, 12] }
  }));

  const bossGeo = makeLatheProfile([
    [0, -0.010 * S],
    [0.015 * S, -0.010 * S],
    [0.016 * S, 0.008 * S],
    [0.011 * S, 0.014 * S],
    [0, 0.014 * S]
  ], 14);
  bossGeo.rotateZ(Math.PI * 0.5);
  const leverBoss = makeMesh('lever_pivot_boss', bossGeo, matTrim);
  leverPivot.add(leverBoss);
  bossGeo.dispose();

  const armGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.012 * S, 0.016 * S, 0.044 * S, 0.004 * S, 1, 2.4));
  const leverArm = makeMesh('lever_arm', armGeo, matTrim);
  leverArm.position.set(-0.010 * S, 0, 0.018 * S);
  leverPivot.add(leverArm);
  armGeo.dispose();

  const paddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.014 * S, 0.028 * S, 0.005 * S, 2, L.smooth));
  const leverPaddle = markNamedPart(makeMesh('lever_press_paddle', paddleGeo, matLever));
  leverPaddle.position.set(-0.012 * S, 0.004 * S, 0.040 * S);
  leverPivot.add(leverPaddle);
  paddleGeo.dispose();

  // 6. Left-side (+X) sculpted toothpick caddy pod (macro asymmetry #2)
  const podMountX = L.boxW * 0.5 + L.rPod + 0.004 * S;
  const podBridgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.032 * S, 0.024 * S, 0.004 * S, 1, 2.4));
  const podBridge = makeMesh('side_pod_bracket', podBridgeGeo, matTrim);
  podBridge.position.set(L.boxW * 0.5 + 0.004 * S, L.footH + L.podH * 0.52, 0);
  animGroup.add(podBridge);
  podBridgeGeo.dispose();

  const podGeo = makeLatheProfile([
    [0, 0],
    [L.rPod * 0.86, 0],
    [L.rPod, 0.010 * S],
    [L.rPod, L.podH - 0.008 * S],
    [L.rPod * 1.06, L.podH],
    [L.rPod * 0.72, L.podH],
    [L.rPod * 0.68, L.podH * 0.35],
    [0, L.podH * 0.35]
  ], 16);
  const podMesh = markNamedPart(makeMesh('side_toothpick_pod', podGeo, matPlinth));
  podMesh.position.set(podMountX, L.footH + 0.006 * S, 0);
  animGroup.add(podMesh);
  podGeo.dispose();

  const podBandGeo = makeLatheProfile([
    [0, 0],
    [L.rPod * 1.07, 0],
    [L.rPod * 1.07, 0.010 * S],
    [0, 0.010 * S]
  ], 16);
  const podBand = makeMesh('side_pod_collar', podBandGeo, matTrim);
  podBand.position.set(podMountX, L.footH + L.podH * 0.68, 0);
  animGroup.add(podBand);
  podBandGeo.dispose();

  // Tiny clustered wooden toothpicks peeking from the side pod
  const pickGeo = makeLatheProfile([
    [0, 0],
    [0.0018 * S, 0],
    [0.0018 * S, 0.034 * S],
    [0, 0.044 * S]
  ], 6);
  for (const [pi, px, pz, rx, rz] of [
    [1, -0.004 * S, 0.003 * S, 0.08, 0.06],
    [2, 0.004 * S, -0.004 * S, -0.07, -0.05],
    [3, 0.001 * S, 0.005 * S, 0.05, -0.08]
  ]) {
    const tPick = makeMesh(`side_toothpick_${pi}`, pickGeo, matStick);
    tPick.position.set(podMountX + px, L.footH + L.podH * 0.68, pz);
    tPick.rotation.set(rx, 0, rz);
    animGroup.add(tPick);
  }
  pickGeo.dispose();

  // 7. Back-3/4 engineered details: twin barrel hinges & recessed ventilation louver
  const hingeBarrelGeo = makeLatheProfile([
    [0, -0.018 * S],
    [0.0085 * S, -0.018 * S],
    [0.0085 * S, 0.018 * S],
    [0, 0.018 * S]
  ], 12);
  hingeBarrelGeo.rotateZ(-Math.PI * 0.5);

  const hingePlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.022 * S, 0.008 * S, 0.002 * S, 1, 2.4));
  for (const [hi, hx] of [[1, -L.boxW * 0.28], [2, L.boxW * 0.28]]) {
    const barrel = makeMesh(`rear_hinge_barrel_${hi}`, hingeBarrelGeo, matTrim);
    barrel.position.set(hx, L.lidHingeY, L.lidHingeZ - 0.005 * S);
    animGroup.add(barrel);

    const plate = makeMesh(`rear_hinge_plate_${hi}`, hingePlateGeo, matTrim);
    plate.position.set(hx, L.lidHingeY - 0.014 * S, L.lidHingeZ - 0.003 * S);
    animGroup.add(plate);
  }
  hingeBarrelGeo.dispose();
  hingePlateGeo.dispose();

  const rearVentGeo = makeRecessedPanel(L.boxW * 0.44, L.boxH * 0.34, 0.014 * S, 0.008 * S, 0.007 * S, 0.003 * S, { upAxis: '-z' });
  const rearVent = makeMesh('rear_vent_plate', rearVentGeo, matPlinth);
  rearVent.position.set(0, L.footH + L.boxH * 0.48, -L.boxD * 0.5 - 0.003 * S);
  animGroup.add(rearVent);
  rearVentGeo.dispose();

  // 8. Hinged vaulted lid (Zeroed Rest Pose on lid_pivot; preview open angle in lid_open_offset)
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-98, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.48, 0, 0] });

  const lidGeo = makeVaultedChestBox(L.boxW, L.boxW * 0.96, L.lidH, L.boxD, L.boxD * 0.94, L.lidArchH, {
    hollow: true, wallThickness: 0.013 * S
  });
  const lidMesh = markNamedPart(makeMesh('dispenser_lid', lidGeo, matBody));
  lidMesh.position.set(0, L.lidH * 0.5, L.boxD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  // Twin hollow vaulted metal straps over the lid
  const lidBandGeo = bakeConvexEdgeHighlight(makeVaultedChestBox(
    0.022 * S, 0.024 * S, L.lidH + 0.008 * S,
    L.boxD + 0.012 * S, L.boxD * 0.94 + 0.012 * S, L.lidArchH + 0.007 * S,
    { hollow: true, wallThickness: 0.010 * S }
  ));
  for (const [bi, bx] of [[1, -L.boxW * 0.28], [2, L.boxW * 0.28]]) {
    const band = makeMesh(`lid_metal_band_${bi}`, lidBandGeo, matTrim);
    band.position.set(bx, L.lidH * 0.5, L.boxD * 0.5);
    lidOffset.add(band);
  }
  lidBandGeo.dispose();

  // Top-down polish: recessed acrylic viewing window frame + clear peek pane on lid crown
  const winW = L.boxW * 0.38;
  const winD = L.boxD * 0.44;
  const winBezelGeo = bakeConvexEdgeHighlight(makeRecessedPanel(winW, 0.012 * S, winD, 0.009 * S, 0.007 * S, 0.003 * S, { upAxis: '+y' }));
  const winBezel = markNamedPart(makeMesh('lid_window_bezel', winBezelGeo, matTrim));
  winBezel.position.set(0, L.lidH + L.lidArchH - 0.002 * S, L.boxD * 0.5);
  lidOffset.add(winBezel);
  winBezelGeo.dispose();

  const winGlassGeo = makeRoundedBox(winW - 0.016 * S, 0.005 * S, winD - 0.016 * S, 0.002 * S, 1, 2.2);
  const winGlass = markNamedPart(makeMesh('lid_window_glass', winGlassGeo, matGlass, false));
  winGlass.position.set(0, L.lidH + L.lidArchH + 0.002 * S, L.boxD * 0.5);
  lidOffset.add(winGlass);
  winGlassGeo.dispose();

  // Ergonomic front lift tab on lid
  const liftTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.012 * S, 0.022 * S, 0.004 * S, 2, L.smooth));
  const liftTab = markNamedPart(makeMesh('lid_lift_tab', liftTabGeo, matTrim));
  liftTab.position.set(0, 0.008 * S, L.boxD + 0.009 * S);
  lidOffset.add(liftTab);
  liftTabGeo.dispose();

  // 9. Sockets & analytical collider
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.018 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.lidH + L.lidArchH + 0.005 * S, L.boxD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [0, L.footH + 0.032 * S, L.boxD * 0.5 + 0.016 * S], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addAutoCollider(animGroup, {
    name: 'col_dispenser_body',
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