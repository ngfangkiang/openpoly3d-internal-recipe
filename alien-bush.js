// Asset: alien_bush | Pack: alien_exoplanet | OpenPoly3D V1.0 Recipe
// Bioluminescent Exoplanet Alien Bush (vinyl_chibi miniature diorama, static_diorama)
export const meta = {
    id: 'alien_bush',
    name: 'Bioluminescent Alien Bush',
    pack: 'alien_exoplanet',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['biome_scatter', 'bioluminescent_flora', 'night_glow'],
    sceneTags: ['alien', 'bush', 'shrub', 'flora', 'exoplanet', 'bioluminescent', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'nebula_teal', options: ['nebula_teal', 'crimson_spore', 'astral_violet'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        foliageSpread: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        canopyTiers: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasSporeTendrils: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Nebula Teal Bush',
            values: { colorway: 'nebula_teal', accentColor: '', foliageSpread: 1.0, canopyTiers: 2, hasSporeTendrils: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Sprout',
            values: { colorway: 'nebula_teal', accentColor: '', foliageSpread: 0.8, canopyTiers: 1, hasSporeTendrils: false, nightMode: false, scale: 0.8 }
        },
        grand_max: {
            label: 'Overgrown Crimson Bloom',
            values: { colorway: 'crimson_spore', accentColor: '', foliageSpread: 1.25, canopyTiers: 3, hasSporeTendrils: true, nightMode: false, scale: 1.25 }
        },
        night_or_state: {
            label: 'Astral Biolume Night',
            values: { colorway: 'astral_violet', accentColor: '#00E5FF', foliageSpread: 1.05, canopyTiers: 2, hasSporeTendrils: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Trimmed Spire Shrub',
            values: { colorway: 'crimson_spore', accentColor: '#FF9E2C', foliageSpread: 1.15, canopyTiers: 3, hasSporeTendrils: false, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['alien_crystal_cluster', 'exoplanet_fungus_tree', 'alien_spore_pod', 'exoplanet_basalt_arch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferWorldTerrainRoleProfile, makeMat, makeMesh, makeSmoothBlob,
        makeLatheProfile, makeTaperedTube, makeBeveledExtrude, makeImplicitBlob,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, registerMaterialEffect, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['nebula_teal', 'crimson_spore', 'astral_violet'], 'nebula_teal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const foliageSpread = clamp(options.foliageSpread, 0.8, 1.25, 1.0);
    const canopyTiers = clampInt(options.canopyTiers, 1, 3, 2);
    const hasSporeTendrils = options.hasSporeTendrils !== undefined ? Boolean(options.hasSporeTendrils) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, foliageSpread, canopyTiers, hasSporeTendrils, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        nebula_teal: {
            soil: '#3D354B', basalt: '#4E4B63', stem: '#5C3B66',
            foliageMain: '#1E9C89', foliageTrim: '#34C7A9', calyx: '#2B3A4E',
            coral: '#7B4FA3', glow: '#00E5FF'
        },
        crimson_spore: {
            soil: '#46343D', basalt: '#5A4A52', stem: '#4B2E3E',
            foliageMain: '#B83358', foliageTrim: '#E25B76', calyx: '#3A2A3B',
            coral: '#8A4B3C', glow: '#FF9E2C'
        },
        astral_violet: {
            soil: '#302D47', basalt: '#434160', stem: '#46326E',
            foliageMain: '#6A44B8', foliageTrim: '#986CE0', calyx: '#29304A',
            coral: '#3D6FA8', glow: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.nebula_teal;
    const glowHex = resolveHex(accentColor, pal.glow);

    const spreadS = S * foliageSpread;
    const L = strictLayout({
        S,
        spreadS,
        canopyTiers,
        hasSporeTendrils: hasSporeTendrils ? 1 : 0,
        rMound: 0.56 * spreadS,
        moundH: 0.16 * S,
        caudexH: 0.34 * S,
        rCaudexBase: 0.19 * S,
        rCaudexTop: 0.12 * S,
        tier1Y: 0.44 * S,
        tier2Y: 0.68 * S,
        tier3Y: 0.89 * S,
        topCanopyY: (canopyTiers === 3 ? 1.12 : canopyTiers === 2 ? 0.92 : 0.68) * S
    });

    const matSoil = makeMat('mat_alien_soil', 'stone_mineral', {
        color: pal.soil, roughness: 0.90, metalness: 0.02, microKind: 'stone', weathering: roleProfile.weatheringPreset
    });
    const matBasalt = makeMat('mat_alien_basalt', 'stone_mineral', {
        color: pal.basalt, roughness: 0.86, metalness: 0.04, microKind: 'stone'
    });
    const matStem = makeMat('mat_alien_stem', 'wood_natural', {
        color: pal.stem, roughness: 0.72, metalness: 0.04, microKind: 'bark'
    });
    const matFoliageMain = makeMat('mat_alien_foliage_main', 'primary_surface', {
        color: pal.foliageMain, roughness: 0.46, metalness: 0.06, microKind: 'hide_wrinkle', aoMode: 'cool'
    });
    const matFoliageTrim = makeMat('mat_alien_foliage_trim', 'secondary_trim', {
        color: pal.foliageTrim, roughness: 0.52, metalness: 0.05, microKind: 'cloth_fold'
    });
    const matCoral = makeMat('mat_alien_coral_growth', 'organic_skin', {
        color: pal.coral, roughness: 0.58, metalness: 0.04, microKind: 'scales'
    });
    const matCalyx = makeMat('mat_alien_calyx', 'metal_hardware', {
        color: pal.calyx, roughness: 0.28, metalness: 0.48, hdrMetalness: 0.78
    });
    const matGlow = makeMat('mat_alien_spore_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matGlow, { pulseHz: 0.65, pulseAmpRange: [0.78, 1.32] });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.nebula_teal;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_alien_soil) matByName.mat_alien_soil.color.set(p.soil);
        if (matByName.mat_alien_basalt) matByName.mat_alien_basalt.color.set(p.basalt);
        if (matByName.mat_alien_stem) matByName.mat_alien_stem.color.set(p.stem);
        if (matByName.mat_alien_foliage_main) matByName.mat_alien_foliage_main.color.set(p.foliageMain);
        if (matByName.mat_alien_foliage_trim) matByName.mat_alien_foliage_trim.color.set(p.foliageTrim);
        if (matByName.mat_alien_coral_growth) matByName.mat_alien_coral_growth.color.set(p.coral);
        if (matByName.mat_alien_calyx) matByName.mat_alien_calyx.color.set(p.calyx);
        if (matByName.mat_alien_spore_glow) {
            matByName.mat_alien_spore_glow.color.set(g);
            setDayEmissive(matByName.mat_alien_spore_glow, g, 0.28);
            setNightEmissive(matByName.mat_alien_spore_glow, g, 1.55);
        }
    });

    // 1. Exoplanet Soil Mound & Faceted Basalt Rocks (bottom >= 0)
    const moundGeo = makeLatheProfile([
        [0, 0],
        [L.rMound * 0.94, 0],
        [L.rMound, 0.03 * S],
        [L.rMound * 0.88, L.moundH * 0.68],
        [L.rMound * 0.56, L.moundH * 0.96],
        [0, L.moundH]
    ], lodSeg(18, 12));
    const moundMesh = markNamedPart(makeMesh('alien_soil_mound', moundGeo, matSoil));
    animGroup.add(moundMesh);

    const rockSpecs = [
        { name: 'basalt_rock_fl', pos: [-0.36 * spreadS, 0.065 * S, 0.28 * spreadS], r: 0.11 * S, sx: 1.25, sy: 0.72, sz: 0.95, ry: 0.4 },
        { name: 'basalt_rock_fr', pos: [0.34 * spreadS, 0.055 * S, 0.30 * spreadS], r: 0.095 * S, sx: 1.15, sy: 0.68, sz: 1.1, ry: -0.7 },
        { name: 'basalt_rock_b', pos: [-0.14 * spreadS, 0.072 * S, -0.38 * spreadS], r: 0.125 * S, sx: 1.32, sy: 0.76, sz: 0.92, ry: 1.1 }
    ];
    for (let i = 0; i < rockSpecs.length; i++) {
        const rk = rockSpecs[i];
        const rGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(rk.r, {
            wSeg: 8, hSeg: 6, amp: 0.18, scaleX: rk.sx, scaleY: rk.sy, scaleZ: rk.sz, seed: 101 + i * 17
        })));
        const rMesh = makeMesh(rk.name, rGeo, matBasalt);
        rMesh.position.set(rk.pos[0], rk.pos[1], rk.pos[2]);
        rMesh.rotation.set((rand() - 0.5) * 0.08, rk.ry, (rand() - 0.5) * 0.08);
        animGroup.add(rMesh);
    }

    // 2. Bulbous Vinyl Caudex Trunk, Flared Roots & Twisting Branches
    const caudexGeo = makeLatheProfile([
        [0, L.moundH * 0.45],
        [L.rCaudexBase * 1.12, L.moundH * 0.52],
        [L.rCaudexBase, L.moundH + 0.06 * S],
        [L.rCaudexBase * 0.82, L.moundH + L.caudexH * 0.48],
        [L.rCaudexTop * 1.05, L.moundH + L.caudexH * 0.85],
        [L.rCaudexTop * 0.75, L.moundH + L.caudexH],
        [0, L.moundH + L.caudexH + 0.02 * S]
    ], lodSeg(14, 10));
    const caudexMesh = markNamedPart(makeMesh('alien_caudex_trunk', caudexGeo, matStem));
    animGroup.add(caudexMesh);

    const rootAngles = [0.35, 1.92, 3.45, 5.05];
    for (let i = 0; i < rootAngles.length; i++) {
        const ang = rootAngles[i];
        const ca = Math.cos(ang), sa = Math.sin(ang);
        const rootPts = [
            [ca * 0.08 * S, L.moundH + 0.12 * S, sa * 0.08 * S],
            [ca * 0.22 * spreadS, L.moundH + 0.07 * S, sa * 0.22 * spreadS],
            [ca * 0.36 * spreadS, L.moundH * 0.62, sa * 0.36 * spreadS],
            [ca * 0.44 * spreadS, 0.03 * S, sa * 0.44 * spreadS]
        ];
        const rootGeo = makeTaperedTube(rootPts, [0.065 * S, 0.052 * S, 0.038 * S, 0.022 * S], lodSeg(10, 8), lodSeg(8, 6));
        animGroup.add(makeMesh(`alien_root_${i + 1}`, rootGeo, matStem));
    }

    const branchDefs = [
        { ang: 0.45, reach: 0.34 * spreadS, topY: L.tier1Y + 0.04 * S },
        { ang: 2.05, reach: 0.32 * spreadS, topY: L.tier1Y + 0.06 * S },
        { ang: 3.65, reach: 0.35 * spreadS, topY: L.tier1Y + 0.03 * S },
        { ang: 5.20, reach: 0.30 * spreadS, topY: L.tier1Y + 0.08 * S }
    ];
    for (let i = 0; i < branchDefs.length; i++) {
        const b = branchDefs[i];
        const ca = Math.cos(b.ang), sa = Math.sin(b.ang);
        const bPts = [
            [ca * 0.05 * S, L.moundH + 0.18 * S, sa * 0.05 * S],
            [ca * b.reach * 0.55, L.moundH + 0.25 * S, sa * b.reach * 0.55],
            [ca * b.reach, b.topY, sa * b.reach]
        ];
        const bGeo = makeTaperedTube(bPts, [0.055 * S, 0.042 * S, 0.028 * S], lodSeg(8, 6), lodSeg(8, 6));
        animGroup.add(makeMesh(`alien_branch_${i + 1}`, bGeo, matStem));
    }

    // 3. Rosette of Sculpted Alien Bract Fronds around Lower Collar
    const bractPts2D = [
        [-0.038 * S, 0],
        [-0.082 * S, 0.12 * S],
        [-0.064 * S, 0.24 * S],
        [0, 0.31 * S],
        [0.064 * S, 0.24 * S],
        [0.082 * S, 0.12 * S],
        [0.038 * S, 0]
    ];
    const bractGeo = makeBeveledExtrude(bractPts2D, 0.026 * S, 0.008 * S, { cornerRadius: 0.018 * S, bevelSegments: 2 });
    const bractCount = 6;
    for (let i = 0; i < bractCount; i++) {
        const ang = (i / bractCount) * Math.PI * 2 + 0.22;
        const frond = makeMesh(`alien_bract_frond_${i + 1}`, bractGeo, i % 2 === 0 ? matFoliageTrim : matFoliageMain);
        frond.position.set(Math.sin(ang) * 0.14 * S, L.moundH + 0.12 * S, Math.cos(ang) * 0.14 * S);
        frond.rotation.set(0, ang, 0);
        frond.rotateX(0.76 + (rand() - 0.5) * 0.12);
        animGroup.add(frond);
    }
    bractGeo.dispose();

    // 4. Hero Asymmetric Porous Spore-Coral Side Growth (back-right +X / -Z accent)
    const coralGeo = makeImplicitBlob([
        { op: 'add', a: [0, 0, 0], b: [0.04 * S, 0.15 * S, -0.02 * S], r: [0.085 * S, 0.062 * S] },
        { op: 'add', a: [0.03 * S, 0.04 * S, 0], b: [0.13 * S, 0.11 * S, -0.05 * S], r: [0.058 * S, 0.042 * S] },
        { op: 'add', a: [-0.02 * S, 0.05 * S, 0.02 * S], b: [-0.07 * S, 0.13 * S, 0.06 * S], r: [0.052 * S, 0.038 * S] },
        { op: 'sub', pos: [0.04 * S, 0.16 * S, -0.02 * S], r: 0.032 * S },
        { op: 'sub', pos: [0.13 * S, 0.12 * S, -0.05 * S], r: 0.022 * S }
    ], { resolution: 18, blend: 0.035 * S, noiseAmp: 0.008 * S, seed: 73 });
    const coralMesh = markNamedPart(makeMesh('alien_coral_outgrowth', coralGeo, matCoral));
    coralMesh.position.set(0.32 * spreadS, L.moundH * 0.72, -0.24 * spreadS);
    coralMesh.rotation.y = 0.55;
    animGroup.add(coralMesh);

    // 5. Layered Cloud-Puff Vinyl Alien Foliage Canopies (Tier 1 -> Tier 3)
    const canopyLobes = [];
    const tier1Specs = [
        { name: 'canopy_t1_front_l', pos: [0.24 * spreadS, L.tier1Y, 0.24 * spreadS], r: 0.24 * spreadS, sx: 1.18, sy: 0.80, sz: 1.12, mat: matFoliageMain },
        { name: 'canopy_t1_front_r', pos: [-0.26 * spreadS, L.tier1Y - 0.02 * S, 0.22 * spreadS], r: 0.23 * spreadS, sx: 1.15, sy: 0.78, sz: 1.10, mat: matFoliageTrim },
        { name: 'canopy_t1_side_l', pos: [0.32 * spreadS, L.tier1Y + 0.02 * S, -0.08 * spreadS], r: 0.22 * spreadS, sx: 1.12, sy: 0.82, sz: 1.18, mat: matFoliageTrim },
        { name: 'canopy_t1_back_r', pos: [-0.24 * spreadS, L.tier1Y + 0.01 * S, -0.24 * spreadS], r: 0.25 * spreadS, sx: 1.20, sy: 0.82, sz: 1.14, mat: matFoliageMain },
        { name: 'canopy_t1_back_l', pos: [0.12 * spreadS, L.tier1Y + 0.03 * S, -0.28 * spreadS], r: 0.22 * spreadS, sx: 1.14, sy: 0.80, sz: 1.12, mat: matFoliageMain }
    ];
    for (let i = 0; i < tier1Specs.length; i++) {
        const c = tier1Specs[i];
        const cGeo = makeSmoothBlob(c.r, { wSeg: lodSeg(12, 8), hSeg: lodSeg(10, 7), amp: 0.11, scaleX: c.sx, scaleY: c.sy, scaleZ: c.sz, seed: 211 + i * 29 });
        const cMesh = markNamedPart(makeMesh(c.name, cGeo, c.mat));
        cMesh.position.set(c.pos[0], c.pos[1], c.pos[2]);
        cMesh.rotation.set((rand() - 0.5) * 0.09, rand() * Math.PI, (rand() - 0.5) * 0.09);
        animGroup.add(cMesh);
        canopyLobes.push({ mesh: cMesh, pos: c.pos, r: c.r });
    }

    let heroTopLobe = canopyLobes[0].mesh;
    if (canopyTiers >= 2) {
        const tier2Specs = [
            { name: 'canopy_t2_hero', pos: [-0.06 * spreadS, L.tier2Y + 0.02 * S, 0.06 * spreadS], r: 0.26 * spreadS, sx: 1.14, sy: 0.86, sz: 1.10, mat: matFoliageMain },
            { name: 'canopy_t2_east', pos: [0.18 * spreadS, L.tier2Y - 0.04 * S, -0.06 * spreadS], r: 0.20 * spreadS, sx: 1.10, sy: 0.84, sz: 1.08, mat: matFoliageTrim },
            { name: 'canopy_t2_south', pos: [-0.14 * spreadS, L.tier2Y - 0.05 * S, -0.15 * spreadS], r: 0.19 * spreadS, sx: 1.12, sy: 0.82, sz: 1.06, mat: matFoliageTrim }
        ];
        for (let i = 0; i < tier2Specs.length; i++) {
            const c = tier2Specs[i];
            const cGeo = makeSmoothBlob(c.r, { wSeg: lodSeg(12, 8), hSeg: lodSeg(10, 7), amp: 0.12, scaleX: c.sx, scaleY: c.sy, scaleZ: c.sz, seed: 337 + i * 31 });
            const cMesh = markNamedPart(makeMesh(c.name, cGeo, c.mat));
            cMesh.position.set(c.pos[0], c.pos[1], c.pos[2]);
            cMesh.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI, (rand() - 0.5) * 0.08);
            animGroup.add(cMesh);
            canopyLobes.push({ mesh: cMesh, pos: c.pos, r: c.r });
            if (i === 0) heroTopLobe = cMesh;
        }
    }

    if (canopyTiers >= 3) {
        const tier3Specs = [
            { name: 'canopy_t3_crown', pos: [0.05 * spreadS, L.tier3Y, -0.02 * spreadS], r: 0.20 * spreadS, sx: 1.04, sy: 0.94, sz: 1.04, mat: matFoliageTrim },
            { name: 'canopy_t3_bud', pos: [-0.12 * spreadS, L.tier3Y - 0.06 * S, 0.10 * spreadS], r: 0.14 * spreadS, sx: 1.05, sy: 0.88, sz: 1.05, mat: matFoliageMain }
        ];
        for (let i = 0; i < tier3Specs.length; i++) {
            const c = tier3Specs[i];
            const cGeo = makeSmoothBlob(c.r, { wSeg: lodSeg(12, 8), hSeg: lodSeg(10, 7), amp: 0.10, scaleX: c.sx, scaleY: c.sy, scaleZ: c.sz, seed: 461 + i * 37 });
            const cMesh = markNamedPart(makeMesh(c.name, cGeo, c.mat));
            cMesh.position.set(c.pos[0], c.pos[1], c.pos[2]);
            animGroup.add(cMesh);
            if (i === 0) heroTopLobe = cMesh;
        }
    }

    // 6. Top-Down Bioluminescent Cellular Spot Decal on Hero Crown Lobe
    const spotDecalMat = makeCanvasDecal('mat_alien_crown_spots', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5;
        const grad = ctx2d.createRadialGradient(cx, cy, w * 0.04, cx, cy, w * 0.46);
        grad.addColorStop(0, glowHex);
        grad.addColorStop(0.45, pal.foliageTrim);
        grad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx2d.fillStyle = grad;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, w * 0.44, 0, Math.PI * 2);
        ctx2d.fill();

        const spots = [[0, 0, 0.11], [0.22, -0.14, 0.07], [-0.20, 0.16, 0.075], [0.16, 0.22, 0.055], [-0.18, -0.18, 0.06]];
        ctx2d.fillStyle = '#FFFFFF';
        for (const [ox, oy, rr] of spots) {
            ctx2d.globalAlpha = 0.72;
            ctx2d.beginPath();
            ctx2d.arc(cx + ox * w, cy + oy * h, rr * w, 0, Math.PI * 2);
            ctx2d.fill();
        }
        ctx2d.globalAlpha = 1.0;
    }, {
        size: 256, clipCircle: true, roughness: 0.24, metalness: 0.05,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    mountSurfaceDecal('alien_crown_spot_decal', heroTopLobe, spotDecalMat, [0.24 * S, 0.24 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.005 * S, conformToSurface: 'auto', parent: animGroup
    });

    // 7. Bioluminescent Spore Berries & Chitinous Calyx Cups (All-Around 4-View Detail)
    const calyxGeo = makeLatheProfile([
        [0, -0.02 * S],
        [0.022 * S, -0.015 * S],
        [0.052 * S, 0.018 * S],
        [0.044 * S, 0.036 * S],
        [0, 0.024 * S]
    ], lodSeg(10, 8));
    const berryGeo = makeLatheProfile([
        [0, 0.01 * S],
        [0.044 * S, 0.032 * S],
        [0.048 * S, 0.064 * S],
        [0.028 * S, 0.095 * S],
        [0, 0.106 * S]
    ], lodSeg(10, 8));

    const berryPlacements = [
        { pos: [0.34 * spreadS, L.tier1Y + 0.09 * S, 0.28 * spreadS], rot: [0.42, 0.65, -0.35] },
        { pos: [-0.34 * spreadS, L.tier1Y + 0.07 * S, 0.26 * spreadS], rot: [0.38, -0.72, 0.32] },
        { pos: [-0.28 * spreadS, L.tier1Y + 0.11 * S, -0.30 * spreadS], rot: [-0.45, 0.55, 0.28] },
        { pos: [0.26 * spreadS, L.tier1Y + 0.12 * S, -0.26 * spreadS], rot: [-0.40, -0.60, -0.30] }
    ];
    if (canopyTiers >= 2) {
        berryPlacements.push(
            { pos: [0.06 * spreadS, L.tier2Y + 0.14 * S, 0.22 * spreadS], rot: [0.32, 0.2, -0.14] },
            { pos: [-0.18 * spreadS, L.tier2Y + 0.12 * S, -0.14 * spreadS], rot: [-0.34, 0.4, 0.22] }
        );
    }
    for (let i = 0; i < berryPlacements.length; i++) {
        const bp = berryPlacements[i];
        const cup = makeMesh(`alien_calyx_${i + 1}`, calyxGeo, matCalyx);
        cup.position.set(bp.pos[0], bp.pos[1], bp.pos[2]);
        cup.rotation.set(bp.rot[0], bp.rot[1], bp.rot[2]);
        const pod = makeMesh(`alien_berry_pod_${i + 1}`, berryGeo, matGlow, false);
        pod.position.set(bp.pos[0], bp.pos[1], bp.pos[2]);
        pod.rotation.set(bp.rot[0], bp.rot[1], bp.rot[2]);
        animGroup.add(cup, pod);
    }
    calyxGeo.dispose();
    berryGeo.dispose();

    // 8. Optional Bioluminescent Spore Tendrils (Structure Knob: hasSporeTendrils)
    if (hasSporeTendrils) {
        const tipBulbGeo = makeLatheProfile([
            [0, -0.02 * S],
            [0.042 * S, 0.005 * S],
            [0.052 * S, 0.045 * S],
            [0.028 * S, 0.088 * S],
            [0, 0.102 * S]
        ], lodSeg(10, 8));
        const collarGeo = makeLatheProfile([
            [0, -0.015 * S],
            [0.036 * S, -0.01 * S],
            [0.040 * S, 0.015 * S],
            [0.022 * S, 0.025 * S],
            [0, 0.02 * S]
        ], lodSeg(10, 8));

        const baseY = canopyTiers >= 2 ? L.tier2Y : L.tier1Y;
        const tendrilDefs = [
            {
                pts: [
                    [0.08 * spreadS, baseY + 0.04 * S, 0.06 * spreadS],
                    [0.24 * spreadS, baseY + 0.26 * S, 0.18 * spreadS],
                    [0.34 * spreadS, baseY + 0.42 * S, 0.22 * spreadS]
                ],
                tipRot: [0.35, 0.5, -0.35]
            },
            {
                pts: [
                    [-0.10 * spreadS, baseY + 0.06 * S, -0.04 * spreadS],
                    [-0.26 * spreadS, baseY + 0.30 * S, -0.14 * spreadS],
                    [-0.32 * spreadS, baseY + 0.48 * S, -0.18 * spreadS]
                ],
                tipRot: [-0.28, -0.4, 0.38]
            },
            {
                pts: [
                    [-0.04 * spreadS, baseY + 0.05 * S, 0.10 * spreadS],
                    [-0.14 * spreadS, baseY + 0.24 * S, 0.26 * spreadS],
                    [-0.18 * spreadS, baseY + 0.38 * S, 0.32 * spreadS]
                ],
                tipRot: [0.46, -0.25, 0.18]
            }
        ];
        for (let i = 0; i < tendrilDefs.length; i++) {
            const td = tendrilDefs[i];
            const tGeo = makeTaperedTube(td.pts, [0.028 * S, 0.020 * S, 0.014 * S], lodSeg(10, 7), lodSeg(8, 6));
            animGroup.add(markNamedPart(makeMesh(`alien_spore_tendril_${i + 1}`, tGeo, matStem)));
            const tip = td.pts[td.pts.length - 1];
            const collar = makeMesh(`alien_tendril_collar_${i + 1}`, collarGeo, matCalyx);
            collar.position.set(tip[0], tip[1], tip[2]);
            collar.rotation.set(td.tipRot[0], td.tipRot[1], td.tipRot[2]);
            const bulb = markNamedPart(makeMesh(`alien_tendril_bulb_${i + 1}`, tipBulbGeo, matGlow, false));
            bulb.position.set(tip[0], tip[1], tip[2]);
            bulb.rotation.set(td.tipRot[0], td.tipRot[1], td.tipRot[2]);
            animGroup.add(collar, bulb);
        }
        tipBulbGeo.dispose();
        collarGeo.dispose();
    }

    // 9. Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.moundH * 0.5, L.rMound + 0.10 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('canopy_top', animGroup, [0, L.topCanopyY, 0], [0, 0, 0], { accepts: ['vfx_status', 'pickup'] });

    addAutoCollider(moundMesh, { name: 'col_alien_bush_base', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(animGroup, { name: 'col_alien_bush_canopy', type: 'sphere', parentNode: animGroup, layer: 'foliage' });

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