// Asset: giant_garden_hose | Pack: camping_outdoor | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: hinge_mechanism | Pivot: bottom-center

export const meta = {
  id: 'giant_garden_hose',
  name: 'Giant Garden Hose',
  pack: 'camping_outdoor',
  archetype: 'interactive_prop',
  rigClass: 'hinge_mechanism',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 1.35,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'interactive_trigger', 'water_emitter', 'customizable_colorway'],
  sceneTags: ['garden', 'hose', 'giant', 'outdoor', 'water', 'backyard', 'prop'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
  socketDescriptions: {
    vfx_muzzle: 'Front brass spray nozzle diffuser port for water jet or mist VFX emitters',
    interior_socket: 'Central reel hub crown for placing watering cans, tools, or pickups',
    top_stack: 'Upper hose coil rim for stacking small outdoor props or collectibles'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'classic_garden',
      options: ['classic_garden', 'sunburst_vinyl', 'aqua_heavy_duty']
    },
    coilRadius: {
      type: 'number',
      group: 'proportion',
      default: 0.78,
      min: 0.58,
      max: 1.05,
      step: 0.05
    },
    coilTurns: {
      type: 'integer',
      group: 'structure',
      default: 3,
      min: 2,
      max: 4,
      step: 1
    },
    hasSpigotStation: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    triggerPull: {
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
      min: 0.75,
      max: 1.45,
      step: 0.05
    }
  },
  presets: {
    default_hero: {
      label: 'Classic Backyard Giant Hose',
      values: {
        colorway: 'classic_garden',
        coilRadius: 0.78,
        coilTurns: 3,
        hasSpigotStation: true,
        triggerPull: 0.0,
        nightMode: false,
        scale: 1.0
      }
    },
    compact_min: {
      label: 'Compact Sunburst Coil',
      values: {
        colorway: 'sunburst_vinyl',
        coilRadius: 0.58,
        coilTurns: 2,
        hasSpigotStation: false,
        triggerPull: 0.0,
        nightMode: false,
        scale: 0.8
      }
    },
    grand_max: {
      label: 'Colossal 4-Tier Aqua Reel',
      values: {
        colorway: 'aqua_heavy_duty',
        coilRadius: 1.02,
        coilTurns: 4,
        hasSpigotStation: true,
        triggerPull: 0.7,
        nightMode: false,
        scale: 1.35
      }
    },
    night_or_state: {
      label: 'Night Pressurized Spray',
      values: {
        colorway: 'aqua_heavy_duty',
        coilRadius: 0.82,
        coilTurns: 3,
        hasSpigotStation: true,
        triggerPull: 0.8,
        nightMode: true,
        scale: 1.05
      }
    },
    alt_silhouette: {
      label: 'Wide Low Sunburst Bundle',
      values: {
        colorway: 'sunburst_vinyl',
        coilRadius: 0.92,
        coilTurns: 2,
        hasSpigotStation: false,
        triggerPull: 0.4,
        nightMode: false,
        scale: 1.1
      }
    }
  },
  relatedAssets: [
    'giant_watering_can',
    'garden_brass_sprinkler',
    'backyard_timber_planter',
    'outdoor_spigot_fountain'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, clampInt, pick, strictLayout,
    inferSpatialPropRoleProfile,
    makeOffsetGroup, mountPivotAtLocal,
    makeMat, makeMesh, makeStrutBetween,
    makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeTaperedTube,
    bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
    animGroup, setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(options.colorway, ['classic_garden', 'sunburst_vinyl', 'aqua_heavy_duty'], 'classic_garden');
  const coilRadius = clamp(options.coilRadius, 0.58, 1.05, 0.78);
  const coilTurns = clampInt(options.coilTurns, 2, 4, 3);
  const hasSpigotStation = options.hasSpigotStation !== undefined ? Boolean(options.hasSpigotStation) : true;
  const triggerPull = clamp(options.triggerPull, 0.0, 1.0, 0.0);
  const nightMode = Boolean(options.nightMode);
  const scaleVal = clamp(options.scale, 0.75, 1.45, 1.0);

  setAppliedOptions({
    colorway,
    coilRadius,
    coilTurns,
    hasSpigotStation,
    triggerPull,
    nightMode,
    scale: scaleVal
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
    classic_garden: {
      hose: '#3B9A4A',
      stripe: '#72D468',
      timber: '#9C6B3F',
      iron: '#3A414A',
      brass: '#D4A24C',
      valve: '#C93B4B',
      glow: '#00E5FF'
    },
    sunburst_vinyl: {
      hose: '#E5A82E',
      stripe: '#FFE07A',
      timber: '#8A5A32',
      iron: '#3E4550',
      brass: '#D8A648',
      valve: '#C93B4B',
      glow: '#38D9FF'
    },
    aqua_heavy_duty: {
      hose: '#2B8CA3',
      stripe: '#7DE2F2',
      timber: '#7A828E',
      iron: '#2F3640',
      brass: '#B8C4D0',
      valve: '#E86A2C',
      glow: '#00E5FF'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.classic_garden;

  const S = scaleVal;
  const rCoil = coilRadius * S;
  const rHose = 0.125 * S;
  const plinthH = 0.075 * S;
  const plinthR = rCoil + rHose + 0.14 * S;
  const coilBaseY = plinthH + rHose * 0.86;
  const coilPitchY = rHose * 1.72;
  const coilTopY = coilBaseY + (coilTurns - 1) * coilPitchY;
  const rHub = Math.max(0.22 * S, rCoil - rHose * 1.65);
  const hubTopY = coilTopY + rHose * 0.82;
  const nozzleZ = rCoil + rHose + 0.48 * S;
  const nozzleY = plinthH + 0.56 * S;
  const nozzlePitch = -0.22;
  const spigotX = -(rCoil + rHose + 0.34 * S);
  const spigotZ = -rCoil * 0.36;
  const spigotTopY = coilTopY + 0.32 * S;
  const rGauge = 0.105 * S;
  const rWheel = 0.165 * S;

  const L = strictLayout({
    S,
    rCoil,
    rHose,
    plinthH,
    plinthR,
    coilBaseY,
    coilPitchY,
    coilTopY,
    rHub,
    hubTopY,
    nozzleZ,
    nozzleY,
    nozzlePitch,
    spigotX,
    spigotZ,
    spigotTopY,
    rGauge,
    rWheel
  });

  const matHose = makeMat('mat_hose_rubber', 'primary_surface', {
    color: pal.hose,
    roughness: 0.44,
    metalness: 0.04,
    microTexture: true,
    microKind: 'rubber',
    weathering: roleProfile.weatheringPreset
  });
  const matStripe = makeMat('mat_hose_stripe', 'secondary_trim', {
    color: pal.stripe,
    roughness: 0.40,
    metalness: 0.05
  });
  const matTimber = makeMat('mat_hose_timber', 'wood_natural', {
    color: pal.timber,
    roughness: 0.78,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: 'subtle'
  });
  const matIron = makeMat('mat_hose_iron', 'metal_hardware', {
    color: pal.iron,
    roughness: 0.36,
    metalness: 0.54,
    hdrMetalness: 0.84,
    weathering: 'subtle'
  });
  const matBrass = makeMat('mat_hose_brass', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.24,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matValve = makeMat('mat_hose_valve', 'cloth_accent', {
    color: pal.valve,
    roughness: 0.46,
    metalness: 0.08
  });
  const matGlass = makeMat('mat_hose_glass', 'glass_clear', {
    color: '#8FD3F4',
    roughness: 0.10,
    metalness: 0.12,
    transparent: true,
    opacity: 0.42,
    depthWrite: false
  });
  const matWaterGlow = makeMat('mat_hose_water_glow', 'emissive_core', {
    color: pal.glow,
    roughness: 0.12,
    metalness: 0.10,
    emissive: pal.glow,
    emissiveIntensity: nightMode ? 1.45 : 0.22,
    dayEmissive: pal.glow,
    dayEmissiveIntensity: 0.22,
    nightEmissive: pal.glow,
    nightEmissiveIntensity: 1.45,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.classic_garden;
    if (matByName.mat_hose_rubber) matByName.mat_hose_rubber.color.set(p.hose);
    if (matByName.mat_hose_stripe) matByName.mat_hose_stripe.color.set(p.stripe);
    if (matByName.mat_hose_timber) matByName.mat_hose_timber.color.set(p.timber);
    if (matByName.mat_hose_iron) matByName.mat_hose_iron.color.set(p.iron);
    if (matByName.mat_hose_brass) matByName.mat_hose_brass.color.set(p.brass);
    if (matByName.mat_hose_valve) matByName.mat_hose_valve.color.set(p.valve);
    if (matByName.mat_hose_water_glow) {
      matByName.mat_hose_water_glow.color.set(p.glow);
      setDayEmissive(matByName.mat_hose_water_glow, p.glow, 0.22);
      setNightEmissive(matByName.mat_hose_water_glow, p.glow, 1.45);
    }
  });

  // 1. Timber & Cast-Iron Garden Cradle Base
  const basePlateGeo = makeLatheProfile([
    [0, 0],
    [L.plinthR, 0],
    [L.plinthR, L.plinthH * 0.65],
    [L.plinthR - 0.035 * S, L.plinthH],
    [0, L.plinthH]
  ], 16);
  const basePlate = markNamedPart(makeMesh('hose_cradle_base', basePlateGeo, matTimber));
  animGroup.add(basePlate);
  basePlateGeo.dispose();

  const trimRingGeo = makeLatheProfile([
    [0, L.plinthH - 0.004 * S],
    [L.plinthR - 0.065 * S, L.plinthH - 0.004 * S],
    [L.plinthR - 0.065 * S, L.plinthH + 0.018 * S],
    [L.plinthR - 0.085 * S, L.plinthH + 0.022 * S],
    [0, L.plinthH + 0.022 * S]
  ], 16);
  const trimRing = makeMesh('hose_cradle_inner_pad', trimRingGeo, matIron);
  animGroup.add(trimRing);
  trimRingGeo.dispose();

  const chockGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.14 * S, 0.16 * S, 0.18 * S, 0.022 * S, 2, 2.35, 0.86));
  const rivetGeo = new THREE.SphereGeometry(0.018 * S, 8, 6);
  for (const [ci, deg] of [[1, 42], [2, 138], [3, 222], [4, 318]]) {
    const rad = (deg * Math.PI) / 180;
    const dist = L.rCoil + L.rHose + 0.032 * S;
    const chock = makeMesh(`hose_chock_${ci}`, chockGeo, matIron);
    chock.position.set(Math.cos(rad) * dist, L.plinthH + 0.068 * S, Math.sin(rad) * dist);
    chock.rotation.y = -rad + Math.PI * 0.5 + (rand() - 0.5) * 0.05;
    animGroup.add(chock);

    const rivet = makeMesh(`hose_chock_rivet_${ci}`, rivetGeo, matBrass);
    rivet.position.set(Math.cos(rad) * (dist + 0.068 * S), L.plinthH + 0.105 * S, Math.sin(rad) * (dist + 0.068 * S));
    animGroup.add(rivet);
  }
  chockGeo.dispose();

  // 2. Central Cast-Iron & Brass Reel Hub Drum
  const hubGeo = makeLatheProfile([
    [0, L.plinthH],
    [L.rHub * 1.06, L.plinthH],
    [L.rHub * 1.04, L.plinthH + 0.06 * S],
    [L.rHub * 0.90, L.plinthH + 0.12 * S],
    [L.rHub * 0.88, L.hubTopY - 0.09 * S],
    [L.rHub * 1.04, L.hubTopY - 0.04 * S],
    [L.rHub * 1.02, L.hubTopY],
    [0, L.hubTopY]
  ], 18);
  const hubMesh = markNamedPart(makeMesh('hose_reel_hub', hubGeo, matIron));
  animGroup.add(hubMesh);
  hubGeo.dispose();

  const hubCapGeo = makeLatheProfile([
    [0, L.hubTopY - 0.008 * S],
    [L.rHub * 0.78, L.hubTopY - 0.008 * S],
    [L.rHub * 0.76, L.hubTopY + 0.032 * S],
    [L.rHub * 0.68, L.hubTopY + 0.045 * S],
    [0, L.hubTopY + 0.045 * S]
  ], 16);
  const hubCap = markNamedPart(makeMesh('hose_hub_cap', hubCapGeo, matBrass));
  animGroup.add(hubCap);
  hubCapGeo.dispose();

  const matHubDecal = makeCanvasDecal('mat_hose_hub_emblem', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#2B333D';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.beginPath();
    ctx2d.moveTo(w * 0.5, h * 0.22);
    ctx2d.quadraticCurveTo(w * 0.72, h * 0.56, w * 0.5, h * 0.72);
    ctx2d.quadraticCurveTo(w * 0.28, h * 0.56, w * 0.5, h * 0.22);
    ctx2d.fill();
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.font = 'bold 26px sans-serif';
    ctx2d.textAlign = 'center';
    ctx2d.fillText('HYDRO-MAX', w * 0.5, h * 0.86, w * 0.68);
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.32, metalness: 0.28 });
  mountSurfaceDecal('hose_hub_emblem', hubCap, matHubDecal, [L.rHub * 1.18, L.rHub * 1.18], {
    face: '+y',
    shape: 'circle',
    surfaceOffset: 0.005 * S,
    parent: animGroup
  });

  // 3. Giant Multi-Tier Coiled Garden Hose (Continuous Helical Tube)
  const coilPts = [];
  const coilSteps = coilTurns * 20;
  for (let i = 0; i <= coilSteps; i++) {
    const t = i / coilSteps;
    const ang = -Math.PI * 0.78 + t * coilTurns * Math.PI * 2;
    const wobble = Math.sin(ang * 3.0) * 0.018 * S;
    const rad = L.rCoil * (1.0 - t * 0.045) + wobble;
    const y = L.coilBaseY + t * (coilTurns - 1) * L.coilPitchY;
    coilPts.push([Math.cos(ang) * rad, y, Math.sin(ang) * rad]);
  }
  const coilGeo = makeTaperedTube(coilPts, L.rHose, Math.min(72, coilTurns * 22), 12, {
    profile: 'round',
    capEnds: true
  });
  const coilMesh = markNamedPart(makeMesh('hose_main_coil', coilGeo, matHose));
  animGroup.add(coilMesh);
  coilGeo.dispose();

  // Accent Outer Stripe Rib Tracing the Top Coil
  const stripePts = [];
  const stripeSteps = 28;
  for (let i = 0; i <= stripeSteps; i++) {
    const u = i / stripeSteps;
    const ang = -Math.PI * 0.78 + (coilTurns - 1 + u) * Math.PI * 2;
    const rad = L.rCoil * (1.0 - ((coilTurns - 1 + u) / coilTurns) * 0.045) + L.rHose * 0.88;
    const y = L.coilBaseY + ((coilTurns - 1 + u) / coilTurns) * (coilTurns - 1) * L.coilPitchY + L.rHose * 0.24;
    stripePts.push([Math.cos(ang) * rad, y, Math.sin(ang) * rad]);
  }
  const stripeGeo = makeTaperedTube(stripePts, L.rHose * 0.24, 32, 8, { profile: 'ribbon', aspect: 0.6 });
  const stripeMesh = makeMesh('hose_top_stripe', stripeGeo, matStripe);
  animGroup.add(stripeMesh);
  stripeGeo.dispose();

  // Brass Coil Retention Straps & Clasps (4-View Detail on Back & Sides)
  const strapH = (coilTurns - 1) * L.coilPitchY + L.rHose * 2.12;
  const strapMidY = L.coilBaseY + (coilTurns - 1) * L.coilPitchY * 0.5;
  const strapGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, strapH, L.rHose * 2.18, 0.016 * S, 2, 2.4));
  const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.072 * S, 0.048 * S, 0.012 * S, 1, 2.5));
  for (const [si, deg] of [[1, 12], [2, 188], [3, 275]]) {
    const rad = (deg * Math.PI) / 180;
    const strap = makeMesh(`hose_coil_strap_${si}`, strapGeo, matBrass);
    strap.position.set(Math.cos(rad) * L.rCoil, strapMidY, Math.sin(rad) * L.rCoil);
    strap.rotation.y = -rad + Math.PI * 0.5;
    animGroup.add(strap);

    const buckle = makeMesh(`hose_strap_buckle_${si}`, buckleGeo, matIron);
    buckle.position.set(
      Math.cos(rad) * (L.rCoil + L.rHose + 0.012 * S),
      strapMidY + 0.04 * S,
      Math.sin(rad) * (L.rCoil + L.rHose + 0.012 * S)
    );
    buckle.rotation.y = -rad + Math.PI * 0.5;
    animGroup.add(buckle);
  }
  strapGeo.dispose();
  buckleGeo.dispose();

  // 4. Sweeping Hero Lead Hose Out to Front Nozzle (+Z) & Forged Cradle Stand
  const topEndPt = coilPts[coilPts.length - 1];
  const nozzleInletPos = [
    0,
    L.nozzleY - 0.14 * S,
    L.nozzleZ - 0.24 * S
  ];
  const leadPts = [
    topEndPt,
    [L.rCoil * 0.72, L.coilTopY + 0.02 * S, L.rCoil * 0.78],
    [L.rCoil * 0.28, L.plinthH + 0.28 * S, L.rCoil + 0.28 * S],
    [0.02 * S, L.nozzleY - 0.24 * S, L.nozzleZ - 0.36 * S],
    nozzleInletPos
  ];
  const leadGeo = makeTaperedTube(leadPts, [L.rHose, L.rHose * 0.96, L.rHose * 0.90, L.rHose * 0.84, L.rHose * 0.78], 24, 12, {
    profile: 'round',
    capEnds: true
  });
  const leadMesh = markNamedPart(makeMesh('hose_lead_sweep', leadGeo, matHose));
  animGroup.add(leadMesh);
  leadGeo.dispose();

  // Forged Iron Nozzle Cradle Stand (Plants Firmly at y = 0)
  const standFootGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.32 * S, 0.055 * S, 0.26 * S, 0.014 * S, 2, 2.4));
  const standFoot = markNamedPart(makeMesh('nozzle_stand_foot', standFootGeo, matIron));
  standFoot.position.set(0, 0.0275 * S, L.nozzleZ - 0.14 * S);
  animGroup.add(standFoot);
  standFootGeo.dispose();

  makeStrutBetween(
    'nozzle_stand_post_l',
    [-0.08 * S, 0.04 * S, L.nozzleZ - 0.14 * S],
    [-0.06 * S, L.nozzleY - 0.04 * S, L.nozzleZ - 0.14 * S],
    [0.028 * S, 0.024 * S],
    matIron,
    { embed: 0.02 * S, parent: animGroup }
  );
  makeStrutBetween(
    'nozzle_stand_post_r',
    [0.08 * S, 0.04 * S, L.nozzleZ - 0.14 * S],
    [0.06 * S, L.nozzleY - 0.04 * S, L.nozzleZ - 0.14 * S],
    [0.028 * S, 0.024 * S],
    matIron,
    { embed: 0.02 * S, parent: animGroup }
  );
  const standSaddleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.20 * S, 0.065 * S, 0.14 * S, 0.016 * S, 2, 2.4));
  const standSaddle = makeMesh('nozzle_stand_saddle', standSaddleGeo, matBrass);
  standSaddle.position.set(0, L.nozzleY - 0.075 * S, L.nozzleZ - 0.14 * S);
  animGroup.add(standSaddle);
  standSaddleGeo.dispose();

  // 5. Giant Brass Spray Gun Assembly (+Z)
  const nozzleHost = makeOffsetGroup(animGroup, 'nozzle_assembly_offset', {
    rot: [L.nozzlePitch, 0, 0],
    pos: [0, L.nozzleY, L.nozzleZ - 0.12 * S]
  });

  // Brass Hose Coupling Collar & Hex Nut
  const couplerGeo = makeLatheProfile([
    [0, -0.18 * S],
    [L.rHose * 0.92, -0.18 * S],
    [L.rHose * 0.98, -0.11 * S],
    [L.rHose * 0.86, -0.09 * S],
    [L.rHose * 0.86, -0.02 * S],
    [0, -0.02 * S]
  ], 14);
  const couplerMesh = markNamedPart(makeMesh('nozzle_brass_coupler', couplerGeo, matBrass));
  couplerMesh.rotation.x = Math.PI * 0.5;
  nozzleHost.add(couplerMesh);
  couplerGeo.dispose();

  // Sculpted Spray Gun Barrel Housing
  const gunBodyGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.18 * S, 0.19 * S, 0.34 * S, 0.036 * S, 2, 2.35));
  const gunBody = markNamedPart(makeMesh('nozzle_gun_body', gunBodyGeo, matIron));
  gunBody.position.set(0, 0.02 * S, 0.08 * S);
  nozzleHost.add(gunBody);
  gunBodyGeo.dispose();

  // Ergonomic Rubberized Pistol Grip
  const gripGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.11 * S, 0.24 * S, 0.12 * S, 0.028 * S, 2, 2.3));
  const gripMesh = makeMesh('nozzle_pistol_grip', gripGeo, matHose);
  gripMesh.position.set(0, -0.13 * S, 0.02 * S);
  gripMesh.rotation.x = 0.24;
  nozzleHost.add(gripMesh);
  gripGeo.dispose();

  // Flared Brass Spray Diffuser Bell
  const bellGeo = makeLatheProfile([
    [0, 0],
    [0.085 * S, 0],
    [0.092 * S, 0.06 * S],
    [0.145 * S, 0.14 * S],
    [0.165 * S, 0.19 * S],
    [0.155 * S, 0.21 * S],
    [0, 0.21 * S]
  ], 18);
  const bellMesh = markNamedPart(makeMesh('nozzle_spray_bell', bellGeo, matBrass));
  bellMesh.rotation.x = Math.PI * 0.5;
  bellMesh.position.set(0, 0.025 * S, 0.21 * S);
  nozzleHost.add(bellMesh);
  bellGeo.dispose();

  // Localized Glowing Water-Pressure Collar Ring (Night Accent <= 10%)
  const glowRingGeo = new THREE.TorusGeometry(0.108 * S, 0.018 * S, 10, 18);
  const glowRing = markNamedPart(makeMesh('nozzle_pressure_ring', glowRingGeo, matWaterGlow, false));
  glowRing.position.set(0, 0.025 * S, 0.285 * S);
  nozzleHost.add(glowRing);
  glowRingGeo.dispose();

  // Front Spray Rose Diffuser Faceplate Decal
  const roseDiscGeo = makeLatheProfile([
    [0, 0],
    [0.132 * S, 0],
    [0.132 * S, 0.018 * S],
    [0, 0.018 * S]
  ], 16);
  const roseDisc = makeMesh('nozzle_rose_disc', roseDiscGeo, matIron);
  roseDisc.rotation.x = Math.PI * 0.5;
  roseDisc.position.set(0, 0.025 * S, 0.41 * S);
  nozzleHost.add(roseDisc);
  roseDiscGeo.dispose();

  const matRoseDecal = makeCanvasDecal('mat_nozzle_rose_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#323942';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 10;
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
    ctx2d.stroke();
    ctx2d.fillStyle = '#00E5FF';
    ctx2d.beginPath();
    ctx2d.arc(w * 0.5, h * 0.5, 11, 0, Math.PI * 2);
    ctx2d.fill();
    for (const [ringR, count] of [[0.18, 6], [0.32, 12]]) {
      for (let k = 0; k < count; k++) {
        const a = (k / count) * Math.PI * 2;
        ctx2d.fillStyle = '#181C22';
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5 + Math.cos(a) * w * ringR, h * 0.5 + Math.sin(a) * h * ringR, 8, 0, Math.PI * 2);
        ctx2d.fill();
      }
    }
  }, { width: 256, height: 256, clipCircle: true, roughness: 0.30, metalness: 0.40 });
  mountSurfaceDecal('nozzle_rose_face', roseDisc, matRoseDecal, [0.23 * S, 0.23 * S], {
    face: '+z',
    shape: 'circle',
    surfaceOffset: 0.005 * S,
    parent: nozzleHost
  });

  // Top Flow-Lock Thumb Latch
  const latchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.042 * S, 0.12 * S, 0.012 * S, 1, 2.4));
  const latchMesh = makeMesh('nozzle_flow_latch', latchGeo, matValve);
  latchMesh.position.set(0, 0.125 * S, 0.06 * S);
  nozzleHost.add(latchMesh);
  latchGeo.dispose();

  // 6. Articulated Squeeze Trigger Lever (Zeroed Rest Pose `lever_pivot`)
  const leverPivot = markNamedPart(mountPivotAtLocal('lever_pivot', nozzleHost, [0, -0.02 * S, 0.15 * S], {
    role: 'trigger_lever',
    kind: 'rigid_pivot',
    order: 'XYZ',
    axes: ['x'],
    limitsDeg: { x: [-34, 0] },
    defaultOpenRatio: triggerPull
  }));
  const leverOffset = makeOffsetGroup(leverPivot, 'lever_pull_offset', {
    rot: [-triggerPull * 0.52, 0, 0]
  });

  const triggerBladeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
    [-0.028 * S, 0.02 * S],
    [0.028 * S, 0.02 * S],
    [0.042 * S, -0.19 * S],
    [0.012 * S, -0.22 * S],
    [-0.022 * S, -0.18 * S]
  ], 0.042 * S, 0.008 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }));
  const triggerBlade = markNamedPart(makeMesh('nozzle_trigger_lever', triggerBladeGeo, matValve));
  triggerBlade.position.set(0, -0.01 * S, 0.02 * S);
  leverOffset.add(triggerBlade);
  triggerBladeGeo.dispose();

  const triggerPinGeo = new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.19 * S, 8);
  const triggerPin = makeMesh('nozzle_trigger_pin', triggerPinGeo, matBrass);
  triggerPin.rotation.z = Math.PI * 0.5;
  leverPivot.add(triggerPin);
  triggerPinGeo.dispose();

  // 7. Asymmetric Garden Spigot Standpipe, Valve Wheel & Pressure Gauge
  if (hasSpigotStation) {
    const curbGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, 0.10 * S, 0.38 * S, 0.022 * S, 2, 2.4));
    const curbMesh = markNamedPart(makeMesh('spigot_curb_plinth', curbGeo, matTimber));
    curbMesh.position.set(L.spigotX, 0.05 * S, L.spigotZ);
    animGroup.add(curbMesh);
    curbGeo.dispose();

    const pipeGeo = makeLatheProfile([
      [0, 0.08 * S],
      [0.125 * S, 0.08 * S],
      [0.118 * S, 0.15 * S],
      [0.072 * S, 0.18 * S],
      [0.068 * S, L.spigotTopY - 0.14 * S],
      [0.095 * S, L.spigotTopY - 0.11 * S],
      [0.095 * S, L.spigotTopY - 0.04 * S],
      [0.062 * S, L.spigotTopY],
      [0, L.spigotTopY]
    ], 14);
    const pipeMesh = markNamedPart(makeMesh('spigot_standpipe', pipeGeo, matIron));
    pipeMesh.position.set(L.spigotX, 0, L.spigotZ);
    animGroup.add(pipeMesh);
    pipeGeo.dispose();

    for (const [bi, bx, bz] of [[1, 0.09, 0.09], [2, -0.09, 0.09], [3, 0.09, -0.09], [4, -0.09, -0.09]]) {
      const bolt = makeMesh(`spigot_base_bolt_${bi}`, rivetGeo, matBrass);
      bolt.position.set(L.spigotX + bx * S, 0.112 * S, L.spigotZ + bz * S);
      animGroup.add(bolt);
    }

    // Top Red Spoke Gate-Valve Handwheel
    const wheelY = L.spigotTopY + 0.055 * S;
    const wheelRimGeo = new THREE.TorusGeometry(L.rWheel, 0.024 * S, 10, 18);
    const wheelRim = markNamedPart(makeMesh('spigot_valve_wheel', wheelRimGeo, matValve));
    wheelRim.rotation.x = Math.PI * 0.5;
    wheelRim.position.set(L.spigotX, wheelY, L.spigotZ);
    animGroup.add(wheelRim);
    wheelRimGeo.dispose();

    for (let k = 0; k < 4; k++) {
      const a = (k * Math.PI) * 0.5;
      makeStrutBetween(
        `spigot_wheel_spoke_${k + 1}`,
        [L.spigotX, wheelY, L.spigotZ],
        [L.spigotX + Math.cos(a) * L.rWheel, wheelY, L.spigotZ + Math.sin(a) * L.rWheel],
        0.016 * S,
        matValve,
        { embed: 0.012 * S, parent: animGroup }
      );
    }

    const wheelStemGeo = makeLatheProfile([
      [0, L.spigotTopY - 0.02 * S],
      [0.036 * S, L.spigotTopY - 0.02 * S],
      [0.042 * S, wheelY + 0.032 * S],
      [0, wheelY + 0.032 * S]
    ], 10);
    const wheelStem = makeMesh('spigot_valve_nut', wheelStemGeo, matBrass);
    wheelStem.position.set(L.spigotX, 0, L.spigotZ);
    animGroup.add(wheelStem);
    wheelStemGeo.dispose();

    // Brass Pressure Gauge + Circular PSI Dial Decal
    const gaugeY = L.spigotTopY - 0.22 * S;
    const gaugeZ = L.spigotZ + 0.135 * S;
    makeStrutBetween(
      'spigot_gauge_stem',
      [L.spigotX, gaugeY, L.spigotZ],
      [L.spigotX, gaugeY, gaugeZ - 0.02 * S],
      0.026 * S,
      matBrass,
      { embed: 0.015 * S, parent: animGroup }
    );

    const gaugeCaseGeo = makeLatheProfile([
      [0, -0.042 * S],
      [L.rGauge, -0.042 * S],
      [L.rGauge * 1.04, 0.028 * S],
      [L.rGauge * 0.94, 0.036 * S],
      [0, 0.036 * S]
    ], 16);
    const gaugeCase = markNamedPart(makeMesh('spigot_pressure_gauge', gaugeCaseGeo, matBrass));
    gaugeCase.rotation.x = Math.PI * 0.5;
    gaugeCase.position.set(L.spigotX, gaugeY, gaugeZ);
    animGroup.add(gaugeCase);
    gaugeCaseGeo.dispose();

    const matGaugeDecal = makeCanvasDecal('mat_spigot_gauge_dial', (ctx2d, w, h) => {
      ctx2d.fillStyle = '#FFF6E5';
      ctx2d.fillRect(0, 0, w, h);
      ctx2d.strokeStyle = '#3A414A';
      ctx2d.lineWidth = 10;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.lineWidth = 14;
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, w * 0.34, -0.35, 0.65);
      ctx2d.stroke();
      ctx2d.strokeStyle = '#2A3038';
      ctx2d.lineWidth = 5;
      for (let t = 0; t <= 8; t++) {
        const a = Math.PI * 0.78 + (t / 8) * Math.PI * 1.44;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5 + Math.cos(a) * w * 0.28, h * 0.5 + Math.sin(a) * h * 0.28);
        ctx2d.lineTo(w * 0.5 + Math.cos(a) * w * 0.39, h * 0.5 + Math.sin(a) * h * 0.39);
        ctx2d.stroke();
      }
      ctx2d.fillStyle = '#2A3038';
      ctx2d.font = 'bold 28px sans-serif';
      ctx2d.textAlign = 'center';
      ctx2d.fillText('PSI', w * 0.5, h * 0.76, w * 0.52);
      const needleAng = Math.PI * 0.92 + triggerPull * 1.15;
      ctx2d.strokeStyle = '#C93B4B';
      ctx2d.lineWidth = 8;
      ctx2d.beginPath();
      ctx2d.moveTo(w * 0.5, h * 0.5);
      ctx2d.lineTo(w * 0.5 + Math.cos(needleAng) * w * 0.30, h * 0.5 + Math.sin(needleAng) * h * 0.30);
      ctx2d.stroke();
      ctx2d.fillStyle = '#D4A24C';
      ctx2d.beginPath();
      ctx2d.arc(w * 0.5, h * 0.5, 14, 0, Math.PI * 2);
      ctx2d.fill();
    }, {
      width: 256,
      height: 256,
      clipCircle: true,
      roughness: 0.28,
      metalness: 0.08,
      dayEmissive: '#000000',
      dayEmissiveIntensity: 0.0,
      nightEmissive: '#8FD3F4',
      nightEmissiveIntensity: 0.55
    });
    mountSurfaceDecal('spigot_gauge_dial', gaugeCase, matGaugeDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
      face: '+z',
      shape: 'circle',
      surfaceOffset: 0.0045 * S,
      parent: animGroup
    });

    const lensGeo = new THREE.SphereGeometry(L.rGauge * 0.88, 14, 8, 0, Math.PI * 2, 0, Math.PI * 0.42);
    const lensMesh = makeMesh('spigot_gauge_lens', lensGeo, matGlass, false);
    lensMesh.rotation.x = Math.PI * 0.5;
    lensMesh.position.set(L.spigotX, gaugeY, gaugeZ + 0.018 * S);
    animGroup.add(lensMesh);
    lensGeo.dispose();

    // Brass Bibcock Outlet & Supply Bridge Hose into Main Coil
    const bibcockY = L.coilBaseY + 0.14 * S;
    makeStrutBetween(
      'spigot_bibcock_neck',
      [L.spigotX, bibcockY, L.spigotZ],
      [L.spigotX + 0.16 * S, bibcockY - 0.04 * S, L.spigotZ + 0.04 * S],
      [0.042 * S, 0.036 * S],
      matBrass,
      { embed: 0.02 * S, parent: animGroup }
    );
    const supplyPts = [
      [L.spigotX + 0.14 * S, bibcockY - 0.03 * S, L.spigotZ + 0.03 * S],
      [L.spigotX + 0.24 * S, L.coilBaseY - 0.01 * S, L.spigotZ + 0.08 * S],
      [coilPts[0][0], coilPts[0][1], coilPts[0][2]]
    ];
    const supplyGeo = makeTaperedTube(supplyPts, [0.056 * S, 0.082 * S, L.rHose * 0.92], 14, 10, {
      profile: 'round',
      capEnds: true
    });
    const supplyMesh = markNamedPart(makeMesh('spigot_supply_hose', supplyGeo, matHose));
    animGroup.add(supplyMesh);
    supplyGeo.dispose();

    addCollider({
      name: 'col_spigot_standpipe',
      type: 'box',
      parentNode: animGroup,
      center: [L.spigotX, L.spigotTopY * 0.52, L.spigotZ],
      halfExtents: [0.22 * S, L.spigotTopY * 0.52, 0.22 * S],
      layer: 'prop'
    });
  }

  rivetGeo.dispose();

  // 8. Standard Sockets & Primary Analytical Collider
  addSocket('vfx_muzzle', nozzleHost, [0, 0.025 * S, 0.44 * S], [0, 0, 0], {
    accepts: ['vfx_muzzle', 'vfx_status']
  });
  addSocket('interior_socket', animGroup, [0, L.hubTopY + 0.048 * S, 0], [0, 0, 0], {
    accepts: ['pickup', 'prop_small', 'vfx_status']
  });
  addSocket('top_stack', animGroup, [0, L.coilTopY + L.rHose, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });

  addAutoCollider(animGroup, {
    name: 'col_giant_garden_hose',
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