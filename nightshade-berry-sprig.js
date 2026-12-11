// Asset: nightshade_berry_sprig | Pack: nature | OpenPoly3D V1.0 Recipe
// Blueprint: A stylized organic loot collectible featuring glossy, dark violet nightshade berries 
// clustered on a woody, branching sprig with soft-beveled leaves showing subtle magical luminescence.

export const meta = {
    id: 'nightshade_berry_sprig',
    name: 'Nightshade Berry Sprig',
    pack: 'nature',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.18, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'crafting_resource'],
    sceneTags: ['flora', 'berry', 'nightshade', 'alchemy', 'poison', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        potency: { type: 'select', group: 'style', default: 'uncommon', options: ['common', 'uncommon', 'toxic'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        berryCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 1 },
        hasDewdrops: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Wild Nightshade Sprig', values: { potency: 'uncommon', accentColor: '', berryCount: 5, hasDewdrops: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Petite Poison Sprig', values: { potency: 'common', accentColor: '', berryCount: 3, hasDewdrops: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Dire Toxic Cluster', values: { potency: 'toxic', accentColor: '', berryCount: 7, hasDewdrops: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Luminous Void Sprig', values: { potency: 'toxic', accentColor: '#00E5FF', berryCount: 6, hasDewdrops: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Glowing Flora Specimen', values: { potency: 'uncommon', accentColor: '#FF3B6B', berryCount: 4, hasDewdrops: false, nightMode: true, scale: 1.0 } }
    },
    relatedAssets: ['golden_elixir_flask', 'stylized_mushroom_cluster', 'mandrake_root_totem', 'poison_gas_spore'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeSmoothBlob,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const potency = pick(options.potency, ['common', 'uncommon', 'toxic'], 'uncommon');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const berryCount = clamp(options.berryCount, 3, 7, 5);
    const hasDewdrops = options.hasDewdrops !== undefined ? Boolean(options.hasDewdrops) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ potency, accentColor, berryCount, hasDewdrops, nightMode, scale: S });

    // 60-30-10 palette rules: dark wood stems, rich leaf plum/green transitions, magical neon violet berries
    const PALETTES = {
        common: { berry: '#3A2E5B', stem: '#5C4033', leaf: '#2E5A44', glow: '#5D4A9B' },
        uncommon: { berry: '#4B1A7A', stem: '#4A2E1B', leaf: '#2B5762', glow: '#8A2BE2' },
        toxic: { berry: '#300B52', stem: '#2F1A0F', leaf: '#441854', glow: '#D11AFF' }
    };
    const pal = PALETTES[potency] || PALETTES.uncommon;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        stemH: 0.28 * S,
        rStem: 0.012 * S,
        rBerry: 0.038 * S,
        leafLen: 0.12 * S,
        leafWd: 0.065 * S
    });

    const matStem = makeMat('mat_sprig_stem', 'wood_natural', { color: pal.stem, roughness: 0.82, metalness: 0.02, microKind: 'bark' });
    const matLeaf = makeMat('mat_sprig_leaf', 'organic_skin', { color: pal.leaf, roughness: 0.58, metalness: 0.05 });
    const matBerry = makeMat('mat_sprig_berry', 'emissive_core', {
        color: pal.berry, roughness: 0.12, metalness: 0.22,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.50 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28, nightEmissive: glowHex, nightEmissiveIntensity: 1.50, nightUseAccent: true
    });
    const matDew = makeMat('mat_sprig_dew', 'glass_clear', { color: '#80E5FF', roughness: 0.05, metalness: 0.15, transparent: true, opacity: 0.72 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.potency] || PALETTES.uncommon;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sprig_stem) matByName.mat_sprig_stem.color.set(p.stem);
        if (matByName.mat_sprig_leaf) matByName.mat_sprig_leaf.color.set(p.leaf);
        if (matByName.mat_sprig_berry) {
            matByName.mat_sprig_berry.color.set(p.berry);
            setDayEmissive(matByName.mat_sprig_berry, g, 0.28);
            setNightEmissive(matByName.mat_sprig_berry, g, 1.50);
        }
    });

    // Step 1: Base Anchor / Plinth to ground the asset
    const basePts = [];
    for (let k = 0; k <= 5; k++) {
        const u = k / 5;
        const r = L.rStem * 1.8 * (1.0 - u * 0.4);
        const y = u * 0.025 * S;
        basePts.push([r, y]);
    }
    const rootBaseGeo = makeLatheProfile(basePts, 10);
    animGroup.add(makeMesh('sprig_root_base', rootBaseGeo, matStem));
    rootBaseGeo.dispose();

    // Step 2: Main curving stem
    const mainStemPts = [];
    const stemSegments = 10;
    for (let i = 0; i <= stemSegments; i++) {
        const t = i / stemSegments;
        const y = t * L.stemH;
        // Natural organic s-curve bend 
        const x = Math.sin(t * Math.PI) * 0.038 * S;
        const z = (1.0 - Math.cos(t * Math.PI * 0.5)) * 0.024 * S;
        mainStemPts.push([x, y, z]);
    }
    const stemGeo = makeTaperedTube(mainStemPts, L.rStem, 8, 5, { profile: 'round' });
    animGroup.add(markNamedPart(makeMesh('sprig_main_stem', stemGeo, matStem)));
    stemGeo.dispose();

    // Leaf template shape (chunky pop-art style curved leaf)
    const leafGeo = makeSmoothBlob(L.leafLen, {
        wSeg: 8, hSeg: 6, amp: 0.06,
        scaleX: 1.0, scaleY: 0.18, scaleZ: L.leafWd / L.leafLen
    });

    // Berry template shape
    const berryGeo = makeSmoothBlob(L.rBerry, {
        wSeg: 10, hSeg: 8, amp: 0.05,
        scaleX: 1.0, scaleY: 0.94, scaleZ: 1.0
    });

    // Dewdrop template shape
    const dewGeo = new THREE.SphereGeometry(0.008 * S, 6, 5);

    // Stem mapping for side branch origins
    const getStemPos = (t) => {
        const y = t * L.stemH;
        const x = Math.sin(t * Math.PI) * 0.038 * S;
        const z = (1.0 - Math.cos(t * Math.PI * 0.5)) * 0.024 * S;
        return new THREE.Vector3(x, y, z);
    };

    // Step 3: Populate leaves with cute asymmetrical pop-art tilts
    const leafConfigs = [
        { t: 0.32, angleY: -1.2, tilt: 0.4, scale: 0.9 },
        { t: 0.55, angleY: 1.4, tilt: -0.3, scale: 1.0 },
        { t: 0.78, angleY: -2.2, tilt: 0.5, scale: 0.85 },
        { t: 0.95, angleY: 0.2, tilt: -0.2, scale: 0.75 }
    ];

    leafConfigs.forEach((cfg, idx) => {
        const origin = getStemPos(cfg.t);
        const leafNode = makeMesh(`sprig_leaf_${idx + 1}`, leafGeo, matLeaf);
        leafNode.position.copy(origin);
        leafNode.rotation.set(cfg.tilt, cfg.angleY, 0.2);
        leafNode.scale.setScalar(cfg.scale);
        animGroup.add(leafNode);
    });

    // Step 4: Populate Cluster of Glossy Nightshade Berries
    // Structured procedurally according to count parameter
    const berryOffsets = [
        { pos: [0.0, 0.29 * S, 0.02 * S], scale: 1.0 },
        { pos: [-0.048 * S, 0.27 * S, -0.015 * S], scale: 0.9 },
        { pos: [0.048 * S, 0.26 * S, -0.02 * S], scale: 0.85 },
        { pos: [0.015 * S, 0.32 * S, -0.038 * S], scale: 0.8 },
        { pos: [-0.028 * S, 0.22 * S, 0.03 * S], scale: 0.75 },
        { pos: [0.032 * S, 0.21 * S, 0.042 * S], scale: 0.7 },
        { pos: [0.0, 0.35 * S, -0.01 * S], scale: 0.65 }
    ];

    for (let b = 0; b < berryCount; b++) {
        const config = berryOffsets[b % berryOffsets.length];
        const berryNode = markNamedPart(makeMesh(`sprig_berry_${b + 1}`, berryGeo, matBerry, false));
        berryNode.position.set(config.pos[0], config.pos[1], config.pos[2]);
        berryNode.scale.setScalar(config.scale);
        
        // Asymmetric micro-tilt to avoid clinical perfect alignment
        berryNode.rotation.set(
            (b * 13 % 7) * 0.04,
            (b * 19 % 11) * 0.06,
            (b * 7 % 5) * 0.05
        );
        animGroup.add(berryNode);

        // Optional cute dewdrops resting on top of the berries
        if (hasDewdrops && b < 3) {
            const dew = makeMesh(`sprig_dewdrop_${b + 1}`, dewGeo, matDew);
            dew.position.set(
                config.pos[0] + (b === 0 ? 0.014 : -0.012) * S,
                config.pos[1] + L.rBerry * config.scale * 0.9,
                config.pos[2] + (b === 1 ? 0.014 : -0.012) * S
            );
            animGroup.add(dew);
        }
    }

    // Step 5: Clean up dynamic template geometries
    leafGeo.dispose();
    berryGeo.dispose();
    dewGeo.dispose();

    // Sockets & Colliders
    addSocket('hand_grip', animGroup, [0, 0.06 * S, 0], [0, 0, 0], { provides: 'hand_grip' });
    addAutoCollider(animGroup, { name: 'col_sprig_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-center', rigMetrics: {}
    });
}