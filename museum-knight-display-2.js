// Asset: museum_knight_display | Pack: museum_gallery | OpenPoly3D V1.0 Recipe
// Royal curator knight armor museum display plinth with hinged visor, outward rear service doors, and optional glass vitrine.
// Archetype: ergonomic_furniture (#10) | RigClass: hinge_mechanism | Pivot: bottom-center (bottom-only)

export const meta = {
  id: 'museum_knight_display',
  name: 'Museum Knight Display',
  pack: 'museum_gallery',
  archetype: 'ergonomic_furniture',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['museum_display', 'openable_visor', 'openable_service_door', 'customizable_colorway'],
  sceneTags: ['museum', 'gallery', 'knight', 'armor', 'display', 'vitrine', 'medieval', 'royal'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the rear plinth curator storage bay for archive scrolls or spare keys',
    slot_1: 'Front-right velvet riser ledge for small medieval relics or catalog plaques',
    top_stack: 'Top crown of the display canopy or armor crest for gallery signage or lighting'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'royal_mahogany',
      options: ['royal_mahogany', 'marble_gilded', 'obsidian_vault']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    plinthWidth: {
      type: 'number',
      group: 'proportion',
      default: 0.96,
      min: 0.78,
      max: 1.18,
      step: 0.05
    },
    hasGlassVitrine: {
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
      min: 0.80,
      max: 1.25,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Royal Mahogany Vitrine',
      values: { colorway: 'royal_mahogany', accentColor: '', plinthWidth: 0.96, hasGlassVitrine: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Open-Air Stand',
      values: { colorway: 'obsidian_vault', accentColor: '', plinthWidth: 0.78, hasGlassVitrine: false, openAmount: 0.0, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Marble Gallery',
      values: { colorway: 'marble_gilded', accentColor: '', plinthWidth: 1.18, hasGlassVitrine: true, openAmount: 0.5, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'After-Hours Spotlight',
      values: { colorway: 'obsidian_vault', accentColor: '#FF9E2C', plinthWidth: 1.02, hasGlassVitrine: true, openAmount: 0.3, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Velvet Rope Exhibition',
      values: { colorway: 'marble_gilded', accentColor: '#00E5FF', plinthWidth: 1.08, hasGlassVitrine: false, openAmount: 0.7, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'museum_velvet_stanchion',
    'museum_glass_pedestal_case',
    'gallery_framed_tapestry',
    'medieval_weapon_rack_display'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, pick, resolveHex, strictLayout,
    inferSpatialPropRoleProfile,
    makeGroup, makeOffsetGroup, mountPivotAtLocal, mountOnBounds,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeRecessedPanel, makeBeveledExtrude, makeLatheProfile,
    makeTaperedTube, makeCurvedPatch, makeSubdividedSheet,
    makeHelmetShell, makeHelmetVisor,
    buildSculptedWeaponGrip, buildHeroBlade,
    makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, drawCivilizationMotif,
    registerStyleUpdater, markNamedPart,
    addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['royal_mahogany', 'marble_gilded', 'obsidian_vault'], 'royal_mahogany');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const plinthWidth = clamp(options.plinthWidth, 0.78, 1.18, 0.96);
  const hasGlassVitrine = options.hasGlassVitrine !== undefined ? Boolean(options.hasGlassVitrine) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.25, 1.0);

  setAppliedOptions({
    colorway, accentColor, plinthWidth, hasGlassVitrine, openAmount, nightMode, scale: S
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    royal_mahogany: {
      plinth: '#5E3422', plinthTrim: '#D4A24C', velvet: '#8C1D2C',
      steel: '#B8C4D0', darkIron: '#3A414A', brass: '#D4A24C',
      leather: '#5A3A22', plume: '#C93B4B', glow: '#FF9E2C'
    },
    marble_gilded: {
      plinth: '#D9D5CC', plinthTrim: '#DFB354', velvet: '#1F3B6D',
      steel: '#CBD6E2', darkIron: '#454E5A', brass: '#E2B857',
      leather: '#6B482C', plume: '#2F6FD6', glow: '#FFF0B3'
    },
    obsidian_vault: {
      plinth: '#2B303A', plinthTrim: '#C99A45', velvet: '#5A1B2E',
      steel: '#94A2B2', darkIron: '#252A33', brass: '#CFA049',
      leather: '#3E2B1E', plume: '#D93B4E', glow: '#FF9E2C'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.royal_mahogany;
  const glowHex = resolveHex(accentColor, pal.glow);

  const plinthW = plinthWidth * S;
  const plinthD = Math.max(0.70 * S, plinthW * 0.78);
  const footH = 0.068 * S;
  const bodyH = 0.512 * S;
  const capH = 0.056 * S;
  const plinthTopY = footH + bodyH + capH;
  const velvetH = 0.036 * S;
  const velvetTopY = plinthTopY + velvetH;
  const armorBaseY = velvetTopY;
  const helmH = 0.255 * S;
  const helmCenterY = armorBaseY + 1.045 * S;
  const helmCenterZ = 0.012 * S;
  const visorHingeY = helmCenterY + 0.012 * S;
  const visorHingeZ = helmCenterZ + 0.016 * S;
  const vitrineTopY = armorBaseY + 1.38 * S;
  const canopyH = 0.072 * S;
  const doorBayW = plinthW - 0.16 * S;
  const doorBayH = bodyH - 0.10 * S;
  const doorW = doorBayW * 0.488;
  const doorHingeX = doorBayW * 0.5;
  const doorZ = -plinthD * 0.5 - 0.008 * S;

  const L = strictLayout({
    S, plinthW, plinthD, footH, bodyH, capH, plinthTopY,
    velvetH, velvetTopY, armorBaseY, helmH, helmCenterY, helmCenterZ,
    visorHingeY, visorHingeZ, vitrineTopY, canopyH,
    doorBayW, doorBayH, doorW, doorHingeX, doorZ
  });

  const matPlinth = makeMat('mat_museum_plinth', colorway === 'marble_gilded' ? 'stone_mineral' : 'wood_natural', {
    color: pal.plinth, roughness: colorway === 'marble_gilded' ? 0.62 : 0.72, metalness: 0.02,
    weathering: roleProfile.weatheringPreset
  });
  const matVelvet = makeMat('mat_museum_velvet', 'cloth_accent', {
    color: pal.velvet, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matSteel = makeMat('mat_knight_steel', 'primary_surface', {
    color: pal.steel, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_knight_iron', 'metal_hardware', {
    color: pal.darkIron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84
  });
  const matBrass = makeMat('mat_museum_brass', 'secondary_trim', {
    color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92
  });
  const matLeather = makeMat('mat_knight_leather', 'cloth_accent', {
    color: pal.leather, roughness: 0.76, metalness: 0.03, microKind: 'leather'
  });
  const matPlume = makeMat('mat_knight_plume', 'cloth_accent', {
    color: pal.plume, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
  });
  const matGlass = makeMat('mat_vitrine_glass', 'glass_clear', {
    color: '#A9DCF4', roughness: 0.10, metalness: 0.12,
    transparent: true, opacity: 0.22, depthWrite: false, side: THREE.FrontSide
  });
  const matGlow = makeMat('mat_museum_spot_glow', 'emissive_core', {
    color: glowHex, roughness: 0.14, metalness: 0.08,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.18,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.royal_mahogany;
    const gHex = rHex(applied.accentColor, p.glow);
    if (matByName.mat_museum_plinth) matByName.mat_museum_plinth.color.set(p.plinth);
    if (matByName.mat_museum_velvet) matByName.mat_museum_velvet.color.set(p.velvet);
    if (matByName.mat_knight_steel) matByName.mat_knight_steel.color.set(p.steel);
    if (matByName.mat_knight_iron) matByName.mat_knight_iron.color.set(p.darkIron);
    if (matByName.mat_museum_brass) matByName.mat_museum_brass.color.set(p.brass);
    if (matByName.mat_knight_leather) matByName.mat_knight_leather.color.set(p.leather);
    if (matByName.mat_knight_plume) matByName.mat_knight_plume.color.set(p.plume);
    if (matByName.mat_museum_spot_glow) {
      matByName.mat_museum_spot_glow.color.set(gHex);
      setDayEmissive(matByName.mat_museum_spot_glow, gHex, 0.18);
      setNightEmissive(matByName.mat_museum_spot_glow, gHex, 1.45);
    }
  });

  // ---- 1. Stepped Museum Plinth & Recessed Rear Curator Bay ----
  const footMesh = markNamedPart(makeMesh(
    'plinth_base_footing',
    bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW + 0.08 * S, L.footH, L.plinthD + 0.08 * S, 0.016 * S, 2, 2.5)),
    matPlinth
  ));
  footMesh.position.set(0, L.footH * 0.5, 0);
  animGroup.add(footMesh);

  const kickBand = makeMesh(
    'plinth_kick_brass_band',
    bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW + 0.044 * S, 0.016 * S, L.plinthD + 0.044 * S, 0.005 * S, 1, 2.8)),
    matBrass
  );
  kickBand.position.set(0, L.footH + 0.006 * S, 0);
  animGroup.add(kickBand);

  const plinthBodyGeo = makeRecessedPanel(
    L.plinthW, L.bodyH, L.plinthD, 0.075 * S, 0.24 * S, 0.014 * S, { upAxis: '-z' }
  );
  const plinthBody = markNamedPart(makeMesh('plinth_cabinet_body', plinthBodyGeo, matPlinth));
  plinthBody.position.set(0, L.footH + L.bodyH * 0.5, 0);
  animGroup.add(plinthBody);
  plinthBodyGeo.dispose();

  // Front & side wainscoting panels (proud of plinth walls, zero coplanar overlap)
  const frontWainscotGeo = makeRecessedPanel(
    L.plinthW - 0.12 * S, L.bodyH - 0.10 * S, 0.026 * S, 0.036 * S, 0.012 * S, 0.006 * S, { upAxis: '+z' }
  );
  const frontWainscot = markNamedPart(makeMesh('plinth_front_wainscot', frontWainscotGeo, matPlinth));
  frontWainscot.position.set(0, L.footH + L.bodyH * 0.5, L.plinthD * 0.5 + 0.008 * S);
  animGroup.add(frontWainscot);
  frontWainscotGeo.dispose();

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const sideWainscotGeo = makeRecessedPanel(
      0.026 * S, L.bodyH - 0.10 * S, L.plinthD - 0.12 * S, 0.036 * S, 0.012 * S, 0.006 * S,
      { upAxis: sgn > 0 ? '+x' : '-x' }
    );
    const sideWainscot = makeMesh(`plinth_side_wainscot_${tag}`, sideWainscotGeo, matPlinth);
    sideWainscot.position.set(sgn * (L.plinthW * 0.5 + 0.008 * S), L.footH + L.bodyH * 0.5, 0);
    animGroup.add(sideWainscot);
    sideWainscotGeo.dispose();
  }

  // Interior curator shelf & rolled archive scroll inside rear bay
  const bayShelf = makeMesh(
    'plinth_rear_bay_shelf',
    makeRoundedBox(L.doorBayW - 0.02 * S, 0.022 * S, 0.20 * S, 0.006 * S, 1, 2.6),
    matVelvet
  );
  bayShelf.position.set(0, L.footH + L.bodyH * 0.48, -L.plinthD * 0.5 + 0.125 * S);
  const archiveScrollGeo = makeLatheProfile([
    [0, 0], [0.022 * S, 0], [0.022 * S, 0.22 * S], [0, 0.22 * S]
  ], 10);
  const archiveScroll = makeMesh('plinth_archive_scroll', archiveScrollGeo, matBrass);
  archiveScroll.rotation.z = Math.PI * 0.5;
  archiveScroll.position.set(0.11 * S, L.footH + L.bodyH * 0.48 + 0.032 * S, -L.plinthD * 0.5 + 0.11 * S);
  animGroup.add(bayShelf, archiveScroll);
  archiveScrollGeo.dispose();

  // Rear outward-swinging service doors (-Z face: +X hinge opens +Y, -X hinge opens -Y)
  const doorGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.doorW, L.doorBayH, 0.022 * S, 0.007 * S, 2, 2.6));
  const knobGeo = new THREE.SphereGeometry(0.015 * S, 8, 6);
  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const dPivot = markNamedPart(mountPivotAtLocal(`door_${tag}_pivot`, animGroup, [
      sgn * L.doorHingeX, L.footH + L.bodyH * 0.5, L.doorZ
    ], {
      role: 'service_door_hinge',
      kind: 'rigid_pivot',
      order: 'XYZ',
      axes: ['y'],
      limitsDeg: sgn > 0 ? { y: [0, 105] } : { y: [-105, 0] },
      defaultOpenRatio: openAmount
    }));
    const dOff = makeOffsetGroup(dPivot, `door_${tag}_open_offset`, {
      rot: [0, sgn * openAmount * 1.45, 0]
    });
    const dMesh = makeMesh(`plinth_rear_door_${tag}`, doorGeo, matPlinth);
    dMesh.position.set(-sgn * L.doorW * 0.5, 0, -0.011 * S);
    const dKnob = makeMesh(`plinth_rear_knob_${tag}`, knobGeo, matBrass);
    dKnob.position.set(-sgn * (L.doorW - 0.045 * S), 0.01 * S, -0.028 * S);
    dOff.add(dMesh, dKnob);
  }
  doorGeo.dispose();
  knobGeo.dispose();

  // Plinth crown cap & velvet display riser
  const plinthCap = markNamedPart(makeMesh(
    'plinth_crown_cap',
    bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW + 0.064 * S, L.capH, L.plinthD + 0.064 * S, 0.015 * S, 2, 2.5)),
    matPlinth
  ));
  plinthCap.position.set(0, L.footH + L.bodyH + L.capH * 0.5, 0);
  const capTrimBand = makeMesh(
    'plinth_cap_brass_trim',
    bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW + 0.072 * S, 0.014 * S, L.plinthD + 0.072 * S, 0.005 * S, 1, 2.8)),
    matBrass
  );
  capTrimBand.position.set(0, L.footH + L.bodyH + L.capH * 0.25, 0);
  const velvetRiser = markNamedPart(makeMesh(
    'plinth_velvet_riser',
    makeRoundedBox(L.plinthW - 0.14 * S, L.velvetH, L.plinthD - 0.14 * S, 0.012 * S, 2, 2.3),
    matVelvet
  ));
  velvetRiser.position.set(0, L.plinthTopY + L.velvetH * 0.5, 0);
  animGroup.add(plinthCap, capTrimBand, velvetRiser);

  // Front brass museum plaque mounted strictly IN FRONT of wainscoting
  const plaqueFrame = markNamedPart(makeMesh(
    'museum_brass_plaque',
    bakeConvexEdgeHighlight(makeRoundedBox(0.28 * S, 0.13 * S, 0.018 * S, 0.006 * S, 2, 2.6)),
    matBrass
  ));
  mountOnBounds(plaqueFrame, frontWainscot, '+z', 0.002 * S, [0, 0.01 * S, 0], animGroup);

  const matPlaqueDecal = makeCanvasDecal('mat_museum_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#241B12';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E2B857';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F5DFAA';
    ctx2d.textAlign = 'center';
    ctx2d.font = 'bold 42px serif';
    ctx2d.fillText('ROYAL ARMORY', w * 0.5, h * 0.42, w - 48);
    ctx2d.fillStyle = '#D4A24C';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('15TH C. FULL PLATE', w * 0.5, h * 0.68, w - 56);
    ctx2d.font = '20px sans-serif';
    ctx2d.fillText('GALLERY IV · HALL OF KNIGHTS', w * 0.5, h * 0.86, w - 56);
  }, { width: 512, height: 256, roughness: 0.32, metalness: 0.25 });
  mountSurfaceDecal('museum_plaque_text', plaqueFrame, matPlaqueDecal, [0.245 * S, 0.102 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: animGroup
  });

  // Compact brass plaque reading light bar (ensures localized night glow even without vitrine)
  const plaqueLampBar = makeMesh(
    'plaque_reading_lamp',
    bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.016 * S, 0.026 * S, 0.005 * S, 1, 2.6)),
    matBrass
  );
  plaqueLampBar.position.set(0, plaqueFrame.position.y + 0.088 * S, plaqueFrame.position.z + 0.024 * S);
  const plaqueLampGlow = makeMesh(
    'plaque_reading_emitter',
    makeRoundedBox(0.14 * S, 0.008 * S, 0.012 * S, 0.003 * S, 1, 2.4),
    matGlow, false
  );
  plaqueLampGlow.position.set(0, plaqueFrame.position.y + 0.079 * S, plaqueFrame.position.z + 0.024 * S);
  makeStrutBetween(
    'plaque_lamp_arm',
    [0, plaqueFrame.position.y + 0.088 * S, plaqueFrame.position.z - 0.004 * S],
    [0, plaqueFrame.position.y + 0.088 * S, plaqueFrame.position.z + 0.022 * S],
    0.006 * S, matBrass, { parent: animGroup, embed: 0.006 * S }
  );
  animGroup.add(plaqueLampBar, plaqueLampGlow);

  // ---- 2. Turned Central Armor Stand & Sculpted Suit of Knight Plate Armor ----
  const standPoleGeo = makeLatheProfile([
    [0, 0], [0.095 * S, 0], [0.092 * S, 0.022 * S], [0.048 * S, 0.045 * S],
    [0.024 * S, 0.075 * S], [0.022 * S, 0.96 * S], [0.045 * S, 0.99 * S], [0, 1.00 * S]
  ], 12);
  const standPole = markNamedPart(makeMesh('armor_stand_pole', standPoleGeo, matBrass));
  standPole.position.set(0, L.armorBaseY - 0.006 * S, 0);
  animGroup.add(standPole);
  standPoleGeo.dispose();

  // Legs: Sabatons, Greaves, Knee Cops & Cuisses
  const greaveGeo = makeLatheProfile([
    [0, 0], [0.046 * S, 0], [0.052 * S, 0.14 * S], [0.062 * S, 0.28 * S],
    [0.058 * S, 0.34 * S], [0, 0.34 * S]
  ], 12);
  const cuisseGeo = makeLatheProfile([
    [0, 0], [0.058 * S, 0], [0.068 * S, 0.14 * S], [0.074 * S, 0.22 * S], [0, 0.22 * S]
  ], 12);
  const kneeCopGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.115 * S, 0.105 * S, 0.022 * S, 0.35, 0.28, { segX: 8, segY: 6, oval: 0.8 }));
  const sabatonGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.105 * S, 0.062 * S, 0.215 * S, 0.022 * S, { segments: 2, smoothness: 2.35, taper: 0.84 }));

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const lx = sgn * 0.105 * S;
    const sabaton = markNamedPart(makeMesh(`knight_sabaton_${tag}`, sabatonGeo, matSteel));
    sabaton.position.set(lx, L.armorBaseY + 0.026 * S, 0.036 * S);
    sabaton.rotation.y = sgn * 0.14;

    const greave = markNamedPart(makeMesh(`knight_greave_${tag}`, greaveGeo, matSteel));
    greave.position.set(lx, L.armorBaseY + 0.045 * S, 0);

    const kneeCop = makeMesh(`knight_poleyn_${tag}`, kneeCopGeo, matBrass);
    kneeCop.position.set(lx, L.armorBaseY + 0.365 * S, 0.056 * S);

    const cuisse = makeMesh(`knight_cuisse_${tag}`, cuisseGeo, matSteel);
    cuisse.position.set(lx, L.armorBaseY + 0.36 * S, 0);

    animGroup.add(sabaton, greave, kneeCop, cuisse);
  }
  greaveGeo.dispose(); cuisseGeo.dispose(); kneeCopGeo.dispose(); sabatonGeo.dispose();

  // Faulds (armored skirt), Belt, Buckle & Tassets
  const fauldGeo = makeLatheProfile([
    [0, 0], [0.185 * S, 0], [0.168 * S, 0.095 * S], [0.148 * S, 0.17 * S], [0, 0.17 * S]
  ], 14, [1.08, 1.0, 0.78]);
  const fauld = markNamedPart(makeMesh('knight_fauld_skirt', fauldGeo, matIron));
  fauld.position.set(0, L.armorBaseY + 0.44 * S, 0);
  animGroup.add(fauld);
  fauldGeo.dispose();

  const beltGeo = makeLatheProfile([
    [0, 0], [0.158 * S, 0], [0.158 * S, 0.052 * S], [0, 0.052 * S]
  ], 14, [1.10, 1.0, 0.80]);
  const belt = makeMesh('knight_sword_belt', beltGeo, matLeather);
  belt.position.set(0, L.armorBaseY + 0.56 * S, 0);
  const buckle = makeMesh('knight_belt_buckle', bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.064 * S, 0.026 * S, 0.008 * S, 2, 2.6)), matBrass);
  buckle.position.set(0, L.armorBaseY + 0.586 * S, 0.132 * S);
  animGroup.add(belt, buckle);
  beltGeo.dispose();

  const tassetGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.13 * S, 0.16 * S, 0.018 * S, 0.22, 0.10, { segX: 6, segY: 6, oval: 0.35 }));
  for (const sgn of [-1, 1]) {
    const tasset = makeMesh(`knight_tasset_${sgn > 0 ? 'l' : 'r'}`, tassetGeo, matSteel);
    tasset.position.set(sgn * 0.145 * S, L.armorBaseY + 0.495 * S, 0.088 * S);
    tasset.rotation.set(-0.14, sgn * 0.45, sgn * 0.08);
    animGroup.add(tasset);
  }
  tassetGeo.dispose();

  // Hero V-Tapered Breastplate Cuirass, Keel Ridge, Gorget & Rear Capelet
  const cuirassGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.33 * S, 0.225 * S, 0.062 * S, {
    segments: 3, smoothness: 2.32, taper: 1.18
  }));
  const cuirass = markNamedPart(makeMesh('knight_cuirass', cuirassGeo, matSteel));
  cuirass.position.set(0, L.armorBaseY + 0.745 * S, 0.008 * S);

  const keelGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[0, 0.14 * S], [0.032 * S, 0.04 * S], [0.024 * S, -0.13 * S], [0, -0.155 * S], [-0.024 * S, -0.13 * S], [-0.032 * S, 0.04 * S]],
    0.034 * S, 0.007 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const chestKeel = makeMesh('knight_cuirass_keel', keelGeo, matBrass);
  chestKeel.position.set(0, L.armorBaseY + 0.75 * S, 0.118 * S);

  const gorgetGeo = makeLatheProfile([
    [0, 0], [0.135 * S, 0], [0.115 * S, 0.045 * S], [0.088 * S, 0.082 * S], [0, 0.082 * S]
  ], 14);
  const gorget = markNamedPart(makeMesh('knight_gorget', gorgetGeo, matBrass));
  gorget.position.set(0, L.armorBaseY + 0.875 * S, 0.008 * S);

  // Rear cuirass spine plate & royal draped velvet capelet for rich BACK 3/4 view
  const backSpine = makeMesh(
    'knight_backplate_spine',
    bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.26 * S, 0.036 * S, 0.010 * S, 2, 2.5)),
    matBrass
  );
  backSpine.position.set(0, L.armorBaseY + 0.745 * S, -0.104 * S);

  const capeGeo = makeSubdividedSheet(0.32 * S, 0.62 * S, 0.012 * S, {
    segX: 10, segY: 8, topWidthRatio: 0.82, bottomWidthRatio: 1.24,
    curveZ: -0.045 * S, slopeZ: -0.055 * S, wrapCurvX: 0.85,
    pleatAmp: 0.012 * S, pleatCount: 4, centered: false
  });
  const capeMesh = markNamedPart(makeMesh('knight_velvet_cape', capeGeo, matVelvet));
  capeMesh.position.set(0, L.armorBaseY + 0.885 * S, -0.118 * S);
  animGroup.add(cuirass, chestKeel, gorget, backSpine, capeMesh);
  cuirassGeo.dispose(); keelGeo.dispose(); gorgetGeo.dispose(); capeGeo.dispose();

  // Pauldrons (asymmetric lance guard on left), Armored Arms & Gauntlets
  const pauldronGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.175 * S, 0.165 * S, 0.024 * S, 0.42, 0.36, { segX: 8, segY: 6, oval: 0.72 }));
  const gauntletGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.082 * S, 0.115 * S, 0.095 * S, 0.022 * S, 2, 2.4));

  for (const sgn of [-1, 1]) {
    const tag = sgn > 0 ? 'l' : 'r';
    const pauldron = markNamedPart(makeMesh(`knight_pauldron_${tag}`, pauldronGeo, matSteel));
    pauldron.position.set(sgn * 0.215 * S, L.armorBaseY + 0.855 * S, 0.008 * S);
    pauldron.rotation.set(0, sgn * Math.PI * 0.5, -sgn * 0.36);

    const pauldronRim = makeMesh(`knight_pauldron_trim_${tag}`, makeRoundedBox(0.024 * S, 0.12 * S, 0.135 * S, 0.008 * S, 1, 2.6), matBrass);
    pauldronRim.position.set(sgn * 0.242 * S, L.armorBaseY + 0.825 * S, 0.008 * S);
    pauldronRim.rotation.z = -sgn * 0.28;

    const armPts = sgn < 0
      ? [
          [sgn * 0.21 * S, L.armorBaseY + 0.82 * S, 0.008 * S],
          [sgn * 0.245 * S, L.armorBaseY + 0.65 * S, 0.035 * S],
          [sgn * 0.22 * S, L.armorBaseY + 0.56 * S, 0.125 * S]
        ]
      : [
          [sgn * 0.21 * S, L.armorBaseY + 0.82 * S, 0.008 * S],
          [sgn * 0.255 * S, L.armorBaseY + 0.64 * S, 0.018 * S],
          [sgn * 0.235 * S, L.armorBaseY + 0.49 * S, 0.055 * S]
        ];
    const armGeo = makeTaperedTube(armPts, [0.052 * S, 0.044 * S, 0.038 * S], 10, 10);
    const armMesh = markNamedPart(makeMesh(`knight_arm_${tag}`, armGeo, matSteel));

    const handPt = armPts[2];
    const gauntlet = makeMesh(`knight_gauntlet_${tag}`, gauntletGeo, matIron);
    gauntlet.position.set(handPt[0], handPt[1] - 0.025 * S, handPt[2] + 0.01 * S);
    gauntlet.rotation.x = sgn < 0 ? 0.35 : 0.12;

    animGroup.add(pauldron, pauldronRim, armMesh, gauntlet);
    armGeo.dispose();
  }
  // Macro Hero Asymmetry: haute-piece upright lance guard on left pauldron
  const lanceGuard = makeMesh(
    'knight_pauldron_lance_guard',
    bakeConvexEdgeHighlight(makeBeveledExtrude(
      [[-0.015 * S, 0], [0.018 * S, 0], [0.014 * S, 0.088 * S], [-0.012 * S, 0.072 * S]],
      0.095 * S, 0.005 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 1 }
    )),
    matBrass
  );
  lanceGuard.position.set(0.168 * S, L.armorBaseY + 0.905 * S, 0.008 * S);
  lanceGuard.rotation.z = -0.18;
  animGroup.add(lanceGuard);
  pauldronGeo.dispose(); gauntletGeo.dispose();

  // ---- 3. Close Helmet, Plume Crest & Hinged Visor (visor_pivot) ----
  const helmCfg = {
    style: 'combat_helm',
    expand: 0.085,
    wallThick: 0.012 * S,
    faceOpenHalfWDeg: 52,
    faceTopElevDeg: 26,
    faceBotElevDeg: -26,
    chinGuard: true,
    crownRidge: 0.016 * S
  };
  const helmGeo = makeHelmetShell(L.helmH, helmCfg);
  const helmMesh = markNamedPart(makeMesh('knight_helmet_shell', helmGeo, matSteel));
  helmMesh.position.set(0, L.helmCenterY, L.helmCenterZ);
  animGroup.add(helmMesh);
  helmGeo.dispose();

  // Dark inner mannequin core so lifting the visor reveals a shadowed interior
  const helmInnerCore = makeMesh('knight_helmet_inner_core', new THREE.SphereGeometry(L.helmH * 0.42, 12, 10), matIron);
  helmInnerCore.position.set(0, L.helmCenterY, L.helmCenterZ - 0.004 * S);
  animGroup.add(helmInnerCore);

  // Sweeping feathered helmet plume
  const plumePts = [
    [0, L.helmCenterY + L.helmH * 0.52, L.helmCenterZ + 0.01 * S],
    [0, L.helmCenterY + L.helmH * 0.72, L.helmCenterZ - 0.07 * S],
    [0, L.helmCenterY + L.helmH * 0.58, L.helmCenterZ - 0.17 * S],
    [0, L.helmCenterY + L.helmH * 0.34, L.helmCenterZ - 0.21 * S]
  ];
  const plumeGeo = makeTaperedTube(plumePts, [0.022 * S, 0.044 * S, 0.036 * S, 0.012 * S], 12, 8, {
    profile: 'ribbon', aspect: 1.5, normalHint: [0, 1, 0]
  });
  const plumeMesh = markNamedPart(makeMesh('knight_helmet_plume', plumeGeo, matPlume));
  const plumeHolder = makeMesh('knight_plume_socket', bakeConvexEdgeHighlight(makeRoundedBox(0.038 * S, 0.044 * S, 0.048 * S, 0.008 * S, 1, 2.6)), matBrass);
  plumeHolder.position.set(0, L.helmCenterY + L.helmH * 0.51, L.helmCenterZ + 0.006 * S);
  animGroup.add(plumeMesh, plumeHolder);
  plumeGeo.dispose();

  // Hinged Visor (Zeroed Rest Pose via makeOffsetGroup)
  const visorPivot = markNamedPart(mountPivotAtLocal('visor_pivot', animGroup, [0, L.visorHingeY, L.visorHingeZ], {
    role: 'visor_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-55, 0] },
    defaultOpenRatio: openAmount
  }));
  const visorOff = makeOffsetGroup(visorPivot, 'visor_open_offset', {
    rot: [-openAmount * 0.85, 0, 0]
  });
  const visorGeo = makeHelmetVisor(L.helmH, {
    ...helmCfg,
    visorStyle: 'tactical_armored',
    pivotOrigin: [0, L.visorHingeY - L.helmCenterY, L.visorHingeZ - L.helmCenterZ]
  });
  const visorMesh = markNamedPart(makeMesh('knight_helmet_visor', visorGeo, matSteel));
  visorOff.add(visorMesh);
  visorGeo.dispose();

  for (const sgn of [-1, 1]) {
    const hingePin = makeMesh(`visor_hinge_pin_${sgn > 0 ? 'l' : 'r'}`, new THREE.SphereGeometry(0.014 * S, 8, 6), matBrass);
    hingePin.position.set(sgn * L.helmH * 0.54, 0, 0);
    visorOff.add(hingePin);
  }

  // ---- 4. Ceremonial Broadsword (-X Right) & Heraldic Heater Shield (+X Left) ----
  const swordGroup = makeGroup('knight_ceremonial_sword');
  const swordGrip = buildSculptedWeaponGrip({ grip: matLeather, metal: matBrass, gem: matGlow }, {
    scale: 0.78 * S, length: 0.18 * S, radius: 0.018 * S, wrapStyle: 'leather_spiral', name: 'sword_grip'
  });
  const swordGuard = makeMesh(
    'sword_crossguard',
    bakeConvexEdgeHighlight(makeRoundedBox(0.21 * S, 0.028 * S, 0.036 * S, 0.008 * S, 2, 2.6)),
    matBrass
  );
  swordGuard.position.set(0, swordGrip.topY + 0.012 * S, 0);
  const swordBlade = buildHeroBlade({ blade: matSteel, core: matBrass, emissive: matGlow }, {
    scale: 0.78 * S, length: 0.56 * S, widthBase: 0.068 * S, widthShoulder: 0.056 * S, thickX: 0.018 * S,
    hasFuller: true, hasRunes: false, name: 'sword_blade'
  });
  swordBlade.group.position.set(0, swordGrip.topY + 0.022 * S, 0);
  swordGroup.add(swordGrip.group, swordGuard, swordBlade.group);
  swordGroup.rotation.z = Math.PI;
  swordGroup.position.set(-0.22 * S, L.armorBaseY + 0.595 * S, 0.135 * S);
  animGroup.add(swordGroup);

  const shieldPts = [
    [-0.145 * S, 0.195 * S], [0.145 * S, 0.195 * S],
    [0.142 * S, 0.01 * S], [0.095 * S, -0.125 * S],
    [0, -0.215 * S], [-0.095 * S, -0.125 * S], [-0.142 * S, 0.01 * S]
  ];
  const shieldMesh = markNamedPart(makeMesh(
    'knight_heraldic_shield',
    bakeConvexEdgeHighlight(makeBeveledExtrude(shieldPts, 0.026 * S, 0.008 * S, { axis: 'z', cornerRadius: 0.012 * S, bevelSegments: 2 })),
    matSteel
  ));
  shieldMesh.position.set(0.255 * S, L.armorBaseY + 0.22 * S, 0.115 * S);
  shieldMesh.rotation.set(-0.18, 0.42, -0.06);
  animGroup.add(shieldMesh);

  const matHeraldry = makeCanvasDecal('mat_shield_heraldry', (ctx2d, w, h) => {
    drawCivilizationMotif(ctx2d, w, h, 'medieval_heraldry', {
      bgColor: pal.velvet, primaryColor: pal.brass, accentColor: '#FFF6E5'
    });
  }, { width: 256, height: 256, roughness: 0.44, metalness: 0.18 });
  mountSurfaceDecal('shield_heraldry_decal', shieldMesh, matHeraldry, [0.22 * S, 0.28 * S], {
    face: '+z', surfaceOffset: 0.0045 * S, parent: shieldMesh
  });

  // ---- 5. Structural Toggle: Glass Vitrine Canopy vs Open-Air Velvet Stanchion Rope ----
  if (hasGlassVitrine) {
    const postH = L.vitrineTopY - L.plinthTopY;
    const postX = L.plinthW * 0.5 - 0.024 * S;
    const postZ = L.plinthD * 0.5 - 0.024 * S;
    const postGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, postH + 0.014 * S, 0.028 * S, 0.006 * S, 1, 2.8));

    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const post = makeMesh(`vitrine_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, postGeo, matBrass);
        post.position.set(sx * postX, L.plinthTopY + postH * 0.5, sz * postZ);
        animGroup.add(post);
      }
    }
    postGeo.dispose();

    const canopyFrame = markNamedPart(makeMesh(
      'vitrine_top_canopy',
      bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW + 0.048 * S, L.canopyH, L.plinthD + 0.048 * S, 0.014 * S, 2, 2.5)),
      matPlinth
    ));
    canopyFrame.position.set(0, L.vitrineTopY + L.canopyH * 0.5, 0);
    const canopyTrim = makeMesh(
      'vitrine_canopy_brass_trim',
      bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW + 0.058 * S, 0.016 * S, L.plinthD + 0.058 * S, 0.005 * S, 1, 2.8)),
      matBrass
    );
    canopyTrim.position.set(0, L.vitrineTopY + 0.008 * S, 0);
    animGroup.add(canopyFrame, canopyTrim);

    // Overhead warm museum track spotlights
    const spotHousingGeo = makeLatheProfile([[0, 0], [0.026 * S, 0], [0.032 * S, 0.055 * S], [0, 0.055 * S]], 10);
    const spotLensGeo = new THREE.SphereGeometry(0.022 * S, 8, 6);
    for (const sx of [-1, 1]) {
      const tag = sx > 0 ? 'l' : 'r';
      const sxPos = sx * (L.plinthW * 0.28);
      const szPos = L.plinthD * 0.24;
      const spot = makeMesh(`vitrine_spotlight_${tag}`, spotHousingGeo, matIron);
      spot.position.set(sxPos, L.vitrineTopY - 0.024 * S, szPos);
      spot.rotation.set(-0.42, 0, sx * 0.25);
      const lens = makeMesh(`vitrine_spot_lens_${tag}`, spotLensGeo, matGlow, false);
      lens.position.set(sxPos - sx * 0.01 * S, L.vitrineTopY - 0.042 * S, szPos - 0.016 * S);
      animGroup.add(spot, lens);
    }
    spotHousingGeo.dispose(); spotLensGeo.dispose();

    // Four FrontSide glass_clear vitrine panes inset cleanly between brass posts
    const paneH = postH - 0.016 * S;
    const paneWFront = L.plinthW - 0.09 * S;
    const paneDSide = L.plinthD - 0.09 * S;
    const fbPaneGeo = makeRoundedBox(paneWFront, paneH, 0.008 * S, 0.002 * S, 1, 2.5);
    const lrPaneGeo = makeRoundedBox(0.008 * S, paneH, paneDSide, 0.002 * S, 1, 2.5);
    for (const sz of [-1, 1]) {
      const pane = makeMesh(`vitrine_glass_${sz > 0 ? 'front' : 'back'}`, fbPaneGeo, matGlass, false);
      pane.position.set(0, L.plinthTopY + postH * 0.5, sz * postZ);
      animGroup.add(pane);
    }
    for (const sx of [-1, 1]) {
      const pane = makeMesh(`vitrine_glass_${sx > 0 ? 'l' : 'r'}`, lrPaneGeo, matGlass, false);
      pane.position.set(sx * postX, L.plinthTopY + postH * 0.5, 0);
      animGroup.add(pane);
    }
    fbPaneGeo.dispose(); lrPaneGeo.dispose();
  } else {
    // Open-air gallery mode: twin brass stanchion posts + draped velvet barrier rope
    const stanchionX = L.plinthW * 0.5 + 0.06 * S;
    const stanchionZ = L.plinthD * 0.5 + 0.16 * S;
    const stanchionH = 0.72 * S;
    const stanchionGeo = makeLatheProfile([
      [0, 0], [0.092 * S, 0], [0.088 * S, 0.024 * S], [0.042 * S, 0.048 * S],
      [0.018 * S, 0.07 * S], [0.018 * S, stanchionH - 0.05 * S],
      [0.036 * S, stanchionH - 0.025 * S], [0.032 * S, stanchionH], [0, stanchionH]
    ], 12);
    for (const sx of [-1, 1]) {
      const post = markNamedPart(makeMesh(`stanchion_post_${sx > 0 ? 'l' : 'r'}`, stanchionGeo, matBrass));
      post.position.set(sx * stanchionX, 0, stanchionZ);
      animGroup.add(post);
    }
    stanchionGeo.dispose();

    const ropeY = stanchionH - 0.055 * S;
    const ropePts = [
      [-stanchionX + 0.02 * S, ropeY, stanchionZ],
      [-stanchionX * 0.5, ropeY - 0.105 * S, stanchionZ + 0.018 * S],
      [0, ropeY - 0.145 * S, stanchionZ + 0.025 * S],
      [stanchionX * 0.5, ropeY - 0.105 * S, stanchionZ + 0.018 * S],
      [stanchionX - 0.02 * S, ropeY, stanchionZ]
    ];
    const ropeGeo = makeTaperedTube(ropePts, 0.017 * S, 16, 8);
    const ropeMesh = markNamedPart(makeMesh('stanchion_velvet_rope', ropeGeo, matVelvet));
    animGroup.add(ropeMesh);
    ropeGeo.dispose();
  }

  // ---- 6. Strongly-Bound Sockets & Analytical Colliders ----
  addSocket('interior_socket', animGroup, [0, L.footH + L.bodyH * 0.55, -L.plinthD * 0.5 + 0.11 * S], [0, Math.PI, 0], {
    accepts: ['pickup', 'prop_small']
  });
  addSocket('slot_1', animGroup, [-L.plinthW * 0.30, L.velvetTopY, L.plinthD * 0.28], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('top_stack', animGroup, [0, hasGlassVitrine ? L.vitrineTopY + L.canopyH : L.helmCenterY + L.helmH * 0.62, 0], [0, 0, 0], {
    accepts: ['prop_small', 'vfx_status']
  });

  addAutoCollider(animGroup, {
    name: 'col_museum_knight_display',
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