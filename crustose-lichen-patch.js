// Asset: crustose_lichen_patch | Pack: nature | OpenPoly3D V1.0 Recipe
// Description: A detailed, layered, weathered crustose lichen colony expanding across an organic forest rock slab.
// Compatible with Three.js r187+ (WebGL2 & WebGPU-safe) under standalone micro-kernel execution.

export const meta = {
    id: 'crustose_lichen_patch',
    name: 'Crustose Lichen Patch',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.8, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['ground_scatter', 'bioluminescence_nodes', 'climbable_friction'],
    sceneTags: ['nature', 'foliage', 'lichen', 'moss', 'stone', 'ground_scatter', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'forest_mint', options: ['forest_mint', 'alpine_yellow', 'neon_biolume'] },
        growthStage: { type: 'number', group: 'proportion', default: 1.0, min: 0.4, max: 1.5, step: 0.1 },
        patchDensity: { type: 'number', group: 'proportion', default: 5.0, min: 3.0, max: 8.0, step: 1.0 },
        hasSporeCups: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Forest Mint Colony', values: { colorway: 'forest_mint', growthStage: 1.0, patchDensity: 5.0, hasSporeCups: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Sprout', values: { colorway: 'forest_mint', growthStage: 0.4, patchDensity: 3.0, hasSporeCups: false, nightMode: false, scale: 0.8 } },
        grand_max: { label: 'Ancient Overgrowth', values: { colorway: 'alpine_yellow', growthStage: 1.5, patchDensity: 8.0, hasSporeCups: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Bioluminescent Cave Patch', values: { colorway: 'neon_biolume', growthStage: 1.1, patchDensity: 6.0, hasSporeCups: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Faded Dry Alpine', values: { colorway: 'alpine_yellow', growthStage: 0.9, patchDensity: 4.0, hasSporeCups: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['stylized_rock_boulder', 'mystic_forest_mushroom', 'decaying_wood_log', 'ancient_whispering_tree'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeRoundedBox, makeSmoothBlob, makeImplicitBlob,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['forest_mint', 'alpine_yellow', 'neon_biolume'], 'forest_mint');
    const growthStage = clamp(options.growthStage, 0.4, 1.5, 1.0);
    const patchDensity = clamp(options.patchDensity, 3.0, 8.0, 5.0);
    const hasSporeCups = options.hasSporeCups !== undefined ? Boolean(options.hasSporeCups) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.2, 1.0);

    setAppliedOptions({ colorway, growthStage, patchDensity, hasSporeCups, nightMode, scale: S });

    // Color palettes designed matching the 60-30-10 rule and vinyl_chibi standards
    const PALETTES = {
        forest_mint: { rock: '#5C626A', primaryLichen: '#78A880', outerRim: '#BDD99A', sporeCenter: '#CC7752', glow: '#67E287' },
        alpine_yellow: { rock: '#544A40', primaryLichen: '#D9AD52', outerRim: '#F2DF80', sporeCenter: '#8C4320', glow: '#FFD147' },
        neon_biolume: { rock: '#2B2F3D', primaryLichen: '#267B80', outerRim: '#39CED6', sporeCenter: '#FF3B6B', glow: '#39CED6' }
    };
    const pal = PALETTES[colorway] || PALETTES.forest_mint;
    const glowHex = resolveHex(options.accentColor, pal.glow);

    const L = strictLayout({
        S,
        rockW: 1.25 * S, rockH: 0.32 * S, rockD: 1.15 * S,
        lichenSpread: 0.46 * growthStage * S,
        sporeCount: Math.floor(patchDensity * 2)
    });

    // Material definitions utilizing the 5-Tier Roughness Ladder and micro-textures
    const matRock = makeMat('mat_lichen_rock', 'stone_mineral', {
        color: pal.rock,
        roughness: 0.88,
        metalness: 0.05,
        microTexture: true,
        microKind: 'stone'
    });

    const matLichenBase = makeMat('mat_lichen_base', 'primary_surface', {
        color: pal.primaryLichen,
        roughness: 0.82,
        metalness: 0.02,
        microTexture: true,
        microKind: 'bark' // gives an excellent biological crustose micro-relief
    });

    const matLichenRim = makeMat('mat_lichen_rim', 'secondary_trim', {
        color: pal.outerRim,
        roughness: 0.78,
        metalness: 0.02
    });

    const matSporeCup = makeMat('mat_lichen_spore', 'organic_skin', {
        color: pal.sporeCenter,
        roughness: 0.65,
        metalness: 0.04
    });

    const matBiolume = makeMat('mat_lichen_glow', 'emissive_core', {
        color: glowHex,
        roughness: 0.40,
        metalness: 0.02,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.65 : 0.15,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.forest_mint;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_lichen_rock) matByName.mat_lichen_rock.color.set(p.rock);
        if (matByName.mat_lichen_base) matByName.mat_lichen_base.color.set(p.primaryLichen);
        if (matByName.mat_lichen_rim) matByName.mat_lichen_rim.color.set(p.outerRim);
        if (matByName.mat_lichen_spore) matByName.mat_lichen_spore.color.set(p.sporeCenter);
        if (matByName.mat_lichen_glow) {
            matByName.mat_lichen_glow.color.set(g);
            setDayEmissive(matByName.mat_lichen_glow, g, 0.15);
            setNightEmissive(matByName.mat_lichen_glow, g, 1.65);
        }
    });

    // --- Build Base Host Rock (Diorama Plinth style, organic and heavily rounded) ---
    const rockGeo = makeImplicitBlob([
        { op: 'add', type: 'muscle_bundle', a: [-0.35 * L.S, 0, -0.15 * L.S], b: [0.4 * L.S, 0.05 * L.S, 0.2 * L.S], r: 0.38 * L.S, blend: 0.25 },
        { op: 'add', type: 'muscle_bundle', a: [0.1 * L.S, -0.05 * L.S, -0.3 * L.S], b: [-0.4 * L.S, -0.02 * L.S, 0.25 * L.S], r: 0.34 * L.S, blend: 0.28 },
        { op: 'sub', pos: [0.55 * L.S, 0.38 * L.S, 0.45 * L.S], r: 0.22 * L.S } // adds organic chipped/weathered chunk to the side
    ], { resolution: 24, blend: 0.25, noiseAmp: 0.02, seed: 42 });

    const hostRock = markNamedPart(makeMesh('base_rock_slab', rockGeo, matRock));
    hostRock.position.set(0, L.rockH * 0.5, 0);
    animGroup.add(hostRock);

    // --- Create Crustose Lichen Lobes & Expansion Rims (Layered concentric blobs) ---
    // Generate organic spreading patches based on seed/density configurations
    const patchGroup = K.makeGroup('lichen_patches_group');
    animGroup.add(patchGroup);

    const baseCount = Math.min(8, Math.max(3, Math.floor(patchDensity)));
    for (let i = 0; i < baseCount; i++) {
        const seedValue = 100 + i * 15;
        const radius = L.lichenSpread * (0.65 + rand() * 0.4);
        
        // Slightly offset positions around the top surface of the host rock slab
        const rx = (rand() - 0.5) * L.rockW * 0.46;
        const rz = (rand() - 0.5) * L.rockD * 0.46;
        const ry = L.rockH * 0.46 + (rand() * 0.025 * L.S); // prevent z-fighting by giving minor step elevations

        // Base green/yellow mossy core
        const lichenBaseGeo = makeSmoothBlob(radius, {
            wSeg: 12,
            hSeg: 10,
            amp: 0.18 * L.S,
            scaleX: 1.15,
            scaleY: 0.12, // thin flattened crustose shape
            scaleZ: 1.0,
            seed: seedValue
        });

        const patchBase = makeMesh(`lichen_patch_base_${i}`, lichenBaseGeo, matLichenBase);
        patchBase.position.set(rx, ry, rz);
        patchGroup.add(patchBase);

        // Lichen Growth Outer Margin (slightly larger, sitting beneath the core to form the bright growth border ring)
        const marginGeo = makeSmoothBlob(radius * 1.14, {
            wSeg: 12,
            hSeg: 10,
            amp: 0.12 * L.S,
            scaleX: 1.18,
            scaleY: 0.05, // extremely flat bottom layer margin
            scaleZ: 1.04,
            seed: seedValue + 5
        });

        const patchRim = makeMesh(`lichen_patch_rim_${i}`, marginGeo, matLichenRim);
        patchRim.position.set(rx, ry - 0.006 * L.S, rz);
        patchGroup.add(patchRim);

        // --- Add Spore Cups (Apothecia) & Bioluminescent Dots ---
        if (hasSporeCups && i < 4) {
            for (let c = 0; c < 3; c++) {
                const cupRadius = 0.05 * (0.85 + rand() * 0.4) * L.S;
                const theta = rand() * Math.PI * 2;
                const dist = rand() * radius * 0.55;
                const cx = rx + Math.cos(theta) * dist;
                const cz = rz + Math.sin(theta) * dist;
                const cy = ry + 0.015 * L.S;

                // Spore cup outer wall (concentric rim)
                const cupWallGeo = makeSmoothBlob(cupRadius, {
                    wSeg: 6,
                    hSeg: 6,
                    amp: 0.05,
                    scaleX: 1.0,
                    scaleY: 0.8,
                    scaleZ: 1.0,
                    seed: seedValue + c
                });
                const cupWall = makeMesh(`spore_cup_wall_${i}_${c}`, cupWallGeo, matLichenBase);
                cupWall.position.set(cx, cy, cz);
                patchGroup.add(cupWall);

                // Spore center/discs (emissive center if nightMode is enabled or regular spore paint)
                const innerDiscGeo = makeSmoothBlob(cupRadius * 0.72, { wSeg: 6, hSeg: 4, scaleY: 0.3 });
                const matDisc = (colorway === 'neon_biolume' || nightMode) ? matBiolume : matSporeCup;
                const cupDisc = makeMesh(`spore_cup_disc_${i}_${c}`, innerDiscGeo, matDisc);
                cupDisc.position.set(cx, cy + 0.006 * L.S, cz);
                patchGroup.add(cupDisc);
            }
        }
    }

    // --- Decorative Extra: Scattered Tiny Biolume Spore Specks on the side ---
    if (colorway === 'neon_biolume') {
        const speckGeo = makeSmoothBlob(0.012 * L.S, { wSeg: 4, hSeg: 4 });
        for (let j = 0; j < 6; j++) {
            const sx = (rand() - 0.5) * L.rockW * 0.65;
            const sz = (rand() - 0.5) * L.rockD * 0.65;
            const sy = L.rockH * 0.45 + (rand() * 0.04);
            const speck = makeMesh(`biolume_speck_${j}`, speckGeo, matBiolume);
            speck.position.set(sx, sy, sz);
            patchGroup.add(speck);
        }
    }

    // --- Sockets, Colliders, & Metadata ---
    addSocket('front_entry', animGroup, [0, L.rockH + 0.015 * L.S, 0.45 * L.S], [0, 0, 0], { accepts: ['character_npc'] });
    addSocket('roof_mount', animGroup, [0, L.rockH + 0.02 * L.S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addAutoCollider(animGroup, { name: 'col_lichen_patch_main', type: 'box', parentNode: animGroup, layer: 'terrain' });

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