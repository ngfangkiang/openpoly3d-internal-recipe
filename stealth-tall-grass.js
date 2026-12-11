// Asset: stealth_tall_grass | Pack: ground_scatter | OpenPoly3D V1.0 Recipe
// Archetype: nature_structure | Rig: static_diorama | Style: vinyl_chibi

export const meta = {
    id: 'stealth_tall_grass',
    name: 'Stealth Tall Grass',
    pack: 'ground_scatter',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['stealth_cover', 'biome_scatter', 'night_firefly_accents'],
    sceneTags: ['grass', 'stealth', 'foliage', 'cover', 'scatter', 'nature', 'meadow', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'emerald_meadow', options: ['emerald_meadow', 'autumn_reed', 'moonlit_marsh'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        grassHeight: { type: 'number', group: 'proportion', default: 1.15, min: 0.85, max: 1.45, step: 0.15 },
        clumpSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.15 },
        hasRocksAndMushrooms: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false }
    },
    presets: {
        default_hero: { label: 'Emerald Stealth Patch', values: { season: 'emerald_meadow', accentColor: '', grassHeight: 1.15, clumpSpread: 1.0, hasRocksAndMushrooms: true, nightMode: false } },
        compact_min: { label: 'Low Brush Tuft', values: { season: 'emerald_meadow', accentColor: '', grassHeight: 0.85, clumpSpread: 0.8, hasRocksAndMushrooms: false, nightMode: false } },
        grand_max: { label: 'Deep Reed Thicket', values: { season: 'autumn_reed', accentColor: '', grassHeight: 1.45, clumpSpread: 1.25, hasRocksAndMushrooms: true, nightMode: false } },
        night_or_state: { label: 'Firefly Marsh Cover', values: { season: 'moonlit_marsh', accentColor: '#7CFF6B', grassHeight: 1.30, clumpSpread: 1.1, hasRocksAndMushrooms: true, nightMode: true } },
        alt_silhouette: { label: 'Wide Reed Meadow', values: { season: 'autumn_reed', accentColor: '#FF9E2C', grassHeight: 1.15, clumpSpread: 1.25, hasRocksAndMushrooms: false, nightMode: false } }
    },
    relatedAssets: ['mossy_stealth_boulder', 'forest_fern_cluster', 'wooden_trail_signpost', 'glowing_firefly_lantern_post'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeSmoothBlob, makeTaperedTube, makeLatheProfile,
        makeImplicitBlob, makeFaceted, bakeConvexEdgeHighlight,
        makeFoliageAlphaTexture, makeGroundFoliageClump,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['emerald_meadow', 'autumn_reed', 'moonlit_marsh'], 'emerald_meadow');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const grassHeight = clamp(options.grassHeight, 0.85, 1.45, 1.15);
    const clumpSpread = clamp(options.clumpSpread, 0.8, 1.25, 1.0);
    const hasRocksAndMushrooms = options.hasRocksAndMushrooms !== undefined ? Boolean(options.hasRocksAndMushrooms) : true;
    const nightMode = Boolean(options.nightMode);

    setAppliedOptions({ season, accentColor, grassHeight, clumpSpread, hasRocksAndMushrooms, nightMode });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, season
    });

    const PALETTES = {
        emerald_meadow: {
            grassPrimary: '#4FA842',
            grassDeep: '#2A6B36',
            grassTip: '#8ED158',
            reedPlume: '#DFC486',
            soil: '#5A4331',
            moss: '#4C8F3F',
            stone: '#7A838C',
            shroomCap: '#D64A3E',
            shroomStem: '#EFE5D1',
            glow: '#B8FF5C'
        },
        autumn_reed: {
            grassPrimary: '#C68C3A',
            grassDeep: '#7C5324',
            grassTip: '#E8BC66',
            reedPlume: '#EFE0BE',
            soil: '#523B2B',
            moss: '#7E7B3A',
            stone: '#7E7A74',
            shroomCap: '#C85A2E',
            shroomStem: '#F2E7D2',
            glow: '#FFAE38'
        },
        moonlit_marsh: {
            grassPrimary: '#2F8A72',
            grassDeep: '#1B4F4A',
            grassTip: '#64C7A8',
            reedPlume: '#A7C4BE',
            soil: '#383B42',
            moss: '#2D6E5D',
            stone: '#5E6A75',
            shroomCap: '#4E7AD6',
            shroomStem: '#DCE6EE',
            glow: '#66FFE0'
        }
    };
    const pal = PALETTES[season] || PALETTES.emerald_meadow;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        hGrass: grassHeight,
        rSpread: 0.72 * clumpSpread,
        rMound: 0.66 * clumpSpread,
        hMound: 0.14 * clumpSpread,
        rMossPad: 0.56 * clumpSpread,
        hMossPad: 0.06 * clumpSpread,
        bladeBaseW: 0.056 * clumpSpread,
        reedHeight: grassHeight * 1.18,
        rPlume: 0.044 * clumpSpread,
        rockScale: 0.24 * clumpSpread,
        shroomScale: 0.14 * clumpSpread,
        hasRocksAndMushrooms
    });

    const matSoil = makeMat('mat_grass_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.92, metalness: 0.0,
        aoBottom: 0.55, aoTop: 1.0, weathering: roleProfile.weatheringPreset
    });
    const matMoss = makeMat('mat_grass_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.84, metalness: 0.02,
        aoBottom: 0.62, aoTop: 1.02
    });
    const matGrassPrimary = makeMat('mat_grass_blade_primary', 'primary_surface', {
        color: pal.grassPrimary, roughness: 0.50, metalness: 0.03,
        aoBottom: 0.50, aoTop: 1.06
    });
    const matGrassDeep = makeMat('mat_grass_blade_deep', 'primary_surface', {
        color: pal.grassDeep, roughness: 0.64, metalness: 0.02,
        aoBottom: 0.44, aoTop: 1.0
    });
    const matReedPlume = makeMat('mat_grass_reed_plume', 'secondary_trim', {
        color: pal.reedPlume, roughness: 0.74, metalness: 0.02,
        microKind: 'cloth_fold', aoBottom: 0.68, aoTop: 1.05
    });
    const matStone = makeMat('mat_grass_boulder', 'stone_mineral', {
        color: pal.stone, roughness: 0.86, metalness: 0.02,
        microKind: 'stone', aoBottom: 0.56, aoTop: 1.02
    });
    const matShroomCap = makeMat('mat_grass_shroom_cap', 'organic_skin', {
        color: pal.shroomCap, roughness: 0.34, metalness: 0.04,
        aoBottom: 0.65, aoTop: 1.06
    });
    const matShroomStem = makeMat('mat_grass_shroom_stem', 'organic_skin', {
        color: pal.shroomStem, roughness: 0.60, metalness: 0.02,
        aoBottom: 0.58, aoTop: 1.02
    });
    const matGlow = makeMat('mat_grass_firefly_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const tuftTex = makeFoliageAlphaTexture('grass_tuft', {
        size: 256, seed: 41, baseColor: pal.grassDeep, tipColor: pal.grassTip
    });
    const matUnderstory = makeMat('mat_grass_understory_card', 'primary_surface', {
        color: '#FFFFFF', map: tuftTex, alphaTest: 0.35,
        side: THREE.DoubleSide, roughness: 0.60, metalness: 0.02,
        aoBottom: 0.48, aoTop: 1.02
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.emerald_meadow;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_grass_soil) matByName.mat_grass_soil.color.set(p.soil);
        if (matByName.mat_grass_moss) matByName.mat_grass_moss.color.set(p.moss);
        if (matByName.mat_grass_blade_primary) matByName.mat_grass_blade_primary.color.set(p.grassPrimary);
        if (matByName.mat_grass_blade_deep) matByName.mat_grass_blade_deep.color.set(p.grassDeep);
        if (matByName.mat_grass_reed_plume) matByName.mat_grass_reed_plume.color.set(p.reedPlume);
        if (matByName.mat_grass_boulder) matByName.mat_grass_boulder.color.set(p.stone);
        if (matByName.mat_grass_shroom_cap) matByName.mat_grass_shroom_cap.color.set(p.shroomCap);
        if (matByName.mat_grass_shroom_stem) matByName.mat_grass_shroom_stem.color.set(p.shroomStem);
        if (matByName.mat_grass_firefly_glow) {
            matByName.mat_grass_firefly_glow.color.set(g);
            setDayEmissive(matByName.mat_grass_firefly_glow, g, 0.24);
            setNightEmissive(matByName.mat_grass_firefly_glow, g, 1.55);
        }
    });

    const soilProfile = [
        [0, 0],
        [L.rMound * 0.96, 0],
        [L.rMound, L.hMound * 0.36],
        [L.rMound * 0.90, L.hMound * 0.80],
        [L.rMound * 0.56, L.hMound * 0.98],
        [0, L.hMound]
    ];
    const soilGeo = makeLatheProfile(soilProfile, 18, [1.06, 1.0, 0.96]);
    const soilMound = markNamedPart(makeMesh('grass_soil_mound', soilGeo, matSoil));
    soilMound.position.set(0, 0, 0);
    animGroup.add(soilMound);

    const mossGeo = makeSmoothBlob(L.rMossPad, {
        wSeg: 14, hSeg: 10, amp: 0.08, freq: 2.4,
        scaleX: 1.08, scaleY: (L.hMossPad / L.rMossPad) * 1.45, scaleZ: 0.96, seed: 17
    });
    const mossPad = markNamedPart(makeMesh('grass_moss_pad', mossGeo, matMoss));
    mossPad.position.set(0.02 * clumpSpread, L.hMound * 0.86, -0.02 * clumpSpread);
    animGroup.add(mossPad);

    const buildBlade = (name, angleRad, rOrigin, hTarget, leanOut, bendSide, baseW, mat, seedTwist) => {
        const cx = Math.cos(angleRad);
        const cz = Math.sin(angleRad);
        const sx = -cz;
        const sz = cx;
        const y0 = L.hMound * 0.52;
        const x0 = cx * rOrigin;
        const z0 = cz * rOrigin;
        const pts = [
            [x0, y0, z0],
            [x0 + cx * leanOut * 0.16 + sx * bendSide * 0.18, y0 + hTarget * 0.34, z0 + cz * leanOut * 0.16 + sz * bendSide * 0.18],
            [x0 + cx * leanOut * 0.56 + sx * bendSide * 0.62, y0 + hTarget * 0.72, z0 + cz * leanOut * 0.56 + sz * bendSide * 0.62],
            [x0 + cx * leanOut + sx * bendSide, y0 + hTarget * 0.96, z0 + cz * leanOut + sz * bendSide]
        ];
        const radii = [baseW, baseW * 0.86, baseW * 0.48, 0.005];
        const bladeGeo = makeTaperedTube(pts, radii, 6, 5, {
            profile: 'ribbon',
            aspect: 0.24,
            twistDeg: seedTwist,
            normalHint: [cx, 0.25, cz]
        });
        const bladeMesh = makeMesh(name, bladeGeo, mat);
        animGroup.add(bladeMesh);
        return bladeMesh;
    };

    const outerCount = 12;
    for (let i = 0; i < outerCount; i++) {
        const ang = (i / outerCount) * Math.PI * 2 + (rand() - 0.5) * 0.24;
        const rOrg = L.rMound * (0.46 + rand() * 0.26);
        const hVal = L.hGrass * (0.74 + rand() * 0.26);
        const lean = L.rSpread * (0.36 + rand() * 0.22);
        const bend = (rand() - 0.5) * 0.14 * clumpSpread;
        const wVal = L.bladeBaseW * (0.90 + rand() * 0.28);
        const usePrimary = i % 3 !== 0;
        const b = buildBlade(
            `grass_blade_outer_${i + 1}`, ang, rOrg, hVal, lean, bend, wVal,
            usePrimary ? matGrassPrimary : matGrassDeep, (rand() - 0.5) * 28
        );
        if (i === 0) markNamedPart(b);
    }

    const innerCount = 8;
    for (let i = 0; i < innerCount; i++) {
        const ang = (i / innerCount) * Math.PI * 2 + 0.35 + (rand() - 0.5) * 0.28;
        const rOrg = L.rMound * (0.14 + rand() * 0.22);
        const hVal = L.hGrass * (0.88 + rand() * 0.22);
        const lean = L.rSpread * (0.18 + rand() * 0.16);
        const bend = (rand() - 0.5) * 0.10 * clumpSpread;
        const wVal = L.bladeBaseW * (0.84 + rand() * 0.22);
        const b = buildBlade(
            `grass_blade_inner_${i + 1}`, ang, rOrg, hVal, lean, bend, wVal,
            i % 2 === 0 ? matGrassDeep : matGrassPrimary, (rand() - 0.5) * 22
        );
        if (i === 0) markNamedPart(b);
    }

    const reedConfigs = [
        { ang: 0.62, rFrac: 0.34, hMul: 1.04, leanMul: 0.34 },
        { ang: 2.38, rFrac: 0.28, hMul: 0.96, leanMul: 0.28 },
        { ang: 4.45, rFrac: 0.38, hMul: 0.90, leanMul: 0.36 }
    ];
    for (let r = 0; r < reedConfigs.length; r++) {
        const cfg = reedConfigs[r];
        const cx = Math.cos(cfg.ang);
        const cz = Math.sin(cfg.ang);
        const x0 = cx * L.rMound * cfg.rFrac;
        const z0 = cz * L.rMound * cfg.rFrac;
        const y0 = L.hMound * 0.55;
        const hR = L.reedHeight * cfg.hMul;
        const leanR = L.rSpread * cfg.leanMul;
        const tipPos = [x0 + cx * leanR, y0 + hR * 0.88, z0 + cz * leanR];
        const stemPts = [
            [x0, y0, z0],
            [x0 + cx * leanR * 0.22, y0 + hR * 0.36, z0 + cz * leanR * 0.22],
            [x0 + cx * leanR * 0.62, y0 + hR * 0.68, z0 + cz * leanR * 0.62],
            tipPos
        ];
        const stemGeo = makeTaperedTube(stemPts, [0.018 * clumpSpread, 0.015 * clumpSpread, 0.012 * clumpSpread, 0.008 * clumpSpread], 6, 6, { profile: 'round' });
        const stemMesh = makeMesh(`reed_stalk_${r + 1}`, stemGeo, matGrassDeep);
        animGroup.add(stemMesh);

        const plumeLen = 0.22 * clumpSpread;
        const plumePts = [
            [0, 0],
            [L.rPlume * 0.58, plumeLen * 0.14],
            [L.rPlume, plumeLen * 0.42],
            [L.rPlume * 0.82, plumeLen * 0.76],
            [L.rPlume * 0.32, plumeLen * 0.94],
            [0, plumeLen]
        ];
        const plumeGeo = makeLatheProfile(plumePts, 10, [1.0, 1.0, 0.92]);
        const plumeMesh = makeMesh(`reed_plume_${r + 1}`, plumeGeo, matReedPlume);
        plumeMesh.position.set(tipPos[0] - cx * 0.02 * clumpSpread, tipPos[1] - 0.03 * clumpSpread, tipPos[2] - cz * 0.02 * clumpSpread);
        plumeMesh.rotation.set(cz * 0.34, 0, -cx * 0.34);
        if (r === 0) markNamedPart(plumeMesh);
        animGroup.add(plumeMesh);
    }

    const clumpAngles = [0.25, 1.85, 3.45, 5.05];
    for (let c = 0; c < clumpAngles.length; c++) {
        const ang = clumpAngles[c];
        const rClump = L.rMound * 0.66;
        const clumpMesh = makeGroundFoliageClump(`grass_understory_tuft_${c + 1}`, matUnderstory, {
            blades: 5,
            width: 0.32 * clumpSpread,
            height: 0.34 * clumpSpread,
            tiltDeg: 18
        });
        clumpMesh.position.set(Math.cos(ang) * rClump, L.hMound * 0.56, Math.sin(ang) * rClump);
        clumpMesh.rotation.y = ang + 0.4;
        animGroup.add(clumpMesh);
    }

    if (L.hasRocksAndMushrooms) {
        const rRockA = L.rockScale;
        const rockAGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
            { op: 'add', pos: [0, rRockA * 0.58, 0], r: [rRockA * 1.12, rRockA * 0.72, rRockA * 0.92] },
            { op: 'add', pos: [rRockA * 0.44, rRockA * 0.46, rRockA * 0.20], r: rRockA * 0.58 },
            { op: 'sub', pos: [-rRockA * 0.48, rRockA * 0.92, -rRockA * 0.22], r: rRockA * 0.38 }
        ], { resolution: 18, blend: 0.14, noiseAmp: 0.025, noiseFreq: 2.2, seed: 31 })));
        const rockA = markNamedPart(makeMesh('stealth_cover_boulder_main', rockAGeo, matStone));
        rockA.position.set(-L.rMound * 0.54, L.hMound * 0.24, L.rMound * 0.46);
        rockA.rotation.y = 0.42;
        animGroup.add(rockA);

        const trailDecalMat = makeCanvasDecal('mat_stealth_trail_rune', (ctx2d, w, h) => {
            ctx2d.clearRect(0, 0, w, h);
            ctx2d.fillStyle = 'rgba(42, 107, 54, 0.72)';
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
            ctx2d.fill();
            ctx2d.strokeStyle = '#D9F2A8';
            ctx2d.lineWidth = w * 0.055;
            ctx2d.beginPath();
            ctx2d.arc(w * 0.5, h * 0.5, w * 0.31, 0, Math.PI * 2);
            ctx2d.stroke();
            ctx2d.fillStyle = '#E8F7C4';
            ctx2d.beginPath();
            ctx2d.moveTo(w * 0.5, h * 0.22);
            ctx2d.quadraticCurveTo(w * 0.72, h * 0.48, w * 0.5, h * 0.78);
            ctx2d.quadraticCurveTo(w * 0.28, h * 0.48, w * 0.5, h * 0.22);
            ctx2d.fill();
        }, { width: 256, height: 256, clipCircle: true, roughness: 0.62, metalness: 0.04 });
        mountSurfaceDecal('stealth_boulder_leaf_mark', rockA, trailDecalMat, [rRockA * 0.76, rRockA * 0.76], {
            face: '+z', shape: 'circle', surfaceOffset: 0.006, conformToSurface: 'auto', parent: animGroup
        });

        const rRockB = L.rockScale * 0.68;
        const rockBGeo = bakeConvexEdgeHighlight(makeFaceted(makeImplicitBlob([
            { op: 'add', pos: [0, rRockB * 0.56, 0], r: [rRockB * 1.04, rRockB * 0.66, rRockB * 0.88] },
            { op: 'add', pos: [-rRockB * 0.34, rRockB * 0.42, rRockB * 0.16], r: rRockB * 0.52 }
        ], { resolution: 16, blend: 0.12, noiseAmp: 0.02, noiseFreq: 2.5, seed: 53 })));
        const rockB = makeMesh('stealth_cover_boulder_side', rockBGeo, matStone);
        rockB.position.set(L.rMound * 0.56, L.hMound * 0.26, -L.rMound * 0.38);
        rockB.rotation.y = -0.65;
        animGroup.add(rockB);

        const shroomSpecs = [
            { x: L.rMound * 0.54, z: L.rMound * 0.38, s: 1.0, tiltX: 0.12, tiltZ: -0.14 },
            { x: L.rMound * 0.66, z: L.rMound * 0.24, s: 0.72, tiltX: -0.08, tiltZ: -0.22 },
            { x: L.rMound * 0.42, z: L.rMound * 0.52, s: 0.58, tiltX: 0.18, tiltZ: 0.08 }
        ];
        for (let m = 0; m < shroomSpecs.length; m++) {
            const sp = shroomSpecs[m];
            const ms = L.shroomScale * sp.s;
            const stemH = ms * 1.15;
            const baseY = L.hMound * 0.64;
            const stemPts = [
                [sp.x, baseY, sp.z],
                [sp.x + sp.tiltZ * ms * 0.25, baseY + stemH * 0.55, sp.z + sp.tiltX * ms * 0.25],
                [sp.x + sp.tiltZ * ms * 0.48, baseY + stemH, sp.z + sp.tiltX * ms * 0.48]
            ];
            const stemGeo = makeTaperedTube(stemPts, [ms * 0.26, ms * 0.19, ms * 0.16], 5, 8, { profile: 'round' });
            const stemMesh = makeMesh(`stealth_shroom_stem_${m + 1}`, stemGeo, matShroomStem);
            animGroup.add(stemMesh);

            const rCap = ms * 0.68;
            const capH = ms * 0.52;
            const capProfile = [
                [0, 0],
                [rCap * 0.88, 0.006],
                [rCap, capH * 0.24],
                [rCap * 0.82, capH * 0.68],
                [rCap * 0.42, capH * 0.94],
                [0, capH]
            ];
            const capGeo = makeLatheProfile(capProfile, 12);
            const capMesh = makeMesh(`stealth_shroom_cap_${m + 1}`, capGeo, matShroomCap);
            const capX = sp.x + sp.tiltZ * ms * 0.48;
            const capY = baseY + stemH - ms * 0.08;
            const capZ = sp.z + sp.tiltX * ms * 0.48;
            capMesh.position.set(capX, capY, capZ);
            capMesh.rotation.set(sp.tiltX * 0.8, 0, -sp.tiltZ * 0.8);
            if (m === 0) markNamedPart(capMesh);
            animGroup.add(capMesh);

            const gillGeo = makeLatheProfile([
                [0, 0],
                [rCap * 0.72, 0.004],
                [rCap * 0.72, ms * 0.08],
                [0, ms * 0.10]
            ], 10);
            const gillMesh = makeMesh(`stealth_shroom_gill_${m + 1}`, gillGeo, matGlow, false);
            gillMesh.position.set(capX, capY - ms * 0.02, capZ);
            gillMesh.rotation.set(sp.tiltX * 0.8, 0, -sp.tiltZ * 0.8);
            animGroup.add(gillMesh);
        }

        const budConfigs = [
            { ang: 1.25, rFrac: 0.42, hMul: 0.74 },
            { ang: 3.12, rFrac: 0.36, hMul: 0.82 },
            { ang: 5.42, rFrac: 0.44, hMul: 0.68 }
        ];
        for (let b = 0; b < budConfigs.length; b++) {
            const bc = budConfigs[b];
            const cx = Math.cos(bc.ang);
            const cz = Math.sin(bc.ang);
            const x0 = cx * L.rMound * bc.rFrac;
            const z0 = cz * L.rMound * bc.rFrac;
            const y0 = L.hMound * 0.60;
            const hB = L.hGrass * bc.hMul;
            const tip = [x0 + cx * L.rSpread * 0.42, y0 + hB * 0.86, z0 + cz * L.rSpread * 0.42];
            const stalkGeo = makeTaperedTube([
                [x0, y0, z0],
                [x0 + cx * L.rSpread * 0.16, y0 + hB * 0.56, z0 + cz * L.rSpread * 0.16],
                [x0 + cx * L.rSpread * 0.34, y0 + hB * 0.96, z0 + cz * L.rSpread * 0.34],
                tip
            ], [0.011 * clumpSpread, 0.009 * clumpSpread, 0.007 * clumpSpread, 0.005 * clumpSpread], 6, 5, { profile: 'round' });
            const stalkMesh = makeMesh(`firefly_dew_stalk_${b + 1}`, stalkGeo, matGrassDeep);
            animGroup.add(stalkMesh);

            const rBud = 0.028 * clumpSpread;
            const budGeo = makeLatheProfile([
                [0, -rBud * 1.15],
                [rBud * 0.75, -rBud * 0.55],
                [rBud, 0],
                [rBud * 0.68, rBud * 0.68],
                [0, rBud * 1.05]
            ], 10);
            const budMesh = makeMesh(`firefly_dew_bud_${b + 1}`, budGeo, matGlow, false);
            budMesh.position.set(tip[0], tip[1] - rBud * 0.45, tip[2]);
            if (b === 0) markNamedPart(budMesh);
            animGroup.add(budMesh);
        }
    }

    addSocket('tile_center', animGroup, [0, L.hMound * 0.92, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup', 'vfx_status'] });
    addSocket('front_entry', animGroup, [0, L.hMound * 0.45, L.rSpread * 0.92], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_stealth_grass_volume', type: 'box', parentNode: animGroup, layer: 'foliage' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}