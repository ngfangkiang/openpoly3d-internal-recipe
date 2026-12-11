// Asset: fleshy_gore_nest_mass | Pack: dungeon_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'fleshy_gore_nest_mass',
    name: 'Fleshy Gore Nest Mass',
    pack: 'dungeon_pack',
    archetype: 'interactive_prop',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.15, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['organic_nest', 'glowing_membrane', 'night_beacon'],
    sceneTags: ['gore', 'fleshy', 'nest', 'organic', 'hellish', 'dungeon', 'horror'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_gore', options: ['crimson_gore', 'putrid_bile', 'void_corruption'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        nestScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.15 },
        tendrilCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 1 },
        hasBoneSpurs: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Crimson Gore Nest', values: { colorway: 'crimson_gore', accentColor: '', nestScale: 1.0, tendrilCount: 5, hasBoneSpurs: true, nightMode: false } },
        compact_min: { label: 'Small Bile Sac', values: { colorway: 'putrid_bile', accentColor: '', nestScale: 0.75, tendrilCount: 3, hasBoneSpurs: false, nightMode: false } },
        grand_max: { label: 'Behemoth Spawning Mass', values: { colorway: 'crimson_gore', accentColor: '#FF1133', nestScale: 1.35, tendrilCount: 7, hasBoneSpurs: true, nightMode: false } },
        night_or_state: { label: 'Pulsing Void Nest', values: { colorway: 'void_corruption', accentColor: '#D000FF', nestScale: 1.05, tendrilCount: 5, hasBoneSpurs: true, nightMode: true } },
        alt_silhouette: { label: 'Skeletal Spine Nest', values: { colorway: 'crimson_gore', accentColor: '#FF6B00', nestScale: 1.10, tendrilCount: 4, hasBoneSpurs: true, nightMode: false } }
    },
    relatedAssets: ['golden_arcane_vortex_rune', 'stylized_treasure_chest', 'golden_vinyl_ranger', 'golden_aegis_greatsword'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeImplicitBlob, makeTaperedTube, makeSmoothBlob,
        makeFaceted, bakeConvexEdgeHighlight, makeLatheProfile,
        registerMaterialEffect, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_gore', 'putrid_bile', 'void_corruption'], 'crimson_gore');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const nestScale = clamp(options.nestScale, 0.75, 1.35, 1.0);
    const tendrilCount = clampInt(options.tendrilCount, 3, 7, 5);
    const hasBoneSpurs = options.hasBoneSpurs !== undefined ? Boolean(options.hasBoneSpurs) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ colorway, accentColor, nestScale, tendrilCount, hasBoneSpurs, nightMode });

    const PALETTES = {
        crimson_gore: { primary: '#801015', secondary: '#4D080C', bone: '#EEDDC5', glow: '#FF0F2F', orm: [0.38, 0.04] },
        putrid_bile: { primary: '#5A601B', secondary: '#323610', bone: '#D1CCB4', glow: '#BFFF00', orm: [0.42, 0.02] },
        void_corruption: { primary: '#2D1B4E', secondary: '#150A26', bone: '#C5BACF', glow: '#C000FF', orm: [0.35, 0.05] }
    };
    const pal = PALETTES[colorway] || PALETTES.crimson_gore;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S: nestScale,
        baseR: 0.95 * nestScale,
        coreH: 0.65 * nestScale,
        veinR: 0.04 * nestScale,
        spurL: 0.42 * nestScale
    });

    // Master Materials
    const matFlesh = makeMat('mat_flesh_body', 'organic_skin', {
        color: pal.primary,
        roughness: pal.orm[0],
        metalness: pal.orm[1],
        microTexture: true,
        microKind: 'hide_wrinkle',
        normalScale: 1.25,
        aoMode: 'warm',
        aoBottom: 0.24,
        aoTop: 0.95
    });

    const matVein = makeMat('mat_flesh_veins', 'organic_skin', {
        color: pal.secondary,
        roughness: pal.orm[0] * 0.75,
        metalness: pal.orm[1] * 1.5,
        microTexture: true,
        microKind: 'leather',
        normalScale: 0.9
    });

    const matBone = makeMat('mat_bone_spurs', 'organic_skin', {
        color: pal.bone,
        roughness: 0.78,
        metalness: 0.05,
        microTexture: true,
        microKind: 'horn_bone',
        normalScale: 1.4,
        aoMode: 'cool',
        aoBottom: 0.35
    });

    const matPulsingCore = makeMat('mat_pulsing_core', 'emissive_core', {
        color: '#FFFFFF',
        roughness: 0.12,
        metalness: 0.1,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 2.10 : 1.15,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 1.15,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 2.10,
        nightUseAccent: true
    });

    registerMaterialEffect(matPulsingCore, {
        pulseHz: 1.6,
        pulseAmpRange: [0.72, 1.38],
        scrollUV: [0.12, 0.08]
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_gore;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_flesh_body) {
            matByName.mat_flesh_body.color.set(p.primary);
            setBasePbr(matByName.mat_flesh_body, { roughness: p.orm[0], metalness: p.orm[1] });
        }
        if (matByName.mat_flesh_veins) {
            matByName.mat_flesh_veins.color.set(p.secondary);
            setBasePbr(matByName.mat_flesh_veins, { roughness: p.orm[0] * 0.75, metalness: p.orm[1] * 1.5 });
        }
        if (matByName.mat_bone_spurs) {
            matByName.mat_bone_spurs.color.set(p.bone);
        }
        if (matByName.mat_pulsing_core) {
            setDayEmissive(matByName.mat_pulsing_core, g, 1.15);
            setNightEmissive(matByName.mat_pulsing_core, g, 2.10);
        }
    });

    // 1. Procedural Organic Mound using Implicit Blobs (Fused muscle & skin tissue)
    const baseMoundGeo = makeImplicitBlob([
        { op: 'add', type: 'muscle_bundle', a: [-0.35 * L.S, 0.05, -0.32 * L.S], b: [0.35 * L.S, 0.08, 0.32 * L.S], r: 0.38 * L.S, blend: 0.16 * L.S },
        { op: 'add', type: 'muscle_bundle', a: [-0.40 * L.S, 0.06, 0.28 * L.S], b: [0.42 * L.S, 0.07, -0.30 * L.S], r: 0.36 * L.S, blend: 0.15 * L.S },
        { op: 'add', type: 'muscle_bundle', a: [0, 0.02, 0], b: [0, 0.42 * L.S, 0], r: 0.46 * L.S, blend: 0.20 * L.S },
        { op: 'sub', type: 'muscle_bundle', a: [0, 0.40 * L.S, 0], b: [0, 0.65 * L.S, 0], r: 0.18 * L.S, blend: 0.08 * L.S } // Central hollow nest pit
    ], { resolution: 32, blend: 0.14 * L.S, creaseAO: 0.75 });

    const baseMound = markNamedPart(makeMesh('nest_base_mound', baseMoundGeo, matFlesh));
    animGroup.add(baseMound);

    // 2. Ribbed/Venous Conduit Rings around Outer Edge
    const outerRingGeo = makeTaperedTube([
        [-L.baseR, 0.03, -L.baseR],
        [0, 0.01, -L.baseR * 1.15],
        [L.baseR, 0.02, -L.baseR],
        [L.baseR * 1.12, 0.02, 0],
        [L.baseR, 0.03, L.baseR],
        [0, 0.01, L.baseR * 1.15],
        [-L.baseR, 0.02, L.baseR],
        [-L.baseR * 1.12, 0.02, 0],
        [-L.baseR, 0.03, -L.baseR]
    ], L.veinR * 2.2, 32, 8, { closed: true, profile: 'round' });
    const outerRing = makeMesh('nest_venous_collar', outerRingGeo, matVein);
    animGroup.add(outerRing);

    // 3. Central Pulsing Spawning Node (Core inside the hollow cavity)
    const centralPulsingPivot = mountPivotAtLocal('central_pulsing_pivot', animGroup, [0, 0.32 * L.S, 0], null);
    const coreGeo = makeSmoothBlob(0.18 * L.S, { wSeg: 16, hSeg: 16, amp: 0.025 * L.S, freq: 4, scaleY: 1.15 });
    const coreMesh = markNamedPart(makeMesh('nest_spawning_egg', coreGeo, matPulsingCore));
    centralPulsingPivot.add(coreMesh);

    // 4. Overarching Organic Tendrils / Blood Tubes (Bridges over core)
    for (let t = 0; t < tendrilCount; t++) {
        const theta = (t / tendrilCount) * Math.PI * 2;
        const outX = Math.cos(theta) * L.baseR * 0.88;
        const outZ = Math.sin(theta) * L.baseR * 0.88;
        
        // Form a looping tube pinning back to base
        const pts = [
            [outX, 0.02, outZ],
            [outX * 0.72, 0.28 * L.S, outZ * 0.72],
            [outX * 0.25, 0.46 * L.S + (t % 2) * 0.05, outZ * 0.25],
            [0, 0.38 * L.S, 0] // Connect close to central rim
        ];
        
        const tubeGeo = makeTaperedTube(pts, [L.veinR * 1.8, L.veinR * 1.4, L.veinR * 1.1, L.veinR * 0.85], 16, 6, {
            profile: 'round',
            capEnds: true
        });
        const tendril = makeMesh(`nest_tendril_arch_${t + 1}`, tubeGeo, matVein);
        animGroup.add(tendril);
    }

    // 5. Hard Bone Spurs / Protective Ribcage (Asymmetric Gothic Threat Accents)
    if (hasBoneSpurs) {
        const baseSpurGeo = makeTaperedTube([
            [0, 0, 0],
            [0, L.spurL * 0.45, L.spurL * 0.12],
            [0, L.spurL * 0.82, L.spurL * 0.36],
            [0, L.spurL, L.spurL * 0.58]
        ], [0.065 * L.S, 0.045 * L.S, 0.02 * L.S, 0.005 * L.S], 12, 5, { capEnds: true });

        const spurPositions = [
            { pos: [-L.baseR * 0.65, 0.08, -L.baseR * 0.35], rot: [0.35, 1.25, 0.22] },
            { pos: [L.baseR * 0.75, 0.06, -L.baseR * 0.15], rot: [0.12, -1.05, -0.15] },
            { pos: [-L.baseR * 0.15, 0.05, L.baseR * 0.75], rot: [-0.85, 0.25, -0.42] },
            { pos: [L.baseR * 0.45, 0.04, L.baseR * 0.55], rot: [-0.55, -0.65, 0.18] }
        ];

        spurPositions.forEach((cfg, idx) => {
            const spurOffset = makeOffsetGroup(animGroup, `nest_spur_offset_${idx + 1}`, cfg.rot, cfg.pos);
            const spur = makeMesh(`nest_bone_spur_${idx + 1}`, baseSpurGeo, matBone);
            spurOffset.add(spur);
        });
    }

    // 6. Mini Spoilers / Flesh Pods around base
    const podGeo = makeSmoothBlob(0.095 * L.S, { amp: 0.012 * L.S, freq: 3 });
    const podConfigs = [
        { pos: [L.baseR * 0.65, 0.06, -L.baseR * 0.55], scale: 1.0 },
        { pos: [-L.baseR * 0.72, 0.05, L.baseR * 0.45], scale: 0.85 },
        { pos: [-L.baseR * 0.55, 0.04, -L.baseR * 0.65], scale: 1.15 }
    ];

    podConfigs.forEach((cfg, idx) => {
        const podMesh = makeMesh(`nest_pod_${idx + 1}`, podGeo, matFlesh);
        podMesh.position.fromArray(cfg.pos);
        podMesh.scale.setScalar(cfg.scale);
        animGroup.add(podMesh);
    });

    // Interface / Sockets & Colliders
    addSocket('interior_socket', animGroup, [0, 0.38 * L.S, 0], [0, 0, 0], { accepts: ['interactive_loot', 'vfx_rune'] });
    addSocket('base_snap', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'prop_floor_snap' });
    
    addAutoCollider(animGroup, { name: 'col_nest_bounds', type: 'box', parentNode: animGroup, layer: 'prop' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}