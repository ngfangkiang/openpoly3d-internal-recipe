// Asset: urban_news_stand | Pack: retail_shop | OpenPoly3D V1.0 Recipe
// Urban street newsstand kiosk with hinged corrugated shutter, sliding cash drawer, magazine racks & illuminated marquee.

export const meta = {
  id: 'urban_news_stand',
  name: 'Urban News Stand',
  pack: 'retail_shop',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.35,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['retail_kiosk', 'openable_shutter', 'openable_drawer', 'illuminated_signage', 'surface_placement'],
  sceneTags: ['urban', 'city', 'newsstand', 'kiosk', 'retail', 'street', 'magazine', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    tabletop_center: 'Front serving counter ledge for newspapers, coffee cups, or small retail props',
    interior_socket: 'Inside hollow kiosk counter bay for register items or vendor props',
    top_stack: 'Roof crown anchor for signage beacons or rooftop accents',
    slot_1: 'Inside sliding cash drawer cavity for coins, tickets, or small pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'metro_green',
      options: ['metro_green', 'brick_classic', 'midnight_steel']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    widthSpan: {
      type: 'number',
      group: 'proportion',
      default: 1.90,
      min: 1.50,
      max: 2.30,
      step: 0.10
    },
    hasRoofSign: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    openAmount: {
      type: 'number',
      group: 'state',
      default: 0.8,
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
      min: 0.85,
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Metro Green Newsstand',
      values: { colorway: 'metro_green', accentColor: '', widthSpan: 1.90, hasRoofSign: true, openAmount: 0.8, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Closed Compact Kiosk',
      values: { colorway: 'midnight_steel', accentColor: '', widthSpan: 1.50, hasRoofSign: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Boulevard Stand',
      values: { colorway: 'brick_classic', accentColor: '', widthSpan: 2.30, hasRoofSign: true, openAmount: 1.0, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Late Night Corner Stand',
      values: { colorway: 'midnight_steel', accentColor: '#FF9E2C', widthSpan: 1.90, hasRoofSign: true, openAmount: 0.7, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Classic Canopy Booth',
      values: { colorway: 'brick_classic', accentColor: '#00E5FF', widthSpan: 2.10, hasRoofSign: false, openAmount: 0.4, nightMode: false, scale: 0.95 }
    }
  },
  relatedAssets: [
    'urban_street_lamp',
    'corner_mailbox_prop',
    'sidewalk_cafe_table',
    'metro_ticket_kiosk'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup, mountOnBounds,
    makeRoundedBox, makeRecessedPanel, makeFlaredRoof, makeLatheProfile, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['metro_green', 'brick_classic', 'midnight_steel'], 'metro_green');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const widthSpan = clamp(options.widthSpan, 1.50, 2.30, 1.90);
  const hasRoofSign = options.hasRoofSign !== undefined ? Boolean(options.hasRoofSign) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.8);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({ colorway, accentColor, widthSpan, hasRoofSign, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    metro_green:    { body: '#2E6B52', trim: '#D4A24C', iron: '#343B45', wood: '#9C6B3F', awning: '#C93B4B', cream: '#FFF6E5', stone: '#7A828E', glow: '#FF9E2C' },
    brick_classic:  { body: '#8E3E36', trim: '#DFB15B', iron: '#3A414A', wood: '#7E512D', awning: '#2E6F40', cream: '#FFF6E5', stone: '#848B96', glow: '#FFAD42' },
    midnight_steel: { body: '#36465C', trim: '#C2CDD8', iron: '#252B33', wood: '#875C38', awning: '#2F6FD6', cream: '#EEF5FB', stone: '#6E7682', glow: '#00E5FF' }
  };
  const pal = PALETTES[colorway] || PALETTES.metro_green;
  const glowHex = resolveHex(accentColor, pal.glow);

  const L = strictLayout({
    S,
    kioskW: widthSpan * S,
    kioskD: 1.16 * S,
    plinthH: 0.08 * S,
    counterY: 0.82 * S,
    counterThick: 0.06 * S,
    lowerH: 0.68 * S,
    upperH: 1.04 * S,
    roofPitchH: 0.26 * S,
    roofThick: 0.085 * S,
    roofBaseY: 1.86 * S,
    roofTopY: 2.12 * S,
    windowW: (widthSpan - 0.28) * S,
    windowH: 0.84 * S,
    windowTopY: 1.72 * S,
    frontWallZ: 0.55 * S,
    drawerW: 0.40 * S,
    drawerH: 0.11 * S,
    drawerD: 0.44 * S,
    drawerStroke: 0.24 * S,
    shutterThick: 0.032 * S,
    rLamp: 0.048 * S,
    signW: Math.min(widthSpan - 0.22, 1.56) * S,
    signH: 0.34 * S,
    signD: 0.12 * S,
    smoothness: Math.min(2.6, Math.max(2.2, roleProfile.smoothness || 2.4))
  });

  const matStone = makeMat('mat_kiosk_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
  const matBody = makeMat('mat_kiosk_body', 'primary_surface', { color: pal.body, roughness: 0.44, metalness: 0.14, microKind: 'panel_lines' });
  const matWood = makeMat('mat_kiosk_wood', 'wood_natural', { color: pal.wood, roughness: 0.72, metalness: 0.02 });
  const matIron = makeMat('mat_kiosk_iron', 'metal_hardware', { color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.86 });
  const matBrass = makeMat('mat_kiosk_brass', 'metal_hardware', { color: pal.trim, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.90 });
  const matAwning = makeMat('mat_kiosk_awning', 'cloth_accent', { color: pal.awning, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold' });
  const matCream = makeMat('mat_kiosk_cream', 'cloth_accent', { color: pal.cream, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold' });
  const matPaper = makeMat('mat_kiosk_paper', 'secondary_trim', { color: '#F2EAD9', roughness: 0.86, metalness: 0.0 });
  const matMagA = makeMat('mat_kiosk_mag_red', 'secondary_trim', { color: '#D94B57', roughness: 0.38, metalness: 0.04 });
  const matMagB = makeMat('mat_kiosk_mag_blue', 'secondary_trim', { color: '#3B7AD9', roughness: 0.38, metalness: 0.04 });
  const matMagC = makeMat('mat_kiosk_mag_gold', 'secondary_trim', { color: '#E8B63C', roughness: 0.38, metalness: 0.04 });
  const matGlass = makeMat('mat_kiosk_glass', 'glass_clear', {
    color: '#9FD8F5', roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.38, depthWrite: false
  });
  const matGlow = makeMat('mat_kiosk_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matSignFront = makeCanvasDecal('mat_kiosk_sign_front', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1C232D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E5B454';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 64px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('DAILY NEWS', w * 0.5, h * 0.42, w - 56);
    ctx2d.fillStyle = '#E5B454';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('PAPERS · MAGAZINES · METRO', w * 0.5, h * 0.77, w - 64);
  }, {
    width: 512, height: 192, roughness: 0.26, metalness: 0.05, transparent: false,
    emissive: '#FFF2CC', emissiveIntensity: nightMode ? 1.15 : 0.14,
    dayEmissive: '#FFF2CC', dayEmissiveIntensity: 0.14,
    nightEmissive: '#FFF2CC', nightEmissiveIntensity: 1.15
  });

  const matSignRear = makeCanvasDecal('mat_kiosk_sign_rear', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#222A36';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#C2CDD8';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#EEF5FB';
    ctx2d.font = 'bold 54px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('PRESS · 24H', w * 0.5, h * 0.52, w - 56);
  }, {
    width: 384, height: 144, roughness: 0.34, metalness: 0.08, transparent: false,
    emissive: '#DDEEFF', emissiveIntensity: nightMode ? 0.65 : 0.06,
    dayEmissive: '#DDEEFF', dayEmissiveIntensity: 0.06,
    nightEmissive: '#DDEEFF', nightEmissiveIntensity: 0.65
  });

  const matFrontPlaque = makeCanvasDecal('mat_kiosk_plaque', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#2E343E';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#C93B4B';
    ctx2d.fillRect(18, 18, w - 36, 38);
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('EXTRA! TODAY EDITION', w * 0.5, 38, w - 48);
    ctx2d.fillStyle = '#2E343E';
    ctx2d.font = 'bold 28px sans-serif';
    ctx2d.fillText('CITY CHRONICLE', w * 0.5, h * 0.68, w - 48);
  }, { width: 320, height: 160, roughness: 0.42, metalness: 0.02, transparent: false });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.metro_green;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_kiosk_body) matByName.mat_kiosk_body.color.set(p.body);
    if (matByName.mat_kiosk_brass) matByName.mat_kiosk_brass.color.set(p.trim);
    if (matByName.mat_kiosk_iron) matByName.mat_kiosk_iron.color.set(p.iron);
    if (matByName.mat_kiosk_wood) matByName.mat_kiosk_wood.color.set(p.wood);
    if (matByName.mat_kiosk_awning) matByName.mat_kiosk_awning.color.set(p.awning);
    if (matByName.mat_kiosk_cream) matByName.mat_kiosk_cream.color.set(p.cream);
    if (matByName.mat_kiosk_stone) matByName.mat_kiosk_stone.color.set(p.stone);
    if (matByName.mat_kiosk_glow) {
      matByName.mat_kiosk_glow.color.set(g);
      setDayEmissive(matByName.mat_kiosk_glow, g, 0.22);
      setNightEmissive(matByName.mat_kiosk_glow, g, 1.55);
    }
    if (matByName.mat_kiosk_sign_front) {
      setDayEmissive(matByName.mat_kiosk_sign_front, '#FFF2CC', 0.14);
      setNightEmissive(matByName.mat_kiosk_sign_front, '#FFF2CC', 1.15);
    }
    if (matByName.mat_kiosk_sign_rear) {
      setDayEmissive(matByName.mat_kiosk_sign_rear, '#DDEEFF', 0.06);
      setNightEmissive(matByName.mat_kiosk_sign_rear, '#DDEEFF', 0.65);
    }
  });

  // 1. Stepped Curb Plinth & Lower Kiosk Base
  const plinth = markNamedPart(makeMesh('kiosk_plinth', makeRoundedBox(L.kioskW + 0.18 * S, L.plinthH, L.kioskD + 0.20 * S, 0.022 * S, 2, L.smoothness), matStone));
  plinth.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinth);

  const lowerBase = markNamedPart(makeMesh('kiosk_lower_base', makeRoundedBox(L.kioskW, L.lowerH, L.kioskD, 0.020 * S, 2, L.smoothness), matBody));
  lowerBase.position.set(0, L.plinthH + L.lowerH * 0.5, 0);
  animGroup.add(lowerBase);

  const wainscotW = L.kioskW * 0.42;
  const wainscotGeo = makeRecessedPanel(wainscotW, L.lowerH * 0.66, 0.04 * S, 0.036 * S, 0.020 * S, 0.008 * S, { upAxis: '+z' });
  const wainscotL = makeMesh('kiosk_wainscot_l', wainscotGeo, matBody);
  wainscotL.position.set(-L.kioskW * 0.24, L.plinthH + L.lowerH * 0.44, L.kioskD * 0.5 + 0.012 * S);
  const wainscotR = makeMesh('kiosk_wainscot_r', wainscotGeo, matBody);
  wainscotR.position.set(L.kioskW * 0.24, L.plinthH + L.lowerH * 0.44, L.kioskD * 0.5 + 0.012 * S);
  animGroup.add(wainscotL, wainscotR);
  wainscotGeo.dispose();

  const plaqueFrame = makeMesh('kiosk_front_plaque_frame', bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.24 * S, 0.024 * S, 0.008 * S, 1, 2.6)), matBrass);
  mountOnBounds(plaqueFrame, wainscotL, '+z', 0.002 * S, [0, 0.02 * S, 0], animGroup);
  mountSurfaceDecal('kiosk_front_plaque_decal', plaqueFrame, matFrontPlaque, [0.41 * S, 0.20 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 2. Chunky Serving Countertop
  const counterTop = markNamedPart(makeMesh('kiosk_countertop', bakeConvexEdgeHighlight(makeRoundedBox(L.kioskW + 0.08 * S, L.counterThick, L.kioskD + 0.22 * S, 0.018 * S, 2, L.smoothness)), matWood));
  counterTop.position.set(0, L.counterY - L.counterThick * 0.5, 0.05 * S);
  animGroup.add(counterTop);

  // 3. Sliding Cash Drawer (prismatic_slide) under front-right counter
  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_cash_pivot', animGroup, [L.kioskW * 0.24, L.counterY - L.counterThick - L.drawerH * 0.5 - 0.015 * S, L.kioskD * 0.5 + 0.01 * S], {
    role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_cash_offset', { pos: [0, 0, openAmount * L.drawerStroke] });
  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.022 * S, L.drawerH * 0.76, 0.006 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('kiosk_cash_drawer_box', drawerBoxGeo, matWood));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  const drawerFace = makeMesh('kiosk_cash_drawer_face', bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.014 * S, 0.026 * S, 0.008 * S, 2, 2.5)), matBody);
  drawerFace.position.set(0, 0, 0.010 * S);
  const drawerPull = makeMesh('kiosk_cash_drawer_pull', bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.024 * S, 0.026 * S, 0.006 * S, 1, 2.6)), matBrass);
  drawerPull.position.set(0, 0, 0.028 * S);
  drawerOff.add(drawerBox, drawerFace, drawerPull);
  drawerBoxGeo.dispose();

  // 4. Hollow Upper Kiosk Booth (True Recessed Serving Bay)
  const upperBoothGeo = makeRecessedPanel(L.kioskW - 0.04 * S, L.upperH, L.kioskD - 0.06 * S, 0.14 * S, L.kioskD - 0.24 * S, 0.018 * S, { upAxis: '+z' });
  const upperBooth = markNamedPart(makeMesh('kiosk_upper_booth', upperBoothGeo, matBody));
  upperBooth.position.set(0, L.counterY + L.upperH * 0.5 - 0.005 * S, 0);
  animGroup.add(upperBooth);
  upperBoothGeo.dispose();

  const pillarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, L.upperH + 0.02 * S, 0.088 * S, 0.016 * S, 2, 2.5));
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const pTag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const pillar = makeMesh(`kiosk_pillar_${pTag}`, pillarGeo, matIron);
      pillar.position.set(sx * (L.kioskW * 0.5 - 0.044 * S), L.counterY + L.upperH * 0.5, sz * (L.kioskD * 0.5 - 0.052 * S));
      animGroup.add(pillar);
    }
  }
  pillarGeo.dispose();

  // Interior Back-Wall Shelf, Cash Register, Newspapers & Pendant Lamp
  const innerShelf = makeMesh('kiosk_inner_shelf', makeRoundedBox(L.kioskW - 0.36 * S, 0.032 * S, 0.22 * S, 0.008 * S, 1, 2.6), matWood);
  innerShelf.position.set(0, L.counterY + 0.44 * S, -L.kioskD * 0.5 + 0.26 * S);
  animGroup.add(innerShelf);

  const magMats = [matMagA, matMagB, matMagC, matPaper];
  const magGeo = makeRoundedBox(0.14 * S, 0.21 * S, 0.024 * S, 0.005 * S, 1, 2.6);
  const innerCount = Math.max(4, Math.floor((L.kioskW - 0.48 * S) / (0.19 * S)));
  for (let i = 0; i < innerCount; i++) {
    const t = innerCount > 1 ? i / (innerCount - 1) - 0.5 : 0;
    const mx = t * (L.kioskW - 0.62 * S);
    const mag = makeMesh(`kiosk_inner_mag_${i + 1}`, magGeo, magMats[i % magMats.length]);
    mag.position.set(mx, L.counterY + 0.56 * S, -L.kioskD * 0.5 + 0.24 * S);
    mag.rotation.set(-0.14, (rand() - 0.5) * 0.12, (rand() - 0.5) * 0.06);
    animGroup.add(mag);
  }
  magGeo.dispose();

  const regGroup = makeGroup('kiosk_cash_register');
  regGroup.position.set(L.kioskW * 0.22, L.counterY, -0.02 * S);
  const regBase = makeMesh('kiosk_reg_base', bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.11 * S, 0.24 * S, 0.012 * S, 2, 2.5)), matBrass);
  regBase.position.set(0, 0.055 * S, 0);
  const regTop = makeMesh('kiosk_reg_top', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.12 * S, 0.14 * S, 0.012 * S, 2, 2.4)), matIron);
  regTop.position.set(0, 0.16 * S, -0.04 * S);
  regTop.rotation.x = 0.22;
  regGroup.add(regBase, regTop);
  animGroup.add(regGroup);

  const paperGeo = makeRoundedBox(0.26 * S, 0.028 * S, 0.20 * S, 0.006 * S, 1, 2.6);
  for (let s = 0; s < 3; s++) {
    const sheet = makeMesh(`kiosk_counter_papers_${s + 1}`, paperGeo, s === 2 ? matMagB : matPaper);
    sheet.position.set(-L.kioskW * 0.22 + (rand() - 0.5) * 0.014 * S, L.counterY + 0.014 * S + s * 0.028 * S, 0.28 * S);
    sheet.rotation.y = (rand() - 0.5) * 0.18;
    animGroup.add(sheet);
  }
  paperGeo.dispose();

  const ceilingY = L.counterY + L.upperH - 0.14 * S;
  makeStrutBetween('kiosk_lamp_cord', [0, ceilingY + 0.02 * S, 0.04 * S], [0, ceilingY - 0.12 * S, 0.04 * S], 0.009 * S, matIron, { parent: animGroup });
  const lampShadeGeo = makeLatheProfile([[0.024 * S, 0.09 * S], [0.11 * S, 0], [0.098 * S, 0], [0.020 * S, 0.082 * S]], 12);
  const lampShade = makeMesh('kiosk_interior_lamp', lampShadeGeo, matBrass);
  lampShade.position.set(0, ceilingY - 0.19 * S, 0.04 * S);
  const lampBulb = makeMesh('kiosk_interior_bulb', new THREE.SphereGeometry(L.rLamp, 8, 6), matGlow, false);
  lampBulb.position.set(0, ceilingY - 0.18 * S, 0.04 * S);
  animGroup.add(lampShade, lampBulb);
  lampShadeGeo.dispose();

  // 5. Hinged Front Corrugated Security Shutter (Opens Upward -X)
  const shutterPivot = markNamedPart(mountPivotAtLocal('shutter_pivot', animGroup, [0, L.windowTopY, L.frontWallZ + 0.016 * S], {
    role: 'shutter_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
    limitsDeg: { x: [-85, 0] }, defaultOpenRatio: openAmount
  }));
  const shutterOff = makeOffsetGroup(shutterPivot, 'shutter_open_offset', { rot: [-openAmount * 1.24, 0, 0] });
  const shutterPanel = markNamedPart(makeMesh('kiosk_shutter_panel', bakeConvexEdgeHighlight(makeRoundedBox(L.windowW, L.windowH, L.shutterThick, 0.008 * S, 2, 2.5)), matIron));
  shutterPanel.position.set(0, -L.windowH * 0.5, 0);
  shutterOff.add(shutterPanel);

  const slatGeo = makeRoundedBox(L.windowW - 0.04 * S, 0.028 * S, 0.016 * S, 0.005 * S, 1, 2.6);
  for (let r = 0; r < 6; r++) {
    const slat = makeMesh(`kiosk_shutter_slat_${r + 1}`, slatGeo, matBody);
    slat.position.set(0, -0.10 * S - r * 0.125 * S, L.shutterThick * 0.5 + 0.005 * S);
    shutterOff.add(slat);
  }
  slatGeo.dispose();

  const shutterHandle = makeMesh('kiosk_shutter_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.24 * S, 0.026 * S, 0.036 * S, 0.008 * S, 1, 2.6)), matBrass);
  shutterHandle.position.set(0, -L.windowH + 0.055 * S, L.shutterThick * 0.5 + 0.016 * S);
  shutterOff.add(shutterHandle);

  // 6. Front Lower Magazine Rack + Asymmetric Side Newspaper Dispenser & Lantern
  const rackBase = makeMesh('kiosk_front_rack', makeRoundedBox(L.kioskW * 0.44, 0.042 * S, 0.16 * S, 0.010 * S, 1, 2.6), matIron);
  rackBase.position.set(L.kioskW * 0.24, L.plinthH + 0.18 * S, L.kioskD * 0.5 + 0.085 * S);
  const rackRail = makeMesh('kiosk_front_rack_rail', makeRoundedBox(L.kioskW * 0.44, 0.022 * S, 0.022 * S, 0.006 * S, 1, 2.6), matBrass);
  rackRail.position.set(L.kioskW * 0.24, L.plinthH + 0.31 * S, L.kioskD * 0.5 + 0.155 * S);
  animGroup.add(rackBase, rackRail);

  const frontMagGeo = makeRoundedBox(0.15 * S, 0.23 * S, 0.024 * S, 0.006 * S, 1, 2.6);
  for (let m = 0; m < 3; m++) {
    const fx = L.kioskW * 0.24 + (m - 1) * 0.19 * S;
    const fMag = makeMesh(`kiosk_front_mag_${m + 1}`, frontMagGeo, magMats[m % magMats.length]);
    fMag.position.set(fx, L.plinthH + 0.31 * S, L.kioskD * 0.5 + 0.095 * S);
    fMag.rotation.set(-0.18, (rand() - 0.5) * 0.08, (rand() - 0.5) * 0.05);
    animGroup.add(fMag);
  }
  frontMagGeo.dispose();

  // Asymmetric Left (+X) Side Lantern & Side Postcard Rack on Right (-X)
  const sideLanternX = L.kioskW * 0.5 + 0.18 * S;
  const sideLanternY = L.windowTopY - 0.10 * S;
  makeStrutBetween('kiosk_lantern_arm', [L.kioskW * 0.5 - 0.02 * S, sideLanternY + 0.12 * S, 0.14 * S], [sideLanternX, sideLanternY + 0.12 * S, 0.14 * S], 0.014 * S, matIron, { parent: animGroup });
  makeStrutBetween('kiosk_lantern_brace', [L.kioskW * 0.5 - 0.02 * S, sideLanternY - 0.04 * S, 0.14 * S], [sideLanternX - 0.04 * S, sideLanternY + 0.12 * S, 0.14 * S], 0.010 * S, matIron, { parent: animGroup });
  const lanternCap = makeMesh('kiosk_side_lantern_cap', makeLatheProfile([[0, 0.08 * S], [0.09 * S, 0.02 * S], [0.08 * S, 0], [0, 0]], 10), matBrass);
  lanternCap.position.set(sideLanternX, sideLanternY + 0.03 * S, 0.14 * S);
  const lanternGlass = makeMesh('kiosk_side_lantern_glass', makeRoundedBox(0.11 * S, 0.13 * S, 0.11 * S, 0.025 * S, 2, 2.3), matGlass, false);
  lanternGlass.position.set(sideLanternX, sideLanternY - 0.035 * S, 0.14 * S);
  const lanternCore = makeMesh('kiosk_side_lantern_core', new THREE.SphereGeometry(0.032 * S, 8, 6), matGlow, false);
  lanternCore.position.set(sideLanternX, sideLanternY - 0.035 * S, 0.14 * S);
  animGroup.add(lanternCap, lanternGlass, lanternCore);

  const sideRackX = -L.kioskW * 0.5 - 0.065 * S;
  const sideRackFrame = makeMesh('kiosk_side_rack_frame', makeRecessedPanel(0.08 * S, 0.72 * S, 0.58 * S, 0.032 * S, 0.045 * S, 0.008 * S, { upAxis: '-x' }), matIron);
  sideRackFrame.position.set(sideRackX, L.counterY + 0.34 * S, 0.04 * S);
  animGroup.add(sideRackFrame);

  // 7. Rear Service Panel, Louvered Vent & Conduit Meter (Back 3/4 Polish)
  const rearDoor = markNamedPart(makeMesh('kiosk_rear_service_panel', makeRecessedPanel(0.68 * S, 1.38 * S, 0.045 * S, 0.055 * S, 0.022 * S, 0.008 * S, { upAxis: '-z' }), matBody));
  rearDoor.position.set(-L.kioskW * 0.16, L.plinthH + 0.76 * S, -L.kioskD * 0.5 - 0.012 * S);
  const rearHandle = makeMesh('kiosk_rear_door_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.13 * S, 0.032 * S, 0.006 * S, 1, 2.6)), matBrass);
  rearHandle.position.set(-L.kioskW * 0.16 + 0.24 * S, L.plinthH + 0.84 * S, -L.kioskD * 0.5 - 0.042 * S);
  const rearVent = makeMesh('kiosk_rear_vent', makeRecessedPanel(0.38 * S, 0.28 * S, 0.038 * S, 0.028 * S, 0.020 * S, 0.006 * S, { upAxis: '-z' }), matIron);
  rearVent.position.set(L.kioskW * 0.26, L.plinthH + 1.18 * S, -L.kioskD * 0.5 - 0.010 * S);
  const rearMeter = makeMesh('kiosk_rear_meter', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.30 * S, 0.08 * S, 0.012 * S, 2, 2.5)), matIron);
  rearMeter.position.set(L.kioskW * 0.26, L.plinthH + 0.62 * S, -L.kioskD * 0.5 - 0.035 * S);
  animGroup.add(rearDoor, rearHandle, rearVent, rearMeter);
  makeStrutBetween('kiosk_rear_conduit', [L.kioskW * 0.26, L.plinthH + 0.76 * S, -L.kioskD * 0.5 - 0.035 * S], [L.kioskW * 0.26, L.plinthH + 1.05 * S, -L.kioskD * 0.5 - 0.035 * S], 0.014 * S, matBrass, { parent: animGroup });

  // 8. Chunky Flared Roof & Striped Front Awning Valance
  const cornice = makeMesh('kiosk_cornice', bakeConvexEdgeHighlight(makeRoundedBox(L.kioskW + 0.12 * S, 0.085 * S, L.kioskD + 0.12 * S, 0.014 * S, 2, L.smoothness)), matIron);
  cornice.position.set(0, L.roofBaseY - 0.02 * S, 0);
  animGroup.add(cornice);

  const roofGeo = makeFlaredRoof(L.kioskW + 0.34 * S, L.roofPitchH, L.kioskD + 0.36 * S, L.roofThick, 0.035 * S, { ridgeAxis: 'x' });
  const roofMesh = markNamedPart(makeMesh('kiosk_roof', roofGeo, matIron));
  roofMesh.position.set(0, L.roofBaseY + 0.02 * S, 0);
  animGroup.add(roofMesh);
  roofGeo.dispose();

  const stripeCount = Math.max(5, Math.round(L.kioskW / (0.26 * S)));
  const stripeW = (L.kioskW + 0.18 * S) / stripeCount;
  const valanceGeo = makeRoundedBox(stripeW - 0.008 * S, 0.11 * S, 0.028 * S, 0.009 * S, 1, 2.4);
  for (let i = 0; i < stripeCount; i++) {
    const sx = -((stripeCount - 1) * 0.5) * stripeW + i * stripeW;
    const stripe = makeMesh(`kiosk_awning_valance_${i + 1}`, valanceGeo, i % 2 === 0 ? matAwning : matCream);
    stripe.position.set(sx, L.roofBaseY - 0.055 * S, L.kioskD * 0.5 + 0.12 * S);
    animGroup.add(stripe);
  }
  valanceGeo.dispose();

  // 9. Optional Illuminated Rooftop Marquee Sign & Coin-Op Side Dispenser Box
  let signFrame = null;
  if (hasRoofSign) {
    const signY = L.roofTopY + L.signH * 0.5 + 0.09 * S;
    for (const sgn of [-1, 1]) {
      const px = sgn * (L.signW * 0.36);
      makeStrutBetween(`kiosk_sign_strut_${sgn > 0 ? 'l' : 'r'}`, [px, L.roofTopY - 0.06 * S, 0.06 * S], [px, signY - L.signH * 0.42, 0.06 * S], 0.020 * S, matIron, { parent: animGroup });
    }
    signFrame = markNamedPart(makeMesh('kiosk_roof_sign', bakeConvexEdgeHighlight(makeRoundedBox(L.signW, L.signH, L.signD, 0.018 * S, 2, L.smoothness)), matIron));
    signFrame.position.set(0, signY, 0.06 * S);
    animGroup.add(signFrame);

    mountSurfaceDecal('kiosk_roof_sign_front', signFrame, matSignFront, [L.signW - 0.06 * S, L.signH - 0.05 * S], {
      face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('kiosk_roof_sign_rear', signFrame, matSignRear, [L.signW - 0.08 * S, L.signH - 0.07 * S], {
      face: '-z', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Side Coin-Op Newspaper Dispenser Box on +X side of plinth
    const boxX = L.kioskW * 0.5 + 0.24 * S;
    const dispBody = markNamedPart(makeMesh('kiosk_dispenser_box', bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.78 * S, 0.36 * S, 0.018 * S, 2, L.smoothness)), matAwning));
    dispBody.position.set(boxX, 0.39 * S, 0.14 * S);
    const dispWindow = makeMesh('kiosk_dispenser_glass', makeRoundedBox(0.24 * S, 0.28 * S, 0.018 * S, 0.006 * S, 1, 2.5), matGlass, false);
    dispWindow.position.set(boxX, 0.54 * S, 0.14 * S + 0.18 * S);
    const dispPaper = makeMesh('kiosk_dispenser_paper', makeRoundedBox(0.20 * S, 0.22 * S, 0.022 * S, 0.005 * S, 1, 2.6), matPaper);
    dispPaper.position.set(boxX, 0.53 * S, 0.14 * S + 0.155 * S);
    const dispHandle = makeMesh('kiosk_dispenser_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.024 * S, 0.026 * S, 0.006 * S, 1, 2.6)), matBrass);
    dispHandle.position.set(boxX, 0.37 * S, 0.14 * S + 0.19 * S);
    animGroup.add(dispBody, dispWindow, dispPaper, dispHandle);
  }

  // 10. Sockets & Analytical Colliders
  addSocket('tabletop_center', animGroup, [0, L.counterY, L.kioskD * 0.5 + 0.02 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.counterY, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, hasRoofSign ? L.roofTopY + L.signH + 0.09 * S : L.roofTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });
  addSocket('slot_1', drawerOff, [0, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider(animGroup, { name: 'col_kiosk_main', type: 'box', parentNode: animGroup, layer: 'prop' });
  if (signFrame) {
    addAutoCollider(signFrame, { name: 'col_kiosk_sign', type: 'box', parentNode: animGroup, layer: 'prop' });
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