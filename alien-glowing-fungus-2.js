// Asset: alien_glowing_fungus | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Bioluminescent Exoplanet Fungus Cluster (Nature Structure · Static Diorama)
// Primary: S-curved stalk + fluted alien umbrella cap | Secondary: satellite cluster + crystals | Tertiary: glowing pustules + spore tendrils

export const meta = {
    id: 'alien_glowing_fungus',
    name: 'Alien Glowing Fungus',
    pack: 'alien_exoplanet',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['bioluminescent_light', 'biome_scatter', 'spore_emitter'],
    sceneTags: ['alien', 'fungus', 'mushroom', 'bioluminescent', 'exoplanet', 'nature', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'abyssal_cyan', options: ['abyssal_cyan', 'nebula_magenta', 'xenon_amber'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        canopySpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.78, max: 1.25, step: 0.05 },
        clusterCount: { type: 'number', group: 'structure', default: 3, min: 1, max: 4, step: 1 },
        hasSporeTendrils: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.3, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Abyssal Cyan Cluster',
            values: { colorway: 'abyssal_cyan', accentColor: '', canopySpread: 1.0, clusterCount: 3, hasSporeTendrils: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Young Spore Sprout',
            values: { colorway: 'abyssal_cyan', accentColor: '', canopySpread: 0.8, clusterCount: 1, hasSporeTendrils: false, nightMode: false, scale: 0.75 }
        },
        grand_max: {
            label: 'Giant Nebula Colony',
            values: { colorway: 'nebula_magenta', accentColor: '', canopySpread: 1.25, clusterCount: 4, hasSporeTendrils: true, nightMode: false, scale: 1.3 }
        },
        night_or_state: {
            label: 'Nocturnal Biolume',
            values: { colorway: 'abyssal_cyan', accentColor: '#00E5FF', canopySpread: 1.05, clusterCount: 3, hasSporeTendrils: true, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Broad Xenon Canopy',
            values: { colorway: 'xenon_amber', accentColor: '#FF9E2C', canopySpread: 1.2, clusterCount: 2, hasSporeTendrils: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['alien_crystal_cluster', 'exoplanet_spore_pod', 'alien_biolum_arch', 'xenobiology_scanner_beacon'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, lodSeg, strictLayout,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeGroup,
        makeImplicitBlob, makeTaperedTube, makeLatheProfile, makeSmoothBlob,
        makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abyssal_cyan', 'nebula_magenta', 'xenon_amber'], 'abyssal_cyan');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const canopySpread = clamp(options.canopySpread, 0.78, 1.25, 1.0);
    const clusterCount = clampInt(options.clusterCount, 1, 4, 3);
    const hasSporeTendrils = options.hasSporeTendrils !== undefined ? Boolean(options.hasSporeTendrils) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.75, 1.3, 1.0);

    setAppliedOptions({ colorway, accentColor, canopySpread, clusterCount, hasSporeTendrils, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        abyssal_cyan: {
            cap: '#244A78', stalk: '#D8DFEB', gill: '#163254', rock: '#484E5C',
            moss: '#2D5963', crystal: '#3A82B8', glow: '#00E5FF'
        },
        nebula_magenta: {
            cap: '#6E296B', stalk: '#E6D6E8', gill: '#421747', rock: '#4D4759',
            moss: '#4A3666', crystal: '#A64694', glow: '#FF3B9A'
        },
        xenon_amber: {
            cap: '#7A3E24', stalk: '#EADBC8', gill: '#4D2514', rock: '#524B47',
            moss: '#4F5938', crystal: '#C97B2E', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.abyssal_cyan;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        canopySpread,
        clusterCount,
        moundRadius: 0.62 * S,
        moundH: 0.16 * S,
        heroH: 1.08 * S,
        heroTipX: 0.06 * S,
        heroTipZ: 0.04 * S,
        rStalkBase: 0.155 * S,
        rStalkMid: 0.088 * S,
        rStalkTop: 0.115 * S,
        rHeroCap: 0.44 * canopySpread * S,
        heroCapH: 0.28 * S,
        heroCapY: 0.98 * S
    });

    const matRock = makeMat('mat_alien_rock', 'stone_mineral', {
        color: pal.rock, roughness: 0.89, metalness: 0.02,
        microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matMoss = makeMat('mat_alien_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.84, metalness: 0.02,
        microKind: 'bark', aoBottom: 0.56
    });
    const matStalk = makeMat('mat_fungus_stalk', 'organic_skin', {
        color: pal.stalk, roughness: 0.56, metalness: 0.02,
        microKind: 'hide_wrinkle', aoMode: 'cool', aoBottom: 0.62
    });
    const matCap = makeMat('mat_fungus_cap', 'primary_surface', {
        color: pal.cap, roughness: 0.30, metalness: 0.06,
        clearcoat: 0.35, clearcoatRoughness: 0.26, aoMode: 'cool', aoBottom: 0.58
    });
    const matGill = makeMat('mat_fungus_gill', 'secondary_trim', {
        color: pal.gill, roughness: 0.48, metalness: 0.04
    });
    const matCrystal = makeMat('mat_alien_crystal', 'glass_clear', {
        color: pal.crystal, roughness: 0.14, metalness: 0.22,
        hdrMetalness: 0.36, clearcoat: 0.65, clearcoatRoughness: 0.12
    });
    const matGlow = makeMat('mat_biolume_core', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.55, pulseAmpRange: [0.8, 1.25] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abyssal_cyan;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_alien_rock) matByName.mat_alien_rock.color.set(p.rock);
        if (matByName.mat_alien_moss) matByName.mat_alien_moss.color.set(p.moss);
        if (matByName.mat_fungus_stalk) matByName.mat_fungus_stalk.color.set(p.stalk);
        if (matByName.mat_fungus_cap) matByName.mat_fungus_cap.color.set(p.cap);
        if (matByName.mat_fungus_gill) matByName.mat_fungus_gill.color.set(p.gill);
        if (matByName.mat_alien_crystal) matByName.mat_alien_crystal.color.set(p.crystal);
        if (matByName.mat_biolume_core) {
            matByName.mat_biolume_core.color.set(g);
            setDayEmissive(matByName.mat_biolume_core, g, 0.42);
            setNightEmissive(matByName.mat_biolume_core, g, 1.55);
        }
    });

    // 1. Grounded Exoplanet Basalt Mound & Mycelium Turf Pad
    const baseGroup = makeGroup('fungus_base_group');
    animGroup.add(baseGroup);

    const moundGeo = makeImplicitBlob([
        { op: 'add', pos: [0, 0.06 * S, 0], rx: L.moundRadius, ry: L.moundH * 0.72, rz: L.moundRadius * 0.94 },
        { op: 'add', pos: [-0.26 * S, 0.08 * S, 0.16 * S], rx: 0.30 * S, ry: 0.11 * S, rz: 0.28 * S },
        { op: 'add', pos: [0.28 * S, 0.07 * S, -0.18 * S], rx: 0.28 * S, ry: 0.10 * S, rz: 0.26 * S },
        { op: 'add', pos: [0.08 * S, 0.11 * S, 0.04 * S], rx: 0.34 * S, ry: 0.10 * S, rz: 0.32 * S }
    ], { resolution: lodSeg(22, 16), blend: 0.12 * S, noiseAmp: 0.014 * S, noiseFreq: 4.2, seed: 11 });
    moundGeo.computeBoundingBox();
    if (moundGeo.boundingBox && moundGeo.boundingBox.min.y < 0) {
        moundGeo.translate(0, -moundGeo.boundingBox.min.y, 0);
    }
    const moundMesh = markNamedPart(makeMesh('alien_basalt_mound', moundGeo, matRock));
    baseGroup.add(moundMesh);

    const mossGeo = makeLatheProfile([
        [0, 0.01 * S],
        [L.moundRadius * 0.78, 0.01 * S],
        [L.moundRadius * 0.80, 0.045 * S],
        [L.moundRadius * 0.62, 0.075 * S],
        [0, 0.085 * S]
    ], lodSeg(20, 12), [1.04, 1.0, 0.92]);
    const mossMesh = markNamedPart(makeMesh('alien_mycelium_pad', mossGeo, matMoss));
    mossMesh.position.set(0.02 * S, L.moundH * 0.48, 0.01 * S);
    baseGroup.add(mossMesh);

    // 2. Hero Alien Fungus (Curved Stalk, Flared Roots, Annulus Collar, Sculpted Cap, Glowing Gills)
    const heroGroup = makeGroup('hero_fungus_group');
    animGroup.add(heroGroup);

    const stalkPts = [
        [0, 0.05 * S, 0],
        [-0.03 * S, 0.32 * S, -0.02 * S],
        [0.01 * S, 0.66 * S, 0.01 * S],
        [L.heroTipX, L.heroCapY + 0.05 * S, L.heroTipZ]
    ];
    const stalkRadii = [L.rStalkBase, L.rStalkMid * 1.08, L.rStalkMid, L.rStalkTop];
    const heroStalk = markNamedPart(makeMesh(
        'hero_fungus_stalk',
        makeTaperedTube(stalkPts, stalkRadii, lodSeg(16, 10), lodSeg(14, 10)),
        matStalk
    ));
    heroGroup.add(heroStalk);

    for (let ri = 0; ri < 4; ri++) {
        const ang = (ri / 4) * Math.PI * 2 + 0.42;
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const rootPts = [
            [ca * 0.06 * S, 0.24 * S, sa * 0.06 * S],
            [ca * 0.18 * S, 0.14 * S, sa * 0.18 * S],
            [ca * 0.32 * S, 0.06 * S, sa * 0.32 * S]
        ];
        const rootMesh = makeMesh(
            `hero_root_tendril_${ri + 1}`,
            makeTaperedTube(rootPts, [0.052 * S, 0.036 * S, 0.018 * S], 8, 8),
            matStalk
        );
        heroGroup.add(rootMesh);
    }

    const collarGeo = makeLatheProfile([
        [0, -0.02 * S],
        [L.rStalkMid * 1.15, -0.02 * S],
        [L.rStalkMid * 1.72, -0.038 * S],
        [L.rStalkMid * 1.62, 0.015 * S],
        [L.rStalkMid * 1.10, 0.032 * S],
        [0, 0.032 * S]
    ], lodSeg(18, 12));
    const collarMesh = markNamedPart(makeMesh('hero_veil_collar', collarGeo, matStalk));
    collarMesh.position.set(0.02 * S, L.heroCapY - 0.24 * S, 0.015 * S);
    collarMesh.rotation.set(0.08, 0.2, -0.10);
    heroGroup.add(collarMesh);

    const heroCapHost = makeGroup('hero_cap_host');
    heroCapHost.position.set(L.heroTipX, L.heroCapY, L.heroTipZ);
    heroCapHost.rotation.set(0.07, 0.18, -0.09);
    heroGroup.add(heroCapHost);

    const rCap = L.rHeroCap;
    const hCap = L.heroCapH;
    const capProfile = [
        [0, 0.04 * S],
        [rCap * 0.30, 0.045 * S],
        [rCap * 0.72, 0.018 * S],
        [rCap * 0.96, -0.018 * S],
        [rCap * 1.00, 0.022 * S],
        [rCap * 0.92, hCap * 0.34],
        [rCap * 0.70, hCap * 0.68],
        [rCap * 0.38, hCap * 0.92],
        [0, hCap]
    ];
    const heroCapMesh = markNamedPart(makeMesh(
        'hero_fungus_cap',
        makeLatheProfile(capProfile, lodSeg(26, 16), [1.05, 1.0, 0.96]),
        matCap
    ));
    heroCapHost.add(heroCapMesh);

    const gillCoreGeo = makeLatheProfile([
        [0, -0.01 * S],
        [rCap * 0.76, -0.005 * S],
        [rCap * 0.78, 0.026 * S],
        [rCap * 0.28, 0.048 * S],
        [0, 0.048 * S]
    ], lodSeg(22, 14), [1.04, 1.0, 0.95]);
    const gillCoreMesh = markNamedPart(makeMesh('hero_biolume_gill_core', gillCoreGeo, matGlow, false));
    gillCoreMesh.position.set(0, -0.004 * S, 0);
    heroCapHost.add(gillCoreMesh);

    const gillFinGeo = makeRoundedBox(0.018 * S, 0.032 * S, rCap * 0.56, 0.005 * S, 1, 2.4);
    for (let gi = 0; gi < 8; gi++) {
        const ga = (gi / 8) * Math.PI * 2;
        const fin = makeMesh(`hero_gill_rib_${gi + 1}`, gillFinGeo, matGill);
        fin.position.set(Math.sin(ga) * rCap * 0.48, 0.006 * S, Math.cos(ga) * rCap * 0.48);
        fin.rotation.y = ga;
        heroCapHost.add(fin);
    }
    gillFinGeo.dispose();

    // 512px Procedural Bioluminescent Cap Crown Veining Decal
    const crownDecalMat = makeCanvasDecal('mat_fungus_cap_veins', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.46;
        ctx2d.clearRect(0, 0, w, h);
        const grad = ctx2d.createRadialGradient(cx, cy, rad * 0.06, cx, cy, rad);
        grad.addColorStop(0, glowHex);
        grad.addColorStop(0.55, pal.cap);
        grad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx2d.fillStyle = grad;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = w * 0.018;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad * 0.46, 0, Math.PI * 2);
        ctx2d.stroke();
        ctx2d.lineWidth = w * 0.012;
        for (let k = 0; k < 10; k++) {
            const a = (k / 10) * Math.PI * 2;
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * rad * 0.16, cy + Math.sin(a) * rad * 0.16);
            ctx2d.lineTo(cx + Math.cos(a) * rad * 0.82, cy + Math.sin(a) * rad * 0.82);
            ctx2d.stroke();
        }
    }, {
        width: 512, height: 512, clipCircle: true, roughness: 0.24, metalness: 0.05,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.15 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    mountSurfaceDecal('hero_cap_vein_decal', heroCapMesh, crownDecalMat, [rCap * 0.84, rCap * 0.84], {
        face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: heroCapHost
    });

    // Tertiary Glowing Pustule Spots Around Hero Cap
    const spotGeo = makeSmoothBlob(0.044 * S, { wSeg: 10, hSeg: 8, amp: 0.08, scaleX: 1.1, scaleY: 0.62, scaleZ: 1.0 });
    const spotRing = [
        [0.0, 0.56, 1.05], [1.1, 0.64, 0.90], [2.15, 0.52, 1.12],
        [3.2, 0.68, 0.86], [4.35, 0.55, 1.0], [5.35, 0.66, 0.82],
        [0.65, 0.30, 0.78], [2.75, 0.32, 0.74], [4.85, 0.28, 0.76]
    ];
    for (let si = 0; si < spotRing.length; si++) {
        const [ang, fracR, sc] = spotRing[si];
        const sx = Math.cos(ang) * rCap * fracR * 1.04;
        const sz = Math.sin(ang) * rCap * fracR * 0.95;
        const sy = hCap * (1 - fracR * fracR * 0.78) - 0.008 * S;
        const spot = makeMesh(`hero_cap_spot_${si + 1}`, spotGeo, matGlow, false);
        spot.position.set(sx, sy, sz);
        spot.scale.setScalar(sc);
        spot.rotation.set(Math.sin(ang) * 0.45 * fracR, 0, -Math.cos(ang) * 0.45 * fracR);
        heroCapHost.add(spot);
    }
    spotGeo.dispose();

    // 3. Satellite Mushroom Cluster (Driven by clusterCount 1..4)
    const satSpecs = [
        { x: 0.27 * S, z: 0.20 * S, h: 0.58 * S, rCap: 0.23 * canopySpread * S, capH: 0.16 * S, leanX: 0.14, leanZ: 0.12 },
        { x: -0.28 * S, z: 0.15 * S, h: 0.48 * S, rCap: 0.20 * canopySpread * S, capH: 0.14 * S, leanX: -0.16, leanZ: 0.10 },
        { x: -0.18 * S, z: -0.26 * S, h: 0.66 * S, rCap: 0.25 * canopySpread * S, capH: 0.17 * S, leanX: -0.10, leanZ: -0.16 },
        { x: 0.26 * S, z: -0.22 * S, h: 0.42 * S, rCap: 0.18 * canopySpread * S, capH: 0.13 * S, leanX: 0.14, leanZ: -0.14 }
    ];
    const miniSpotGeo = makeSmoothBlob(0.024 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.05, scaleY: 0.65, scaleZ: 1.0 });
    for (let ci = 0; ci < L.clusterCount; ci++) {
        const sp = satSpecs[ci];
        const sTopX = sp.x + sp.leanX * 0.65 * S;
        const sTopZ = sp.z + sp.leanZ * 0.65 * S;
        const sPts = [
            [sp.x, 0.05 * S, sp.z],
            [sp.x + sp.leanX * 0.28 * S, sp.h * 0.52, sp.z + sp.leanZ * 0.28 * S],
            [sTopX, sp.h + 0.02 * S, sTopZ]
        ];
        const satStalk = makeMesh(
            `sat_fungus_stalk_${ci + 1}`,
            makeTaperedTube(sPts, [0.068 * S, 0.044 * S, 0.054 * S], 10, 10),
            matStalk
        );
        animGroup.add(satStalk);

        const satHost = makeGroup(`sat_cap_host_${ci + 1}`);
        satHost.position.set(sTopX, sp.h, sTopZ);
        satHost.rotation.set(sp.leanZ * 1.2, ci * 1.1, -sp.leanX * 1.2);
        animGroup.add(satHost);

        const sCapGeo = makeLatheProfile([
            [0, 0.02 * S],
            [sp.rCap * 0.35, 0.022 * S],
            [sp.rCap * 0.94, -0.010 * S],
            [sp.rCap * 1.00, 0.016 * S],
            [sp.rCap * 0.76, sp.capH * 0.64],
            [sp.rCap * 0.38, sp.capH * 0.92],
            [0, sp.capH]
        ], lodSeg(18, 12));
        satHost.add(makeMesh(`sat_fungus_cap_${ci + 1}`, sCapGeo, matCap));

        const sGillGeo = makeLatheProfile([
            [0, -0.005 * S],
            [sp.rCap * 0.72, -0.002 * S],
            [sp.rCap * 0.74, 0.018 * S],
            [0, 0.026 * S]
        ], lodSeg(14, 10));
        satHost.add(makeMesh(`sat_fungus_gill_${ci + 1}`, sGillGeo, matGlow, false));

        for (let ms = 0; ms < 3; ms++) {
            const ma = (ms / 3) * Math.PI * 2 + ci * 0.7;
            const mSpot = makeMesh(`sat_cap_spot_${ci + 1}_${ms + 1}`, miniSpotGeo, matGlow, false);
            mSpot.position.set(Math.cos(ma) * sp.rCap * 0.52, sp.capH * 0.68, Math.sin(ma) * sp.rCap * 0.52);
            satHost.add(mSpot);
        }
    }
    miniSpotGeo.dispose();

    // 4. Asymmetric Xenocrystals & Back-3/4 Alien Stones
    const crystalSpecs = [
        { x: -0.34 * S, z: 0.28 * S, h: 0.26 * S, r: 0.055 * S, rx: 0.24, rz: 0.28 },
        { x: -0.26 * S, z: 0.36 * S, h: 0.18 * S, r: 0.042 * S, rx: 0.32, rz: -0.14 },
        { x: -0.40 * S, z: 0.19 * S, h: 0.15 * S, r: 0.036 * S, rx: -0.12, rz: 0.38 }
    ];
    for (let xi = 0; xi < crystalSpecs.length; xi++) {
        const cs = crystalSpecs[xi];
        const rawCrys = makeLatheProfile([
            [0, 0],
            [cs.r, 0],
            [cs.r * 0.86, cs.h * 0.72],
            [0, cs.h]
        ], 6);
        const facetedCrys = bakeConvexEdgeHighlight(makeFaceted(rawCrys));
        const crysMesh = makeMesh(`alien_xenocrystal_${xi + 1}`, facetedCrys, matCrystal);
        crysMesh.position.set(cs.x, 0.06 * S, cs.z);
        crysMesh.rotation.set(cs.rx, xi * 0.9, cs.rz);
        baseGroup.add(crysMesh);
    }

    const pebbleGeo = makeSmoothBlob(0.11 * S, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 1.3, scaleY: 0.68, scaleZ: 1.1 });
    for (const [pi, px, pz, psc] of [
        [1, 0.36 * S, -0.30 * S, 1.05],
        [2, -0.06 * S, -0.42 * S, 0.85],
        [3, 0.42 * S, 0.06 * S, 0.76]
    ]) {
        const pebble = makeMesh(`alien_mound_stone_${pi}`, pebbleGeo, matRock);
        pebble.position.set(px, 0.07 * S, pz);
        pebble.scale.setScalar(psc);
        pebble.rotation.set((rand() - 0.5) * 0.2, pi * 1.4, (rand() - 0.5) * 0.2);
        baseGroup.add(pebble);
    }
    pebbleGeo.dispose();

    // 5. Optional Hanging Spore Tendrils & Floating Biolume Spores
    if (hasSporeTendrils) {
        const bulbGeo = makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 0.95, scaleY: 1.25, scaleZ: 0.95 });
        const sporeGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.05 });
        for (let ti = 0; ti < 5; ti++) {
            const ta = (ti / 5) * Math.PI * 2 + 0.35;
            const len = (0.18 + (ti % 3) * 0.06) * S;
            const rx = Math.cos(ta) * rCap * 0.88;
            const rz = Math.sin(ta) * rCap * 0.82;
            const tPts = [
                [rx, 0.015 * S, rz],
                [rx * 1.03, -len * 0.52, rz * 1.03],
                [rx * 1.01, -len, rz * 1.01]
            ];
            const tendril = makeMesh(
                `hero_spore_tendril_${ti + 1}`,
                makeTaperedTube(tPts, [0.012 * S, 0.008 * S, 0.006 * S], 8, 6),
                matStalk
            );
            const bulb = makeMesh(`hero_spore_bulb_${ti + 1}`, bulbGeo, matGlow, false);
            bulb.position.set(rx * 1.01, -len - 0.008 * S, rz * 1.01);
            heroCapHost.add(tendril, bulb);
        }
        const sporeOffsets = [
            [0.36 * S, L.heroCapY + 0.34 * S, 0.24 * S],
            [-0.32 * S, L.heroCapY + 0.42 * S, 0.16 * S],
            [0.14 * S, L.heroCapY + 0.48 * S, -0.30 * S],
            [-0.24 * S, L.heroCapY + 0.28 * S, -0.26 * S]
        ];
        for (let fi = 0; fi < sporeOffsets.length; fi++) {
            const spore = makeMesh(`floating_biolume_spore_${fi + 1}`, sporeGeo, matGlow, false);
            spore.position.set(sporeOffsets[fi][0], sporeOffsets[fi][1], sporeOffsets[fi][2]);
            spore.userData.allowFloat = true;
            animGroup.add(spore);
        }
        bulbGeo.dispose();
        sporeGeo.dispose();
    }

    // 6. Sockets & Analytical Colliders
    addSocket('tile_center', animGroup, [0, L.moundH * 0.85, 0], [0, 0, 0], { accepts: ['vfx_status'] });
    addSocket('spore_emitter', heroCapHost, [0, L.heroCapH + 0.04 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'vfx_trail'] });
    addAutoCollider(baseGroup, { name: 'col_fungus_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(heroGroup, { name: 'col_fungus_canopy', type: 'capsule', parentNode: animGroup, layer: 'foliage' });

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