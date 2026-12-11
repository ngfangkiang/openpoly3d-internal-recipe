// Asset: office_coffee_machine | Pack: office_tech | OpenPoly3D V1.0 Recipe
// Commercial bean-to-cup office espresso station with hinged hopper lid, sliding drip tray, OLED UI & optional milk station.
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'office_coffee_machine',
  name: 'Office Coffee Machine',
  pack: 'office_tech',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'tabletop',
    clearanceRadius: 0.45,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['beverage_dispenser', 'openable_lid', 'sliding_drip_tray', 'customizable_colorway'],
  sceneTags: ['office', 'coffee', 'espresso', 'appliance', 'breakroom', 'workstation', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    cup_slot: 'Brushed stainless drip-tray brew deck directly beneath the dual espresso spouts',
    top_stack: 'Heated top cup-warmer tray for stacking ceramic espresso cups',
    interior_socket: 'Inside the top roasted coffee bean hopper cavity'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'obsidian_chrome',
      options: ['obsidian_chrome', 'barista_cream', 'crimson_retro']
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
      min: 0.38,
      max: 0.62,
      step: 0.04
    },
    hasMilkStation: {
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
      step: 0.2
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Obsidian Pro Barista',
      values: { colorway: 'obsidian_chrome', accentColor: '', bodyWidth: 0.48, hasMilkStation: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Desk Brewer',
      values: { colorway: 'barista_cream', accentColor: '', bodyWidth: 0.38, hasMilkStation: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Executive Dual-Group',
      values: { colorway: 'crimson_retro', accentColor: '', bodyWidth: 0.62, hasMilkStation: true, openAmount: 0.6, nightMode: false, scale: 1.20 }
    },
    night_or_state: {
      label: 'After-Hours Brew Mode',
      values: { colorway: 'obsidian_chrome', accentColor: '#00E5FF', bodyWidth: 0.52, hasMilkStation: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimalist Espresso Unit',
      values: { colorway: 'barista_cream', accentColor: '#FF9E2C', bodyWidth: 0.56, hasMilkStation: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'office_ceramic_mug',
    'breakroom_snack_cabinet',
    'office_water_dispenser',
    'barista_pantry_counter'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeTaperedTube,
    makeSmoothBlob, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['obsidian_chrome', 'barista_cream', 'crimson_retro'], 'obsidian_chrome');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bodyWidth = clamp(options.bodyWidth, 0.38, 0.62, 0.48);
  const hasMilkStation = options.hasMilkStation !== undefined ? Boolean(options.hasMilkStation) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, bodyWidth, hasMilkStation, openAmount, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    obsidian_chrome: { body: '#2B3038', trim: '#1E2228', chrome: '#C4CFD9', wood: '#8A5A32', mug: '#F4F0E8', glow: '#FF9E2C' },
    barista_cream:   { body: '#EFE6D5', trim: '#3D352E', chrome: '#C8D0D8', wood: '#9C6B3F', mug: '#2F6FD6', glow: '#FF9E2C' },
    crimson_retro:   { body: '#B8333E', trim: '#2A2D34', chrome: '#D0D8E0', wood: '#6E4726', mug: '#FFF6E5', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.obsidian_chrome;
  const glowHex = resolveHex(accentColor, pal.glow);

  const smooth = roleProfile.smoothness || 2.45;
  const bodyW = bodyWidth * S;
  const bodyH = 0.48 * S;
  const plinthD = 0.50 * S;
  const footH = 0.024 * S;
  const plinthH = 0.064 * S;
  const plinthTopY = footH + plinthH;
  const topY = footH + bodyH;
  const zRear = -plinthD * 0.5;
  const zFront = plinthD * 0.5;
  const towerD = 0.29 * S;
  const towerFrontZ = zRear + towerD;
  const towerCenterZ = zRear + towerD * 0.5;
  const towerH = bodyH - plinthH + 0.012 * S;
  const headH = 0.155 * S;
  const headD = 0.20 * S;
  const headCenterZ = towerFrontZ + headD * 0.5 - 0.02 * S;
  const headFrontZ = headCenterZ + headD * 0.5;
  const headBotY = topY - headH;
  const drawerW = bodyW - 0.056 * S;
  const drawerH = plinthH - 0.014 * S;
  const drawerD = (zFront - towerFrontZ) - 0.014 * S;
  const drawerStroke = 0.12 * S;
  const hopperW = bodyW * 0.44;
  const hopperD = 0.19 * S;
  const hopperH = 0.064 * S;
  const hopperX = -bodyW * 0.20;
  const hopperZ = towerCenterZ - 0.01 * S;
  const lidHingeY = topY + hopperH - 0.006 * S;
  const lidHingeZ = hopperZ - hopperD * 0.5;
  const warmerX = bodyW * 0.23;
  const warmerW = bodyW * 0.38;
  const warmerD = 0.20 * S;
  const spoutZ = towerFrontZ + 0.11 * S;

  const L = strictLayout({
    S, smooth, bodyW, bodyH, plinthD, footH, plinthH, plinthTopY, topY,
    zRear, zFront, towerD, towerFrontZ, towerCenterZ, towerH,
    headH, headD, headCenterZ, headFrontZ, headBotY,
    drawerW, drawerH, drawerD, drawerStroke,
    hopperW, hopperD, hopperH, hopperX, hopperZ, lidHingeY, lidHingeZ,
    warmerX, warmerW, warmerD, spoutZ
  });

  const matBody = makeMat('mat_coffee_body', 'primary_surface', {
    color: pal.body, roughness: 0.42, metalness: 0.08, microKind: 'panel_lines'
  });
  const matTrim = makeMat('mat_coffee_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.74, metalness: 0.04
  });
  const matChrome = makeMat('mat_coffee_chrome', 'metal_hardware', {
    color: pal.chrome, roughness: 0.22, metalness: 0.56, hdrMetalness: 0.92
  });
  const matRubber = makeMat('mat_coffee_rubber', 'secondary_trim', {
    color: '#20242A', roughness: 0.88, metalness: 0.02, microKind: 'rubber'
  });
  const matWood = makeMat('mat_coffee_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.70, metalness: 0.02
  });
  const matCeramic = makeMat('mat_coffee_mug', 'primary_surface', {
    color: pal.mug, roughness: 0.16, metalness: 0.04
  });
  const matBeans = makeMat('mat_coffee_beans', 'wood_natural', {
    color: '#3B2214', roughness: 0.62, metalness: 0.02
  });
  const matCrema = makeMat('mat_coffee_crema', 'secondary_trim', {
    color: '#5C3317', roughness: 0.14, metalness: 0.04
  });
  const matMilk = makeMat('mat_coffee_milk', 'secondary_trim', {
    color: '#F6F3EC', roughness: 0.16, metalness: 0.02
  });
  const matWater = makeMat('mat_coffee_water', 'secondary_trim', {
    color: '#7CCBF0', roughness: 0.12, metalness: 0.05
  });
  const matGlass = makeMat('mat_coffee_glass', 'glass_clear', {
    color: '#A8D8EE', roughness: 0.10, metalness: 0.08,
    transparent: true, opacity: 0.34, side: THREE.FrontSide, depthWrite: false
  });
  const matSmokeGlass = makeMat('mat_coffee_smoke_glass', 'glass_clear', {
    color: '#48382C', roughness: 0.12, metalness: 0.06,
    transparent: true, opacity: 0.44, side: THREE.FrontSide, depthWrite: false
  });
  const matFloatRed = makeMat('mat_coffee_float_red', 'cloth_accent', {
    color: '#D93B3B', roughness: 0.36, metalness: 0.04
  });
  const matGlow = makeMat('mat_coffee_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matUiDecal = makeCanvasDecal('mat_coffee_ui_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#10151C';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2B3848';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('BARISTA PRO 93C', 28, 48, w - 56);
    ctx2d.fillStyle = '#4ADE80';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('READY  |  9.0 BAR', 28, 82, w - 56);
    const labels = ['ESPRESSO', 'LATTE', 'LUNGO'];
    const cardW = 136;
    for (let i = 0; i < 3; i++) {
      const cx = 28 + i * 156;
      ctx2d.fillStyle = i === 0 ? '#243447' : '#18212C';
      ctx2d.fillRect(cx, 106, cardW, 114);
      ctx2d.strokeStyle = i === 0 ? '#00E5FF' : '#334155';
      ctx2d.lineWidth = 3;
      ctx2d.strokeRect(cx, 106, cardW, 114);
      ctx2d.fillStyle = '#E2E8F0';
      ctx2d.font = 'bold 20px sans-serif';
      ctx2d.fillText(labels[i], cx + 10, 152, cardW - 20);
      ctx2d.fillStyle = '#94A3B8';
      ctx2d.font = '16px sans-serif';
      ctx2d.fillText(i === 0 ? '45 ml' : (i === 1 ? '220 ml' : '120 ml'), cx + 10, 192, cardW - 20);
    }
  }, {
    width: 512, height: 256, roughness: 0.14, metalness: 0.08,
    transparent: false,
    emissive: '#FFFFFF', emissiveIntensity: nightMode ? 1.10 : 0.32,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.32,
    nightEmissive: '#FFFFFF', nightEmissiveIntensity: 1.10
  });

  const matSpecDecal = makeCanvasDecal('mat_coffee_spec_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#C2CCD6';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#333C46';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(6, 6, w - 12, h - 12);
    ctx2d.fillStyle = '#1E242B';
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('OPENPOLY BREW-X1', 18, 40, w - 36);
    ctx2d.font = '16px sans-serif';
    ctx2d.fillText('220-240V ~ 50/60Hz 1850W', 18, 74, w - 36);
    ctx2d.fillText('MAX PRESSURE: 15 BAR', 18, 102, w - 36);
  }, { width: 256, height: 128, roughness: 0.32, metalness: 0.42, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.obsidian_chrome;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_coffee_body) matByName.mat_coffee_body.color.set(p.body);
    if (matByName.mat_coffee_trim) matByName.mat_coffee_trim.color.set(p.trim);
    if (matByName.mat_coffee_chrome) matByName.mat_coffee_chrome.color.set(p.chrome);
    if (matByName.mat_coffee_wood) matByName.mat_coffee_wood.color.set(p.wood);
    if (matByName.mat_coffee_mug) matByName.mat_coffee_mug.color.set(p.mug);
    if (matByName.mat_coffee_glow) {
      matByName.mat_coffee_glow.color.set(g);
      setDayEmissive(matByName.mat_coffee_glow, g, 0.24);
      setNightEmissive(matByName.mat_coffee_glow, g, 1.45);
    }
    if (matByName.mat_coffee_ui_decal) {
      setDayEmissive(matByName.mat_coffee_ui_decal, '#FFFFFF', 0.32);
      setNightEmissive(matByName.mat_coffee_ui_decal, '#FFFFFF', 1.10);
    }
  });

  // 1. Feet & Base Plinth Chassis
  const footGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.028 * S, L.footH * 0.45], [0.024 * S, L.footH], [0, L.footH]], 12);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const f = makeMesh(`coffee_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matRubber);
      f.position.set(sx * (L.bodyW * 0.5 - 0.055 * S), 0, sz * (L.plinthD * 0.5 - 0.055 * S));
      animGroup.add(f);
    }
  }
  footGeo.dispose();

  const rearPlinthMesh = markNamedPart(makeMesh(
    'coffee_plinth_rear',
    makeRoundedBox(L.bodyW, L.plinthH, L.towerD + 0.008 * S, 0.014 * S, 2, L.smooth),
    matTrim
  ));
  rearPlinthMesh.position.set(0, L.footH + L.plinthH * 0.5, L.towerCenterZ + 0.004 * S);
  animGroup.add(rearPlinthMesh);

  const railD = L.zFront - L.towerFrontZ + 0.016 * S;
  const railZ = L.towerFrontZ + railD * 0.5 - 0.016 * S;
  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const sideRail = makeMesh(
      `coffee_plinth_rail_${tag}`,
      bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, L.plinthH, railD, 0.008 * S, 2, L.smooth)),
      matTrim
    );
    sideRail.position.set(sx * (L.bodyW * 0.5 - 0.013 * S), L.footH + L.plinthH * 0.5, railZ);
    animGroup.add(sideRail);
  }
  const bottomSkid = makeMesh(
    'coffee_plinth_skid',
    makeRoundedBox(L.bodyW - 0.044 * S, 0.014 * S, railD - 0.008 * S, 0.004 * S, 1, L.smooth),
    matTrim
  );
  bottomSkid.position.set(0, L.footH + 0.007 * S, railZ);
  animGroup.add(bottomSkid);

  // 2. Main Rear Tower Housing & Side Wood Accent Strips
  const towerMesh = markNamedPart(makeMesh(
    'coffee_main_tower',
    makeRoundedBox(L.bodyW, L.towerH, L.towerD, 0.022 * S, 2, L.smooth),
    matBody
  ));
  towerMesh.position.set(0, L.plinthTopY - 0.012 * S + L.towerH * 0.5, L.towerCenterZ);
  animGroup.add(towerMesh);

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const sideAccent = makeMesh(
      `coffee_side_wood_${tag}`,
      bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, L.towerH * 0.72, L.towerD * 0.56, 0.005 * S, 2, L.smooth)),
      matWood
    );
    sideAccent.position.set(sx * (L.bodyW * 0.5 + 0.004 * S), L.plinthTopY + L.towerH * 0.44, L.towerCenterZ + 0.01 * S);
    animGroup.add(sideAccent);
  }

  // 3. Recessed Stainless Brew-Bay Splashback (+Z face of rear tower)
  const splashH = (L.headBotY - L.plinthTopY) - 0.016 * S;
  const splashMesh = markNamedPart(makeMesh(
    'coffee_brew_splashback',
    makeRecessedPanel(L.bodyW - 0.064 * S, splashH, 0.022 * S, 0.018 * S, 0.012 * S, 0.005 * S, { upAxis: '+z' }),
    matChrome
  ));
  splashMesh.position.set(0, L.plinthTopY + splashH * 0.5 + 0.008 * S, L.towerFrontZ + 0.006 * S);
  animGroup.add(splashMesh);

  // 4. Cantilevered Brew Head, OLED Display & Tactile Controls
  const headMesh = markNamedPart(makeMesh(
    'coffee_brew_head',
    makeRoundedBox(L.bodyW - 0.012 * S, L.headH, L.headD, 0.020 * S, 2, L.smooth),
    matBody
  ));
  headMesh.position.set(0, L.topY - L.headH * 0.5, L.headCenterZ);
  animGroup.add(headMesh);

  const bezelW = L.bodyW * 0.54;
  const bezelH = L.headH * 0.64;
  const bezelMesh = markNamedPart(makeMesh(
    'coffee_ui_bezel',
    makeRecessedPanel(bezelW, bezelH, 0.018 * S, 0.010 * S, 0.008 * S, 0.004 * S, { upAxis: '+z' }),
    matTrim
  ));
  bezelMesh.position.set(-L.bodyW * 0.10, L.topY - L.headH * 0.50, L.headFrontZ + 0.006 * S);
  animGroup.add(bezelMesh);

  mountSurfaceDecal('coffee_ui_screen', bezelMesh, matUiDecal, [bezelW - 0.024 * S, bezelH - 0.024 * S], {
    face: '+z',
    insideRecess: true,
    recessDepth: 0.007 * S,
    surfaceOffset: 0.002 * S,
    parent: animGroup
  });

  // Rotary Grind/Brew Dial + Status Glow Ring on right side of fascia
  const dialX = L.bodyW * 0.28;
  const dialY = L.topY - L.headH * 0.44;
  const dialRing = makeMesh('coffee_dial_glow_ring', new THREE.TorusGeometry(0.029 * S, 0.0045 * S, 8, 20), matGlow, false);
  dialRing.position.set(dialX, dialY, L.headFrontZ + 0.006 * S);
  animGroup.add(dialRing);

  const dialGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.025 * S, 0.012 * S], [0.022 * S, 0.026 * S], [0.018 * S, 0.029 * S], [0, 0.029 * S]
  ], 16);
  const dialMesh = markNamedPart(makeMesh('coffee_rotary_dial', dialGeo, matChrome));
  dialMesh.rotation.x = Math.PI * 0.5;
  dialMesh.position.set(dialX, dialY, L.headFrontZ + 0.002 * S);
  animGroup.add(dialMesh);
  dialGeo.dispose();

  const btnGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.6));
  for (let i = 0; i < 3; i++) {
    const btn = makeMesh(`coffee_front_btn_${i + 1}`, btnGeo, i === 0 ? matGlow : matChrome, i !== 0);
    btn.position.set(dialX - 0.032 * S + i * 0.032 * S, L.topY - L.headH * 0.78, L.headFrontZ + 0.006 * S);
    animGroup.add(btn);
  }
  btnGeo.dispose();

  // Dual Espresso Dispenser Block, Spouts & Brew-Bay LED Downlight
  const dispBlock = markNamedPart(makeMesh(
    'coffee_dispenser_block',
    bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, 0.048 * S, 0.068 * S, 0.012 * S, 2, 2.4)),
    matChrome
  ));
  dispBlock.position.set(0, L.headBotY - 0.016 * S, L.spoutZ);
  animGroup.add(dispBlock);

  const spoutGeo = makeLatheProfile([
    [0, 0], [0.0065 * S, 0], [0.008 * S, 0.016 * S], [0.010 * S, 0.036 * S], [0, 0.036 * S]
  ], 10);
  for (const sx of [-1, 1]) {
    const spout = makeMesh(`coffee_spout_${sx > 0 ? 'l' : 'r'}`, spoutGeo, matChrome);
    spout.position.set(sx * 0.022 * S, L.headBotY - 0.064 * S, L.spoutZ);
    animGroup.add(spout);
  }
  spoutGeo.dispose();

  const bayLed = makeMesh(
    'coffee_bay_downlight',
    makeRoundedBox(L.bodyW * 0.42, 0.010 * S, 0.022 * S, 0.004 * S, 1, 2.5),
    matGlow, false
  );
  bayLed.position.set(0, L.headBotY - 0.004 * S, L.towerFrontZ + 0.036 * S);
  animGroup.add(bayLed);

  // 5. Top Deck: Recessed Bean Hopper + Articulated Hinged Lid (lid_pivot) + Heated Cup Warmer
  const hopperMesh = markNamedPart(makeMesh(
    'coffee_bean_hopper',
    makeRecessedPanel(L.hopperW, L.hopperH, L.hopperD, 0.018 * S, L.hopperH * 0.78, 0.008 * S, { upAxis: '+y' }),
    matTrim
  ));
  hopperMesh.position.set(L.hopperX, L.topY + L.hopperH * 0.5 - 0.008 * S, L.hopperZ);
  animGroup.add(hopperMesh);

  const beanMoundGeo = makeSmoothBlob(L.hopperW * 0.32, {
    wSeg: 12, hSeg: 8, amp: 0.11, freq: 3.6, scaleX: 1.15, scaleY: 0.34, scaleZ: 0.92, seed: 19
  });
  const beanMound = markNamedPart(makeMesh('coffee_bean_mound', beanMoundGeo, matBeans));
  beanMound.position.set(L.hopperX, L.topY + L.hopperH * 0.36, L.hopperZ);
  animGroup.add(beanMound);
  beanMoundGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [L.hopperX, L.lidHingeY, L.lidHingeZ], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-95, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.45, 0, 0] });

  const lidFrame = markNamedPart(makeMesh(
    'coffee_hopper_lid_frame',
    makeRecessedPanel(L.hopperW + 0.008 * S, 0.016 * S, L.hopperD + 0.008 * S, 0.018 * S, 0.012 * S, 0.005 * S, { upAxis: '+y' }),
    matTrim
  ));
  lidFrame.position.set(0, 0.008 * S, L.hopperD * 0.5);
  const lidGlass = makeMesh(
    'coffee_hopper_lid_glass',
    makeRoundedBox(L.hopperW - 0.026 * S, 0.008 * S, L.hopperD - 0.026 * S, 0.003 * S, 1, 2.5),
    matSmokeGlass, false
  );
  lidGlass.position.set(0, 0.010 * S, L.hopperD * 0.5);
  const lidTab = makeMesh(
    'coffee_hopper_lid_tab',
    bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.010 * S, 0.022 * S, 0.004 * S, 1, 2.6)),
    matChrome
  );
  lidTab.position.set(0, 0.014 * S, L.hopperD + 0.010 * S);
  lidOffset.add(lidFrame, lidGlass, lidTab);

  // Heated Cup-Warmer Plate & Chrome Guard Rail (+X top deck)
  const warmerPlate = markNamedPart(makeMesh(
    'coffee_cup_warmer_plate',
    bakeConvexEdgeHighlight(makeRoundedBox(L.warmerW, 0.012 * S, L.warmerD, 0.004 * S, 2, 2.6)),
    matChrome
  ));
  warmerPlate.position.set(L.warmerX, L.topY + 0.004 * S, L.hopperZ + 0.02 * S);
  animGroup.add(warmerPlate);

  const railY = L.topY + 0.036 * S;
  const rX0 = L.warmerX - L.warmerW * 0.45;
  const rX1 = L.warmerX + L.warmerW * 0.45;
  const rZ0 = L.hopperZ + 0.02 * S - L.warmerD * 0.45;
  const rZ1 = L.hopperZ + 0.02 * S + L.warmerD * 0.45;
  makeStrutBetween('coffee_warmer_post_fl', [rX1, L.topY, rZ1], [rX1, railY, rZ1], 0.005 * S, matChrome, { parent: animGroup, embed: 0.006 * S });
  makeStrutBetween('coffee_warmer_post_bl', [rX1, L.topY, rZ0], [rX1, railY, rZ0], 0.005 * S, matChrome, { parent: animGroup, embed: 0.006 * S });
  makeStrutBetween('coffee_warmer_post_br', [rX0, L.topY, rZ0], [rX0, railY, rZ0], 0.005 * S, matChrome, { parent: animGroup, embed: 0.006 * S });
  makeStrutBetween('coffee_warmer_rail_side', [rX1, railY, rZ0], [rX1, railY, rZ1], 0.005 * S, matChrome, { parent: animGroup, embed: 0.004 * S });
  makeStrutBetween('coffee_warmer_rail_back', [rX0, railY, rZ0], [rX1, railY, rZ0], 0.005 * S, matChrome, { parent: animGroup, embed: 0.004 * S });

  // 6. Articulated Sliding Drip Tray & Grounds Drawer (prismatic_slide) + Office Mug
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_grounds_pivot', animGroup, [0, L.footH + L.plinthH * 0.5 + 0.004 * S, L.zFront - 0.008 * S], {
    role: 'drawer_slide',
    kind: 'prismatic_slide',
    axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] },
    defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_slide_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const trayBasin = markNamedPart(makeMesh(
    'coffee_drip_tray_basin',
    makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.014 * S, L.drawerH * 0.72, 0.005 * S, { upAxis: '+y' }),
    matTrim
  ));
  trayBasin.position.set(0, 0, -L.drawerD * 0.5);

  const grateTopLocalY = L.drawerH * 0.5 + 0.004 * S;
  const trayGrate = markNamedPart(makeMesh(
    'coffee_drip_tray_grate',
    bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW - 0.022 * S, 0.008 * S, L.drawerD - 0.022 * S, 0.003 * S, 1, 2.6)),
    matChrome
  ));
  trayGrate.position.set(0, grateTopLocalY, -L.drawerD * 0.5);

  const trayFrontLip = makeMesh(
    'coffee_drip_tray_lip',
    bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.006 * S, L.drawerH + 0.004 * S, 0.016 * S, 0.006 * S, 2, 2.5)),
    matChrome
  );
  trayFrontLip.position.set(0, 0, 0.004 * S);

  const floatBobber = makeMesh(
    'coffee_drip_float_indicator',
    makeRoundedBox(0.018 * S, 0.014 * S, 0.018 * S, 0.004 * S, 1, 2.4),
    matFloatRed
  );
  floatBobber.position.set(-L.drawerW * 0.36, grateTopLocalY + 0.007 * S, -0.028 * S);
  drawerOff.add(trayBasin, trayGrate, trayFrontLip, floatBobber);

  // Ceramic Office Mug on Drip Tray (moves cleanly with drawerOff)
  const mugLocalZ = L.spoutZ - (L.zFront - 0.008 * S);
  const mugGeo = makeLatheProfile([
    [0, 0], [0.036 * S, 0], [0.042 * S, 0.014 * S], [0.044 * S, 0.088 * S],
    [0.039 * S, 0.092 * S], [0.036 * S, 0.088 * S], [0.035 * S, 0.016 * S], [0, 0.016 * S]
  ], 16);
  const mugMesh = markNamedPart(makeMesh('coffee_office_mug', mugGeo, matCeramic));
  mugMesh.position.set(0, grateTopLocalY + 0.002 * S, mugLocalZ);
  mugGeo.dispose();

  const cremaGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.008 * S], [0, 0.008 * S]], 14);
  const cremaMesh = makeMesh('coffee_mug_crema', cremaGeo, matCrema);
  cremaMesh.position.set(0, grateTopLocalY + 0.072 * S, mugLocalZ);
  cremaGeo.dispose();

  const mugHandleGeo = makeTaperedTube([
    [0.038 * S, 0.074 * S, 0], [0.064 * S, 0.070 * S, 0], [0.068 * S, 0.046 * S, 0], [0.060 * S, 0.026 * S, 0], [0.038 * S, 0.022 * S, 0]
  ], 0.0065 * S, 10, 8);
  const mugHandle = makeMesh('coffee_mug_handle', mugHandleGeo, matCeramic);
  mugHandle.position.set(0, grateTopLocalY + 0.002 * S, mugLocalZ);
  mugHandleGeo.dispose();
  drawerOff.add(mugMesh, cremaMesh, mugHandle);

  // 7. Optional Side Milk Carafe, Steam Wand & Stacked Warmer Cups (Structure Knob)
  let milkDockMesh = null;
  if (hasMilkStation) {
    const dockW = 0.14 * S;
    const dockX = L.bodyW * 0.5 + dockW * 0.5 - 0.010 * S;
    const dockZ = L.towerCenterZ + 0.08 * S;
    milkDockMesh = markNamedPart(makeMesh(
      'coffee_milk_dock_base',
      makeRoundedBox(dockW, L.plinthH * 0.92, 0.18 * S, 0.012 * S, 2, L.smooth),
      matTrim
    ));
    milkDockMesh.position.set(dockX, L.footH + L.plinthH * 0.46, dockZ);
    animGroup.add(milkDockMesh);

    const carafeBaseY = L.footH + L.plinthH * 0.90;
    const carafeGeo = makeLatheProfile([
      [0, 0], [0.046 * S, 0], [0.052 * S, 0.018 * S], [0.050 * S, 0.165 * S], [0.042 * S, 0.185 * S], [0, 0.185 * S]
    ], 16);
    const carafeGlass = markNamedPart(makeMesh('coffee_milk_carafe_glass', carafeGeo, matGlass, false));
    carafeGlass.position.set(dockX + 0.006 * S, carafeBaseY, dockZ);
    carafeGeo.dispose();

    const milkFillGeo = makeLatheProfile([
      [0, 0], [0.042 * S, 0], [0.045 * S, 0.016 * S], [0.044 * S, 0.135 * S], [0, 0.135 * S]
    ], 14);
    const milkFill = makeMesh('coffee_milk_fill', milkFillGeo, matMilk);
    milkFill.position.set(dockX + 0.006 * S, carafeBaseY + 0.006 * S, dockZ);
    milkFillGeo.dispose();

    const carafeLidGeo = makeLatheProfile([
      [0, 0], [0.048 * S, 0], [0.048 * S, 0.022 * S], [0.036 * S, 0.030 * S], [0, 0.030 * S]
    ], 14);
    const carafeLid = makeMesh('coffee_milk_carafe_lid', carafeLidGeo, matChrome);
    carafeLid.position.set(dockX + 0.006 * S, carafeBaseY + 0.180 * S, dockZ);
    carafeLidGeo.dispose();

    const milkTubeGeo = makeTaperedTube([
      [dockX + 0.006 * S, carafeBaseY + 0.205 * S, dockZ],
      [dockX - 0.012 * S, carafeBaseY + 0.265 * S, dockZ + 0.04 * S],
      [L.bodyW * 0.5 - 0.012 * S, L.headBotY + 0.045 * S, L.spoutZ - 0.01 * S]
    ], 0.006 * S, 12, 8);
    const milkTube = makeMesh('coffee_milk_intake_tube', milkTubeGeo, matMilk);
    milkTubeGeo.dispose();

    const wandGeo = makeTaperedTube([
      [L.bodyW * 0.34, L.headBotY + 0.010 * S, L.spoutZ - 0.02 * S],
      [L.bodyW * 0.38, L.headBotY - 0.075 * S, L.spoutZ + 0.01 * S],
      [L.bodyW * 0.40, L.headBotY - 0.145 * S, L.spoutZ + 0.025 * S]
    ], [0.006 * S, 0.0055 * S, 0.0075 * S], 10, 8);
    const steamWand = markNamedPart(makeMesh('coffee_steam_wand', wandGeo, matChrome));
    wandGeo.dispose();

    const wandGrip = makeMesh('coffee_steam_wand_grip', new THREE.CylinderGeometry(0.009 * S, 0.009 * S, 0.036 * S, 8), matRubber);
    wandGrip.position.set(L.bodyW * 0.375, L.headBotY - 0.055 * S, L.spoutZ + 0.004 * S);
    wandGrip.rotation.z = 0.24;

    animGroup.add(carafeGlass, milkFill, carafeLid, milkTube, steamWand, wandGrip);

    // Stacked Espresso Cups on Heated Top Warmer Deck
    const miniCupGeo = makeLatheProfile([
      [0, 0], [0.024 * S, 0], [0.030 * S, 0.046 * S], [0.026 * S, 0.048 * S], [0.022 * S, 0.010 * S], [0, 0.010 * S]
    ], 12);
    for (let ci = 0; ci < 2; ci++) {
      const cup = makeMesh(`coffee_warmer_cup_${ci + 1}`, miniCupGeo, matCeramic);
      const tilt = (rand() - 0.5) * 0.05;
      cup.position.set(L.warmerX - 0.022 * S + ci * 0.052 * S, L.topY + 0.008 * S, L.hopperZ + 0.025 * S + (ci === 1 ? -0.018 * S : 0.012 * S));
      cup.rotation.set(0, tilt * 6, 0);
      animGroup.add(cup);
    }
    miniCupGeo.dispose();
  }

  // 8. Rear Service Face (-Z Back 3/4 Polish): Water Reservoir, Louvers, Spec Plate & Power Cord
  const tankW = L.bodyW * 0.36;
  const tankH = L.towerH * 0.72;
  const tankD = 0.068 * S;
  const tankX = L.bodyW * 0.24;
  const tankZ = L.zRear - tankD * 0.5 + 0.012 * S;
  const waterTank = markNamedPart(makeMesh(
    'coffee_rear_water_tank',
    makeRoundedBox(tankW, tankH, tankD, 0.012 * S, 2, 2.4),
    matGlass, false
  ));
  waterTank.position.set(tankX, L.plinthTopY + tankH * 0.5 + 0.024 * S, tankZ);

  const waterFill = makeMesh(
    'coffee_rear_water_fill',
    makeRoundedBox(tankW - 0.014 * S, tankH * 0.74, tankD - 0.014 * S, 0.008 * S, 1, 2.4),
    matWater
  );
  waterFill.position.set(tankX, L.plinthTopY + tankH * 0.39 + 0.024 * S, tankZ);

  const tankCap = makeMesh(
    'coffee_rear_water_cap',
    bakeConvexEdgeHighlight(makeRoundedBox(tankW + 0.006 * S, 0.018 * S, tankD + 0.006 * S, 0.006 * S, 1, 2.5)),
    matTrim
  );
  tankCap.position.set(tankX, L.plinthTopY + tankH + 0.028 * S, tankZ);
  animGroup.add(waterTank, waterFill, tankCap);

  const ventW = L.bodyW * 0.42;
  const ventH = L.towerH * 0.40;
  const ventPanel = markNamedPart(makeMesh(
    'coffee_rear_vent_panel',
    makeRecessedPanel(ventW, ventH, 0.020 * S, 0.014 * S, 0.010 * S, 0.004 * S, { upAxis: '-z' }),
    matTrim
  ));
  ventPanel.position.set(-L.bodyW * 0.22, L.plinthTopY + L.towerH * 0.56, L.zRear - 0.006 * S);
  animGroup.add(ventPanel);

  const slatGeo = makeRoundedBox(ventW - 0.036 * S, 0.008 * S, 0.014 * S, 0.003 * S, 1, 2.5);
  for (let si = 0; si < 4; si++) {
    const slat = makeMesh(`coffee_rear_vent_slat_${si + 1}`, slatGeo, matChrome);
    slat.position.set(-L.bodyW * 0.22, L.plinthTopY + L.towerH * 0.44 + si * (ventH * 0.19), L.zRear - 0.008 * S);
    slat.rotation.x = 0.28;
    animGroup.add(slat);
  }
  slatGeo.dispose();

  mountSurfaceDecal('coffee_rear_spec_plate', towerMesh, matSpecDecal, [0.13 * S, 0.065 * S], {
    face: '-z',
    offsetUV: [L.bodyW * 0.22, -L.towerH * 0.28],
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  const cordGeo = makeTaperedTube([
    [-L.bodyW * 0.24, L.plinthTopY + 0.03 * S, L.zRear + 0.008 * S],
    [-L.bodyW * 0.24, L.plinthTopY + 0.02 * S, L.zRear - 0.035 * S],
    [-L.bodyW * 0.16, L.footH + 0.018 * S, L.zRear - 0.048 * S],
    [-L.bodyW * 0.06, L.footH + 0.014 * S, L.zRear - 0.025 * S]
  ], 0.007 * S, 12, 8);
  const powerCord = makeMesh('coffee_rear_power_cord', cordGeo, matRubber);
  animGroup.add(powerCord);
  cordGeo.dispose();

  // 9. Sockets & Analytical Colliders
  addSocket('cup_slot', drawerOff, [0, grateTopLocalY + 0.004 * S, mugLocalZ], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [L.warmerX, L.topY + 0.010 * S, L.hopperZ + 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [L.hopperX, L.topY + L.hopperH * 0.42, L.hopperZ], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });

  addAutoCollider([rearPlinthMesh, towerMesh, headMesh, hopperMesh], {
    name: 'col_coffee_machine_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (milkDockMesh) {
    addAutoCollider(milkDockMesh, {
      name: 'col_coffee_milk_station',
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