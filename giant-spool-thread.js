// Asset: giant_spool_thread | Pack: crafting_resource | OpenPoly3D V1.0 Recipe
// Archetype: interactive_prop | Rig: static_diorama | Giant turned-wood spool of thread with notions & sewing needle

export const meta = {
  id: 'giant_spool_thread',
  name: 'Giant Spool of Thread',
  pack: 'crafting_resource',
  archetype: 'interactive_prop',
  rigClass: 'static_diorama',
  pivot: 'bottom-center',
  shading: 'hybrid',
  gridSnap: 0,
  placement: {
    surface: 'floor',
    clearanceRadius: 0.72,
    canStackOnTop: true,
    defaultForwardAxis: '+Z',
    upAxis: '+Y'
  },
  affordances: ['placeable_floor', 'crafting_station', 'resource_node', 'customizable_colorway'],
  sceneTags: ['crafting', 'tailoring', 'sewing', 'spool', 'thread', 'giant', 'workshop', 'cozy'],
  region: [],
  cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
  socketDescriptions: {
    top_stack: 'Top flat rim of the upper wooden flange for stacking thimbles, buttons, or small props',
    interior_socket: 'Center spindle bore opening at the top of the spool for dowels or glowing bobbin cores',
    slot_1: 'Front-right unwinding thread feed anchor for connecting thread trails or crafting VFX'
  },
  parameters: {
    colorway: {
      type: 'select',
      group: 'style',
      default: 'crimson_tailor',
      options: ['crimson_tailor', 'royal_indigo', 'emerald_atelier', 'golden_silk']
    },
    accentColor: {
      type: 'color',
      group: 'style',
      default: ''
    },
    spoolHeight: {
      type: 'number',
      group: 'proportion',
      default: 1.28,
      min: 0.90,
      max: 1.65,
      step: 0.05
    },
    threadFullness: {
      type: 'number',
      group: 'proportion',
      default: 0.88,
      min: 0.45,
      max: 1.0,
      step: 0.05
    },
    hasSewingNeedle: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    hasNotionsCluster: {
      type: 'boolean',
      group: 'structure',
      default: true
    },
    nightMode: {
      type: 'boolean',
      group: 'state',
      default: false
    }
  },
  presets: {
    default_hero: {
      label: 'Crimson Tailor Spool',
      values: {
        colorway: 'crimson_tailor',
        accentColor: '',
        spoolHeight: 1.28,
        threadFullness: 0.88,
        hasSewingNeedle: true,
        hasNotionsCluster: true,
        nightMode: false
      }
    },
    compact_min: {
      label: 'Compact Half-Used Spool',
      values: {
        colorway: 'emerald_atelier',
        accentColor: '',
        spoolHeight: 0.90,
        threadFullness: 0.50,
        hasSewingNeedle: false,
        hasNotionsCluster: false,
        nightMode: false
      }
    },
    grand_max: {
      label: 'Grand Golden Silk Spool',
      values: {
        colorway: 'golden_silk',
        accentColor: '',
        spoolHeight: 1.65,
        threadFullness: 1.0,
        hasSewingNeedle: true,
        hasNotionsCluster: true,
        nightMode: false
      }
    },
    night_or_state: {
      label: 'Enchanted Indigo Atelier',
      values: {
        colorway: 'royal_indigo',
        accentColor: '#00E5FF',
        spoolHeight: 1.32,
        threadFullness: 0.85,
        hasSewingNeedle: true,
        hasNotionsCluster: true,
        nightMode: true
      }
    },
    alt_silhouette: {
      label: 'Mid-Use Needled Spool',
      values: {
        colorway: 'emerald_atelier',
        accentColor: '#FF9E2C',
        spoolHeight: 1.15,
        threadFullness: 0.65,
        hasSewingNeedle: true,
        hasNotionsCluster: false,
        nightMode: false
      }
    }
  },
  relatedAssets: [
    'tailor_shears_prop',
    'giant_pincushion_stool',
    'wooden_button_stack',
    'antique_sewing_machine'
  ],
  trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
  const {
    rand, clamp, pick, resolveHex, lodSeg, strictLayout,
    inferSpatialPropRoleProfile,
    makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube,
    makeFaceted, bakeConvexEdgeHighlight, wrapRibbonOnSurface,
    makeCanvasDecal, mountSurfaceDecal,
    registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
    setAppliedOptions, finalizeAsset
  } = K;

  const colorway = pick(
    options.colorway,
    ['crimson_tailor', 'royal_indigo', 'emerald_atelier', 'golden_silk'],
    'crimson_tailor'
  );
  const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
  const spoolHeight = clamp(options.spoolHeight, 0.90, 1.65, 1.28);
  const threadFullness = clamp(options.threadFullness, 0.45, 1.0, 0.88);
  const hasSewingNeedle = options.hasSewingNeedle !== undefined ? Boolean(options.hasSewingNeedle) : true;
  const hasNotionsCluster = options.hasNotionsCluster !== undefined ? Boolean(options.hasNotionsCluster) : true;
  const nightMode = Boolean(options.nightMode);

  setAppliedOptions({
    colorway,
    accentColor,
    spoolHeight,
    threadFullness,
    hasSewingNeedle,
    hasNotionsCluster,
    nightMode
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
    crimson_tailor: {
      wood: '#9C6B3F',
      woodDark: '#6E4726',
      thread: '#C93B4B',
      threadSheen: '#E66370',
      brass: '#D4A24C',
      steel: '#B8C4D0',
      pearl: '#FFF6E5',
      gem: '#FF9E2C'
    },
    royal_indigo: {
      wood: '#8A623C',
      woodDark: '#593A21',
      thread: '#2F6FD6',
      threadSheen: '#5C98F2',
      brass: '#D8AE58',
      steel: '#C0CCD8',
      pearl: '#F2F7FF',
      gem: '#00E5FF'
    },
    emerald_atelier: {
      wood: '#9B7044',
      woodDark: '#644425',
      thread: '#3B8C5A',
      threadSheen: '#63B882',
      brass: '#D29F47',
      steel: '#B8C4D0',
      pearl: '#FFF4E0',
      gem: '#FF9E2C'
    },
    golden_silk: {
      wood: '#7A4E2B',
      woodDark: '#4E2F18',
      thread: '#D99B2E',
      threadSheen: '#F4C55E',
      brass: '#E0B256',
      steel: '#C4CFD9',
      pearl: '#FFF8EB',
      gem: '#FF3B6B'
    }
  };
  const pal = PALETTES[colorway] || PALETTES.crimson_tailor;
  const gemHex = resolveHex(accentColor, pal.gem);

  const S = spoolHeight / 1.28;
  const spoolH = spoolHeight;
  const flangeH = 0.145 * S;
  const rFlange = 0.52 * S;
  const rCore = 0.205 * S;
  const rBore = 0.105 * S;
  const boreDepth = 0.095 * S;
  const threadY0 = flangeH + 0.008 * S;
  const threadY1 = spoolH - flangeH - 0.008 * S;
  const threadSpanH = threadY1 - threadY0;
  const rThread = rCore + (rFlange * 0.84 - rCore) * threadFullness;
  const threadBulge = 0.022 * S;
  const rCord = 0.015 * S;
  const rButton = 0.175 * S;
  const buttonThick = 0.036 * S;
  const rThimble = 0.068 * S;
  const thimbleH = 0.115 * S;

  const L = strictLayout({
    S,
    spoolH,
    flangeH,
    rFlange,
    rCore,
    rBore,
    boreDepth,
    threadY0,
    threadY1,
    threadSpanH,
    rThread,
    threadBulge,
    rCord,
    rButton,
    buttonThick,
    rThimble,
    thimbleH,
    hasSewingNeedle,
    hasNotionsCluster
  });

  const matWood = makeMat('mat_spool_wood', 'wood_natural', {
    color: pal.wood,
    roughness: 0.72,
    metalness: 0.02,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matWoodDark = makeMat('mat_spool_wood_dark', 'secondary_trim', {
    color: pal.woodDark,
    roughness: 0.76,
    metalness: 0.03,
    microTexture: true,
    microKind: 'wood',
    weathering: roleProfile.weatheringPreset
  });
  const matThread = makeMat('mat_thread_main', 'cloth_accent', {
    color: pal.thread,
    roughness: 0.82,
    metalness: 0.02,
    microTexture: true,
    microKind: 'cloth_fold',
    aoAxis: 'y',
    aoBottom: 0.78,
    aoTop: 1.04
  });
  const matThreadSheen = makeMat('mat_thread_sheen', 'primary_surface', {
    color: pal.threadSheen,
    roughness: 0.56,
    metalness: 0.06,
    microTexture: true,
    microKind: 'cloth_fold'
  });
  const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
    color: pal.brass,
    roughness: 0.28,
    metalness: 0.56,
    hdrMetalness: 0.90,
    weathering: roleProfile.weatheringPreset
  });
  const matSteel = makeMat('mat_needle_steel', 'metal_hardware', {
    color: pal.steel,
    roughness: 0.22,
    metalness: 0.58,
    hdrMetalness: 0.92
  });
  const matPearl = makeMat('mat_pearl_pin', 'secondary_trim', {
    color: pal.pearl,
    roughness: 0.14,
    metalness: 0.12,
    clearcoat: 0.55,
    clearcoatRoughness: 0.14
  });
  const matGem = makeMat('mat_bobbin_gem', 'emissive_core', {
    color: gemHex,
    roughness: 0.12,
    metalness: 0.16,
    emissive: gemHex,
    emissiveIntensity: nightMode ? 1.35 : 0.16,
    dayEmissive: gemHex,
    dayEmissiveIntensity: 0.16,
    nightEmissive: gemHex,
    nightEmissiveIntensity: 1.35,
    nightUseAccent: true
  });

  registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
    const p = PALETTES[applied.colorway] || PALETTES.crimson_tailor;
    const gHex = rHex(applied.accentColor, p.gem);
    if (matByName.mat_spool_wood) matByName.mat_spool_wood.color.set(p.wood);
    if (matByName.mat_spool_wood_dark) matByName.mat_spool_wood_dark.color.set(p.woodDark);
    if (matByName.mat_thread_main) matByName.mat_thread_main.color.set(p.thread);
    if (matByName.mat_thread_sheen) matByName.mat_thread_sheen.color.set(p.threadSheen);
    if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
    if (matByName.mat_needle_steel) matByName.mat_needle_steel.color.set(p.steel);
    if (matByName.mat_pearl_pin) matByName.mat_pearl_pin.color.set(p.pearl);
    if (matByName.mat_bobbin_gem) {
      matByName.mat_bobbin_gem.color.set(gHex);
      setDayEmissive(matByName.mat_bobbin_gem, gHex, 0.16);
      setNightEmissive(matByName.mat_bobbin_gem, gHex, 1.35);
    }
  });

  const radialSeg = lodSeg(28, 16);

  // 1. Primary: Turned Wooden Spool Body (watertight lathe with recessed top spindle bore)
  const spoolProfile = [
    [0, 0],
    [L.rFlange * 0.88, 0],
    [L.rFlange * 0.96, 0.016 * L.S],
    [L.rFlange, 0.040 * L.S],
    [L.rFlange, L.flangeH * 0.62],
    [L.rFlange * 0.965, L.flangeH * 0.84],
    [L.rFlange * 0.89, L.flangeH],
    [L.rFlange * 0.72, L.flangeH],
    [L.rCore + 0.045 * L.S, L.flangeH + 0.026 * L.S],
    [L.rCore, L.flangeH + 0.055 * L.S],
    [L.rCore, L.spoolH - L.flangeH - 0.055 * L.S],
    [L.rCore + 0.045 * L.S, L.spoolH - L.flangeH - 0.026 * L.S],
    [L.rFlange * 0.72, L.spoolH - L.flangeH],
    [L.rFlange * 0.89, L.spoolH - L.flangeH],
    [L.rFlange * 0.965, L.spoolH - L.flangeH * 0.84],
    [L.rFlange, L.spoolH - L.flangeH * 0.62],
    [L.rFlange, L.spoolH - 0.040 * L.S],
    [L.rFlange * 0.96, L.spoolH - 0.016 * L.S],
    [L.rFlange * 0.88, L.spoolH],
    [L.rBore + 0.022 * L.S, L.spoolH],
    [L.rBore, L.spoolH - 0.016 * L.S],
    [L.rBore, L.spoolH - L.boreDepth],
    [0, L.spoolH - L.boreDepth]
  ];
  const spoolGeo = bakeConvexEdgeHighlight(makeLatheProfile(spoolProfile, radialSeg, null, 42));
  const spoolMesh = markNamedPart(makeMesh('spool_wooden_body', spoolGeo, matWood));
  animGroup.add(spoolMesh);
  spoolGeo.dispose();

  // 2. Primary: Wound Thread Barrel with tactile horizontal winding ridges
  const threadPts = [[0, L.threadY0]];
  const ridgeCount = 15;
  const evalThreadRadius = (t) => {
    const belly = Math.sin(t * Math.PI);
    const endTaper = Math.min(1, Math.min(t, 1 - t) * 14);
    const ridge = Math.sin(t * ridgeCount * Math.PI * 2) * 0.0045 * L.S * endTaper;
    return L.rThread + L.threadBulge * belly + ridge;
  };
  const threadSamples = ridgeCount * 2;
  for (let i = 0; i <= threadSamples; i++) {
    const t = i / threadSamples;
    const y = L.threadY0 + t * L.threadSpanH;
    const r = i === 0 || i === threadSamples ? L.rThread - 0.018 * L.S : evalThreadRadius(t);
    threadPts.push([r, y]);
  }
  threadPts.push([0, L.threadY1]);
  const threadGeo = makeLatheProfile(threadPts, radialSeg, null, 55);
  const threadMesh = markNamedPart(makeMesh('spool_thread_barrel', threadGeo, matThread));
  animGroup.add(threadMesh);
  threadGeo.dispose();

  // 3. Secondary: Helical Wound Thread Strands & Cascading Loose Tail
  const wrapGeo1 = wrapRibbonOnSurface(
    (_y, t) => evalThreadRadius(t),
    L.threadY0 + 0.03 * L.S,
    L.threadY1 - 0.03 * L.S,
    { turns: 6.5, samples: lodSeg(96, 56), thickness: 0.016 * L.S, width: 0.022 * L.S, embed: 0.004 * L.S, startDeg: 15, profile: 'round' }
  );
  const wrapMesh1 = markNamedPart(makeMesh('spool_thread_wrap_1', wrapGeo1, matThreadSheen));
  animGroup.add(wrapMesh1);
  wrapGeo1.dispose();

  const wrapGeo2 = wrapRibbonOnSurface(
    (_y, t) => evalThreadRadius(t),
    L.threadY0 + 0.05 * L.S,
    L.threadY1 - 0.05 * L.S,
    { turns: 4.0, samples: lodSeg(72, 44), thickness: 0.013 * L.S, width: 0.018 * L.S, embed: 0.0035 * L.S, startDeg: 195, profile: 'round' }
  );
  const wrapMesh2 = makeMesh('spool_thread_wrap_2', wrapGeo2, matThread);
  animGroup.add(wrapMesh2);
  wrapGeo2.dispose();

  const tailStartY = L.threadY0 + L.threadSpanH * 0.24;
  const tailR = evalThreadRadius(0.24);
  const tailPts = [
    [tailR * 0.88, tailStartY + 0.04 * L.S, tailR * 0.35],
    [tailR * 0.98, tailStartY, tailR * 0.42],
    [L.rFlange * 0.94, L.flangeH + 0.028 * L.S, L.rFlange * 0.46],
    [L.rFlange * 1.03, L.flangeH * 0.58, L.rFlange * 0.44],
    [L.rFlange * 0.92, L.rCord, L.rFlange * 0.62],
    [L.rFlange * 0.58, L.rCord, L.rFlange * 1.05],
    [L.rFlange * 0.16, L.rCord, L.rFlange * 1.24],
    [-L.rFlange * 0.12, L.rCord, L.rFlange * 1.12]
  ];
  const tailGeo = makeTaperedTube(tailPts, L.rCord, lodSeg(28, 16), 8, { profile: 'round', capEnds: true });
  const tailMesh = markNamedPart(makeMesh('spool_loose_thread_tail', tailGeo, matThreadSheen));
  animGroup.add(tailMesh);
  tailGeo.dispose();

  // 4. Secondary: Brass Flange Ferrules, Bore Collar, Glowing Bobbin Core & Domed Rivets
  const ringGeo = new THREE.TorusGeometry(L.rFlange - 0.022 * L.S, 0.015 * L.S, 8, radialSeg);
  for (const [tag, ry] of [['top', L.spoolH - L.flangeH * 0.14], ['bot', L.flangeH * 0.14]]) {
    const ring = makeMesh(`spool_brass_ring_${tag}`, ringGeo, matBrass);
    ring.rotation.x = Math.PI * 0.5;
    ring.position.set(0, ry, 0);
    animGroup.add(ring);
  }
  ringGeo.dispose();

  const collarProfile = [
    [L.rBore - 0.004 * L.S, L.spoolH - 0.014 * L.S],
    [L.rBore + 0.048 * L.S, L.spoolH - 0.014 * L.S],
    [L.rBore + 0.048 * L.S, L.spoolH + 0.010 * L.S],
    [L.rBore + 0.032 * L.S, L.spoolH + 0.020 * L.S],
    [L.rBore + 0.008 * L.S, L.spoolH + 0.020 * L.S],
    [L.rBore - 0.004 * L.S, L.spoolH + 0.008 * L.S],
    [L.rBore - 0.004 * L.S, L.spoolH - 0.014 * L.S]
  ];
  const collarGeo = bakeConvexEdgeHighlight(makeLatheProfile(collarProfile, lodSeg(20, 12), null, 38));
  const collarMesh = markNamedPart(makeMesh('spool_bore_collar', collarGeo, matBrass));
  animGroup.add(collarMesh);
  collarGeo.dispose();

  const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(L.rBore * 0.62, 0)));
  const gemMesh = markNamedPart(makeMesh('spool_bobbin_gem', gemGeo, matGem, false));
  gemMesh.position.set(0, L.spoolH - L.boreDepth * 0.42, 0);
  gemMesh.scale.set(1.0, 0.85, 1.0);
  animGroup.add(gemMesh);
  gemGeo.dispose();

  const rivetGeo = new THREE.SphereGeometry(0.016 * L.S, 8, 6);
  const rivetRingR = L.rFlange * 0.72;
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const rivet = makeMesh(`spool_rivet_${i + 1}`, rivetGeo, matBrass);
    rivet.scale.set(1, 0.62, 1);
    rivet.position.set(Math.cos(ang) * rivetRingR, L.spoolH + 0.003 * L.S, Math.sin(ang) * rivetRingR);
    animGroup.add(rivet);
  }
  rivetGeo.dispose();

  // Back-3/4 Thread Keeper Clip on upper flange (-Z)
  const clipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * L.S, 0.044 * L.S, 0.042 * L.S, 0.008 * L.S, 1, 2.8));
  const clipMesh = markNamedPart(makeMesh('spool_keeper_clip', clipGeo, matBrass));
  clipMesh.position.set(0, L.spoolH - L.flangeH * 0.48, -L.rFlange + 0.004 * L.S);
  animGroup.add(clipMesh);
  clipGeo.dispose();

  // 5. Tertiary: Front & Back Brass-Framed Maker's Plaques with 256px Decals
  const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.28 * L.S, 0.092 * L.S, 0.036 * L.S, 0.009 * L.S, 2, 2.6));
  const plaqueFront = markNamedPart(makeMesh('spool_plaque_front', plaqueGeo, matBrass));
  plaqueFront.position.set(0, L.flangeH * 0.50, L.rFlange - 0.006 * L.S);
  animGroup.add(plaqueFront);

  const plaqueBack = markNamedPart(makeMesh('spool_plaque_back', plaqueGeo, matWoodDark));
  plaqueBack.position.set(0, L.flangeH * 0.50, -L.rFlange + 0.006 * L.S);
  animGroup.add(plaqueBack);
  plaqueGeo.dispose();

  const matFrontDecal = makeCanvasDecal('mat_spool_front_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#FFF6E5';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#B88430';
    ctx2d.lineWidth = 8;
    ctx2d.strokeRect(8, 8, w - 16, h - 16);
    ctx2d.fillStyle = '#4A2B16';
    ctx2d.font = 'bold 34px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('NO. 40 SILK', w * 0.5, h * 0.40, w - 36);
    ctx2d.fillStyle = '#9E363E';
    ctx2d.font = 'bold 20px sans-serif';
    ctx2d.fillText('ROYAL ATELIER', w * 0.5, h * 0.72, w - 40);
  }, { width: 256, height: 128, roughness: 0.45, metalness: 0.06, transparent: false });

  mountSurfaceDecal('spool_decal_front', plaqueFront, matFrontDecal, [0.23 * L.S, 0.068 * L.S], {
    face: '+z',
    surfaceOffset: 0.0045 * L.S,
    parent: animGroup
  });

  const matBackDecal = makeCanvasDecal('mat_spool_back_decal', (ctx2d, w, h) => {
    ctx2d.fillStyle = '#4E311A';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = '#D4A24C';
    ctx2d.lineWidth = 6;
    ctx2d.strokeRect(10, 10, w - 20, h - 20);
    ctx2d.fillStyle = '#F2D399';
    ctx2d.font = 'bold 28px serif';
    ctx2d.textAlign = 'center';
    ctx2d.textBaseline = 'middle';
    ctx2d.fillText('100M · GRADE A', w * 0.5, h * 0.50, w - 36);
  }, { width: 256, height: 128, roughness: 0.55, metalness: 0.08, transparent: false });

  mountSurfaceDecal('spool_decal_back', plaqueBack, matBackDecal, [0.22 * L.S, 0.064 * L.S], {
    face: '-z',
    surfaceOffset: 0.0045 * L.S,
    parent: animGroup
  });

  // 6. Structure Knob A: Plunged Giant Sewing Needle + Threaded Silk Loop
  if (L.hasSewingNeedle) {
    const needleLen = 0.76 * L.S;
    const rNeedle = 0.022 * L.S;
    const needleProfile = [
      [0, 0],
      [rNeedle * 0.35, needleLen * 0.14],
      [rNeedle * 0.85, needleLen * 0.38],
      [rNeedle, needleLen * 0.78],
      [rNeedle * 1.45, needleLen * 0.88],
      [rNeedle * 1.35, needleLen * 0.96],
      [rNeedle * 0.65, needleLen],
      [0, needleLen]
    ];
    const needleGeo = makeLatheProfile(needleProfile, lodSeg(14, 10), [1.0, 1.0, 0.72], 45);
    const needleMesh = markNamedPart(makeMesh('sewing_needle_shaft', needleGeo, matSteel));
    const entryY = L.threadY0 + L.threadSpanH * 0.74;
    const entryR = evalThreadRadius(0.74) - 0.09 * L.S;
    needleMesh.position.set(entryR * 0.78, entryY - 0.11 * L.S, entryR * 0.42);
    needleMesh.rotation.set(0.24, 0.32, -0.58);
    animGroup.add(needleMesh);
    needleGeo.dispose();

    const eyeRingGeo = new THREE.TorusGeometry(rNeedle * 0.88, rNeedle * 0.34, 8, 14);
    const eyeRing = makeMesh('sewing_needle_eye_collar', eyeRingGeo, matBrass);
    eyeRing.position.set(0, needleLen * 0.89, 0);
    eyeRing.scale.set(0.68, 1.45, 1.0);
    needleMesh.add(eyeRing);
    eyeRingGeo.dispose();

    const eyeGemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rNeedle * 0.65, 0)));
    const eyeGem = makeMesh('sewing_needle_rune_gem', eyeGemGeo, matGem, false);
    eyeGem.position.set(0, needleLen * 0.77, rNeedle * 0.78);
    needleMesh.add(eyeGem);
    eyeGemGeo.dispose();

    const loopPts = [
      [entryR * 0.98, entryY + 0.02 * L.S, entryR * 0.48],
      [L.rFlange * 0.86, L.spoolH + 0.16 * L.S, L.rFlange * 0.42],
      [L.rFlange * 1.04, L.spoolH + 0.31 * L.S, L.rFlange * 0.50],
      [L.rFlange * 1.10, L.spoolH + 0.08 * L.S, L.rFlange * 0.24],
      [evalThreadRadius(0.55) * 0.92, L.threadY0 + L.threadSpanH * 0.55, evalThreadRadius(0.55) * 0.18]
    ];
    const loopGeo = makeTaperedTube(loopPts, L.rCord * 0.82, lodSeg(24, 14), 8, { profile: 'round', capEnds: true });
    const loopMesh = markNamedPart(makeMesh('sewing_needle_thread_loop', loopGeo, matThreadSheen));
    animGroup.add(loopMesh);
    loopGeo.dispose();
  }

  // 7. Structure Knob B: Base Notions Cluster (Giant 4-Hole Button, Brass Thimble, Pearl Pins)
  if (L.hasNotionsCluster) {
    // Leaning Giant Wooden Button (analytically grounded at y >= 0, leaning cleanly against lower flange)
    const btnProfile = [
      [0, -L.buttonThick * 0.36],
      [L.rButton * 0.74, -L.buttonThick * 0.36],
      [L.rButton * 0.92, -L.buttonThick * 0.5],
      [L.rButton, -L.buttonThick * 0.28],
      [L.rButton, L.buttonThick * 0.28],
      [L.rButton * 0.92, L.buttonThick * 0.5],
      [L.rButton * 0.74, L.buttonThick * 0.26],
      [0, L.buttonThick * 0.26]
    ];
    const btnGeo = bakeConvexEdgeHighlight(makeLatheProfile(btnProfile, lodSeg(22, 14), null, 40));
    const btnMesh = markNamedPart(makeMesh('notions_giant_button', btnGeo, matWoodDark));
    const btnTilt = 0.24;
    const btnCenterY = L.rButton * Math.cos(btnTilt) + L.buttonThick * 0.5 * Math.sin(btnTilt);
    btnMesh.position.set(-L.rFlange * 0.76, btnCenterY, L.rFlange * 0.78);
    btnMesh.rotation.set(Math.PI * 0.5 - btnTilt, -0.68, 0.08);
    animGroup.add(btnMesh);
    btnGeo.dispose();

    const holeGeo = new THREE.CylinderGeometry(0.018 * L.S, 0.018 * L.S, L.buttonThick * 0.72, 8);
    const holeOffset = L.rButton * 0.26;
    for (const [hi, hx, hz] of [
      [1, -holeOffset, -holeOffset],
      [2, holeOffset, -holeOffset],
      [3, -holeOffset, holeOffset],
      [4, holeOffset, holeOffset]
    ]) {
      const hole = makeMesh(`button_eyelet_${hi}`, holeGeo, matBrass);
      hole.position.set(hx, L.buttonThick * 0.04, hz);
      btnMesh.add(hole);
    }
    holeGeo.dispose();

    const stitchGeo1 = makeTaperedTube(
      [[-holeOffset, L.buttonThick * 0.24, -holeOffset], [0, L.buttonThick * 0.42, 0], [holeOffset, L.buttonThick * 0.24, holeOffset]],
      0.011 * L.S, 8, 6, { profile: 'round', capEnds: true }
    );
    const stitch1 = makeMesh('button_stitch_1', stitchGeo1, matThread);
    btnMesh.add(stitch1);
    stitchGeo1.dispose();

    const stitchGeo2 = makeTaperedTube(
      [[holeOffset, L.buttonThick * 0.24, -holeOffset], [0, L.buttonThick * 0.44, 0], [-holeOffset, L.buttonThick * 0.24, holeOffset]],
      0.011 * L.S, 8, 6, { profile: 'round', capEnds: true }
    );
    const stitch2 = makeMesh('button_stitch_2', stitchGeo2, matThreadSheen);
    btnMesh.add(stitch2);
    stitchGeo2.dispose();

    // Brass Thimble resting on upper-left wooden flange
    const thimbleProfile = [
      [0, 0],
      [L.rThimble * 1.06, 0],
      [L.rThimble * 1.08, 0.018 * L.S],
      [L.rThimble * 0.96, 0.026 * L.S],
      [L.rThimble * 0.84, L.thimbleH * 0.78],
      [L.rThimble * 0.68, L.thimbleH * 0.94],
      [L.rThimble * 0.38, L.thimbleH],
      [0, L.thimbleH]
    ];
    const thimbleGeo = bakeConvexEdgeHighlight(makeLatheProfile(thimbleProfile, lodSeg(18, 12), null, 40));
    const thimbleMesh = markNamedPart(makeMesh('notions_brass_thimble', thimbleGeo, matBrass));
    thimbleMesh.position.set(-L.rFlange * 0.56, L.spoolH - 0.004 * L.S, L.rFlange * 0.14);
    thimbleMesh.rotation.y = 0.4;
    animGroup.add(thimbleMesh);
    thimbleGeo.dispose();

    const thimbleBandGeo = new THREE.TorusGeometry(L.rThimble * 0.92, 0.009 * L.S, 8, 16);
    const thimbleBand = makeMesh('notions_thimble_band', thimbleBandGeo, matWoodDark);
    thimbleBand.rotation.x = Math.PI * 0.5;
    thimbleBand.position.set(0, L.thimbleH * 0.36, 0);
    thimbleMesh.add(thimbleBand);
    thimbleBandGeo.dispose();

    // 2 Pearl-Headed Sewing Pins stuck into back-left & side-left thread barrel
    const pinShaftGeo = new THREE.CylinderGeometry(0.007 * L.S, 0.003 * L.S, 0.24 * L.S, 8);
    const pinHeadGeo = new THREE.SphereGeometry(0.036 * L.S, 12, 10);
    const pinDefs = [
      { id: 1, az: -2.25, tY: 0.68, tiltZ: 0.52, tiltX: -0.35 },
      { id: 2, az: 2.55, tY: 0.54, tiltZ: -0.46, tiltX: 0.30 }
    ];
    for (const pDef of pinDefs) {
      const pR = evalThreadRadius(pDef.tY) - 0.025 * L.S;
      const pY = L.threadY0 + L.threadSpanH * pDef.tY;
      const jitter = (rand() - 0.5) * 0.08;
      const shaft = makeMesh(`notions_pin_shaft_${pDef.id}`, pinShaftGeo, matSteel);
      shaft.position.set(Math.cos(pDef.az) * pR, pY, Math.sin(pDef.az) * pR);
      shaft.rotation.set(pDef.tiltX + jitter, pDef.az, pDef.tiltZ + jitter);
      animGroup.add(shaft);

      const head = makeMesh(`notions_pin_head_${pDef.id}`, pinHeadGeo, matPearl);
      head.position.set(0, 0.125 * L.S, 0);
      shaft.add(head);
    }
    pinShaftGeo.dispose();
    pinHeadGeo.dispose();
  }

  // 8. Standard Sockets & Analytical Collider
  addSocket('top_stack', animGroup, [L.rFlange * 0.48, L.spoolH, 0], [0, 0, 0], {
    accepts: ['prop_small', 'pickup']
  });
  addSocket('interior_socket', animGroup, [0, L.spoolH - L.boreDepth * 0.2, 0], [0, 0, 0], {
    accepts: ['pickup', 'vfx_status']
  });
  addSocket('slot_1', animGroup, [L.rFlange * 0.96, L.flangeH + 0.04 * L.S, L.rFlange * 0.46], [0, 0.45, 0], {
    accepts: ['vfx_trail', 'prop_small']
  });

  addAutoCollider(animGroup, {
    name: 'col_giant_spool_thread',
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