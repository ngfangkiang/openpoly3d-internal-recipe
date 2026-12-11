// Asset: wall_cafe_menu | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Pivot: wall-back

export const meta = {
  id: 'wall_cafe_menu',
  name: 'Wall Cafe Menu',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'wall-back',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'wall',
    clearanceRadius: 0.78,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_wall', 'readable_signage', 'illuminated_prop', 'customizable_colorway'],
  sceneTags: ['cafe', 'menu', 'chalkboard', 'signage', 'wall', 'coffee', 'bistro'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    wall_mount: 'Rear center mounting point flush against a cafe interior or facade wall',
    top_stack: 'Top center of crown molding for small potted plants, signage toppers, or fairy lights',
    slot_1: 'Bottom ledge center for resting small cafe cups, chalk jars, or tabletop specials'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'warm_walnut',
      options: ['warm_walnut', 'espresso_brass', 'nordic_pine']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    boardWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.40,
      min: 1.00,
      max: 1.80,
      step: 0.10
    },
    panelCount: {
      type: 'number',
      group: 'structure',
      default: 2,
      min: 1,
      max: 3,
      step: 1
    },
    hasChalkLedge: {
      type: 'boolean',
      group: 'structure',
      default: true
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
      label: 'Warm Walnut Bistro Menu',
      values: { colorway: 'warm_walnut', accentColor: '', boardWidth: 1.40, panelCount: 2, hasChalkLedge: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Single Board',
      values: { colorway: 'nordic_pine', accentColor: '', boardWidth: 1.00, panelCount: 1, hasChalkLedge: false, nightMode: false, scale: 0.75 }
    },
    grand_max: {
      label: 'Grand Triple Roastery Menu',
      values: { colorway: 'espresso_brass', accentColor: '', boardWidth: 1.80, panelCount: 3, hasChalkLedge: true, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'Evening Lit Espresso Menu',
      values: { colorway: 'espresso_brass', accentColor: '#FF9E2C', boardWidth: 1.50, panelCount: 2, hasChalkLedge: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Nordic Triple No-Ledge',
      values: { colorway: 'nordic_pine', accentColor: '#00E5FF', boardWidth: 1.60, panelCount: 3, hasChalkLedge: false, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'cafe_sidewalk_a_frame',
    'espresso_counter_machine',
    'hanging_pendant_cafe_lamp',
    'wooden_pastry_display_case'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['warm_walnut', 'espresso_brass', 'nordic_pine'], 'warm_walnut');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const boardWidth = clamp(options.boardWidth, 1.00, 1.80, 1.40);
  const panelCount = clampInt(options.panelCount, 1, 3, 2);
  const hasChalkLedge = options.hasChalkLedge !== undefined ? Boolean(options.hasChalkLedge) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.7, 1.4, 1.0);

  setAppliedOptions({
    colorway, accentColor, boardWidth, panelCount, hasChalkLedge, nightMode, scale: scaleVal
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
    warm_walnut:    { wood: '#8B5A32', trimWood: '#6B4223', slate: '#2B3036', brass: '#D4A24C', iron: '#353B44', cream: '#F7EFE0', felt: '#C93B4B', bulb: '#FFAE42' },
    espresso_brass: { wood: '#4E3424', trimWood: '#3A2519', slate: '#23272D', brass: '#E2B454', iron: '#2A2F37', cream: '#F2E6D0', felt: '#3B8C5A', bulb: '#FF9E2C' },
    nordic_pine:    { wood: '#B88B5A', trimWood: '#966C41', slate: '#31373F', brass: '#C79B52', iron: '#434B56', cream: '#FFF8EC', felt: '#2F6FD6', bulb: '#FFD17A' }
  };
  const pal = PALETTES[colorway] || PALETTES.warm_walnut;
  const bulbHex = resolveHex(accentColor, pal.bulb);

  const S = scaleVal;
  const smooth = clamp(roleProfile.smoothness, 2.2, 2.55, 2.35);
  const boardW = boardWidth * S;
  const boardH = 0.88 * S;
  const frameD = 0.072 * S;
  const frameBorder = 0.068 * S;
  const recessD = 0.032 * S;
  const slateD = 0.014 * S;
  const slateFrontZ = frameD - recessD + 0.010 * S;
  const innerW = boardW - frameBorder * 2;
  const innerH = boardH - frameBorder * 2;
  const crownH = 0.052 * S;
  const crownTopY = boardH * 0.5 + crownH;
  const ledgeD = 0.115 * S;
  const ledgeH = 0.030 * S;
  const ledgeY = -boardH * 0.5 + 0.016 * S;
  const L = strictLayout({
    S, smooth, boardW, boardH, frameD, frameBorder, recessD, slateD, slateFrontZ,
    innerW, innerH, crownH, crownTopY, ledgeD, ledgeH, ledgeY, panelCount, hasChalkLedge
  });

  const matWood = makeMat('mat_menu_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood'
  });
  const matTrimWood = makeMat('mat_menu_trim_wood', 'wood_natural', {
    color: pal.trimWood, roughness: 0.76, metalness: 0.03, microKind: 'wood'
  });
  const matSlate = makeMat('mat_menu_slate', 'stone_mineral', {
    color: pal.slate, roughness: 0.88, metalness: 0.02, microKind: 'stone'
  });
  const matBrass = makeMat('mat_menu_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_menu_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.34, metalness: 0.54, hdrMetalness: 0.86
  });
  const matCream = makeMat('mat_menu_cream', 'primary_surface', {
    color: pal.cream, roughness: 0.86, metalness: 0.01
  });
  const matFelt = makeMat('mat_menu_felt', 'cloth_accent', {
    color: pal.felt, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matBulb = makeMat('mat_menu_bulb', 'emissive_core', {
    color: bulbHex, roughness: 0.14, metalness: 0.10,
    emissive: bulbHex, emissiveIntensity: nightMode ? 1.65 : 0.16,
    dayEmissive: bulbHex, dayEmissiveIntensity: 0.16,
    nightEmissive: bulbHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });
  const matGlass = makeMat('mat_menu_glass', 'glass_clear', {
    color: '#FFF4DC', roughness: 0.10, metalness: 0.10,
    transparent: true, opacity: 0.32, depthWrite: false
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.warm_walnut;
    const bHex = rHex(applied.accentColor, p.bulb);
    if (matByName.mat_menu_wood) matByName.mat_menu_wood.color.set(p.wood);
    if (matByName.mat_menu_trim_wood) matByName.mat_menu_trim_wood.color.set(p.trimWood);
    if (matByName.mat_menu_slate) matByName.mat_menu_slate.color.set(p.slate);
    if (matByName.mat_menu_brass) matByName.mat_menu_brass.color.set(p.brass);
    if (matByName.mat_menu_iron) matByName.mat_menu_iron.color.set(p.iron);
    if (matByName.mat_menu_cream) matByName.mat_menu_cream.color.set(p.cream);
    if (matByName.mat_menu_felt) matByName.mat_menu_felt.color.set(p.felt);
    if (matByName.mat_menu_bulb) {
      matByName.mat_menu_bulb.color.set(bHex);
      setDayEmissive(matByName.mat_menu_bulb, bHex, 0.16);
      setNightEmissive(matByName.mat_menu_bulb, bHex, 1.65);
    }
  });

  const frameGeo = makeRecessedPanel(L.boardW, L.boardH, L.frameD, L.frameBorder, L.recessD, 0.012 * S, { upAxis: '+z' });
  const frameMesh = markNamedPart(makeMesh('menu_frame', frameGeo, matWood));
  frameMesh.position.set(0, 0, L.frameD * 0.5);
  animGroup.add(frameMesh);
  frameGeo.dispose();

  const slateGeo = makeRoundedBox(L.innerW + 0.014 * S, L.innerH + 0.014 * S, L.slateD, 0.004 * S, 1, 2.8);
  const slateMesh = markNamedPart(makeMesh('menu_slate', slateGeo, matSlate));
  slateMesh.position.set(0, 0, L.slateFrontZ - L.slateD * 0.5);
  animGroup.add(slateMesh);
  slateGeo.dispose();

  const crownGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW + 0.072 * S, L.crownH, L.frameD + 0.036 * S, 0.012 * S, 2, L.smooth, 1.05));
  const crownMesh = markNamedPart(makeMesh('menu_crown_molding', crownGeo, matTrimWood));
  crownMesh.position.set(0, L.boardH * 0.5 + L.crownH * 0.5 - 0.006 * S, (L.frameD + 0.036 * S) * 0.5);
  animGroup.add(crownMesh);
  crownGeo.dispose();

  const plaquePts = [
    [-0.19 * S, -0.02 * S], [0.19 * S, -0.02 * S], [0.16 * S, 0.08 * S],
    [0.08 * S, 0.135 * S], [0, 0.152 * S], [-0.08 * S, 0.135 * S], [-0.16 * S, 0.08 * S]
  ];
  const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(plaquePts, 0.028 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 }));
  const plaqueMesh = markNamedPart(makeMesh('menu_header_plaque', plaqueGeo, matTrimWood));
  plaqueMesh.position.set(0, L.crownTopY - 0.008 * S, L.frameD * 0.55);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const cupGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.032 * S, 0.008 * S], [0.024 * S, 0.012 * S],
    [0.036 * S, 0.056 * S], [0.038 * S, 0.064 * S], [0.030 * S, 0.064 * S], [0, 0.058 * S]
  ], 14);
  const cupMesh = markNamedPart(makeMesh('menu_cup_emblem', cupGeo, matBrass));
  cupMesh.position.set(0, L.crownTopY + 0.018 * S, L.frameD * 0.55 + 0.024 * S);
  animGroup.add(cupMesh);
  cupGeo.dispose();

  const cupHandleGeo = new THREE.TorusGeometry(0.017 * S, 0.0045 * S, 8, 12, Math.PI * 1.25);
  const cupHandle = makeMesh('menu_cup_handle', cupHandleGeo, matBrass);
  cupHandle.position.set(0.033 * S, L.crownTopY + 0.050 * S, L.frameD * 0.55 + 0.024 * S);
  cupHandle.rotation.z = -Math.PI * 0.62;
  animGroup.add(cupHandle);
  cupHandleGeo.dispose();

  const steamGeo = makeTaperedTube([
    [-0.008 * S, 0, 0], [0.006 * S, 0.018 * S, 0], [-0.005 * S, 0.036 * S, 0]
  ], [0.0045 * S, 0.0055 * S, 0.0025 * S], 10, 6);
  const steamMesh = makeMesh('menu_cup_steam', steamGeo, matCream);
  steamMesh.position.set(0, L.crownTopY + 0.088 * S, L.frameD * 0.55 + 0.026 * S);
  animGroup.add(steamMesh);
  steamGeo.dispose();

  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.072 * S, 0.018 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.0095 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const bx = sx * (L.boardW * 0.5 - 0.028 * S);
      const by = sy * (L.boardH * 0.5 - 0.028 * S);
      const corner = makeMesh(`menu_corner_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}`, bracketGeo, matBrass);
      corner.position.set(bx, by, L.frameD + 0.005 * S);
      animGroup.add(corner);

      for (const [ri, rxOff, ryOff] of [[1, -0.018 * sx, 0.016 * sy], [2, 0.016 * sx, -0.018 * sy]]) {
        const rivet = makeMesh(`menu_rivet_${sx > 0 ? 'l' : 'r'}_${sy > 0 ? 't' : 'b'}_${ri}`, rivetGeo, matBrass);
        rivet.position.set(bx + rxOff * S, by + ryOff * S, L.frameD + 0.014 * S);
        animGroup.add(rivet);
      }
    }
  }
  bracketGeo.dispose();
  rivetGeo.dispose();

  const cleatGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW * 0.78, 0.048 * S, 0.014 * S, 0.004 * S, 1, 2.8));
  const boltGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.018 * S, 8);
  boltGeo.rotateX(Math.PI * 0.5);
  for (const [ci, cy] of [[1, L.boardH * 0.28], [2, -L.boardH * 0.28]]) {
    const cleat = makeMesh(`menu_rear_cleat_${ci}`, cleatGeo, matIron);
    cleat.position.set(0, cy, 0.005 * S);
    animGroup.add(cleat);
    for (const sx of [-1, 1]) {
      const bolt = makeMesh(`menu_rear_bolt_${ci}_${sx > 0 ? 'l' : 'r'}`, boltGeo, matBrass);
      bolt.position.set(sx * L.boardW * 0.31, cy, 0.004 * S);
      animGroup.add(bolt);
    }
  }
  cleatGeo.dispose();
  boltGeo.dispose();

  const mullionW = 0.028 * S;
  const colW = (L.innerW - mullionW * (L.panelCount - 1)) / L.panelCount;
  if (L.panelCount >= 2) {
    const mullionGeo = bakeConvexEdgeHighlight(makeRoundedBox(mullionW, L.innerH + 0.016 * S, 0.020 * S, 0.005 * S, 1, 2.6));
    for (let i = 1; i < L.panelCount; i++) {
      const mx = -L.innerW * 0.5 + i * colW + (i - 0.5) * mullionW;
      const mullion = markNamedPart(makeMesh(`menu_mullion_${i}`, mullionGeo, matTrimWood));
      mullion.position.set(mx, 0, L.slateFrontZ + 0.006 * S);
      animGroup.add(mullion);
    }
    mullionGeo.dispose();
  }

  const MENU_SECTIONS = [
    {
      title: 'ESPRESSO BAR',
      accent: '#F2C97D',
      rows: [
        ['Espresso', '$3.20'], ['Americano', '$3.60'], ['Cortado', '$4.00'],
        ['Flat White', '$4.40'], ['Cappuccino', '$4.50'], ['Caramel Latte', '$5.10']
      ]
    },
    {
      title: 'COLD BREW & TEA',
      accent: '#9FE2BF',
      rows: [
        ['Nitro Cold Brew', '$4.80'], ['Iced Matcha', '$5.20'], ['Chai Spice', '$4.60'],
        ['Honey Oolong', '$4.10'], ['Yuzu Espresso', '$5.40'], ['House Lemonade', '$3.90']
      ]
    },
    {
      title: 'ARTISAN BAKERY',
      accent: '#F6B8A8',
      rows: [
        ['Butter Croissant', '$3.80'], ['Pain au Chocolat', '$4.20'], ['Cinnamon Roll', '$4.50'],
        ['Almond Tart', '$4.90'], ['Blueberry Scone', '$3.70'], ['Biscotti Pair', '$3.20']
      ]
    }
  ];

  const flangeGeo = makeLatheProfile([
    [0, 0], [0.032 * S, 0], [0.032 * S, 0.010 * S], [0.018 * S, 0.018 * S], [0, 0.018 * S]
  ], 12);
  flangeGeo.rotateX(Math.PI * 0.5);
  const collarGeo = makeLatheProfile([
    [0, 0], [0.016 * S, 0], [0.018 * S, 0.022 * S], [0.014 * S, 0.028 * S], [0, 0.028 * S]
  ], 10);
  const shadeGeo = makeLatheProfile([
    [0, 0.068 * S], [0.022 * S, 0.068 * S], [0.048 * S, 0.050 * S], [0.078 * S, 0.012 * S],
    [0.084 * S, 0.002 * S], [0.078 * S, 0], [0.070 * S, 0.010 * S], [0.042 * S, 0.044 * S],
    [0.016 * S, 0.058 * S], [0, 0.058 * S]
  ], 16);
  const bulbGeo = new THREE.SphereGeometry(0.022 * S, 10, 8);
  const glassDomeGeo = new THREE.SphereGeometry(0.029 * S, 10, 8);

  for (let i = 0; i < L.panelCount; i++) {
    const colCenterX = -L.innerW * 0.5 + (i + 0.5) * colW + i * mullionW;
    const sec = MENU_SECTIONS[i % MENU_SECTIONS.length];

    const matMenuDecal = makeCanvasDecal(`mat_menu_panel_${i + 1}_decal`, (ctx2d, w, h) => {
      ctx2d.clearRect(0, 0, w, h);
      ctx2d.strokeStyle = 'rgba(247, 239, 224, 0.55)';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(18, 18, w - 36, h - 36);
      ctx2d.strokeStyle = sec.accent;
      ctx2d.lineWidth = 2;
      ctx2d.strokeRect(26, 26, w - 52, h - 52);

      ctx2d.fillStyle = sec.accent;
      ctx2d.font = 'bold 34px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText(sec.title, w * 0.5, 68, w - 84);

      ctx2d.beginPath();
      ctx2d.moveTo(46, 98);
      ctx2d.lineTo(w - 46, 98);
      ctx2d.strokeStyle = sec.accent;
      ctx2d.lineWidth = 2;
      ctx2d.stroke();

      ctx2d.font = '600 24px sans-serif';
      const startY = 148;
      const stepY = 54;
      for (let r = 0; r < sec.rows.length; r++) {
        const ry = startY + r * stepY;
        ctx2d.fillStyle = '#F7EFE0';
        ctx2d.textAlign = 'left';
        ctx2d.fillText(sec.rows[r][0], 46, ry, w - 180);
        ctx2d.fillStyle = sec.accent;
        ctx2d.textAlign = 'right';
        ctx2d.fillText(sec.rows[r][1], w - 46, ry, 100);
        ctx2d.fillStyle = 'rgba(247, 239, 224, 0.25)';
        ctx2d.fillRect(46, ry + 20, w - 92, 1.5);
      }

      ctx2d.fillStyle = 'rgba(247, 239, 224, 0.72)';
      ctx2d.font = 'italic 18px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('Freshly Roasted Daily · Oat / Almond +$0.60', w * 0.5, h - 46, w - 88);
    }, { width: 512, height: 512, roughness: 0.85, metalness: 0.02 });

    mountSurfaceDecal(`menu_panel_decal_${i + 1}`, slateMesh, matMenuDecal, [colW * 0.92, L.innerH * 0.92], {
      face: '+z',
      offsetUV: [colCenterX, 0],
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const lampX = L.panelCount === 1 ? 0 : colCenterX;
    const lampBaseY = L.boardH * 0.5 + L.crownH * 0.45;
    const lampBaseZ = L.frameD + 0.018 * S;
    const flange = makeMesh(`menu_lamp_flange_${i + 1}`, flangeGeo, matBrass);
    flange.position.set(lampX, lampBaseY, lampBaseZ);
    animGroup.add(flange);

    const armPts = [
      [lampX, lampBaseY, lampBaseZ - 0.008 * S],
      [lampX, lampBaseY + 0.068 * S, lampBaseZ + 0.070 * S],
      [lampX, lampBaseY + 0.095 * S, lampBaseZ + 0.165 * S],
      [lampX, lampBaseY + 0.048 * S, lampBaseZ + 0.228 * S]
    ];
    const armGeo = makeTaperedTube(armPts, [0.0095 * S, 0.0085 * S, 0.008 * S, 0.008 * S], 14, 8);
    const armMesh = markNamedPart(makeMesh(`menu_lamp_arm_${i + 1}`, armGeo, matIron));
    animGroup.add(armMesh);
    armGeo.dispose();

    const shadeX = lampX;
    const shadeY = lampBaseY - 0.012 * S;
    const shadeZ = lampBaseZ + 0.228 * S;
    const collar = makeMesh(`menu_lamp_collar_${i + 1}`, collarGeo, matBrass);
    collar.position.set(shadeX, shadeY + 0.056 * S, shadeZ);
    animGroup.add(collar);

    const shade = markNamedPart(makeMesh(`menu_lamp_shade_${i + 1}`, shadeGeo, matIron));
    shade.position.set(shadeX, shadeY, shadeZ);
    shade.rotation.x = -0.22;
    animGroup.add(shade);

    const bulb = makeMesh(`menu_lamp_bulb_${i + 1}`, bulbGeo, matBulb, false);
    bulb.position.set(shadeX, shadeY + 0.022 * S, shadeZ - 0.004 * S);
    animGroup.add(bulb);

    const globe = makeMesh(`menu_lamp_glass_${i + 1}`, glassDomeGeo, matGlass, false);
    globe.position.set(shadeX, shadeY + 0.020 * S, shadeZ - 0.004 * S);
    animGroup.add(globe);
  }
  flangeGeo.dispose();
  collarGeo.dispose();
  shadeGeo.dispose();
  bulbGeo.dispose();
  glassDomeGeo.dispose();

  if (L.hasChalkLedge) {
    const ledgeGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW + 0.056 * S, L.ledgeH, L.ledgeD, 0.008 * S, 2, L.smooth));
    const ledgeMesh = markNamedPart(makeMesh('menu_chalk_ledge', ledgeGeo, matTrimWood));
    ledgeMesh.position.set(0, L.ledgeY, L.frameD + L.ledgeD * 0.5 - 0.012 * S);
    animGroup.add(ledgeMesh);
    ledgeGeo.dispose();

    const lipGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.boardW + 0.044 * S, 0.016 * S, 0.014 * S, 0.004 * S, 1, 2.8));
    const lipMesh = makeMesh('menu_chalk_ledge_lip', lipGeo, matWood);
    lipMesh.position.set(0, L.ledgeY + L.ledgeH * 0.5 + 0.005 * S, L.frameD + L.ledgeD - 0.020 * S);
    animGroup.add(lipMesh);
    lipGeo.dispose();

    const corbelPts = [[0, 0], [0.068 * S, 0], [0.060 * S, -0.022 * S], [0.024 * S, -0.056 * S], [0, -0.072 * S]];
    const corbelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(corbelPts, 0.022 * S, 0.004 * S, { axis: 'x', cornerRadius: 0.006 * S, bevelSegments: 1 }));
    for (const sx of [-1, 1]) {
      const corbel = makeMesh(`menu_ledge_bracket_${sx > 0 ? 'l' : 'r'}`, corbelGeo, matBrass);
      corbel.position.set(sx * L.boardW * 0.36, L.ledgeY - L.ledgeH * 0.42, L.frameD - 0.008 * S);
      animGroup.add(corbel);
    }
    corbelGeo.dispose();

    const chalkGeo = makeLatheProfile([
      [0, -0.032 * S], [0.0065 * S, -0.032 * S], [0.0065 * S, 0.032 * S], [0, 0.032 * S]
    ], 8);
    chalkGeo.rotateZ(Math.PI * 0.5);
    const trayTopY = L.ledgeY + L.ledgeH * 0.5;
    for (const [ci, cx, cz] of [[1, -0.26, 0.032], [2, -0.17, 0.048], [3, -0.09, 0.028]]) {
      const chalk = makeMesh(`menu_chalk_stick_${ci}`, chalkGeo, ci === 2 ? matFelt : matCream);
      chalk.position.set(cx * S, trayTopY + 0.0055 * S, L.frameD + cz * S);
      chalk.rotation.y = (rand() - 0.5) * 0.14;
      animGroup.add(chalk);
    }
    chalkGeo.dispose();

    const eraserWoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.022 * S, 0.044 * S, 0.006 * S, 1, 2.6));
    const eraserFeltGeo = makeRoundedBox(0.112 * S, 0.014 * S, 0.042 * S, 0.003 * S, 1, 2.6);
    const eraserX = 0.18 * S;
    const eraserZ = L.frameD + 0.042 * S;
    const eraserYaw = -0.07;
    const eraserFelt = makeMesh('menu_eraser_felt', eraserFeltGeo, matFelt);
    eraserFelt.position.set(eraserX, trayTopY + 0.006 * S, eraserZ);
    eraserFelt.rotation.y = eraserYaw;
    animGroup.add(eraserFelt);
    const eraserWood = markNamedPart(makeMesh('menu_eraser_handle', eraserWoodGeo, matWood));
    eraserWood.position.set(eraserX, trayTopY + 0.021 * S, eraserZ);
    eraserWood.rotation.y = eraserYaw;
    animGroup.add(eraserWood);
    eraserWoodGeo.dispose();
    eraserFeltGeo.dispose();

    const tagW = 0.28 * S;
    const tagH = 0.095 * S;
    const tagX = L.boardW * 0.30;
    const tagY = L.ledgeY - 0.115 * S;
    const tagZ = L.frameD + 0.032 * S;
    const tagGeo = bakeConvexEdgeHighlight(makeRoundedBox(tagW, tagH, 0.018 * S, 0.006 * S, 1, 2.6));
    const tagMesh = markNamedPart(makeMesh('menu_special_tag', tagGeo, matTrimWood));
    tagMesh.position.set(tagX, tagY, tagZ);
    animGroup.add(tagMesh);
    tagGeo.dispose();

    for (const [si, sx] of [[1, -tagW * 0.34], [2, tagW * 0.34]]) {
      makeStrutBetween(
        `menu_tag_chain_${si}`,
        [tagX + sx, L.ledgeY - L.ledgeH * 0.35, tagZ],
        [tagX + sx, tagY + tagH * 0.42, tagZ],
        0.0045 * S,
        matBrass,
        { embed: 0.008 * S, radialSeg: 6, parent: animGroup }
      );
    }

    const matTagDecal = makeCanvasDecal('mat_menu_special_decal', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#2B3036';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#D4A24C';
      ctx2d.lineWidth = 6;
      ctx2d.strokeRect(8, 8, w - 16, h - 16);
      ctx2d.fillStyle = '#F7EFE0';
      ctx2d.font = 'bold 34px Georgia, serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('FRESH BREW', w * 0.5, h * 0.5, w - 36);
    }, { width: 256, height: 96, roughness: 0.80, metalness: 0.04 });
    mountSurfaceDecal('menu_special_tag_decal', tagMesh, matTagDecal, [tagW * 0.88, tagH * 0.78], {
      face: '+z',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  addSocket('wall_mount', animGroup, [0, 0, 0], [0, 0, 0], {
    provides: 'prop_small',
    accepts: ['prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.crownTopY, L.frameD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [
    0,
    L.hasChalkLedge ? L.ledgeY + L.ledgeH * 0.5 : -L.boardH * 0.5,
    L.hasChalkLedge ? L.frameD + L.ledgeD * 0.45 : L.frameD * 0.5
  ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_wall_cafe_menu',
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
    alignMode: 'wall-back',
    rigMetrics: {}
  });
}