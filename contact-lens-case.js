// Asset: contact_lens_case | Pack: ecommerce_product | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'contact_lens_case',
  name: 'Travel Contact Lens Case',
  pack: 'ecommerce_product',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'openable_container', 'customizable_colorway'],
  sceneTags: ['ecommerce', 'product', 'optical', 'contact_lens', 'travel_case', 'clinical'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Above open case for product callout tags or price labels',
    interior_socket: 'Center of interior tray for tiny optical accessories or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'clinical_pearl',
      options: ['clinical_pearl', 'pastel_mint', 'midnight_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    caseWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.04,
      min: 0.88,
      max: 1.24,
      step: 0.04
    },
    hasCareKit: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.75,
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Clinical Pearl Travel Kit',
      values: { colorway: 'clinical_pearl', accentColor: '', caseWidth: 1.04, hasCareKit: true, openAmount: 0.75, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Closed Compact Mint Case',
      values: { colorway: 'pastel_mint', accentColor: '', caseWidth: 0.88, hasCareKit: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Deluxe Slate Optical Kit',
      values: { colorway: 'midnight_slate', accentColor: '', caseWidth: 1.24, hasCareKit: true, openAmount: 0.85, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Illuminated Vanity Mirror Mode',
      values: { colorway: 'midnight_slate', accentColor: '#00E5FF', caseWidth: 1.08, hasCareKit: true, openAmount: 0.8, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimal Twin-Well Case',
      values: { colorway: 'pastel_mint', accentColor: '#FF8A80', caseWidth: 0.96, hasCareKit: false, openAmount: 0.55, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'saline_solution_bottle',
    'eyeglasses_hard_case',
    'optical_eye_dropper',
    'vanity_organizer_tray'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['clinical_pearl', 'pastel_mint', 'midnight_slate'], 'clinical_pearl');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const caseWidth = clamp(options.caseWidth, 0.88, 1.24, 1.04);
  const hasCareKit = options.hasCareKit !== undefined ? Boolean(options.hasCareKit) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.75);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, caseWidth, hasCareKit, openAmount, nightMode, scale: scaleVal
  });

  const PALETTES = {
    clinical_pearl: {
      shell: '#F2F5F8', tray: '#D5DEE6', metal: '#B8C4D0',
      capL: '#3B9EE8', capR: '#F06A7E', tool: '#5A738E',
      bottle: '#D8F1FA', led: '#00E5FF', mirror: '#C8DCE8'
    },
    pastel_mint: {
      shell: '#CBE9DF', tray: '#9FC6B9', metal: '#D4A24C',
      capL: '#2F8F83', capR: '#F28C7D', tool: '#4E6E66',
      bottle: '#E6F7F2', led: '#FFF1B8', mirror: '#D2E6E1'
    },
    midnight_slate: {
      shell: '#2B323E', tray: '#1D222B', metal: '#9AA8B8',
      capL: '#2F6FD6', capR: '#E05A6D', tool: '#6A7B92',
      bottle: '#B6D9EA', led: '#00E5FF', mirror: '#BFD2E0'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.clinical_pearl;
  const ledHex = resolveHex(accentColor, pal.led);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const S = scaleVal;
  const caseW = caseWidth * S;
  const caseD = 0.64 * S;
  const baseH = 0.22 * S;
  const lidH = 0.14 * S;
  const footH = 0.022 * S;
  const wallT = 0.048 * S;
  const cavityFloorY = footH + baseH * 0.28;
  const lidHingeY = footH + baseH;
  const lidHingeZ = -caseD * 0.5;
  const wellOffsetX = Math.min(caseW * 0.19, 0.195 * S);
  const wellZ = -0.075 * S;
  const rWell = 0.132 * S;
  const rCap = 0.144 * S;
  const wellH = 0.098 * S;
  const capH = 0.052 * S;
  const rBottle = 0.050 * S;
  const rWand = 0.014 * S;

  const L = strictLayout({
    S, caseW, caseD, baseH, lidH, footH, wallT,
    cavityFloorY, lidHingeY, lidHingeZ,
    wellOffsetX, wellZ, rWell, rCap, wellH, capH, rBottle, rWand
  });

  const matShell = makeMat('mat_case_shell', 'primary_surface', {
    color: pal.shell, roughness: 0.34, metalness: 0.04,
    hdrClearcoat: 0.72, hdrClearcoatRoughness: 0.14
  });
  const matTray = makeMat('mat_case_tray', 'secondary_trim', {
    color: pal.tray, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
  });
  const matMetal = makeMat('mat_case_metal', 'metal_hardware', {
    color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92
  });
  const matCapL = makeMat('mat_case_cap_l', 'primary_surface', {
    color: pal.capL, roughness: 0.30, metalness: 0.06, hdrClearcoat: 0.65
  });
  const matCapR = makeMat('mat_case_cap_r', 'cloth_accent', {
    color: pal.capR, roughness: 0.30, metalness: 0.06, hdrClearcoat: 0.65
  });
  const matTool = makeMat('mat_case_tool', 'secondary_trim', {
    color: pal.tool, roughness: 0.44, metalness: 0.08
  });
  const matMirror = makeMat('mat_case_mirror', 'glass_clear', {
    color: pal.mirror, roughness: 0.06, metalness: 0.45, hdrMetalness: 0.88
  });
  const matBottleGlass = makeMat('mat_case_bottle_glass', 'glass_clear', {
    color: pal.bottle, roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.48, depthWrite: false
  });
  const matLed = makeMat('mat_case_led', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.06,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.22,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.clinical_pearl;
    const gHex = rHex(applied.accentColor, p.led);
    if (matByName.mat_case_shell) matByName.mat_case_shell.color.set(p.shell);
    if (matByName.mat_case_tray) matByName.mat_case_tray.color.set(p.tray);
    if (matByName.mat_case_metal) matByName.mat_case_metal.color.set(p.metal);
    if (matByName.mat_case_cap_l) matByName.mat_case_cap_l.color.set(p.capL);
    if (matByName.mat_case_cap_r) matByName.mat_case_cap_r.color.set(p.capR);
    if (matByName.mat_case_tool) matByName.mat_case_tool.color.set(p.tool);
    if (matByName.mat_case_mirror) matByName.mat_case_mirror.color.set(p.mirror);
    if (matByName.mat_case_bottle_glass) matByName.mat_case_bottle_glass.color.set(p.bottle);
    if (matByName.mat_case_led) {
      matByName.mat_case_led.color.set(gHex);
      setDayEmissive(matByName.mat_case_led, gHex, 0.22);
      setNightEmissive(matByName.mat_case_led, gHex, 1.45);
    }
  });

  const baseGeo = makeRecessedPanel(L.caseW, L.baseH, L.caseD, L.wallT, L.baseH * 0.72, 0.022 * S, { upAxis: '+y' });
  const baseMesh = markNamedPart(makeMesh('case_base_shell', baseGeo, matShell));
  baseMesh.position.set(0, L.footH + L.baseH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const footGeo = makeRoundedBox(0.11 * S, L.footH + 0.008 * S, 0.08 * S, 0.008 * S, 2, roleProfile.smoothness);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`case_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matTray);
      foot.position.set(sx * (L.caseW * 0.36), (L.footH + 0.008 * S) * 0.5, sz * (L.caseD * 0.36));
      animGroup.add(foot);
    }
  }
  footGeo.dispose();

  const waistBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.caseW + 0.014 * S, 0.022 * S, L.caseD + 0.014 * S, 0.010 * S, 2, 2.6));
  const waistBand = makeMesh('case_waist_band', waistBandGeo, matMetal);
  waistBand.position.set(0, L.lidHingeY - 0.024 * S, 0);
  animGroup.add(waistBand);
  waistBandGeo.dispose();

  const claspHousing = markNamedPart(makeMesh('case_front_clasp', bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.072 * S, 0.036 * S, 0.012 * S, 2, 2.5)), matMetal));
  mountOnBounds(claspHousing, baseMesh, '+z', 0.010 * S, [0, 0.028 * S, 0], animGroup);

  const claspBtn = makeMesh('case_clasp_button', makeRoundedBox(0.11 * S, 0.038 * S, 0.024 * S, 0.008 * S, 2, 2.6), matShell);
  mountOnBounds(claspBtn, claspHousing, '+z', 0.008 * S, [0, 0, 0], animGroup);

  const statusLed = makeMesh('case_status_led', new THREE.SphereGeometry(0.010 * S, 8, 6), matLed, false);
  statusLed.position.set(0.115 * S, L.footH + L.baseH * 0.62, L.caseD * 0.5 + 0.004 * S);
  animGroup.add(statusLed);

  const rearPortGeo = makeRecessedPanel(0.24 * S, 0.056 * S, 0.028 * S, 0.016 * S, 0.016 * S, 0.005 * S);
  const rearPort = makeMesh('case_rear_port', rearPortGeo, matTray);
  rearPort.rotation.y = Math.PI;
  rearPort.position.set(0, L.footH + L.baseH * 0.42, -L.caseD * 0.5 + 0.008 * S);
  animGroup.add(rearPort);
  rearPortGeo.dispose();

  const knuckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.044 * S, 0.044 * S, 0.012 * S, 2, 2.6));
  for (const sx of [-1, 1]) {
    const knuckle = makeMesh(`case_hinge_knuckle_${sx > 0 ? 'l' : 'r'}`, knuckleGeo, matMetal);
    knuckle.position.set(sx * (L.caseW * 0.24), L.lidHingeY, L.lidHingeZ - 0.006 * S);
    animGroup.add(knuckle);
  }
  knuckleGeo.dispose();

  const hingePinGeo = makeLatheProfile([
    [0, -L.caseW * 0.30], [0.014 * S, -L.caseW * 0.30],
    [0.014 * S, L.caseW * 0.30], [0, L.caseW * 0.30]
  ], 10);
  const hingePin = makeMesh('case_hinge_pin', hingePinGeo, matMetal);
  hingePin.rotation.z = Math.PI * 0.5;
  hingePin.position.set(0, L.lidHingeY, L.lidHingeZ - 0.008 * S);
  animGroup.add(hingePin);
  hingePinGeo.dispose();

  const innerDeckGeo = makeRoundedBox(L.caseW - L.wallT * 2.1, 0.018 * S, L.caseD - L.wallT * 2.1, 0.006 * S, 2, 2.5);
  const innerDeck = makeMesh('case_inner_deck', innerDeckGeo, matTray);
  innerDeck.position.set(0, L.cavityFloorY + 0.006 * S, 0);
  animGroup.add(innerDeck);
  innerDeckGeo.dispose();

  const bridgeGeo = makeRoundedBox(L.wellOffsetX * 1.45, L.wellH * 0.48, 0.085 * S, 0.012 * S, 2, 2.5);
  const wellBridge = makeMesh('lens_well_bridge', bridgeGeo, matShell);
  wellBridge.position.set(0, L.cavityFloorY + L.wellH * 0.28, L.wellZ);
  animGroup.add(wellBridge);
  bridgeGeo.dispose();

  const wellGeo = makeLatheProfile([
    [0, 0], [L.rWell * 0.86, 0], [L.rWell, 0.018 * S],
    [L.rWell, L.wellH - 0.012 * S], [L.rWell * 0.94, L.wellH], [0, L.wellH]
  ], 20);
  const capGeo = makeLatheProfile([
    [0, 0], [L.rCap, 0], [L.rCap, L.capH * 0.68],
    [L.rCap * 0.92, L.capH * 0.90], [L.rCap * 0.78, L.capH], [0, L.capH]
  ], 22);
  const fluteGeo = makeRoundedBox(0.016 * S, L.capH * 0.62, 0.022 * S, 0.005 * S, 1, 2.4);

  const buildCapDecal = (letter, ringHex) => makeCanvasDecal(`mat_cap_decal_${letter.toLowerCase()}`, (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = ringHex;
    ctx2d.lineWidth = 14;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.40, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#1E2733';
    ctx2d.font = 'bold 136px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText(letter, w * 0.5, h * 0.53, w * 0.62);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.24, metalness: 0.04 });

  const matDecalL = buildCapDecal('L', pal.capL);
  const matDecalR = buildCapDecal('R', pal.capR);

  const wellSides = [
    { tag: 'l', sx: -1, capMat: matCapL, decalMat: matDecalL },
    { tag: 'r', sx: 1, capMat: matCapR, decalMat: matDecalR }
  ];
  for (const ws of wellSides) {
    const wx = ws.sx * L.wellOffsetX;
    const wellMesh = markNamedPart(makeMesh(`lens_well_${ws.tag}`, wellGeo, matShell));
    wellMesh.position.set(wx, L.cavityFloorY + 0.004 * S, L.wellZ);
    animGroup.add(wellMesh);

    const capPivot = markNamedPart(mountPivotAtLocal(`cap_${ws.tag}_pivot`, animGroup, [wx, L.cavityFloorY + L.wellH, L.wellZ], {
      role: 'cap_screw', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    }));
    const capMesh = markNamedPart(makeMesh(`lens_cap_${ws.tag}`, capGeo, ws.capMat));
    capPivot.add(capMesh);

    for (let f = 0; f < 6; f++) {
      const ang = (f / 6) * Math.PI * 2;
      const flute = makeMesh(`lens_cap_${ws.tag}_flute_${f}`, fluteGeo, ws.capMat);
      flute.position.set(Math.sin(ang) * (L.rCap - 0.002 * S), L.capH * 0.38, Math.cos(ang) * (L.rCap - 0.002 * S));
      flute.rotation.y = ang;
      capPivot.add(flute);
    }

    const capDecalDia = L.rCap * 1.40;
    mountSurfaceDecal(`lens_cap_${ws.tag}_label`, capMesh, ws.decalMat, [capDecalDia, capDecalDia], {
      face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: capPivot
    });
  }
  wellGeo.dispose();
  capGeo.dispose();
  fluteGeo.dispose();

  if (hasCareKit) {
    const kitY = L.cavityFloorY + 0.026 * S;
    const twBaseX = -0.26 * S;
    const twZ = 0.145 * S;
    const twLen = 0.28 * S;

    const twBridge = makeMesh('kit_tweezer_bridge', makeRoundedBox(0.028 * S, 0.022 * S, 0.036 * S, 0.006 * S, 2, 2.5), matMetal);
    twBridge.position.set(twBaseX, kitY, twZ);
    animGroup.add(twBridge);

    const twArmGeo = makeRoundedBox(twLen * 0.78, 0.016 * S, 0.012 * S, 0.004 * S, 2, 2.5);
    const twTipGeo = makeRoundedBox(twLen * 0.24, 0.018 * S, 0.016 * S, 0.005 * S, 2, 2.6);
    for (const [ti, sz] of [[-1, -1], [1, 1]]) {
      const arm = makeMesh(`kit_tweezer_arm_${ti < 0 ? 'b' : 'f'}`, twArmGeo, matTool);
      arm.position.set(twBaseX + twLen * 0.40, kitY, twZ + sz * 0.013 * S);
      arm.rotation.y = -sz * 0.035;
      animGroup.add(arm);

      const tip = makeMesh(`kit_tweezer_tip_${ti < 0 ? 'b' : 'f'}`, twTipGeo, matCapL);
      tip.position.set(twBaseX + twLen * 0.86, kitY, twZ + sz * 0.009 * S);
      animGroup.add(tip);
    }
    twArmGeo.dispose();
    twTipGeo.dispose();

    const wandZ = 0.210 * S;
    const wandStemGeo = makeLatheProfile([
      [0, -0.11 * S], [L.rWand, -0.11 * S], [L.rWand * 0.82, 0.10 * S], [0, 0.10 * S]
    ], 12);
    const wandStem = markNamedPart(makeMesh('kit_wand_stem', wandStemGeo, matTool));
    wandStem.rotation.z = -Math.PI * 0.5;
    wandStem.position.set(-0.14 * S, kitY, wandZ);
    animGroup.add(wandStem);
    wandStemGeo.dispose();

    const wandCupGeo = makeLatheProfile([
      [0, 0], [L.rWand * 0.75, 0], [L.rWand * 1.45, 0.028 * S], [L.rWand * 1.20, 0.032 * S], [0, 0.012 * S]
    ], 14);
    const wandCup = makeMesh('kit_wand_cup', wandCupGeo, matCapR);
    wandCup.rotation.z = -Math.PI * 0.5;
    wandCup.position.set(-0.04 * S, kitY, wandZ);
    animGroup.add(wandCup);
    wandCupGeo.dispose();

    const wandGrip = makeMesh('kit_wand_grip', makeRoundedBox(0.065 * S, 0.026 * S, 0.026 * S, 0.008 * S, 2, 2.5), matCapL);
    wandGrip.position.set(-0.22 * S, kitY, wandZ);
    animGroup.add(wandGrip);

    const botX = 0.18 * S;
    const botY = L.cavityFloorY + L.rBottle + 0.010 * S;
    const botZ = 0.175 * S;
    const bottleBodyGeo = makeLatheProfile([
      [0, -0.095 * S], [L.rBottle * 0.88, -0.095 * S], [L.rBottle, -0.075 * S],
      [L.rBottle, 0.045 * S], [L.rBottle * 0.52, 0.075 * S], [L.rBottle * 0.52, 0.092 * S], [0, 0.092 * S]
    ], 18);
    const bottleBody = markNamedPart(makeMesh('kit_saline_bottle', bottleBodyGeo, matBottleGlass));
    bottleBody.rotation.z = -Math.PI * 0.5;
    bottleBody.position.set(botX, botY, botZ);
    animGroup.add(bottleBody);
    bottleBodyGeo.dispose();

    const liquidGeo = makeLatheProfile([
      [0, -0.082 * S], [L.rBottle * 0.78, -0.082 * S], [L.rBottle * 0.82, 0.025 * S], [0, 0.025 * S]
    ], 14);
    const bottleLiquid = makeMesh('kit_saline_liquid', liquidGeo, matCapL);
    bottleLiquid.rotation.z = -Math.PI * 0.5;
    bottleLiquid.position.set(botX, botY, botZ);
    animGroup.add(bottleLiquid);
    liquidGeo.dispose();

    const bottleCapGeo = makeLatheProfile([
      [0, 0], [L.rBottle * 0.58, 0], [L.rBottle * 0.56, 0.048 * S], [L.rBottle * 0.36, 0.056 * S], [0, 0.056 * S]
    ], 16);
    const bottleCap = makeMesh('kit_saline_cap', bottleCapGeo, matShell);
    bottleCap.rotation.z = -Math.PI * 0.5;
    bottleCap.position.set(botX + 0.088 * S, botY, botZ);
    animGroup.add(bottleCap);
    bottleCapGeo.dispose();

    const bottleCradle = makeMesh('kit_bottle_cradle', makeRoundedBox(0.14 * S, 0.024 * S, 0.095 * S, 0.008 * S, 2, 2.5), matTray);
    bottleCradle.position.set(botX, L.cavityFloorY + 0.016 * S, botZ);
    animGroup.add(bottleCradle);
  }

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ',
    axes: ['x'], limitsDeg: { x: [-110, 0] }, defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.62, 0, 0] });

  const lidGeo = makeRecessedPanel(L.caseW, L.lidH, L.caseD, L.wallT, L.lidH * 0.65, 0.022 * S, { upAxis: '-y' });
  const lidMesh = markNamedPart(makeMesh('case_lid_shell', lidGeo, matShell));
  lidMesh.position.set(0, L.lidH * 0.5, L.caseD * 0.5);
  lidOffset.add(lidMesh);
  lidGeo.dispose();

  const lidLip = makeMesh('case_lid_lip', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.026 * S, 0.024 * S, 0.007 * S, 2, 2.6)), matMetal);
  lidLip.position.set(0, 0.018 * S, L.caseD + 0.006 * S);
  lidOffset.add(lidLip);

  const mirrorW = L.caseW - L.wallT * 2.5;
  const mirrorD = L.caseD - L.wallT * 2.5;
  const mirrorY = L.lidH * 0.36;

  const mirrorBezel = makeMesh('case_mirror_bezel', makeRoundedBox(mirrorW + 0.028 * S, 0.018 * S, mirrorD + 0.028 * S, 0.008 * S, 2, 2.5), matMetal);
  mirrorBezel.position.set(0, mirrorY + 0.008 * S, L.caseD * 0.5);
  lidOffset.add(mirrorBezel);

  const mirrorGlass = markNamedPart(makeMesh('case_vanity_mirror', makeRoundedBox(mirrorW, 0.014 * S, mirrorD, 0.006 * S, 2, 2.6), matMirror));
  mirrorGlass.position.set(0, mirrorY, L.caseD * 0.5);
  lidOffset.add(mirrorGlass);

  const ledHaloGeo = makeRecessedPanel(mirrorW + 0.016 * S, 0.010 * S, mirrorD + 0.016 * S, 0.014 * S, 0.008 * S, 0.003 * S, { upAxis: '-y' });
  const ledHalo = makeMesh('case_mirror_led_ring', ledHaloGeo, matLed, false);
  ledHalo.position.set(0, mirrorY - 0.004 * S, L.caseD * 0.5);
  lidOffset.add(ledHalo);
  ledHaloGeo.dispose();

  const lidInlay = makeMesh('case_lid_inlay', bakeConvexEdgeHighlight(makeRoundedBox(L.caseW * 0.44, 0.014 * S, L.caseD * 0.32, 0.006 * S, 2, 2.6)), matMetal);
  lidInlay.position.set(0, L.lidH + 0.002 * S, L.caseD * 0.5);
  lidOffset.add(lidInlay);

  const matBrandDecal = makeCanvasDecal('mat_case_brand_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2530';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = ledHex;
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = '#F2F6FA';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('OPTICARE', w * 0.5, h * 0.40, w - 64);
    ctx2d.fillStyle = ledHex;
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('L · STERILE TRAVEL · R', w * 0.5, h * 0.72, w - 64);
  }, { width: 512, height: 256, roughness: 0.26, metalness: 0.12 });

  mountSurfaceDecal('case_lid_brand_badge', lidInlay, matBrandDecal, [L.caseW * 0.38, L.caseD * 0.25], {
    face: '+y', surfaceOffset: 0.0045 * S, parent: lidOffset
  });

  addSocket('label_anchor', animGroup, [0, L.lidHingeY + L.caseD * 0.85, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.cavityFloorY + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addAutoCollider(animGroup, {
    name: 'col_lens_case_main', type: 'box', parentNode: animGroup, layer: 'prop'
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