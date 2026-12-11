// Asset: pocket_watch_chain | Pack: wearables_accessory_pack | OpenPoly3D V1.0 Recipe
// Symmetrical dual chain loop with pocket fob attachment, key, and t-bar clasp details.

export const meta = {
    id: 'pocket_watch_chain',
    name: 'Pocket Watch Chain',
    pack: 'wearables_accessory_pack',
    archetype: 'wearable_accessory',
    rigClass: 'static_diorama',
    pivot: 'attach-point',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_chest', 'swaying_fob'],
    sceneTags: ['chain', 'steampunk', 'antique', 'wearable', 'accessory'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 35, elevationDeg: 22, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'polished_brass', options: ['polished_brass', 'antique_iron', 'sterling_silver'] },
        chainLength: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.3, step: 0.1 },
        sagFactor: { type: 'number', group: 'proportion', default: 1.0, min: 0.6, max: 1.4, step: 0.2 },
        tasselOrFob: { type: 'select', group: 'structure', default: 'fob_medallion', options: ['fob_medallion', 'winding_key', 'none'] },
        weatheringStrength: { type: 'number', group: 'style', default: 0.15, min: 0.0, max: 1.0, step: 0.05 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Gilded Gentleman', values: { colorway: 'polished_brass', chainLength: 1.0, sagFactor: 1.0, tasselOrFob: 'fob_medallion', weatheringStrength: 0.15, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sleek Short Loop', values: { colorway: 'sterling_silver', chainLength: 0.8, sagFactor: 0.6, tasselOrFob: 'none', weatheringStrength: 0.0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Ornate Grandmaster', values: { colorway: 'polished_brass', chainLength: 1.3, sagFactor: 1.4, tasselOrFob: 'fob_medallion', weatheringStrength: 0.35, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Nocturnal Alchemist', values: { colorway: 'antique_iron', chainLength: 1.1, sagFactor: 1.1, tasselOrFob: 'winding_key', weatheringStrength: 0.70, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Worn Antiquarian', values: { colorway: 'antique_iron', chainLength: 1.2, sagFactor: 1.2, tasselOrFob: 'winding_key', weatheringStrength: 0.90, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['steampunk_pocket_watch', 'detective_trench_coat', 'victorian_top_hat', 'gothic_cane'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeFaceted,
        registerStyleUpdater, markNamedPart, addSocket, addCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['polished_brass', 'antique_iron', 'sterling_silver'], 'polished_brass');
    const chainLength = clamp(options.chainLength, 0.8, 1.3, 1.0);
    const sagFactor = clamp(options.sagFactor, 0.6, 1.4, 1.0);
    const tasselOrFob = pick(options.tasselOrFob, ['fob_medallion', 'winding_key', 'none'], 'fob_medallion');
    const weatheringStrength = clamp(options.weatheringStrength, 0.0, 1.0, 0.15);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, chainLength, sagFactor, tasselOrFob, weatheringStrength, nightMode, scale: S });

    const PALETTES = {
        polished_brass: { metal: '#D4A24C', core: '#FF3B6B' },
        antique_iron: { metal: '#3A414A', core: '#00E5FF' },
        sterling_silver: { metal: '#B8C4D0', core: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.polished_brass;
    const metalHex = pal.metal;
    const coreHex = pal.core;

    const L = strictLayout({
        S,
        anchorOffsetZ: 0.08 * S,
        anchorOffsetY: 1.15 * S, // Sits on vest pocket level
        chainSpanW: 0.22 * S * chainLength,
        linkCount: Math.round(18 * chainLength),
        linkSize: 0.018 * S,
        pendantY: -0.15 * S
    });

    const matMetal = makeMat('mat_watch_metal', 'metal_hardware', {
        color: metalHex,
        roughness: 0.28,
        metalness: 0.58,
        hdrMetalness: 0.85,
        weathering: { strength: weatheringStrength }
    });

    const matGem = makeMat('mat_watch_gem', 'emissive_core', {
        color: coreHex,
        roughness: 0.12,
        metalness: 0.20,
        emissive: coreHex,
        emissiveIntensity: nightMode ? 1.6 : 0.2,
        dayEmissive: coreHex,
        dayEmissiveIntensity: 0.2,
        nightEmissive: coreHex,
        nightEmissiveIntensity: 1.6,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.polished_brass;
        const c = p.core;
        if (matByName.mat_watch_metal) matByName.mat_watch_metal.color.set(p.metal);
        if (matByName.mat_watch_gem) {
            matByName.mat_watch_gem.color.set(c);
            setDayEmissive(matByName.mat_watch_gem, c, 0.20);
            setNightEmissive(matByName.mat_watch_gem, c, 1.6);
        }
    });

    // Root Anchor assembly
    const rootBone = markNamedPart(makeBonePivot('attachment_anchor_pivot', animGroup, [0, L.anchorOffsetY, L.anchorOffsetZ], {
        role: 'accessory_anchor', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-5, 5], y: [-5, 5], z: [-5, 5] }
    }));

    // Ornate T-Bar clasp base
    const tbarFrame = makeMesh('tbar_frame', makeRoundedBox(0.06 * S, 0.012 * S, 0.012 * S, 0.003 * S, 2, 2.5), matMetal);
    tbarFrame.position.set(0, 0, 0);
    const tbarRing = makeMesh('tbar_ring', makeLatheProfile([[0.006 * S, -0.006 * S], [0.008 * S, 0], [0.006 * S, 0.006 * S], [0, 0.006 * S], [0, -0.006 * S]], 12), matMetal);
    tbarRing.rotation.x = Math.PI / 2;
    tbarRing.position.set(0, 0.008 * S, 0);
    rootBone.add(tbarFrame, tbarRing);

    // Left Sagging Chain Loop
    const leftPoints = [];
    for (let i = 0; i <= L.linkCount; i++) {
        const t = i / L.linkCount;
        const x = -L.chainSpanW * t;
        const y = -Math.sin(t * Math.PI) * 0.08 * S * sagFactor;
        const z = -Math.sin(t * Math.PI) * 0.03 * S;
        leftPoints.push([x, y, z]);
    }
    const leftChainLine = makeTaperedTube(leftPoints, L.linkSize, 24, 6, { profile: 'round' });
    const leftChainMesh = makeMesh('left_chain_loop', leftChainLine, matMetal);
    rootBone.add(leftChainMesh);

    // Right Sagging Chain Loop
    const rightPoints = [];
    for (let i = 0; i <= L.linkCount; i++) {
        const t = i / L.linkCount;
        const x = L.chainSpanW * t;
        const y = -Math.sin(t * Math.PI) * 0.08 * S * sagFactor;
        const z = -Math.sin(t * Math.PI) * 0.03 * S;
        rightPoints.push([x, y, z]);
    }
    const rightChainLine = makeTaperedTube(rightPoints, L.linkSize, 24, 6, { profile: 'round' });
    const rightChainMesh = makeMesh('right_chain_loop', rightChainLine, matMetal);
    rootBone.add(rightChainMesh);

    // Fob pendant or key attachment
    if (tasselOrFob !== 'none') {
        const fobBone = makeBonePivot('fob_drop_pivot', rootBone, [0, -0.02 * S, 0], {
            role: 'accessory_drop', kind: 'skinned_bone', order: 'YZX', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] },
            idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.004 * S, bobHz: 0.8 }
        });

        // Drop connecting links
        const dropPoints = [[0, 0, 0], [0, L.pendantY * 0.4, 0], [0, L.pendantY * 0.8, 0]];
        const dropLine = makeTaperedTube(dropPoints, L.linkSize * 0.8, 12, 6, { profile: 'round' });
        fobBone.add(makeMesh('drop_chain', dropLine, matMetal));

        if (tasselOrFob === 'fob_medallion') {
            const medallionOuter = makeMesh('medallion_rim', makeLatheProfile([[0.024 * S, -0.004 * S], [0.028 * S, 0], [0.024 * S, 0.004 * S], [0, 0.004 * S], [0, -0.004 * S]], 24), matMetal);
            medallionOuter.rotation.x = Math.PI / 2;
            medallionOuter.position.set(0, L.pendantY, 0);

            const gemCore = makeMesh('medallion_gem', makeFaceted(new THREE.CylinderGeometry(0.018 * S, 0.018 * S, 0.012 * S, 12)), matGem, false);
            gemCore.rotation.x = Math.PI / 2;
            gemCore.position.set(0, L.pendantY, 0);

            fobBone.add(medallionOuter, gemCore);
        } else if (tasselOrFob === 'winding_key') {
            const keyStem = makeMesh('key_stem', makeTaperedTube([[0, L.pendantY * 0.8, 0], [0, L.pendantY * 1.2, 0]], [0.006 * S, 0.004 * S], 10, 6), matMetal);
            const keyBow = makeMesh('key_bow', makeLatheProfile([[0.014 * S, -0.003 * S], [0.016 * S, 0], [0.014 * S, 0.003 * S], [0, 0.003 * S], [0, -0.003 * S]], 12), matMetal);
            keyBow.rotation.x = Math.PI / 2;
            keyBow.position.set(0, L.pendantY * 0.8, 0);

            const keyBit = makeMesh('key_bit', makeRoundedBox(0.008 * S, 0.012 * S, 0.004 * S, 0.001 * S, 2, 2.5), matMetal);
            keyBit.position.set(0.004 * S, L.pendantY * 1.15, 0);

            fobBone.add(keyStem, keyBow, keyBit);
        }
    }

    addSocket('attach_root', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'backpack' });
    addCollider({ name: 'col_clasp', type: 'box', parentNode: rootBone, center: [0, 0, 0], halfExtents: [0.04 * S, 0.04 * S, 0.02 * S], layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {
            spanWidth: Number((L.chainSpanW * 2).toFixed(4)),
            chainLength: Number((chainLength * S).toFixed(4)),
            pendantHeight: Number((Math.abs(L.pendantY)).toFixed(4))
        }
    });
}