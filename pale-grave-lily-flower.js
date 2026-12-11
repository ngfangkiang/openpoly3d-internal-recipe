// Asset: pale_grave_lily_flower | Pack: victorian_gothic | OpenPoly3D V1.0 Recipe
// Description: A gorgeous, stylized gothic lily growing from grave dirt beside weathered tombstones.

export const meta = {
    id: 'pale_grave_lily_flower',
    name: 'Pale Grave Lily Flower',
    pack: 'victorian_gothic',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['foliage_nature', 'collectible_pickup', 'gothic_ambiance'],
    sceneTags: ['botanical', 'flower', 'lily', 'grave', 'gothic', 'victorian', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'grave_pale', options: ['grave_pale', 'mourning_crimson', 'ghostly_cyan'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        growthScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        hasTombstone: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Pale Lily Grave', values: { colorway: 'grave_pale', accentColor: '', growthScale: 1.0, hasTombstone: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Small Budding Flower', values: { colorway: 'grave_pale', accentColor: '', growthScale: 0.8, hasTombstone: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Oversized Bloom Crypt', values: { colorway: 'mourning_crimson', accentColor: '', growthScale: 1.25, hasTombstone: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Luminous Ghost Lily', values: { colorway: 'ghostly_cyan', accentColor: '#00E5FF', growthScale: 1.1, hasTombstone: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Solitary Crimson Bloom', values: { colorway: 'mourning_crimson', accentColor: '#FF3B6B', growthScale: 1.0, hasTombstone: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['golden_medieval_tavern', 'stylized_treasure_chest', 'golden_vinyl_ranger', 'golden_arcane_vortex_rune'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox, makeSmoothBlob,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['grave_pale', 'mourning_crimson', 'ghostly_cyan'], 'grave_pale');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const growthScale = clamp(options.growthScale, 0.8, 1.25, 1.0);
    const hasTombstone = options.hasTombstone !== undefined ? Boolean(options.hasTombstone) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0) * growthScale;

    setAppliedOptions({ colorway, accentColor, growthScale, hasTombstone, nightMode, scale: options.scale || 1.0 });

    const PALETTES = {
        grave_pale: { petal: '#EEF5FB', stem: '#3B8C5A', stone: '#525964', soil: '#3A414A', glow: '#FF9E2C' },
        mourning_crimson: { petal: '#C93B4B', stem: '#2E6F40', stone: '#3A414A', soil: '#2E333B', glow: '#FF3B6B' },
        ghostly_cyan: { petal: '#8FD3F4', stem: '#3F7A60', stone: '#4A505A', soil: '#272C33', glow: '#00E5FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.grave_pale;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        plinthW: 1.4 * S, plinthH: 0.12 * S, plinthD: 1.4 * S,
        stemH: 0.95 * S, rStem: 0.04 * S,
        budW: 0.44 * S, budH: 0.48 * S
    });

    const matPetal = makeMat('mat_lily_petal', 'primary_surface', { color: pal.petal, roughness: 0.42, metalness: 0.05 });
    const matStem = makeMat('mat_lily_stem', 'wood_natural', { color: pal.stem, roughness: 0.72, metalness: 0.02 });
    const matStone = makeMat('mat_lily_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02 });
    const matSoil = makeMat('mat_lily_soil', 'primary_surface', { color: pal.soil, roughness: 0.90, metalness: 0.0 });
    const matGlow = makeMat('mat_lily_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.grave_pale;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lily_petal) matByName.mat_lily_petal.color.set(p.petal);
        if (matByName.mat_lily_stem) matByName.mat_lily_stem.color.set(p.stem);
        if (matByName.mat_lily_stone) matByName.mat_lily_stone.color.set(p.stone);
        if (matByName.mat_lily_soil) matByName.mat_lily_soil.color.set(p.soil);
        if (matByName.mat_lily_glow) {
            matByName.mat_lily_glow.color.set(g);
            setDayEmissive(matByName.mat_lily_glow, g, 0.35);
            setNightEmissive(matByName.mat_lily_glow, g, 1.65);
        }
    });

    // 1. Earth Mound Plinth base
    const plinthGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH, L.plinthD, 0.16 * S, 2, 2.5));
    const plinth = markNamedPart(makeMesh('grave_dirt_plinth', plinthGeo, matSoil));
    plinth.position.set(0, L.plinthH * 0.5, 0);
    animGroup.add(plinth);
    plinthGeo.dispose();

    // 2. Weathered Tombstone backdrop
    if (hasTombstone) {
        const stoneGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.48 * S, 0.72 * S, 0.16 * S, 0.04 * S, 2, 2.5));
        const tombstone = markNamedPart(makeMesh('weathered_tombstone', stoneGeo, matStone));
        tombstone.position.set(-0.25 * S, L.plinthH + 0.32 * S, -0.32 * S);
        tombstone.rotation.set(0.12, -0.15, -0.08); // stylized angle offset
        animGroup.add(tombstone);
        stoneGeo.dispose();

        // Little grave border stone
        const tinyStoneGeo = makeSmoothBlob(0.12 * S, { wSeg: 8, hSeg: 6, amp: 0.04 });
        const rockBorder = makeMesh('grave_border_rock', tinyStoneGeo, matStone);
        rockBorder.position.set(0.38 * S, L.plinthH + 0.04 * S, -0.42 * S);
        animGroup.add(rockBorder);
        tinyStoneGeo.dispose();
    }

    // 3. Flower Stem Curve
    const stemPts = [];
    for (let k = 0; k <= 8; k++) {
        const u = k / 8;
        const y = L.plinthH - 0.01 * S + u * L.stemH;
        const x = Math.sin(u * Math.PI * 0.45) * 0.18 * S;
        const z = Math.cos(u * Math.PI * 0.45) * 0.12 * S;
        stemPts.push([x, y, z]);
    }
    const stemGeo = makeTaperedTube(stemPts, L.rStem, 10, 8, { profile: 'round' });
    const stemMesh = markNamedPart(makeMesh('flower_stem', stemGeo, matStem));
    animGroup.add(stemMesh);
    stemGeo.dispose();

    // Leaf Clusters
    const leafGeo = makeSmoothBlob(0.18 * S, { wSeg: 8, hSeg: 6, amp: 0.03, scaleX: 1.8, scaleY: 0.2, scaleZ: 0.8 });
    for (const [li, uVal, rotY, rotZ] of [
        [1, 0.28, 0.35, 0.82],
        [2, 0.45, 2.45, -0.68],
        [3, 0.65, -1.25, 0.74]
    ]) {
        const leaf = makeMesh(`stem_leaf_${li}`, leafGeo, matStem);
        const y = L.plinthH + uVal * L.stemH;
        const x = Math.sin(uVal * Math.PI * 0.45) * 0.18 * S;
        const z = Math.cos(uVal * Math.PI * 0.45) * 0.12 * S;
        leaf.position.set(x, y, z);
        leaf.rotation.set(0.15, rotY, rotZ);
        animGroup.add(leaf);
    }
    leafGeo.dispose();

    // 4. Bud & Luminous Pistil core
    const flowerY = L.plinthH + L.stemH;
    const flowerX = Math.sin(Math.PI * 0.45) * 0.18 * S;
    const flowerZ = Math.cos(Math.PI * 0.45) * 0.12 * S;

    const coreGeo = new THREE.SphereGeometry(0.10 * S, 12, 10);
    const coreMesh = markNamedPart(makeMesh('flower_core_glow', coreGeo, matGlow, false));
    coreMesh.position.set(flowerX, flowerY, flowerZ);
    animGroup.add(coreMesh);
    coreGeo.dispose();

    // 5. Stylized Flared Lily Petals
    const petalBaseGeo = makeLatheProfile([
        [0, 0], [0.03 * S, 0.01 * S], [0.09 * S, 0.14 * S], [0.18 * S, 0.32 * S],
        [0.26 * S, 0.46 * S], [0.14 * S, 0.48 * S], [0.02 * S, 0.32 * S], [0, 0.15 * S]
    ], 6);

    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const petalMesh = makeMesh(`lily_petal_${i + 1}`, petalBaseGeo, matPetal);
        petalMesh.position.set(flowerX, flowerY, flowerZ);
        petalMesh.rotation.set(0, ang, 0);
        petalMesh.rotateX(0.72); // flared outwards
        animGroup.add(petalMesh);
    }
    petalBaseGeo.dispose();

    addSocket('grave_scent_emit', animGroup, [flowerX, flowerY + 0.10 * S, flowerZ], [0, 0, 0], { provides: 'scent' });
    addAutoCollider(animGroup, { name: 'col_grave_lily_main', type: 'box', parentNode: animGroup, layer: 'architecture' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}