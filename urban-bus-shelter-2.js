// Asset: urban_bus_shelter | Pack: signage_billboard | OpenPoly3D V1.0 Recipe
// Modern stylized urban bus shelter with cantilevered canopy, backlit ad lightbox, slatted bench, LED arrival header, solar roof & route pole.
// Rig: static_diorama | Pivot: bottom-center | Align: bottom-only

export const meta = {
  id: 'urban_bus_shelter',
  name: 'Urban Bus Shelter',
  pack: 'signage_billboard',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 2.6,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'luminaire_signage', 'night_lighting', 'transit_seating'],
  sceneTags: ['urban', 'city', 'bus_shelter', 'transit', 'signage', 'billboard', 'street_furniture', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 18, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Curbside boarding zone centered in front of the shelter bay',
    seat_point_1: 'Left bench seating position for waiting commuters',
    seat_point_2: 'Right bench seating position for waiting commuters',
    roof_mount: 'Top center of the cantilevered canopy for beacons or urban props'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'metro_slate',
      options: ['metro_slate', 'civic_cobalt', 'eco_sage']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    shelterWidth: {
      type: 'number',
      group: 'proportion',
      default: 3.6,
      min: 3.0,
      max: 4.2,
      step: 0.2
    },
    hasAdLightbox: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasSolarAndBin: {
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
      max: 1.15,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Metro Slate Shelter',
      values: { colorway: 'metro_slate', accentColor: '', shelterWidth: 3.6, hasAdLightbox: true, hasSolarAndBin: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Sidewalk Stop',
      values: { colorway: 'metro_slate', accentColor: '', shelterWidth: 3.0, hasAdLightbox: false, hasSolarAndBin: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Civic Hub',
      values: { colorway: 'civic_cobalt', accentColor: '', shelterWidth: 4.2, hasAdLightbox: true, hasSolarAndBin: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Night Commuter Glow',
      values: { colorway: 'metro_slate', accentColor: '#00E5FF', shelterWidth: 3.8, hasAdLightbox: true, hasSolarAndBin: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Eco Solar Open Bay',
      values: { colorway: 'eco_sage', accentColor: '#FF9E2C', shelterWidth: 3.4, hasAdLightbox: false, hasSolarAndBin: true, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'urban_street_lamp',
    'city_bus_stop_sign',
    'sidewalk_trash_bin',
    'digital_transit_kiosk'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeBeveledExtrude,
    makeLatheProfile, makeTaperedTube, makeStrutBetween, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, markNamedPart,
    addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['metro_slate', 'civic_cobalt', 'eco_sage'], 'metro_slate');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const shelterWidth = clamp(options.shelterWidth, 3.0, 4.2, 3.6);
  const hasAdLightbox = options.hasAdLightbox !== undefined ? Boolean(options.hasAdLightbox) : true;
  const hasSolarAndBin = options.hasSolarAndBin !== undefined ? Boolean(options.hasSolarAndBin) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.85, 1.15, 1.0);

  setAppliedOptions({
    colorway, accentColor, shelterWidth, hasAdLightbox, hasSolarAndBin, nightMode, scale: S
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
    metro_slate: {
      frame: '#343C48',
      trim: '#B8C4D0',
      roofTop: '#475160',
      wood: '#9C6B3F',
      concrete: '#8A919C',
      tactile: '#E2B33C',
      posterBg: '#1D2B44',
      posterAccent: '#FF6B4A',
      glow: '#FF9E2C'
    },
    civic_cobalt: {
      frame: '#264B7A',
      trim: '#C6D2DE',
      roofTop: '#355E94',
      wood: '#A67346',
      concrete: '#9298A2',
      tactile: '#F2C14E',
      posterBg: '#1A3459',
      posterAccent: '#38BDF8',
      glow: '#00E5FF'
    },
    eco_sage: {
      frame: '#2F5C4A',
      trim: '#C9D3CC',
      roofTop: '#3F725D',
      wood: '#9E6E42',
      concrete: '#8F968E',
      tactile: '#E6B84C',
      posterBg: '#1E3D32',
      posterAccent: '#56C271',
      glow: '#FFBE42'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.metro_slate;
  const glowHex = resolveHex(accentColor, pal.glow);

  const shelterW = shelterWidth * S;
  const bayHalfW = shelterW * 0.5;
  const bayCenterX = -0.22 * S;
  const plinthW = (shelterWidth + 1.18) * S;
  const plinthH = 0.14 * S;
  const plinthD = 1.98 * S;
  const baseY = plinthH - 0.015 * S;
  const postH = 2.36 * S;
  const backZ = -0.58 * S;
  const frontEaveZ = 0.78 * S;
  const roofY = baseY + postH + 0.06 * S;
  const roofW = shelterW + 0.36 * S;
  const roofD = 1.68 * S;
  const roofH = 0.15 * S;
  const roofTiltX = -0.055;
  const benchY = baseY + 0.45 * S;
  const benchZ = -0.24 * S;
  const poleX = bayCenterX + bayHalfW + 0.44 * S;
  const poleZ = 0.34 * S;
  const binX = bayCenterX + bayHalfW + 0.44 * S;
  const binZ = -0.32 * S;

  const L = strictLayout({
    S,
    shelterW,
    bayHalfW,
    bayCenterX,
    plinthW,
    plinthH,
    plinthD,
    baseY,
    postH,
    backZ,
    frontEaveZ,
    roofY,
    roofW,
    roofD,
    roofH,
    roofTiltX,
    benchY,
    benchZ,
    poleX,
    poleZ,
    binX,
    binZ,
    smoothness: roleProfile.smoothness || 2.4
  });

  const matConcrete = makeMat('mat_shelter_concrete', 'stone_mineral', {
    color: pal.concrete, roughness: 0.88, metalness: 0.02, weathering: 'subtle'
  });
  const matTactile = makeMat('mat_shelter_tactile', 'primary_surface', {
    color: pal.tactile, roughness: 0.80, metalness: 0.02
  });
  const matFrame = makeMat('mat_shelter_frame', 'metal_hardware', {
    color: pal.frame, roughness: 0.30, metalness: 0.54, hdrMetalness: 0.86
  });
  const matSteel = makeMat('mat_shelter_steel', 'metal_hardware', {
    color: pal.trim, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
  });
  const matRoofTop = makeMat('mat_shelter_roof_top', 'secondary_trim', {
    color: pal.roofTop, roughness: 0.42, metalness: 0.38, hdrMetalness: 0.68, microKind: 'panel_lines'
  });
  const matWood = makeMat('mat_shelter_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.72, metalness: 0.02
  });
  const matSolar = makeMat('mat_shelter_solar', 'secondary_trim', {
    color: '#1C2E4A', roughness: 0.18, metalness: 0.42, hdrMetalness: 0.74, microKind: 'panel_lines'
  });
  const matGlass = makeMat('mat_shelter_glass', 'glass_clear', {
    color: '#9AD8F5', roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.34, depthWrite: false
  });
  const matLed = makeMat('mat_shelter_led', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.06,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });

  const matAdPoster = makeCanvasDecal('mat_shelter_ad_poster', (ctx2d, w, h) => {
    const grad = ctx2d.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, pal.posterBg);
    grad.addColorStop(1, '#101828');
    ctx2d.fillStyle = grad;
    ctx2d.fillRect(0, 0, w, h);

    ctx2d.strokeStyle = pal.posterAccent;
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(18, 18, w - 36, h - 36);

    ctx2d.fillStyle = pal.posterAccent;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.36, w * 0.26, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#F8FAFC';
    ctx2d.fillRect(w * 0.24, h * 0.29, w * 0.52, h * 0.14);
    ctx2d.fillStyle = pal.posterBg;
    ctx2d.fillRect(w * 0.28, h * 0.31, w * 0.18, h * 0.065);
    ctx2d.fillRect(w * 0.50, h * 0.31, w * 0.22, h * 0.065);
    ctx2d.fillStyle = '#E2B33C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.32, h * 0.43, w * 0.045, 0, Math.PI * 2);
    ctx2d.arc(w * 0.68, h * 0.43, w * 0.045, 0, Math.PI * 2);
    ctx2d.fill();

    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 46px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('METRO EXPRESS', w * 0.5, h * 0.62, w - 72);

    ctx2d.fillStyle = pal.posterAccent;
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('CLEAN CITY TRANSIT', w * 0.5, h * 0.72, w - 80);

    ctx2d.fillStyle = '#CBD5E1';
    ctx2d.font = '24px sans-serif';
    ctx2d.fillText('EVERY 5 MIN  •  24/7', w * 0.5, h * 0.83, w - 80);
  }, {
    width: 384, height: 512, transparent: false, roughness: 0.28, metalness: 0.04,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.12,
    nightEmissive: '#FFF4E0', nightEmissiveIntensity: 0.72
  });

  const matRouteMap = makeCanvasDecal('mat_shelter_route_map', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#F4F7FA';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = pal.frame;
    ctx2d.fillRect(0, 0, w, 74);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 30px sans-serif';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('CITY BUS NETWORK', 28, 48, w - 56);

    const drawRoute = (pts, col) => {
      ctx2d.strokeStyle = col;
      ctx2d.lineWidth = 10;
      ctx2d.lineCap = 'round';
      ctx2d.lineJoin = 'round';
      ctx2d.beginPath();
      pts.forEach(([px, py], i) => { if (i === 0) ctx2d.moveTo(px, py); else ctx2d.lineTo(px, py); });
      ctx2d.stroke();
      pts.forEach(([px, py]) => {
        ctx2d.fillStyle = '#FFFFFF';
        ctx2d.beginPath();
        ctx2d.arc(px, py, 9, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = col;
        ctx2d.lineWidth = 4;
        ctx2d.stroke();
      });
    };
    drawRoute([[54, 150], [160, 150], [260, 210], [450, 210]], '#2F6FD6');
    drawRoute([[54, 290], [180, 290], [260, 210], [380, 130], [458, 130]], '#E04848');
    drawRoute([[110, 340], [220, 260], [340, 260], [456, 330]], '#3B8C5A');

    ctx2d.fillStyle = '#334155';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('LINE 42  •  CENTRAL STATION', 28, h - 24, w - 56);
  }, {
    width: 512, height: 384, transparent: false, roughness: 0.36, metalness: 0.02,
    dayEmissive: '#FFFFFF', dayEmissiveIntensity: 0.08,
    nightEmissive: '#EBF5FF', nightEmissiveIntensity: 0.45
  });

  const matArrivalLed = makeCanvasDecal('mat_shelter_arrival_led', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#12161E';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#334155';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 40px monospace';
    ctx2d.textAlign = 'left';
    ctx2d.fillText('42  CENTRAL   3 MIN', 28, 66, w - 56);
    ctx2d.fillStyle = '#CBD5E1';
    ctx2d.font = 'bold 26px monospace';
    ctx2d.fillText('18  HARBOR    9 MIN', 28, 114, w - 56);
  }, {
    width: 512, height: 144, transparent: false, roughness: 0.20, metalness: 0.08,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  const matBusSign = makeCanvasDecal('mat_shelter_bus_sign', (ctx2d, w, h) => {
    ctx2d.fillStyle = pal.frame;
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#FFFFFF';
    ctx2d.lineWidth = 10;
    ctx2d.strokeRect(14, 14, w - 28, h - 28);
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.fillRect(w * 0.25, h * 0.16, w * 0.50, h * 0.36);
    ctx2d.fillStyle = pal.frame;
    ctx2d.fillRect(w * 0.30, h * 0.22, w * 0.40, h * 0.15);
    ctx2d.fillStyle = '#E2B33C';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.34, h * 0.44, 12, 0, Math.PI * 2);
    ctx2d.arc(w * 0.66, h * 0.44, 12, 0, Math.PI * 2);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFFFFF';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('BUS STOP', w * 0.5, h * 0.72, w - 48);
    ctx2d.fillStyle = '#E2B33C';
    ctx2d.font = 'bold 34px sans-serif';
    ctx2d.fillText('42 / 18', w * 0.5, h * 0.87, w - 48);
  }, { width: 256, height: 320, transparent: false, roughness: 0.32, metalness: 0.12 });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.metro_slate;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_shelter_frame) matByName.mat_shelter_frame.color.set(p.frame);
    if (matByName.mat_shelter_steel) matByName.mat_shelter_steel.color.set(p.trim);
    if (matByName.mat_shelter_roof_top) matByName.mat_shelter_roof_top.color.set(p.roofTop);
    if (matByName.mat_shelter_wood) matByName.mat_shelter_wood.color.set(p.wood);
    if (matByName.mat_shelter_concrete) matByName.mat_shelter_concrete.color.set(p.concrete);
    if (matByName.mat_shelter_tactile) matByName.mat_shelter_tactile.color.set(p.tactile);
    if (matByName.mat_shelter_led) {
      matByName.mat_shelter_led.color.set(gHex);
      setDayEmissive(matByName.mat_shelter_led, gHex, 0.24);
      setNightEmissive(matByName.mat_shelter_led, gHex, 1.55);
    }
    if (matByName.mat_shelter_arrival_led) {
      setDayEmissive(matByName.mat_shelter_arrival_led, gHex, 0.42);
      setNightEmissive(matByName.mat_shelter_arrival_led, gHex, 1.35);
    }
  });

  // 1. Sidewalk Plinth, Curb Edge & Tactile Warning Strip
  const plinthMesh = markNamedPart(makeMesh(
    'shelter_sidewalk_plinth',
    makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.03 * S, 2, L.smoothness),
    matConcrete
  ));
  plinthMesh.position.set(0, L.plinthH * 0.5, 0);
  animGroup.add(plinthMesh);

  const curbMesh = makeMesh(
    'shelter_front_curb',
    bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.04 * S, L.plinthH - 0.014 * S, 0.14 * S, 0.022 * S, 2, 2.5)),
    matConcrete
  );
  curbMesh.position.set(0, (L.plinthH - 0.014 * S) * 0.5, L.plinthD * 0.5 + 0.04 * S);
  animGroup.add(curbMesh);

  const tactileStrip = makeMesh(
    'shelter_tactile_strip',
    makeRoundedBox(L.shelterW + 0.22 * S, 0.016 * S, 0.24 * S, 0.005 * S, 1, 2.6),
    matTactile
  );
  tactileStrip.position.set(L.bayCenterX, L.plinthH + 0.006 * S, L.plinthD * 0.5 - 0.26 * S);
  animGroup.add(tactileStrip);

  // 2. Rear Structural Columns, Baseplates, Gussets & Horizontal Transoms
  const colXs = [
    L.bayCenterX - L.bayHalfW + 0.09 * S,
    L.bayCenterX,
    L.bayCenterX + L.bayHalfW - 0.09 * S
  ];
  const colGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, L.postH, 0.13 * S, 0.022 * S, 2, 2.5));
  const flangeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.042 * S, 0.24 * S, 0.012 * S, 1, 2.6));
  const rivetGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
  const gussetGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0], [0.18 * S, 0], [0, 0.26 * S]],
    0.032 * S, 0.006 * S, { axis: 'x', cornerRadius: 0.008 * S, bevelSegments: 1 }
  ));

  for (const [ci, cx] of colXs.entries()) {
    const col = markNamedPart(makeMesh(`shelter_rear_column_${ci + 1}`, colGeo, matFrame));
    col.position.set(cx, L.baseY + L.postH * 0.5, L.backZ);
    animGroup.add(col);

    const flange = makeMesh(`shelter_col_flange_${ci + 1}`, flangeGeo, matSteel);
    flange.position.set(cx, L.baseY + 0.021 * S, L.backZ);
    animGroup.add(flange);

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const bolt = makeMesh(`shelter_col_bolt_${ci + 1}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matFrame);
        bolt.position.set(cx + sx * 0.075 * S, L.baseY + 0.044 * S, L.backZ + sz * 0.085 * S);
        animGroup.add(bolt);
      }
    }

    const gusset = makeMesh(`shelter_rear_gusset_${ci + 1}`, gussetGeo, matSteel);
    gusset.position.set(cx, L.baseY + L.postH - 0.30 * S, L.backZ - 0.05 * S);
    gusset.rotation.y = Math.PI;
    animGroup.add(gusset);
  }
  colGeo.dispose();
  flangeGeo.dispose();
  gussetGeo.dispose();

  const spanW = (colXs[1] - colXs[0]) - 0.11 * S;
  const railGeo = bakeConvexEdgeHighlight(makeRoundedBox(spanW, 0.068 * S, 0.078 * S, 0.014 * S, 1, 2.5));
  for (const [bi, bx] of [(colXs[0] + colXs[1]) * 0.5, (colXs[1] + colXs[2]) * 0.5].entries()) {
    const topRail = makeMesh(`shelter_back_top_rail_${bi + 1}`, railGeo, matFrame);
    topRail.position.set(bx, L.baseY + L.postH - 0.12 * S, L.backZ);
    const botRail = makeMesh(`shelter_back_bot_rail_${bi + 1}`, railGeo, matFrame);
    botRail.position.set(bx, L.baseY + 0.18 * S, L.backZ);
    animGroup.add(topRail, botRail);
  }
  railGeo.dispose();

  // 3. Cantilever Roof Arms, Main Canopy, Cornice Trim, Recessed Ceiling LED & Back Downspout
  const armPts = [
    [-0.18 * S, -0.11 * S],
    [1.36 * S, -0.02 * S],
    [1.36 * S, 0.055 * S],
    [-0.18 * S, 0.10 * S]
  ];
  const armGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(armPts, 0.076 * S, 0.014 * S, { axis: 'x', cornerRadius: 0.016 * S, bevelSegments: 1 }));
  for (const [ai, ax] of colXs.entries()) {
    const arm = makeMesh(`shelter_cantilever_arm_${ai + 1}`, armGeo, matFrame);
    arm.position.set(ax, L.baseY + L.postH - 0.02 * S, L.backZ);
    animGroup.add(arm);
  }
  armGeo.dispose();

  const roofCenterZ = (L.backZ - 0.16 * S + L.frontEaveZ) * 0.5;
  const canopyGroup = makeMesh(
    'shelter_canopy_deck',
    bakeConvexEdgeHighlight(makeRoundedBox(L.roofW, L.roofH, L.roofD, 0.042 * S, 2, L.smoothness)),
    matRoofTop
  );
  canopyGroup.position.set(L.bayCenterX, L.roofY, roofCenterZ);
  canopyGroup.rotation.x = L.roofTiltX;
  markNamedPart(canopyGroup);
  animGroup.add(canopyGroup);

  const roofFascia = makeMesh(
    'shelter_canopy_fascia',
    bakeConvexEdgeHighlight(makeRoundedBox(L.roofW + 0.036 * S, 0.072 * S, L.roofD + 0.036 * S, 0.022 * S, 2, 2.5)),
    matSteel
  );
  roofFascia.position.set(L.bayCenterX, L.roofY + 0.012 * S, roofCenterZ);
  roofFascia.rotation.x = L.roofTiltX;
  animGroup.add(roofFascia);

  const roofGutter = makeMesh(
    'shelter_rear_gutter',
    makeRoundedBox(L.roofW - 0.06 * S, 0.056 * S, 0.095 * S, 0.014 * S, 1, 2.5),
    matFrame
  );
  roofGutter.position.set(L.bayCenterX, L.roofY - 0.055 * S, roofCenterZ - L.roofD * 0.5 + 0.04 * S);
  animGroup.add(roofGutter);

  const ledHousing = makeMesh(
    'shelter_ceiling_led_housing',
    makeRoundedBox(L.shelterW * 0.78, 0.038 * S, 0.18 * S, 0.010 * S, 1, 2.6),
    matFrame
  );
  ledHousing.position.set(L.bayCenterX, L.roofY - L.roofH * 0.5 - 0.014 * S, roofCenterZ + 0.08 * S);
  ledHousing.rotation.x = L.roofTiltX;
  animGroup.add(ledHousing);

  const ledStrip = markNamedPart(makeMesh(
    'shelter_ceiling_led_strip',
    makeRoundedBox(L.shelterW * 0.72, 0.022 * S, 0.11 * S, 0.008 * S, 1, 2.6),
    matLed,
    false
  ));
  ledStrip.position.set(L.bayCenterX, L.roofY - L.roofH * 0.5 - 0.028 * S, roofCenterZ + 0.08 * S);
  ledStrip.rotation.x = L.roofTiltX;
  animGroup.add(ledStrip);

  // Back-3/4 utility detail: electrical junction box, conduit pipe, and rainwater downspout
  const jBox = markNamedPart(makeMesh(
    'shelter_rear_junction_box',
    makeRecessedPanel(0.28 * S, 0.38 * S, 0.12 * S, 0.03 * S, 0.04 * S, 0.012 * S, { upAxis: '-z' }),
    matSteel
  ));
  jBox.position.set(colXs[1], L.baseY + 0.92 * S, L.backZ - 0.11 * S);
  animGroup.add(jBox);

  const conduitGeo = makeTaperedTube(
    [
      [colXs[1], L.baseY + 1.08 * S, L.backZ - 0.095 * S],
      [colXs[1], L.baseY + L.postH - 0.14 * S, L.backZ - 0.095 * S],
      [colXs[1], L.baseY + L.postH - 0.02 * S, L.backZ - 0.02 * S]
    ],
    0.018 * S, 10, 8
  );
  animGroup.add(makeMesh('shelter_rear_conduit', conduitGeo, matSteel));
  conduitGeo.dispose();

  const downspoutGeo = makeTaperedTube(
    [
      [colXs[2] + 0.08 * S, L.roofY - 0.06 * S, L.backZ - 0.09 * S],
      [colXs[2] + 0.08 * S, L.baseY + 0.14 * S, L.backZ - 0.09 * S],
      [colXs[2] + 0.08 * S, L.baseY + 0.04 * S, L.backZ - 0.18 * S]
    ],
    0.026 * S, 10, 8
  );
  animGroup.add(makeMesh('shelter_rain_downspout', downspoutGeo, matFrame));
  downspoutGeo.dispose();

  // 4. Tempered Glass Back Panels + Spider Clamps + Route Map Case
  const glassW = spanW - 0.04 * S;
  const glassH = L.postH - 0.42 * S;
  const glassGeo = makeRoundedBox(glassW, glassH, 0.024 * S, 0.008 * S, 1, 2.8);
  const clampGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.064 * S, 0.056 * S, 0.058 * S, 0.010 * S, 1, 2.6));
  for (const [gi, gx] of [(colXs[0] + colXs[1]) * 0.5, (colXs[1] + colXs[2]) * 0.5].entries()) {
    const pane = markNamedPart(makeMesh(`shelter_back_glass_${gi + 1}`, glassGeo, matGlass, false));
    pane.position.set(gx, L.baseY + 0.22 * S + glassH * 0.5, L.backZ);
    animGroup.add(pane);

    for (const sx of [-1, 1]) {
      for (const cy of [L.baseY + 0.42 * S, L.baseY + L.postH - 0.36 * S]) {
        const cl = makeMesh(`shelter_glass_clamp_${gi + 1}_${sx > 0 ? 'l' : 'r'}_${cy > 1.2 * S ? 't' : 'b'}`, clampGeo, matSteel);
        cl.position.set(gx + sx * (glassW * 0.5 - 0.01 * S), cy, L.backZ);
        animGroup.add(cl);
      }
    }
  }
  glassGeo.dispose();

  const mapCaseX = (colXs[1] + colXs[2]) * 0.5;
  const mapCaseY = L.baseY + 1.44 * S;
  const mapCase = markNamedPart(makeMesh(
    'shelter_route_map_case',
    makeRecessedPanel(0.84 * S, 0.64 * S, 0.072 * S, 0.045 * S, 0.032 * S, 0.012 * S),
    matFrame
  ));
  mapCase.position.set(mapCaseX, mapCaseY, L.backZ + 0.048 * S);
  animGroup.add(mapCase);
  mountSurfaceDecal('shelter_route_map_decal', mapCase, matRouteMap, [0.72 * S, 0.52 * S], {
    face: '+z', insideRecess: true, recessDepth: 0.032 * S, surfaceOffset: 0.005 * S, parent: animGroup
  });

  // 5. Left End Module: Illuminated Ad Lightbox OR Open Side Windscreen
  const leftEndX = colXs[0];
  if (hasAdLightbox) {
    const lbW = 0.24 * S;
    const lbH = 1.98 * S;
    const lbD = 1.18 * S;
    const lbCenterZ = L.backZ + lbD * 0.5 - 0.04 * S;
    const lbCenterY = L.baseY + 0.14 * S + lbH * 0.5;

    const lbBody = markNamedPart(makeMesh(
      'shelter_ad_lightbox',
      bakeConvexEdgeHighlight(makeRoundedBox(lbW, lbH, lbD, 0.032 * S, 2, L.smoothness)),
      matFrame
    ));
    lbBody.position.set(leftEndX, lbCenterY, lbCenterZ);
    animGroup.add(lbBody);

    const lbTrimGeo = makeRoundedBox(0.032 * S, lbH - 0.08 * S, lbD - 0.08 * S, 0.016 * S, 1, 2.5);
    for (const sgn of [-1, 1]) {
      const bezel = makeMesh(`shelter_ad_bezel_${sgn > 0 ? 'in' : 'out'}`, lbTrimGeo, matSteel);
      bezel.position.set(leftEndX + sgn * (lbW * 0.5 - 0.004 * S), lbCenterY, lbCenterZ);
      animGroup.add(bezel);
    }
    lbTrimGeo.dispose();

    mountSurfaceDecal('shelter_ad_poster_outer', lbBody, matAdPoster, [lbD - 0.20 * S, lbH - 0.22 * S], {
      face: '-x', surfaceOffset: 0.018 * S, parent: animGroup
    });
    mountSurfaceDecal('shelter_ad_poster_inner', lbBody, matAdPoster, [lbD - 0.20 * S, lbH - 0.22 * S], {
      face: '+x', surfaceOffset: 0.018 * S, parent: animGroup
    });

    const footPedGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.18 * S, 0.24 * S, 0.018 * S, 1, 2.5));
    for (const sz of [-0.34 * S, 0.34 * S]) {
      const ped = makeMesh(`shelter_ad_foot_${sz > 0 ? 'f' : 'b'}`, footPedGeo, matSteel);
      ped.position.set(leftEndX, L.baseY + 0.09 * S, lbCenterZ + sz);
      animGroup.add(ped);
    }
    footPedGeo.dispose();

    makeStrutBetween(
      'shelter_ad_top_tie',
      [leftEndX, lbCenterY + lbH * 0.5 - 0.04 * S, lbCenterZ + 0.36 * S],
      [leftEndX, L.roofY - 0.04 * S, lbCenterZ + 0.36 * S],
      0.028 * S, matSteel, { parent: animGroup, embed: 0.025 * S }
    );
  } else {
    const frontPost = markNamedPart(makeMesh(
      'shelter_side_front_post',
      bakeConvexEdgeHighlight(makeRoundedBox(0.095 * S, L.postH - 0.04 * S, 0.095 * S, 0.018 * S, 2, 2.5)),
      matFrame
    ));
    frontPost.position.set(leftEndX, L.baseY + (L.postH - 0.04 * S) * 0.5, L.backZ + 1.02 * S);
    animGroup.add(frontPost);

    const sideGlass = makeMesh(
      'shelter_side_windscreen',
      makeRoundedBox(0.024 * S, glassH, 0.90 * S, 0.008 * S, 1, 2.8),
      matGlass,
      false
    );
    sideGlass.position.set(leftEndX, L.baseY + 0.22 * S + glassH * 0.5, L.backZ + 0.51 * S);
    animGroup.add(sideGlass);

    for (const cy of [L.baseY + 0.42 * S, L.baseY + L.postH - 0.36 * S]) {
      const scl = makeMesh(`shelter_side_clamp_${cy > 1.2 * S ? 't' : 'b'}`, clampGeo, matSteel);
      scl.position.set(leftEndX, cy, L.backZ + 0.96 * S);
      animGroup.add(scl);
    }
  }
  clampGeo.dispose();

  // 6. Slatted Timber & Brushed Steel Commuter Bench
  const benchW = L.shelterW * 0.56;
  const benchCenterX = L.bayCenterX + L.bayHalfW * 0.28;
  const seatSlatGeo = bakeConvexEdgeHighlight(makeRoundedBox(benchW, 0.042 * S, 0.092 * S, 0.012 * S, 2, 2.4));
  for (let si = 0; si < 4; si++) {
    const slat = makeMesh(`shelter_bench_seat_${si + 1}`, seatSlatGeo, matWood);
    slat.position.set(benchCenterX, L.benchY, L.benchZ - 0.15 * S + si * 0.106 * S);
    animGroup.add(slat);
  }
  const backSlatGeo = bakeConvexEdgeHighlight(makeRoundedBox(benchW, 0.088 * S, 0.036 * S, 0.010 * S, 2, 2.4));
  for (let bi = 0; bi < 2; bi++) {
    const bSlat = makeMesh(`shelter_bench_back_${bi + 1}`, backSlatGeo, matWood);
    bSlat.position.set(benchCenterX, L.benchY + 0.18 * S + bi * 0.115 * S, L.benchZ - 0.22 * S - bi * 0.018 * S);
    bSlat.rotation.x = -0.14;
    animGroup.add(bSlat);
  }
  seatSlatGeo.dispose();
  backSlatGeo.dispose();

  const legXOffsets = [-benchW * 0.40, 0, benchW * 0.40];
  const legFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, L.benchY - L.baseY + 0.01 * S, 0.36 * S, 0.014 * S, 1, 2.5));
  const armRestGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.18 * S, 0.34 * S, 0.014 * S, 1, 2.5));
  for (const [li, dx] of legXOffsets.entries()) {
    const leg = markNamedPart(makeMesh(`shelter_bench_leg_${li + 1}`, legFrameGeo, matFrame));
    leg.position.set(benchCenterX + dx, L.baseY + (L.benchY - L.baseY) * 0.5, L.benchZ);
    animGroup.add(leg);

    const armR = makeMesh(`shelter_bench_armrest_${li + 1}`, armRestGeo, matSteel);
    armR.position.set(benchCenterX + dx, L.benchY + 0.10 * S, L.benchZ - 0.02 * S);
    animGroup.add(armR);
  }
  legFrameGeo.dispose();
  armRestGeo.dispose();

  // 7. Overhead Digital Next-Bus Arrival LED Display
  const ledBoxW = 1.24 * S;
  const ledBoxH = 0.28 * S;
  const ledBoxD = 0.14 * S;
  const ledBoxX = L.bayCenterX + L.bayHalfW * 0.28;
  const ledBoxY = L.roofY - L.roofH * 0.5 - 0.22 * S;
  const ledBoxZ = L.frontEaveZ - 0.24 * S;
  const arrivalBox = markNamedPart(makeMesh(
    'shelter_arrival_display',
    bakeConvexEdgeHighlight(makeRoundedBox(ledBoxW, ledBoxH, ledBoxD, 0.022 * S, 2, 2.5)),
    matFrame
  ));
  arrivalBox.position.set(ledBoxX, ledBoxY, ledBoxZ);
  animGroup.add(arrivalBox);

  mountSurfaceDecal('shelter_arrival_led_face', arrivalBox, matArrivalLed, [ledBoxW - 0.10 * S, ledBoxH - 0.06 * S], {
    face: '+z', surfaceOffset: 0.006 * S, parent: animGroup
  });
  for (const sx of [-0.42 * S, 0.42 * S]) {
    makeStrutBetween(
      `shelter_arrival_hanger_${sx > 0 ? 'l' : 'r'}`,
      [ledBoxX + sx, ledBoxY + ledBoxH * 0.5 - 0.01 * S, ledBoxZ],
      [ledBoxX + sx, L.roofY - 0.02 * S, ledBoxZ],
      0.018 * S, matSteel, { parent: animGroup, embed: 0.02 * S }
    );
  }

  // 8. Optional Solar Roof Array, Bus Stop Sign Pole & Street Litter Bin
  if (hasSolarAndBin) {
    // 8a. Twin rooftop photovoltaic solar panels
    const panelW = L.shelterW * 0.38;
    const panelD = L.roofD * 0.62;
    const solarFrameGeo = bakeConvexEdgeHighlight(makeRoundedBox(panelW + 0.05 * S, 0.045 * S, panelD + 0.05 * S, 0.012 * S, 1, 2.6));
    const solarCellGeo = makeRoundedBox(panelW - 0.02 * S, 0.026 * S, panelD - 0.02 * S, 0.006 * S, 1, 2.8);
    for (const [pi, px] of [L.bayCenterX - panelW * 0.58, L.bayCenterX + panelW * 0.58].entries()) {
      const sFrame = markNamedPart(makeMesh(`shelter_solar_frame_${pi + 1}`, solarFrameGeo, matSteel));
      sFrame.position.set(px, L.roofY + L.roofH * 0.5 + 0.055 * S, roofCenterZ - 0.04 * S);
      sFrame.rotation.x = L.roofTiltX + 0.10;
      const sCell = makeMesh(`shelter_solar_cells_${pi + 1}`, solarCellGeo, matSolar);
      sCell.position.set(px, L.roofY + L.roofH * 0.5 + 0.068 * S, roofCenterZ - 0.04 * S);
      sCell.rotation.x = L.roofTiltX + 0.10;
      animGroup.add(sFrame, sCell);
    }
    solarFrameGeo.dispose();
    solarCellGeo.dispose();

    // 8b. Bus Stop Sign Pole (strictly inside +X plinth margin)
    const rPole = 0.044 * S;
    const poleH = 2.68 * S;
    const poleGeo = makeLatheProfile([
      [0, 0],
      [rPole * 2.2, 0],
      [rPole * 2.1, 0.05 * S],
      [rPole * 1.15, 0.10 * S],
      [rPole, 0.14 * S],
      [rPole, poleH - 0.04 * S],
      [rPole * 1.25, poleH],
      [0, poleH]
    ], 12);
    const poleMesh = markNamedPart(makeMesh('shelter_bus_sign_pole', poleGeo, matSteel));
    poleMesh.position.set(L.poleX, L.baseY, L.poleZ);
    animGroup.add(poleMesh);
    poleGeo.dispose();

    const signBoard = markNamedPart(makeMesh(
      'shelter_bus_sign_board',
      bakeConvexEdgeHighlight(makeRoundedBox(0.46 * S, 0.58 * S, 0.056 * S, 0.024 * S, 2, 2.4)),
      matFrame
    ));
    signBoard.position.set(L.poleX, L.baseY + poleH - 0.34 * S, L.poleZ + 0.045 * S);
    animGroup.add(signBoard);
    mountSurfaceDecal('shelter_bus_sign_front', signBoard, matBusSign, [0.38 * S, 0.48 * S], {
      face: '+z', surfaceOffset: 0.006 * S, parent: animGroup
    });
    mountSurfaceDecal('shelter_bus_sign_back', signBoard, matBusSign, [0.38 * S, 0.48 * S], {
      face: '-z', surfaceOffset: 0.006 * S, parent: animGroup
    });

    const schedBox = makeMesh(
      'shelter_pole_timetable',
      makeRoundedBox(0.22 * S, 0.42 * S, 0.068 * S, 0.014 * S, 1, 2.5),
      matFrame
    );
    schedBox.position.set(L.poleX, L.baseY + 1.32 * S, L.poleZ + 0.048 * S);
    animGroup.add(schedBox);

    // 8c. Urban Street Litter Bin (separated cleanly behind the sign pole)
    const rBin = 0.21 * S;
    const binH = 0.88 * S;
    const binGeo = makeLatheProfile([
      [0, 0],
      [rBin * 0.92, 0],
      [rBin * 0.95, 0.08 * S],
      [rBin, 0.66 * S],
      [rBin * 1.06, 0.72 * S],
      [rBin * 0.96, 0.84 * S],
      [rBin * 0.55, binH],
      [0, binH]
    ], 14);
    const binMesh = markNamedPart(makeMesh('shelter_litter_bin', binGeo, matFrame));
    binMesh.position.set(L.binX, L.baseY, L.binZ);
    animGroup.add(binMesh);
    binGeo.dispose();

    const binBand = makeMesh(
      'shelter_litter_bin_band',
      makeRoundedBox(rBin * 2.08, 0.075 * S, rBin * 2.08, 0.09 * S, 2, 2.2),
      matTactile
    );
    binBand.position.set(L.binX, L.baseY + 0.54 * S, L.binZ);
    animGroup.add(binBand);

    const binSlot = makeMesh(
      'shelter_litter_bin_slot',
      makeRecessedPanel(0.22 * S, 0.14 * S, 0.08 * S, 0.025 * S, 0.045 * S, 0.01 * S),
      matSteel
    );
    binSlot.position.set(L.binX, L.baseY + 0.72 * S, L.binZ + rBin - 0.015 * S);
    animGroup.add(binSlot);
  }
  rivetGeo.dispose();

  // 9. Standard Sockets & Walk-In Analytical Colliders
  addSocket('front_entry', animGroup, [L.bayCenterX, L.plinthH, L.plinthD * 0.5 - 0.20 * S], [0, 0, 0], {
    accepts: ['character_rider', 'prop_small']
  });
  addSocket('seat_point_1', animGroup, [benchCenterX - benchW * 0.22, L.benchY + 0.024 * S, L.benchZ + 0.02 * S], [0, 0, 0], {
    accepts: ['character_rider']
  });
  addSocket('seat_point_2', animGroup, [benchCenterX + benchW * 0.22, L.benchY + 0.024 * S, L.benchZ + 0.02 * S], [0, 0, 0], {
    accepts: ['character_rider']
  });
  addSocket('roof_mount', animGroup, [L.bayCenterX, L.roofY + L.roofH * 0.5 + 0.04 * S, roofCenterZ], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addCollider({
    name: 'col_shelter_plinth',
    type: 'box',
    parentNode: animGroup,
    center: [0, L.plinthH * 0.5, 0],
    halfExtents: [L.plinthW * 0.5, L.plinthH * 0.5, L.plinthD * 0.5],
    layer: 'architecture'
  });
  addCollider({
    name: 'col_shelter_canopy',
    type: 'box',
    parentNode: animGroup,
    center: [L.bayCenterX, L.roofY, roofCenterZ],
    rot: [L.roofTiltX, 0, 0],
    halfExtents: [L.roofW * 0.5, L.roofH * 0.65, L.roofD * 0.5],
    layer: 'architecture'
  });
  addCollider({
    name: 'col_shelter_backwall',
    type: 'box',
    parentNode: animGroup,
    center: [L.bayCenterX, L.baseY + L.postH * 0.5, L.backZ],
    halfExtents: [L.bayHalfW, L.postH * 0.5, 0.12 * S],
    layer: 'architecture'
  });
  if (hasAdLightbox) {
    addCollider({
      name: 'col_shelter_lightbox',
      type: 'box',
      parentNode: animGroup,
      center: [leftEndX, L.baseY + 1.13 * S, L.backZ + 0.55 * S],
      halfExtents: [0.14 * S, 1.0 * S, 0.60 * S],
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