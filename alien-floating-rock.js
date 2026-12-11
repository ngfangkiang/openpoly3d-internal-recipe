// Asset: alien_floating_rock | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
// Levitating porous alien basalt island over a cratered resonance plinth with orbiting shards,
// bioluminescent crystals, anti-gravity core, and optional xenotech monolith arch + alien flora.

export const meta = {
    id: 'alien_floating_rock',
    name: 'Alien Floating Rock',
    pack: 'alien_exoplanet',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.4, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['levitating_landmark', 'night_bioluminescence', 'equippable_sockets'],
    sceneTags: ['alien', 'floating_rock', 'exoplanet', 'crystal', 'nature', 'sci_fi', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'nebula_basalt', options: ['nebula_basalt', 'emerald_xenolith', 'crimson_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        hoverHeight: { type: 'number', group: 'proportion', default: 0.75, min: 0.45, max: 1.15, step: 0.1 },
        shardCount: { type: 'number', group: 'structure', default: 4, min: 0, max: 6, step: 1 },
        hasAlienFloraAndArch: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Nebula Basalt Spire',
            values: { colorway: 'nebula_basalt', accentColor: '', hoverHeight: 0.75, shardCount: 4, hasAlienFloraAndArch: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Low Bare Monolith',
            values: { colorway: 'nebula_basalt', accentColor: '', hoverHeight: 0.45, shardCount: 0, hasAlienFloraAndArch: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Grand Xenolith Sanctuary',
            values: { colorway: 'emerald_xenolith', accentColor: '', hoverHeight: 1.15, shardCount: 6, hasAlienFloraAndArch: true, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Bioluminescent Eclipse',
            values: { colorway: 'crimson_obsidian', accentColor: '#00E5FF', hoverHeight: 0.85, shardCount: 5, hasAlienFloraAndArch: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Orbiting Shard Outcrop',
            values: { colorway: 'emerald_xenolith', accentColor: '#FF3B6B', hoverHeight: 0.65, shardCount: 3, hasAlienFloraAndArch: false, nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['alien_crystal_cluster', 'exoplanet_bioluminescent_tree', 'alien_monolith_arch', 'exoplanet_hover_beacon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        mountPivotAtLocal, makeMat, makeMesh, makeRoundedBox, makeRecessedPanel,
        makeSmoothBlob, makeLatheProfile, makeTaperedTube, makeImplicitBlob,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        drawCivilizationMotif, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, inferWorldTerrainRoleProfile,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['nebula_basalt', 'emerald_xenolith', 'crimson_obsidian'], 'nebula_basalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const hoverHeight = clamp(options.hoverHeight, 0.45, 1.15, 0.75);
    const shardCount = clampInt(options.shardCount, 0, 6, 4);
    const hasAlienFloraAndArch = options.hasAlienFloraAndArch !== undefined ? Boolean(options.hasAlienFloraAndArch) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, hoverHeight, shardCount, hasAlienFloraAndArch, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        nebula_basalt: { rock: '#48455E', strata: '#6B6788', moss: '#3BA58A', metal: '#C69D59', crystal: '#6AE4FF', glow: '#00E5FF', flora: '#9B5DE5' },
        emerald_xenolith: { rock: '#3B4B4A', strata: '#5D7470', moss: '#64C768', metal: '#D4A24C', crystal: '#80FFDB', glow: '#38F2A5', flora: '#FF9E2C' },
        crimson_obsidian: { rock: '#3D3542', strata: '#634957', moss: '#B84A62', metal: '#B8C4D0', crystal: '#FF75A0', glow: '#FF3B6B', flora: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.nebula_basalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const plinthH = 0.28 * S;
    const rPlinth = 1.48 * S;
    const rIsland = 1.18 * S;
    const islandH = 1.56 * S;
    const hoverY = plinthH + hoverHeight * S + islandH * 0.52;

    const L = strictLayout({
        S,
        plinthH,
        rPlinth,
        rWell: 0.76 * S,
        rIsland,
        islandH,
        hoverY,
        plateauTopY: 0.56 * S,
        bellyBotY: -0.92 * S,
        rCore: 0.22 * S,
        coreH: 0.56 * S,
        rOrbit: 1.72 * S,
        shardCount,
        hasAlienFloraAndArch
    });

    const matRock = makeMat('mat_alien_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.89, metalness: 0.04, weathering: roleProfile.weatheringPreset || 'subtle', aoMode: 'cool'
    });
    const matStrata = makeMat('mat_alien_strata', 'secondary_trim', {
        color: pal.strata, roughness: 0.80, metalness: 0.08, microKind: 'stone', weathering: 'subtle'
    });
    const matMoss = makeMat('mat_alien_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.46, metalness: 0.03, aoMode: 'warm'
    });
    const matFlora = makeMat('mat_alien_flora', 'cloth_accent', {
        color: pal.flora, roughness: 0.42, metalness: 0.04, aoMode: 'warm'
    });
    const matMetal = makeMat('mat_alien_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCrystal = makeMat('mat_alien_crystal', 'glass_clear', {
        color: pal.crystal, roughness: 0.12, metalness: 0.18, clearcoat: 0.65, clearcoatRoughness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.42 : 0.14,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.14, nightEmissive: glowHex, nightEmissiveIntensity: 0.42, nightUseAccent: true
    });
    const matCore = makeMat('mat_antigrav_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.72,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.72, nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 0.85, pulseAmpRange: [0.68, 1.24] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.nebula_basalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_alien_rock) matByName.mat_alien_rock.color.set(p.rock);
        if (matByName.mat_alien_strata) matByName.mat_alien_strata.color.set(p.strata);
        if (matByName.mat_alien_moss) matByName.mat_alien_moss.color.set(p.moss);
        if (matByName.mat_alien_flora) matByName.mat_alien_flora.color.set(p.flora);
        if (matByName.mat_alien_metal) matByName.mat_alien_metal.color.set(p.metal);
        if (matByName.mat_alien_crystal) {
            matByName.mat_alien_crystal.color.set(p.crystal);
            setDayEmissive(matByName.mat_alien_crystal, g, 0.14);
            setNightEmissive(matByName.mat_alien_crystal, g, 0.42);
        }
        if (matByName.mat_antigrav_core) {
            matByName.mat_antigrav_core.color.set(g);
            setDayEmissive(matByName.mat_antigrav_core, g, 0.72);
            setNightEmissive(matByName.mat_antigrav_core, g, 1.55);
        }
    });

    const markFloat = (mesh) => {
        mesh.userData.allowFloat = true;
        return mesh;
    };

    // ---- 1. Grounded Exoplanet Crater Plinth & Resonance Well (animGroup, y >= 0) ----
    const plinthProfile = [
        [0, 0],
        [L.rPlinth * 1.02, 0],
        [L.rPlinth * 0.96, L.plinthH * 0.48],
        [L.rPlinth * 0.82, L.plinthH * 0.56],
        [L.rPlinth * 0.76, L.plinthH],
        [L.rWell * 1.04, L.plinthH],
        [L.rWell * 0.96, L.plinthH * 0.72],
        [0, L.plinthH * 0.72]
    ];
    const plinthGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile(plinthProfile, lodSeg(14, 10))), 0.14);
    const craterPlinth = markNamedPart(makeMesh('alien_crater_plinth', plinthGeo, matRock));
    animGroup.add(craterPlinth);

    const wellDiscProfile = [
        [0, 0],
        [L.rWell * 0.92, 0],
        [L.rWell * 0.88, 0.045 * S],
        [0, 0.045 * S]
    ];
    const wellDisc = markNamedPart(makeMesh('alien_resonance_disc', makeLatheProfile(wellDiscProfile, lodSeg(16, 12)), matStrata));
    wellDisc.position.set(0, L.plinthH * 0.71, 0);
    animGroup.add(wellDisc);

    const wellGlyphMat = makeCanvasDecal('mat_alien_well_glyph', (ctx2d, w, h) => {
        drawCivilizationMotif(ctx2d, w, h, 'cyber_hex', { bgColor: pal.rock, primaryColor: glowHex, accentColor: pal.metal });
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.36, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.lineWidth = 5;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.5, w * 0.22, 0, Math.PI * 2);
        ctx2d.stroke();
    }, {
        width: 512, height: 512, clipCircle: true, roughness: 0.26, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('alien_well_rune_decal', wellDisc, wellGlyphMat, [L.rWell * 1.48, L.rWell * 1.48], {
        face: '+y', shape: 'circle', surfaceOffset: 0.006 * S, parent: animGroup
    });

    const rimBoulderGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.24 * S, {
        wSeg: 9, hSeg: 7, amp: 0.16, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.05, seed: 11
    })), 0.12);
    for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2 + 0.42;
        const rPos = L.rPlinth * 0.74;
        const b = makeMesh(`crater_rim_boulder_${i + 1}`, rimBoulderGeo, i % 2 === 0 ? matStrata : matRock);
        b.position.set(Math.cos(ang) * rPos, L.plinthH * 0.76, Math.sin(ang) * rPos);
        b.rotation.set((rand() - 0.5) * 0.14, ang + 0.5, (rand() - 0.5) * 0.14);
        b.scale.setScalar(0.82 + (i % 3) * 0.16);
        animGroup.add(b);
    }
    rimBoulderGeo.dispose();

    const pylonShaftGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.48 * S, 0.18 * S, 0.025 * S, 2, 2.4, 0.74), 0.12);
    const pylonCollarGeo = makeRoundedBox(0.21 * S, 0.07 * S, 0.23 * S, 0.018 * S, 1, 2.5);
    const pylonTipGeo = makeFaceted(makeLatheProfile([[0, 0], [0.065 * S, 0.04 * S], [0, 0.16 * S]], 6));
    for (let i = 0; i < 3; i++) {
        const ang = (i / 3) * Math.PI * 2 + Math.PI / 6;
        const rPylon = L.rPlinth * 0.66;
        const px = Math.cos(ang) * rPylon;
        const pz = Math.sin(ang) * rPylon;
        const pylon = markNamedPart(makeMesh(`tether_pylon_${i + 1}`, pylonShaftGeo, matStrata));
        pylon.position.set(px, L.plinthH + 0.16 * S, pz);
        pylon.rotation.set(0, -ang + Math.PI * 0.5, 0);
        pylon.rotateX(-0.22);
        const collar = makeMesh(`tether_pylon_collar_${i + 1}`, pylonCollarGeo, matMetal);
        collar.position.set(px, L.plinthH + 0.06 * S, pz);
        collar.rotation.y = -ang + Math.PI * 0.5;
        const tip = makeMesh(`tether_pylon_tip_${i + 1}`, pylonTipGeo, matCore, false);
        tip.position.set(px - Math.cos(ang) * 0.055 * S, L.plinthH + 0.36 * S, pz - Math.sin(ang) * 0.055 * S);
        tip.rotation.set(0, -ang + Math.PI * 0.5, 0);
        tip.rotateX(-0.22);
        animGroup.add(pylon, collar, tip);
    }
    pylonShaftGeo.dispose(); pylonCollarGeo.dispose(); pylonTipGeo.dispose();

    // ---- 2. Levitating Main Rock Island (float_pivot -> core_pivot & ring_outer_pivot) ----
    const floatPivot = mountPivotAtLocal('float_pivot', animGroup, [0, L.hoverY, 0], {
        role: 'levitate_bob',
        kind: 'prismatic_slide',
        axes: ['y'],
        limitsMeters: { y: [-0.08 * S, 0.08 * S] },
        idleMotion: { bobAmpMeters: 0.065 * S, bobHz: 0.55 }
    });

    const islandGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
        { op: 'add', pos: [0, 0.18 * S, 0], rx: L.rIsland * 0.96, ry: 0.44 * S, rz: L.rIsland * 0.90 },
        { op: 'add', pos: [0.22 * S, 0.24 * S, 0.16 * S], rx: L.rIsland * 0.62, ry: 0.38 * S, rz: L.rIsland * 0.56 },
        { op: 'add', pos: [-0.24 * S, 0.20 * S, -0.18 * S], rx: L.rIsland * 0.58, ry: 0.34 * S, rz: L.rIsland * 0.58 },
        { op: 'add', a: [0, 0.08 * S, 0], b: [0.06 * S, -0.82 * S, -0.04 * S], r: [0.68 * S, 0.16 * S] },
        { op: 'add', a: [-0.36 * S, -0.02 * S, 0.18 * S], b: [-0.28 * S, -0.58 * S, 0.12 * S], r: [0.34 * S, 0.10 * S] },
        { op: 'add', a: [0.38 * S, -0.04 * S, -0.22 * S], b: [0.26 * S, -0.62 * S, -0.16 * S], r: [0.32 * S, 0.10 * S] },
        { op: 'sub', pos: [0.74 * S, -0.16 * S, 0.56 * S], r: 0.36 * S },
        { op: 'sub', pos: [-0.72 * S, -0.12 * S, -0.52 * S], r: 0.34 * S },
        { op: 'sub', pos: [0, -0.78 * S, 0.28 * S], r: 0.24 * S }
    ], { resolution: 22, blend: 0.20 * S, noiseAmp: 0.042 * S, noiseFreq: 2.3, seed: 42 })), 0.16);
    const islandMesh = markNamedPart(markFloat(makeMesh('floating_rock_island', islandGeo, matRock)));
    floatPivot.add(islandMesh);

    const strataShelfGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.46 * S, {
        wSeg: 10, hSeg: 7, amp: 0.14, scaleX: 1.55, scaleY: 0.42, scaleZ: 1.22, seed: 19
    })), 0.14);
    for (const [si, sx, sy, sz, ry, sc] of [
        [1, 0.52 * S, 0.08 * S, 0.42 * S, 0.45, 0.88],
        [2, -0.56 * S, -0.04 * S, -0.36 * S, -0.82, 0.82]
    ]) {
        const shelf = markFloat(makeMesh(`rock_strata_shelf_${si}`, strataShelfGeo, matStrata));
        shelf.position.set(sx, sy, sz);
        shelf.rotation.y = ry;
        shelf.scale.setScalar(sc);
        floatPivot.add(shelf);
    }
    strataShelfGeo.dispose();

    const spireGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [0.16 * S, 0.04 * S], [0.11 * S, -0.26 * S], [0.05 * S, -0.50 * S], [0, -0.62 * S]
    ], 7)), 0.12);
    for (const [ui, ux, uy, uz, sc, tilt] of [
        [1, -0.44 * S, -0.32 * S, 0.24 * S, 0.92, 0.12],
        [2, 0.46 * S, -0.28 * S, -0.22 * S, 0.84, -0.14],
        [3, 0.04 * S, -0.46 * S, 0.34 * S, 0.72, 0.08]
    ]) {
        const sp = markFloat(makeMesh(`under_stalactite_${ui}`, spireGeo, ui === 2 ? matStrata : matRock));
        sp.position.set(ux, uy, uz);
        sp.rotation.set(tilt, ui * 1.4, -tilt * 0.7);
        sp.scale.setScalar(sc);
        floatPivot.add(sp);
    }
    spireGeo.dispose();

    // Plush vinyl alien moss cushions & stepping stones on plateau top
    const mossGeo = makeSmoothBlob(0.54 * S, { wSeg: 12, hSeg: 9, amp: 0.10, scaleX: 1.32, scaleY: 0.38, scaleZ: 1.18, seed: 7 });
    for (const [mi, mx, my, mz, sc, ry] of [
        [1, 0.16 * S, 0.44 * S, 0.12 * S, 1.05, 0.3],
        [2, -0.38 * S, 0.41 * S, -0.18 * S, 0.86, 1.5],
        [3, 0.34 * S, 0.38 * S, -0.36 * S, 0.74, -0.9]
    ]) {
        const m = markFloat(makeMesh(`alien_moss_cap_${mi}`, mossGeo, matMoss));
        m.position.set(mx, my, mz);
        m.rotation.y = ry;
        m.scale.setScalar(sc);
        floatPivot.add(m);
    }
    mossGeo.dispose();

    const stepGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.36 * S, 0.10 * S, 0.28 * S, 0.03 * S, 2, 2.35), 0.10);
    for (const [sti, stx, stz, stry] of [[1, 0.10 * S, 0.46 * S, 0.18], [2, -0.20 * S, 0.24 * S, -0.34]]) {
        const st = markFloat(makeMesh(`plateau_stone_${sti}`, stepGeo, matStrata));
        st.position.set(stx, 0.53 * S, stz);
        st.rotation.y = stry;
        floatPivot.add(st);
    }
    stepGeo.dispose();

    // ---- 3. Anti-Gravity Energy Core Assembly (core_pivot under float_pivot) ----
    const corePivot = mountPivotAtLocal('core_pivot', floatPivot, [0, L.bellyBotY + 0.16 * S, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 16, spinAxis: 'y' }
    });

    const coreCrystalGeo = makeFaceted(makeLatheProfile([
        [0, -L.coreH * 0.56],
        [L.rCore * 0.72, -L.coreH * 0.18],
        [L.rCore, 0.02 * S],
        [L.rCore * 0.62, L.coreH * 0.36],
        [0, L.coreH * 0.48]
    ], 6));
    const coreMesh = markNamedPart(markFloat(makeMesh('antigrav_core_crystal', coreCrystalGeo, matCore, false)));
    corePivot.add(coreMesh);

    const ringPts = [];
    for (let k = 0; k < 16; k++) {
        const a = (k / 16) * Math.PI * 2;
        ringPts.push([Math.cos(a) * L.rCore * 1.48, 0.04 * S, Math.sin(a) * L.rCore * 1.48]);
    }
    const coreRing = markNamedPart(markFloat(makeMesh('antigrav_containment_ring', makeTaperedTube(ringPts, 0.034 * S, 20, 8, { closed: true, profile: 'rect', aspect: 1.25 }), matMetal)));
    corePivot.add(coreRing);

    const lugGeo = makeRoundedBox(0.08 * S, 0.14 * S, 0.10 * S, 0.016 * S, 1, 2.5);
    for (let k = 0; k < 4; k++) {
        const a = (k / 4) * Math.PI * 2 + Math.PI * 0.25;
        const lug = markFloat(makeMesh(`antigrav_clamp_lug_${k + 1}`, lugGeo, matMetal));
        lug.position.set(Math.cos(a) * L.rCore * 1.44, 0.10 * S, Math.sin(a) * L.rCore * 1.44);
        lug.rotation.y = -a;
        corePivot.add(lug);
    }
    lugGeo.dispose();

    // ---- 4. Bioluminescent Crystal Clusters (Front-Right & Back-Left for 360° polish) ----
    const crystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, 0], [0.11 * S, 0.03 * S], [0.13 * S, 0.42 * S], [0.06 * S, 0.68 * S], [0, 0.78 * S]
    ], 6)), 0.14);
    const crystalCollarGeo = makeFaceted(makeSmoothBlob(0.18 * S, { wSeg: 8, hSeg: 6, amp: 0.12, scaleX: 1.3, scaleY: 0.55, scaleZ: 1.2, seed: 31 }));
    const crystalSpecs = [
        [1, 0.68 * S, 0.34 * S, 0.36 * S, 1.05, 0.18, 0.4, -0.24, true],
        [2, 0.80 * S, 0.28 * S, 0.18 * S, 0.74, 0.32, 1.2, -0.36, false],
        [3, 0.56 * S, 0.38 * S, 0.50 * S, 0.62, -0.14, 2.1, -0.22, false],
        [4, -0.64 * S, 0.32 * S, -0.44 * S, 0.88, -0.22, -0.6, 0.28, true],
        [5, -0.76 * S, 0.26 * S, -0.26 * S, 0.64, -0.30, 0.8, 0.36, false],
        [6, -0.48 * S, 0.36 * S, -0.58 * S, 0.56, 0.16, 1.9, 0.20, false]
    ];
    for (const [ci, cx, cy, cz, sc, rx, ry, rz, isHero] of crystalSpecs) {
        const cr = markFloat(makeMesh(`alien_crystal_${ci}`, crystalGeo, isHero ? matCrystal : matCore, false));
        cr.position.set(cx, cy, cz);
        cr.rotation.set(rx, ry, rz);
        cr.scale.setScalar(sc);
        floatPivot.add(cr);
        if (isHero) {
            const col = markFloat(makeMesh(`crystal_socket_collar_${ci}`, crystalCollarGeo, matStrata));
            col.position.set(cx, cy + 0.04 * S, cz);
            floatPivot.add(col);
        }
    }
    crystalGeo.dispose(); crystalCollarGeo.dispose();

    // ---- 5. Hero Asymmetric Alien Monolith Arch & Bioluminescent Flora ----
    if (hasAlienFloraAndArch) {
        const archPts = [
            [-0.64 * S, 0.36 * S, 0.30 * S],
            [-0.70 * S, 0.96 * S, 0.20 * S],
            [-0.46 * S, 1.44 * S, -0.02 * S],
            [-0.14 * S, 1.38 * S, -0.28 * S],
            [0.02 * S, 0.88 * S, -0.48 * S],
            [0.06 * S, 0.34 * S, -0.52 * S]
        ];
        const archGeo = bakeConvexEdgeHighlight(makeFaceted(makeTaperedTube(
            archPts,
            [0.18 * S, 0.16 * S, 0.14 * S, 0.13 * S, 0.15 * S, 0.17 * S],
            18, 6, { profile: 'rect', aspect: 1.18, capEnds: true }
        )), 0.14);
        const archMesh = markNamedPart(markFloat(makeMesh('alien_monolith_arch', archGeo, matStrata)));
        floatPivot.add(archMesh);

        const bandGeo = makeRoundedBox(0.32 * S, 0.10 * S, 0.34 * S, 0.02 * S, 1, 2.5);
        for (const [bi, bx, by, bz, rz] of [
            [1, -0.68 * S, 0.78 * S, 0.24 * S, -0.10],
            [2, 0.04 * S, 0.76 * S, -0.50 * S, 0.08]
        ]) {
            const band = markFloat(makeMesh(`arch_metal_band_${bi}`, bandGeo, matMetal));
            band.position.set(bx, by, bz);
            band.rotation.z = rz;
            floatPivot.add(band);
        }
        bandGeo.dispose();

        const tabletHost = markNamedPart(markFloat(makeMesh('arch_rune_tablet', makeRecessedPanel(0.28 * S, 0.34 * S, 0.12 * S, 0.04 * S, 0.05 * S, 0.014 * S), matMetal)));
        tabletHost.position.set(-0.62 * S, 0.72 * S, 0.42 * S);
        tabletHost.rotation.y = -0.24;
        floatPivot.add(tabletHost);

        const tabletDecalMat = makeCanvasDecal('mat_arch_tablet_glyph', (ctx2d, w, h) => {
            drawCivilizationMotif(ctx2d, w, h, 'cyber_neon_grid', { bgColor: pal.rock, primaryColor: glowHex, accentColor: pal.flora });
        }, {
            width: 256, height: 256, roughness: 0.24, metalness: 0.14,
            emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.40,
            dayEmissive: glowHex, dayEmissiveIntensity: 0.40, nightEmissive: glowHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
        });
        mountSurfaceDecal('arch_tablet_decal', tabletHost, tabletDecalMat, [0.18 * S, 0.24 * S], {
            face: '+z', insideRecess: true, surfaceOffset: 0.005 * S, parent: floatPivot
        });

        // 3 Bioluminescent Alien Mushroom Pods on +X/-Z shoulder
        const capGeo = makeLatheProfile([
            [0, 0], [0.16 * S, 0.02 * S], [0.22 * S, 0.08 * S], [0.18 * S, 0.17 * S], [0.08 * S, 0.22 * S], [0, 0.23 * S]
        ], lodSeg(12, 8));
        const gillGeo = makeLatheProfile([
            [0, -0.01 * S], [0.15 * S, 0], [0.14 * S, 0.03 * S], [0, 0.03 * S]
        ], lodSeg(10, 8));
        const podSpecs = [
            [1, 0.38 * S, 0.44 * S, -0.26 * S, 0.34 * S, 1.0, 0.12],
            [2, 0.56 * S, 0.40 * S, -0.14 * S, 0.24 * S, 0.74, -0.18],
            [3, 0.28 * S, 0.42 * S, -0.44 * S, 0.22 * S, 0.66, 0.22]
        ];
        for (const [pi, px, py, pz, stemH, sc, lean] of podSpecs) {
            const stemPts = [
                [px, py - 0.06 * S, pz],
                [px + lean * 0.22 * S, py + stemH * 0.5, pz + lean * 0.12 * S],
                [px + lean * 0.32 * S, py + stemH, pz + lean * 0.18 * S]
            ];
            const stem = markFloat(makeMesh(`alien_pod_stem_${pi}`, makeTaperedTube(stemPts, [0.055 * S * sc, 0.042 * S * sc, 0.038 * S * sc], 8, 8, { capEnds: true }), matMoss));
            const capX = stemPts[2][0], capY = stemPts[2][1] - 0.02 * S, capZ = stemPts[2][2];
            const cap = markFloat(makeMesh(`alien_pod_cap_${pi}`, capGeo, matFlora));
            cap.position.set(capX, capY, capZ);
            cap.rotation.set(lean * 0.4, pi * 1.1, -lean * 0.5);
            cap.scale.setScalar(sc);
            const gill = markFloat(makeMesh(`alien_pod_gill_${pi}`, gillGeo, matCore, false));
            gill.position.set(capX, capY - 0.008 * S, capZ);
            gill.rotation.copy(cap.rotation);
            gill.scale.setScalar(sc);
            floatPivot.add(stem, cap, gill);
        }
        capGeo.dispose(); gillGeo.dispose();
    }

    // ---- 6. Orbiting Satellite Shards (ring_outer_pivot under float_pivot) ----
    const ringOuterPivot = mountPivotAtLocal('ring_outer_pivot', floatPivot, [0, 0.02 * S, 0], {
        role: 'vfx_spinner',
        kind: 'rigid_pivot',
        axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 7.5, spinAxis: 'y' }
    });

    if (shardCount > 0) {
        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.18 * S, {
            wSeg: 8, hSeg: 6, amp: 0.20, scaleX: 1.15, scaleY: 1.35, scaleZ: 0.92, seed: 57
        })), 0.14);
        const sliverGeo = makeFaceted(makeLatheProfile([
            [0, -0.04 * S], [0.045 * S, 0.04 * S], [0, 0.22 * S]
        ], 6));
        for (let i = 0; i < shardCount; i++) {
            const ang = (i / shardCount) * Math.PI * 2 + 0.35;
            const rShard = L.rOrbit * (0.92 + (i % 2) * 0.14);
            const sy = Math.sin(ang * 1.5 + 0.4) * 0.34 * S;
            const sx = Math.cos(ang) * rShard;
            const sz = Math.sin(ang) * rShard;
            const sc = 0.78 + (i % 3) * 0.22;
            const sh = markNamedPart(markFloat(makeMesh(`orbit_shard_${i + 1}`, shardGeo, i % 2 === 0 ? matRock : matStrata)));
            sh.position.set(sx, sy, sz);
            sh.rotation.set(0.18 * (i % 2 ? 1 : -1), ang + 0.6, 0.16 * ((i + 1) % 2 ? 1 : -1));
            sh.scale.setScalar(sc);
            const sl = markFloat(makeMesh(`orbit_shard_crystal_${i + 1}`, sliverGeo, i % 2 === 0 ? matCore : matCrystal, false));
            sl.position.set(sx, sy + 0.12 * S * sc, sz);
            sl.rotation.set(sh.rotation.x, sh.rotation.y, sh.rotation.z + 0.22);
            sl.scale.setScalar(sc);
            ringOuterPivot.add(sh, sl);
        }
        shardGeo.dispose(); sliverGeo.dispose();

        // Twin glowing orbital flux arcs connecting the satellite ring
        for (let aIdx = 0; aIdx < 2; aIdx++) {
            const arcPts = [];
            const baseA = aIdx * Math.PI + 0.2;
            for (let k = 0; k <= 8; k++) {
                const t = k / 8;
                const ang = baseA + t * Math.PI * 0.62;
                arcPts.push([Math.cos(ang) * L.rOrbit * 0.96, Math.sin(ang * 1.5 + 0.4) * 0.26 * S, Math.sin(ang) * L.rOrbit * 0.96]);
            }
            const arc = markFloat(makeMesh(`orbit_flux_arc_${aIdx + 1}`, makeTaperedTube(arcPts, [0.008 * S, 0.022 * S, 0.008 * S], 14, 6, { capEnds: true }), matCore, false));
            ringOuterPivot.add(arc);
        }
    }

    // ---- 7. Sockets & Analytical Physics Colliders ----
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth + 0.14 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('roof_mount', floatPivot, [0, L.plateauTopY + 0.06 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('vfx_origin', corePivot, [0, -L.coreH * 0.48, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_thruster'] });

    addAutoCollider(craterPlinth, { name: 'col_crater_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(islandMesh, { name: 'col_floating_island', type: 'box', parentNode: floatPivot, layer: 'terrain' });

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