// Asset: popcorn_wagon_cart | Pack: holiday | OpenPoly3D V1.0 Recipe
// Vintage carnival popcorn wagon cart with rolling spoked wheels, glass kettle showcase, and hinged striped roof.

export const meta = {
  id: 'popcorn_wagon_cart',
  name: 'Popcorn Wagon Cart',
  pack: 'holiday',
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
  affordances: ['placeable_floor', 'openable_container', 'light_source', 'customizable_colorway'],
  sceneTags: ['carnival', 'holiday', 'popcorn', 'wagon', 'cart', 'street_food', 'vintage', 'festival'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside glass popping showcase above the popcorn bed for extra food props or steam VFX',
    slot_1: 'On the side brass serving shelf for popcorn boxes, cups, or condiments',
    top_stack: 'Top center of the hinged arched canopy roof for carnival pennants or toppers'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'carnival_red',
      options: ['carnival_red', 'royal_circus', 'vintage_mint']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    cartWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.88,
      min: 0.72,
      max: 1.12,
      step: 0.04
    },
    hasSideShelfAndCups: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Carnival Red Wagon',
      values: { colorway: 'carnival_red', accentColor: '', cartWidth: 0.88, hasSideShelfAndCups: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Mint Cart',
      values: { colorway: 'vintage_mint', accentColor: '', cartWidth: 0.72, hasSideShelfAndCups: false, openAmount: 0.0, nightMode: false, scale: 0.8 }
    },
    grand_max: {
      label: 'Grand Circus Concession',
      values: { colorway: 'royal_circus', accentColor: '', cartWidth: 1.12, hasSideShelfAndCups: true, openAmount: 0.5, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Night Fairground Glow',
      values: { colorway: 'carnival_red', accentColor: '#FF9E2C', cartWidth: 0.92, hasSideShelfAndCups: true, openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Slim Vendor Cart',
      values: { colorway: 'royal_circus', accentColor: '#00E5FF', cartWidth: 0.80, hasSideShelfAndCups: false, openAmount: 0.4, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'cotton_candy_stall',
    'striped_popcorn_bucket',
    'carnival_balloon_stand',
    'vintage_fairground_lamp'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeVaultedChestBox,
    makeLatheProfile, makeTaperedTube, makeSmoothBlob,
    bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['carnival_red', 'royal_circus', 'vintage_mint'], 'carnival_red');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const cartWidth = clamp(options.cartWidth, 0.72, 1.12, 0.88);
  const hasSideShelfAndCups = options.hasSideShelfAndCups !== undefined ? Boolean(options.hasSideShelfAndCups) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, cartWidth, hasSideShelfAndCups, openAmount, nightMode, scale: scaleVal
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
    carnival_red: { body: '#C93B4B', cream: '#FFF6E5', wood: '#8F5B32', brass: '#D4A24C', iron: '#353C46', lamp: '#FF9E2C', popcorn: '#F6DC8C', butter: '#E8B23A' },
    royal_circus: { body: '#2F5DA8', cream: '#FFF4DC', wood: '#754624', brass: '#E2B454', iron: '#2C333E', lamp: '#FFBE44', popcorn: '#F7E099', butter: '#E5A938' },
    vintage_mint: { body: '#4FA695', cream: '#FFF8EB', wood: '#9C6B3F', brass: '#D6A856', iron: '#3B444E', lamp: '#FFB24A', popcorn: '#F6DE92', butter: '#E6B442' }
  };
  const pal = PALETTES[colorway] || PALETTES.carnival_red;
  const lampHex = resolveHex(accentColor, pal.lamp);

  const S = scaleVal;
  const rWheelBig = 0.29 * S;
  const wheelThick = 0.052 * S;
  const cartW = cartWidth * S;
  const cartD = 0.62 * S;
  const chassisY = 0.24 * S;
  const cartH = 0.56 * S;
  const counterY = chassisY + cartH;
  const counterThick = 0.044 * S;
  const cabW = cartW * 0.92;
  const cabD = cartD * 0.88;
  const cabH = 0.64 * S;
  const cabBotY = counterY + counterThick;
  const cabTopY = cabBotY + cabH;
  const roofW = cartW + 0.14 * S;
  const roofD = cartD + 0.12 * S;
  const roofRimH = 0.095 * S;
  const roofArchH = 0.21 * S;
  const wheelX = cartW * 0.5 + wheelThick * 0.5 + 0.042 * S;
  const wheelZ = 0.08 * S;
  const legX = cartW * 0.36;
  const legZ = -cartD * 0.36;
  const rWheelHub = 0.052 * S;
  const rKettle = 0.135 * S;
  const shelfW = 0.26 * S;
  const shelfD = cabD * 0.82;
  const shelfY = counterY + counterThick * 0.35;

  const L = strictLayout({
    S, rWheelBig, wheelThick, cartW, cartD, chassisY, cartH, counterY, counterThick,
    cabW, cabD, cabH, cabBotY, cabTopY, roofW, roofD, roofRimH, roofArchH,
    wheelX, wheelZ, legX, legZ, rWheelHub, rKettle, shelfW, shelfD, shelfY,
    hasSideShelfAndCups
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matBody = makeMat('mat_cart_body', 'primary_surface', {
    color: pal.body, roughness: 0.44, metalness: 0.06, aoMode: 'warm'
  });
  const matCream = makeMat('mat_cart_cream', 'secondary_trim', {
    color: pal.cream, roughness: 0.48, metalness: 0.04, aoMode: 'warm'
  });
  const matWood = makeMat('mat_cart_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02
  });
  const matBrass = makeMat('mat_cart_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_cart_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matRubber = makeMat('mat_cart_rubber', 'secondary_trim', {
    color: '#2B3038', roughness: 0.88, metalness: 0.02, microTexture: true, microKind: 'rubber'
  });
  const matPopcorn = makeMat('mat_cart_popcorn', 'organic_skin', {
    color: pal.popcorn, roughness: 0.82, metalness: 0.0, aoMode: 'warm'
  });
  const matButter = makeMat('mat_cart_butter', 'cloth_accent', {
    color: pal.butter, roughness: 0.56, metalness: 0.04
  });
  const matGlass = makeMat('mat_cart_glass', 'glass_clear', {
    color: '#D8F2FF', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.32, depthWrite: false
  });
  const matLamp = makeMat('mat_cart_lamp', 'emissive_core', {
    color: lampHex, roughness: 0.14, metalness: 0.08,
    emissive: lampHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: lampHex, dayEmissiveIntensity: 0.22,
    nightEmissive: lampHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.carnival_red;
    const lHex = rHex(applied.accentColor, p.lamp);
    if (matByName.mat_cart_body) matByName.mat_cart_body.color.set(p.body);
    if (matByName.mat_cart_cream) matByName.mat_cart_cream.color.set(p.cream);
    if (matByName.mat_cart_wood) matByName.mat_cart_wood.color.set(p.wood);
    if (matByName.mat_cart_brass) matByName.mat_cart_brass.color.set(p.brass);
    if (matByName.mat_cart_iron) matByName.mat_cart_iron.color.set(p.iron);
    if (matByName.mat_cart_popcorn) matByName.mat_cart_popcorn.color.set(p.popcorn);
    if (matByName.mat_cart_butter) matByName.mat_cart_butter.color.set(p.butter);
    if (matByName.mat_cart_lamp) {
      matByName.mat_cart_lamp.color.set(lHex);
      setDayEmissive(matByName.mat_cart_lamp, lHex, 0.22);
      setNightEmissive(matByName.mat_cart_lamp, lHex, 1.55);
    }
  });

  // --- Lower Wagon Body & Counter ---
  const baseGeo = makeRoundedBox(L.cartW, L.cartH, L.cartD, 0.024 * S, {
    segments: 2, smoothness: smoothVal, taper: 1.04
  });
  const baseMesh = markNamedPart(makeMesh('cart_lower_body', baseGeo, matBody));
  baseMesh.position.set(0, L.chassisY + L.cartH * 0.5, 0);
  animGroup.add(baseMesh);
  baseGeo.dispose();

  const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cartW + 0.04 * S, 0.046 * S, L.cartD + 0.04 * S, 0.012 * S, 2, 2.5));
  const plinthMesh = markNamedPart(makeMesh('cart_chassis_skirt', plinthGeo, matWood));
  plinthMesh.position.set(0, L.chassisY + 0.015 * S, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const counterGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cartW + 0.07 * S, L.counterThick, L.cartD + 0.07 * S, 0.014 * S, 2, 2.4));
  const counterMesh = markNamedPart(makeMesh('cart_counter_top', counterGeo, matCream));
  counterMesh.position.set(0, L.counterY + L.counterThick * 0.5, 0);
  animGroup.add(counterMesh);
  counterGeo.dispose();

  const frontRecessW = L.cartW * 0.78;
  const frontRecessH = L.cartH * 0.66;
  const frontRecessD = 0.028 * S;
  const frontPanelGeo = makeRecessedPanel(frontRecessW, frontRecessH, frontRecessD, 0.032 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' });
  const frontPanel = markNamedPart(makeMesh('cart_front_panel', frontPanelGeo, matCream));
  frontPanel.position.set(0, L.chassisY + L.cartH * 0.52, L.cartD * 0.5 + 0.012 * S);
  animGroup.add(frontPanel);
  frontPanelGeo.dispose();

  const backPanelGeo = makeRecessedPanel(frontRecessW, frontRecessH, frontRecessD, 0.032 * S, 0.012 * S, 0.006 * S, { upAxis: '-z' });
  const backPanel = markNamedPart(makeMesh('cart_back_service_door', backPanelGeo, matCream));
  backPanel.position.set(0, L.chassisY + L.cartH * 0.52, -L.cartD * 0.5 - 0.012 * S);
  animGroup.add(backPanel);
  backPanelGeo.dispose();

  const backKnobGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.012 * S, 0.018 * S], [0.022 * S, 0.028 * S], [0, 0.036 * S]], 12);
  const backKnob = makeMesh('cart_back_door_knob', backKnobGeo, matBrass);
  backKnob.rotation.x = -Math.PI * 0.5;
  backKnob.position.set(frontRecessW * 0.34, L.chassisY + L.cartH * 0.54, -L.cartD * 0.5 - 0.022 * S);
  animGroup.add(backKnob);
  backKnobGeo.dispose();

  const matFrontDecal = makeCanvasDecal('mat_cart_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C93B4B';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(26, 26, w - 52, h - 52);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.font = 'bold 58px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('FRESH', w * 0.5, h * 0.36, w - 84);
    ctx2d.fillStyle = '#8F5B32';
    ctx2d.font = 'bold 64px serif';
    ctx2d.fillText('POPCORN', w * 0.5, h * 0.68, w - 84);
  }, { width: 512, height: 256, roughness: 0.42, metalness: 0.08 });
  mountSurfaceDecal('cart_front_sign_decal', frontPanel, matFrontDecal, [frontRecessW * 0.80, frontRecessH * 0.78], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.012 * S,
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const cornerTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.cartH + 0.01 * S, 0.044 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const cTrim = makeMesh(`cart_corner_trim_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerTrimGeo, matBrass);
      cTrim.position.set(sx * (L.cartW * 0.5 - 0.006 * S), L.chassisY + L.cartH * 0.5, sz * (L.cartD * 0.5 - 0.006 * S));
      animGroup.add(cTrim);

      for (const ry of [0.22, 0.78]) {
        const riv = makeMesh(`cart_rivet_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}_${ry > 0.5 ? 't' : 'b'}`, rivetGeo, matBrass);
        riv.position.set(sx * (L.cartW * 0.5 + 0.014 * S), L.chassisY + L.cartH * ry, sz * (L.cartD * 0.5 - 0.004 * S));
        animGroup.add(riv);
      }
    }
  }
  cornerTrimGeo.dispose();
  rivetGeo.dispose();

  // --- Undercarriage: Axle, Support Legs & Rolling Spoked Wagon Wheels ---
  makeStrutBetween('cart_axle_shaft', [-L.wheelX, L.rWheelBig, L.wheelZ], [L.wheelX, L.rWheelBig, L.wheelZ], 0.020 * S, matIron, {
    embed: 0.02 * S, radialSeg: 10, parent: animGroup
  });

  const axleBracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.06 * S, 0.09 * S, 0.08 * S, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    const brk = makeMesh(`cart_axle_bracket_${sx > 0 ? 'l' : 'r'}`, axleBracketGeo, matIron);
    brk.position.set(sx * (L.cartW * 0.36), L.chassisY - 0.015 * S, L.wheelZ);
    animGroup.add(brk);
    makeStrutBetween(`cart_axle_hanger_${sx > 0 ? 'l' : 'r'}`, [sx * (L.cartW * 0.36), L.chassisY + 0.01 * S, L.wheelZ], [sx * (L.cartW * 0.36), L.rWheelBig, L.wheelZ], 0.018 * S, matIron, {
      embed: 0.015 * S, radialSeg: 8, parent: animGroup
    });
  }
  axleBracketGeo.dispose();

  const legFootH = 0.036 * S;
  const legPostH = L.chassisY - legFootH + 0.025 * S;
  const legFootGeo = makeLatheProfile([[0, 0], [0.034 * S, 0], [0.032 * S, legFootH * 0.7], [0.024 * S, legFootH], [0, legFootH]], 12);
  const legPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, legPostH, 0.044 * S, 0.009 * S, 1, 2.6));
  for (const sx of [-1, 1]) {
    const legFoot = makeMesh(`cart_support_foot_${sx > 0 ? 'l' : 'r'}`, legFootGeo, matRubber);
    legFoot.position.set(sx * L.legX, 0, L.legZ);
    animGroup.add(legFoot);

    const legPost = makeMesh(`cart_support_leg_${sx > 0 ? 'l' : 'r'}`, legPostGeo, matIron);
    legPost.position.set(sx * L.legX, legFootH + legPostH * 0.5 - 0.006 * S, L.legZ);
    animGroup.add(legPost);

    makeStrutBetween(`cart_leg_brace_${sx > 0 ? 'l' : 'r'}`, [sx * L.legX, L.chassisY * 0.45, L.legZ], [sx * L.legX, L.chassisY + 0.01 * S, L.legZ + 0.14 * S], 0.012 * S, matIron, {
      embed: 0.015 * S, radialSeg: 8, parent: animGroup
    });
  }
  legFootGeo.dispose();
  legPostGeo.dispose();

  const tireGeo = new THREE.TorusGeometry(L.rWheelBig - 0.022 * S, 0.022 * S, 10, 24);
  tireGeo.rotateY(Math.PI * 0.5);
  const rimGeo = new THREE.TorusGeometry(L.rWheelBig - 0.042 * S, 0.016 * S, 8, 24);
  rimGeo.rotateY(Math.PI * 0.5);
  const hubGeo = makeLatheProfile([
    [0, -0.036 * S], [L.rWheelHub, -0.032 * S], [L.rWheelHub * 0.92, 0.032 * S],
    [L.rWheelHub * 0.55, 0.048 * S], [0, 0.052 * S]
  ], 14);
  hubGeo.rotateZ(-Math.PI * 0.5);

  for (const [sideTag, sx] of [['l', 1], ['r', -1]]) {
    const wheelPivot = markNamedPart(mountPivotAtLocal(`wheel_${sideTag}_pivot`, animGroup, [sx * L.wheelX, L.rWheelBig, L.wheelZ], {
      role: 'wheel_roll',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['x'],
      limitsDeg: { x: [-360, 360] }
    }));

    const tire = makeMesh(`wheel_${sideTag}_tire`, tireGeo, matRubber);
    wheelPivot.add(tire);

    const rim = makeMesh(`wheel_${sideTag}_rim`, rimGeo, matBrass);
    wheelPivot.add(rim);

    const hub = makeMesh(`wheel_${sideTag}_hub`, hubGeo, matBrass);
    if (sx < 0) hub.rotation.y = Math.PI;
    wheelPivot.add(hub);

    const spokeCount = 8;
    for (let si = 0; si < spokeCount; si++) {
      const ang = (si / spokeCount) * Math.PI * 2;
      const py = Math.cos(ang) * (L.rWheelBig - 0.044 * S);
      const pz = Math.sin(ang) * (L.rWheelBig - 0.044 * S);
      makeStrutBetween(`wheel_${sideTag}_spoke_${si}`, [0, 0, 0], [0, py, pz], 0.0095 * S, matBody, {
        embed: 0.012 * S, radialSeg: 6, parent: wheelPivot
      });
    }
  }
  tireGeo.dispose();
  rimGeo.dispose();
  hubGeo.dispose();

  // --- Upper Glass Showcase Frame, Panes, Kettle & Popcorn Mound ---
  const postW = 0.038 * S;
  const cornerPostGeo = bakeConvexEdgeHighlight(makeRoundedBox(postW, L.cabH + 0.016 * S, postW, 0.008 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const post = makeMesh(`showcase_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, cornerPostGeo, matBrass);
      post.position.set(sx * (L.cabW * 0.5 - postW * 0.5), L.cabBotY + L.cabH * 0.5, sz * (L.cabD * 0.5 - postW * 0.5));
      animGroup.add(post);
    }
  }
  cornerPostGeo.dispose();

  const railThick = 0.030 * S;
  const railXGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.cabW - postW * 1.4, railThick, railThick, 0.006 * S, 1, 2.8));
  const railZGeo = bakeConvexEdgeHighlight(makeRoundedBox(railThick, railThick, L.cabD - postW * 1.4, 0.006 * S, 1, 2.8));
  for (const [ryTag, ry] of [['bot', L.cabBotY + railThick * 0.5], ['top', L.cabTopY - railThick * 0.5]]) {
    for (const sz of [-1, 1]) {
      const rX = makeMesh(`showcase_rail_x_${ryTag}_${sz > 0 ? 'f' : 'b'}`, railXGeo, matBrass);
      rX.position.set(0, ry, sz * (L.cabD * 0.5 - postW * 0.5));
      animGroup.add(rX);
    }
    for (const sx of [-1, 1]) {
      const rZ = makeMesh(`showcase_rail_z_${ryTag}_${sx > 0 ? 'l' : 'r'}`, railZGeo, matBrass);
      rZ.position.set(sx * (L.cabW * 0.5 - postW * 0.5), ry, 0);
      animGroup.add(rZ);
    }
  }
  railXGeo.dispose();
  railZGeo.dispose();

  const glassThick = 0.008 * S;
  const glassFrontGeo = makeRoundedBox(L.cabW - postW * 1.9, L.cabH - railThick * 1.9, glassThick, 0.002 * S, 1, 2.2);
  const glassSideGeo = makeRoundedBox(glassThick, L.cabH - railThick * 1.9, L.cabD - postW * 1.9, 0.002 * S, 1, 2.2);
  for (const [tag, sz] of [['front', 1], ['back', -1]]) {
    const gPane = makeMesh(`showcase_glass_${tag}`, glassFrontGeo, matGlass, false);
    gPane.position.set(0, L.cabBotY + L.cabH * 0.5, sz * (L.cabD * 0.5 - postW * 0.5));
    animGroup.add(gPane);
  }
  for (const [tag, sx] of [['left', 1], ['right', -1]]) {
    const gPane = makeMesh(`showcase_glass_${tag}`, glassSideGeo, matGlass, false);
    gPane.position.set(sx * (L.cabW * 0.5 - postW * 0.5), L.cabBotY + L.cabH * 0.5, 0);
    animGroup.add(gPane);
  }
  glassFrontGeo.dispose();
  glassSideGeo.dispose();

  // Interior Popcorn Bed & Kernel Clusters
  const popcornBedGeo = makeSmoothBlob(L.cabW * 0.27, {
    wSeg: 14, hSeg: 10, amp: 0.14, freq: 4.5, scaleX: 1.48, scaleY: 0.44, scaleZ: 0.92, seed: 19
  });
  const popcornBed = markNamedPart(makeMesh('showcase_popcorn_bed', popcornBedGeo, matPopcorn));
  popcornBed.position.set(0, L.cabBotY + 0.085 * S, 0);
  animGroup.add(popcornBed);
  popcornBedGeo.dispose();

  const kernelGeo = makeSmoothBlob(0.026 * S, { wSeg: 7, hSeg: 6, amp: 0.24, freq: 5.2, scaleX: 1.15, scaleY: 0.95, scaleZ: 1.05, seed: 41 });
  for (let ki = 0; ki < 12; ki++) {
    const ang = (ki / 12) * Math.PI * 2 + rand() * 0.4;
    const radX = (0.12 + rand() * 0.22) * L.cabW;
    const radZ = (0.10 + rand() * 0.22) * L.cabD;
    const kMesh = makeMesh(`showcase_kernel_${ki}`, kernelGeo, ki % 3 === 0 ? matButter : matPopcorn);
    kMesh.position.set(Math.cos(ang) * radX, L.cabBotY + 0.145 * S + (rand() * 0.035 * S), Math.sin(ang) * radZ);
    kMesh.rotation.set(rand() * 3.14, rand() * 3.14, rand() * 3.14);
    animGroup.add(kMesh);
  }
  kernelGeo.dispose();

  // Suspended Vintage Brass Popping Kettle + Warm Interior Heat Lamp
  const kettleY = L.cabBotY + L.cabH * 0.58;
  makeStrutBetween('kettle_hanger_bar', [-L.cabW * 0.46, L.cabTopY - 0.045 * S, 0], [L.cabW * 0.46, L.cabTopY - 0.045 * S, 0], 0.011 * S, matIron, {
    embed: 0.015 * S, radialSeg: 8, parent: animGroup
  });
  for (const sx of [-1, 1]) {
    makeStrutBetween(`kettle_rod_${sx > 0 ? 'l' : 'r'}`, [sx * L.rKettle * 0.95, L.cabTopY - 0.045 * S, 0], [sx * L.rKettle * 0.95, kettleY + 0.03 * S, 0], 0.008 * S, matIron, {
      embed: 0.015 * S, radialSeg: 6, parent: animGroup
    });
  }

  const kettleGeo = makeLatheProfile([
    [0, -0.08 * S], [L.rKettle * 0.72, -0.075 * S], [L.rKettle, -0.02 * S],
    [L.rKettle * 1.06, 0.045 * S], [L.rKettle * 0.96, 0.055 * S], [0, 0.055 * S]
  ], 18);
  const kettleMesh = markNamedPart(makeMesh('showcase_popping_kettle', kettleGeo, matBrass));
  kettleMesh.position.set(0, kettleY, 0);
  animGroup.add(kettleMesh);
  kettleGeo.dispose();

  const kettleLidGeo = makeLatheProfile([
    [0, 0], [L.rKettle * 0.98, 0], [L.rKettle * 0.78, 0.032 * S], [0.02 * S, 0.046 * S], [0, 0.052 * S]
  ], 16);
  const kettleLid = makeMesh('showcase_kettle_lid', kettleLidGeo, matIron);
  kettleLid.position.set(0, kettleY + 0.050 * S, 0);
  kettleLid.rotation.z = 0.14;
  animGroup.add(kettleLid);
  kettleLidGeo.dispose();

  const heatBulbGeo = new THREE.SphereGeometry(0.032 * S, 10, 8);
  const heatBulb = markNamedPart(makeMesh('showcase_heat_lamp', heatBulbGeo, matLamp, false));
  heatBulb.position.set(L.cabW * 0.24, L.cabTopY - 0.068 * S, L.cabD * 0.18);
  animGroup.add(heatBulb);
  heatBulbGeo.dispose();

  // --- Asymmetric Push Handle (-X) & Side Serving Shelf + Popcorn Cups (+X) ---
  const handleY = L.counterY + 0.04 * S;
  const handleOutX = -L.cartW * 0.5 - 0.17 * S;
  for (const sz of [-1, 1]) {
    const hz = sz * (L.cartD * 0.30);
    makeStrutBetween(`push_handle_arm_${sz > 0 ? 'f' : 'b'}`, [-L.cartW * 0.5 + 0.015 * S, L.counterY - 0.04 * S, hz], [handleOutX, handleY, hz], 0.014 * S, matBrass, {
      embed: 0.018 * S, radialSeg: 8, parent: animGroup
    });
  }
  const gripGeo = makeLatheProfile([
    [0, -L.cartD * 0.34], [0.020 * S, -L.cartD * 0.32], [0.024 * S, 0],
    [0.020 * S, L.cartD * 0.32], [0, L.cartD * 0.34]
  ], 12);
  gripGeo.rotateX(Math.PI * 0.5);
  const pushGrip = markNamedPart(makeMesh('cart_push_handle_grip', gripGeo, matWood));
  pushGrip.position.set(handleOutX, handleY, 0);
  animGroup.add(pushGrip);
  gripGeo.dispose();

  if (L.hasSideShelfAndCups) {
    const shelfX = L.cartW * 0.5 + L.shelfW * 0.5 + 0.018 * S;
    const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.shelfW, 0.032 * S, L.shelfD, 0.008 * S, 1, 2.5));
    const shelfMesh = markNamedPart(makeMesh('cart_side_shelf', shelfGeo, matWood));
    shelfMesh.position.set(shelfX, L.shelfY, 0);
    animGroup.add(shelfMesh);
    shelfGeo.dispose();

    for (const sz of [-1, 1]) {
      makeStrutBetween(`shelf_brace_${sz > 0 ? 'f' : 'b'}`, [L.cartW * 0.5 - 0.01 * S, L.shelfY - 0.10 * S, sz * L.shelfD * 0.34], [shelfX + L.shelfW * 0.28, L.shelfY - 0.008 * S, sz * L.shelfD * 0.34], 0.011 * S, matBrass, {
        embed: 0.015 * S, radialSeg: 6, parent: animGroup
      });
    }

    const cupGeo = makeLatheProfile([
      [0, 0], [0.036 * S, 0], [0.048 * S, 0.115 * S], [0.052 * S, 0.125 * S], [0, 0.125 * S]
    ], 12);
    const cupTopGeo = makeSmoothBlob(0.044 * S, { wSeg: 8, hSeg: 6, amp: 0.22, freq: 5.0, scaleX: 1.0, scaleY: 0.68, scaleZ: 1.0, seed: 31 });
    for (const [ci, cz, rotY] of [[1, 0.11 * S, 0.25], [2, -0.02 * S, -0.4]]) {
      const cup = makeMesh(`shelf_popcorn_cup_${ci}`, cupGeo, ci === 1 ? matBody : matCream);
      cup.position.set(shelfX - 0.015 * S, L.shelfY + 0.014 * S, cz);
      cup.rotation.y = rotY;
      animGroup.add(cup);

      const cupPuff = makeMesh(`shelf_popcorn_puff_${ci}`, cupTopGeo, matPopcorn);
      cupPuff.position.set(shelfX - 0.015 * S, L.shelfY + 0.140 * S, cz);
      animGroup.add(cupPuff);
    }
    cupGeo.dispose();
    cupTopGeo.dispose();

    const pumpBodyGeo = makeLatheProfile([[0, 0], [0.032 * S, 0], [0.034 * S, 0.085 * S], [0.014 * S, 0.115 * S], [0, 0.125 * S]], 12);
    const pumpBody = makeMesh('shelf_butter_pump', pumpBodyGeo, matBrass);
    pumpBody.position.set(shelfX + 0.015 * S, L.shelfY + 0.014 * S, -0.15 * S);
    animGroup.add(pumpBody);
    pumpBodyGeo.dispose();
    makeStrutBetween('shelf_butter_spout', [shelfX + 0.015 * S, L.shelfY + 0.125 * S, -0.15 * S], [shelfX + 0.015 * S, L.shelfY + 0.108 * S, -0.105 * S], 0.006 * S, matBrass, {
      embed: 0.008 * S, radialSeg: 6, parent: animGroup
    });

    const bellGeo = makeLatheProfile([[0, 0], [0.038 * S, 0.004 * S], [0.026 * S, 0.038 * S], [0.012 * S, 0.056 * S], [0, 0.060 * S]], 12);
    const bell = makeMesh('cart_carnival_bell', bellGeo, matBrass);
    bell.position.set(L.cabW * 0.5 + 0.028 * S, L.cabTopY - 0.12 * S, L.cabD * 0.5 - 0.025 * S);
    bell.rotation.z = -0.22;
    animGroup.add(bell);
    bellGeo.dispose();
    makeStrutBetween('cart_bell_bracket', [L.cabW * 0.5 - 0.01 * S, L.cabTopY - 0.075 * S, L.cabD * 0.5 - 0.025 * S], [L.cabW * 0.5 + 0.028 * S, L.cabTopY - 0.068 * S, L.cabD * 0.5 - 0.025 * S], 0.008 * S, matBrass, {
      embed: 0.012 * S, radialSeg: 6, parent: animGroup
    });
  }

  // --- Hinged Arched Carnival Canopy Roof (lid_pivot -> lid_open_offset) ---
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.cabTopY, -L.cabD * 0.5], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-65, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 0.92, 0, 0] });

  const roofGeo = makeVaultedChestBox(L.roofW, L.roofW * 0.96, L.roofRimH, L.roofD, L.roofD * 0.96, L.roofArchH, {
    hollow: true, wallThickness: 0.026 * S
  });
  const roofMesh = markNamedPart(makeMesh('cart_canopy_roof', roofGeo, matBody));
  roofMesh.position.set(0, L.roofRimH * 0.5, L.cabD * 0.5);
  lidOffset.add(roofMesh);
  roofGeo.dispose();

  // Alternating Cream Roof Stripes (Arched Tubes Hugging Vault)
  const stripeCount = 5;
  for (let si = 0; si < stripeCount; si++) {
    const sxPos = ((si / (stripeCount - 1)) - 0.5) * (L.roofW * 0.78);
    const archPts = [];
    for (let k = 0; k <= 8; k++) {
      const u = k / 8;
      const pz = (u - 0.5) * (L.roofD * 0.96) + L.cabD * 0.5;
      const py = L.roofRimH + Math.sin(u * Math.PI) * (L.roofArchH + 0.010 * S);
      archPts.push([sxPos, py, pz]);
    }
    const stripeGeo = makeTaperedTube(archPts, 0.032 * S, 12, 8, { profile: 'strap', aspect: 0.35, normalHint: [0, 1, 0] });
    const stripe = makeMesh(`roof_stripe_${si}`, stripeGeo, matCream);
    lidOffset.add(stripe);
    stripeGeo.dispose();
  }

  // Scalloped Front & Back Carnival Eave Valance
  const scallopCount = 6;
  const scallopGeo = makeRoundedBox((L.roofW * 0.92) / scallopCount - 0.008 * S, 0.068 * S, 0.018 * S, 0.018 * S, 1, 2.2);
  for (const [eTag, ez] of [['f', L.cabD * 0.5 + L.roofD * 0.5 + 0.004 * S], ['b', L.cabD * 0.5 - L.roofD * 0.5 - 0.004 * S]]) {
    for (let vi = 0; vi < scallopCount; vi++) {
      const vx = ((vi + 0.5) / scallopCount - 0.5) * (L.roofW * 0.92);
      const valTab = makeMesh(`roof_valance_${eTag}_${vi}`, scallopGeo, vi % 2 === 0 ? matCream : matBody);
      valTab.position.set(vx, -0.015 * S, ez);
      lidOffset.add(valTab);
    }
  }
  scallopGeo.dispose();

  // Front Marquee Signboard & Glowing Bulbs
  const marqueeW = L.roofW * 0.72;
  const marqueeH = 0.145 * S;
  const marqueeGeo = bakeConvexEdgeHighlight(makeRoundedBox(marqueeW, marqueeH, 0.032 * S, 0.010 * S, 1, 2.6));
  const marqueeBoard = markNamedPart(makeMesh('roof_marquee_board', marqueeGeo, matBrass));
  marqueeBoard.position.set(0, L.roofRimH + 0.055 * S, L.cabD * 0.5 + L.roofD * 0.5 + 0.012 * S);
  lidOffset.add(marqueeBoard);
  marqueeGeo.dispose();

  const matMarqueeDecal = makeCanvasDecal('mat_cart_marquee_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B1820';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFD26A';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 74px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('POPCORN', w * 0.5, h * 0.54, w - 48);
  }, {
    width: 512, height: 128, roughness: 0.34, metalness: 0.12,
    dayEmissive: '#3B1820', dayEmissiveIntensity: 0.05,
    nightEmissive: '#FFBE55', nightEmissiveIntensity: 0.55
  });
  mountSurfaceDecal('roof_marquee_text', marqueeBoard, matMarqueeDecal, [marqueeW * 0.88, marqueeH * 0.78], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: lidOffset
  });

  const bulbGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
  for (let bi = 0; bi < 5; bi++) {
    const bx = ((bi / 4) - 0.5) * (marqueeW * 0.84);
    const bulb = makeMesh(`roof_marquee_bulb_${bi}`, bulbGeo, matLamp, false);
    bulb.position.set(bx, L.roofRimH + marqueeH * 0.5 + 0.068 * S, L.cabD * 0.5 + L.roofD * 0.5 + 0.018 * S);
    lidOffset.add(bulb);
  }
  bulbGeo.dispose();

  // Offset Brass Exhaust Chimney Flue (Asymmetric Roof Accent)
  const flueGeo = makeLatheProfile([
    [0, 0], [0.044 * S, 0], [0.036 * S, 0.03 * S], [0.032 * S, 0.18 * S],
    [0.058 * S, 0.21 * S], [0.052 * S, 0.23 * S], [0, 0.24 * S]
  ], 14);
  const flueMesh = markNamedPart(makeMesh('roof_exhaust_chimney', flueGeo, matBrass));
  flueMesh.position.set(-L.roofW * 0.26, L.roofRimH + L.roofArchH * 0.72, L.cabD * 0.5 - L.roofD * 0.18);
  lidOffset.add(flueMesh);
  flueGeo.dispose();

  // --- Sockets & Colliders ---
  addSocket('interior_socket', animGroup, [0, L.cabBotY + 0.22 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.cartW * 0.5 + L.shelfW * 0.5 + 0.018 * S, L.shelfY + 0.016 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', lidOffset, [0, L.roofRimH + L.roofArchH, L.cabD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_popcorn_cart_body',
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