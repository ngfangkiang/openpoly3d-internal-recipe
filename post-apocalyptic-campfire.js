// Asset: post_apocalyptic_campfire | Pack: post_apocalyptic | OpenPoly3D V1.0 Recipe
export const meta = {
  id: 'post_apocalyptic_campfire',
  name: 'Post-Apocalyptic Campfire',
  pack: 'post_apocalyptic',
  archetype: 'nature_structure',
  rigClass: 'static_diorama',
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
  affordances: ['placeable_floor', 'light_source', 'crafting_station', 'customizable_colorway'],
  sceneTags: ['post_apocalyptic', 'campfire', 'wasteland', 'survival', 'firepit', 'diorama', 'vinyl_chibi'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    front_entry: 'Front approach anchor at the edge of the ash plinth for placing survivor gear',
    vfx_emitter: 'Center flame apex for attaching rising smoke, sparks, or heat-haze VFX',
    cup_slot: 'Flat bench top surface on the right side for placing a ration tin or canteen'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'rust_wasteland',
      options: ['rust_wasteland', 'toxic_bunker', 'ash_nomad']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    pitRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.62,
      min: 0.50,
      max: 0.78,
      step: 0.04
    },
    stoneRingCount: {
      type: 'integer',
      group: 'structure',
      default: 9,
      min: 7,
      max: 11,
      step: 1
    },
    hasCookingRig: {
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
      min: 0.80,
      max: 1.30,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Wasteland Survivor Campfire',
      values: { colorway: 'rust_wasteland', accentColor: '', pitRadius: 0.62, stoneRingCount: 9, hasCookingRig: true, nightMode: false, scale: 1.0 }
    },
    compact_min: {
      label: 'Small Nomad Firepit',
      values: { colorway: 'ash_nomad', accentColor: '', pitRadius: 0.50, stoneRingCount: 7, hasCookingRig: false, nightMode: false, scale: 0.85 }
    },
    grand_max: {
      label: 'Grand Outpost Hearth',
      values: { colorway: 'rust_wasteland', accentColor: '', pitRadius: 0.78, stoneRingCount: 11, hasCookingRig: true, nightMode: false, scale: 1.25 }
    },
    night_or_state: {
      label: 'Night Watch Bunker Fire',
      values: { colorway: 'toxic_bunker', accentColor: '#FF9E2C', pitRadius: 0.66, stoneRingCount: 9, hasCookingRig: true, nightMode: true, scale: 1.05 }
    },
    alt_silhouette: {
      label: 'Wide Bare Ruin Pit',
      values: { colorway: 'ash_nomad', accentColor: '#00E5FF', pitRadius: 0.74, stoneRingCount: 8, hasCookingRig: false, nightMode: false, scale: 1.0 }
    }
  },
  relatedAssets: [
    'salvaged_scrap_barricade',
    'rusted_oil_drum_brazier',
    'wasteland_supply_crate',
    'post_apocalyptic_watchtower'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, resolveHex, strictLayout,
    inferWorldTerrainRoleProfile,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeLatheProfile, makeSmoothBlob, makeFaceted, bakeConvexEdgeHighlight,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, registerMaterialEffect,
    markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['rust_wasteland', 'toxic_bunker', 'ash_nomad'], 'rust_wasteland');
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const pitRadius = clamp(options.pitRadius, 0.50, 0.78, 0.62);
  const stoneRingCount = clampInt(options.stoneRingCount, 7, 11, 9);
  const hasCookingRig = options.hasCookingRig !== undefined ? Boolean(options.hasCookingRig) : true;
  const nightMode = Boolean(options.nightMode);
  const S = clamp(options.scale, 0.80, 1.30, 1.0);

  setAppliedOptions({
    colorway, accentColor, pitRadius, stoneRingCount, hasCookingRig, nightMode, scale: S
  });

  const roleProfile = inferWorldTerrainRoleProfile({
    id: meta.id,
    name: meta.name,
    pack: meta.pack,
    archetype: meta.archetype,
    sceneTags: meta.sceneTags,
    colorway
  });

  const PALETTES = {
    rust_wasteland: {
      earth: '#5B4D42', ash: '#3E3B39', stone: '#757B84', wood: '#6B462B',
      scrap: '#9E4B32', iron: '#3A414A', brass: '#C99644', can: '#B3472F',
      stew: '#B86B2B', ember: '#FF5E1A', flame: '#FF9E2C'
    },
    toxic_bunker: {
      earth: '#4E5146', ash: '#353937', stone: '#687179', wood: '#574232',
      scrap: '#4F6D56', iron: '#323A42', brass: '#C29D48', can: '#5A7B50',
      stew: '#7BA33E', ember: '#FF7024', flame: '#FFAE34'
    },
    ash_nomad: {
      earth: '#635C56', ash: '#454342', stone: '#838991', wood: '#775338',
      scrap: '#6D7A86', iron: '#414852', brass: '#D4A24C', can: '#4A6E82',
      stew: '#A8582A', ember: '#FF4E1C', flame: '#FF9626'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.rust_wasteland;
  const flameHex = resolveHex(accentColor, pal.flame);
  const emberHex = resolveHex(accentColor, pal.ember);

  const rPit = pitRadius * S;
  const rPlinth = (pitRadius + 0.54) * S;
  const plinthH = 0.11 * S;
  const rEmber = rPit * 0.64;
  const rFlame = rPit * 0.24;
  const tripodH = (1.18 + (pitRadius - 0.50) * 0.45) * S;
  const rTripodFoot = rPit + 0.22 * S;
  const rPot = 0.17 * S;
  const potBaseY = plinthH + 0.44 * S;
  const potH = 0.20 * S;
  const potRimY = potBaseY + potH;
  const benchX = rPit + 0.30 * S;
  const benchZ = 0.24 * S;
  const benchH = 0.28 * S;
  const shieldZ = -(rPit + 0.24 * S);
  const shieldH = 0.58 * S;
  const L = strictLayout({
    S, rPit, rPlinth, plinthH, rEmber, rFlame, tripodH, rTripodFoot,
    rPot, potBaseY, potH, potRimY, benchX, benchZ, benchH, shieldZ, shieldH
  });

  const matEarth = makeMat('mat_camp_earth', 'stone_mineral', {
    color: pal.earth, roughness: 0.91, metalness: 0.02, weathering: roleProfile.weatheringPreset
  });
  const matAsh = makeMat('mat_camp_ash', 'stone_mineral', {
    color: pal.ash, roughness: 0.90, metalness: 0.02
  });
  const matStone = makeMat('mat_camp_stone', 'stone_mineral', {
    color: pal.stone, roughness: 0.86, metalness: 0.03, weathering: 'subtle'
  });
  const matWood = makeMat('mat_camp_wood', 'wood_natural', {
    color: pal.wood, roughness: 0.76, metalness: 0.02, weathering: 'subtle'
  });
  const matScrap = makeMat('mat_camp_scrap', 'primary_surface', {
    color: pal.scrap, roughness: 0.48, metalness: 0.38, hdrMetalness: 0.72,
    microKind: 'panel_lines', weathering: 'subtle'
  });
  const matCan = makeMat('mat_camp_can', 'cloth_accent', {
    color: pal.can, roughness: 0.44, metalness: 0.32, hdrMetalness: 0.65, weathering: 'subtle'
  });
  const matIron = makeMat('mat_camp_iron', 'metal_hardware', {
    color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
  });
  const matBrass = makeMat('mat_camp_brass', 'secondary_trim', {
    color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90
  });
  const matStew = makeMat('mat_camp_stew', 'glass_clear', {
    color: pal.stew, roughness: 0.14, metalness: 0.08
  });
  const matEmber = makeMat('mat_camp_ember', 'emissive_core', {
    color: emberHex, roughness: 0.54, metalness: 0.02,
    emissive: emberHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
    dayEmissive: emberHex, dayEmissiveIntensity: 0.45,
    nightEmissive: emberHex, nightEmissiveIntensity: 1.55,
    nightUseAccent: true
  });
  const matFlame = makeMat('mat_camp_flame', 'emissive_core', {
    color: flameHex, roughness: 0.18, metalness: 0.02,
    emissive: flameHex, emissiveIntensity: nightMode ? 1.85 : 0.65,
    dayEmissive: flameHex, dayEmissiveIntensity: 0.65,
    nightEmissive: flameHex, nightEmissiveIntensity: 1.85,
    nightUseAccent: true
  });

  registerMaterialEffect(matFlame, { pulseHz: 2.2, pulseAmpRange: [0.85, 1.15] });
  registerMaterialEffect(matEmber, { pulseHz: 1.1, pulseAmpRange: [0.80, 1.12] });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.rust_wasteland;
    const fHex = rHex(applied.accentColor, p.flame);
    const eHex = rHex(applied.accentColor, p.ember);
    if (matByName.mat_camp_earth) matByName.mat_camp_earth.color.set(p.earth);
    if (matByName.mat_camp_ash) matByName.mat_camp_ash.color.set(p.ash);
    if (matByName.mat_camp_stone) matByName.mat_camp_stone.color.set(p.stone);
    if (matByName.mat_camp_wood) matByName.mat_camp_wood.color.set(p.wood);
    if (matByName.mat_camp_scrap) matByName.mat_camp_scrap.color.set(p.scrap);
    if (matByName.mat_camp_can) matByName.mat_camp_can.color.set(p.can);
    if (matByName.mat_camp_iron) matByName.mat_camp_iron.color.set(p.iron);
    if (matByName.mat_camp_brass) matByName.mat_camp_brass.color.set(p.brass);
    if (matByName.mat_camp_stew) matByName.mat_camp_stew.color.set(p.stew);
    if (matByName.mat_camp_ember) {
      matByName.mat_camp_ember.color.set(eHex);
      setDayEmissive(matByName.mat_camp_ember, eHex, 0.45);
      setNightEmissive(matByName.mat_camp_ember, eHex, 1.55);
    }
    if (matByName.mat_camp_flame) {
      matByName.mat_camp_flame.color.set(fHex);
      setDayEmissive(matByName.mat_camp_flame, fHex, 0.65);
      setNightEmissive(matByName.mat_camp_flame, fHex, 1.85);
    }
  });

  // 1. Grounded Scorched Earth Plinth & Ash Bed
  const plinthProfile = [
    [0, 0],
    [L.rPlinth * 0.98, 0],
    [L.rPlinth, L.plinthH * 0.48],
    [L.rPlinth * 0.93, L.plinthH],
    [0, L.plinthH]
  ];
  const plinthGeo = makeLatheProfile(plinthProfile, 16);
  const plinthMesh = markNamedPart(makeMesh('campfire_earth_plinth', plinthGeo, matEarth));
  animGroup.add(plinthMesh);
  plinthGeo.dispose();

  const ashGeo = makeSmoothBlob(L.rPit * 0.90, {
    wSeg: 12, hSeg: 8, amp: 0.06, freq: 2.8, scaleX: 1.0, scaleY: 0.14, scaleZ: 1.0, seed: 11
  });
  const ashBed = markNamedPart(makeMesh('campfire_ash_bed', ashGeo, matAsh));
  ashBed.position.set(0, L.plinthH + 0.012 * S, 0);
  animGroup.add(ashBed);
  ashGeo.dispose();

  // 2. Salvaged Rubble Stone & Broken Cinderblock Firepit Ring
  const rStoneBase = (Math.PI * L.rPit / stoneRingCount) * 0.66;
  for (let i = 0; i < stoneRingCount; i++) {
    const ang = (i / stoneRingCount) * Math.PI * 2 + 0.18;
    const isBlock = i % 3 === 1;
    const sScale = 0.88 + rand() * 0.26;
    const sx = Math.cos(ang) * L.rPit;
    const sz = Math.sin(ang) * L.rPit;
    const stoneH = (isBlock ? 0.16 : 0.14 + rand() * 0.05) * S;
    let stoneGeo;
    if (isBlock) {
      stoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(rStoneBase * 1.65, stoneH, rStoneBase * 1.18, 0.016 * S, 1, 2.5));
    } else {
      stoneGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rStoneBase * sScale, {
        wSeg: 7, hSeg: 5, amp: 0.16, freq: 2.6, scaleX: 1.15, scaleY: 0.72, scaleZ: 0.96, seed: 20 + i
      })));
    }
    const stone = makeMesh(`firepit_stone_${i + 1}`, stoneGeo, matStone);
    stone.position.set(sx, L.plinthH + stoneH * 0.44, sz);
    stone.rotation.set((rand() - 0.5) * 0.10, -ang + Math.PI * 0.5 + (rand() - 0.5) * 0.18, (rand() - 0.5) * 0.10);
    animGroup.add(stone);
    stoneGeo.dispose();
  }

  // 3. Glowing Ember Core & Scattered Coals
  const emberMoundGeo = makeSmoothBlob(L.rEmber * 0.72, {
    wSeg: 10, hSeg: 7, amp: 0.12, freq: 3.4, scaleX: 1.0, scaleY: 0.34, scaleZ: 1.0, seed: 33
  });
  const emberMound = markNamedPart(makeMesh('campfire_ember_mound', emberMoundGeo, matEmber, false));
  emberMound.position.set(0, L.plinthH + 0.036 * S, 0);
  animGroup.add(emberMound);
  emberMoundGeo.dispose();

  const coalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.DodecahedronGeometry(0.044 * S, 0)));
  for (let c = 0; c < 4; c++) {
    const cAng = c * 1.57 + 0.45;
    const cDist = L.rEmber * (0.48 + (c % 2) * 0.20);
    const coal = makeMesh(`campfire_coal_${c + 1}`, coalGeo, matEmber, false);
    coal.position.set(Math.cos(cAng) * cDist, L.plinthH + 0.055 * S, Math.sin(cAng) * cDist);
    coal.rotation.set(0.4 * c, 0.9 * c, 0.3 * c);
    animGroup.add(coal);
  }
  coalGeo.dispose();

  // 4. Crossed Salvaged Timber Logs & Charred Planks
  const logLen = L.rPit * 1.24;
  const logGeo = makeRoundedBox(0.088 * S, 0.078 * S, logLen, 0.026 * S, 1, 2.35);
  const logConfigs = [
    { yaw: 0.22, pitch: 0.26, offX: 0.04, offZ: 0.02, yLift: 0.10 },
    { yaw: 1.48, pitch: 0.24, offX: -0.05, offZ: 0.04, yLift: 0.11 },
    { yaw: 2.75, pitch: 0.28, offX: -0.02, offZ: -0.05, yLift: 0.12 },
    { yaw: 4.02, pitch: 0.22, offX: 0.06, offZ: -0.04, yLift: 0.10 },
    { yaw: 5.25, pitch: 0.30, offX: -0.04, offZ: 0.03, yLift: 0.13 }
  ];
  for (let li = 0; li < logConfigs.length; li++) {
    const cfg = logConfigs[li];
    const log = makeMesh(`campfire_log_${li + 1}`, logGeo, matWood);
    log.position.set(cfg.offX * S, L.plinthH + cfg.yLift * S, cfg.offZ * S);
    log.rotation.set(cfg.pitch, cfg.yaw, (rand() - 0.5) * 0.08);
    animGroup.add(log);
  }
  logGeo.dispose();

  // 5. Stylized Multi-Tongue Flame Cluster
  const flameProfile = [
    [0, 0],
    [L.rFlame * 0.72, 0.04 * S],
    [L.rFlame * 0.96, 0.12 * S],
    [L.rFlame * 0.76, 0.23 * S],
    [L.rFlame * 0.40, 0.33 * S],
    [0, 0.42 * S]
  ];
  const flameMainGeo = makeLatheProfile(flameProfile, 10);
  const flameMain = markNamedPart(makeMesh('campfire_flame_core', flameMainGeo, matFlame, false));
  flameMain.position.set(0, L.plinthH + 0.08 * S, 0);
  animGroup.add(flameMain);
  flameMainGeo.dispose();

  const tongueProfile = [
    [0, 0],
    [L.rFlame * 0.48, 0.03 * S],
    [L.rFlame * 0.56, 0.10 * S],
    [L.rFlame * 0.30, 0.20 * S],
    [0, 0.28 * S]
  ];
  const tongueGeo = makeLatheProfile(tongueProfile, 8);
  for (let fi = 0; fi < 3; fi++) {
    const fAng = fi * (Math.PI * 2 / 3) + 0.35;
    const tongue = makeMesh(`campfire_flame_tongue_${fi + 1}`, tongueGeo, fi === 0 ? matFlame : matEmber, false);
    tongue.position.set(Math.cos(fAng) * L.rFlame * 0.62, L.plinthH + 0.07 * S, Math.sin(fAng) * L.rFlame * 0.62);
    tongue.rotation.set(Math.sin(fAng) * 0.22, fAng, -Math.cos(fAng) * 0.22);
    animGroup.add(tongue);
  }
  tongueGeo.dispose();

  // 6. Rear Salvaged Corrugated Scrap Windbreak (-Z Back-3/4 Focal Detail + Stencil Decal)
  const shieldW = L.rPit * 1.18;
  const shieldD = 0.048 * S;
  const shieldGeo = bakeConvexEdgeHighlight(makeRoundedBox(shieldW, L.shieldH, shieldD, 0.014 * S, 2, 2.5));
  const shieldMesh = markNamedPart(makeMesh('campfire_scrap_windbreak', shieldGeo, matScrap));
  shieldMesh.position.set(-0.08 * S, L.plinthH + L.shieldH * 0.48, L.shieldZ);
  shieldMesh.rotation.set(-0.14, 0.16, 0.04);
  animGroup.add(shieldMesh);
  shieldGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.016 * S, 8, 6);
  for (const sx of [-1, 1]) {
    const stakeX = -0.08 * S + sx * shieldW * 0.36;
    makeStrutBetween(
      `windbreak_stake_${sx > 0 ? 'l' : 'r'}`,
      [stakeX, L.plinthH - 0.02 * S, L.shieldZ - 0.14 * S],
      [stakeX, L.plinthH + L.shieldH * 0.88, L.shieldZ + 0.01 * S],
      0.018 * S, matIron, { parent: animGroup, embed: 0.02 * S }
    );
    const rivet = makeMesh(`windbreak_rivet_${sx > 0 ? 'l' : 'r'}`, rivetGeo, matBrass);
    rivet.position.set(stakeX, L.plinthH + L.shieldH * 0.78, L.shieldZ + shieldD * 0.55);
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  const matHazardDecal = makeCanvasDecal('mat_camp_hazard_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2A2522';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.fillStyle = '#D99B26';
    for (let x = -h; x < w + h; x += 48) {
      ctx2d.beginPath();
      ctx2d.moveTo(x, 0);
      ctx2d.lineTo(x + 22, 0);
      ctx2d.lineTo(x + 22 - h * 0.35, 36);
      ctx2d.lineTo(x - h * 0.35, 36);
      ctx2d.closePath();
      ctx2d.fill();
      ctx2d.beginPath();
      ctx2d.moveTo(x, h - 36);
      ctx2d.lineTo(x + 22, h - 36);
      ctx2d.lineTo(x + 22 - h * 0.35, h);
      ctx2d.lineTo(x - h * 0.35, h);
      ctx2d.closePath();
      ctx2d.fill();
    }
    ctx2d.strokeStyle = '#E6B84C';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(14, 46, w - 28, h - 92);
    ctx2d.fillStyle = '#F2E8D5';
    ctx2d.font = 'bold 58px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('CAMP 07', w * 0.5, h * 0.5, w - 56);
  }, { width: 256, height: 160, roughness: 0.46, metalness: 0.16 });
  mountSurfaceDecal('windbreak_hazard_sign', shieldMesh, matHazardDecal, [shieldW * 0.68, L.shieldH * 0.58], {
    face: '+z',
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 7. Side Salvaged Plank Seat on Cinderblock Supports (+X Asymmetric Accent)
  const benchGroup = markNamedPart(makeMesh('campfire_bench_plank', makeRoundedBox(0.24 * S, 0.055 * S, 0.72 * S, 0.012 * S, 2, 2.4), matWood));
  benchGroup.position.set(L.benchX, L.plinthH + L.benchH, L.benchZ);
  benchGroup.rotation.y = -0.34;
  animGroup.add(benchGroup);

  const legBlockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, L.benchH - 0.015 * S, 0.16 * S, 0.014 * S, 1, 2.5));
  for (const sz of [-1, 1]) {
    const offZ = sz * 0.24 * S;
    const lx = L.benchX - Math.sin(-0.34) * offZ;
    const lz = L.benchZ + Math.cos(-0.34) * offZ;
    const legBlock = makeMesh(`bench_support_${sz > 0 ? 'f' : 'b'}`, legBlockGeo, matStone);
    legBlock.position.set(lx, L.plinthH + (L.benchH - 0.015 * S) * 0.5, lz);
    legBlock.rotation.y = -0.34;
    animGroup.add(legBlock);
  }
  legBlockGeo.dispose();

  // 8. Optional Rebar Tripod Cooking Rig, Hanging Stew Pot & Wasteland Jerrycan
  if (hasCookingRig) {
    const apexPos = [0, L.plinthH + L.tripodH, 0];
    const tripodAngles = [0.55, 2.65, 4.72];
    for (let ti = 0; ti < 3; ti++) {
      const tAng = tripodAngles[ti];
      const footPos = [
        Math.cos(tAng) * L.rTripodFoot,
        L.plinthH - 0.02 * S,
        Math.sin(tAng) * L.rTripodFoot
      ];
      makeStrutBetween(`tripod_leg_${ti + 1}`, footPos, apexPos, 0.022 * S, matIron, {
        parent: animGroup, embed: 0.025 * S
      });
    }

    const apexRing = markNamedPart(makeMesh('tripod_apex_ring', new THREE.TorusGeometry(0.056 * S, 0.016 * S, 8, 14), matBrass));
    apexRing.position.set(0, L.plinthH + L.tripodH - 0.02 * S, 0);
    apexRing.rotation.x = Math.PI * 0.5;
    animGroup.add(apexRing);

    makeStrutBetween('pot_hanging_chain', [0, L.plinthH + L.tripodH - 0.02 * S, 0], [0, L.potRimY + 0.06 * S, 0], 0.012 * S, matIron, {
      parent: animGroup, embed: 0.015 * S
    });

    const potBail = makeMesh('pot_bail_handle', new THREE.TorusGeometry(L.rPot * 0.96, 0.011 * S, 8, 16, Math.PI), matIron);
    potBail.position.set(0, L.potRimY - 0.01 * S, 0);
    animGroup.add(potBail);

    const potProfile = [
      [0, 0],
      [L.rPot * 0.78, 0],
      [L.rPot * 1.04, L.potH * 0.38],
      [L.rPot * 0.96, L.potH * 0.86],
      [L.rPot * 1.06, L.potH],
      [L.rPot * 0.86, L.potH],
      [L.rPot * 0.84, L.potH * 0.78],
      [0, L.potH * 0.78]
    ];
    const potGeo = makeLatheProfile(potProfile, 16);
    const potMesh = markNamedPart(makeMesh('campfire_cooking_pot', potGeo, matIron));
    potMesh.position.set(0, L.potBaseY, 0);
    animGroup.add(potMesh);
    potGeo.dispose();

    const stewGeo = makeLatheProfile([[0, 0], [L.rPot * 0.82, 0], [L.rPot * 0.82, 0.018 * S], [0, 0.018 * S]], 14);
    const stewMesh = makeMesh('campfire_pot_stew', stewGeo, matStew);
    stewMesh.position.set(0, L.potBaseY + L.potH * 0.76, 0);
    animGroup.add(stewMesh);
    stewGeo.dispose();

    // Salvaged Steel Jerrycan (-X side, sum-of-radii spaced clear of stones & tripod)
    const canX = -(L.rPit + 0.30 * S);
    const canZ = 0.22 * S;
    const canW = 0.16 * S, canH = 0.30 * S, canD = 0.24 * S;
    const canBody = markNamedPart(makeMesh('salvaged_jerrycan', bakeConvexEdgeHighlight(makeRoundedBox(canW, canH, canD, 0.022 * S, 2, 2.5)), matCan));
    canBody.position.set(canX, L.plinthH + canH * 0.5, canZ);
    canBody.rotation.y = 0.42;
    animGroup.add(canBody);

    const canCap = makeMesh('jerrycan_cap', makeLatheProfile([[0, 0], [0.026 * S, 0], [0.026 * S, 0.036 * S], [0, 0.036 * S]], 10), matBrass);
    canCap.position.set(canX + Math.sin(0.42) * 0.055 * S, L.plinthH + canH - 0.004 * S, canZ + Math.cos(0.42) * 0.055 * S);
    animGroup.add(canCap);

    const canHandle = makeMesh('jerrycan_handle', makeRoundedBox(0.032 * S, 0.044 * S, 0.11 * S, 0.008 * S, 1, 2.5), matIron);
    canHandle.position.set(canX - Math.sin(0.42) * 0.03 * S, L.plinthH + canH + 0.018 * S, canZ - Math.cos(0.42) * 0.03 * S);
    canHandle.rotation.y = 0.42;
    animGroup.add(canHandle);

    // Enamel Tin Mug resting on the bench
    const mugProfile = [
      [0, 0], [0.042 * S, 0], [0.044 * S, 0.088 * S],
      [0.048 * S, 0.094 * S], [0.038 * S, 0.094 * S], [0.036 * S, 0.016 * S], [0, 0.016 * S]
    ];
    const mugGeo = makeLatheProfile(mugProfile, 12);
    const mug = makeMesh('survivor_tin_mug', mugGeo, matBrass);
    mug.position.set(L.benchX + 0.02 * S, L.plinthH + L.benchH + 0.024 * S, L.benchZ + 0.16 * S);
    animGroup.add(mug);
    mugGeo.dispose();
  }

  // 9. Standard Sockets & Physics Collider
  addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.84], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('vfx_emitter', animGroup, [0, L.plinthH + 0.48 * S, 0], [0, 0, 0], {
    accepts: ['vfx_status']
  });
  addSocket('cup_slot', animGroup, [L.benchX, L.plinthH + L.benchH + 0.03 * S, L.benchZ - 0.10 * S], [0, -0.34, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_campfire_diorama',
    type: 'box',
    parentNode: animGroup,
    layer: 'terrain'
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