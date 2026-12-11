// Asset: terrestrial_desk_globe | Pack: science_edu | OpenPoly3D V1.0 Recipe
// Stylized artisan desk globe with 23.5° tilted spinning sphere, 3D relief continents, brass meridian arc & horizon ring.
// Hardware: handheld_showcase (ring_1_pivot axial spin, core_pivot polar finial) + label_anchor socket.

export const meta = {
  id: 'terrestrial_desk_globe',
  name: 'Terrestrial Desk Globe',
  pack: 'science_edu',
  archetype: 'web3d_showcase',
  rigClass: 'handheld_showcase',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.58,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['web3d_showcase', 'educational_prop', 'spinning_globe', 'customizable_colorway'],
  sceneTags: ['globe', 'earth', 'geography', 'science', 'education', 'desk', 'showcase'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 28, elevationDeg: 20, fillRatio: 0.72 },
  socketDescriptions: {
    label_anchor: 'Top polar finial anchor for floating geographic callouts or HUD telemetry labels'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'vintage_cartography',
      options: ['vintage_cartography', 'cobalt_ocean', 'obsidian_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    globeRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.34,
      min: 0.26,
      max: 0.42,
      step: 0.02
    },
    hasHorizonRing: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasCompassInset: {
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
      min: 0.8,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Vintage Cartography Globe',
      values: { colorway: 'vintage_cartography', accentColor: '', globeRadius: 0.34, hasHorizonRing: true, hasCompassInset: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Classroom Globe',
      values: { colorway: 'cobalt_ocean', accentColor: '', globeRadius: 0.26, hasHorizonRing: false, hasCompassInset: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Obsidian Library Globe',
      values: { colorway: 'obsidian_brass', accentColor: '', globeRadius: 0.42, hasHorizonRing: true, hasCompassInset: true, nightMode: false, scale: 1.2 }
    },
    night_or_state: {
      label: 'Illuminated Night Atlas',
      values: { colorway: 'cobalt_ocean', accentColor: '#00E5FF', globeRadius: 0.34, hasHorizonRing: true, hasCompassInset: false, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Meridian Desk Globe',
      values: { colorway: 'vintage_cartography', accentColor: '#FF9E2C', globeRadius: 0.38, hasHorizonRing: false, hasCompassInset: true, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'brass_armillary_sphere',
    'antique_desk_telescope',
    'magnetic_compass_rose',
    'periodic_table_display'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['vintage_cartography', 'cobalt_ocean', 'obsidian_brass'], 'vintage_cartography');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const globeRadius = clamp(options.globeRadius, 0.26, 0.42, 0.34);
  const hasHorizonRing = options.hasHorizonRing !== undefined ? Boolean(options.hasHorizonRing) : true;
  const hasCompassInset = options.hasCompassInset !== undefined ? Boolean(options.hasCompassInset) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.8, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, globeRadius, hasHorizonRing, hasCompassInset, nightMode, scale: S
  });

  const PALETTES = {
    vintage_cartography: {
      wood: '#7A4C2A', felt: '#2E4036', brass: '#D4A24C', iron: '#3A3532',
      ocean: '#4A8996', land: '#C7A972', ice: '#EFE9DC', glow: '#FF9E2C'
    },
    cobalt_ocean: {
      wood: '#8C5E38', felt: '#233246', brass: '#C8D0DC', iron: '#38424F',
      ocean: '#2562B8', land: '#4E9C5B', ice: '#EEF5FB', glow: '#00E5FF'
    },
    obsidian_brass: {
      wood: '#332C28', felt: '#4A242B', brass: '#E2B352', iron: '#2A2D34',
      ocean: '#242B38', land: '#C99646', ice: '#D4DCE6', glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.vintage_cartography;
  const glowHex = resolveHex(accentColor, pal.glow);

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const rGlobe = globeRadius * S;
  const rMeridian = rGlobe + 0.044 * S;
  const rHorizonIn = rMeridian + 0.026 * S;
  const rHorizonOut = rHorizonIn + 0.064 * S;
  const footH = 0.024 * S;
  const plinthH = 0.135 * S;
  const plinthTopY = footH + plinthH;
  const rBase = Math.max(0.28 * S, rGlobe * 0.82);
  const rDeck = rBase * 0.78;
  const stemH = 0.185 * S;
  const cradleY = plinthTopY + stemH;
  const globeCenterY = cradleY + rMeridian + 0.018 * S;
  const tiltRad = 23.5 * Math.PI / 180;
  const rCompass = 0.056 * S;

  const L = strictLayout({
    S, rGlobe, rMeridian, rHorizonIn, rHorizonOut,
    footH, plinthH, plinthTopY, rBase, rDeck,
    stemH, cradleY, globeCenterY, tiltRad, rCompass
  });

  const matWood = makeMat('mat_globe_wood', 'wood_natural', { color: pal.wood, roughness: 0.74, metalness: 0.03 });
  const matFelt = makeMat('mat_globe_felt', 'cloth_accent', { color: pal.felt, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold' });
  const matBrass = makeMat('mat_globe_brass', 'metal_hardware', { color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.92 });
  const matIron = makeMat('mat_globe_iron', 'secondary_trim', { color: pal.iron, roughness: 0.38, metalness: 0.50, hdrMetalness: 0.82 });
  const matOcean = makeMat('mat_globe_ocean', 'primary_surface', { color: pal.ocean, roughness: 0.22, metalness: 0.06, hdrClearcoat: 0.72 });
  const matLand = makeMat('mat_globe_land', 'organic_skin', { color: pal.land, roughness: 0.54, metalness: 0.04 });
  const matIce = makeMat('mat_globe_ice', 'stone_mineral', { color: pal.ice, roughness: 0.48, metalness: 0.02 });
  const matGlass = makeMat('mat_globe_glass', 'glass_clear', {
    color: '#AEE3FA', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.32, depthWrite: false, renderOrder: 4
  });
  const matGlow = makeMat('mat_globe_glow', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.10,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.vintage_cartography;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_globe_wood) matByName.mat_globe_wood.color.set(p.wood);
    if (matByName.mat_globe_felt) matByName.mat_globe_felt.color.set(p.felt);
    if (matByName.mat_globe_brass) matByName.mat_globe_brass.color.set(p.brass);
    if (matByName.mat_globe_iron) matByName.mat_globe_iron.color.set(p.iron);
    if (matByName.mat_globe_ocean) matByName.mat_globe_ocean.color.set(p.ocean);
    if (matByName.mat_globe_land) matByName.mat_globe_land.color.set(p.land);
    if (matByName.mat_globe_ice) matByName.mat_globe_ice.color.set(p.ice);
    if (matByName.mat_globe_glow) {
      matByName.mat_globe_glow.color.set(g);
      setDayEmissive(matByName.mat_globe_glow, g, 0.24);
      setNightEmissive(matByName.mat_globe_glow, g, 1.45);
    }
  });

  // 1. Turned wooden pedestal plinth + 4 brass feet + velvet pad + front spec plaque
  const plinthGeo = makeLatheProfile([
    [0, 0],
    [L.rBase, 0],
    [L.rBase, L.plinthH * 0.48],
    [L.rBase * 0.94, L.plinthH * 0.56],
    [L.rBase * 0.86, L.plinthH * 0.72],
    [L.rDeck, L.plinthH * 0.92],
    [L.rDeck * 0.98, L.plinthH],
    [0, L.plinthH]
  ], 32);
  const plinthMesh = markNamedPart(makeMesh('globe_plinth_base', plinthGeo, matWood));
  plinthMesh.position.set(0, L.footH, 0);
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const feltRingGeo = new THREE.CylinderGeometry(L.rDeck * 0.93, L.rDeck * 0.95, 0.008 * S, 28);
  const feltRing = makeMesh('globe_plinth_felt_inlay', feltRingGeo, matFelt);
  feltRing.position.set(0, L.plinthTopY + 0.002 * S, 0);
  animGroup.add(feltRing);
  feltRingGeo.dispose();

  const footGeo = makeLatheProfile([
    [0, 0], [0.026 * S, 0], [0.036 * S, L.footH * 0.45],
    [0.032 * S, L.footH + 0.008 * S], [0, L.footH + 0.008 * S]
  ], 14);
  for (let i = 0; i < 4; i++) {
    const ang = (i * 0.5 + 0.25) * Math.PI;
    const foot = makeMesh(`globe_base_foot_${i + 1}`, footGeo, matIron);
    foot.position.set(Math.cos(ang) * (L.rBase * 0.78), 0, Math.sin(ang) * (L.rBase * 0.78));
    animGroup.add(foot);
  }
  footGeo.dispose();

  const plaqueBezel = markNamedPart(makeMesh(
    'globe_plaque_bezel',
    bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.056 * S, 0.030 * S, 0.008 * S, 2, roleProfile.smoothness)),
    matBrass
  ));
  mountOnBounds(plaqueBezel, plinthMesh, '+z', 0.014 * S, [0, -L.plinthH * 0.24, 0], animGroup);

  const matPlaqueDecal = makeCanvasDecal('mat_globe_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#191C22';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F4E8C8';
    ctx2d.font = 'bold 44px Georgia, serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('TERRA · 23.5°', w * 0.5, h * 0.42, w - 64);
    ctx2d.fillStyle = glowHex;
    ctx2d.font = 'bold 24px sans-serif';
    ctx2d.fillText('GEOGRAPHIC ATLAS', w * 0.5, h * 0.75, w - 80);
  }, {
    width: 512, height: 144, roughness: 0.30, metalness: 0.20,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
  });
  mountSurfaceDecal('globe_plaque_face', plaqueBezel, matPlaqueDecal, [0.168 * S, 0.042 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // 2. Optional recessed brass compass inset on front plinth deck
  if (hasCompassInset) {
    const compassZ = L.rDeck * 0.56;
    const compassGeo = makeLatheProfile([
      [0, 0], [L.rCompass, 0], [L.rCompass, 0.016 * S],
      [L.rCompass * 0.90, 0.022 * S], [0, 0.022 * S]
    ], 22);
    const compassBezel = markNamedPart(makeMesh('globe_compass_bezel', compassGeo, matBrass));
    compassBezel.position.set(0, L.plinthTopY - 0.004 * S, compassZ);
    animGroup.add(compassBezel);
    compassGeo.dispose();

    const matCompassDecal = makeCanvasDecal('mat_globe_compass_decal', (ctx2d, w, h) => {
      drawCivilizationMotif(ctx2d, w, h, 'maritime_compass', {
        bgColor: '#1E2530', primaryColor: '#E6C27A', accentColor: glowHex
      });
    }, {
      width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.20,
      dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
      nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });
    const dialDiam = L.rCompass * 1.62;
    mountSurfaceDecal('globe_compass_dial', compassBezel, matCompassDecal, [dialDiam, dialDiam], {
      face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
    });

    const lensGeo = new THREE.SphereGeometry(L.rCompass * 0.84, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.42);
    const lensMesh = makeMesh('globe_compass_lens', lensGeo, matGlass, false);
    lensMesh.scale.set(1, 0.32, 1);
    lensMesh.position.set(0, L.plinthTopY + 0.014 * S, compassZ);
    animGroup.add(lensMesh);
    lensGeo.dispose();
  }

  // 3. Turned baluster column, brass collars, cradle saddle & rear calibration knob
  const stemGeo = makeLatheProfile([
    [0, -0.010 * S],
    [0.068 * S, -0.010 * S],
    [0.064 * S, 0.024 * S],
    [0.044 * S, 0.056 * S],
    [0.058 * S, 0.098 * S],
    [0.036 * S, 0.145 * S],
    [0.050 * S, L.stemH + 0.010 * S],
    [0, L.stemH + 0.010 * S]
  ], 24);
  const stemMesh = markNamedPart(makeMesh('globe_baluster_stem', stemGeo, matWood));
  stemMesh.position.set(0, L.plinthTopY, 0);
  animGroup.add(stemMesh);
  stemGeo.dispose();

  const collarGeo = new THREE.TorusGeometry(0.064 * S, 0.011 * S, 10, 22);
  const botCollar = makeMesh('globe_stem_collar_bot', collarGeo, matBrass);
  botCollar.rotation.x = Math.PI / 2;
  botCollar.position.set(0, L.plinthTopY + 0.012 * S, 0);
  const topCollar = makeMesh('globe_stem_collar_top', collarGeo, matBrass);
  topCollar.rotation.x = Math.PI / 2;
  topCollar.scale.set(0.76, 0.76, 0.85);
  topCollar.position.set(0, L.cradleY - 0.012 * S, 0);
  animGroup.add(botCollar, topCollar);
  collarGeo.dispose();

  const cradleMesh = markNamedPart(makeMesh(
    'globe_meridian_cradle',
    bakeConvexEdgeHighlight(makeRoundedBox(0.088 * S, 0.054 * S, 0.062 * S, 0.012 * S, 2, roleProfile.smoothness)),
    matBrass
  ));
  cradleMesh.position.set(0, L.cradleY + 0.016 * S, 0);
  animGroup.add(cradleMesh);

  // Rear calibration thumbscrew for rich back_34 detail
  const knobShaft = makeStrutBetween('globe_rear_thumb_shaft',
    [0, L.cradleY + 0.016 * S, -0.020 * S],
    [0, L.cradleY + 0.016 * S, -0.062 * S],
    0.010 * S, matIron, { parent: animGroup });
  const knobHeadGeo = makeLatheProfile([
    [0, 0], [0.024 * S, 0], [0.026 * S, 0.016 * S], [0.020 * S, 0.022 * S], [0, 0.022 * S]
  ], 14);
  const knobHead = makeMesh('globe_rear_thumb_knob', knobHeadGeo, matBrass);
  knobHead.rotation.x = -Math.PI / 2;
  knobHead.position.set(0, L.cradleY + 0.016 * S, -0.056 * S);
  animGroup.add(knobHead);
  knobHeadGeo.dispose();

  // 4. Graduated brass C-meridian arc (South Pole -> bottom cradle -> +X -> North Pole)
  const arcPts = [];
  const arcStart = -Math.PI * 0.5 - L.tiltRad;
  const arcEnd = Math.PI * 0.5 - L.tiltRad;
  for (let i = 0; i <= 28; i++) {
    const th = arcStart + (arcEnd - arcStart) * (i / 28);
    arcPts.push([
      Math.cos(th) * L.rMeridian,
      L.globeCenterY + Math.sin(th) * L.rMeridian,
      0
    ]);
  }
  const meridianGeo = bakeConvexEdgeHighlight(makeTaperedTube(arcPts, 0.018 * S, 28, 8, {
    profile: 'rect', aspect: 0.65, widthHint: [0, 0, 1], capEnds: true
  }));
  const meridianMesh = markNamedPart(makeMesh('globe_meridian_arc', meridianGeo, matBrass));
  animGroup.add(meridianMesh);
  meridianGeo.dispose();

  const tickGeo = makeRoundedBox(0.016 * S, 0.010 * S, 0.032 * S, 0.003 * S, 1, 2.4);
  for (let i = 1; i <= 5; i++) {
    const th = arcStart + (arcEnd - arcStart) * (i / 6);
    const tick = makeMesh(`globe_meridian_tick_${i}`, tickGeo, matIron);
    tick.position.set(
      Math.cos(th) * (L.rMeridian + 0.012 * S),
      L.globeCenterY + Math.sin(th) * (L.rMeridian + 0.012 * S),
      0
    );
    tick.rotation.z = th;
    animGroup.add(tick);
  }
  tickGeo.dispose();

  // Polar axle pins bridging meridian arc cleanly into globe poles
  const poleDirX = Math.sin(L.tiltRad);
  const poleDirY = Math.cos(L.tiltRad);
  makeStrutBetween('globe_axle_north',
    [poleDirX * (L.rMeridian + 0.008 * S), L.globeCenterY + poleDirY * (L.rMeridian + 0.008 * S), 0],
    [poleDirX * (L.rGlobe - 0.022 * S), L.globeCenterY + poleDirY * (L.rGlobe - 0.022 * S), 0],
    0.011 * S, matBrass, { parent: animGroup }
  );
  makeStrutBetween('globe_axle_south',
    [-poleDirX * (L.rMeridian + 0.008 * S), L.globeCenterY - poleDirY * (L.rMeridian + 0.008 * S), 0],
    [-poleDirX * (L.rGlobe - 0.022 * S), L.globeCenterY - poleDirY * (L.rGlobe - 0.022 * S), 0],
    0.011 * S, matBrass, { parent: animGroup }
  );

  // 5. Optional equatorial horizon ring + 4 curved brass quadrant struts + 4 cardinal bosses
  if (hasHorizonRing) {
    const rHorMid = (L.rHorizonIn + L.rHorizonOut) * 0.5;
    const horPts = [];
    for (let i = 0; i < 36; i++) {
      const a = (i / 36) * Math.PI * 2;
      horPts.push([Math.cos(a) * rHorMid, L.globeCenterY, Math.sin(a) * rHorMid]);
    }
    const horGeo = makeTaperedTube(horPts, (L.rHorizonOut - L.rHorizonIn) * 0.48, 36, 8, {
      profile: 'rect', aspect: 0.34, widthHint: [0, 1, 0], closed: true
    });
    const horMesh = markNamedPart(makeMesh('globe_horizon_ring', horGeo, matWood));
    animGroup.add(horMesh);
    horGeo.dispose();

    const horTrimGeo = new THREE.TorusGeometry(L.rHorizonOut - 0.003 * S, 0.008 * S, 8, 36);
    const horTrim = makeMesh('globe_horizon_brass_trim', horTrimGeo, matBrass);
    horTrim.rotation.x = Math.PI / 2;
    horTrim.position.set(0, L.globeCenterY, 0);
    animGroup.add(horTrim);
    horTrimGeo.dispose();

    const bossGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.040 * S, 0.014 * S, 0.040 * S, 0.004 * S, 1, 2.5));
    for (let i = 0; i < 4; i++) {
      const a = (i * 0.5 + 0.25) * Math.PI;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const strutPts = [
        [ca * 0.040 * S, L.cradleY - 0.028 * S, sa * 0.040 * S],
        [ca * (rHorMid * 0.56), L.cradleY + 0.030 * S, sa * (rHorMid * 0.56)],
        [ca * (rHorMid * 0.92), L.globeCenterY - 0.14 * S, sa * (rHorMid * 0.92)],
        [ca * rHorMid, L.globeCenterY - 0.008 * S, sa * rHorMid]
      ];
      const strutGeo = makeTaperedTube(strutPts, [0.013 * S, 0.011 * S, 0.010 * S, 0.011 * S], 14, 8, {
        profile: 'round', capEnds: true
      });
      animGroup.add(makeMesh(`globe_horizon_strut_${i + 1}`, strutGeo, matBrass));
      strutGeo.dispose();

      const cAng = i * Math.PI * 0.5;
      const boss = makeMesh(`globe_cardinal_boss_${i + 1}`, bossGeo, matBrass);
      boss.position.set(Math.cos(cAng) * rHorMid, L.globeCenterY + 0.014 * S, Math.sin(cAng) * rHorMid);
      boss.rotation.y = -cAng;
      animGroup.add(boss);
    }
    bossGeo.dispose();
  }

  // 6. Tilted globe container (sinks 23.5° tilt cleanly so child pivots remain strictly zeroed)
  const globeTiltOffset = makeOffsetGroup(animGroup, 'globe_tilt_offset', {
    rot: [0, 0, -L.tiltRad],
    pos: [0, L.globeCenterY, 0]
  });

  // North Polar Finial + spinning energy core gem
  const finialBaseGeo = makeLatheProfile([
    [0, 0], [0.028 * S, 0], [0.020 * S, 0.018 * S], [0.012 * S, 0.036 * S], [0, 0.036 * S]
  ], 14);
  const finialBase = makeMesh('globe_polar_finial_base', finialBaseGeo, matBrass);
  finialBase.position.set(0, L.rMeridian + 0.008 * S, 0);
  globeTiltOffset.add(finialBase);
  finialBaseGeo.dispose();

  const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', globeTiltOffset, [0, L.rMeridian + 0.056 * S, 0], {
    role: 'energy_core',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    idleMotion: { spinRpm: 14, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));
  const finialGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0)));
  corePivot.add(makeMesh('globe_polar_finial_gem', finialGemGeo, matGlow, false));
  finialGemGeo.dispose();

  // Spinning Globe Sphere Pivot (Zeroed Rest Pose)
  const ringPivot = markNamedPart(mountPivotAtLocal('ring_1_pivot', globeTiltOffset, [0, 0, 0], {
    role: 'globe_spin',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-360, 360] },
    idleMotion: { spinRpm: 6, spinAxis: 'y', bobAmpMeters: 0, bobHz: 0 }
  }));

  const oceanGeo = new THREE.SphereGeometry(L.rGlobe, 32, 22);
  const oceanMesh = markNamedPart(makeMesh('globe_ocean_sphere', oceanGeo, matOcean));
  ringPivot.add(oceanMesh);
  oceanGeo.dispose();

  // Brass Equator, Tropics & Prime Meridian graticule bands
  const eqGeo = new THREE.TorusGeometry(L.rGlobe + 0.003 * S, 0.006 * S, 8, 36);
  const eqMesh = makeMesh('globe_equator_band', eqGeo, matBrass);
  eqMesh.rotation.x = Math.PI / 2;
  ringPivot.add(eqMesh);
  eqGeo.dispose();

  const tropicLat = 23.5 * Math.PI / 180;
  const rTropic = L.rGlobe * Math.cos(tropicLat) + 0.002 * S;
  const yTropic = L.rGlobe * Math.sin(tropicLat);
  const tropicGeo = new THREE.TorusGeometry(rTropic, 0.0035 * S, 6, 32);
  for (const [tTag, sy] of [['n', 1], ['s', -1]]) {
    const tr = makeMesh(`globe_tropic_${tTag}`, tropicGeo, matBrass);
    tr.rotation.x = Math.PI / 2;
    tr.position.y = sy * yTropic;
    ringPivot.add(tr);
  }
  tropicGeo.dispose();

  const lonGeo = new THREE.TorusGeometry(L.rGlobe + 0.002 * S, 0.0035 * S, 6, 36);
  for (let i = 0; i < 2; i++) {
    const lon = makeMesh(`globe_longitude_band_${i + 1}`, lonGeo, matBrass);
    lon.rotation.y = i * Math.PI * 0.5;
    ringPivot.add(lon);
  }
  lonGeo.dispose();

  // Polar ice caps
  const capGeo = new THREE.SphereGeometry(L.rGlobe * 0.36, 16, 10);
  for (const [pTag, sy] of [['north', 1], ['south', -1]]) {
    const cap = makeMesh(`globe_ice_cap_${pTag}`, capGeo, matIce);
    cap.scale.set(1.0, 0.34, 1.0);
    cap.position.set(0, sy * (L.rGlobe * 0.90), 0);
    ringPivot.add(cap);
  }
  capGeo.dispose();

  // Sculpted 3D relief continents wrapping full 360° (front_34, back_34, and top_down detail)
  const CONTINENTS = [
    // [name, latDeg, lonDeg, rBlob, sx, sy, sz, seed]
    ['north_america', 38, -100, 0.125, 1.15, 0.95, 0.42, 11],
    ['south_america', -18, -62, 0.105, 0.78, 1.25, 0.42, 17],
    ['europe', 50, 16, 0.095, 1.05, 0.85, 0.40, 23],
    ['africa', 4, 22, 0.128, 0.92, 1.22, 0.42, 29],
    ['asia_west', 46, 78, 0.138, 1.32, 0.96, 0.42, 37],
    ['asia_east', 32, 116, 0.118, 1.12, 0.95, 0.42, 43],
    ['se_asia', 6, 106, 0.072, 1.10, 0.78, 0.38, 53],
    ['australia', -25, 136, 0.094, 1.18, 0.86, 0.40, 61],
    ['greenland', 70, -40, 0.068, 0.85, 1.05, 0.36, 71]
  ];
  const rScale = L.rGlobe / 0.34;
  for (const [cName, latD, lonD, rB, sx, sy, sz, cSeed] of CONTINENTS) {
    const lat = latD * Math.PI / 180;
    const lon = lonD * Math.PI / 180;
    const nx = Math.cos(lat) * Math.sin(lon);
    const ny = Math.sin(lat);
    const nz = Math.cos(lat) * Math.cos(lon);
    const cGeo = makeSmoothBlob(rB * rScale, {
      wSeg: 12, hSeg: 9, amp: 0.10, freq: 2.6, scaleX: sx, scaleY: sy, scaleZ: sz, seed: cSeed
    });
    const cMesh = makeMesh(`globe_continent_${cName}`, cGeo, matLand);
    const surfR = L.rGlobe - rB * rScale * sz * 0.56;
    cMesh.position.set(nx * surfR, ny * surfR, nz * surfR);
    cMesh.lookAt(nx * (L.rGlobe + 1), ny * (L.rGlobe + 1), nz * (L.rGlobe + 1));
    ringPivot.add(cMesh);
    cGeo.dispose();
  }

  // Localized luminous world-city beacons (<= 2% surface area, glows cleanly in nightMode)
  const BEACONS = [
    ['kl', 3, 102], ['london', 51, 0], ['tokyo', 36, 140],
    ['nyc', 41, -74], ['cairo', 30, 31], ['sydney', -34, 151]
  ];
  const beaconGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0)));
  for (const [bName, latD, lonD] of BEACONS) {
    const lat = latD * Math.PI / 180;
    const lon = lonD * Math.PI / 180;
    const rPin = L.rGlobe + 0.016 * S;
    const pin = makeMesh(`globe_city_beacon_${bName}`, beaconGeo, matGlow, false);
    pin.position.set(
      Math.cos(lat) * Math.sin(lon) * rPin,
      Math.sin(lat) * rPin,
      Math.cos(lat) * Math.cos(lon) * rPin
    );
    ringPivot.add(pin);
  }
  beaconGeo.dispose();

  // Sockets & Colliders
  const labelY = L.globeCenterY + (L.rMeridian + 0.14 * S) * Math.cos(L.tiltRad);
  const labelX = (L.rMeridian + 0.14 * S) * Math.sin(L.tiltRad);
  addSocket('label_anchor', animGroup, [labelX, labelY, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });

  addAutoCollider(plinthMesh, {
    name: 'col_globe_base',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(oceanMesh, {
    name: 'col_globe_sphere',
    type: 'sphere',
    parentNode: ringPivot,
    layer: 'prop'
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