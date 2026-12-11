// Asset: petrified_colossal_hand | Pack: cave_mining | OpenPoly3D V1.0 Recipe
// Conceptualized as an ancient giant's petrified hand erupting from a stone cavern floor, glowing with volcanic energy.

export const meta = {
    id: 'petrified_colossal_hand',
    name: 'Petrified Colossal Stone Hand',
    pack: 'cave_mining',
    archetype: 'hero_vehicle_mech',
    subArchetype: '16D_world_landmark',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 4.8, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['world_landmark', 'night_beacon'],
    sceneTags: ['landmark', 'monument', 'hand', 'statue', 'ruin', 'stone', 'lava', 'cave'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'volcanic_ash', options: ['volcanic_ash', 'mossy_granite', 'frozen_slate'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        gripTightness: { type: 'number', group: 'proportion', default: 0.5, min: 0.1, max: 1.0, step: 0.1 },
        hasMagmaCracks: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Volcanic Petrified Hand', values: { colorway: 'volcanic_ash', accentColor: '', gripTightness: 0.5, hasMagmaCracks: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Small Mossy Ruin', values: { colorway: 'mossy_granite', accentColor: '', gripTightness: 0.3, hasMagmaCracks: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Monolithic Volcanic Hand', values: { colorway: 'volcanic_ash', accentColor: '', gripTightness: 0.7, hasMagmaCracks: true, nightMode: true, scale: 1.15 } },
        night_or_state: { label: 'Molten Core Flare', values: { colorway: 'volcanic_ash', accentColor: '#FF3B6B', gripTightness: 0.6, hasMagmaCracks: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Frozen Crypt Fist', values: { colorway: 'frozen_slate', accentColor: '#00E5FF', gripTightness: 0.9, hasMagmaCracks: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_solar_obelisk', 'golden_steam_turbine_gear', 'ancient_tomb_gate', 'lava_cavern_bridge'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeFaceted, makeSmoothBlob,
        makeTaperedTube, makeOffsetGroup, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['volcanic_ash', 'mossy_granite', 'frozen_slate'], 'volcanic_ash');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const gripTightness = clamp(options.gripTightness, 0.1, 1.0, 0.5);
    const hasMagmaCracks = options.hasMagmaCracks !== undefined ? Boolean(options.hasMagmaCracks) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, gripTightness, hasMagmaCracks, nightMode, scale: S });

    const PALETTES = {
        volcanic_ash: { stone: '#3A3F47', trim: '#2C3037', dark: '#1C1E22', glow: '#FF5500' },
        mossy_granite: { stone: '#5A6158', trim: '#434A42', dark: '#2B302A', glow: '#7ED321' },
        frozen_slate: { stone: '#4A5B66', trim: '#35434C', dark: '#1F282E', glow: '#00D2FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.volcanic_ash;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: 8.5 * S,
        plinthH: 1.2 * S,
        plinthD: 8.5 * S,
        wristW: 2.8 * S,
        wristH: 2.2 * S,
        palmW: 3.4 * S,
        palmH: 3.2 * S,
        palmD: 1.8 * S
    });

    const matStone = makeMat('mat_hand_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matBase = makeMat('mat_hand_base', 'stone_mineral', { color: pal.dark, roughness: 0.90, metalness: 0.01 });
    const matEroded = makeMat('mat_hand_eroded', 'stone_mineral', { color: pal.trim, roughness: 0.92, metalness: 0.02 });
    const matGlow = makeMat('mat_hand_magma', 'emissive_core', {
        color: glowHex, roughness: 0.15, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 2.5 : 0.8,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.8, nightEmissive: glowHex, nightEmissiveIntensity: 2.5, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.volcanic_ash;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_hand_stone) matByName.mat_hand_stone.color.set(p.stone);
        if (matByName.mat_hand_base) matByName.mat_hand_base.color.set(p.dark);
        if (matByName.mat_hand_eroded) matByName.mat_hand_eroded.color.set(p.trim);
        if (matByName.mat_hand_magma) {
            matByName.mat_hand_magma.color.set(g);
            setDayEmissive(matByName.mat_hand_magma, g, 0.8);
            setNightEmissive(matByName.mat_hand_magma, g, 2.5);
        }
    });

    // Step 1: Build Plinth and Pedestal base
    const baseGeo = makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.25 * S, 2, 2.45);
    const plinth = markNamedPart(makeMesh('colossal_hand_plinth', baseGeo, matBase));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);
    baseGeo.dispose();

    // Plinth rubble / steps
    const stepGeo = makeRoundedBox(L.plinthW - 1.2 * S, 0.4 * S, L.plinthD - 1.2 * S, 0.15 * S, 1, 2.4);
    const midStep = makeMesh('colossal_hand_mid_step', stepGeo, matStone);
    midStep.position.set(0, L.plinthH + 0.2 * S, 0);
    animGroup.add(midStep);
    stepGeo.dispose();

    // Step 2: Wrist (Base Anchor)
    const wristGroup = makeOffsetGroup(animGroup, 'wrist_grp', { pos: [0, L.plinthH + 0.3 * S, 0] });
    
    const wristGeo = bakeConvexEdgeHighlight(makeFaceted(makeTaperedTube([
        [0, 0, 0],
        [0, L.wristH * 0.5, -0.15 * S],
        [0, L.wristH, -0.3 * S]
    ], [L.wristW * 0.52, L.wristW * 0.48, L.wristW * 0.45], 8, 6, { profile: 'round' })));
    const wristMesh = makeMesh('colossal_hand_wrist', wristGeo, matStone);
    wristGroup.add(wristMesh);
    wristGeo.dispose();

    // Step 3: Palm
    const palmPivot = makeOffsetGroup(wristGroup, 'palm_pivot', { pos: [0, L.wristH - 0.05 * S, -0.3 * S] });
    const palmGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.palmW, L.palmH, L.palmD, 0.25 * S, 2, 2.3, { taper: 0.88, taperAnchor: 'bottom' }));
    const palmMesh = makeMesh('colossal_hand_palm', palmGeo, matStone);
    palmMesh.position.set(0, L.palmH * 0.42, 0);
    palmPivot.add(palmMesh);
    palmGeo.dispose();

    // Volcanic / magical cracks inside the palm
    if (hasMagmaCracks) {
        const crackGeo = makeSmoothBlob(0.55 * S, { amp: 0.12 * S, freq: 3.5, scaleX: 1.3, scaleY: 1.8, scaleZ: 0.4 });
        const coreGlowMesh = makeMesh('colossal_hand_palm_glow', crackGeo, matGlow, false);
        coreGlowMesh.position.set(0, L.palmH * 0.52, L.palmD * 0.38);
        palmPivot.add(coreGlowMesh);
        crackGeo.dispose();
    }

    // Step 4: Fingers (Thumb, Index, Middle, Ring, Pinky)
    // We will generate the 5 fingers using mathematical curves parameterized by gripTightness.
    const fingerSpecs = [
        { name: 'thumb',  x: -L.palmW * 0.42, y: L.palmH * 0.25, z: L.palmD * 0.25, rotY: Math.PI * 0.22,  len: 2.1 * S, r: 0.34 * S },
        { name: 'index',  x: -L.palmW * 0.32, y: L.palmH * 0.85, z: L.palmD * 0.05, rotY: Math.PI * 0.05,  len: 2.6 * S, r: 0.28 * S },
        { name: 'middle', x: -L.palmW * 0.02, y: L.palmH * 0.92, z: -L.palmD * 0.05, rotY: 0,              len: 2.8 * S, r: 0.30 * S },
        { name: 'ring',   x:  L.palmW * 0.26, y: L.palmH * 0.85, z: -L.palmD * 0.05, rotY: -Math.PI * 0.04, len: 2.5 * S, r: 0.27 * S },
        { name: 'pinky',  x:  L.palmW * 0.42, y: L.palmH * 0.72, z: L.palmD * 0.10, rotY: -Math.PI * 0.15, len: 2.1 * S, r: 0.24 * S }
    ];

    fingerSpecs.forEach((spec) => {
        const fGrp = makeOffsetGroup(palmPivot, `${spec.name}_grp`, { pos: [spec.x, spec.y, spec.z], rot: [0, spec.rotY, 0] });
        
        // Flexion curves based on grip tightness
        const theta1 = (0.2 + gripTightness * 0.6) * Math.PI * 0.25;
        const theta2 = (0.3 + gripTightness * 0.8) * Math.PI * 0.28;

        const pt0 = [0, 0, 0];
        const pt1 = [
            0,
            spec.len * 0.4 * Math.cos(theta1),
            spec.len * 0.4 * Math.sin(theta1)
        ];
        const pt2 = [
            0,
            pt1[1] + spec.len * 0.35 * Math.cos(theta1 + theta2),
            pt1[2] + spec.len * 0.35 * Math.sin(theta1 + theta2)
        ];
        const pt3 = [
            0,
            pt2[1] + spec.len * 0.25 * Math.cos(theta1 + theta2 * 1.5),
            pt2[2] + spec.len * 0.25 * Math.sin(theta1 + theta2 * 1.5)
        ];

        const fingerGeo = bakeConvexEdgeHighlight(makeFaceted(makeTaperedTube(
            [pt0, pt1, pt2, pt3],
            [spec.r, spec.r * 0.85, spec.r * 0.72, spec.r * 0.45],
            8, 5, { profile: 'round' }
        )));

        const fingerMesh = makeMesh(`colossal_hand_${spec.name}`, fingerGeo, matStone);
        fGrp.add(fingerMesh);
        fingerGeo.dispose();

        // Adding knuckle accent caps
        const knuckleGeo = makeSmoothBlob(spec.r * 1.15, { amp: 0.03 * S, freq: 2 });
        const knuckle1 = makeMesh(`colossal_hand_${spec.name}_knuckle`, knuckleGeo, matEroded);
        knuckle1.position.set(pt1[0], pt1[1], pt1[2]);
        fGrp.add(knuckle1);
        knuckleGeo.dispose();
    });

    // Step 5: Detail elements and scattered rock ruins
    const ruinBoulderGeo = makeSmoothBlob(0.48 * S, { amp: 0.12 * S, freq: 3.5, scaleX: 1.4, scaleY: 0.9, scaleZ: 1.2 });
    for (const [bx, bz, rotY] of [
        [-L.plinthW * 0.38, L.plinthD * 0.36, 0.45],
        [L.plinthW * 0.42, -L.plinthD * 0.32, -0.62],
        [-L.plinthW * 0.40, -L.plinthD * 0.38, 1.15],
        [L.plinthW * 0.36, L.plinthD * 0.40, -0.15]
    ]) {
        const boulder = makeMesh(`colossal_hand_boulder_${bx}_${bz}`, ruinBoulderGeo, matEroded);
        boulder.position.set(bx, L.plinthH + 0.12 * S, bz);
        boulder.rotation.y = rotY;
        animGroup.add(boulder);
    }
    ruinBoulderGeo.dispose();

    // Adding front path and entrance sign sockets
    addSocket('front_entry', animGroup, [0, L.plinthH, L.plinthD * 0.5 - 0.2 * S], [0, 0, 0], { accepts: ['character_npc'] });
    addSocket('roof_mount', animGroup, [0, L.plinthH + L.wristH + L.palmH + 0.6 * S, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_hand_monument', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, subArchetype: meta.subArchetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}