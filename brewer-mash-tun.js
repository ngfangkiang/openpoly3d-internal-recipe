// Asset: brewer_mash_tun | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Craft brewing mash tun with hollow oak-staved vat, hinged copper dome lid, hearth firebox, and optional sparge manifold.

export const meta = {
  id: 'brewer_mash_tun',
  name: 'Brewer Mash Tun',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.92,
    canStackOnTop: false,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'openable_container', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['crafting', 'brewery', 'mash_tun', 'vat', 'copper', 'tavern', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    interior_socket: 'Inside the mash tun basin for grain mash, wort refills, or steam VFX',
    top_stack: 'Top of the hinged copper dome lid for vent extensions or small brewing props',
    port_out: 'Front brass wort discharge valve nozzle for hose or pipe hookup'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'copper_oak',
      options: ['copper_oak', 'iron_stout', 'gilded_abbey']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    tunDiameter: {
      type: 'number',
      group: 'proportion',
      default: 1.12,
      min: 0.88,
      max: 1.36,
      step: 0.06
    },
    hoopCount: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasSpargeArm: {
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
    }
  },
  presets: {
    default_hero: {
      label: 'Copper & Oak Tun',
      values: { colorway: 'copper_oak', accentColor: '', tunDiameter: 1.12, hoopCount: 3, hasSpargeArm: true, openAmount: 0.0, nightMode: false }
    },
    compact_min: {
      label: 'Compact Tavern Vat',
      values: { colorway: 'iron_stout', accentColor: '', tunDiameter: 0.88, hoopCount: 2, hasSpargeArm: false, openAmount: 0.0, nightMode: false }
    },
    grand_max: {
      label: 'Grand Abbey Brewhouse Tun',
      values: { colorway: 'gilded_abbey', accentColor: '', tunDiameter: 1.36, hoopCount: 4, hasSpargeArm: true, openAmount: 0.65, nightMode: false }
    },
    night_or_state: {
      label: 'Night Mash Boil',
      values: { colorway: 'copper_oak', accentColor: '#FF9E2C', tunDiameter: 1.18, hoopCount: 3, hasSpargeArm: true, openAmount: 0.5, nightMode: true }
    },
    alt_silhouette: {
      label: 'Stout Iron Masher',
      values: { colorway: 'iron_stout', accentColor: '#00E5FF', tunDiameter: 1.06, hoopCount: 4, hasSpargeArm: false, openAmount: 0.35, nightMode: false }
    }
  },
  relatedAssets: [
    'oak_fermenting_barrel',
    'copper_wort_kettle',
    'barley_grain_sack',
    'wooden_mash_paddle'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
    makeTaperedTube, makeBeveledExtrude, makeSmoothBlob, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal, inferSpatialPropRoleProfile,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['copper_oak', 'iron_stout', 'gilded_abbey'], 'copper_oak');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const tunDiameter = clamp(options.tunDiameter, 0.88, 1.36, 1.12);
  const hoopCount = clampInt(options.hoopCount, 2, 4, 3);
  const hasSpargeArm = options.hasSpargeArm !== undefined ? Boolean(options.hasSpargeArm) : true;
  const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway, accentColor, tunDiameter, hoopCount, hasSpargeArm, openAmount, nightMode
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
    copper_oak: {
      wood: '#8E5B32',
      copper: '#C96F3B',
      brass: '#D8A64A',
      iron: '#39404A',
      wort: '#E0922F',
      ember: '#FF8A2B',
      valveRed: '#B83A3A'
    },
    iron_stout: {
      wood: '#5E412C',
      copper: '#7D8794',
      brass: '#C59A4E',
      iron: '#2C323B',
      wort: '#C67A28',
      ember: '#FF7024',
      valveRed: '#C94238'
    },
    gilded_abbey: {
      wood: '#7A4726',
      copper: '#D6823F',
      brass: '#E5B952',
      iron: '#433834',
      wort: '#F0A834',
      ember: '#FF9E2C',
      valveRed: '#A83244'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.copper_oak;
  const glowHex = resolveHex(accentColor, pal.ember);

  const S = tunDiameter / 1.12;
  const baseY = 0.28 * S;
  const tunH = 0.94 * S;
  const rimY = baseY + tunH;
  const rBelly = tunDiameter * 0.5;
  const rBot = rBelly * 0.89;
  const rTop = rBelly * 0.94;
  const wallThick = 0.068 * S;
  const innerFloorY = baseY + 0.16 * S;
  const mashTopY = baseY + tunH * 0.72;
  const domeH = 0.34 * S;
  const chimneyH = 0.20 * S;
  const rChimney = 0.125 * S;
  const spigotY = baseY + 0.17 * S;
  const spigotZ = rBot + 0.11 * S;
  const rGauge = 0.088 * S;
  const L = strictLayout({
    S, baseY, tunH, rimY, rBelly, rBot, rTop, wallThick,
    innerFloorY, mashTopY, domeH, chimneyH, rChimney,
    spigotY, spigotZ, rGauge, hoopCount, hasSpargeArm
  });

  const evalOuterRadius = (t) => {
    const u = Math.max(0, Math.min(1, t));
    const lin = L.rBot + (L.rTop - L.rBot) * u;
    const bulge = Math.sin(u * Math.PI) * (L.rBelly - (L.rBot + L.rTop) * 0.5);
    return lin + bulge;
  };

  const matWood = makeMat('mat_tun_wood', 'wood_natural', {
    color: pal.wood,
    roughness: Math.max(0.74, roleProfile.roughnessLadder.fabricOrWood || 0.76),
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: 'subtle'
  });
  const matCopper = makeMat('mat_tun_copper', 'primary_surface', {
    color: pal.copper,
    roughness: 0.26,
    metalness: 0.56,
    hdrMetalness: 0.90,
    microTexture: true,
    microKind: 'metal',
    normalScale: 0.22
  });
  const matBrass = makeMat('mat_tun_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matIron = makeMat('mat_tun_iron', 'secondary_trim', {
    color: pal.iron,
    roughness: 0.38,
    metalness: 0.52,
    hdrMetalness: 0.84,
    weathering: 'subtle'
  });
  const matValveRed = makeMat('mat_tun_valve_red', 'cloth_accent', {
    color: pal.valveRed,
    roughness: 0.42,
    metalness: 0.12
  });
  const matGlass = makeMat('mat_tun_glass', 'glass_clear', {
    color: '#A7DFF5',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.38,
    depthWrite: false
  });
  const matWort = makeMat('mat_tun_wort', 'emissive_core', {
    color: pal.wort,
    roughness: 0.16,
    metalness: 0.06,
    emissive: pal.wort,
    emissiveIntensity: nightMode ? 0.42 : 0.10,
    dayEmissive: pal.wort,
    dayEmissiveIntensity: 0.10,
    nightEmissive: pal.wort,
    nightEmissiveIntensity: 0.42
  });
  const matEmber = makeMat('mat_tun_ember', 'emissive_core', {
    color: glowHex,
    roughness: 0.28,
    metalness: 0.04,
    emissive: glowHex,
    emissiveIntensity: nightMode ? 1.45 : 0.24,
    dayEmissive: glowHex,
    dayEmissiveIntensity: 0.24,
    nightEmissive: glowHex,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.copper_oak;
    const gHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_tun_wood) matByName.mat_tun_wood.color.set(p.wood);
    if (matByName.mat_tun_copper) matByName.mat_tun_copper.color.set(p.copper);
    if (matByName.mat_tun_brass) matByName.mat_tun_brass.color.set(p.brass);
    if (matByName.mat_tun_iron) matByName.mat_tun_iron.color.set(p.iron);
    if (matByName.mat_tun_valve_red) matByName.mat_tun_valve_red.color.set(p.valveRed);
    if (matByName.mat_tun_wort) {
      matByName.mat_tun_wort.color.set(p.wort);
      setDayEmissive(matByName.mat_tun_wort, p.wort, 0.10);
      setNightEmissive(matByName.mat_tun_wort, p.wort, 0.42);
    }
    if (matByName.mat_tun_ember) {
      matByName.mat_tun_ember.color.set(gHex);
      setDayEmissive(matByName.mat_tun_ember, gHex, 0.24);
      setNightEmissive(matByName.mat_tun_ember, gHex, 1.45);
    }
  });

  const radialSeg = lodSeg(28, 16);

  // 1. Cradle Stand & Under-Tun Hearth Firebox
  const legGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, L.baseY + 0.03 * S, 0.115 * S, 0.016 * S, { segments: 2, smoothness: 2.35, taper: 0.88 }));
  const shoeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.138 * S, 0.044 * S, 0.138 * S, 0.012 * S, { segments: 2, smoothness: 2.4 }));
  const rLegRing = L.rBot * 0.78;
  for (let i = 0; i < 4; i++) {
    const ang = (Math.PI * 0.25) + i * (Math.PI * 0.5);
    const lx = Math.cos(ang) * rLegRing;
    const lz = Math.sin(ang) * rLegRing;
    const leg = makeMesh(`tun_stand_leg_${i + 1}`, legGeo, matWood);
    leg.position.set(lx, (L.baseY + 0.03 * S) * 0.5, lz);
    leg.rotation.y = -ang + Math.PI * 0.25;
    animGroup.add(leg);

    const shoe = makeMesh(`tun_stand_shoe_${i + 1}`, shoeGeo, matIron);
    shoe.position.set(lx, 0.022 * S, lz);
    shoe.rotation.y = -ang + Math.PI * 0.25;
    animGroup.add(shoe);
  }
  legGeo.dispose();
  shoeGeo.dispose();

  const crossBeamGeo = bakeConvexEdgeHighlight(makeRoundedBox(rLegRing * 1.92, 0.068 * S, 0.072 * S, 0.012 * S, 2, 2.4));
  const beamA = makeMesh('tun_stand_beam_a', crossBeamGeo, matWood);
  beamA.position.set(0, L.baseY * 0.44, 0);
  beamA.rotation.y = Math.PI * 0.25;
  animGroup.add(beamA);

  const beamB = makeMesh('tun_stand_beam_b', crossBeamGeo, matWood);
  beamB.position.set(0, L.baseY * 0.44 + 0.012 * S, 0);
  beamB.rotation.y = -Math.PI * 0.25;
  animGroup.add(beamB);
  crossBeamGeo.dispose();

  const hearthR = L.rBot * 0.56;
  const hearthGeo = makeLatheProfile([
    [0, 0.04 * S],
    [hearthR * 1.04, 0.04 * S],
    [hearthR * 1.08, 0.07 * S],
    [hearthR, L.baseY + 0.02 * S],
    [0, L.baseY + 0.02 * S]
  ], lodSeg(20, 12));
  const hearthMesh = markNamedPart(makeMesh('tun_hearth_housing', hearthGeo, matIron));
  animGroup.add(hearthMesh);
  hearthGeo.dispose();

  const fireboxGeo = makeRecessedPanel(0.26 * S, 0.16 * S, 0.09 * S, 0.032 * S, 0.048 * S, 0.010 * S, { upAxis: '+z' });
  const fireboxFrame = markNamedPart(makeMesh('tun_firebox_frame', fireboxGeo, matIron));
  fireboxFrame.position.set(0, 0.145 * S, hearthR + 0.022 * S);
  animGroup.add(fireboxFrame);
  fireboxGeo.dispose();

  const emberGeo = makeSmoothBlob(0.088 * S, { wSeg: 10, hSeg: 8, amp: 0.12, freq: 3.2, scaleX: 1.05, scaleY: 0.62, scaleZ: 0.45, seed: 11 });
  const emberMesh = markNamedPart(makeMesh('tun_hearth_embers', emberGeo, matEmber, false));
  emberMesh.position.set(0, 0.142 * S, hearthR + 0.036 * S);
  animGroup.add(emberMesh);
  emberGeo.dispose();

  const grateBarGeo = makeRoundedBox(0.014 * S, 0.112 * S, 0.014 * S, 0.004 * S, 1, 2.4);
  for (const gx of [-0.062, -0.021, 0.021, 0.062]) {
    const bar = makeMesh(`tun_firebox_grate_${gx > 0 ? 'l' : 'r'}_${Math.round(Math.abs(gx) * 100)}`, grateBarGeo, matIron);
    bar.position.set(gx * S, 0.145 * S, hearthR + 0.056 * S);
    animGroup.add(bar);
  }
  grateBarGeo.dispose();

  // 2. Hollow Oak-Staved Mash Tun Vessel
  const vatPts = [
    [0, L.baseY],
    [L.rBot * 0.96, L.baseY],
    [L.rBot, L.baseY + 0.025 * S]
  ];
  const vatSteps = 7;
  for (let i = 1; i <= vatSteps; i++) {
    const t = i / vatSteps;
    vatPts.push([evalOuterRadius(t), L.baseY + t * L.tunH]);
  }
  vatPts.push(
    [L.rTop - L.wallThick * 0.35, L.rimY + 0.012 * S],
    [L.rTop - L.wallThick, L.rimY],
    [L.rBelly - L.wallThick, L.baseY + L.tunH * 0.52],
    [L.rBot - L.wallThick, L.innerFloorY],
    [0, L.innerFloorY]
  );
  const vatGeo = makeLatheProfile(vatPts, radialSeg);
  const vatMesh = markNamedPart(makeMesh('tun_oak_vessel', vatGeo, matWood));
  animGroup.add(vatMesh);
  vatGeo.dispose();

  // Upper copper rim collar
  const rimCollarGeo = makeLatheProfile([
    [L.rTop - L.wallThick - 0.006 * S, L.rimY - 0.042 * S],
    [L.rTop + 0.024 * S, L.rimY - 0.042 * S],
    [L.rTop + 0.032 * S, L.rimY - 0.014 * S],
    [L.rTop + 0.024 * S, L.rimY + 0.018 * S],
    [L.rTop - L.wallThick - 0.006 * S, L.rimY + 0.018 * S],
    [L.rTop - L.wallThick - 0.006 * S, L.rimY - 0.042 * S]
  ], radialSeg);
  const rimCollar = markNamedPart(makeMesh('tun_copper_rim', rimCollarGeo, matCopper));
  animGroup.add(rimCollar);
  rimCollarGeo.dispose();

  // Interior false-bottom ring, wort mash mound, and wooden mash rake
  const mashR = (L.rBelly - L.wallThick) * 0.97;
  const mashGeo = makeSmoothBlob(mashR, {
    wSeg: 14, hSeg: 10, amp: 0.045, freq: 3.6, scaleX: 1.0, scaleY: 0.16, scaleZ: 1.0, seed: 23
  });
  const mashMesh = markNamedPart(makeMesh('tun_wort_mash', mashGeo, matWort, false));
  mashMesh.position.set(0, L.mashTopY, 0);
  animGroup.add(mashMesh);
  mashGeo.dispose();

  const innerRingGeo = makeLatheProfile([
    [mashR * 0.84, L.mashTopY - 0.02 * S],
    [mashR * 1.01, L.mashTopY - 0.02 * S],
    [mashR * 1.01, L.mashTopY + 0.016 * S],
    [mashR * 0.84, L.mashTopY + 0.016 * S],
    [mashR * 0.84, L.mashTopY - 0.02 * S]
  ], lodSeg(22, 14));
  const innerRing = makeMesh('tun_copper_liner_ring', innerRingGeo, matCopper);
  animGroup.add(innerRing);
  innerRingGeo.dispose();

  const rakeBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(mashR * 1.72, 0.034 * S, 0.042 * S, 0.008 * S, 1, 2.5));
  const rakeBar = markNamedPart(makeMesh('tun_interior_rake_bar', rakeBarGeo, matBrass));
  rakeBar.position.set(0, L.mashTopY + 0.045 * S, 0);
  rakeBar.rotation.y = 0.42;
  animGroup.add(rakeBar);
  rakeBarGeo.dispose();

  const rakeHubGeo = makeLatheProfile([
    [0, 0],
    [0.056 * S, 0],
    [0.048 * S, 0.095 * S],
    [0, 0.11 * S]
  ], 12);
  const rakeHub = makeMesh('tun_interior_rake_hub', rakeHubGeo, matBrass);
  rakeHub.position.set(0, L.mashTopY + 0.01 * S, 0);
  animGroup.add(rakeHub);
  rakeHubGeo.dispose();

  // 3. Dynamic Barrel Hoops, Rivets & Rear Tension Clasps
  const rivetGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
  const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.062 * S, 0.044 * S, 0.009 * S, 1, 2.5));
  for (let hi = 0; hi < L.hoopCount; hi++) {
    const t = 0.14 + (hi / Math.max(1, L.hoopCount - 1)) * 0.68;
    const hy = L.baseY + t * L.tunH;
    const rHoop = evalOuterRadius(t);
    const hoopHalfH = 0.034 * S;
    const hoopThick = 0.016 * S;
    const hoopGeo = makeLatheProfile([
      [rHoop - 0.006 * S, hy - hoopHalfH],
      [rHoop + hoopThick, hy - hoopHalfH + 0.005 * S],
      [rHoop + hoopThick, hy + hoopHalfH - 0.005 * S],
      [rHoop - 0.006 * S, hy + hoopHalfH],
      [rHoop - 0.006 * S, hy - hoopHalfH]
    ], radialSeg);
    const hoopMesh = makeMesh(`tun_hoop_${hi + 1}`, hoopGeo, hi % 2 === 0 ? matIron : matBrass);
    animGroup.add(hoopMesh);
    hoopGeo.dispose();

    for (let ri = 0; ri < 6; ri++) {
      const rang = (ri / 6) * Math.PI * 2 + 0.26;
      const rivet = makeMesh(`tun_hoop_${hi + 1}_rivet_${ri + 1}`, rivetGeo, matBrass);
      rivet.position.set(Math.sin(rang) * (rHoop + hoopThick + 0.002 * S), hy, Math.cos(rang) * (rHoop + hoopThick + 0.002 * S));
      animGroup.add(rivet);
    }

    const clasp = makeMesh(`tun_hoop_${hi + 1}_clasp`, claspGeo, matIron);
    clasp.position.set(0, hy, -(rHoop + hoopThick + 0.012 * S));
    animGroup.add(clasp);
  }
  rivetGeo.dispose();
  claspGeo.dispose();

  // 4. Front Brewery Nameplate Plaque & Decal (+Z)
  const plaqueY = L.baseY + L.tunH * 0.62;
  const rPlaque = evalOuterRadius(0.62);
  const plaqueW = 0.34 * S;
  const plaqueH = 0.145 * S;
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(plaqueW, plaqueH, 0.032 * S, 0.010 * S, 2, 2.5));
  const plaqueMesh = markNamedPart(makeMesh('tun_front_plaque', plaqueGeo, matBrass));
  plaqueMesh.position.set(0, plaqueY, rPlaque + 0.014 * S);
  animGroup.add(plaqueMesh);
  plaqueGeo.dispose();

  const matNameplateDecal = makeCanvasDecal('mat_tun_nameplate_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B1F16';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#E5B952';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F5DCA0';
    ctx2d.font = 'bold 42px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('MASH TUN', w * 0.5, h * 0.38, w - 48);
    ctx2d.fillStyle = '#D8A64A';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.fillText('BREWHOUSE NO. 04', w * 0.5, h * 0.72, w - 48);
  }, { width: 256, height: 128, roughness: 0.34, metalness: 0.25 });
  mountSurfaceDecal('tun_nameplate_decal', plaqueMesh, matNameplateDecal, [plaqueW * 0.84, plaqueH * 0.78], {
    face: '+z',
    surfaceOffset: 0.0045 * S,
    parent: animGroup
  });

  // 5. Front Brass Wort Discharge Spigot & Rotary Valve Wheel
  const flangeGeo = makeLatheProfile([
    [0, 0],
    [0.095 * S, 0],
    [0.095 * S, 0.028 * S],
    [0.056 * S, 0.052 * S],
    [0, 0.052 * S]
  ], 14);
  const spigotFlange = markNamedPart(makeMesh('tun_spigot_flange', flangeGeo, matBrass));
  spigotFlange.rotation.x = Math.PI * 0.5;
  spigotFlange.position.set(0, L.spigotY, evalOuterRadius(0.18) - 0.018 * S);
  animGroup.add(spigotFlange);
  flangeGeo.dispose();

  const spigotPipeGeo = makeTaperedTube([
    [0, L.spigotY, evalOuterRadius(0.18) - 0.01 * S],
    [0, L.spigotY, L.spigotZ],
    [0, L.spigotY - 0.015 * S, L.spigotZ + 0.085 * S],
    [0, L.spigotY - 0.088 * S, L.spigotZ + 0.095 * S]
  ], [0.036 * S, 0.034 * S, 0.030 * S, 0.026 * S], 16, 12, { capEnds: true });
  const spigotPipe = markNamedPart(makeMesh('tun_spigot_pipe', spigotPipeGeo, matBrass));
  animGroup.add(spigotPipe);
  spigotPipeGeo.dispose();

  const valveStemGeo = makeLatheProfile([
    [0, 0],
    [0.032 * S, 0],
    [0.024 * S, 0.075 * S],
    [0, 0.075 * S]
  ], 10);
  const valveStem = makeMesh('tun_valve_stem', valveStemGeo, matBrass);
  valveStem.position.set(0, L.spigotY + 0.012 * S, L.spigotZ);
  animGroup.add(valveStem);
  valveStemGeo.dispose();

  const valvePivot = markNamedPart(mountPivotAtLocal('valve_pivot', animGroup, [0, L.spigotY + 0.088 * S, L.spigotZ], {
    role: 'valve_wheel',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['y'],
    limitsDeg: { y: [-180, 180] }
  }));
  const rWheel = 0.078 * S;
  const wheelRimGeo = new THREE.TorusGeometry(rWheel, 0.014 * S, 8, 18);
  const wheelRim = makeMesh('tun_valve_wheel_rim', wheelRimGeo, matValveRed);
  wheelRim.rotation.x = Math.PI * 0.5;
  valvePivot.add(wheelRim);
  wheelRimGeo.dispose();

  const spokeGeo = makeRoundedBox(rWheel * 1.92, 0.016 * S, 0.016 * S, 0.004 * S, 1, 2.4);
  const spokeA = makeMesh('tun_valve_spoke_a', spokeGeo, matValveRed);
  const spokeB = makeMesh('tun_valve_spoke_b', spokeGeo, matValveRed);
  spokeB.rotation.y = Math.PI * 0.5;
  valvePivot.add(spokeA, spokeB);
  spokeGeo.dispose();

  const valveNut = makeMesh('tun_valve_nut', new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.028 * S, 6), matBrass);
  valvePivot.add(valveNut);

  // 6. Back Cleanout Hatch Plate (-Z) & Left Steam Relief Whistle (+X)
  const backHatchPts = [
    [-0.14 * S, 0.11 * S],
    [0.14 * S, 0.11 * S],
    [0.16 * S, -0.09 * S],
    [-0.16 * S, -0.09 * S]
  ];
  const backHatchGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(backHatchPts, 0.036 * S, 0.010 * S, {
    axis: 'z', cornerRadius: 0.022 * S, bevelSegments: 2
  }));
  const backHatch = markNamedPart(makeMesh('tun_back_cleanout_hatch', backHatchGeo, matIron));
  backHatch.position.set(0, L.baseY + L.tunH * 0.34, -(evalOuterRadius(0.34) + 0.012 * S));
  animGroup.add(backHatch);
  backHatchGeo.dispose();

  const leftHookX = evalOuterRadius(0.68) + 0.018 * S;
  const reliefPipeGeo = makeTaperedTube([
    [leftHookX - 0.03 * S, L.baseY + L.tunH * 0.68, 0],
    [leftHookX + 0.085 * S, L.baseY + L.tunH * 0.68, 0],
    [leftHookX + 0.085 * S, L.baseY + L.tunH * 0.84, 0]
  ], [0.026 * S, 0.024 * S, 0.020 * S], 12, 10, { capEnds: true });
  const reliefPipe = markNamedPart(makeMesh('tun_relief_valve_pipe', reliefPipeGeo, matCopper));
  animGroup.add(reliefPipe);
  reliefPipeGeo.dispose();

  const whistleCapGeo = makeLatheProfile([
    [0, 0],
    [0.034 * S, 0],
    [0.038 * S, 0.036 * S],
    [0.022 * S, 0.068 * S],
    [0, 0.078 * S]
  ], 12);
  const whistleCap = makeMesh('tun_relief_whistle_cap', whistleCapGeo, matBrass);
  whistleCap.position.set(leftHookX + 0.085 * S, L.baseY + L.tunH * 0.83, 0);
  animGroup.add(whistleCap);
  whistleCapGeo.dispose();

  // 7. Optional Side Sparge Arm, Sight Glass & Temperature Gauge (-X Flank)
  if (L.hasSpargeArm) {
    const spargeX = -(L.rBelly + 0.145 * S);
    const spargeLowY = L.baseY + L.tunH * 0.24;
    const spargeHighY = L.rimY - 0.14 * S;
    const spargeGeo = makeTaperedTube([
      [-(evalOuterRadius(0.24) - 0.02 * S), spargeLowY, -0.04 * S],
      [spargeX, spargeLowY, -0.04 * S],
      [spargeX, spargeHighY, -0.04 * S],
      [-(evalOuterRadius(0.85) - 0.02 * S), spargeHighY, -0.04 * S]
    ], 0.028 * S, 20, 12, { capEnds: true });
    const spargePipe = markNamedPart(makeMesh('tun_sparge_pipe', spargeGeo, matCopper));
    animGroup.add(spargePipe);
    spargeGeo.dispose();

    const sightX = -(L.rBelly + 0.105 * S);
    const sightZ = 0.145 * S;
    const sightH = L.tunH * 0.48;
    const sightY = L.baseY + L.tunH * 0.48;
    const sightTube = markNamedPart(makeMesh('tun_sight_glass', new THREE.CylinderGeometry(0.028 * S, 0.028 * S, sightH, 14), matGlass, false));
    sightTube.position.set(sightX, sightY, sightZ);
    animGroup.add(sightTube);

    const sightLiquid = makeMesh('tun_sight_wort_column', new THREE.CylinderGeometry(0.019 * S, 0.019 * S, sightH * 0.76, 12), matWort, false);
    sightLiquid.position.set(sightX, sightY - sightH * 0.08, sightZ);
    animGroup.add(sightLiquid);

    const capGeo = makeLatheProfile([
      [0, 0],
      [0.042 * S, 0],
      [0.042 * S, 0.036 * S],
      [0, 0.036 * S]
    ], 12);
    const braceGeo = makeRoundedBox(0.14 * S, 0.028 * S, 0.036 * S, 0.006 * S, 1, 2.4);
    for (const [tag, cy] of [['bot', sightY - sightH * 0.5 - 0.028 * S], ['top', sightY + sightH * 0.5 - 0.008 * S]]) {
      const cap = makeMesh(`tun_sight_cap_${tag}`, capGeo, matBrass);
      cap.position.set(sightX, cy, sightZ);
      animGroup.add(cap);

      const brace = makeMesh(`tun_sight_brace_${tag}`, braceGeo, matBrass);
      brace.position.set(sightX + 0.055 * S, cy + 0.018 * S, sightZ - 0.015 * S);
      brace.rotation.y = 0.25;
      animGroup.add(brace);
    }
    capGeo.dispose();
    braceGeo.dispose();

    // Temperature Gauge Dial (facing +Z on upper-right sparge manifold)
    const gaugeY = spargeHighY - 0.04 * S;
    const gaugeZ = 0.055 * S;
    const gaugeStemGeo = makeTaperedTube([
      [spargeX, gaugeY, -0.04 * S],
      [spargeX, gaugeY, gaugeZ]
    ], 0.018 * S, 8, 8, { capEnds: true });
    const gaugeStem = makeMesh('tun_gauge_stem', gaugeStemGeo, matBrass);
    animGroup.add(gaugeStem);
    gaugeStemGeo.dispose();

    const gaugeHousingGeo = makeLatheProfile([
      [0, -0.026 * S],
      [L.rGauge * 0.94, -0.026 * S],
      [L.rGauge, -0.014 * S],
      [L.rGauge, 0.018 * S],
      [L.rGauge * 0.92, 0.026 * S],
      [0, 0.026 * S]
    ], 20);
    const gaugeHousing = markNamedPart(makeMesh('tun_temp_gauge', gaugeHousingGeo, matBrass));
    gaugeHousing.rotation.x = Math.PI * 0.5;
    gaugeHousing.position.set(spargeX, gaugeY, gaugeZ + 0.018 * S);
    animGroup.add(gaugeHousing);
    gaugeHousingGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_tun_gauge_decal', (ctx2d, w, h) => {
      const cx = w * 0.5;
      const cy = h * 0.5;
      const r = w * 0.45;
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
      ctx2d.fill();
      ctx2d.lineWidth = 10;
      ctx2d.strokeStyle = '#3B8C5A';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, r * 0.78, Math.PI * 1.05, Math.PI * 1.65);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, r * 0.78, Math.PI * 1.65, Math.PI * 1.95);
      ctx2d.stroke();
      ctx2d.fillStyle = '#2B2520';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.textBaseline = 'middle';
      ctx2d.fillText('65 C', cx, cy + r * 0.42, r * 1.2);
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.lineWidth = 7;
      ctx2d.beginPath();
      ctx2d.moveTo(cx, cy);
      ctx2d.lineTo(cx + r * 0.42, cy - r * 0.52);
      ctx2d.stroke();
      ctx2d.fillStyle = '#39404A';
      ctx2d.beginPath();
      ctx2d.arc(cx, cy, 12, 0, Math.PI * 2);
      ctx2d.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.08 });

    const dialDiam = L.rGauge * 1.56;
    mountSurfaceDecal('tun_temp_gauge_decal', gaugeHousing, matGaugeDecal, [dialDiam, dialDiam], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });
  }

  // 8. Rear Hinge Knuckle & Hinged Hollow Copper Dome Lid
  const hingeKnuckle = markNamedPart(makeMesh('tun_lid_hinge_pin', new THREE.CylinderGeometry(0.028 * S, 0.028 * S, 0.24 * S, 10), matIron));
  hingeKnuckle.rotation.z = Math.PI * 0.5;
  hingeKnuckle.position.set(0, L.rimY + 0.01 * S, -(L.rTop + 0.022 * S));
  animGroup.add(hingeKnuckle);

  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.056 * S, 0.14 * S, 0.028 * S, 0.008 * S, 1, 2.4));
  for (const sx of [-0.072, 0.072]) {
    const strap = makeMesh(`tun_hinge_base_strap_${sx > 0 ? 'l' : 'r'}`, strapGeo, matIron);
    strap.position.set(sx * S, L.rimY - 0.068 * S, -(L.rTop + 0.018 * S));
    animGroup.add(strap);
  }
  strapGeo.dispose();

  const lidPivot = markNamedPart(mountPivotAtLocal('lid_pivot', animGroup, [0, L.rimY + 0.012 * S, -L.rTop], {
    role: 'lid_hinge',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-85, 0] },
    defaultOpenRatio: openAmount
  }));
  const lidOffset = makeOffsetGroup(lidPivot, 'lid_open_offset', { rot: [-openAmount * 1.32, 0, 0] });

  // True hollow copper dome shell so open/closed lid never clips interior mash
  const rLidOuter = L.rTop + 0.022 * S;
  const lidWall = 0.028 * S;
  const domeGeo = makeLatheProfile([
    [rLidOuter - lidWall, 0],
    [rLidOuter, 0],
    [rLidOuter, 0.042 * S],
    [rLidOuter * 0.88, L.domeH * 0.42],
    [rLidOuter * 0.58, L.domeH * 0.80],
    [L.rChimney * 1.18, L.domeH],
    [L.rChimney * 0.96, L.domeH],
    [rLidOuter * 0.54 - lidWall, L.domeH * 0.76],
    [rLidOuter * 0.84 - lidWall, L.domeH * 0.38],
    [rLidOuter - lidWall, 0]
  ], radialSeg);
  const domeMesh = markNamedPart(makeMesh('tun_copper_dome_lid', domeGeo, matCopper));
  domeMesh.position.set(0, 0, L.rTop);
  lidOffset.add(domeMesh);
  domeGeo.dispose();

  const chimneyGeo = makeLatheProfile([
    [0, L.domeH - 0.02 * S],
    [L.rChimney * 1.32, L.domeH - 0.02 * S],
    [L.rChimney * 1.32, L.domeH + 0.025 * S],
    [L.rChimney, L.domeH + 0.032 * S],
    [L.rChimney * 0.92, L.domeH + L.chimneyH * 0.78],
    [L.rChimney * 1.24, L.domeH + L.chimneyH * 0.86],
    [L.rChimney * 1.18, L.domeH + L.chimneyH],
    [0, L.domeH + L.chimneyH + 0.028 * S]
  ], lodSeg(20, 12));
  const chimneyMesh = markNamedPart(makeMesh('tun_steam_stack', chimneyGeo, matBrass));
  chimneyMesh.position.set(0, 0, L.rTop);
  lidOffset.add(chimneyMesh);
  chimneyGeo.dispose();

  const lidBandGeo = makeLatheProfile([
    [rLidOuter * 0.87, L.domeH * 0.38],
    [rLidOuter * 0.91, L.domeH * 0.39],
    [rLidOuter * 0.89, L.domeH * 0.48],
    [rLidOuter * 0.85, L.domeH * 0.47],
    [rLidOuter * 0.87, L.domeH * 0.38]
  ], radialSeg);
  const lidBand = makeMesh('tun_dome_trim_band', lidBandGeo, matBrass);
  lidBand.position.set(0, 0, L.rTop);
  lidOffset.add(lidBand);
  lidBandGeo.dispose();

  // Front lift handle on copper dome lid (+Z edge)
  const handleZ = L.rTop + rLidOuter * 0.78;
  const handleY = L.domeH * 0.36;
  const lidHandleGeo = makeTaperedTube([
    [-0.105 * S, handleY, handleZ - 0.015 * S],
    [-0.085 * S, handleY + 0.055 * S, handleZ + 0.068 * S],
    [0, handleY + 0.066 * S, handleZ + 0.084 * S],
    [0.085 * S, handleY + 0.055 * S, handleZ + 0.068 * S],
    [0.105 * S, handleY, handleZ - 0.015 * S]
  ], 0.018 * S, 16, 10, { capEnds: true });
  const lidHandle = markNamedPart(makeMesh('tun_lid_handle', lidHandleGeo, matBrass));
  lidOffset.add(lidHandle);
  lidHandleGeo.dispose();

  // 9. Sockets & Analytical Colliders
  addSocket('interior_socket', animGroup, [0, L.mashTopY + 0.08 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', lidOffset, [0, L.domeH + L.chimneyH + 0.028 * S, L.rTop], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('port_out', animGroup, [0, L.spigotY - 0.088 * S, L.spigotZ + 0.095 * S], [Math.PI * 0.5, 0, 0], {
    accepts: ['pipe_port']
  });

  addAutoCollider([vatMesh, hearthMesh], {
    name: 'col_mash_tun_body',
    type: 'box',
    parentNode: animGroup,
    layer: 'prop'
  });
  addAutoCollider([domeMesh, chimneyMesh], {
    name: 'col_mash_tun_lid',
    type: 'box',
    parentNode: lidOffset,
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