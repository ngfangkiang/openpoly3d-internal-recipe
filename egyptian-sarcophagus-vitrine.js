// Asset: egyptian_sarcophagus_vitrine | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
// Archetype: ergonomic_furniture | Rig: hinge_mechanism | Pivot: bottom-center (bottom-only)
// Climate-controlled museum vitrine housing a gilded Egyptian royal sarcophagus with articulated glass hood, desiccant drawer, and rear HVAC doors.

export const meta = {
  id: 'egyptian_sarcophagus_vitrine',
  name: 'Climate-Controlled Egyptian Sarcophagus Vitrine',
  pack: 'museum_gallery',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: [
    'placeable_floor',
    'openable_container',
    'museum_display',
    'climate_controlled',
    'customizable_colorway'
  ],
  sceneTags: ['museum', 'gallery', 'vitrine', 'egypt', 'sarcophagus', 'display_case', 'climate_control'],
  region: ['ancient_egypt'],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Center of the velvet artifact cradle inside the vitrine for relics or status VFX',
    tabletop_center: 'Top center of the glass canopy crown for gallery sensors or small signage',
    slot_1: 'Inside the front silica-gel desiccant service drawer for cartridge pickups'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_mahogany',
      options: ['royal_mahogany', 'sandstone_gallery', 'obsidian_vault']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    vitrineWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.80,
      min: 1.45,
      max: 2.20,
      step: 0.15
    },
    hasClimateTower: {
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
      max: 1.20,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Gallery Vitrine',
      values: { colorway: 'royal_mahogany', accentColor: '', vitrineWidth: 1.80, hasClimateTower: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Reliquary Case',
      values: { colorway: 'sandstone_gallery', accentColor: '', vitrineWidth: 1.45, hasClimateTower: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Pharaoh Exhibition',
      values: { colorway: 'obsidian_vault', accentColor: '', vitrineWidth: 2.20, hasClimateTower: true, openAmount: 0.6, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'After-Hours Security Mode',
      values: { colorway: 'obsidian_vault', accentColor: '#00E5FF', vitrineWidth: 1.90, hasClimateTower: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Minimalist Gallery Plinth',
      values: { colorway: 'sandstone_gallery', accentColor: '#FF9E2C', vitrineWidth: 1.65, hasClimateTower: false, openAmount: 0.2, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'museum_velvet_stanchion',
    'egyptian_canopic_pedestal',
    'gallery_audio_guide_kiosk',
    'curator_conservation_cart'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeGroup, mountPivotAtLocal, makeOffsetGroup,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeSmoothBlob, makeStrutBetween,
    buildTelescopingPiston, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_mahogany', 'sandstone_gallery', 'obsidian_vault'], 'royal_mahogany');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const vitrineWidth = clamp(options.vitrineWidth, 1.45, 2.20, 1.80);
  const hasClimateTower = options.hasClimateTower !== undefined ? Boolean(options.hasClimateTower) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.20, 1.0);

  setAppliedOptions({ colorway, accentColor, vitrineWidth, hasClimateTower, openAmount, nightMode, scale: S });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: 'ergonomic_furniture', sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    royal_mahogany: {
      plinth: '#5E3424', plinthDark: '#3A2017', trim: '#D4A24C', steel: '#464E59',
      velvet: '#6E1E2B', sarcBase: '#E2C48A', sarcGold: '#E8B84A', lapis: '#1E4688',
      turquoise: '#2BA6A4', carnelian: '#B83A2D', glass: '#B8E4F8', glow: '#FFD07A', led: '#00E5FF'
    },
    sandstone_gallery: {
      plinth: '#C8B89E', plinthDark: '#8E806C', trim: '#C99A48', steel: '#5B6470',
      velvet: '#23426B', sarcBase: '#DFBE82', sarcGold: '#EAB949', lapis: '#1A3E7A',
      turquoise: '#289C9A', carnelian: '#B63E30', glass: '#C6EAFA', glow: '#FFE19E', led: '#3FB950'
    },
    obsidian_vault: {
      plinth: '#2A2F38', plinthDark: '#1A1E24', trim: '#D8A94E', steel: '#5A6472',
      velvet: '#4A1D3D', sarcBase: '#DCC088', sarcGold: '#F0C04E', lapis: '#2252A0',
      turquoise: '#32B8B2', carnelian: '#C64034', glass: '#9FD8F4', glow: '#FFBE62', led: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_mahogany;
  const ledHex = resolveHex(accentColor, pal.led);
  const spotHex = resolveHex(accentColor, pal.glow);

  const baseW = vitrineWidth * S;
  const baseD = 0.94 * S;
  const kickH = 0.075 * S;
  const plinthBodyH = 0.745 * S;
  const plinthH = kickH + plinthBodyH;
  const deckH = 0.055 * S;
  const deckTopY = plinthH + deckH;
  const canopyW = baseW - 0.04 * S;
  const canopyD = baseD - 0.04 * S;
  const canopyH = 0.68 * S;
  const canopyHingeY = deckTopY;
  const canopyHingeZ = -canopyD * 0.5;
  const drawerW = Math.min(0.46 * S, baseW * 0.30);
  const drawerH = 0.16 * S;
  const drawerD = 0.38 * S;
  const drawerStroke = 0.24 * S;
  const sarcLen = Math.min(canopyW * 0.78, 1.44 * S);
  const sarcShoulderW = 0.44 * S;
  const sarcFootW = 0.24 * S;
  const sarcCrownW = 0.20 * S;
  const sarcTroughH = 0.15 * S;
  const sarcLidH = 0.12 * S;
  const towerW = 0.26 * S;
  const towerH = 0.72 * S;
  const towerD = 0.42 * S;
  const rTube = 0.032 * S;
  const rGauge = 0.056 * S;
  const rJar = 0.038 * S;
  const smoothVal = roleProfile.smoothness || 2.4;

  const L = strictLayout({
    S, baseW, baseD, kickH, plinthBodyH, plinthH, deckH, deckTopY,
    canopyW, canopyD, canopyH, canopyHingeY, canopyHingeZ,
    drawerW, drawerH, drawerD, drawerStroke,
    sarcLen, sarcShoulderW, sarcFootW, sarcCrownW, sarcTroughH, sarcLidH,
    towerW, towerH, towerD, rTube, rGauge, rJar, smoothVal, hasClimateTower
  });

  const matPlinth = makeMat('mat_vitrine_plinth', 'wood_natural', {
    color: pal.plinth, roughness: 0.72, metalness: 0.03,
    microKind: colorway === 'sandstone_gallery' ? 'stone' : 'wood'
  });
  const matPlinthDark = makeMat('mat_vitrine_plinth_dark', 'secondary_trim', {
    color: pal.plinthDark, roughness: 0.80, metalness: 0.04
  });
  const matBrass = makeMat('mat_vitrine_brass', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matSteel = makeMat('mat_vitrine_steel', 'metal_hardware', {
    color: pal.steel, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86, microKind: 'panel_lines'
  });
  const matVelvet = makeMat('mat_vitrine_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
  });
  const matSarcBase = makeMat('mat_sarc_limestone', 'stone_mineral', {
    color: pal.sarcBase, roughness: 0.76, metalness: 0.02, microKind: 'stone'
  });
  const matSarcGold = makeMat('mat_sarc_gold', 'metal_hardware', {
    color: pal.sarcGold, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLapis = makeMat('mat_sarc_lapis', 'primary_surface', {
    color: pal.lapis, roughness: 0.36, metalness: 0.12
  });
  const matTurquoise = makeMat('mat_sarc_turquoise', 'secondary_trim', {
    color: pal.turquoise, roughness: 0.34, metalness: 0.10
  });
  const matCarnelian = makeMat('mat_sarc_carnelian', 'secondary_trim', {
    color: pal.carnelian, roughness: 0.34, metalness: 0.10
  });
  const matGlass = makeMat('mat_vitrine_glass', 'glass_clear', {
    color: pal.glass, roughness: 0.08, metalness: 0.12,
    transparent: true, opacity: 0.24, depthWrite: false, side: THREE.FrontSide
  });
  const matSpotGlow = makeMat('mat_vitrine_spot_glow', 'emissive_core', {
    color: spotHex, roughness: 0.14, metalness: 0.08,
    emissive: spotHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: spotHex, dayEmissiveIntensity: 0.24,
    nightEmissive: spotHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matLedGlow = makeMat('mat_vitrine_led_glow', 'emissive_core', {
    color: ledHex, roughness: 0.12, metalness: 0.10,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.35,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });
  const matSilica = makeMat('mat_desiccant_beads', 'secondary_trim', {
    color: '#6CD4E8', roughness: 0.16, metalness: 0.06
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_mahogany;
    const lHex = rHex(applied.accentColor, p.led);
    const sHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_vitrine_plinth) matByName.mat_vitrine_plinth.color.set(p.plinth);
    if (matByName.mat_vitrine_plinth_dark) matByName.mat_vitrine_plinth_dark.color.set(p.plinthDark);
    if (matByName.mat_vitrine_brass) matByName.mat_vitrine_brass.color.set(p.trim);
    if (matByName.mat_vitrine_steel) matByName.mat_vitrine_steel.color.set(p.steel);
    if (matByName.mat_vitrine_velvet) matByName.mat_vitrine_velvet.color.set(p.velvet);
    if (matByName.mat_vitrine_glass) matByName.mat_vitrine_glass.color.set(p.glass);
    if (matByName.mat_vitrine_spot_glow) {
      matByName.mat_vitrine_spot_glow.color.set(sHex);
      setDayEmissive(matByName.mat_vitrine_spot_glow, sHex, 0.24);
      setNightEmissive(matByName.mat_vitrine_spot_glow, sHex, 1.55);
    }
    if (matByName.mat_vitrine_led_glow) {
      matByName.mat_vitrine_led_glow.color.set(lHex);
      setDayEmissive(matByName.mat_vitrine_led_glow, lHex, 0.35);
      setNightEmissive(matByName.mat_vitrine_led_glow, lHex, 1.45);
    }
    if (matByName.mat_climate_screen_decal) {
      setDayEmissive(matByName.mat_climate_screen_decal, lHex, 0.28);
      setNightEmissive(matByName.mat_climate_screen_decal, lHex, 1.15);
    }
  });

  // ---- 1. Plinth Base, Kickplate & Molded Cornice Deck ----
  const kickGeo = makeRoundedBox(L.baseW - 0.05 * S, L.kickH, L.baseD - 0.05 * S, 0.012 * S, 2, L.smoothVal);
  const kickMesh = markNamedPart(makeMesh('vitrine_kickplate', kickGeo, matPlinthDark));
  kickMesh.position.set(0, L.kickH * 0.5, 0);
  animGroup.add(kickMesh);
  kickGeo.dispose();

  const plinthGeo = makeRoundedBox(L.baseW, L.plinthBodyH, L.baseD, 0.018 * S, 2, L.smoothVal);
  const plinthMesh = markNamedPart(makeMesh('vitrine_plinth_body', plinthGeo, matPlinth));
  plinthMesh.position.set(0, L.kickH + L.plinthBodyH * 0.5, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.048 * S, L.deckH, L.baseD + 0.048 * S, 0.014 * S, 2, 2.6));
  const deckMesh = markNamedPart(makeMesh('vitrine_upper_deck', deckGeo, matPlinthDark));
  deckMesh.position.set(0, L.plinthH + L.deckH * 0.5, 0);
  animGroup.add(deckMesh);
  deckGeo.dispose();

  const deckTrimGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.baseW + 0.062 * S, 0.016 * S, L.baseD + 0.062 * S, 0.005 * S, 1, 2.8));
  const deckTrim = makeMesh('vitrine_deck_brass_trim', deckTrimGeo, matBrass);
  deckTrim.position.set(0, L.plinthH + 0.008 * S, 0);
  animGroup.add(deckTrim);
  deckTrimGeo.dispose();

  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, L.plinthBodyH - 0.02 * S, 0.044 * S, 0.008 * S, 1, 2.8));
  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const col = makeMesh(`plinth_corner_strip_${tag}`, cornerGeo, matBrass);
      col.position.set(sx * (L.baseW * 0.5 - 0.012 * S), L.kickH + L.plinthBodyH * 0.5, sz * (L.baseD * 0.5 - 0.012 * S));
      animGroup.add(col);
      for (const ry of [0.16, 0.84]) {
        const riv = makeMesh(`plinth_rivet_${tag}_${ry > 0.5 ? 't' : 'b'}`, rivetGeo, matBrass);
        riv.position.set(sx * (L.baseW * 0.5 - 0.010 * S), L.kickH + L.plinthBodyH * ry, sz * (L.baseD * 0.5 + 0.011 * S));
        animGroup.add(riv);
      }
    }
  }
  cornerGeo.dispose();
  rivetGeo.dispose();

  // ---- 2. Front Wainscoting, Museum Plaque, Telemetry Screen & Sliding Desiccant Drawer ----
  const sideWainW = (L.baseW - L.drawerW - 0.24 * S) * 0.5;
  const wainH = L.plinthBodyH * 0.52;
  const wainY = L.kickH + L.plinthBodyH * 0.40;
  const wainGeo = makeRecessedPanel(sideWainW, wainH, 0.032 * S, 0.036 * S, 0.018 * S, 0.006 * S, { upAxis: '+z' });
  for (const sx of [-1, 1]) {
    const wain = makeMesh(`plinth_wainscot_front_${sx > 0 ? 'l' : 'r'}`, wainGeo, matPlinth);
    wain.position.set(sx * (L.drawerW * 0.5 + sideWainW * 0.5 + 0.06 * S), wainY, L.baseD * 0.5 + 0.008 * S);
    animGroup.add(wain);
  }
  wainGeo.dispose();

  const plaqueW = Math.min(0.46 * S, L.baseW * 0.28);
  const plaqueH = 0.145 * S;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.022 * S, 0.006 * S, 2, 2.6));
  const plaqueMesh = markNamedPart(makeMesh('vitrine_museum_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, L.plinthH - 0.115 * S, L.baseD * 0.5 + 0.020 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matPlaqueDecal = makeCanvasDecal('mat_vitrine_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B2014';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2B454';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(12, 12, w - 24, h - 24);
    ctx2d.fillStyle = '#F7DF9C';
    ctx2d.font = 'bold 34px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('DYNASTY XVIII · ROYAL SARCOPHAGUS', w * 0.5, 76, w - 52);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = '24px sans-serif';
    ctx2d.fillText('THEBES · CIRCA 1330 BCE · MICRO-CLIMATE VAULT', w * 0.5, 134, w - 52);
    ctx2d.fillStyle = '#8FD3F4';
    ctx2d.font = 'bold 22px monospace';
    ctx2d.fillText('TARGET: 18.5 C  |  45% RH  |  UV < 10 uW/lm', w * 0.5, 194, w - 52);
  }, { width: 512, height: 256, roughness: 0.30, metalness: 0.35 });
  mountSurfaceDecal('vitrine_plaque_text', plaqueMesh, matPlaqueDecal, [plaqueW * 0.90, plaqueH * 0.84], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  const screenBezelW = 0.22 * S;
  const screenBezelH = 0.14 * S;
  const screenBezelGeo = makeRecessedPanel(screenBezelW, screenBezelH, 0.028 * S, 0.018 * S, 0.014 * S, 0.005 * S, { upAxis: '+z' });
  const screenBezel = markNamedPart(makeMesh('climate_telemetry_bezel', screenBezelGeo, matSteel));
  screenBezel.position.set(L.baseW * 0.5 - 0.20 * S, L.plinthH - 0.115 * S, L.baseD * 0.5 + 0.012 * S);
  animGroup.add(screenBezel);
  screenBezelGeo.dispose();

  const matScreenDecal = makeCanvasDecal('mat_climate_screen_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#0A1620';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#00E5FF';
    ctx2d.lineWidth = 4;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.font = 'bold 34px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('18.5 C', 24, 72, w - 48);
    ctx2d.fillStyle = '#3FB950';
    ctx2d.font = 'bold 32px monospace';
    ctx2d.fillText('45.0% RH', 24, 128, w - 48);
    ctx2d.fillStyle = '#FFD07A';
    ctx2d.font = 'bold 20px monospace';
    ctx2d.fillText('SEAL: LOCKED', 24, 178, w - 48);
    ctx2d.fillText('HEPA: NOMINAL', 24, 214, w - 48);
  }, {
    width: 256, height: 256, roughness: 0.14, metalness: 0.08, transparent: false,
    emissive: ledHex, emissiveIntensity: nightMode ? 1.15 : 0.28,
    dayEmissive: ledHex, dayEmissiveIntensity: 0.28,
    nightEmissive: ledHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
  });
  mountSurfaceDecal('climate_telemetry_screen', screenBezel, matScreenDecal, [screenBezelW * 0.80, screenBezelH * 0.72], {
    face: '+z', insideRecess: true, recessDepth: 0.014 * S, surfaceOffset: 0.004 * S, parent: animGroup
  });

  const ledBeadGeo = new THREE.SphereGeometry(0.008 * S, 8, 6);
  for (const [idx, ox] of [[-0.04, -1], [0.04, 1]].entries()) {
    const bead = makeMesh(`climate_status_led_${idx + 1}`, ledBeadGeo, idx === 0 ? matLedGlow : matSpotGlow, false);
    bead.position.set(L.baseW * 0.5 - 0.20 * S + ox[0] * S, L.plinthH - 0.205 * S, L.baseD * 0.5 + 0.016 * S);
    animGroup.add(bead);
  }
  ledBeadGeo.dispose();

  const drawerBayGeo = makeRecessedPanel(L.drawerW + 0.026 * S, L.drawerH + 0.024 * S, 0.05 * S, 0.012 * S, 0.036 * S, 0.005 * S, { upAxis: '+z' });
  const drawerBay = makeMesh('desiccant_drawer_bay', drawerBayGeo, matPlinthDark);
  drawerBay.position.set(0, L.kickH + L.drawerH * 0.5 + 0.11 * S, L.baseD * 0.5 - 0.012 * S);
  animGroup.add(drawerBay);
  drawerBayGeo.dispose();

  const drawerPivot = markNamedPart(mountPivotAtLocal('drawer_climate_pivot', animGroup, [0, L.kickH + L.drawerH * 0.5 + 0.11 * S, L.baseD * 0.5 - 0.006 * S], {
    role: 'drawer_slide', kind: 'prismatic_slide', axes: ['z'],
    limitsMeters: { z: [0, L.drawerStroke] }, defaultOpenRatio: openAmount
  }));
  const drawerOff = makeOffsetGroup(drawerPivot, 'drawer_climate_offset', { pos: [0, 0, openAmount * L.drawerStroke] });

  const drawerBoxGeo = makeRecessedPanel(L.drawerW, L.drawerH, L.drawerD, 0.018 * S, L.drawerH * 0.78, 0.005 * S, { upAxis: '+y' });
  const drawerBox = markNamedPart(makeMesh('desiccant_drawer_box', drawerBoxGeo, matSteel));
  drawerBox.position.set(0, 0, -L.drawerD * 0.5);
  const drawerFaceGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.drawerW + 0.018 * S, L.drawerH + 0.014 * S, 0.024 * S, 0.006 * S, 2, 2.5));
  const drawerFace = makeMesh('desiccant_drawer_face', drawerFaceGeo, matPlinth);
  drawerFace.position.set(0, 0, 0.010 * S);
  const drawerHandleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.020 * S, 0.026 * S, 0.006 * S, 1, 2.6));
  const drawerHandle = makeMesh('desiccant_drawer_handle', drawerHandleGeo, matBrass);
  drawerHandle.position.set(0, 0, 0.028 * S);
  drawerOff.add(drawerBox, drawerFace, drawerHandle);
  drawerBoxGeo.dispose(); drawerFaceGeo.dispose(); drawerHandleGeo.dispose();

  const cartGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.095 * S], [0, 0.095 * S]], 10);
  for (const cx of [-0.11 * S, 0, 0.11 * S]) {
    const cart = makeMesh(`desiccant_cartridge_${cx < 0 ? 'r' : cx > 0 ? 'l' : 'c'}`, cartGeo, matSilica);
    cart.position.set(cx, -L.drawerH * 0.34, -L.drawerD * 0.45);
    drawerOff.add(cart);
  }
  cartGeo.dispose();

  // ---- 3. Rear HVAC Service Bay & Outward-Swinging Doors (-Z Face) ----
  const rearBayW = L.baseW * 0.62;
  const rearBayH = L.plinthBodyH * 0.68;
  const rearBayY = L.kickH + L.plinthBodyH * 0.48;
  const rearBayGeo = makeRecessedPanel(rearBayW, rearBayH, 0.08 * S, 0.032 * S, 0.056 * S, 0.006 * S, { upAxis: '-z' });
  const rearBay = markNamedPart(makeMesh('rear_hvac_service_bay', rearBayGeo, matPlinthDark));
  rearBay.position.set(0, rearBayY, -L.baseD * 0.5 + 0.024 * S);
  animGroup.add(rearBay);
  rearBayGeo.dispose();

  const rearDoorW = (rearBayW - 0.08 * S) * 0.5;
  const rearDoorH = rearBayH - 0.07 * S;
  const rearDoorGeo = bakeConvexEdgeHighlight(makeRoundedBox(rearDoorW - 0.008 * S, rearDoorH, 0.022 * S, 0.006 * S, 2, 2.6));
  const rearSlatGeo = makeRoundedBox(rearDoorW * 0.68, 0.012 * S, 0.012 * S, 0.003 * S, 1, 2.4);
  const rearPullGeo = makeRoundedBox(0.016 * S, 0.085 * S, 0.022 * S, 0.004 * S, 1, 2.6);

  for (const sx of [1, -1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const hingeX = sx * (rearDoorW + 0.004 * S);
    const doorPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [hingeX, rearBayY, -L.baseD * 0.5 - 0.010 * S], {
      role: 'service_door', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
      limitsDeg: { y: sx > 0 ? [0, 105] : [-105, 0] }, defaultOpenRatio: openAmount * 0.35
    }));
    const doorOff = makeOffsetGroup(doorPivot, `door_${tag}_open_offset`, { rot: [0, sx * openAmount * 0.52, 0] });
    const leaf = makeMesh(`rear_service_door_${tag}`, rearDoorGeo, matSteel);
    leaf.position.set(-sx * (rearDoorW * 0.5), 0, -0.008 * S);
    doorOff.add(leaf);
    for (let si = 0; si < 4; si++) {
      const slat = makeMesh(`rear_door_${tag}_louver_${si + 1}`, rearSlatGeo, matPlinthDark);
      slat.position.set(-sx * (rearDoorW * 0.5), -0.10 * S + si * 0.042 * S, -0.020 * S);
      doorOff.add(slat);
    }
    const pull = makeMesh(`rear_door_${tag}_handle`, rearPullGeo, matBrass);
    pull.position.set(-sx * (rearDoorW - 0.042 * S), 0.02 * S, -0.024 * S);
    doorOff.add(pull);
  }
  rearDoorGeo.dispose(); rearSlatGeo.dispose(); rearPullGeo.dispose();

  const rearConduitBox = makeMesh('rear_power_junction', makeRoundedBox(0.14 * S, 0.12 * S, 0.05 * S, 0.008 * S, 1, 2.6), matSteel);
  rearConduitBox.position.set(L.baseW * 0.5 - 0.16 * S, L.kickH + 0.18 * S, -L.baseD * 0.5 - 0.018 * S);
  animGroup.add(rearConduitBox);

  // ---- 4. Interior Velvet Display Deck, Stepped Cradle & Royal Egyptian Sarcophagus ----
  const velvetGeo = makeRoundedBox(L.canopyW - 0.04 * S, 0.028 * S, L.canopyD - 0.04 * S, 0.008 * S, 2, 2.3);
  const velvetBed = markNamedPart(makeMesh('vitrine_velvet_deck', velvetGeo, matVelvet));
  velvetBed.position.set(0, L.deckTopY + 0.014 * S, 0);
  animGroup.add(velvetBed);
  velvetGeo.dispose();

  const riserGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.sarcLen + 0.14 * S, 0.052 * S, L.sarcShoulderW + 0.16 * S, 0.010 * S, 2, 2.5));
  const riserMesh = markNamedPart(makeMesh('vitrine_velvet_riser', riserGeo, matVelvet));
  riserMesh.position.set(0, L.deckTopY + 0.048 * S, 0);
  animGroup.add(riserMesh);
  riserGeo.dispose();

  const riserTrimGeo = makeRoundedBox(L.sarcLen + 0.16 * S, 0.012 * S, L.sarcShoulderW + 0.18 * S, 0.004 * S, 1, 2.8);
  const riserTrim = makeMesh('vitrine_riser_brass_trim', riserTrimGeo, matBrass);
  riserTrim.position.set(0, L.deckTopY + 0.028 * S, 0);
  animGroup.add(riserTrim);
  riserTrimGeo.dispose();

  const cradleStandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, 0.085 * S, L.sarcFootW + 0.06 * S, 0.008 * S, 1, 2.6));
  const standHead = makeMesh('sarcophagus_cradle_head', cradleStandGeo, matBrass);
  standHead.position.set(L.sarcLen * 0.28, L.deckTopY + 0.105 * S, 0);
  const standFoot = makeMesh('sarcophagus_cradle_foot', cradleStandGeo, matBrass);
  standFoot.position.set(-L.sarcLen * 0.28, L.deckTopY + 0.078 * S, 0);
  animGroup.add(standHead, standFoot);
  cradleStandGeo.dispose();

  const sarcGroup = makeGroup('royal_sarcophagus_assembly');
  sarcGroup.position.set(0, L.deckTopY + 0.185 * S, 0);
  sarcGroup.rotation.z = 0.075;
  animGroup.add(sarcGroup);

  const halfLen = L.sarcLen * 0.5;
  const shoulderX = halfLen * 0.44;
  const coffinPts = [
    [halfLen, -L.sarcCrownW * 0.5],
    [halfLen, L.sarcCrownW * 0.5],
    [shoulderX, L.sarcShoulderW * 0.5],
    [-halfLen, L.sarcFootW * 0.5],
    [-halfLen, -L.sarcFootW * 0.5],
    [shoulderX, -L.sarcShoulderW * 0.5]
  ];
  const troughGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(coffinPts, L.sarcTroughH, 0.014 * S, {
    axis: 'y', cornerRadius: 0.028 * S, bevelSegments: 2
  }));
  const troughMesh = markNamedPart(makeMesh('sarcophagus_trough', troughGeo, matSarcBase));
  troughMesh.position.set(0, -L.sarcTroughH * 0.35, 0);
  sarcGroup.add(troughMesh);
  troughGeo.dispose();

  const troughBandGeo = makeBeveledExtrude(
    coffinPts.map(([px, pz]) => [px * 1.015, pz * 1.02]),
    0.024 * S, 0.005 * S, { axis: 'y', cornerRadius: 0.028 * S, bevelSegments: 1 }
  );
  const troughBand = makeMesh('sarcophagus_lapis_trim_band', troughBandGeo, matLapis);
  troughBand.position.set(0, 0.012 * S, 0);
  sarcGroup.add(troughBand);
  troughBandGeo.dispose();

  const lidPts = coffinPts.map(([px, pz]) => [px * 0.96, pz * 0.95]);
  const sarcLidGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(lidPts, L.sarcLidH, 0.022 * S, {
    axis: 'y', cornerRadius: 0.032 * S, bevelSegments: 2
  }));
  const sarcLidMesh = markNamedPart(makeMesh('sarcophagus_anthropoid_lid', sarcLidGeo, matSarcGold));
  sarcLidMesh.position.set(0, L.sarcLidH * 0.5 + 0.016 * S, 0);
  sarcGroup.add(sarcLidMesh);
  sarcLidGeo.dispose();

  const lidTopY = L.sarcLidH + 0.036 * S;
  const matCartoucheDecal = makeCanvasDecal('mat_sarcophagus_cartouche', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'arid_hieroglyph', {
      bgColor: '#D6A43A', primaryColor: '#1E4688', accentColor: '#2BA6A4'
    });
    ctx2d.strokeStyle = '#1E4688';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(18, 22, w - 36, h - 44);
    ctx2d.fillStyle = '#B83A2D';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.78, h * 0.5, 28, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.strokeStyle = '#F7E098';
    ctx2d.lineWidth = 5;
    ctx2d.stroke();
    ctx2d.fillStyle = '#1E4688';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('ANKH · DJED · WAS · NEB', w * 0.42, h * 0.56, w * 0.62);
  }, { width: 512, height: 256, roughness: 0.34, metalness: 0.32 });
  mountSurfaceDecal('sarcophagus_cartouche_panel', sarcLidMesh, matCartoucheDecal, [L.sarcLen * 0.48, L.sarcFootW * 0.86], {
    face: '+y', offsetUV: [-L.sarcLen * 0.18, 0], surfaceOffset: 0.005 * S, parent: sarcGroup
  });

  // Sculpted Nemes Headdress, Pharaoh Face Mask, Uraeus Cobra, Usekh Collar & Crossed Arms
  const headX = halfLen * 0.66;
  const nemesPts = [
    [0.14 * S, -0.095 * S], [0.14 * S, 0.095 * S],
    [-0.02 * S, 0.165 * S], [-0.15 * S, 0.125 * S],
    [-0.15 * S, -0.125 * S], [-0.02 * S, -0.165 * S]
  ];
  const nemesGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(nemesPts, 0.072 * S, 0.016 * S, {
    axis: 'y', cornerRadius: 0.022 * S, bevelSegments: 2
  }));
  const nemesMesh = markNamedPart(makeMesh('pharaoh_nemes_headdress', nemesGeo, matLapis));
  nemesMesh.position.set(headX, lidTopY + 0.026 * S, 0);
  sarcGroup.add(nemesMesh);
  nemesGeo.dispose();

  const stripeGeo = makeRoundedBox(0.022 * S, 0.076 * S, 0.28 * S, 0.005 * S, 1, 2.5);
  for (const sxOff of [-0.08 * S, -0.01 * S, 0.06 * S]) {
    const stripe = makeMesh(`nemes_gold_stripe_${sxOff < 0 ? (sxOff < -0.05 * S ? '1' : '2') : '3'}`, stripeGeo, matSarcGold);
    stripe.position.set(headX + sxOff, lidTopY + 0.028 * S, 0);
    sarcGroup.add(stripe);
  }
  stripeGeo.dispose();

  const faceGeo = makeSmoothBlob(0.088 * S, { wSeg: 14, hSeg: 10, amp: 0.04, freq: 2.0, scaleX: 1.18, scaleY: 0.72, scaleZ: 0.96, seed: 11 });
  const faceMesh = markNamedPart(makeMesh('pharaoh_gold_mask', faceGeo, matSarcGold));
  faceMesh.position.set(headX - 0.005 * S, lidTopY + 0.066 * S, 0);
  sarcGroup.add(faceMesh);
  faceGeo.dispose();

  const eyeInlayGeo = makeRoundedBox(0.016 * S, 0.010 * S, 0.028 * S, 0.003 * S, 1, 2.4);
  for (const sz of [-1, 1]) {
    const eye = makeMesh(`pharaoh_kohl_eye_${sz > 0 ? 'l' : 'r'}`, eyeInlayGeo, matLapis);
    eye.position.set(headX + 0.024 * S, lidTopY + 0.122 * S, sz * 0.032 * S);
    sarcGroup.add(eye);
  }
  eyeInlayGeo.dispose();

  const beardGeo = makeLatheProfile([[0, 0], [0.018 * S, 0], [0.022 * S, 0.095 * S], [0, 0.095 * S]], 8);
  const beardMesh = makeMesh('pharaoh_ceremonial_beard', beardGeo, matLapis);
  beardMesh.rotation.z = Math.PI * 0.5;
  beardMesh.position.set(headX - 0.075 * S, lidTopY + 0.082 * S, 0);
  sarcGroup.add(beardMesh);
  beardGeo.dispose();

  const uraeusGeo = makeTaperedTube(
    [[headX + 0.075 * S, lidTopY + 0.095 * S, 0], [headX + 0.095 * S, lidTopY + 0.135 * S, 0], [headX + 0.072 * S, lidTopY + 0.155 * S, 0]],
    [0.012 * S, 0.018 * S, 0.008 * S], 8, 6
  );
  const uraeus = makeMesh('pharaoh_uraeus_cobra', uraeusGeo, matCarnelian);
  sarcGroup.add(uraeus);
  uraeusGeo.dispose();

  const collarMats = [matTurquoise, matLapis, matCarnelian];
  for (let ci = 0; ci < 3; ci++) {
    const cGeo = makeRoundedBox(0.036 * S, 0.026 * S, (0.28 - ci * 0.045) * S, 0.008 * S, 1, 2.4);
    const cMesh = makeMesh(`pharaoh_usekh_collar_${ci + 1}`, cGeo, collarMats[ci]);
    cMesh.position.set(headX - 0.17 * S - ci * 0.044 * S, lidTopY + 0.022 * S - ci * 0.004 * S, 0);
    sarcGroup.add(cMesh);
    cGeo.dispose();
  }

  const armGeo = makeRoundedBox(0.18 * S, 0.038 * S, 0.048 * S, 0.012 * S, 2, 2.4);
  for (const sz of [-1, 1]) {
    const arm = makeMesh(`pharaoh_crossed_arm_${sz > 0 ? 'l' : 'r'}`, armGeo, matSarcGold);
    arm.position.set(headX - 0.34 * S, lidTopY + 0.026 * S, sz * 0.042 * S);
    arm.rotation.y = sz * 0.42;
    sarcGroup.add(arm);
  }
  armGeo.dispose();

  const crookGeo = makeTaperedTube(
    [[headX - 0.38 * S, lidTopY + 0.052 * S, -0.05 * S], [headX - 0.26 * S, lidTopY + 0.056 * S, 0.06 * S], [headX - 0.22 * S, lidTopY + 0.056 * S, 0.095 * S], [headX - 0.24 * S, lidTopY + 0.056 * S, 0.12 * S]],
    [0.008 * S, 0.009 * S, 0.009 * S, 0.007 * S], 10, 6
  );
  const crook = makeMesh('pharaoh_royal_crook', crookGeo, matSarcGold);
  const flailShaft = makeStrutBetween('pharaoh_royal_flail', [headX - 0.38 * S, lidTopY + 0.054 * S, 0.055 * S], [headX - 0.24 * S, lidTopY + 0.058 * S, -0.065 * S], 0.008 * S, matLapis, { parent: sarcGroup });
  sarcGroup.add(crook, flailShaft);
  crookGeo.dispose();

  if (vitrineWidth >= 1.60) {
    const jarGeo = makeLatheProfile([
      [0, 0], [L.rJar * 0.72, 0], [L.rJar, 0.09 * S], [L.rJar * 0.85, 0.145 * S],
      [L.rJar * 0.55, 0.16 * S], [L.rJar * 0.65, 0.205 * S], [0, 0.22 * S]
    ], 10);
    for (const [jIdx, jz] of [[1, -L.canopyD * 0.33], [2, L.canopyD * 0.33]]) {
      const jar = makeMesh(`canopic_jar_${jIdx}`, jarGeo, matSarcBase);
      jar.position.set(-L.canopyW * 0.42, L.deckTopY + 0.026 * S, jz);
      animGroup.add(jar);
    }
    jarGeo.dispose();
  }

  // ---- 5. Hinged Glass Vitrine Canopy & Twin Hydraulic Lid-Stay Pistons ----
  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.canopyHingeY, L.canopyHingeZ], {
    role: 'lid_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
    limitsDeg: { x: [-65, 0] }, defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 0.88, 0, 0] });

  const railThick = 0.032 * S;
  const hRailXGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.canopyW, railThick, railThick, 0.006 * S, 1, 2.8));
  const hRailZGeo = bakeConvexEdgeHighlight(makeRoundedBox(railThick, railThick, L.canopyD - railThick * 1.6, 0.006 * S, 1, 2.8));
  const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(railThick, L.canopyH - railThick * 1.6, railThick, 0.006 * S, 1, 2.8));

  for (const ry of [railThick * 0.5, L.canopyH - railThick * 0.5]) {
    const tagY = ry < L.canopyH * 0.5 ? 'bot' : 'top';
    for (const [rz, tagZ] of [[railThick * 0.5, 'rear'], [L.canopyD - railThick * 0.5, 'front']]) {
      const rxMesh = makeMesh(`canopy_rail_x_${tagY}_${tagZ}`, hRailXGeo, matBrass);
      rxMesh.position.set(0, ry, rz);
      lidOffset.add(rxMesh);
    }
    for (const sx of [-1, 1]) {
      const rzMesh = makeMesh(`canopy_rail_z_${tagY}_${sx > 0 ? 'l' : 'r'}`, hRailZGeo, matBrass);
      rzMesh.position.set(sx * (L.canopyW * 0.5 - railThick * 0.5), ry, L.canopyD * 0.5);
      lidOffset.add(rzMesh);
    }
  }
  for (const sx of [-1, 1]) {
    for (const [rz, tagZ] of [[railThick * 0.5, 'rear'], [L.canopyD - railThick * 0.5, 'front']]) {
      const post = makeMesh(`canopy_corner_post_${sx > 0 ? 'l' : 'r'}_${tagZ}`, postGeo, matBrass);
      post.position.set(sx * (L.canopyW * 0.5 - railThick * 0.5), L.canopyH * 0.5, rz);
      lidOffset.add(post);
    }
  }
  hRailXGeo.dispose(); hRailZGeo.dispose(); postGeo.dispose();

  const glassThick = 0.010 * S;
  const frontBackGlassGeo = makeRoundedBox(L.canopyW - railThick * 2.1, L.canopyH - railThick * 2.1, glassThick, 0.002 * S, 1, 2.8);
  const frontGlass = markNamedPart(makeMesh('canopy_glass_front', frontBackGlassGeo, matGlass, false));
  frontGlass.position.set(0, L.canopyH * 0.5, L.canopyD - railThick * 0.5);
  const rearGlass = makeMesh('canopy_glass_rear', frontBackGlassGeo, matGlass, false);
  rearGlass.position.set(0, L.canopyH * 0.5, railThick * 0.5);
  lidOffset.add(frontGlass, rearGlass);
  frontBackGlassGeo.dispose();

  const sideGlassGeo = makeRoundedBox(glassThick, L.canopyH - railThick * 2.1, L.canopyD - railThick * 2.1, 0.002 * S, 1, 2.8);
  for (const sx of [-1, 1]) {
    const sg = makeMesh(`canopy_glass_${sx > 0 ? 'l' : 'r'}`, sideGlassGeo, matGlass, false);
    sg.position.set(sx * (L.canopyW * 0.5 - railThick * 0.5), L.canopyH * 0.5, L.canopyD * 0.5);
    lidOffset.add(sg);
  }
  sideGlassGeo.dispose();

  const topGlassGeo = makeRoundedBox(L.canopyW - railThick * 2.1, glassThick, L.canopyD - railThick * 2.1, 0.002 * S, 1, 2.8);
  const topGlass = markNamedPart(makeMesh('canopy_glass_top', topGlassGeo, matGlass, false));
  topGlass.position.set(0, L.canopyH - railThick * 0.5, L.canopyD * 0.5);
  lidOffset.add(topGlass);
  topGlassGeo.dispose();

  const ledBarGeo = makeRoundedBox(L.canopyW * 0.72, 0.014 * S, 0.022 * S, 0.004 * S, 1, 2.5);
  const ledBar = makeMesh('canopy_internal_lightbar', ledBarGeo, matSpotGlow, false);
  ledBar.position.set(0, L.canopyH - railThick - 0.008 * S, L.canopyD * 0.5);
  lidOffset.add(ledBar);
  ledBarGeo.dispose();

  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.09 * S, 0.044 * S, 0.022 * S, 0.005 * S, 1, 2.6));
  const clasp = makeMesh('canopy_front_clasp', claspGeo, matBrass);
  clasp.position.set(0, 0.016 * S, L.canopyD + 0.008 * S);
  lidOffset.add(clasp);
  claspGeo.dispose();

  for (const sx of [-1, 1]) {
    const tag = sx > 0 ? 'l' : 'r';
    const px = sx * (L.canopyW * 0.5 - 0.048 * S);
    buildTelescopingPiston(
      `vitrine_lid_stay_${tag}`,
      animGroup, [px, L.canopyHingeY + 0.006 * S, L.canopyHingeZ + L.canopyD * 0.42],
      lidOffset, [px, L.canopyH * 0.42, L.canopyD * 0.18],
      [0.012 * S, 0.007 * S],
      { cylinder: matSteel, rod: matBrass },
      { maxStrokeRatio: 1.95 }
    );
  }

  // ---- 6. Optional Side-Mounted Climate-Control Condenser Tower & Gallery Spotlight ----
  let towerGroup = null;
  if (L.hasClimateTower) {
    towerGroup = makeGroup('climate_control_tower');
    const tx = -L.baseW * 0.5 - L.towerW * 0.5 + 0.012 * S;
    animGroup.add(towerGroup);

    const towerFoot = makeMesh('climate_tower_foot', makeRoundedBox(L.towerW - 0.02 * S, L.kickH, L.towerD - 0.02 * S, 0.010 * S, 1, 2.6), matPlinthDark);
    towerFoot.position.set(tx, L.kickH * 0.5, 0);
    const towerBody = markNamedPart(makeMesh('climate_tower_housing', makeRoundedBox(L.towerW, L.towerH, L.towerD, 0.016 * S, 2, 2.6), matSteel));
    towerBody.position.set(tx, L.kickH + L.towerH * 0.5, 0);
    const towerCap = makeMesh('climate_tower_cap', bakeConvexEdgeHighlight(makeRoundedBox(L.towerW + 0.024 * S, 0.036 * S, L.towerD + 0.024 * S, 0.008 * S, 2, 2.6)), matBrass);
    towerCap.position.set(tx, L.kickH + L.towerH + 0.018 * S, 0);
    towerGroup.add(towerFoot, towerBody, towerCap);

    const sideVent = makeMesh('climate_tower_intake_vent', makeRecessedPanel(0.032 * S, 0.24 * S, 0.28 * S, 0.022 * S, 0.018 * S, 0.005 * S, { upAxis: '-x' }), matPlinthDark);
    sideVent.position.set(tx - L.towerW * 0.5 - 0.006 * S, L.kickH + 0.22 * S, 0);
    towerGroup.add(sideVent);

    const tubeGlassGeo = makeLatheProfile([[0, 0], [L.rTube, 0], [L.rTube, 0.28 * S], [0, 0.28 * S]], 10);
    const tubeCapGeo = makeLatheProfile([[0, 0], [L.rTube * 1.18, 0], [L.rTube * 1.18, 0.026 * S], [0, 0.026 * S]], 10);
    const beadCoreGeo = makeLatheProfile([[0, 0], [L.rTube * 0.72, 0], [L.rTube * 0.72, 0.22 * S], [0, 0.22 * S]], 8);
    for (const [ti, tz] of [[1, -0.07 * S], [2, 0.07 * S]]) {
      const tGlass = makeMesh(`climate_sight_tube_${ti}`, tubeGlassGeo, matGlass, false);
      tGlass.position.set(tx - L.towerW * 0.5 - 0.036 * S, L.kickH + 0.40 * S, tz);
      const tCore = makeMesh(`climate_sight_core_${ti}`, beadCoreGeo, matSilica);
      tCore.position.set(tx - L.towerW * 0.5 - 0.036 * S, L.kickH + 0.42 * S, tz);
      const tBot = makeMesh(`climate_sight_cap_b_${ti}`, tubeCapGeo, matBrass);
      tBot.position.set(tx - L.towerW * 0.5 - 0.036 * S, L.kickH + 0.385 * S, tz);
      const tTop = makeMesh(`climate_sight_cap_t_${ti}`, tubeCapGeo, matBrass);
      tTop.position.set(tx - L.towerW * 0.5 - 0.036 * S, L.kickH + 0.67 * S, tz);
      towerGroup.add(tGlass, tCore, tBot, tTop);
      makeStrutBetween(`climate_manifold_pipe_${ti}`, [tx - L.towerW * 0.5 - 0.036 * S, L.kickH + 0.68 * S, tz], [tx, L.kickH + 0.68 * S, tz], 0.012 * S, matBrass, { parent: towerGroup });
    }
    tubeGlassGeo.dispose(); tubeCapGeo.dispose(); beadCoreGeo.dispose();

    const gaugeGeo = makeLatheProfile([[0, 0], [L.rGauge, 0], [L.rGauge, 0.026 * S], [L.rGauge * 0.88, 0.032 * S], [0, 0.032 * S]], 16);
    const gaugeMesh = markNamedPart(makeMesh('climate_hygrometer_gauge', gaugeGeo, matBrass));
    gaugeMesh.rotation.x = Math.PI * 0.5;
    gaugeMesh.position.set(tx, L.kickH + L.towerH * 0.72, L.towerD * 0.5 + 0.008 * S);
    towerGroup.add(gaugeMesh);
    gaugeGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_hygrometer_dial', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#F8F2E4';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#3A2E20';
      ctx2d.lineWidth = 8;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#2BA6A4';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -Math.PI * 0.75, -Math.PI * 0.25);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.lineWidth = 6;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * 0.5);
      ctx2d.lineTo(w * 0.54, h * 0.20);
      ctx2d.stroke();
      ctx2d.fillStyle = '#22262E';
      ctx2d.font = 'bold 24px monospace';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('45% RH', w * 0.5, h * 0.74, w * 0.56);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.12 });
    mountSurfaceDecal('climate_hygrometer_face', gaugeMesh, matGaugeDecal, [L.rGauge * 1.62, L.rGauge * 1.62], {
      face: '+y', shape: 'circle', surfaceOffset: 0.004 * S, parent: towerGroup
    });

    const armPts = [
      [tx, L.kickH + L.towerH + 0.02 * S, 0],
      [tx - 0.04 * S, L.deckTopY + L.canopyH * 0.65, 0],
      [tx + 0.06 * S, L.deckTopY + L.canopyH + 0.20 * S, 0],
      [tx + 0.34 * S, L.deckTopY + L.canopyH + 0.22 * S, 0]
    ];
    const armGeo = makeTaperedTube(armPts, [0.016 * S, 0.014 * S, 0.012 * S, 0.011 * S], 14, 8);
    const armMesh = markNamedPart(makeMesh('gallery_spotlight_arm', armGeo, matBrass));
    towerGroup.add(armMesh);
    armGeo.dispose();

    const hoodGeo = makeLatheProfile([[0, 0.10 * S], [0.026 * S, 0.10 * S], [0.062 * S, 0], [0, 0]], 12);
    const hoodMesh = makeMesh('gallery_spotlight_hood', hoodGeo, matSteel);
    hoodMesh.position.set(tx + 0.36 * S, L.deckTopY + L.canopyH + 0.14 * S, 0);
    hoodMesh.rotation.z = 0.42;
    const lensMesh = makeMesh('gallery_spotlight_lens', new THREE.SphereGeometry(0.036 * S, 10, 8), matSpotGlow, false);
    lensMesh.position.set(tx + 0.39 * S, L.deckTopY + L.canopyH + 0.14 * S, 0);
    towerGroup.add(hoodMesh, lensMesh);
    hoodGeo.dispose();
  }

  // ---- 7. Sockets & Analytical Colliders ----
  addSocket('interior_socket', animGroup, [0, L.deckTopY + 0.24 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('tabletop_center', lidOffset, [0, L.canopyH, L.canopyD * 0.5], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', drawerOff, [0, -0.02 * S, -L.drawerD * 0.45], [0, 0, 0], {
    accepts: ['pickup', 'prop_small']
  });

  addAutoCollider([kickMesh, plinthMesh, deckMesh], {
    name: 'col_vitrine_plinth', type: 'box', parentNode: animGroup, layer: 'prop'
  });
  addAutoCollider(lidOffset, {
    name: 'col_vitrine_canopy', type: 'box', parentNode: lidOffset, layer: 'prop'
  });
  if (towerGroup) {
    addAutoCollider(towerGroup, {
      name: 'col_climate_tower', type: 'box', parentNode: animGroup, layer: 'prop'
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