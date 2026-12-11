// Asset: museum_leaflet_stand | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'museum_leaflet_stand',
  name: 'Museum Leaflet Stand',
  pack: 'museum_gallery',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.48,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'information_display', 'brochure_dispenser', 'customizable_colorway'],
  sceneTags: ['museum', 'gallery', 'leaflet', 'brochure', 'stand', 'display', 'signage', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top crown of the stand frame for a directional sign or clip-on gallery marker',
    slot_1: 'Upper leaflet pocket slot for featured exhibition guides or museum maps',
    slot_2: 'Lower leaflet pocket slot for event schedules or audio-tour cards'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_mahogany',
      options: ['royal_mahogany', 'gallery_ivory', 'obsidian_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    widthSpan: {
      type: 'number',
      group: 'proportion',
      default: 0.58,
      min: 0.46,
      max: 0.78,
      step: 0.04
    },
    pocketTiers: {
      type: 'number',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasHeaderSign: {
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
      min: 0.85,
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Mahogany Stand',
      values: { colorway: 'royal_mahogany', accentColor: '', widthSpan: 0.58, pocketTiers: 3, hasHeaderSign: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Two-Tier Rack',
      values: { colorway: 'gallery_ivory', accentColor: '', widthSpan: 0.46, pocketTiers: 2, hasHeaderSign: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Four-Tier Directory',
      values: { colorway: 'obsidian_brass', accentColor: '', widthSpan: 0.78, pocketTiers: 4, hasHeaderSign: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'After-Hours Lit Stand',
      values: { colorway: 'obsidian_brass', accentColor: '#FF9E2C', widthSpan: 0.62, pocketTiers: 3, hasHeaderSign: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Wide Minimalist Rack',
      values: { colorway: 'gallery_ivory', accentColor: '#2F6FD6', widthSpan: 0.74, pocketTiers: 2, hasHeaderSign: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'museum_velvet_stanchion',
    'gallery_glass_vitrine',
    'museum_audio_guide_dock',
    'gallery_bench_tufted'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    makeGroup, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
    makeLatheProfile, makeTaperedTube, makeStrutBetween,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal, mountOnBounds,
    inferSpatialPropRoleProfile, registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_mahogany', 'gallery_ivory', 'obsidian_brass'], 'royal_mahogany');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const widthSpan = clamp(options.widthSpan, 0.46, 0.78, 0.58);
  const pocketTiers = clampInt(options.pocketTiers, 2, 4, 3);
  const hasHeaderSign = options.hasHeaderSign !== undefined ? Boolean(options.hasHeaderSign) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.20, 1.0);

  setAppliedOptions({
    colorway, accentColor, widthSpan, pocketTiers, hasHeaderSign, nightMode, scale: S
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
    royal_mahogany: {
      wood: '#6D3D28', trim: '#D4A24C', dark: '#363234', velvet: '#5A2230',
      paperA: '#F6EFE2', paperB: '#2F6FD6', paperC: '#C85A3F', glow: '#FF9E2C'
    },
    gallery_ivory: {
      wood: '#D9CFC0', trim: '#B8C4D0', dark: '#474E59', velvet: '#2E4B68',
      paperA: '#FFF8EC', paperB: '#3B8C5A', paperC: '#C93B4B', glow: '#FFF0B8'
    },
    obsidian_brass: {
      wood: '#2E333C', trim: '#D8A84E', dark: '#1F2329', velvet: '#244A3C',
      paperA: '#F2ECE0', paperB: '#C93B4B', paperC: '#2F6FD6', glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_mahogany;
  const glowHex = resolveHex(accentColor, pal.glow);

  const cols = widthSpan >= 0.64 ? 3 : 2;
  const standW = widthSpan * S;
  const baseW = standW + 0.14 * S;
  const baseD = 0.44 * S;
  const footH = 0.022 * S;
  const plinthH = 0.068 * S;
  const collarH = 0.022 * S;
  const plinthTopY = footH + plinthH + collarH;
  const tiltRad = 0.19;
  const tierPitch = 0.21 * S;
  const backboardW = standW - 0.056 * S;
  const backboardH = (pocketTiers * 0.21 + 0.12) * S;
  const rackStartY = 0.30 * S;
  const uprightH = rackStartY + backboardH + 0.04 * S;
  const uprightW = 0.036 * S;
  const uprightD = 0.048 * S;
  const backboardD = 0.036 * S;
  const pocketD = 0.058 * S;
  const pocketLipH = 0.094 * S;
  const headerH = 0.22 * S;
  const headerD = 0.038 * S;

  const L = strictLayout({
    S, cols, standW, baseW, baseD, footH, plinthH, collarH, plinthTopY,
    tiltRad, tierPitch, backboardW, backboardH, rackStartY,
    uprightH, uprightW, uprightD, backboardD, pocketD, pocketLipH, headerH, headerD,
    pocketTiers, hasHeaderSign
  });

  const smoothVal = roleProfile.smoothness || 2.4;
  const matWood = makeMat('mat_stand_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.03,
    microTexture: true, microKind: 'wood', weathering: roleProfile.weatheringPreset || 'subtle'
  });
  const matBrass = makeMat('mat_stand_brass', 'metal_hardware', {
    color: pal.trim, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matDark = makeMat('mat_stand_dark', 'secondary_trim', {
    color: pal.dark, roughness: 0.44, metalness: 0.46, hdrMetalness: 0.80
  });
  const matVelvet = makeMat('mat_stand_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.0,
    microTexture: true, microKind: 'cloth_fold'
  });
  const matAcrylic = makeMat('mat_stand_acrylic', 'glass_clear', {
    color: '#D4EEFA', roughness: 0.10, metalness: 0.08,
    transparent: true, opacity: 0.40, depthWrite: false, side: THREE.FrontSide
  });
  const matPaperA = makeMat('mat_leaflet_a', 'primary_surface', {
    color: pal.paperA, roughness: 0.48, metalness: 0.02
  });
  const matPaperB = makeMat('mat_leaflet_b', 'primary_surface', {
    color: pal.paperB, roughness: 0.46, metalness: 0.02
  });
  const matPaperC = makeMat('mat_leaflet_c', 'primary_surface', {
    color: pal.paperC, roughness: 0.46, metalness: 0.02
  });
  const matLight = makeMat('mat_stand_light', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matPlaqueDecal = makeCanvasDecal('mat_stand_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A2118';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F3DFA8';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('VISITOR GUIDE', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 96, roughness: 0.28, metalness: 0.45 });

  const matHeaderDecal = makeCanvasDecal('mat_stand_header_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#1E2530';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.strokeStyle = '#8F7340';
    ctx2d.lineWidth = 2;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, 58, 12, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 46px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('GALLERY GUIDE', w * 0.5, h * 0.52, w - 76);
    ctx2d.fillStyle = '#D9C498';
    ctx2d.font = '600 22px sans-serif';
    ctx2d.fillText('MAPS · EXHIBITIONS · TOURS', w * 0.5, h * 0.78, w - 84);
  }, { width: 512, height: 256, roughness: 0.36, metalness: 0.12 });

  const matLeafletDecal = makeCanvasDecal('mat_stand_leaflet_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FAF5EB';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#2B4C7E';
    ctx2d.fillRect(14, 14, w - 28, h * 0.42);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.25, 34, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#232830';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MUSEUM', w * 0.5, h * 0.60, w - 36);
    ctx2d.fillStyle = '#6D3D28';
    ctx2d.font = '600 18px sans-serif';
    ctx2d.fillText('FLOOR MAP', w * 0.5, h * 0.72, w - 36);
    ctx2d.fillStyle = '#C9B99F';
    ctx2d.fillRect(36, h * 0.81, w - 72, 6);
    ctx2d.fillRect(52, h * 0.87, w - 104, 6);
  }, { width: 256, height: 384, roughness: 0.44, metalness: 0.04 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_mahogany;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_stand_wood) matByName.mat_stand_wood.color.set(p.wood);
    if (matByName.mat_stand_brass) matByName.mat_stand_brass.color.set(p.trim);
    if (matByName.mat_stand_dark) matByName.mat_stand_dark.color.set(p.dark);
    if (matByName.mat_stand_velvet) matByName.mat_stand_velvet.color.set(p.velvet);
    if (matByName.mat_leaflet_a) matByName.mat_leaflet_a.color.set(p.paperA);
    if (matByName.mat_leaflet_b) matByName.mat_leaflet_b.color.set(p.paperB);
    if (matByName.mat_leaflet_c) matByName.mat_leaflet_c.color.set(p.paperC);
    if (matByName.mat_stand_light) {
      matByName.mat_stand_light.color.set(g);
      setDayEmissive(matByName.mat_stand_light, g, 0.18);
      setNightEmissive(matByName.mat_stand_light, g, 1.55);
    }
  });

  const plinthGroup = markNamedPart(makeGroup('stand_plinth_group'));
  animGroup.add(plinthGroup);

  const rFoot = 0.024 * S;
  const footGeo = makeLatheProfile([
    [0, 0], [rFoot, 0], [rFoot * 1.06, L.footH * 0.42],
    [rFoot * 0.82, L.footH], [0, L.footH]
  ], 10);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const foot = makeMesh(`stand_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matDark);
      foot.position.set(sx * (L.baseW * 0.5 - 0.055 * S), 0, sz * (L.baseD * 0.5 - 0.055 * S));
      plinthGroup.add(foot);
    }
  }
  footGeo.dispose();

  const plinthGeo = makeRoundedBox(L.baseW, L.plinthH, L.baseD, 0.016 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.96
  });
  const plinthMesh = markNamedPart(makeMesh('stand_base_plinth', plinthGeo, matWood));
  plinthMesh.position.set(0, L.footH + L.plinthH * 0.5 - 0.004 * S, 0);
  plinthGroup.add(plinthMesh);
  plinthGeo.dispose();

  const collarGeo = bakeConvexEdgeHighlight(makeRoundedBox(
    L.baseW - 0.048 * S, L.collarH, L.baseD - 0.048 * S, 0.008 * S, { segments: 2, smoothness: 2.5 }
  ));
  const collarMesh = markNamedPart(makeMesh('stand_base_collar', collarGeo, matBrass));
  collarMesh.position.set(0, L.footH + L.plinthH + L.collarH * 0.5 - 0.008 * S, 0);
  plinthGroup.add(collarMesh);
  collarGeo.dispose();

  const plaqueFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.044 * S, 0.012 * S, 0.004 * S, 1, 2.6));
  const plaqueFrame = markNamedPart(makeMesh('stand_base_plaque', plaqueFrameGeo, matBrass));
  mountOnBounds(plaqueFrame, plinthMesh, '+z', 0.002 * S, [0, 0.004 * S, 0], plinthGroup);
  mountSurfaceDecal('stand_plaque_text', plaqueFrame, matPlaqueDecal, [0.16 * S, 0.034 * S], {
    face: '+z', surfaceOffset: 0.003 * S, parent: plinthGroup
  });
  plaqueFrameGeo.dispose();

  const rackGroup = markNamedPart(makeGroup('stand_rack_assembly'));
  const rackOriginY = L.plinthTopY - 0.016 * S;
  const rackOriginZ = 0.03 * S;
  rackGroup.position.set(0, rackOriginY, rackOriginZ);
  rackGroup.rotation.x = -L.tiltRad;
  animGroup.add(rackGroup);

  const uprightGeo = makeRoundedBox(L.uprightW, L.uprightH, L.uprightD, 0.009 * S, { segments: 2, smoothness: smoothVal });
  const bootGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.uprightW + 0.018 * S, 0.055 * S, L.uprightD + 0.022 * S, 0.008 * S, 1, 2.5));
  const rCap = 0.020 * S;
  const finialGeo = makeLatheProfile([
    [0, 0], [rCap, 0], [rCap * 0.85, 0.016 * S], [rCap * 0.55, 0.034 * S], [0, 0.044 * S]
  ], 10);

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const ux = sgn * (L.standW * 0.5 - L.uprightW * 0.5);
    const upright = markNamedPart(makeMesh(`stand_upright_${tag}`, uprightGeo, matWood));
    upright.position.set(ux, L.uprightH * 0.5, 0);
    rackGroup.add(upright);

    const boot = makeMesh(`stand_upright_boot_${tag}`, bootGeo, matBrass);
    boot.position.set(ux, 0.028 * S, 0);
    rackGroup.add(boot);

    if (!L.hasHeaderSign) {
      const finial = makeMesh(`stand_upright_finial_${tag}`, finialGeo, matBrass);
      finial.position.set(ux, L.uprightH - 0.004 * S, 0);
      rackGroup.add(finial);
    }

    const topWorldY = rackOriginY + (L.uprightH * 0.72) * Math.cos(L.tiltRad);
    const topWorldZ = rackOriginZ - (L.uprightH * 0.72) * Math.sin(L.tiltRad) - L.uprightD * 0.35;
    makeStrutBetween(
      `stand_rear_strut_${tag}`,
      [ux, L.plinthTopY - 0.012 * S, -L.baseD * 0.36],
      [ux, topWorldY, topWorldZ],
      0.011 * S,
      matDark,
      { parent: animGroup, embed: 0.018 * S }
    );
  }
  uprightGeo.dispose();
  bootGeo.dispose();
  finialGeo.dispose();

  const lowerRailGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.backboardW + 0.02 * S, 0.032 * S, 0.030 * S, 0.006 * S, 1, 2.5));
  const lowerRail = makeMesh('stand_lower_crossbar', lowerRailGeo, matBrass);
  lowerRail.position.set(0, L.rackStartY * 0.48, 0);
  rackGroup.add(lowerRail);
  lowerRailGeo.dispose();

  const boardCenterY = L.rackStartY + L.backboardH * 0.5;
  const backboardGeo = makeRecessedPanel(
    L.backboardW, L.backboardH, L.backboardD, 0.026 * S, 0.014 * S, 0.006 * S, { upAxis: '+z' }
  );
  const backboard = markNamedPart(makeMesh('stand_backboard', backboardGeo, matWood));
  backboard.position.set(0, boardCenterY, 0);
  rackGroup.add(backboard);
  backboardGeo.dispose();

  const velvetGeo = makeRoundedBox(L.backboardW - 0.056 * S, L.backboardH - 0.056 * S, 0.010 * S, 0.004 * S, 1, 2.5);
  const velvetBacking = markNamedPart(makeMesh('stand_velvet_backing', velvetGeo, matVelvet));
  velvetBacking.position.set(0, boardCenterY, 0.006 * S);
  rackGroup.add(velvetBacking);
  velvetGeo.dispose();

  const rearPanelGeo = makeRecessedPanel(
    L.backboardW - 0.06 * S, L.backboardH - 0.08 * S, 0.016 * S, 0.022 * S, 0.008 * S, 0.004 * S, { upAxis: '-z' }
  );
  const rearPanel = markNamedPart(makeMesh('stand_rear_service_panel', rearPanelGeo, matDark));
  rearPanel.position.set(0, boardCenterY, -L.backboardD * 0.5 - 0.006 * S);
  rackGroup.add(rearPanel);
  rearPanelGeo.dispose();

  const spineGeo = makeRoundedBox(0.024 * S, L.uprightH * 0.62, 0.018 * S, 0.005 * S, 1, 2.6);
  const rearSpine = makeMesh('stand_rear_cable_channel', spineGeo, matBrass);
  rearSpine.position.set(0, L.uprightH * 0.34, -L.backboardD * 0.5 - 0.016 * S);
  rackGroup.add(rearSpine);
  spineGeo.dispose();

  const shelfW = L.backboardW - 0.036 * S;
  const shelfGeo = makeRoundedBox(shelfW, 0.018 * S, L.pocketD, 0.005 * S, 1, 2.6);
  const lipGeo = makeRoundedBox(shelfW - 0.008 * S, L.pocketLipH, 0.008 * S, 0.003 * S, 1, 2.6);
  const bracketGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.064 * S, L.pocketD + 0.008 * S, 0.004 * S, 1, 2.6));
  const dividerGeo = makeRoundedBox(0.009 * S, L.pocketLipH + 0.03 * S, L.pocketD - 0.008 * S, 0.003 * S, 1, 2.6);
  const pinGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);

  const colW = (shelfW - 0.024 * S) / L.cols;
  const leafletW = colW * 0.78;
  const leafletH = 0.168 * S;
  const leafletThick = 0.008 * S;
  const leafletGeo = makeRoundedBox(leafletW, leafletH, leafletThick, 0.0025 * S, 1, 2.6);
  const paperMats = [matPaperA, matPaperB, matPaperC];

  let topSlotY = boardCenterY;
  let botSlotY = boardCenterY;

  for (let t = 0; t < L.pocketTiers; t++) {
    const shelfY = L.rackStartY + 0.075 * S + t * L.tierPitch;
    if (t === L.pocketTiers - 1) topSlotY = shelfY + 0.06 * S;
    if (t === 0) botSlotY = shelfY + 0.06 * S;

    const shelf = markNamedPart(makeMesh(`stand_shelf_tier_${t + 1}`, shelfGeo, matWood));
    shelf.position.set(0, shelfY, L.backboardD * 0.5 + L.pocketD * 0.5 - 0.008 * S);
    rackGroup.add(shelf);

    const lip = markNamedPart(makeMesh(`stand_acrylic_lip_${t + 1}`, lipGeo, matAcrylic, false));
    lip.position.set(0, shelfY + L.pocketLipH * 0.5 + 0.006 * S, L.backboardD * 0.5 + L.pocketD - 0.012 * S);
    rackGroup.add(lip);

    for (const sx of [-1, 1]) {
      const brk = makeMesh(`stand_shelf_bracket_${t + 1}_${sx > 0 ? 'l' : 'r'}`, bracketGeo, matBrass);
      brk.position.set(sx * (shelfW * 0.5 + 0.004 * S), shelfY + 0.024 * S, L.backboardD * 0.5 + L.pocketD * 0.5 - 0.010 * S);
      rackGroup.add(brk);

      const pin = makeMesh(`stand_lip_pin_${t + 1}_${sx > 0 ? 'l' : 'r'}`, pinGeo, matBrass);
      pin.position.set(sx * (shelfW * 0.5 - 0.012 * S), shelfY + L.pocketLipH * 0.62, L.backboardD * 0.5 + L.pocketD - 0.004 * S);
      rackGroup.add(pin);
    }

    for (let d = 1; d < L.cols; d++) {
      const dx = -shelfW * 0.5 + 0.012 * S + d * colW;
      const div = makeMesh(`stand_divider_${t + 1}_${d}`, dividerGeo, matBrass);
      div.position.set(dx, shelfY + (L.pocketLipH + 0.03 * S) * 0.5 + 0.004 * S, L.backboardD * 0.5 + L.pocketD * 0.5 - 0.010 * S);
      rackGroup.add(div);
    }

    for (let c = 0; c < L.cols; c++) {
      const cx = -shelfW * 0.5 + 0.012 * S + (c + 0.5) * colW;
      const pMat = paperMats[(t + c) % paperMats.length];
      const backStack = makeMesh(`stand_leaflet_back_${t + 1}_${c + 1}`, leafletGeo, matPaperA);
      backStack.position.set(cx - 0.003 * S, shelfY + leafletH * 0.5 + 0.010 * S, L.backboardD * 0.5 + 0.014 * S);
      backStack.rotation.z = (rand() - 0.5) * 0.04;
      rackGroup.add(backStack);

      const frontLeaflet = makeMesh(`stand_leaflet_front_${t + 1}_${c + 1}`, leafletGeo, pMat);
      frontLeaflet.position.set(cx + 0.002 * S, shelfY + leafletH * 0.5 + 0.010 * S, L.backboardD * 0.5 + 0.028 * S);
      frontLeaflet.rotation.z = (rand() - 0.5) * 0.05;
      rackGroup.add(frontLeaflet);

      if ((t + c) % 2 === 0) {
        mountSurfaceDecal(`stand_leaflet_cover_${t + 1}_${c + 1}`, frontLeaflet, matLeafletDecal, [leafletW * 0.90, leafletH * 0.90], {
          face: '+z', surfaceOffset: 0.003 * S, parent: frontLeaflet
        });
      }
    }
  }
  shelfGeo.dispose();
  lipGeo.dispose();
  bracketGeo.dispose();
  dividerGeo.dispose();
  pinGeo.dispose();
  leafletGeo.dispose();

  let topCrownLocalY = L.uprightH;

  if (L.hasHeaderSign) {
    const headerY = L.uprightH + L.headerH * 0.5 - 0.012 * S;
    topCrownLocalY = headerY + L.headerH * 0.5;

    const headerFrameGeo = makeRecessedPanel(
      L.standW + 0.02 * S, L.headerH, L.headerD, 0.022 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' }
    );
    const headerFrame = markNamedPart(makeMesh('stand_header_frame', headerFrameGeo, matWood));
    headerFrame.position.set(0, headerY, 0);
    rackGroup.add(headerFrame);
    headerFrameGeo.dispose();

    const headerTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.standW + 0.036 * S, 0.018 * S, L.headerD + 0.010 * S, 0.005 * S, 1, 2.5));
    const headerTopTrim = makeMesh('stand_header_crown', headerTrimGeo, matBrass);
    headerTopTrim.position.set(0, topCrownLocalY + 0.004 * S, 0);
    rackGroup.add(headerTopTrim);
    headerTrimGeo.dispose();

    mountSurfaceDecal('stand_header_sign_art', headerFrame, matHeaderDecal, [L.standW - 0.044 * S, L.headerH - 0.048 * S], {
      face: '+z', insideRecess: true, recessDepth: 0.010 * S, surfaceOffset: 0.003 * S, parent: rackGroup
    });

    const lampHoodW = L.standW * 0.54;
    const lampHoodGeo = bakeConvexEdgeHighlight(makeRoundedBox(lampHoodW, 0.024 * S, 0.042 * S, 0.008 * S, 2, 2.4));
    const lampHood = markNamedPart(makeMesh('stand_gallery_lamp_hood', lampHoodGeo, matBrass));
    lampHood.position.set(0, topCrownLocalY + 0.036 * S, 0.115 * S);
    lampHood.rotation.x = 0.28;
    rackGroup.add(lampHood);
    lampHoodGeo.dispose();

    const bulbStripGeo = makeRoundedBox(lampHoodW - 0.028 * S, 0.010 * S, 0.020 * S, 0.003 * S, 1, 2.6);
    const bulbStrip = markNamedPart(makeMesh('stand_gallery_lamp_bulb', bulbStripGeo, matLight, false));
    bulbStrip.position.set(0, topCrownLocalY + 0.024 * S, 0.112 * S);
    bulbStrip.rotation.x = 0.28;
    rackGroup.add(bulbStrip);
    bulbStripGeo.dispose();

    for (const sx of [-1, 1]) {
      const armGeo = makeTaperedTube([
        [sx * lampHoodW * 0.32, topCrownLocalY + 0.002 * S, -0.004 * S],
        [sx * lampHoodW * 0.32, topCrownLocalY + 0.048 * S, 0.045 * S],
        [sx * lampHoodW * 0.32, topCrownLocalY + 0.040 * S, 0.105 * S]
      ], 0.007 * S, 8, 8);
      const armMesh = makeMesh(`stand_lamp_arm_${sx > 0 ? 'l' : 'r'}`, armGeo, matBrass);
      rackGroup.add(armMesh);
      armGeo.dispose();
    }
  }

  addSocket('top_stack', rackGroup, [0, topCrownLocalY + 0.014 * S, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', rackGroup, [0, topSlotY, L.backboardD * 0.5 + L.pocketD * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'tome', 'prop_small']
  });
  addSocket('slot_2', rackGroup, [0, botSlotY, L.backboardD * 0.5 + L.pocketD * 0.5], [0, 0, 0], {
    accepts: ['pickup', 'tome', 'prop_small']
  });

  addAutoCollider(plinthGroup, {
    name: 'col_stand_plinth',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(rackGroup, {
    name: 'col_stand_body',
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