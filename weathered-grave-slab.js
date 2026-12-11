// Asset: weathered_grave_slab | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | RigClass: static_diorama | Pivot: bottom-center

export const meta = {
  id: 'weathered_grave_slab',
  name: 'Weathered Grave Slab',
  pack: 'dungeon_pack',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.15,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'surface_stackable', 'lore_inspectable', 'customizable_colorway'],
  sceneTags: ['dungeon', 'crypt', 'grave', 'tomb', 'stone', 'prop', 'weathered', 'memorial'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Center of the weathered grave slab for placing offerings, relics, or ritual props',
    slot_1: 'Front-right slab corner for candles, skulls, or small loot pickups',
    slot_2: 'Rear-left memorial ledge for floral offerings or status VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'mossy_granite',
      options: ['mossy_granite', 'crypt_slate', 'sandstone_ruin']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    slabLength: {
      type: 'number',
      group: 'proportion',
      default: 1.85,
      min: 1.45,
      max: 2.25,
      step: 0.05
    },
    hasMemorialStele: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasVigilLantern: {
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
      min: 0.75,
      max: 1.35,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Mossy Granite Grave Slab',
      values: {
        colorway: 'mossy_granite',
        accentColor: '',
        slabLength: 1.85,
        hasMemorialStele: true,
        hasVigilLantern: true,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Slate Ledger',
      values: {
        colorway: 'crypt_slate',
        accentColor: '',
        slabLength: 1.45,
        hasMemorialStele: false,
        hasVigilLantern: false,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Grand Sandstone Tomb Slab',
      values: {
        colorway: 'sandstone_ruin',
        accentColor: '',
        slabLength: 2.25,
        hasMemorialStele: true,
        hasVigilLantern: true,
        nightMode: false,
        scale: 1.25
      }
    },
    night_or_state: {
      label: 'Moonlit Crypt Vigil',
      values: {
        colorway: 'crypt_slate',
        accentColor: '#00E5FF',
        slabLength: 1.95,
        hasMemorialStele: true,
        hasVigilLantern: true,
        nightMode: true,
        scale: 1.0
      }
    },
    alt_silhouette: {
      label: 'Low Ruined Ledger & Lantern',
      values: {
        colorway: 'sandstone_ruin',
        accentColor: '#FF9E2C',
        slabLength: 1.75,
        hasMemorialStele: false,
        hasVigilLantern: true,
        nightMode: false,
        scale: 1.05
      }
    }
  },
  relatedAssets: [
    'iron_graveyard_lantern',
    'cracked_stone_headstone',
    'wrought_iron_crypt_fence',
    'mossy_stone_urn'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['mossy_granite', 'crypt_slate', 'sandstone_ruin'], 'mossy_granite');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const slabLength = clamp(options.slabLength, 1.45, 2.25, 1.85);
  const hasMemorialStele = options.hasMemorialStele !== undefined ? Boolean(options.hasMemorialStele) : true;
  const hasVigilLantern = options.hasVigilLantern !== undefined ? Boolean(options.hasVigilLantern) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.35, 1.0);

  setAppliedOptions({
    colorway, accentColor, slabLength, hasMemorialStele, hasVigilLantern, nightMode, scale: scaleVal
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
    mossy_granite: {
      stone: '#7A828E',
      stoneDark: '#525964',
      moss: '#4A7C44',
      iron: '#3A414A',
      brass: '#C99A46',
      soil: '#5A4636',
      wax: '#F3E7CE',
      glow: '#FF9E2C',
      ink: '#313740'
    },
    crypt_slate: {
      stone: '#5E6775',
      stoneDark: '#3B424D',
      moss: '#3A634C',
      iron: '#2C323B',
      brass: '#9AA7B8',
      soil: '#423A36',
      wax: '#E5DFD3',
      glow: '#00E5FF',
      ink: '#222831'
    },
    sandstone_ruin: {
      stone: '#BFA684',
      stoneDark: '#8C7456',
      moss: '#6B7D42',
      iron: '#4A3F35',
      brass: '#D4A24C',
      soil: '#7A6043',
      wax: '#FFF3DB',
      glow: '#FF9E2C',
      ink: '#4F3E2A'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.mossy_granite;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const slabL = slabLength * S;
  const slabW = 0.94 * S;
  const earthH = 0.065 * S;
  const curbLowH = 0.11 * S;
  const curbUpH = 0.14 * S;
  const slabH = 0.15 * S;
  const recessDepth = 0.032 * S;
  const curbLowY = earthH - 0.015 * S + curbLowH * 0.5;
  const curbLowTopY = earthH - 0.015 * S + curbLowH;
  const curbUpY = curbLowTopY - 0.012 * S + curbUpH * 0.5;
  const plinthTopY = curbLowTopY - 0.012 * S + curbUpH;
  const slabCenterY = plinthTopY - 0.012 * S + slabH * 0.5;
  const slabTopY = plinthTopY - 0.012 * S + slabH;
  const bedFloorY = slabTopY - recessDepth;
  const steleW = slabW * 0.72;
  const steleH = 0.86 * S;
  const steleD = 0.14 * S;
  const steleZ = -slabL * 0.42;

  const L = strictLayout({
    S, slabL, slabW, earthH, curbLowH, curbUpH, slabH, recessDepth,
    curbLowY, curbLowTopY, curbUpY, plinthTopY, slabCenterY, slabTopY, bedFloorY,
    steleW, steleH, steleD, steleZ, hasMemorialStele, hasVigilLantern
  });

  const smoothVal = roleProfile.smoothness || 2.35;
  const matStone = makeMat('mat_grave_stone', 'stone_mineral', {
    color: pal.stone,
    roughness: 0.88,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matStoneDark = makeMat('mat_grave_stone_dark', 'secondary_trim', {
    color: pal.stoneDark,
    roughness: 0.90,
    metalness: 0.02,
    microTexture: true,
    microKind: 'stone',
    weathering: 'subtle'
  });
  const matSoil = makeMat('mat_grave_soil', 'primary_surface', {
    color: pal.soil,
    roughness: 0.92,
    metalness: 0.0,
    microTexture: true,
    microKind: 'stone'
  });
  const matMoss = makeMat('mat_grave_moss', 'organic_skin', {
    color: pal.moss,
    roughness: 0.86,
    metalness: 0.0,
    microTexture: true,
    microKind: 'bark'
  });
  const matIron = makeMat('mat_grave_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.32,
    metalness: 0.56,
    hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_grave_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90
  });
  const matWax = makeMat('mat_candle_wax', 'cloth_accent', {
    color: pal.wax,
    roughness: 0.46,
    metalness: 0.02
  });
  const matGlass = makeMat('mat_lantern_glass', 'glass_clear', {
    color: '#A8D8EA',
    roughness: 0.12,
    metalness: 0.10,
    transparent: true,
    opacity: 0.42,
    depthWrite: false,
    side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_vigil_glow', 'emissive_core', {
    color: glowHex,
    roughness: 0.14,
    metalness: 0.10,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  const matEpitaphDecal = makeCanvasDecal('mat_epitaph_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(42, 46, 54, 0.72)';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.lineWidth = 2.5;
    ctx2d.strokeRect(24, 24, w - 48, h - 48);

    ctx2d.fillStyle = 'rgba(34, 38, 46, 0.82)';
    ctx2d.font = 'bold 34px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('HIC IACET', w * 0.5, h * 0.28, w - 76);

    ctx2d.font = 'bold 22px Georgia, serif';
    ctx2d.fillText('CUSTOS ANTIQUUS', w * 0.5, h * 0.47, w - 80);

    ctx2d.strokeStyle = 'rgba(42, 46, 54, 0.58)';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.22, h * 0.61);
    ctx2d.lineTo(w * 0.78, h * 0.61);
    ctx2d.stroke();

    ctx2d.font = 'italic 20px Georgia, serif';
    ctx2d.fillText('ANNO MCCCXLII', w * 0.5, h * 0.74, w - 84);

    // Subtle weathered stone crack lines across lower right corner
    ctx2d.strokeStyle = 'rgba(26, 28, 34, 0.75)';
    ctx2d.lineWidth = 3;
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.68, h * 0.92);
    ctx2d.lineTo(w * 0.75, h * 0.72);
    ctx2d.lineTo(w * 0.88, h * 0.62);
    ctx2d.stroke();
  }, {
    width: 256,
    height: 512,
    roughness: 0.84,
    metalness: 0.04,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 0.28 : 0.0,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.0,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 0.28,
    nightUseAccent: true
  });

  const matCrestDecal = makeCanvasDecal('mat_stele_crest_decal', (ctx2d, w, h) => {
    ctx2d.clearRect(0, 0, w, h);
    const cx = w * 0.5;
    const cy = h * 0.5;
    const rOuter = w * 0.44;
    ctx2d.fillStyle = '#3A404A';
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.strokeStyle = '#C99A46';
    ctx2d.lineWidth = 7;
    ctx2d.beginPath();
    ctx2d.arc(cx, cy, rOuter - 8, 0, Math.PI * 2);
    ctx2d.stroke();

    ctx2d.strokeStyle = '#E5D9C3';
    ctx2d.lineWidth = 8;
    ctx2d.beginPath();
    ctx2d.moveTo(cx, cy - rOuter * 0.55);
    ctx2d.lineTo(cx, cy + rOuter * 0.55);
    ctx2d.moveTo(cx - rOuter * 0.42, cy - rOuter * 0.12);
    ctx2d.lineTo(cx + rOuter * 0.42, cy - rOuter * 0.12);
    ctx2d.stroke();
  }, {
    width: 256,
    height: 256,
    clipCircle: true,
    roughness: 0.55,
    metalness: 0.22
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.mossy_granite;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_grave_stone) matByName.mat_grave_stone.color.set(p.stone);
    if (matByName.mat_grave_stone_dark) matByName.mat_grave_stone_dark.color.set(p.stoneDark);
    if (matByName.mat_grave_soil) matByName.mat_grave_soil.color.set(p.soil);
    if (matByName.mat_grave_moss) matByName.mat_grave_moss.color.set(p.moss);
    if (matByName.mat_grave_iron) matByName.mat_grave_iron.color.set(p.iron);
    if (matByName.mat_grave_brass) matByName.mat_grave_brass.color.set(p.brass);
    if (matByName.mat_candle_wax) matByName.mat_candle_wax.color.set(p.wax);
    if (matByName.mat_vigil_glow) {
      matByName.mat_vigil_glow.color.set(gHex);
      setDayEmissive(matByName.mat_vigil_glow, gHex, 0.22);
      setNightEmissive(matByName.mat_vigil_glow, gHex, 1.45);
    }
    if (matByName.mat_epitaph_decal) {
      setDayEmissive(matByName.mat_epitaph_decal, gHex, 0.0);
      setNightEmissive(matByName.mat_epitaph_decal, gHex, 0.28);
    }
  });

  const baseGroup = makeGroup('grave_slab_base_group');
  animGroup.add(baseGroup);

  // 1. Settled Earth Verge & Perimeter Cobbles
  const earthGeo = makeRoundedBox(L.slabW + 0.26 * S, L.earthH, L.slabL + 0.26 * S, 0.024 * S, {
    segments: 2, smoothness: 2.2, taper: 0.90, flatY: true
  });
  const earthVerge = markNamedPart(makeMesh('grave_earth_verge', earthGeo, matSoil));
  earthVerge.position.set(0, L.earthH * 0.5, 0);
  baseGroup.add(earthVerge);
  earthGeo.dispose();

  // 2. Stepped Weathered Stone Plinth
  const curbLowGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.slabW + 0.14 * S, L.curbLowH, L.slabL + 0.14 * S, 0.018 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.95
  }));
  const curbLow = markNamedPart(makeMesh('grave_plinth_lower', curbLowGeo, matStoneDark));
  curbLow.position.set(0, L.curbLowY, 0);
  baseGroup.add(curbLow);
  curbLowGeo.dispose();

  const curbUpGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.slabW + 0.04 * S, L.curbUpH, L.slabL + 0.04 * S, 0.016 * S, {
    segments: 2, smoothness: smoothVal, taper: 0.94
  }));
  const curbUp = markNamedPart(makeMesh('grave_plinth_upper', curbUpGeo, matStone));
  curbUp.position.set(0, L.curbUpY, 0);
  baseGroup.add(curbUp);
  curbUpGeo.dispose();

  // Four corner buttress blocks + forged iron staple clamps + bronze studs
  const cornerW = 0.14 * S;
  const cornerH = L.curbLowH + L.curbUpH + 0.03 * S;
  const cornerGeo = bakeConvexEdgeHighlight(makeRoundedBox(cornerW, cornerH, cornerW, 0.014 * S, {
    segments: 2, smoothness: 2.5, taper: 0.92
  }));
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.095 * S, 0.046 * S, 0.006 * S, 1, 2.8));
  const rRivet = 0.011 * S;
  const rivetGeo = new THREE.SphereGeometry(rRivet, 8, 6);

  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const tag = `${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`;
      const cx = sx * (L.slabW * 0.5 + 0.018 * S);
      const cz = sz * (L.slabL * 0.5 + 0.018 * S);
      const buttress = makeMesh(`plinth_buttress_${tag}`, cornerGeo, matStoneDark);
      buttress.position.set(cx, L.earthH - 0.012 * S + cornerH * 0.5, cz);
      buttress.rotation.set((rand() - 0.5) * 0.04, (rand() - 0.5) * 0.05, (rand() - 0.5) * 0.04);
      baseGroup.add(buttress);

      const clampBar = makeMesh(`slab_iron_clamp_${tag}`, clampGeo, matIron);
      clampBar.position.set(sx * (L.slabW * 0.5 + 0.008 * S), L.plinthTopY + 0.025 * S, sz * (L.slabL * 0.34));
      baseGroup.add(clampBar);

      const stud = makeMesh(`slab_clamp_stud_${tag}`, rivetGeo, matBrass);
      stud.position.set(sx * (L.slabW * 0.5 + 0.026 * S), L.plinthTopY + 0.048 * S, sz * (L.slabL * 0.34));
      baseGroup.add(stud);
    }
  }
  cornerGeo.dispose();
  clampGeo.dispose();
  rivetGeo.dispose();

  // Side recessed blind-arcade panels on left & right plinth flanks
  const sidePanelGeo = makeRecessedPanel(0.045 * S, L.curbUpH * 0.72, L.slabL * 0.56, 0.024 * S, 0.018 * S, 0.006 * S, { upAxis: '+x' });
  const sidePanelL = makeMesh('plinth_flank_panel_l', sidePanelGeo, matStoneDark);
  sidePanelL.position.set(L.slabW * 0.5 + 0.012 * S, L.curbUpY, 0);
  baseGroup.add(sidePanelL);
  sidePanelGeo.dispose();

  const sidePanelGeoR = makeRecessedPanel(0.045 * S, L.curbUpH * 0.72, L.slabL * 0.56, 0.024 * S, 0.018 * S, 0.006 * S, { upAxis: '-x' });
  const sidePanelR = makeMesh('plinth_flank_panel_r', sidePanelGeoR, matStoneDark);
  sidePanelR.position.set(-(L.slabW * 0.5 + 0.012 * S), L.curbUpY, 0);
  baseGroup.add(sidePanelR);
  sidePanelGeoR.dispose();

  // 3. Hero Weathered Ledger Slab (Recessed Top Bed + Inset Epitaph Tablet)
  const slabGeo = makeRecessedPanel(L.slabW, L.slabH, L.slabL, 0.095 * S, L.recessDepth, 0.018 * S, { upAxis: '+y' });
  const slabMesh = markNamedPart(makeMesh('grave_ledger_slab', slabGeo, matStone));
  slabMesh.position.set(0, L.slabCenterY, 0);
  slabMesh.rotation.set(0.008, 0, -0.012);
  baseGroup.add(slabMesh);
  slabGeo.dispose();

  const tabletW = L.slabW - 0.25 * S;
  const tabletL = L.slabL - (L.hasMemorialStele ? 0.52 * S : 0.28 * S);
  const tabletH = 0.020 * S;
  const tabletZ = L.hasMemorialStele ? 0.11 * S : 0.0;
  const tabletGeo = bakeConvexEdgeHighlight(makeRoundedBox(tabletW, tabletH, tabletL, 0.006 * S, 1, 2.6));
  const tabletMesh = markNamedPart(makeMesh('grave_epitaph_tablet', tabletGeo, matStoneDark));
  tabletMesh.position.set(0, L.bedFloorY + tabletH * 0.5 + 0.002 * S, tabletZ);
  tabletMesh.rotation.set(0.008, 0, -0.012);
  baseGroup.add(tabletMesh);
  tabletGeo.dispose();

  mountSurfaceDecal('grave_epitaph_inscription', tabletMesh, matEpitaphDecal, [tabletW * 0.88, tabletL * 0.88], {
    face: '+y',
    surfaceOffset: 0.0045 * S,
    parent: baseGroup
  });

  // Raised weathered stone cross relief on upper ledger bed
  const crossVGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.028 * S, 0.28 * S, 0.008 * S, 1, 2.6));
  const crossHGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.026 * S, 0.064 * S, 0.008 * S, 1, 2.6));
  const crossZ = tabletZ - tabletL * 0.26;
  const crossV = makeMesh('slab_relief_cross_v', crossVGeo, matStone);
  crossV.position.set(0, L.bedFloorY + tabletH + 0.010 * S, crossZ);
  crossV.rotation.set(0.008, 0, -0.012);
  baseGroup.add(crossV);

  const crossH = makeMesh('slab_relief_cross_h', crossHGeo, matStone);
  crossH.position.set(0, L.bedFloorY + tabletH + 0.011 * S, crossZ - 0.035 * S);
  crossH.rotation.set(0.008, 0, -0.012);
  baseGroup.add(crossH);
  crossVGeo.dispose();
  crossHGeo.dispose();

  // Cracked & settled front-right stone corner wedge for unmistakable weathered silhouette
  const crackWedgeGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.22 * S, L.slabH * 0.86, 0.24 * S, 0.014 * S, 1, 2.4)));
  const crackWedge = markNamedPart(makeMesh('grave_cracked_corner', crackWedgeGeo, matStone));
  crackWedge.position.set(L.slabW * 0.42, L.slabCenterY - 0.018 * S, L.slabL * 0.44);
  crackWedge.rotation.set(0.075, -0.06, -0.055);
  baseGroup.add(crackWedge);
  crackWedgeGeo.dispose();

  // Forged iron crypt lifting rings on front (+Z) and rear (-Z) faces
  const rosetteGeo = bakeConvexEdgeHighlight(makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.058 * S, 0.014 * S], [0.036 * S, 0.026 * S], [0, 0.028 * S]
  ], 10));
  const rRing = 0.052 * S;
  const ringGeo = new THREE.TorusGeometry(rRing, 0.012 * S, 8, 14);
  for (const [sideTag, sz] of [['front', 1], ['rear', -1]]) {
    const rosette = makeMesh(`crypt_ring_plate_${sideTag}`, rosetteGeo, matBrass);
    rosette.rotation.x = sz > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
    rosette.position.set(0, L.curbUpY + 0.01 * S, sz * (L.slabL * 0.5 + 0.016 * S));
    baseGroup.add(rosette);

    const ring = makeMesh(`crypt_pull_ring_${sideTag}`, ringGeo, matIron);
    ring.position.set(0, L.curbUpY - 0.030 * S, sz * (L.slabL * 0.5 + 0.034 * S));
    ring.rotation.x = sz * 0.22;
    baseGroup.add(ring);
  }
  rosetteGeo.dispose();
  ringGeo.dispose();

  // 4. Organic Moss Cushions & Fallen Stone Debris Chips (Front, Sides & Back)
  const mossSpots = [
    [-L.slabW * 0.44, L.slabTopY - 0.008 * S, L.slabL * 0.24, 0.13, 1.3, 0.42, 1.15, 11],
    [L.slabW * 0.42, L.plinthTopY + 0.005 * S, -L.slabL * 0.28, 0.14, 1.2, 0.45, 1.35, 23],
    [-L.slabW * 0.46, L.curbLowTopY + 0.006 * S, -L.slabL * 0.42, 0.15, 1.4, 0.46, 1.25, 37],
    [L.slabW * 0.22, L.earthH - 0.005 * S, L.slabL * 0.54, 0.12, 1.5, 0.38, 1.1, 49],
    [-L.slabW * 0.16, L.earthH - 0.005 * S, -L.slabL * 0.54, 0.14, 1.6, 0.42, 1.1, 61]
  ];
  for (const [idx, [mx, my, mz, mr, sx, sy, sz, mSeed]] of mossSpots.entries()) {
    const mGeo = makeSmoothBlob(mr * S, {
      wSeg: 10, hSeg: 7, amp: 0.16, freq: 2.8, scaleX: sx, scaleY: sy, scaleZ: sz, seed: mSeed
    });
    const mossMesh = makeMesh(`grave_moss_tuft_${idx + 1}`, mGeo, matMoss);
    mossMesh.position.set(mx, my, mz);
    mossMesh.rotation.y = rand() * Math.PI * 2;
    baseGroup.add(mossMesh);
    mGeo.dispose();
  }

  const debrisSpecs = [
    [L.slabW * 0.56, 0.036 * S, L.slabL * 0.48, 0.055 * S],
    [L.slabW * 0.48, 0.028 * S, L.slabL * 0.56, 0.042 * S],
    [-L.slabW * 0.56, 0.032 * S, -L.slabL * 0.34, 0.048 * S]
  ];
  for (const [idx, [dx, dy, dz, rDebris]] of debrisSpecs.entries()) {
    const dGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(rDebris, 0)));
    const chip = makeMesh(`weathered_stone_chip_${idx + 1}`, dGeo, idx === 1 ? matStoneDark : matStone);
    chip.position.set(dx, dy, dz);
    chip.scale.set(1.25, 0.65, 1.05);
    chip.rotation.set(0.2 * idx, 0.9 * idx, 0.15 * idx);
    baseGroup.add(chip);
    dGeo.dispose();
  }

  // 5. Optional Gothic Arched Memorial Stele (Structure Knob 1)
  let steleGroup = null;
  if (L.hasMemorialStele) {
    steleGroup = makeGroup('memorial_stele_group');
    animGroup.add(steleGroup);

    const hw = L.steleW * 0.5;
    const stelePts = [
      [-hw, 0],
      [hw, 0],
      [hw * 0.96, L.steleH * 0.64],
      [hw * 0.72, L.steleH * 0.84],
      [0, L.steleH],
      [-hw * 0.72, L.steleH * 0.84],
      [-hw * 0.96, L.steleH * 0.64]
    ];
    const steleGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(stelePts, L.steleD, 0.016 * S, {
      axis: 'z', cornerRadius: 0.018 * S, bevelSegments: 2
    }));
    const steleMesh = markNamedPart(makeMesh('memorial_stele_body', steleGeo, matStone));
    steleMesh.position.set(0, L.slabTopY - 0.035 * S, L.steleZ);
    steleMesh.rotation.set(-0.028, 0, 0.014);
    steleGroup.add(steleMesh);
    steleGeo.dispose();

    const steleBaseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.steleW + 0.09 * S, 0.11 * S, L.steleD + 0.09 * S, 0.014 * S, {
      segments: 2, smoothness: 2.4, taper: 0.92
    }));
    const steleBase = makeMesh('memorial_stele_collar', steleBaseGeo, matStoneDark);
    steleBase.position.set(0, L.slabTopY + 0.032 * S, L.steleZ);
    steleGroup.add(steleBase);
    steleBaseGeo.dispose();

    // Front circular stone crest medallion + decal
    const medRadius = 0.14 * S;
    const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [medRadius, 0], [medRadius * 0.95, 0.022 * S], [medRadius * 0.78, 0.028 * S], [0, 0.028 * S]
    ], 16));
    const medMesh = markNamedPart(makeMesh('stele_front_medallion', medGeo, matStoneDark));
    medMesh.rotation.x = Math.PI * 0.5;
    medMesh.position.set(0, L.slabTopY + L.steleH * 0.54, L.steleZ + L.steleD * 0.5 + 0.008 * S);
    steleGroup.add(medMesh);
    medGeo.dispose();

    mountSurfaceDecal('stele_crest_emblem', medMesh, matCrestDecal, [medRadius * 1.56, medRadius * 1.56], {
      face: '+y',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: steleGroup
    });

    // Rear (-Z) recessed stonework panel + moss drape for back_34 richness
    const rearPanelGeo = makeRecessedPanel(L.steleW * 0.62, L.steleH * 0.54, 0.036 * S, 0.035 * S, 0.016 * S, 0.008 * S, { upAxis: '-z' });
    const rearPanel = makeMesh('stele_rear_panel', rearPanelGeo, matStoneDark);
    rearPanel.position.set(0, L.slabTopY + L.steleH * 0.42, L.steleZ - L.steleD * 0.5 - 0.006 * S);
    rearPanel.rotation.set(-0.028, 0, 0.014);
    steleGroup.add(rearPanel);
    rearPanelGeo.dispose();

    const rearMossGeo = makeSmoothBlob(0.11 * S, {
      wSeg: 10, hSeg: 7, amp: 0.18, freq: 3.0, scaleX: 1.4, scaleY: 0.7, scaleZ: 0.65, seed: 73
    });
    const rearMoss = makeMesh('stele_rear_moss', rearMossGeo, matMoss);
    rearMoss.position.set(L.steleW * 0.24, L.slabTopY + L.steleH * 0.68, L.steleZ - L.steleD * 0.46);
    steleGroup.add(rearMoss);
    rearMossGeo.dispose();

    // Wrought-iron gothic finial at stele apex
    const finialGeo = makeLatheProfile([
      [0, 0], [0.028 * S, 0], [0.022 * S, 0.04 * S], [0.014 * S, 0.14 * S], [0.024 * S, 0.18 * S], [0, 0.24 * S]
    ], 10);
    const finialY = L.slabTopY + L.steleH - 0.055 * S;
    const finial = markNamedPart(makeMesh('stele_iron_finial', finialGeo, matIron));
    finial.position.set(0, finialY, L.steleZ);
    steleGroup.add(finial);
    finialGeo.dispose();

    const finialBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.13 * S, 0.022 * S, 0.022 * S, 0.005 * S, 1, 2.6));
    const finialBar = makeMesh('stele_finial_crossbar', finialBarGeo, matIron);
    finialBar.position.set(0, finialY + 0.13 * S, L.steleZ);
    steleGroup.add(finialBar);
    finialBarGeo.dispose();
  }

  // 6. Optional Asymmetric Vigil Lantern & Melted Candles (Structure Knob 2)
  if (L.hasVigilLantern) {
    const lanternGroup = makeGroup('vigil_lantern_group');
    const lx = -L.slabW * 0.32;
    const lz = L.slabL * 0.33;
    lanternGroup.position.set(lx, L.slabTopY - 0.008 * S, lz);
    lanternGroup.rotation.y = 0.32;
    animGroup.add(lanternGroup);

    const padGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.095 * S, 0], [0.092 * S, 0.022 * S], [0.078 * S, 0.032 * S], [0, 0.032 * S]
    ], 8));
    const lanternBase = markNamedPart(makeMesh('vigil_lantern_base', padGeo, matIron));
    lanternGroup.add(lanternBase);
    padGeo.dispose();

    const lanternH = 0.22 * S;
    const glassGeo = makeRoundedBox(0.11 * S, lanternH * 0.72, 0.11 * S, 0.012 * S, 1, 2.4);
    const lanternGlass = makeMesh('vigil_lantern_glass', glassGeo, matGlass, false);
    lanternGlass.position.set(0, 0.030 * S + lanternH * 0.36, 0);
    lanternGroup.add(lanternGlass);
    glassGeo.dispose();

    // 4 wrought-iron cage struts bridging base to cap
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const px = sx * 0.062 * S;
        const pz = sz * 0.062 * S;
        makeStrutBetween(
          `vigil_lantern_strut_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`,
          [px, 0.024 * S, pz],
          [px * 0.92, 0.030 * S + lanternH * 0.76, pz * 0.92],
          0.008 * S,
          matIron,
          { embed: 0.012 * S, radialSeg: 6, parent: lanternGroup }
        );
      }
    }

    const hoodGeo = bakeConvexEdgeHighlight(makeLatheProfile([
      [0, 0], [0.105 * S, 0], [0.092 * S, 0.032 * S], [0.048 * S, 0.075 * S], [0.028 * S, 0.105 * S], [0, 0.118 * S]
    ], 8));
    const lanternHood = markNamedPart(makeMesh('vigil_lantern_hood', hoodGeo, matBrass));
    lanternHood.position.set(0, 0.028 * S + lanternH * 0.72, 0);
    lanternGroup.add(lanternHood);
    hoodGeo.dispose();

    const rLoop = 0.026 * S;
    const loopMesh = makeMesh('vigil_lantern_ring', new THREE.TorusGeometry(rLoop, 0.006 * S, 6, 12), matIron);
    loopMesh.position.set(0, 0.028 * S + lanternH * 0.72 + 0.132 * S, 0);
    lanternGroup.add(loopMesh);

    const flameGeo = makeLatheProfile([
      [0, 0], [0.024 * S, 0.016 * S], [0.018 * S, 0.048 * S], [0, 0.082 * S]
    ], 8);
    const lanternFlame = markNamedPart(makeMesh('vigil_lantern_flame', flameGeo, matGlow, false));
    lanternFlame.position.set(0, 0.056 * S, 0);
    lanternGroup.add(lanternFlame);
    flameGeo.dispose();

    // Companion melted vigil candles nestled beside the lantern
    const candleSpecs = [
      [0.12 * S, 0.06 * S, 0.026 * S, 0.105 * S, 0.04],
      [0.085 * S, 0.125 * S, 0.022 * S, 0.074 * S, -0.05]
    ];
    for (const [ci, [cx, cz, rCandle, ch, tilt]] of candleSpecs.entries()) {
      const cGeo = makeLatheProfile([
        [0, 0], [rCandle * 1.15, 0], [rCandle, ch * 0.15], [rCandle * 0.94, ch * 0.92], [rCandle * 0.76, ch], [0, ch * 0.95]
      ], 10);
      const candle = makeMesh(`vigil_candle_${ci + 1}`, cGeo, matWax);
      candle.position.set(cx, 0, cz);
      candle.rotation.z = tilt;
      lanternGroup.add(candle);
      cGeo.dispose();

      const wickFlameGeo = makeLatheProfile([
        [0, 0], [0.011 * S, 0.010 * S], [0.008 * S, 0.026 * S], [0, 0.044 * S]
      ], 6);
      const wickFlame = makeMesh(`vigil_candle_flame_${ci + 1}`, wickFlameGeo, matGlow, false);
      wickFlame.position.set(cx - Math.sin(tilt) * ch, ch - 0.004 * S, cz);
      lanternGroup.add(wickFlame);
      wickFlameGeo.dispose();
    }
  }

  // 7. Standard Sockets & Analytical Colliders
  addSocket('top_stack', animGroup, [0, L.slabTopY, 0.08 * S], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [L.slabW * 0.28, L.slabTopY, L.slabL * 0.34], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_2', animGroup, [-L.slabW * 0.26, L.slabTopY, -L.slabL * 0.24], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(baseGroup, {
    name: 'col_grave_slab_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  if (steleGroup) {
    addAutoCollider(steleGroup, {
      name: 'col_memorial_stele',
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