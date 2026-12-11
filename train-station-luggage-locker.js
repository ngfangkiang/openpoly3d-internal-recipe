// Asset: train_station_luggage_locker | Pack: retro_tech | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | 3-Column Smart Transit Locker Bank
export const meta = {
  id: 'train_station_luggage_locker',
  name: 'Train Station Luggage Locker',
  pack: 'retro_tech',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.95,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'interactive_kiosk', 'customizable_colorway'],
  sceneTags: ['train_station', 'locker', 'luggage', 'transit', 'kiosk', 'prop', 'storage'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the hero lower-right luggage bay for suitcases, backpacks, or pickups',
    slot_1: 'Inside the upper-left compact compartment for small parcels or items',
    top_stack: 'Top roof deck of the locker bank for props, planters, or signage'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'metro_blue',
      options: ['metro_blue', 'shinkansen_cream', 'industrial_slate']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    bankWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.44,
      min: 1.20,
      max: 1.68,
      step: 0.04
    },
    hasLuggageInside: {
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
      label: 'Metro Blue Smart Locker',
      values: { colorway: 'metro_blue', accentColor: '', bankWidth: 1.44, hasLuggageInside: true, openAmount: 0.35, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Empty Locker',
      values: { colorway: 'industrial_slate', accentColor: '', bankWidth: 1.20, hasLuggageInside: false, openAmount: 0.0, nightMode: false, scale: 0.80 }
    },
    grand_max: {
      label: 'Grand Shinkansen Bank',
      values: { colorway: 'shinkansen_cream', accentColor: '', bankWidth: 1.68, hasLuggageInside: true, openAmount: 0.75, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Late-Night Illuminated Bank',
      values: { colorway: 'metro_blue', accentColor: '#00E5FF', bankWidth: 1.48, hasLuggageInside: true, openAmount: 0.50, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Cream Empty Bank',
      values: { colorway: 'shinkansen_cream', accentColor: '#FF9E2C', bankWidth: 1.56, hasLuggageInside: false, openAmount: 0.25, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'station_ticket_vending_machine',
    'metro_platform_bench',
    'departure_split_flap_board',
    'rolling_hardshell_suitcase'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['metro_blue', 'shinkansen_cream', 'industrial_slate'], 'metro_blue');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const bankWidth = clamp(options.bankWidth, 1.20, 1.68, 1.44);
  const hasLuggageInside = options.hasLuggageInside !== undefined ? Boolean(options.hasLuggageInside) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.35);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, bankWidth, hasLuggageInside, openAmount, nightMode, scale: scaleVal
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
    metro_blue: {
      body: '#2F6FD6', door: '#E8EEF5', trim: '#3A414A', inner: '#5A6472',
      hardware: '#B8C4D0', suitcase: '#C93B4B', parcel: '#C29563',
      accent: '#00E5FF', freeLed: '#3FB950', busyLed: '#FF9E2C'
    },
    shinkansen_cream: {
      body: '#E4DDD0', door: '#365A8E', trim: '#464C56', inner: '#687280',
      hardware: '#C6CED6', suitcase: '#D4A24C', parcel: '#B88754',
      accent: '#00E5FF', freeLed: '#3FB950', busyLed: '#FF9E2C'
    },
    industrial_slate: {
      body: '#4A525E', door: '#7B8594', trim: '#2B3038', inner: '#3E4550',
      hardware: '#B8C4D0', suitcase: '#D97724', parcel: '#A87C4F',
      accent: '#FF9E2C', freeLed: '#3FB950', busyLed: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.metro_blue;
  const accentHex = resolveHex(accentColor, pal.accent);

  const S = scaleVal;
  const W = bankWidth * S;
  const D = 0.60 * S;
  const footH = 0.028 * S;
  const plinthH = 0.082 * S;
  const cabBotY = footH + plinthH;
  const cabH = 1.62 * S;
  const cabTopY = cabBotY + cabH;
  const wallT = 0.036 * S;
  const divT = 0.024 * S;
  const innerW = W - 2 * wallT;
  const innerH = cabH - 2 * wallT;
  const innerBotY = cabBotY + wallT;
  const innerTopY = cabTopY - wallT;

  const colLW = innerW * 0.285;
  const colCW = innerW * 0.315;
  const colRW = innerW - colLW - colCW - 2 * divT;

  const xLeftOuter = -W * 0.5 + wallT;
  const xDiv1 = xLeftOuter + colLW + divT * 0.5;
  const xDiv2 = xDiv1 + divT * 0.5 + colCW + divT * 0.5;
  const xRightOuter = W * 0.5 - wallT;

  const colLX = xLeftOuter + colLW * 0.5;
  const colCX = xDiv1 + divT * 0.5 + colCW * 0.5;
  const colRX = xDiv2 + divT * 0.5 + colRW * 0.5;

  const frontZ = D * 0.5;
  const doorThick = 0.026 * S;
  const doorFaceZ = frontZ - 0.010 * S;

  const leftBayH = (innerH - 2 * divT) / 3;
  const heroBayH = innerH * 0.58;
  const rightTopBayH = innerH - heroBayH - divT;
  const kioskH = innerH * 0.44;
  const centerBotH = innerH * 0.28;
  const centerTopH = innerH - kioskH - centerBotH - 2 * divT;

  const headerH = 0.16 * S;
  const headerGapY = 0.055 * S;
  const headerY = cabTopY + headerGapY + headerH * 0.5;
  const sm = roleProfile.smoothness || 2.35;

  const L = strictLayout({
    S, W, D, footH, plinthH, cabBotY, cabH, cabTopY, wallT, divT,
    innerW, innerH, innerBotY, innerTopY,
    colLW, colCW, colRW, xLeftOuter, xDiv1, xDiv2, xRightOuter,
    colLX, colCX, colRX, frontZ, doorThick, doorFaceZ,
    leftBayH, heroBayH, rightTopBayH, kioskH, centerBotH, centerTopH,
    headerH, headerGapY, headerY, sm
  });

  const matBody = makeMat('mat_locker_body', 'primary_surface', {
    color: pal.body, roughness: 0.46, metalness: 0.14, microTexture: true, microKind: 'panel_lines'
  });
  const matDoor = makeMat('mat_locker_door', 'primary_surface', {
    color: pal.door, roughness: 0.40, metalness: 0.12
  });
  const matTrim = makeMat('mat_locker_trim', 'secondary_trim', {
    color: pal.trim, roughness: 0.84, metalness: 0.04, microTexture: true, microKind: 'rubber'
  });
  const matInner = makeMat('mat_locker_inner', 'secondary_trim', {
    color: pal.inner, roughness: 0.72, metalness: 0.08
  });
  const matHardware = makeMat('mat_locker_hardware', 'metal_hardware', {
    color: pal.hardware, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSuitcase = makeMat('mat_luggage_shell', 'cloth_accent', {
    color: pal.suitcase, roughness: 0.66, metalness: 0.04, microTexture: true, microKind: 'leather'
  });
  const matParcel = makeMat('mat_commuter_parcel', 'wood_natural', {
    color: pal.parcel, roughness: 0.82, metalness: 0.02
  });
  const matGlass = makeMat('mat_kiosk_glass', 'glass_clear', {
    color: '#A8DCFA', roughness: 0.10, metalness: 0.15,
    transparent: true, opacity: 0.28, depthWrite: false, side: THREE.FrontSide
  });
  const matAccentLed = makeMat('mat_locker_accent_led', 'emissive_core', {
    color: accentHex, roughness: 0.14, metalness: 0.12,
    emissive: accentHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
    dayEmissive: accentHex, dayEmissiveIntensity: 0.28,
    nightEmissive: accentHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matFreeLed = makeMat('mat_locker_free_led', 'emissive_core', {
    color: pal.freeLed, roughness: 0.16, metalness: 0.10,
    emissive: pal.freeLed, emissiveIntensity: nightMode ? 1.25 : 0.35,
    dayEmissive: pal.freeLed, dayEmissiveIntensity: 0.35,
    nightEmissive: pal.freeLed, nightEmissiveIntensity: 1.25
  });
  const matBusyLed = makeMat('mat_locker_busy_led', 'emissive_core', {
    color: pal.busyLed, roughness: 0.16, metalness: 0.10,
    emissive: pal.busyLed, emissiveIntensity: nightMode ? 1.25 : 0.30,
    dayEmissive: pal.busyLed, dayEmissiveIntensity: 0.30,
    nightEmissive: pal.busyLed, nightEmissiveIntensity: 1.25
  });

  const matScreenDecal = makeCanvasDecal('mat_kiosk_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0E1B2B';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#1B4F9C';
    ctx2d.fillRect(0, 0, w, 78);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('STATION LOCKER', w * 0.5, 48, w - 36);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('TOUCH TO STORE / PICK UP', w * 0.5, 118, w - 36);

    const drawBtn = (bx, by, bw, bh, bg, label, sub) => {
      ctx2d.fillStyle = bg;
      ctx2d.fillRect(bx, by, bw, bh);
      ctx2d.strokeStyle = '#9BD8FF';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(bx, by, bw, bh);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 26px sans-serif';
      ctx2d.fillText(label, bx + bw * 0.5, by + bh * 0.48, bw - 20);
      ctx2d.font = '18px sans-serif';
      ctx2d.fillStyle = '#DCEEFF';
      ctx2d.fillText(sub, bx + bw * 0.5, by + bh * 0.78, bw - 20);
    };
    drawBtn(28, 146, w - 56, 108, '#1E7A46', 'STORE LUGGAGE', 'SMALL ¥300 · LARGE ¥600');
    drawBtn(28, 272, w - 56, 108, '#235A9E', 'COLLECT BAG', 'SCAN QR OR TAP IC CARD');

    ctx2d.fillStyle = '#17293F';
    ctx2d.fillRect(28, 402, w - 56, 82);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.fillRect(46, 424, 24, 24);
    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('4 AVAILABLE', 82, 443, 170);
    ctx2d.fillStyle = '#FF9E2C';
    ctx2d.fillRect(272, 424, 24, 24);
    ctx2d.fillStyle = '#E8EEF5';
    ctx2d.fillText('2 IN USE', 308, 443, 160);
  }, {
    width: 512, height: 512, roughness: 0.24, metalness: 0.06, transparent: false,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.22,
    nightEmissive: '#CBEFFF', nightEmissiveIntensity: 0.85
  });

  const matHeaderDecal = makeCanvasDecal('mat_locker_header_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#162538';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#FFD166';
    ctx2d.fillRect(28, 34, 48, 60);
    ctx2d.strokeStyle = '#FFD166';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(40, 20, 24, 16);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('COIN & IC LOCKERS', 96, 78, w - 120);
  }, {
    width: 512, height: 128, roughness: 0.30, metalness: 0.08, transparent: false,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.14,
    nightEmissive: '#D8F5FF', nightEmissiveIntensity: 0.72
  });

  const matRearDecal = makeCanvasDecal('mat_locker_rear_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#E6B800';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#1B1F24';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#1B1F24';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('SERVICE PANEL', w * 0.5, 52, w - 36);
    ctx2d.font = 'bold 22px sans-serif';
    ctx2d.fillText('AC 100V · AUTHORIZED ONLY', w * 0.5, 92, w - 36);
  }, { width: 256, height: 128, roughness: 0.52, metalness: 0.05 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.metro_blue;
    const aHex = rHex(applied.accentColor, p.accent);
    if (matByName.mat_locker_body) matByName.mat_locker_body.color.set(p.body);
    if (matByName.mat_locker_door) matByName.mat_locker_door.color.set(p.door);
    if (matByName.mat_locker_trim) matByName.mat_locker_trim.color.set(p.trim);
    if (matByName.mat_locker_inner) matByName.mat_locker_inner.color.set(p.inner);
    if (matByName.mat_locker_hardware) matByName.mat_locker_hardware.color.set(p.hardware);
    if (matByName.mat_luggage_shell) matByName.mat_luggage_shell.color.set(p.suitcase);
    if (matByName.mat_commuter_parcel) matByName.mat_commuter_parcel.color.set(p.parcel);
    if (matByName.mat_locker_accent_led) {
      matByName.mat_locker_accent_led.color.set(aHex);
      setDayEmissive(matByName.mat_locker_accent_led, aHex, 0.28);
      setNightEmissive(matByName.mat_locker_accent_led, aHex, 1.45);
    }
    if (matByName.mat_locker_free_led) {
      matByName.mat_locker_free_led.color.set(p.freeLed);
      setDayEmissive(matByName.mat_locker_free_led, p.freeLed, 0.35);
      setNightEmissive(matByName.mat_locker_free_led, p.freeLed, 1.25);
    }
    if (matByName.mat_locker_busy_led) {
      matByName.mat_locker_busy_led.color.set(p.busyLed);
      setDayEmissive(matByName.mat_locker_busy_led, p.busyLed, 0.30);
      setNightEmissive(matByName.mat_locker_busy_led, p.busyLed, 1.25);
    }
    if (matByName.mat_kiosk_screen_decal) {
      setDayEmissive(matByName.mat_kiosk_screen_decal, '#FFFFFF', 0.22);
      setNightEmissive(matByName.mat_kiosk_screen_decal, '#CBEFFF', 0.85);
    }
    if (matByName.mat_locker_header_decal) {
      setDayEmissive(matByName.mat_locker_header_decal, '#FFFFFF', 0.14);
      setNightEmissive(matByName.mat_locker_header_decal, '#D8F5FF', 0.72);
    }
  });

  // ---- Primary Mass: Plinth, Leveling Feet & Hollow Outer Carcass ----
  const carcassGroup = makeGroup('locker_carcass_group');
  animGroup.add(carcassGroup);

  const plinthGeo = makeRoundedBox(L.W - 0.04 * S, L.plinthH, L.D - 0.05 * S, 0.012 * S, 2, L.sm);
  const plinthMesh = markNamedPart(makeMesh('locker_plinth', plinthGeo, matTrim));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5, -0.008 * S);
  carcassGroup.add(plinthMesh);
  plinthGeo.dispose();

  const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.085 * S, L.footH + 0.010 * S, 0.085 * S, 0.010 * S, 1, 2.8));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`locker_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matHardware);
      foot.position.set(sx * (L.W * 0.5 - 0.085 * S), L.footH * 0.5 + 0.004 * S, sz * (L.D * 0.5 - 0.085 * S));
      carcassGroup.add(foot);
    }
  }
  footGeo.dispose();

  const slabHorizGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.W, L.wallT, L.D, 0.012 * S, 2, L.sm));
  const botDeck = markNamedPart(makeMesh('locker_bottom_deck', slabHorizGeo, matBody));
  botDeck.position.set(0, L.cabBotY + L.wallT * 0.5, 0);
  carcassGroup.add(botDeck);

  const topDeck = markNamedPart(makeMesh('locker_top_deck', slabHorizGeo, matBody));
  topDeck.position.set(0, L.cabTopY - L.wallT * 0.5, 0);
  carcassGroup.add(topDeck);
  slabHorizGeo.dispose();

  const sideWallGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.wallT, L.innerH, L.D - 0.010 * S, 0.010 * S, 2, L.sm));
  const sideL = makeMesh('locker_side_left', sideWallGeo, matBody);
  sideL.position.set(-L.W * 0.5 + L.wallT * 0.5, L.cabBotY + L.cabH * 0.5, 0);
  sideL.userData.aoOccluder = false;
  carcassGroup.add(sideL);

  const sideR = makeMesh('locker_side_right', sideWallGeo, matBody);
  sideR.position.set(L.W * 0.5 - L.wallT * 0.5, L.cabBotY + L.cabH * 0.5, 0);
  sideR.userData.aoOccluder = false;
  carcassGroup.add(sideR);
  sideWallGeo.dispose();

  const backWallGeo = makeRoundedBox(L.innerW - 0.004 * S, L.innerH - 0.004 * S, L.wallT, 0.008 * S, 1, 2.5);
  const backWall = markNamedPart(makeMesh('locker_back_wall', backWallGeo, matBody));
  backWall.position.set(0, L.cabBotY + L.cabH * 0.5, -L.D * 0.5 + L.wallT * 0.5 + 0.008 * S);
  backWall.userData.aoOccluder = false;
  carcassGroup.add(backWall);
  backWallGeo.dispose();

  // ---- Internal Dividers & Shelves (True Hollow Compartments) ----
  const divDepth = L.D - L.wallT - 0.044 * S;
  const divZ = 0.004 * S;
  const vDivGeo = makeRoundedBox(L.divT, L.innerH - 0.004 * S, divDepth, 0.006 * S, 1, 2.4);
  const vDiv1 = makeMesh('locker_divider_1', vDivGeo, matInner);
  vDiv1.position.set(L.xDiv1, L.cabBotY + L.cabH * 0.5, divZ);
  vDiv1.userData.aoOccluder = false;
  carcassGroup.add(vDiv1);

  const vDiv2 = makeMesh('locker_divider_2', vDivGeo, matInner);
  vDiv2.position.set(L.xDiv2, L.cabBotY + L.cabH * 0.5, divZ);
  vDiv2.userData.aoOccluder = false;
  carcassGroup.add(vDiv2);
  vDivGeo.dispose();

  const addShelf = (name, cx, cy, cw) => {
    const sGeo = makeRoundedBox(cw - 0.006 * S, L.divT, divDepth - 0.008 * S, 0.005 * S, 1, 2.4);
    const sMesh = makeMesh(name, sGeo, matInner);
    sMesh.position.set(cx, cy, divZ);
    sMesh.userData.aoOccluder = false;
    carcassGroup.add(sMesh);
    sGeo.dispose();
  };

  addShelf('shelf_left_1', L.colLX, L.innerBotY + L.leftBayH + L.divT * 0.5, L.colLW);
  addShelf('shelf_left_2', L.colLX, L.innerBotY + 2 * L.leftBayH + 1.5 * L.divT, L.colLW);
  addShelf('shelf_center_1', L.colCX, L.innerBotY + L.centerBotH + L.divT * 0.5, L.colCW);
  addShelf('shelf_center_2', L.colCX, L.innerBotY + L.centerBotH + L.divT + L.kioskH + L.divT * 0.5, L.colCW);
  addShelf('shelf_right_1', L.colRX, L.innerBotY + L.heroBayH + L.divT * 0.5, L.colRW);

  // ---- Helper: Locker Door Builder (Number Badge, Recessed Pull, Status LED, Hinges) ----
  const buildDoorAssembly = (tag, w, h, parent, offsetX, isFree, badgeNum) => {
    const doorGeo = bakeConvexEdgeHighlight(makeRoundedBox(w, h, L.doorThick, 0.010 * S, 2, L.sm));
    const doorMesh = makeMesh(`locker_door_${tag}`, doorGeo, matDoor);
    doorMesh.position.set(offsetX, 0, 0);
    parent.add(doorMesh);
    doorGeo.dispose();

    const handleSide = offsetX >= 0 ? 1 : -1;
    const handleX = offsetX + handleSide * (w * 0.5 - 0.048 * S);
    const pocketGeo = makeRecessedPanel(0.048 * S, 0.115 * S, 0.018 * S, 0.008 * S, 0.010 * S, 0.004 * S, { face: '+z' });
    const pocket = makeMesh(`door_pocket_${tag}`, pocketGeo, matTrim);
    pocket.position.set(handleX, 0, L.doorThick * 0.5 + 0.004 * S);
    parent.add(pocket);
    pocketGeo.dispose();

    const pullGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.072 * S, 0.022 * S, 0.005 * S, 1, 2.8));
    const pull = makeMesh(`door_pull_${tag}`, pullGeo, matHardware);
    pull.position.set(handleX, 0, L.doorThick * 0.5 + 0.014 * S);
    parent.add(pull);
    pullGeo.dispose();

    const ledGeo = new THREE.SphereGeometry(0.010 * S, 10, 8);
    const led = makeMesh(`door_led_${tag}`, ledGeo, isFree ? matFreeLed : matBusyLed, false);
    led.position.set(handleX, h * 0.5 - 0.042 * S, L.doorThick * 0.5 + 0.006 * S);
    parent.add(led);
    ledGeo.dispose();

    const badgeMat = makeCanvasDecal(`mat_badge_${tag}`, (ctx2d, bw, bh) => {
      ctx2d.fillStyle = '#1E2633';
      ctx2d.fillRect(0, 0, bw, bh);
      ctx2d.strokeStyle = '#B8C4D0';
      ctx2d.lineWidth = 4;
      ctx2d.strokeRect(4, 4, bw - 8, bh - 8);
      ctx2d.fillStyle = '#FFFFFF';
      ctx2d.font = 'bold 34px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText(badgeNum, bw * 0.5, bh * 0.68, bw - 14);
    }, { width: 96, height: 64, roughness: 0.36, metalness: 0.20 });
    mountSurfaceDecal(`door_badge_${tag}`, doorMesh, badgeMat, [0.068 * S, 0.045 * S], {
      face: '+z',
      offsetUV: [-handleSide * (w * 0.5 - 0.060 * S), h * 0.5 - 0.052 * S],
      surfaceOffset: 0.0045 * S,
      parent
    });

    return doorMesh;
  };

  // ---- Closed Static Doors (Left Mid/Bot, Center Top/Bot, Right Top) ----
  const staticDoorZ = L.doorFaceZ;
  const mountClosedDoor = (tag, cx, cy, cw, ch, isFree, badgeNum) => {
    const holder = makeGroup(`closed_door_grp_${tag}`);
    holder.position.set(cx, cy, staticDoorZ);
    animGroup.add(holder);
    buildDoorAssembly(tag, cw - 0.010 * S, ch - 0.010 * S, holder, 0, isFree, badgeNum);
  };

  const leftBotY = L.innerBotY + L.leftBayH * 0.5;
  const leftMidY = L.innerBotY + L.leftBayH + L.divT + L.leftBayH * 0.5;
  const leftTopY = L.innerBotY + 2 * (L.leftBayH + L.divT) + L.leftBayH * 0.5;

  mountClosedDoor('l_bot', L.colLX, leftBotY, L.colLW, L.leftBayH, false, '03');
  mountClosedDoor('l_mid', L.colLX, leftMidY, L.colLW, L.leftBayH, true, '02');
  mountClosedDoor('c_bot', L.colCX, L.innerBotY + L.centerBotH * 0.5, L.colCW, L.centerBotH, true, '05');
  mountClosedDoor('c_top', L.colCX, L.innerTopY - L.centerTopH * 0.5, L.colCW, L.centerTopH, true, '04');
  mountClosedDoor('r_top', L.colRX, L.innerTopY - L.rightTopBayH * 0.5, L.colRW, L.rightTopBayH, false, '06');

  // ---- Articulated Door 1: Upper-Left Openable Locker (Hinged on -X edge, opens -Y) ----
  const doorLWidth = L.colLW - 0.010 * S;
  const doorLHeight = L.leftBayH - 0.010 * S;
  const doorLPivot = markNamedPart(mountPivotAtLocal('door_l_pivot', animGroup, [L.xLeftOuter + 0.004 * S, leftTopY, L.doorFaceZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-105, 0] },
    defaultOpenRatio: openAmount * 0.45
  }));
  const doorLOffset = makeOffsetGroup(doorLPivot, 'door_l_open_offset', { rot: [0, -openAmount * 0.65, 0] });
  buildDoorAssembly('l_top', doorLWidth, doorLHeight, doorLOffset, doorLWidth * 0.5, true, '01');

  const hingeKnuckleGeo = new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.044 * S, 8);
  for (const hy of [-doorLHeight * 0.30, doorLHeight * 0.30]) {
    const kn = makeMesh(`hinge_l_${hy > 0 ? 'top' : 'bot'}`, hingeKnuckleGeo, matHardware);
    kn.position.set(L.xLeftOuter + 0.004 * S, leftTopY + hy, L.doorFaceZ + 0.008 * S);
    animGroup.add(kn);
  }

  // ---- Articulated Door 2: Hero Lower-Right Luggage Bay (Hinged on +X edge, opens +Y) ----
  const heroCenterY = L.innerBotY + L.heroBayH * 0.5;
  const doorRWidth = L.colRW - 0.010 * S;
  const doorRHeight = L.heroBayH - 0.010 * S;
  const doorRPivot = markNamedPart(mountPivotAtLocal('door_r_pivot', animGroup, [L.xRightOuter - 0.004 * S, heroCenterY, L.doorFaceZ], {
    role: 'door_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [0, 105] },
    defaultOpenRatio: openAmount
  }));
  const doorROffset = makeOffsetGroup(doorRPivot, 'door_r_open_offset', { rot: [0, openAmount * 1.48, 0] });
  buildDoorAssembly('r_hero', doorRWidth, doorRHeight, doorROffset, -doorRWidth * 0.5, !hasLuggageInside, '07');

  for (const hy of [-doorRHeight * 0.34, doorRHeight * 0.34]) {
    const kn = makeMesh(`hinge_r_${hy > 0 ? 'top' : 'bot'}`, hingeKnuckleGeo, matHardware);
    kn.position.set(L.xRightOuter - 0.004 * S, heroCenterY + hy, L.doorFaceZ + 0.008 * S);
    animGroup.add(kn);
  }
  hingeKnuckleGeo.dispose();

  // ---- Secondary Hero Feature: Center Digital Payment & IC-Card Kiosk ----
  const kioskCenterY = L.innerBotY + L.centerBotH + L.divT + L.kioskH * 0.5;
  const kioskW = L.colCW - 0.010 * S;
  const kioskPlateGeo = makeRecessedPanel(kioskW, L.kioskH - 0.010 * S, 0.036 * S, 0.022 * S, 0.016 * S, 0.008 * S, { face: '+z' });
  const kioskPlate = markNamedPart(makeMesh('kiosk_control_bezel', kioskPlateGeo, matTrim));
  kioskPlate.position.set(L.colCX, kioskCenterY, L.doorFaceZ - 0.004 * S);
  animGroup.add(kioskPlate);
  kioskPlateGeo.dispose();

  const screenW = kioskW * 0.80;
  const screenH = L.kioskH * 0.52;
  const screenY = kioskCenterY + L.kioskH * 0.14;
  const screenBackGeo = makeRoundedBox(screenW, screenH, 0.012 * S, 0.004 * S, 1, 2.2);
  const screenBack = makeMesh('kiosk_screen_panel', screenBackGeo, matTrim);
  screenBack.position.set(L.colCX, screenY, L.doorFaceZ + 0.006 * S);
  animGroup.add(screenBack);
  screenBackGeo.dispose();

  mountSurfaceDecal('kiosk_screen_ui', screenBack, matScreenDecal, [screenW * 0.96, screenH * 0.96], {
    face: '+z',
    surfaceOffset: 0.003 * S,
    parent: animGroup
  });

  const screenGlassGeo = makeRoundedBox(screenW * 0.98, screenH * 0.98, 0.006 * S, 0.003 * S, 1, 2.2);
  const screenGlass = makeMesh('kiosk_screen_glass', screenGlassGeo, matGlass, false);
  screenGlass.position.set(L.colCX, screenY, L.doorFaceZ + 0.017 * S);
  animGroup.add(screenGlass);
  screenGlassGeo.dispose();

  // Contactless IC-Card Reader Pad + Glowing Status Ring
  const icY = kioskCenterY - L.kioskH * 0.25;
  const icX = L.colCX - kioskW * 0.20;
  const icPadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.115 * S, 0.024 * S, 0.010 * S, 2, 2.4));
  const icPad = markNamedPart(makeMesh('kiosk_ic_reader', icPadGeo, matBody));
  icPad.position.set(icX, icY, L.doorFaceZ + 0.014 * S);
  animGroup.add(icPad);
  icPadGeo.dispose();

  const icRingGeo = new THREE.TorusGeometry(0.036 * S, 0.005 * S, 8, 20);
  const icRing = makeMesh('kiosk_ic_glow_ring', icRingGeo, matAccentLed, false);
  icRing.position.set(icX, icY, L.doorFaceZ + 0.028 * S);
  animGroup.add(icRing);
  icRingGeo.dispose();

  // Coin Slot + Receipt Dispenser
  const coinX = L.colCX + kioskW * 0.22;
  const coinPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.078 * S, 0.068 * S, 0.018 * S, 0.006 * S, 1, 2.6));
  const coinPlate = makeMesh('kiosk_coin_module', coinPlateGeo, matHardware);
  coinPlate.position.set(coinX, icY + 0.032 * S, L.doorFaceZ + 0.012 * S);
  animGroup.add(coinPlate);
  coinPlateGeo.dispose();

  const receiptGeo = makeRecessedPanel(0.088 * S, 0.052 * S, 0.020 * S, 0.008 * S, 0.012 * S, 0.004 * S, { face: '+z' });
  const receiptChute = makeMesh('kiosk_receipt_chute', receiptGeo, matHardware);
  receiptChute.position.set(coinX, icY - 0.040 * S, L.doorFaceZ + 0.012 * S);
  animGroup.add(receiptChute);
  receiptGeo.dispose();

  // ---- Structure Knob: Rolling Suitcase & Commuter Parcel Inside Hollow Bays ----
  if (hasLuggageInside) {
    const bagGroup = makeGroup('hero_suitcase_group');
    const bagW = Math.min(L.colRW * 0.66, 0.34 * S);
    const bagH = L.heroBayH * 0.62;
    const bagD = L.D * 0.42;
    const rCaster = 0.022 * S;
    const bagFloorY = L.innerBotY + 0.004 * S;
    bagGroup.position.set(L.colRX - 0.012 * S, bagFloorY, -0.02 * S);
    bagGroup.rotation.y = 0.14;
    animGroup.add(bagGroup);

    const bagBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(bagW, bagH, bagD, 0.024 * S, 2, 2.3));
    const bagBody = markNamedPart(makeMesh('suitcase_body', bagBodyGeo, matSuitcase));
    bagBody.position.set(0, rCaster * 2 + bagH * 0.5, 0);
    bagGroup.add(bagBody);
    bagBodyGeo.dispose();

    const ribGeo = makeRoundedBox(bagW + 0.010 * S, 0.016 * S, bagD + 0.010 * S, 0.006 * S, 1, 2.4);
    for (const ry of [-bagH * 0.24, 0, bagH * 0.24]) {
      const rib = makeMesh(`suitcase_rib_${ry > 0 ? 't' : ry < 0 ? 'b' : 'm'}`, ribGeo, matTrim);
      rib.position.set(0, rCaster * 2 + bagH * 0.5 + ry, 0);
      bagGroup.add(rib);
    }
    ribGeo.dispose();

    const casterGeo = new THREE.CylinderGeometry(rCaster, rCaster, 0.018 * S, 10);
    casterGeo.rotateZ(Math.PI * 0.5);
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const wheel = makeMesh(`suitcase_wheel_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, casterGeo, matTrim);
        wheel.position.set(sx * (bagW * 0.34), rCaster, sz * (bagD * 0.32));
        bagGroup.add(wheel);
      }
    }
    casterGeo.dispose();

    const handleTopY = rCaster * 2 + bagH + 0.11 * S;
    for (const sx of [-1, 1]) {
      makeStrutBetween(`suitcase_rod_${sx > 0 ? 'l' : 'r'}`, [sx * bagW * 0.22, rCaster * 2 + bagH - 0.015 * S, -bagD * 0.18], [sx * bagW * 0.22, handleTopY, -bagD * 0.18], 0.008 * S, matHardware, { parent: bagGroup });
    }
    const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(bagW * 0.54, 0.024 * S, 0.028 * S, 0.008 * S, 1, 2.4));
    const grip = makeMesh('suitcase_handle_grip', gripGeo, matTrim);
    grip.position.set(0, handleTopY, -bagD * 0.18);
    bagGroup.add(grip);
    gripGeo.dispose();

    // Small commuter parcel in upper-left openable locker
    const parcelW = L.colLW * 0.62;
    const parcelH = L.leftBayH * 0.42;
    const parcelD = L.D * 0.44;
    const parcelGeo = makeRoundedBox(parcelW, parcelH, parcelD, 0.012 * S, 1, 2.4);
    const parcel = markNamedPart(makeMesh('locker_top_parcel', parcelGeo, matParcel));
    parcel.position.set(L.colLX, L.innerBotY + 2 * (L.leftBayH + L.divT) + parcelH * 0.5 + 0.003 * S, -0.02 * S);
    parcel.rotation.y = -0.18;
    animGroup.add(parcel);
    parcelGeo.dispose();
  }

  // ---- Top-Down & Overhead Silhouette: Illuminated Transit Header Sign + Roof Camera ----
  const headerW = L.W * 0.78;
  const headerD = 0.11 * S;
  const headerGeo = bakeConvexEdgeHighlight(makeRoundedBox(headerW, L.headerH, headerD, 0.016 * S, 2, L.sm));
  const headerBox = markNamedPart(makeMesh('locker_header_signbox', headerGeo, matTrim));
  headerBox.position.set(0, L.headerY, L.frontZ - 0.14 * S);
  animGroup.add(headerBox);
  headerGeo.dispose();

  for (const sx of [-1, 1]) {
    makeStrutBetween(
      `header_stanchion_${sx > 0 ? 'l' : 'r'}`,
      [sx * headerW * 0.34, L.cabTopY - 0.012 * S, L.frontZ - 0.14 * S],
      [sx * headerW * 0.34, L.headerY - L.headerH * 0.42, L.frontZ - 0.14 * S],
      0.018 * S, matHardware, { parent: animGroup }
    );
  }

  mountSurfaceDecal('locker_header_front', headerBox, matHeaderDecal, [headerW * 0.90, L.headerH * 0.78], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // Top-down detail: security dome camera + roof cable conduit
  const camBaseGeo = new THREE.CylinderGeometry(0.052 * S, 0.060 * S, 0.026 * S, 14);
  const camBase = makeMesh('roof_security_cam_base', camBaseGeo, matTrim);
  camBase.position.set(-L.W * 0.36, L.cabTopY + 0.010 * S, L.frontZ - 0.10 * S);
  animGroup.add(camBase);
  camBaseGeo.dispose();

  const camDomeGeo = new THREE.SphereGeometry(0.042 * S, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55);
  const camDome = makeMesh('roof_security_cam_dome', camDomeGeo, matGlass, false);
  camDome.position.set(-L.W * 0.36, L.cabTopY + 0.018 * S, L.frontZ - 0.10 * S);
  animGroup.add(camDome);
  camDomeGeo.dispose();

  const roofVentGeo = makeRecessedPanel(L.W * 0.42, 0.020 * S, 0.16 * S, 0.018 * S, 0.012 * S, 0.004 * S, { upAxis: '+y' });
  const roofVent = makeMesh('roof_vent_grille', roofVentGeo, matTrim);
  roofVent.position.set(L.W * 0.14, L.cabTopY + 0.008 * S, -L.D * 0.12);
  animGroup.add(roofVent);
  roofVentGeo.dispose();

  // ---- Back-3/4 Polish: Rear Service Access Panel, Louvers & Power Conduit ----
  const rearPanelGeo = makeRecessedPanel(L.W * 0.58, L.cabH * 0.48, 0.024 * S, 0.024 * S, 0.014 * S, 0.006 * S, { face: '-z' });
  const rearPanel = markNamedPart(makeMesh('rear_service_panel', rearPanelGeo, matTrim));
  rearPanel.position.set(0, L.cabBotY + L.cabH * 0.56, -L.D * 0.5 - 0.004 * S);
  animGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const louverGeo = makeRoundedBox(L.W * 0.44, 0.016 * S, 0.016 * S, 0.004 * S, 1, 2.2);
  for (let i = 0; i < 4; i++) {
    const lv = makeMesh(`rear_louver_${i + 1}`, louverGeo, matHardware);
    lv.position.set(0, L.cabBotY + L.cabH * 0.24 + i * 0.036 * S, -L.D * 0.5 - 0.006 * S);
    animGroup.add(lv);
  }
  louverGeo.dispose();

  const jBoxGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.18 * S, 0.048 * S, 0.008 * S, 1, 2.5));
  const jBox = makeMesh('rear_power_junction', jBoxGeo, matHardware);
  jBox.position.set(L.W * 0.34, L.cabBotY + 0.26 * S, -L.D * 0.5 - 0.018 * S);
  animGroup.add(jBox);
  jBoxGeo.dispose();

  mountSurfaceDecal('rear_caution_decal', backWall, matRearDecal, [0.22 * S, 0.11 * S], {
    face: '-z',
    offsetUV: [-L.W * 0.24, -L.cabH * 0.22],
    surfaceOffset: 0.006 * S,
    parent: animGroup
  });

  // ---- Standard Sockets & Colliders ----
  addSocket('interior_socket', animGroup, [L.colRX, L.innerBotY + 0.06 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.colLX, leftTopY - L.leftBayH * 0.35, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.cabTopY, -L.D * 0.14], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(carcassGroup, {
    name: 'col_locker_carcass',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(doorROffset, {
    name: 'col_locker_hero_door',
    type: 'box',
    parentNode: doorRPivot,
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