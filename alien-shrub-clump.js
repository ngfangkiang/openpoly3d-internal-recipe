// Asset: alien_shrub_clump | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Style: vinyl_chibi

export const meta = {
    id: 'alien_shrub_clump',
    name: 'Alien Shrub Clump',
    pack: 'alien_exoplanet',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['biome_scatter', 'bioluminescent_flora', 'foliage_cover'],
    sceneTags: ['alien', 'shrub', 'clump', 'flora', 'exoplanet', 'bioluminescent', 'scatter', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'xenon_teal', options: ['xenon_teal', 'nebula_violet', 'solar_coral'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        foliageSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        hasSporePods: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Xenon Teal Clump', values: { colorway: 'xenon_teal', accentColor: '', foliageSpread: 1.0, hasSporePods: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Sprout', values: { colorway: 'xenon_teal', accentColor: '', foliageSpread: 0.8, hasSporePods: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Lush Exoplanet Bush', values: { colorway: 'nebula_violet', accentColor: '', foliageSpread: 1.25, hasSporePods: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Bioluminescent Night', values: { colorway: 'nebula_violet', accentColor: '#00E5FF', foliageSpread: 1.05, hasSporePods: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Coral Broad Shrub', values: { colorway: 'solar_coral', accentColor: '#FF9E2C', foliageSpread: 1.15, hasSporePods: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['alien_crystal_cluster', 'exoplanet_fungal_tree', 'alien_spore_vent', 'exoplanet_basalt_arch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeSmoothBlob, makeTaperedTube,
        makeImplicitBlob, makeFaceted, bakeConvexEdgeHighlight,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['xenon_teal', 'nebula_violet', 'solar_coral'], 'xenon_teal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const foliageSpread = clamp(options.foliageSpread, 0.8, 1.25, 1.0);
    const hasSporePods = options.hasSporePods !== undefined ? Boolean(options.hasSporePods) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, foliageSpread, hasSporePods, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        xenon_teal: {
            soil: '#383B4A', rock: '#4A4F63', stem: '#4B3A5E',
            foliage: '#259B8A', frond: '#5B4BB7', crystal: '#6EE7F5', glow: '#00E5FF'
        },
        nebula_violet: {
            soil: '#3A3248', rock: '#514466', stem: '#3D486B',
            foliage: '#7C42B8', frond: '#2E9CA6', crystal: '#F088D0', glow: '#FF3B6B'
        },
        solar_coral: {
            soil: '#46383E', rock: '#5C4A52', stem: '#543546',
            foliage: '#D65A4F', frond: '#8A488C', crystal: '#FFD17A', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.xenon_teal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        spread: foliageSpread,
        hasSporePods: hasSporePods ? 1 : 0,
        rMound: 0.50 * S * (0.9 + 0.1 * foliageSpread),
        moundH: 0.15 * S,
        rHeroCanopy: 0.27 * S * foliageSpread,
        rSideCanopy: 0.21 * S * foliageSpread,
        rRearCanopy: 0.19 * S * foliageSpread,
        stemBaseH: 0.11 * S,
        heroTopY: 0.62 * S,
        stalkReach: 0.44 * S * foliageSpread,
        rSporeBulb: 0.056 * S
    });

    const matSoil = makeMat('mat_alien_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.02,
        microKind: 'stone', aoBottom: 0.48, weathering: roleProfile.weatheringPreset
    });
    const matRock = makeMat('mat_alien_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.84, metalness: 0.06,
        microKind: 'stone', aoBottom: 0.54, weathering: roleProfile.weatheringPreset
    });
    const matStem = makeMat('mat_alien_stem', 'wood_natural', {
        color: pal.stem, roughness: 0.72, metalness: 0.03,
        microKind: 'bark', aoBottom: 0.52
    });
    const matFoliage = makeMat('mat_alien_foliage', 'primary_surface', {
        color: pal.foliage, roughness: 0.44, metalness: 0.04,
        microKind: 'leather', aoMode: 'warm', aoBottom: 0.56
    });
    const matFrond = makeMat('mat_alien_frond', 'secondary_trim', {
        color: pal.frond, roughness: 0.48, metalness: 0.06,
        microKind: 'scales', aoMode: 'warm', aoBottom: 0.55
    });
    const matCrystal = makeMat('mat_alien_crystal', 'glass_clear', {
        color: pal.crystal, roughness: 0.12, metalness: 0.20,
        hdrClearcoat: 0.85, hdrClearcoatRoughness: 0.10
    });
    const matDewCap = makeMat('mat_alien_dew_cap', 'glass_clear', {
        color: pal.crystal, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.38, depthWrite: false,
        side: THREE.FrontSide, transparentLayer: 'outer', hdrClearcoat: 0.90
    });
    const matGlow = makeMat('mat_alien_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.26,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.26,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.45, pulseAmpRange: [0.78, 1.32] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.xenon_teal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_alien_soil) matByName.mat_alien_soil.color.set(p.soil);
        if (matByName.mat_alien_rock) matByName.mat_alien_rock.color.set(p.rock);
        if (matByName.mat_alien_stem) matByName.mat_alien_stem.color.set(p.stem);
        if (matByName.mat_alien_foliage) matByName.mat_alien_foliage.color.set(p.foliage);
        if (matByName.mat_alien_frond) matByName.mat_alien_frond.color.set(p.frond);
        if (matByName.mat_alien_crystal) matByName.mat_alien_crystal.color.set(p.crystal);
        if (matByName.mat_alien_dew_cap) matByName.mat_alien_dew_cap.color.set(p.crystal);
        if (matByName.mat_alien_glow) {
            matByName.mat_alien_glow.color.set(g);
            setDayEmissive(matByName.mat_alien_glow, g, 0.26);
            setNightEmissive(matByName.mat_alien_glow, g, 1.55);
        }
    });

    // Primary: sculpted exoplanet regolith mound with flat grounded base (y >= 0)
    const moundProfile = [
        [0, 0],
        [L.rMound * 0.94, 0],
        [L.rMound * 1.00, L.moundH * 0.28],
        [L.rMound * 0.90, L.moundH * 0.66],
        [L.rMound * 0.62, L.moundH * 0.92],
        [0, L.moundH]
    ];
    const soilMound = markNamedPart(makeMesh(
        'alien_soil_mound',
        makeLatheProfile(moundProfile, 16, [1.06, 1.0, 0.96]),
        matSoil
    ));
    soilMound.position.set(0, 0, 0);
    animGroup.add(soilMound);

    // Primary: 4 asymmetric fibrous alien stems + flared calyx collars + plump cloud-puff shrub canopies
    const clusterSpecs = [
        {
            tag: 'hero',
            base: [0.04 * S, L.stemBaseH, -0.02 * S],
            mid: [0.08 * S, 0.27 * S, -0.03 * S],
            top: [0.10 * S, 0.44 * S, -0.04 * S],
            rStem: 0.068 * S,
            rCanopy: L.rHeroCanopy,
            scaleXYZ: [1.18, 0.82, 1.12],
            seedOffset: 11
        },
        {
            tag: 'front_l',
            base: [0.15 * S, L.stemBaseH * 0.9, 0.14 * S],
            mid: [0.22 * S, 0.22 * S, 0.19 * S],
            top: [0.26 * S, 0.31 * S, 0.22 * S],
            rStem: 0.052 * S,
            rCanopy: L.rSideCanopy,
            scaleXYZ: [1.22, 0.78, 1.08],
            seedOffset: 23
        },
        {
            tag: 'front_r',
            base: [-0.14 * S, L.stemBaseH * 0.9, 0.10 * S],
            mid: [-0.20 * S, 0.20 * S, 0.14 * S],
            top: [-0.24 * S, 0.29 * S, 0.16 * S],
            rStem: 0.048 * S,
            rCanopy: L.rSideCanopy * 0.92,
            scaleXYZ: [1.14, 0.80, 1.16],
            seedOffset: 37
        },
        {
            tag: 'rear_r',
            base: [-0.11 * S, L.stemBaseH * 0.92, -0.15 * S],
            mid: [-0.16 * S, 0.24 * S, -0.21 * S],
            top: [-0.19 * S, 0.35 * S, -0.24 * S],
            rStem: 0.050 * S,
            rCanopy: L.rRearCanopy,
            scaleXYZ: [1.16, 0.84, 1.10],
            seedOffset: 53
        }
    ];

    const collarGeo = makeLatheProfile([
        [0, 0],
        [0.085 * S, 0],
        [0.095 * S, 0.028 * S],
        [0.068 * S, 0.055 * S],
        [0, 0.055 * S]
    ], 10);

    for (const c of clusterSpecs) {
        const stemPts = [
            [c.base[0], c.base[1] - 0.04 * S, c.base[2]],
            c.mid,
            [c.top[0], c.top[1] + 0.05 * S, c.top[2]]
        ];
        const stemGeo = makeTaperedTube(stemPts, [c.rStem * 1.35, c.rStem * 0.92, c.rStem * 0.72], 8, 7, { capEnds: true });
        const stemMesh = makeMesh(`alien_stem_${c.tag}`, stemGeo, matStem);
        animGroup.add(stemMesh);

        const collar = makeMesh(`alien_collar_${c.tag}`, collarGeo, matFrond);
        collar.position.set(c.base[0], c.base[1] - 0.015 * S, c.base[2]);
        const collarScale = c.rStem / (0.068 * S);
        collar.scale.set(collarScale, collarScale, collarScale);
        animGroup.add(collar);

        const canopyGeo = makeSmoothBlob(c.rCanopy, {
            wSeg: 12, hSeg: 9, amp: 0.13, freq: 2.3,
            scaleX: c.scaleXYZ[0], scaleY: c.scaleXYZ[1], scaleZ: c.scaleXYZ[2],
            seed: c.seedOffset
        });
        const canopyMesh = markNamedPart(makeMesh(`alien_canopy_${c.tag}`, canopyGeo, matFoliage));
        canopyMesh.position.set(c.top[0], c.top[1] + c.rCanopy * 0.36, c.top[2]);
        canopyMesh.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI * 2, (rand() - 0.5) * 0.08);
        animGroup.add(canopyMesh);
    }
    collarGeo.dispose();

    // Secondary: 6 curved ribbed alien succulent fronds cradling the clump perimeter
    const frondAngles = [0.22, 1.18, 2.25, 3.30, 4.38, 5.42];
    for (let i = 0; i < frondAngles.length; i++) {
        const ang = frondAngles[i];
        const cosA = Math.cos(ang), sinA = Math.sin(ang);
        const reach = (0.34 + (i % 2) * 0.08) * S * L.spread;
        const archH = (0.24 + (i % 3) * 0.05) * S;
        const frondPts = [
            [cosA * 0.09 * S, L.moundH * 0.62, sinA * 0.09 * S],
            [cosA * reach * 0.52, archH, sinA * reach * 0.52],
            [cosA * reach * 0.88, archH * 0.92, sinA * reach * 0.88],
            [cosA * reach, archH * 0.62, sinA * reach]
        ];
        const frondGeo = makeTaperedTube(frondPts, [0.036 * S, 0.068 * S, 0.054 * S, 0.012 * S], 9, 6, {
            profile: 'ribbon', aspect: 0.34, normalHint: [0, 1, 0], capEnds: true
        });
        const frondMesh = makeMesh(`alien_frond_${i + 1}`, frondGeo, matFrond);
        animGroup.add(frondMesh);
    }

    // Secondary: 3 chiseled exoplanet basalt outcrops seated cleanly on mound perimeter (y >= 0.01 * S)
    const rockSpecs = [
        { tag: 'front_r', x: -0.34 * S, z: 0.25 * S, rA: 0.105 * S, rB: 0.072 * S, ry: 0.4 },
        { tag: 'back_l', x: 0.32 * S, z: -0.24 * S, rA: 0.095 * S, rB: 0.064 * S, ry: 2.1 },
        { tag: 'back_c', x: -0.05 * S, z: -0.36 * S, rA: 0.084 * S, rB: 0.056 * S, ry: 3.9 }
    ];
    for (let i = 0; i < rockSpecs.length; i++) {
        const rk = rockSpecs[i];
        const rawRock = makeImplicitBlob([
            { op: 'add', pos: [0, rk.rA * 0.55, 0], r: [rk.rA * 1.15, rk.rA * 0.85, rk.rA] },
            { op: 'add', pos: [rk.rA * 0.62, rk.rB * 0.45, rk.rA * 0.24], r: rk.rB },
            { op: 'sub', pos: [-rk.rA * 0.45, rk.rA * 0.92, -rk.rA * 0.2], r: rk.rB * 0.55 }
        ], { resolution: 13, blend: 0.04 * S, noiseAmp: 0.022 * S, seed: 70 + i * 19 });
        const rockGeo = bakeConvexEdgeHighlight(makeFaceted(rawRock), 0.14);
        const rockMesh = markNamedPart(makeMesh(`alien_basalt_rock_${rk.tag}`, rockGeo, matRock));
        rockMesh.position.set(rk.x, 0.012 * S, rk.z);
        rockMesh.rotation.y = rk.ry;
        animGroup.add(rockMesh);
    }

    // Tertiary: 4 coiled alien fiddlehead tendrils around the understory
    const tendrilAngles = [0.68, 2.72, 3.88, 5.85];
    for (let i = 0; i < tendrilAngles.length; i++) {
        const ang = tendrilAngles[i];
        const cosA = Math.cos(ang), sinA = Math.sin(ang);
        const baseR = 0.24 * S * L.spread;
        const tendrilPts = [
            [cosA * baseR, L.moundH * 0.50, sinA * baseR],
            [cosA * (baseR + 0.07 * S), 0.22 * S, sinA * (baseR + 0.07 * S)],
            [cosA * (baseR + 0.13 * S), 0.29 * S, sinA * (baseR + 0.13 * S)],
            [cosA * (baseR + 0.09 * S), 0.32 * S, sinA * (baseR + 0.09 * S)],
            [cosA * (baseR + 0.07 * S), 0.27 * S, sinA * (baseR + 0.07 * S)]
        ];
        const tGeo = makeTaperedTube(tendrilPts, [0.022 * S, 0.018 * S, 0.015 * S, 0.012 * S, 0.008 * S], 10, 6, { capEnds: true });
        animGroup.add(makeMesh(`alien_tendril_${i + 1}`, tGeo, matStem));
    }

    // Tertiary: 6 localized bioluminescent dew-nodules nestled onto the cloud-puff lobes
    const noduleCoords = [
        [0.19 * S, 0.56 * S, 0.13 * S],
        [-0.03 * S, 0.63 * S, 0.10 * S],
        [0.11 * S, 0.58 * S, -0.22 * S],
        [0.36 * S, 0.41 * S, 0.29 * S],
        [-0.31 * S, 0.39 * S, 0.24 * S],
        [-0.26 * S, 0.46 * S, -0.31 * S]
    ];
    const noduleGeo = makeSmoothBlob(0.028 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.15, scaleY: 0.78, scaleZ: 1.15, seed: 91 });
    for (let i = 0; i < noduleCoords.length; i++) {
        const [nx, ny, nz] = noduleCoords[i];
        const nod = makeMesh(`alien_glow_nodule_${i + 1}`, noduleGeo, matGlow, false);
        nod.position.set(nx * L.spread * 0.92, ny, nz * L.spread * 0.92);
        animGroup.add(nod);
    }
    noduleGeo.dispose();

    // Structure knob: arched bioluminescent spore-stalk lanterns + asymmetric flank crystal cluster
    if (hasSporePods) {
        const stalkSpecs = [
            { tag: 'hero', start: [0.08 * S, 0.42 * S, -0.02 * S], ctrl: [0.03 * S, 0.72 * S, 0.04 * S], tip: [-0.04 * S, 0.80 * S, 0.12 * S] },
            { tag: 'left', start: [0.22 * S, 0.32 * S, 0.16 * S], ctrl: [0.34 * S, 0.55 * S, 0.24 * S], tip: [0.40 * S, 0.58 * S, 0.28 * S] },
            { tag: 'rear', start: [-0.16 * S, 0.36 * S, -0.18 * S], ctrl: [-0.26 * S, 0.60 * S, -0.28 * S], tip: [-0.30 * S, 0.64 * S, -0.32 * S] }
        ];
        const calyxGeo = makeLatheProfile([
            [0, -0.015 * S],
            [0.026 * S, -0.015 * S],
            [0.048 * S, 0.018 * S],
            [0.038 * S, 0.026 * S],
            [0, 0.012 * S]
        ], 10);
        const bulbGeo = makeSmoothBlob(L.rSporeBulb, { wSeg: 10, hSeg: 8, amp: 0.07, scaleX: 1.0, scaleY: 1.18, scaleZ: 1.0, seed: 105 });
        const dewCapGeo = makeLatheProfile([
            [0, -L.rSporeBulb * 0.4],
            [L.rSporeBulb * 1.24, -L.rSporeBulb * 0.1],
            [L.rSporeBulb * 1.18, L.rSporeBulb * 0.78],
            [L.rSporeBulb * 0.65, L.rSporeBulb * 1.32],
            [0, L.rSporeBulb * 1.48]
        ], 10);

        for (const st of stalkSpecs) {
            const tx = st.tip[0] * L.spread;
            const tz = st.tip[2] * L.spread;
            const stalkPts = [
                st.start,
                [st.ctrl[0] * L.spread, st.ctrl[1], st.ctrl[2] * L.spread],
                [tx, st.tip[1], tz]
            ];
            const stalkGeo = makeTaperedTube(stalkPts, [0.024 * S, 0.016 * S, 0.012 * S], 10, 6, { capEnds: true });
            animGroup.add(makeMesh(`alien_spore_stalk_${st.tag}`, stalkGeo, matStem));

            const calyx = makeMesh(`alien_spore_calyx_${st.tag}`, calyxGeo, matFrond);
            calyx.position.set(tx, st.tip[1] - 0.008 * S, tz);
            animGroup.add(calyx);

            const bulb = markNamedPart(makeMesh(`alien_spore_bulb_${st.tag}`, bulbGeo, matGlow, false));
            bulb.position.set(tx, st.tip[1] + L.rSporeBulb * 0.68, tz);
            animGroup.add(bulb);

            const cap = makeMesh(`alien_spore_dewcap_${st.tag}`, dewCapGeo, matDewCap, false);
            cap.position.set(tx, st.tip[1] + L.rSporeBulb * 0.68, tz);
            animGroup.add(cap);
        }
        calyxGeo.dispose();
        bulbGeo.dispose();
        dewCapGeo.dispose();

        const shardSpecs = [
            { tag: 'main', x: -0.35 * S, y: 0.07 * S, z: 0.26 * S, h: 0.24 * S, r: 0.036 * S, rx: 0.14, rz: 0.24 },
            { tag: 'mid', x: -0.30 * S, y: 0.06 * S, z: 0.30 * S, h: 0.16 * S, r: 0.026 * S, rx: 0.28, rz: -0.16 },
            { tag: 'small', x: -0.40 * S, y: 0.05 * S, z: 0.22 * S, h: 0.12 * S, r: 0.022 * S, rx: -0.18, rz: 0.36 }
        ];
        for (const sh of shardSpecs) {
            const rawShard = makeLatheProfile([
                [0, 0],
                [sh.r * 0.85, 0],
                [sh.r, sh.h * 0.62],
                [sh.r * 0.42, sh.h * 0.88],
                [0, sh.h]
            ], 6);
            const shardGeo = bakeConvexEdgeHighlight(makeFaceted(rawShard), 0.18);
            const shard = makeMesh(`alien_crystal_shard_${sh.tag}`, shardGeo, matCrystal);
            shard.position.set(sh.x, sh.y, sh.z);
            shard.rotation.set(sh.rx, 0.4, sh.rz);
            animGroup.add(shard);
        }
    }

    addSocket('tile_center', animGroup, [0, L.moundH, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_alien_shrub_main', type: 'box', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}