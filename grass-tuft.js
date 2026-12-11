// Asset: grass_tuft | Pack: ground_scatter | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'grass_tuft',
    name: 'Stylized Grass Tuft',
    pack: 'ground_scatter',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.55, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_foliage', 'biome_scatter', 'night_firefly_dew'],
    sceneTags: ['grass', 'tuft', 'foliage', 'scatter', 'meadow', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'spring_meadow', options: ['spring_meadow', 'autumn_golden', 'frost_tundra', 'enchanted_glade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bladeHeight: { type: 'number', group: 'proportion', default: 0.58, min: 0.36, max: 0.84, step: 0.08 },
        foliageSpread: { type: 'number', group: 'proportion', default: 0.48, min: 0.32, max: 0.68, step: 0.06 },
        hasWildflowers: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.1 }
    },
    presets: {
        default_hero: { label: 'Spring Meadow Tuft', values: { season: 'spring_meadow', accentColor: '', bladeHeight: 0.58, foliageSpread: 0.48, hasWildflowers: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Short Bare Patch', values: { season: 'spring_meadow', accentColor: '', bladeHeight: 0.36, foliageSpread: 0.32, hasWildflowers: false, nightMode: false, scale: 0.75 } },
        grand_max: { label: 'Tall Autumn Clump', values: { season: 'autumn_golden', accentColor: '', bladeHeight: 0.84, foliageSpread: 0.68, hasWildflowers: true, nightMode: false, scale: 1.35 } },
        night_or_state: { label: 'Firefly Dew Glade', values: { season: 'enchanted_glade', accentColor: '#7CFFB2', bladeHeight: 0.66, foliageSpread: 0.54, hasWildflowers: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Wide Frosted Tussock', values: { season: 'frost_tundra', accentColor: '#8FD3F4', bladeHeight: 0.52, foliageSpread: 0.60, hasWildflowers: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['mossy_boulder_cluster', 'forest_fern_clump', 'wildflower_patch', 'stylized_oak_tree'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, rand, strictLayout,
        makeMat, makeMesh, makeSmoothBlob, makeTaperedTube, makeLatheProfile,
        makeFaceted, bakeConvexEdgeHighlight, makeFoliageAlphaTexture, makeGroundFoliageClump,
        inferWorldTerrainRoleProfile, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['spring_meadow', 'autumn_golden', 'frost_tundra', 'enchanted_glade'], 'spring_meadow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bladeHeight = clamp(options.bladeHeight, 0.36, 0.84, 0.58);
    const foliageSpread = clamp(options.foliageSpread, 0.32, 0.68, 0.48);
    const hasWildflowers = options.hasWildflowers !== undefined ? Boolean(options.hasWildflowers) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.75, 1.35, 1.0);

    setAppliedOptions({ season, accentColor, bladeHeight, foliageSpread, hasWildflowers, nightMode, scale: S });

    inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, season
    });

    const PALETTES = {
        spring_meadow: {
            soil: '#5E4632', moss: '#468C3B', stone: '#7C858F',
            bladeBase: '#3F913A', bladeTip: '#76C94F', clover: '#327A3E',
            petal: '#FFF4D6', pollen: '#F5B82E', mushroom: '#D9534F', stem: '#EDE0C8', glow: '#FFF08A'
        },
        autumn_golden: {
            soil: '#593F2C', moss: '#7D7A32', stone: '#7D7973',
            bladeBase: '#A87C2A', bladeTip: '#DFB145', clover: '#8C5B2B',
            petal: '#FFE6C4', pollen: '#D95C26', mushroom: '#C96A2B', stem: '#E8D5B7', glow: '#FFB84D'
        },
        frost_tundra: {
            soil: '#4B5561', moss: '#6B9994', stone: '#8996A6',
            bladeBase: '#5C8F8E', bladeTip: '#CFE8EC', clover: '#4A7578',
            petal: '#EBF7FF', pollen: '#8FD3F4', mushroom: '#6E88B5', stem: '#DCE6EE', glow: '#8FD3F4'
        },
        enchanted_glade: {
            soil: '#3D374F', moss: '#2E806E', stone: '#687085',
            bladeBase: '#277A6C', bladeTip: '#5CD6B3', clover: '#2E6678',
            petal: '#F2D6FF', pollen: '#7CFFB2', mushroom: '#A64AC9', stem: '#DDD3EB', glow: '#7CFFB2'
        }
    };
    const pal = PALETTES[season] || PALETTES.spring_meadow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rMound: foliageSpread * 0.56 * S,
        moundH: 0.11 * S,
        bladeH: bladeHeight * S,
        spread: foliageSpread * S,
        bladeW: 0.036 * S,
        hasWildflowers: hasWildflowers ? 1 : 0
    });

    const alphaTex = makeFoliageAlphaTexture('grass_tuft', {
        size: 256, seed: 41, baseColor: pal.bladeBase, tipColor: pal.bladeTip
    });

    const matSoil = makeMat('mat_tuft_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.92, metalness: 0.0, microKind: 'stone', aoBottom: 0.45, aoTop: 1.0
    });
    const matMoss = makeMat('mat_tuft_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.86, metalness: 0.0, aoBottom: 0.50, aoTop: 1.04
    });
    const matStone = makeMat('mat_tuft_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', aoBottom: 0.55, aoTop: 1.04
    });
    const matBladeBase = makeMat('mat_tuft_blade_base', 'primary_surface', {
        color: pal.bladeBase, roughness: 0.64, metalness: 0.02, aoBottom: 0.48, aoTop: 1.06
    });
    const matBladeTip = makeMat('mat_tuft_blade_tip', 'secondary_trim', {
        color: pal.bladeTip, roughness: 0.52, metalness: 0.02, aoBottom: 0.52, aoTop: 1.08
    });
    const matClover = makeMat('mat_tuft_clover', 'secondary_trim', {
        color: pal.clover, roughness: 0.36, metalness: 0.04, aoBottom: 0.60, aoTop: 1.06
    });
    const matAlphaCard = makeMat('mat_tuft_alpha_card', 'primary_surface', {
        color: '#FFFFFF', map: alphaTex, alphaTest: 0.35, side: THREE.DoubleSide, depthWrite: true,
        roughness: 0.62, metalness: 0.02, aoBottom: 0.48, aoTop: 1.04
    });
    const matPetal = makeMat('mat_tuft_petal', 'cloth_accent', {
        color: pal.petal, roughness: 0.42, metalness: 0.02, aoBottom: 0.72, aoTop: 1.06
    });
    const matPollen = makeMat('mat_tuft_pollen', 'secondary_trim', {
        color: pal.pollen, roughness: 0.34, metalness: 0.04
    });
    const matMushroomCap = makeMat('mat_tuft_mushroom_cap', 'organic_skin', {
        color: pal.mushroom, roughness: 0.32, metalness: 0.04
    });
    const matMushroomStem = makeMat('mat_tuft_mushroom_stem', 'organic_skin', {
        color: pal.stem, roughness: 0.74, metalness: 0.02
    });
    const matDewGlow = makeMat('mat_tuft_dew_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.4 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.4, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.spring_meadow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_tuft_soil) matByName.mat_tuft_soil.color.set(p.soil);
        if (matByName.mat_tuft_moss) matByName.mat_tuft_moss.color.set(p.moss);
        if (matByName.mat_tuft_stone) matByName.mat_tuft_stone.color.set(p.stone);
        if (matByName.mat_tuft_blade_base) matByName.mat_tuft_blade_base.color.set(p.bladeBase);
        if (matByName.mat_tuft_blade_tip) matByName.mat_tuft_blade_tip.color.set(p.bladeTip);
        if (matByName.mat_tuft_clover) matByName.mat_tuft_clover.color.set(p.clover);
        if (matByName.mat_tuft_alpha_card) matByName.mat_tuft_alpha_card.color.set(p.bladeTip);
        if (matByName.mat_tuft_petal) matByName.mat_tuft_petal.color.set(p.petal);
        if (matByName.mat_tuft_pollen) matByName.mat_tuft_pollen.color.set(p.pollen);
        if (matByName.mat_tuft_mushroom_cap) matByName.mat_tuft_mushroom_cap.color.set(p.mushroom);
        if (matByName.mat_tuft_mushroom_stem) matByName.mat_tuft_mushroom_stem.color.set(p.stem);
        if (matByName.mat_tuft_dew_glow) {
            matByName.mat_tuft_dew_glow.color.set(g);
            setDayEmissive(matByName.mat_tuft_dew_glow, g, 0.12);
            setNightEmissive(matByName.mat_tuft_dew_glow, g, 1.4);
        }
    });

    const moundGeo = makeSmoothBlob(L.rMound, {
        wSeg: 14, hSeg: 10, amp: 0.08, freq: 2.2, scaleX: 1.12, scaleY: L.moundH / L.rMound, scaleZ: 1.04, seed: 11
    });
    const soilMound = markNamedPart(makeMesh('tuft_soil_mound', moundGeo, matSoil));
    soilMound.position.set(0, L.moundH * 0.46, 0);
    animGroup.add(soilMound);

    const mossGeo = makeSmoothBlob(L.rMound * 0.82, {
        wSeg: 12, hSeg: 8, amp: 0.09, freq: 2.6, scaleX: 1.06, scaleY: (L.moundH * 0.72) / (L.rMound * 0.82), scaleZ: 0.98, seed: 23
    });
    const mossCushion = markNamedPart(makeMesh('tuft_moss_cushion', mossGeo, matMoss));
    mossCushion.position.set(0.02 * S, L.moundH * 0.66, -0.01 * S);
    animGroup.add(mossCushion);

    const bladeTips = [];
    const tiers = [
        { prefix: 'hero', count: 6, rMin: 0.02, rMax: 0.14, hScale: 1.0, archOut: 0.42, droop: 0.14, wScale: 1.15, mat: matBladeBase },
        { prefix: 'mid', count: 7, rMin: 0.14, rMax: 0.34, hScale: 0.78, archOut: 0.68, droop: 0.18, wScale: 1.0, mat: matBladeTip },
        { prefix: 'outer', count: 5, rMin: 0.30, rMax: 0.52, hScale: 0.52, archOut: 0.84, droop: 0.20, wScale: 0.85, mat: matBladeBase }
    ];

    let bladeIdx = 0;
    for (const tier of tiers) {
        for (let i = 0; i < tier.count; i++) {
            bladeIdx++;
            const ang = (i / tier.count) * Math.PI * 2 + (tier.prefix === 'mid' ? 0.35 : tier.prefix === 'outer' ? 0.72 : 0.12) + (rand() - 0.5) * 0.32;
            const radialFrac = tier.rMin + rand() * (tier.rMax - tier.rMin);
            const rStart = L.rMound * radialFrac;
            const bx = Math.cos(ang) * rStart;
            const bz = Math.sin(ang) * rStart;
            const h = L.bladeH * tier.hScale * (0.86 + rand() * 0.28);
            const reach = L.spread * tier.archOut * (0.78 + rand() * 0.36);
            const twist = (rand() - 0.5) * 0.24;
            const cx = Math.cos(ang + twist);
            const cz = Math.sin(ang + twist);

            const p0 = [bx, L.moundH * 0.32, bz];
            const p1 = [bx + cx * reach * 0.24, L.moundH * 0.45 + h * 0.42, bz + cz * reach * 0.24];
            const p2 = [bx + cx * reach * 0.66, L.moundH * 0.45 + h * 0.86, bz + cz * reach * 0.66];
            const p3 = [bx + cx * reach, L.moundH * 0.45 + h * (1.0 - tier.droop), bz + cz * reach];

            const w0 = L.bladeW * tier.wScale;
            const bladeGeo = makeTaperedTube(
                [p0, p1, p2, p3],
                [w0 * 0.92, w0, w0 * 0.58, w0 * 0.08],
                7, 6,
                { profile: 'ribbon', aspect: 0.26, normalHint: [cx, 0.35, cz] }
            );
            const bladeMesh = makeMesh(`grass_blade_${tier.prefix}_${i + 1}`, bladeGeo, tier.mat);
            if (tier.prefix === 'hero' && i < 3) markNamedPart(bladeMesh);
            animGroup.add(bladeMesh);

            if (tier.prefix === 'hero' && bladeTips.length < 4) {
                bladeTips.push([
                    bx + cx * reach * 0.78,
                    L.moundH * 0.45 + h * 0.92,
                    bz + cz * reach * 0.78
                ]);
            }
        }
    }

    const clumpCore = markNamedPart(makeGroundFoliageClump('tuft_alpha_clump_core', matAlphaCard, {
        blades: 5, width: L.spread * 0.86, height: L.bladeH * 0.78, tiltDeg: 18, shadow: false
    }));
    clumpCore.position.set(0, L.moundH * 0.58, 0);
    animGroup.add(clumpCore);

    const clumpSkirt = makeGroundFoliageClump('tuft_alpha_clump_skirt', matAlphaCard, {
        blades: 5, width: L.spread * 1.06, height: L.bladeH * 0.54, tiltDeg: 28, shadow: false
    });
    clumpSkirt.position.set(-0.03 * S, L.moundH * 0.48, 0.03 * S);
    clumpSkirt.rotation.y = 0.65;
    animGroup.add(clumpSkirt);

    const pebbleSpecs = [
        { name: 'tuft_pebble_hero', r: 0.088 * S, pos: [L.rMound * 0.54, L.moundH * 0.68, L.rMound * 0.34], sx: 1.28, sy: 0.76, sz: 1.05, ry: 0.45, seed: 51 },
        { name: 'tuft_pebble_mid', r: 0.056 * S, pos: [L.rMound * 0.38, L.moundH * 0.58, L.rMound * 0.58], sx: 1.15, sy: 0.72, sz: 0.94, ry: -0.72, seed: 63 },
        { name: 'tuft_pebble_rear', r: 0.064 * S, pos: [-L.rMound * 0.52, L.moundH * 0.62, -L.rMound * 0.36], sx: 1.22, sy: 0.74, sz: 1.08, ry: 1.15, seed: 77 }
    ];
    for (const pb of pebbleSpecs) {
        const rawPebble = makeSmoothBlob(pb.r, { wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.0, scaleX: pb.sx, scaleY: pb.sy, scaleZ: pb.sz, seed: pb.seed });
        const facetedPebble = bakeConvexEdgeHighlight(makeFaceted(rawPebble), 0.10, 0.35);
        const pMesh = makeMesh(pb.name, facetedPebble, matStone);
        pMesh.position.set(pb.pos[0], pb.pos[1], pb.pos[2]);
        pMesh.rotation.set(0.08, pb.ry, -0.06);
        if (pb.name === 'tuft_pebble_hero') markNamedPart(pMesh);
        animGroup.add(pMesh);
    }

    const cloverGeo = makeSmoothBlob(0.042 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 1.18, scaleY: 0.24, scaleZ: 1.02, seed: 88 });
    const cloverPositions = [
        [-L.rMound * 0.44, L.moundH * 0.88, L.rMound * 0.32, 0.25],
        [-L.rMound * 0.54, L.moundH * 0.78, L.rMound * 0.18, 1.42],
        [L.rMound * 0.22, L.moundH * 0.92, -L.rMound * 0.48, -0.68]
    ];
    for (const [ci, [cx, cy, cz, cry]] of cloverPositions.entries()) {
        const leaf = makeMesh(`tuft_clover_leaf_${ci + 1}`, cloverGeo, matClover);
        leaf.position.set(cx, cy, cz);
        leaf.rotation.set(0.18, cry, -0.12);
        animGroup.add(leaf);
    }
    cloverGeo.dispose();

    if (hasWildflowers) {
        const flowerSpecs = [
            { bx: -L.rMound * 0.32, bz: L.rMound * 0.28, dx: -0.11 * S, dz: 0.10 * S, h: L.bladeH * 0.82, rPetal: 0.032 * S },
            { bx: L.rMound * 0.26, bz: -L.rMound * 0.22, dx: 0.12 * S, dz: -0.09 * S, h: L.bladeH * 0.74, rPetal: 0.028 * S },
            { bx: -L.rMound * 0.18, bz: -L.rMound * 0.36, dx: -0.08 * S, dz: -0.11 * S, h: L.bladeH * 0.64, rPetal: 0.026 * S }
        ];
        const petalGeo = makeSmoothBlob(0.026 * S, { wSeg: 6, hSeg: 5, amp: 0.04, scaleX: 1.35, scaleY: 0.34, scaleZ: 0.86, seed: 91 });
        const pollenGeo = makeSmoothBlob(0.020 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 1.0, scaleY: 0.72, scaleZ: 1.0, seed: 95 });

        for (const [fi, fl] of flowerSpecs.entries()) {
            const topPos = [fl.bx + fl.dx, L.moundH * 0.45 + fl.h, fl.bz + fl.dz];
            const stemGeo = makeTaperedTube(
                [
                    [fl.bx, L.moundH * 0.34, fl.bz],
                    [fl.bx + fl.dx * 0.45, L.moundH * 0.45 + fl.h * 0.54, fl.bz + fl.dz * 0.45],
                    topPos
                ],
                [0.011 * S, 0.009 * S, 0.008 * S],
                6, 6, { profile: 'round' }
            );
            const stemMesh = makeMesh(`wildflower_stem_${fi + 1}`, stemGeo, matBladeBase);
            animGroup.add(stemMesh);

            const pollen = makeMesh(`wildflower_center_${fi + 1}`, pollenGeo, matPollen);
            pollen.position.set(topPos[0], topPos[1] + 0.006 * S, topPos[2]);
            if (fi === 0) markNamedPart(pollen);
            animGroup.add(pollen);

            for (let p = 0; p < 5; p++) {
                const pa = (p / 5) * Math.PI * 2 + fi * 0.4;
                const pet = makeMesh(`wildflower_${fi + 1}_petal_${p + 1}`, petalGeo, matPetal);
                pet.position.set(
                    topPos[0] + Math.cos(pa) * fl.rPetal,
                    topPos[1] + 0.002 * S,
                    topPos[2] + Math.sin(pa) * fl.rPetal
                );
                pet.rotation.set(0.14 * Math.sin(pa), -pa, -0.14 * Math.cos(pa));
                animGroup.add(pet);
            }
        }
        petalGeo.dispose();
        pollenGeo.dispose();

        const capPairs = [
            [0, 0], [0.022 * S, 0.002 * S], [0.052 * S, 0.008 * S],
            [0.048 * S, 0.026 * S], [0.030 * S, 0.044 * S], [0, 0.050 * S]
        ];
        const capGeo = makeLatheProfile(capPairs, 12, [1, 1, 1], 32);
        const mushroomSpecs = [
            { x: L.rMound * 0.30, z: L.rMound * 0.16, h: 0.105 * S, tilt: 0.16, sc: 1.0 },
            { x: L.rMound * 0.16, z: L.rMound * 0.30, h: 0.072 * S, tilt: -0.18, sc: 0.72 }
        ];
        for (const [mi, ms] of mushroomSpecs.entries()) {
            const mStemGeo = makeTaperedTube(
                [
                    [ms.x, L.moundH * 0.42, ms.z],
                    [ms.x + ms.tilt * 0.04 * S, L.moundH * 0.48 + ms.h * 0.55, ms.z + 0.01 * S],
                    [ms.x + ms.tilt * 0.07 * S, L.moundH * 0.48 + ms.h, ms.z + 0.015 * S]
                ],
                [0.016 * S * ms.sc, 0.013 * S * ms.sc, 0.011 * S * ms.sc],
                5, 7, { profile: 'round' }
            );
            const mStem = makeMesh(`tuft_mushroom_stem_${mi + 1}`, mStemGeo, matMushroomStem);
            const mCap = makeMesh(`tuft_mushroom_cap_${mi + 1}`, capGeo, matMushroomCap);
            mCap.position.set(ms.x + ms.tilt * 0.07 * S, L.moundH * 0.48 + ms.h - 0.008 * S, ms.z + 0.015 * S);
            mCap.scale.setScalar(ms.sc);
            mCap.rotation.set(0.08, mi * 1.1, -ms.tilt * 0.6);
            if (mi === 0) markNamedPart(mCap);
            animGroup.add(mStem, mCap);
        }
        capGeo.dispose();

        const dewGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.0, scaleY: 1.18, scaleZ: 1.0, seed: 109 });
        for (const [di, tip] of bladeTips.entries()) {
            const dew = makeMesh(`tuft_dewdrop_${di + 1}`, dewGeo, matDewGlow, false);
            dew.position.set(tip[0], tip[1], tip[2]);
            if (di === 0) markNamedPart(dew);
            animGroup.add(dew);
        }
        dewGeo.dispose();
    }

    addSocket('tile_center', animGroup, [0, 0, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('top_stack', animGroup, [0, L.moundH * 0.90, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_grass_tuft_main', type: 'box', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}