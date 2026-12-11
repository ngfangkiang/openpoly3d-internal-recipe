// Asset: hanging_copper_cookware | Pack: interior | OpenPoly3D V1.0 Recipe
// Overhead forged-iron pot rack with hammered copper cookware, brass S-hooks, slatted walnut shelf & warm Edison hearth bulbs.
export const meta = {
  id: 'hanging_copper_cookware',
  name: 'Hanging Copper Cookware',
  pack: 'interior',
  archetype: 'ergonomic_furniture',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'ceiling',
    clearanceRadius: 0.78,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['ceiling_fixture', 'kitchen_storage', 'culinary_prop', 'customizable_colorway'],
  sceneTags: ['kitchen', 'copper', 'cookware', 'pot_rack', 'interior', 'artisan', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 22, fillRatio: 0.72 },
  socketDescriptions: {
    ceiling_mount: 'Top ceiling canopy anchor for mounting the suspended pot rack to overhead beams',
    top_stack: 'Upper slatted shelf center for stacking stockpots, herb jars, or cookbooks',
    slot_1: 'Front-left S-hook anchor for hanging additional kitchen tools or pans',
    slot_2: 'Front-right S-hook anchor for hanging additional kitchen tools or pans'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'burnished_copper',
      options: ['burnished_copper', 'aged_verdigris', 'french_brass']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    rackWidth: {
      type: 'number',
      group: 'proportion',
      default: 1.28,
      min: 0.96,
      max: 1.60,
      step: 0.08
    },
    cookwareTier: {
      type: 'select',
      group: 'structure',
      default: 'full_chef',
      options: ['minimal_set', 'full_chef', 'feast_hearth']
    },
    hasHerbRack: {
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
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Artisan Copper Chef Rack',
      values: { colorway: 'burnished_copper', accentColor: '', rackWidth: 1.28, cookwareTier: 'full_chef', hasHerbRack: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Compact Bistro Pot Rack',
      values: { colorway: 'aged_verdigris', accentColor: '', rackWidth: 0.96, cookwareTier: 'minimal_set', hasHerbRack: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Feast Hearth Rack',
      values: { colorway: 'french_brass', accentColor: '', rackWidth: 1.60, cookwareTier: 'feast_hearth', hasHerbRack: true, nightMode: false, scale: 1.15 }
    },
    night_or_state: {
      label: 'Warm Hearth Evening Glow',
      values: { colorway: 'burnished_copper', accentColor: '#FF9E2C', rackWidth: 1.36, cookwareTier: 'feast_hearth', hasHerbRack: true, nightMode: true, scale: 1.0 }
    },
    alt_silhouette: {
      label: 'Open Patina Chef Rack',
      values: { colorway: 'aged_verdigris', accentColor: '#FFAE42', rackWidth: 1.44, cookwareTier: 'full_chef', hasHerbRack: false, nightMode: false, scale: 1.05 }
    }
  },
  relatedAssets: [
    'butcher_block_kitchen_island',
    'vintage_cast_iron_stove',
    'ceramic_spice_jar_shelf',
    'wooden_kitchen_utensil_crock'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, strictLayout, lodSeg,
    inferSpatialPropRoleProfile,
    makeGroup, makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeTaperedTube, makeBeveledExtrude, makeSmoothBlob,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['burnished_copper', 'aged_verdigris', 'french_brass'], 'burnished_copper');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const rackWidth = clamp(options.rackWidth, 0.96, 1.60, 1.28);
  const cookwareTier = pick(options.cookwareTier, ['minimal_set', 'full_chef', 'feast_hearth'], 'full_chef');
  const hasHerbRack = options.hasHerbRack !== undefined ? Boolean(options.hasHerbRack) : true;
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, rackWidth, cookwareTier, hasHerbRack, nightMode, scale: scaleVal
  });

  const roleProfile = inferSpatialPropRoleProfile({
    id: meta.id, name: meta.name, pack: meta.pack,
    archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
  });

  const PALETTES = {
    burnished_copper: {
      copper: '#C96E42', tin: '#D4D9DE', brass: '#D4A24C', iron: '#343A42',
      wood: '#7C502E', ceramic: '#EDE2D0', herb: '#4E8246', glow: '#FF9E2C'
    },
    aged_verdigris: {
      copper: '#B36849', tin: '#C9D0D4', brass: '#7FA38D', iron: '#2B3238',
      wood: '#5E422C', ceramic: '#DFD8CC', herb: '#3E734B', glow: '#FFAE42'
    },
    french_brass: {
      copper: '#D49448', tin: '#DDE1E6', brass: '#E3B958', iron: '#2F333B',
      wood: '#8F5E38', ceramic: '#F5EFE4', herb: '#588F48', glow: '#FFD066'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.burnished_copper;
  const glowHex = resolveHex(accentColor, pal.glow);

  const S = scaleVal;
  const rackW = rackWidth * S;
  const rackD = 0.52 * S;
  const rackY = 0.74 * S;
  const ceilingY = 1.26 * S;
  const bandH = 0.054 * S;
  const bandT = 0.018 * S;
  const frontRailZ = rackD * 0.46;
  const backRailZ = -rackD * 0.46;
  const L = strictLayout({
    S, rackW, rackD, rackY, ceilingY, bandH, bandT, frontRailZ, backRailZ,
    shelfTopY: rackY + bandH * 0.5 + 0.022 * S,
    canopySpanX: rackW * 0.34,
    smoothness: roleProfile.smoothness || 2.4
  });

  const matCopper = makeMat('mat_cookware_copper', 'metal_hardware', {
    color: pal.copper, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92,
    microTexture: true, microKind: 'metal', normalScale: 0.25
  });
  const matTin = makeMat('mat_cookware_tin', 'secondary_trim', {
    color: pal.tin, roughness: 0.30, metalness: 0.50, hdrMetalness: 0.86
  });
  const matBrass = makeMat('mat_cookware_brass', 'metal_hardware', {
    color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
  });
  const matIron = makeMat('mat_rack_iron', 'primary_surface', {
    color: pal.iron, roughness: 0.44, metalness: 0.48, hdrMetalness: 0.78,
    microTexture: true, microKind: 'metal', normalScale: 0.45
  });
  const matWood = makeMat('mat_rack_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.74, metalness: 0.02
  });
  const matCeramic = makeMat('mat_crock_ceramic', 'stone_mineral', {
    color: pal.ceramic, roughness: 0.62, metalness: 0.02
  });
  const matHerb = makeMat('mat_fresh_herbs', 'cloth_accent', {
    color: pal.herb, roughness: 0.86, metalness: 0.0
  });
  const matBulbGlass = makeMat('mat_bulb_glass', 'glass_clear', {
    color: '#FFF0D6', roughness: 0.12, metalness: 0.08,
    transparent: true, opacity: 0.48, depthWrite: false
  });
  const matBulbFilament = makeMat('mat_bulb_filament', 'emissive_core', {
    color: glowHex, roughness: 0.12, metalness: 0.05,
    emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.22,
    dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
    nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.burnished_copper;
    const g = rHex(applied.accentColor, p.glow);
    if (matByName.mat_cookware_copper) matByName.mat_cookware_copper.color.set(p.copper);
    if (matByName.mat_cookware_tin) matByName.mat_cookware_tin.color.set(p.tin);
    if (matByName.mat_cookware_brass) matByName.mat_cookware_brass.color.set(p.brass);
    if (matByName.mat_rack_iron) matByName.mat_rack_iron.color.set(p.iron);
    if (matByName.mat_rack_wood) matByName.mat_rack_wood.color.set(p.wood);
    if (matByName.mat_crock_ceramic) matByName.mat_crock_ceramic.color.set(p.ceramic);
    if (matByName.mat_fresh_herbs) matByName.mat_fresh_herbs.color.set(p.herb);
    if (matByName.mat_bulb_filament) {
      matByName.mat_bulb_filament.color.set(g);
      setDayEmissive(matByName.mat_bulb_filament, g, 0.22);
      setNightEmissive(matByName.mat_bulb_filament, g, 1.65);
    }
  });

  const rackGroup = makeGroup('pot_rack_frame_group');
  const cookwareGroup = makeGroup('hanging_cookware_group');
  animGroup.add(rackGroup, cookwareGroup);

  const halfStraight = Math.max(0.08 * S, L.rackW * 0.5 - L.rackD * 0.5);
  const rEnd = L.rackD * 0.5;
  const rimPts = [];
  const arcSteps = 10;
  for (let i = 0; i <= arcSteps; i++) {
    const a = -Math.PI * 0.5 + (i / arcSteps) * Math.PI;
    rimPts.push([halfStraight + Math.cos(a) * rEnd, L.rackY, Math.sin(a) * rEnd]);
  }
  for (let i = 0; i <= arcSteps; i++) {
    const a = Math.PI * 0.5 + (i / arcSteps) * Math.PI;
    rimPts.push([-halfStraight + Math.cos(a) * rEnd, L.rackY, Math.sin(a) * rEnd]);
  }

  const outerBandGeo = bakeConvexEdgeHighlight(makeTaperedTube(rimPts, L.bandT * 0.58, {
    closed: true, profile: 'strap', aspect: L.bandH / L.bandT,
    normalHint: [0, 1, 0], tubularSeg: lodSeg(44, 24), radialSeg: 8
  }));
  const outerBand = markNamedPart(makeMesh('rack_outer_band', outerBandGeo, matIron));
  rackGroup.add(outerBand);
  outerBandGeo.dispose();

  const innerRailOffsets = [-L.rackD * 0.16, L.rackD * 0.16];
  for (const [idx, rz] of innerRailOffsets.entries()) {
    const halfX = halfStraight + Math.sqrt(Math.max(0.001, rEnd * rEnd - rz * rz)) - 0.008 * S;
    makeStrutBetween(
      `rack_long_rail_${idx + 1}`,
      [-halfX, L.rackY - 0.006 * S, rz],
      [halfX, L.rackY - 0.006 * S, rz],
      0.009 * S, matIron, { parent: rackGroup, embed: 0.012 * S, radialSeg: 8 }
    );
  }

  const rungCount = 4;
  for (let i = 0; i < rungCount; i++) {
    const u = (i / (rungCount - 1)) * 2 - 1;
    const rx = u * (halfStraight * 0.88);
    makeStrutBetween(
      `rack_cross_rung_${i + 1}`,
      [rx, L.rackY + 0.006 * S, -L.rackD * 0.48],
      [rx, L.rackY + 0.006 * S, L.rackD * 0.48],
      0.008 * S, matIron, { parent: rackGroup, embed: 0.012 * S, radialSeg: 8 }
    );
  }

  const rivetGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
  for (const sz of [-1, 1]) {
    for (const fx of [-0.34, -0.14, 0.14, 0.34]) {
      const rv = makeMesh(`rack_rivet_${sz > 0 ? 'f' : 'b'}_${Math.round((fx + 0.5) * 10)}`, rivetGeo, matBrass);
      rv.position.set(fx * L.rackW, L.rackY, sz * (L.rackD * 0.5 + L.bandT * 0.46));
      rackGroup.add(rv);
    }
  }
  rivetGeo.dispose();

  const plaqueGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
    [[-0.088 * S, 0.032 * S], [0.088 * S, 0.032 * S], [0.072 * S, -0.032 * S], [-0.072 * S, -0.032 * S]],
    0.012 * S, 0.003 * S, { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 1 }
  ));
  const matPlaqueDecal = makeCanvasDecal('mat_rack_plaque_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#3B2516';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E0B45C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#F7DFAC';
    ctx2d.font = 'bold 26px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CUIVRE 1894', w * 0.5, h * 0.52, w - 36);
  }, { width: 256, height: 96, roughness: 0.32, metalness: 0.25 });

  for (const [sideTag, sz, faceDir] of [['front', 1, '+z'], ['back', -1, '-z']]) {
    const plaque = markNamedPart(makeMesh(`rack_crest_plaque_${sideTag}`, plaqueGeo, matBrass));
    plaque.position.set(0, L.rackY, sz * (L.rackD * 0.5 + L.bandT * 0.5 + 0.004 * S));
    rackGroup.add(plaque);
    mountSurfaceDecal(`rack_crest_decal_${sideTag}`, plaque, matPlaqueDecal, [0.135 * S, 0.048 * S], {
      face: faceDir, surfaceOffset: 0.0035 * S, parent: rackGroup
    });
  }
  plaqueGeo.dispose();

  const headerBeam = markNamedPart(makeMesh(
    'ceiling_mount_beam',
    makeRoundedBox(L.canopySpanX * 2 + 0.22 * S, 0.038 * S, 0.12 * S, 0.010 * S, 2, L.smoothness),
    matWood
  ));
  headerBeam.position.set(0, L.ceilingY, 0);
  rackGroup.add(headerBeam);

  const rosetteGeo = makeLatheProfile([
    [0, 0], [0.056 * S, 0], [0.056 * S, 0.014 * S], [0.038 * S, 0.026 * S],
    [0.024 * S, 0.036 * S], [0, 0.036 * S]
  ], lodSeg(14, 10));
  const chainBeadGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.034 * S, 0.018 * S, 0.006 * S, 1, 2.4));

  for (const sx of [-1, 1]) {
    const side = sx > 0 ? 'l' : 'r';
    const cx = sx * L.canopySpanX;
    const rosette = markNamedPart(makeMesh(`ceiling_rosette_${side}`, rosetteGeo, matIron));
    rosette.position.set(cx, L.ceilingY - 0.018 * S, 0);
    rosette.rotation.x = Math.PI;
    rackGroup.add(rosette);

    const lugX = sx * Math.min(halfStraight * 0.92, L.canopySpanX + 0.03 * S);
    for (const sz of [-1, 1]) {
      const fTag = sz > 0 ? 'f' : 'b';
      const pTop = [cx, L.ceilingY - 0.042 * S, sz * 0.018 * S];
      const pBot = [lugX, L.rackY + L.bandH * 0.42, sz * (L.rackD * 0.5 - 0.004 * S)];
      makeStrutBetween(`suspension_chain_${side}_${fTag}`, pTop, pBot, 0.0065 * S, matIron, {
        parent: rackGroup, embed: 0.015 * S, radialSeg: 8
      });

      const linkCount = 5;
      for (let k = 1; k <= linkCount; k++) {
        const t = k / (linkCount + 1);
        const bead = makeMesh(`chain_link_${side}_${fTag}_${k}`, chainBeadGeo, k % 2 === 0 ? matBrass : matIron);
        bead.position.set(
          pTop[0] + (pBot[0] - pTop[0]) * t,
          pTop[1] + (pBot[1] - pTop[1]) * t,
          pTop[2] + (pBot[2] - pTop[2]) * t
        );
        bead.rotation.y = k * 0.78;
        rackGroup.add(bead);
      }
    }
  }
  rosetteGeo.dispose();
  chainBeadGeo.dispose();

  const buildPendantBulb = (name, px, pz) => {
    const g = makeGroup(name);
    g.position.set(px, L.rackY - 0.008 * S, pz);
    const cupGeo = makeLatheProfile([
      [0, 0], [0.018 * S, 0], [0.022 * S, -0.024 * S], [0.016 * S, -0.042 * S], [0, -0.042 * S]
    ], lodSeg(12, 8));
    const cup = makeMesh(`${name}_socket`, cupGeo, matBrass);
    const stem = makeStrutBetween(`${name}_stem`, [0, 0.014 * S, 0], [0, -0.010 * S, 0], 0.007 * S, matIron, { parent: g });
    const filGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
    const filament = makeMesh(`${name}_filament`, filGeo, matBulbFilament, false);
    filament.position.set(0, -0.078 * S, 0);
    const globeGeo = makeLatheProfile([
      [0, -0.040 * S], [0.016 * S, -0.042 * S], [0.032 * S, -0.068 * S],
      [0.035 * S, -0.092 * S], [0.022 * S, -0.114 * S], [0, -0.120 * S]
    ], lodSeg(14, 10));
    const globe = makeMesh(`${name}_globe`, globeGeo, matBulbGlass, false);
    g.add(cup, stem, filament, globe);
    cupGeo.dispose(); filGeo.dispose(); globeGeo.dispose();
    return g;
  };

  rackGroup.add(markNamedPart(buildPendantBulb('hearth_bulb_center', 0, 0)));
  if (cookwareTier === 'feast_hearth') {
    rackGroup.add(buildPendantBulb('hearth_bulb_left', -L.rackW * 0.24, 0));
    rackGroup.add(buildPendantBulb('hearth_bulb_right', L.rackW * 0.24, 0));
  }

  if (hasHerbRack) {
    const slatCount = 5;
    const slatW = halfStraight * 1.92;
    for (let i = 0; i < slatCount; i++) {
      const u = (i / (slatCount - 1)) * 2 - 1;
      const sz = u * (L.rackD * 0.34);
      const slat = makeMesh(
        `rack_wood_slat_${i + 1}`,
        makeRoundedBox(slatW, 0.018 * S, 0.056 * S, 0.005 * S, 1, 2.4),
        matWood
      );
      slat.position.set(0, L.rackY + L.bandH * 0.5 + 0.012 * S, sz);
      slat.rotation.y = (rand() - 0.5) * 0.014;
      rackGroup.add(slat);
    }

    const ovenGroup = markNamedPart(makeGroup('top_copper_dutch_oven'));
    ovenGroup.position.set(-L.rackW * 0.18, L.shelfTopY, 0.01 * S);
    const rOven = 0.125 * S;
    const hOven = 0.135 * S;
    const ovenBodyGeo = makeLatheProfile([
      [0, 0], [rOven * 0.86, 0], [rOven, hOven * 0.28], [rOven * 1.02, hOven * 0.78],
      [rOven * 1.08, hOven * 0.94], [rOven * 0.96, hOven], [0, hOven]
    ], lodSeg(18, 12));
    const ovenBody = makeMesh('dutch_oven_body', ovenBodyGeo, matCopper);
    const ovenLidGeo = makeLatheProfile([
      [0, hOven - 0.004 * S], [rOven * 1.06, hOven - 0.004 * S], [rOven * 1.04, hOven + 0.016 * S],
      [rOven * 0.62, hOven + 0.044 * S], [0, hOven + 0.052 * S]
    ], lodSeg(18, 12));
    const ovenLid = makeMesh('dutch_oven_lid', ovenLidGeo, matCopper);
    const knobGeo = makeTaperedTube(
      [[-0.032 * S, hOven + 0.046 * S, 0], [-0.024 * S, hOven + 0.082 * S, 0], [0.024 * S, hOven + 0.082 * S, 0], [0.032 * S, hOven + 0.046 * S, 0]],
      0.008 * S, { tubularSeg: 12, radialSeg: 8 }
    );
    const ovenKnob = makeMesh('dutch_oven_knob', knobGeo, matBrass);
    ovenGroup.add(ovenBody, ovenLid, ovenKnob);
    for (const sx of [-1, 1]) {
      const hGeo = makeTaperedTube([
        [sx * (rOven * 0.96), hOven * 0.72, -0.026 * S],
        [sx * (rOven + 0.042 * S), hOven * 0.80, -0.018 * S],
        [sx * (rOven + 0.042 * S), hOven * 0.80, 0.018 * S],
        [sx * (rOven * 0.96), hOven * 0.72, 0.026 * S]
      ], 0.0075 * S, { tubularSeg: 10, radialSeg: 6 });
      ovenGroup.add(makeMesh(`dutch_oven_handle_${sx > 0 ? 'l' : 'r'}`, hGeo, matBrass));
      hGeo.dispose();
    }
    ovenBodyGeo.dispose(); ovenLidGeo.dispose(); knobGeo.dispose();
    rackGroup.add(ovenGroup);

    const crockGroup = markNamedPart(makeGroup('top_herb_crock'));
    crockGroup.position.set(L.rackW * 0.21, L.shelfTopY, -0.02 * S);
    const rCrock = 0.076 * S;
    const hCrock = 0.148 * S;
    const crockGeo = makeLatheProfile([
      [0, 0], [rCrock * 0.82, 0], [rCrock, hCrock * 0.36], [rCrock * 0.94, hCrock * 0.82],
      [rCrock * 1.02, hCrock * 0.94], [rCrock * 0.88, hCrock], [0, hCrock]
    ], lodSeg(16, 10));
    const crockMesh = makeMesh('herb_crock_body', crockGeo, matCeramic);
    const crockBandGeo = makeLatheProfile([
      [0, hCrock * 0.66], [rCrock * 0.98, hCrock * 0.66], [rCrock * 0.98, hCrock * 0.78], [0, hCrock * 0.78]
    ], lodSeg(16, 10));
    const crockBand = makeMesh('herb_crock_band', crockBandGeo, matBrass);
    crockGroup.add(crockMesh, crockBand);
    crockGeo.dispose(); crockBandGeo.dispose();

    const spoonHandle = makeStrutBetween('crock_wood_spoon_stem', [-0.015 * S, hCrock * 0.55, 0], [-0.068 * S, hCrock + 0.115 * S, 0.02 * S], 0.008 * S, matWood, { parent: crockGroup });
    const spoonBowl = makeMesh('crock_wood_spoon_bowl', makeRoundedBox(0.038 * S, 0.056 * S, 0.014 * S, 0.006 * S, 2, 2.2), matWood);
    spoonBowl.position.set(-0.072 * S, hCrock + 0.128 * S, 0.022 * S);
    spoonBowl.rotation.set(0.15, 0.35, 0.42);
    crockGroup.add(spoonHandle, spoonBowl);

    const herbBlobGeo = makeSmoothBlob(0.036 * S, { wSeg: 10, hSeg: 8, amp: 0.18, freq: 3.4, scaleX: 0.9, scaleY: 1.4, scaleZ: 0.9, seed: 19 });
    for (const [hi, hx, hz, tilt] of [[1, 0.028, 0.012, -0.25], [2, -0.010, -0.024, 0.18], [3, 0.014, 0.026, -0.12]]) {
      const sprig = makeMesh(`crock_herb_sprig_${hi}`, herbBlobGeo, matHerb);
      sprig.position.set(hx * S, hCrock + 0.042 * S, hz * S);
      sprig.rotation.set(tilt * 0.6, hi * 1.1, tilt);
      crockGroup.add(sprig);
    }
    herbBlobGeo.dispose();
    rackGroup.add(crockGroup);
  }

  const makeSHook = (name, railX, railZ, dropLen, facingSign) => {
    const rHook = 0.0055 * S;
    const hookPts = [
      [railX, L.rackY + L.bandH * 0.48, railZ - facingSign * 0.020 * S],
      [railX, L.rackY + L.bandH * 0.68, railZ],
      [railX, L.rackY + L.bandH * 0.36, railZ + facingSign * 0.022 * S],
      [railX, L.rackY - dropLen * 0.45, railZ + facingSign * 0.010 * S],
      [railX, L.rackY - dropLen, railZ - facingSign * 0.006 * S],
      [railX, L.rackY - dropLen + 0.022 * S, railZ - facingSign * 0.022 * S]
    ];
    const hGeo = makeTaperedTube(hookPts, rHook, { tubularSeg: 14, radialSeg: 6 });
    const hookMesh = makeMesh(name, hGeo, matBrass);
    hGeo.dispose();
    return { hookMesh, anchorY: L.rackY - dropLen + 0.008 * S, anchorZ: railZ - facingSign * 0.006 * S };
  };

  const buildHangingSkillet = (name, xPos, zRail, facingSign, rPan, panDepth, handleLen, yawRad) => {
    const hook = makeSHook(`${name}_hook`, xPos, zRail, 0.085 * S, facingSign);
    cookwareGroup.add(hook.hookMesh);

    const g = markNamedPart(makeGroup(name));
    g.position.set(xPos, hook.anchorY, hook.anchorZ);
    g.rotation.y = yawRad;

    const handleGeo = makeTaperedTube(
      [[0, 0.004 * S, 0], [0, -handleLen * 0.52, facingSign * 0.008 * S], [0, -handleLen, facingSign * 0.022 * S]],
      [0.011 * S, 0.012 * S, 0.015 * S],
      { profile: 'strap', aspect: 0.45, normalHint: [0, 0, 1], tubularSeg: 10, radialSeg: 8 }
    );
    const handle = makeMesh(`${name}_handle`, handleGeo, matBrass);
    const eyeRing = makeMesh(`${name}_eyelet`, new THREE.TorusGeometry(0.014 * S, 0.0045 * S, 6, 12), matBrass);
    eyeRing.position.set(0, 0.004 * S, 0);

    const panCenterY = -handleLen - rPan * 0.92;
    const panOuterGeo = makeLatheProfile([
      [0, 0], [rPan * 0.80, 0], [rPan * 0.90, panDepth * 0.26],
      [rPan, panDepth * 0.92], [rPan * 1.05, panDepth], [0, panDepth]
    ], lodSeg(20, 14));
    const panOuter = makeMesh(`${name}_body`, panOuterGeo, matCopper);
    panOuter.rotation.x = facingSign > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
    panOuter.position.set(0, panCenterY, facingSign * 0.012 * S);

    const panInnerGeo = makeLatheProfile([
      [0, panDepth * 0.22], [rPan * 0.78, panDepth * 0.22],
      [rPan * 0.92, panDepth * 0.98], [0, panDepth * 0.98]
    ], lodSeg(18, 12));
    const panInner = makeMesh(`${name}_lining`, panInnerGeo, matTin);
    panInner.rotation.x = panOuter.rotation.x;
    panInner.position.set(0, panCenterY, facingSign * (0.012 * S + 0.006 * S));

    const flange = makeMesh(`${name}_rivet_flange`, bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.026 * S, 0.014 * S, 0.004 * S, 1, 2.4)), matBrass);
    flange.position.set(0, -handleLen - 0.010 * S, facingSign * 0.024 * S);

    g.add(handle, eyeRing, panOuter, panInner, flange);
    handleGeo.dispose(); panOuterGeo.dispose(); panInnerGeo.dispose();
    cookwareGroup.add(g);
  };

  const buildHangingSaucepan = (name, xPos, zRail, facingSign, rPot, potDepth, handleLen, yawRad) => {
    const hook = makeSHook(`${name}_hook`, xPos, zRail, 0.088 * S, facingSign);
    cookwareGroup.add(hook.hookMesh);

    const g = markNamedPart(makeGroup(name));
    g.position.set(xPos, hook.anchorY, hook.anchorZ);
    g.rotation.y = yawRad;

    const handleGeo = makeTaperedTube(
      [[0, 0.004 * S, 0], [0, -handleLen * 0.55, facingSign * 0.010 * S], [0, -handleLen, facingSign * 0.024 * S]],
      [0.010 * S, 0.011 * S, 0.014 * S],
      { profile: 'strap', aspect: 0.48, normalHint: [0, 0, 1], tubularSeg: 10, radialSeg: 8 }
    );
    const handle = makeMesh(`${name}_handle`, handleGeo, matBrass);
    const eyeRing = makeMesh(`${name}_eyelet`, new THREE.TorusGeometry(0.013 * S, 0.0045 * S, 6, 12), matBrass);
    eyeRing.position.set(0, 0.004 * S, 0);

    const potCenterY = -handleLen - rPot * 0.90;
    const potOuterGeo = makeLatheProfile([
      [0, 0], [rPot * 0.88, 0], [rPot * 0.98, potDepth * 0.18],
      [rPot, potDepth * 0.88], [rPot * 1.07, potDepth], [0, potDepth]
    ], lodSeg(18, 12));
    const potOuter = makeMesh(`${name}_body`, potOuterGeo, matCopper);
    potOuter.rotation.x = facingSign > 0 ? Math.PI * 0.5 : -Math.PI * 0.5;
    potOuter.position.set(0, potCenterY, facingSign * 0.014 * S);

    const potInnerGeo = makeLatheProfile([
      [0, potDepth * 0.18], [rPot * 0.88, potDepth * 0.18],
      [rPot * 0.92, potDepth * 0.98], [0, potDepth * 0.98]
    ], lodSeg(16, 10));
    const potInner = makeMesh(`${name}_lining`, potInnerGeo, matTin);
    potInner.rotation.x = potOuter.rotation.x;
    potInner.position.set(0, potCenterY, facingSign * (0.014 * S + 0.006 * S));

    const collar = makeMesh(`${name}_collar`, bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.024 * S, 0.016 * S, 0.004 * S, 1, 2.4)), matBrass);
    collar.position.set(0, -handleLen - 0.008 * S, facingSign * 0.026 * S);

    g.add(handle, eyeRing, potOuter, potInner, collar);
    handleGeo.dispose(); potOuterGeo.dispose(); potInnerGeo.dispose();
    cookwareGroup.add(g);
  };

  const buildHangingLadle = (name, xPos, zRail, facingSign, handleLen) => {
    const hook = makeSHook(`${name}_hook`, xPos, zRail, 0.082 * S, facingSign);
    cookwareGroup.add(hook.hookMesh);

    const g = markNamedPart(makeGroup(name));
    g.position.set(xPos, hook.anchorY, hook.anchorZ);
    g.rotation.y = (rand() - 0.5) * 0.16;

    const stemGeo = makeTaperedTube(
      [[0, 0.006 * S, 0], [0, -handleLen * 0.55, facingSign * 0.006 * S], [0, -handleLen, facingSign * 0.016 * S]],
      [0.006 * S, 0.007 * S, 0.008 * S], { tubularSeg: 10, radialSeg: 6 }
    );
    const stem = makeMesh(`${name}_stem`, stemGeo, matBrass);
    const rBowl = 0.056 * S;
    const bowlGeo = makeLatheProfile([
      [0, 0], [rBowl * 0.58, 0.008 * S], [rBowl * 0.94, 0.030 * S],
      [rBowl, 0.054 * S], [rBowl * 0.90, 0.056 * S], [0, 0.056 * S]
    ], lodSeg(14, 10));
    const bowl = makeMesh(`${name}_bowl`, bowlGeo, matCopper);
    bowl.rotation.x = facingSign > 0 ? Math.PI * 0.42 : -Math.PI * 0.42;
    bowl.position.set(0, -handleLen - rBowl * 0.65, facingSign * 0.022 * S);

    g.add(stem, bowl);
    stemGeo.dispose(); bowlGeo.dispose();
    cookwareGroup.add(g);
  };

  // Front rail primary cookware (all tiers)
  buildHangingSkillet('copper_hero_skillet', -L.rackW * 0.27, L.frontRailZ, 1, 0.138 * S, 0.054 * S, 0.22 * S, 0.14);
  buildHangingSaucepan('copper_med_saucepan', L.rackW * 0.03, L.frontRailZ, 1, 0.098 * S, 0.105 * S, 0.21 * S, -0.10);
  buildHangingLadle('copper_soup_ladle', L.rackW * 0.29, L.frontRailZ, 1, 0.30 * S);

  // Back rail chef set (full_chef & feast_hearth)
  if (cookwareTier !== 'minimal_set') {
    buildHangingSkillet('copper_saute_pan', -L.rackW * 0.16, L.backRailZ, -1, 0.120 * S, 0.072 * S, 0.21 * S, -0.12);
    buildHangingSaucepan('copper_butter_warmer', L.rackW * 0.16, L.backRailZ, -1, 0.074 * S, 0.076 * S, 0.19 * S, 0.15);
    buildHangingLadle('copper_skimmer_spoon', L.rackW * 0.34, L.backRailZ, -1, 0.27 * S);
  }

  // Feast hearth side-arc extras (colander & domed lid)
  if (cookwareTier === 'feast_hearth') {
    const leftX = -(halfStraight + rEnd * 0.94);
    const colHook = makeSHook('copper_colander_hook', leftX, 0, 0.095 * S, 1);
    cookwareGroup.add(colHook.hookMesh);
    const colGroup = markNamedPart(makeGroup('copper_colander'));
    colGroup.position.set(leftX, colHook.anchorY - 0.12 * S, 0);
    colGroup.rotation.z = 0.22;
    const rCol = 0.108 * S;
    const colGeo = makeLatheProfile([
      [0, 0], [rCol * 0.56, 0], [rCol * 0.60, 0.022 * S], [rCol * 0.94, 0.068 * S],
      [rCol, 0.118 * S], [rCol * 1.08, 0.126 * S], [0, 0.126 * S]
    ], lodSeg(16, 12));
    const colBowl = makeMesh('copper_colander_body', colGeo, matCopper);
    const colLoop = makeMesh('copper_colander_handle', new THREE.TorusGeometry(0.026 * S, 0.006 * S, 6, 12), matBrass);
    colLoop.position.set(0, 0.132 * S, 0);
    colGroup.add(colBowl, colLoop);
    colGeo.dispose();
    cookwareGroup.add(colGroup);

    const rightX = halfStraight + rEnd * 0.94;
    const lidHook = makeSHook('copper_lid_hook', rightX, 0, 0.095 * S, 1);
    cookwareGroup.add(lidHook.hookMesh);
    const lidGroup = markNamedPart(makeGroup('copper_stockpot_lid'));
    lidGroup.position.set(rightX, lidHook.anchorY - 0.13 * S, 0);
    lidGroup.rotation.z = Math.PI * 0.5;
    const rLid = 0.122 * S;
    const lidGeo = makeLatheProfile([
      [0, 0], [rLid, 0], [rLid * 0.94, 0.016 * S], [rLid * 0.55, 0.044 * S], [0, 0.052 * S]
    ], lodSeg(18, 12));
    const lidDisc = makeMesh('copper_stockpot_lid_disc', lidGeo, matCopper);
    const lidHandle = makeMesh('copper_stockpot_lid_handle', new THREE.TorusGeometry(0.028 * S, 0.006 * S, 6, 12), matBrass);
    lidHandle.position.set(0, 0.056 * S, 0);
    lidGroup.add(lidDisc, lidHandle);
    lidGeo.dispose();
    cookwareGroup.add(lidGroup);
  }

  addSocket('ceiling_mount', animGroup, [0, L.ceilingY + 0.019 * S, 0], [0, 0, 0], {
    provides: 'prop_small',
    accepts: ['prop_small']
  });
  addSocket('top_stack', animGroup, [0, L.shelfTopY, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('slot_1', animGroup, [-L.rackW * 0.12, L.rackY - 0.05 * S, L.frontRailZ], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });
  addSocket('slot_2', animGroup, [L.rackW * 0.16, L.rackY - 0.05 * S, L.frontRailZ], [0, 0, 0], {
    accepts: ['tool', 'prop_small']
  });

  addAutoCollider(rackGroup, {
    name: 'col_rack_canopy_frame',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider(cookwareGroup, {
    name: 'col_hanging_cookware',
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