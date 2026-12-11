// Asset: giant_acorn | Pack: nature | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi giant oak acorn diorama on mossy forest mound with sculpted cupule scales, lobed oak leaves, and woodland details.
export const meta = {
    id: 'giant_acorn',
    name: 'Giant Acorn',
    pack: 'nature',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.5, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['nature_landmark', 'forest_shelter', 'night_glow'],
    sceneTags: ['acorn', 'giant', 'nature', 'forest', 'oak', 'diorama', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        season: { type: 'select', group: 'style', default: 'autumn_oak', options: ['autumn_oak', 'golden_harvest', 'enchanted_glade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        nutPlumpness: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.18, step: 0.06 },
        capStyle: { type: 'select', group: 'structure', default: 'classic_scales', options: ['classic_scales', 'mossy_crown', 'golden_gilded'] },
        hasForestDetails: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Autumn Giant Acorn', values: { season: 'autumn_oak', accentColor: '', nutPlumpness: 1.0, capStyle: 'classic_scales', hasForestDetails: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Forest Sprout Acorn', values: { season: 'autumn_oak', accentColor: '', nutPlumpness: 0.88, capStyle: 'classic_scales', hasForestDetails: false, nightMode: false, scale: 0.75 } },
        grand_max: { label: 'Gilded Harvest Relic', values: { season: 'golden_harvest', accentColor: '', nutPlumpness: 1.12, capStyle: 'golden_gilded', hasForestDetails: true, nightMode: false, scale: 1.35 } },
        night_or_state: { label: 'Enchanted Night Glade', values: { season: 'enchanted_glade', accentColor: '#00E5FF', nutPlumpness: 1.0, capStyle: 'mossy_crown', hasForestDetails: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Plump Mossy Acorn', values: { season: 'golden_harvest', accentColor: '#FF9E2C', nutPlumpness: 1.18, capStyle: 'mossy_crown', hasForestDetails: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['mossy_oak_stump', 'glowing_toadstool_cluster', 'woodland_squirrel_companion', 'fairytale_hollow_tree'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeSmoothBlob,
        makeTaperedTube, makeBeveledExtrude, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const season = pick(options.season, ['autumn_oak', 'golden_harvest', 'enchanted_glade'], 'autumn_oak');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const nutPlumpness = clamp(options.nutPlumpness, 0.82, 1.18, 1.0);
    const capStyle = pick(options.capStyle, ['classic_scales', 'mossy_crown', 'golden_gilded'], 'classic_scales');
    const hasForestDetails = options.hasForestDetails !== undefined ? Boolean(options.hasForestDetails) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.75, 1.35, 1.0);

    setAppliedOptions({ season, accentColor, nutPlumpness, capStyle, hasForestDetails, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, season
    });

    const PALETTES = {
        autumn_oak: { nut: '#9B582B', nutHighlight: '#B86E38', cap: '#5A3820', scaleTint: '#6E4628', moss: '#4E8F3E', leaf: '#C86428', stone: '#78808C', shroom: '#C93B4B', glow: '#FF9E2C' },
        golden_harvest: { nut: '#C68934', nutHighlight: '#DDA148', cap: '#6B4423', scaleTint: '#80532C', moss: '#649B3E', leaf: '#D99B2B', stone: '#84837D', shroom: '#D6642E', glow: '#FFBE42' },
        enchanted_glade: { nut: '#6D543D', nutHighlight: '#86694E', cap: '#3D3B36', scaleTint: '#4D4D42', moss: '#348C66', leaf: '#3BA88A', stone: '#687482', shroom: '#8A44B8', glow: '#00E5FF' }
    };
    const pal = PALETTES[season] || PALETTES.autumn_oak;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rNutBase = 0.68 * nutPlumpness * S;
    const nutHVal = 1.46 * S;
    const plinthHVal = 0.28 * S;
    const nutBotYVal = plinthHVal - 0.05 * S;
    const capBotYVal = nutBotYVal + nutHVal * 0.62;
    const capHVal = 0.76 * S;
    const capTopYVal = capBotYVal + capHVal;

    const L = strictLayout({
        S,
        rPlinth: Math.max(1.06 * S, rNutBase * 1.52),
        plinthH: plinthHVal,
        rNut: rNutBase,
        nutH: nutHVal,
        nutBotY: nutBotYVal,
        rCap: rNutBase * 1.14,
        capH: capHVal,
        capBotY: capBotYVal,
        capTopY: capTopYVal,
        rStem: 0.115 * S,
        stemH: 0.56 * S,
        rBadge: 0.20 * S,
        capStyle,
        hasForestDetails
    });

    const matSoil = makeMat('mat_acorn_soil', 'stone_mineral', { color: '#5E4430', roughness: 0.90, metalness: 0.02, microKind: 'stone' });
    const matStone = makeMat('mat_acorn_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone' });
    const matMoss = makeMat('mat_acorn_moss', 'primary_surface', { color: pal.moss, roughness: 0.86, metalness: 0.02, aoBottom: 0.58 });
    const matNut = makeMat('mat_acorn_nut', 'wood_natural', {
        color: pal.nut, roughness: 0.36, metalness: 0.04, clearcoat: 0.28, clearcoatRoughness: 0.32,
        microKind: 'wood', aoMode: 'warm', aoBottom: 0.68
    });
    const matCap = makeMat('mat_acorn_cap', 'wood_natural', {
        color: pal.cap, roughness: 0.82, metalness: 0.02, microKind: 'bark', aoMode: 'warm', aoBottom: 0.60
    });
    const matScale = makeMat('mat_acorn_scale', 'secondary_trim', {
        color: pal.scaleTint, roughness: 0.74, metalness: 0.03, microKind: 'bark', aoMode: 'warm'
    });
    const matLeaf = makeMat('mat_acorn_leaf', 'cloth_accent', { color: pal.leaf, roughness: 0.52, metalness: 0.02, aoMode: 'warm' });
    const matBrass = makeMat('mat_acorn_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCream = makeMat('mat_acorn_cream', 'organic_skin', { color: '#F3E7D3', roughness: 0.58, metalness: 0.02 });
    const matShroom = makeMat('mat_acorn_shroom_cap', 'cloth_accent', { color: pal.shroom, roughness: 0.42, metalness: 0.04 });
    const matGlow = makeMat('mat_acorn_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.24,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.24,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.season] || PALETTES.autumn_oak;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_acorn_nut) matByName.mat_acorn_nut.color.set(p.nut);
        if (matByName.mat_acorn_cap) matByName.mat_acorn_cap.color.set(p.cap);
        if (matByName.mat_acorn_scale) matByName.mat_acorn_scale.color.set(p.scaleTint);
        if (matByName.mat_acorn_moss) matByName.mat_acorn_moss.color.set(p.moss);
        if (matByName.mat_acorn_leaf) matByName.mat_acorn_leaf.color.set(p.leaf);
        if (matByName.mat_acorn_stone) matByName.mat_acorn_stone.color.set(p.stone);
        if (matByName.mat_acorn_shroom_cap) matByName.mat_acorn_shroom_cap.color.set(p.shroom);
        if (matByName.mat_acorn_glow) {
            matByName.mat_acorn_glow.color.set(g);
            setDayEmissive(matByName.mat_acorn_glow, g, 0.24);
            setNightEmissive(matByName.mat_acorn_glow, g, 1.55);
        }
    });

    // Primary 1: Mossy Forest Plinth Mound
    const plinthPts = [
        [0, 0],
        [L.rPlinth * 0.96, 0],
        [L.rPlinth * 1.00, L.plinthH * 0.34],
        [L.rPlinth * 0.94, L.plinthH * 0.78],
        [L.rPlinth * 0.84, L.plinthH],
        [0, L.plinthH]
    ];
    const plinthMesh = markNamedPart(makeMesh('acorn_plinth', makeLatheProfile(plinthPts, 24), matSoil));
    animGroup.add(plinthMesh);

    const mossTopPts = [
        [0, 0],
        [L.rPlinth * 0.86, 0],
        [L.rPlinth * 0.88, 0.055 * S],
        [L.rPlinth * 0.78, 0.095 * S],
        [0, 0.105 * S]
    ];
    const mossCap = makeMesh('acorn_moss_turf', makeLatheProfile(mossTopPts, 24), matMoss);
    mossCap.position.set(0, L.plinthH - 0.025 * S, 0);
    animGroup.add(mossCap);

    // Primary 2: Sculpted Giant Acorn Nut Body
    const nutPts = [
        [0, 0],
        [L.rNut * 0.16, L.nutH * 0.03],
        [L.rNut * 0.48, L.nutH * 0.12],
        [L.rNut * 0.78, L.nutH * 0.28],
        [L.rNut * 0.96, L.nutH * 0.48],
        [L.rNut * 1.00, L.nutH * 0.66],
        [L.rNut * 0.94, L.nutH * 0.84],
        [L.rNut * 0.74, L.nutH * 0.96],
        [0, L.nutH]
    ];
    const nutMesh = markNamedPart(makeMesh('acorn_nut_body', makeLatheProfile(nutPts, 26), matNut));
    nutMesh.position.set(0, L.nutBotY, 0);
    animGroup.add(nutMesh);

    // Grounding moss cushion collar cradling the base of the nut
    const mossPuffGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.35, scaleY: 0.65, scaleZ: 1.15, seed: 11 });
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + 0.25;
        const rOrbit = L.rNut * 0.56;
        const puff = makeMesh(`acorn_base_moss_${i + 1}`, mossPuffGeo, matMoss);
        puff.position.set(Math.cos(ang) * rOrbit, L.plinthH + 0.06 * S, Math.sin(ang) * rOrbit);
        puff.rotation.set((rand() - 0.5) * 0.14, ang, (rand() - 0.5) * 0.14);
        animGroup.add(puff);
    }
    mossPuffGeo.dispose();

    // Primary 3: Chunky Overhanging Cupule Cap + Rolled Rim
    const capPts = [
        [0, 0.06 * S],
        [L.rCap * 0.86, 0.01 * S],
        [L.rCap * 1.02, 0.05 * S],
        [L.rCap * 1.05, L.capH * 0.16],
        [L.rCap * 1.00, L.capH * 0.34],
        [L.rCap * 0.89, L.capH * 0.54],
        [L.rCap * 0.70, L.capH * 0.74],
        [L.rCap * 0.44, L.capH * 0.90],
        [L.rCap * 0.20, L.capH * 0.98],
        [0, L.capH]
    ];
    const capDome = markNamedPart(makeMesh('acorn_cap_dome', makeLatheProfile(capPts, 26), matCap));
    capDome.position.set(0, L.capBotY, 0);
    animGroup.add(capDome);

    const rimPts = [
        [L.rCap * 0.84, 0],
        [L.rCap * 1.03, 0],
        [L.rCap * 1.09, 0.055 * S],
        [L.rCap * 1.06, 0.125 * S],
        [L.rCap * 0.94, 0.145 * S],
        [L.rCap * 0.84, 0.08 * S],
        [L.rCap * 0.84, 0]
    ];
    const capBrim = markNamedPart(makeMesh('acorn_cap_brim', makeLatheProfile(rimPts, 26), matScale));
    capBrim.position.set(0, L.capBotY + 0.02 * S, 0);
    animGroup.add(capBrim);

    // Secondary 1: 3-Tier Staggered Sculpted Cupule Scales
    const scaleGeo = makeSmoothBlob(0.115 * S, { wSeg: 6, hSeg: 5, amp: 0.08, scaleX: 1.15, scaleY: 0.92, scaleZ: 0.56, seed: 23 });
    const tierDefs = [
        { u: 0.26, rFactor: 1.01, count: 10, phase: 0.0, pitch: 0.24 },
        { u: 0.52, rFactor: 0.88, count: 8, phase: 0.39, pitch: 0.52 },
        { u: 0.76, rFactor: 0.64, count: 6, phase: 0.18, pitch: 0.86 }
    ];
    let scaleIdx = 0;
    for (const tier of tierDefs) {
        const ty = L.capBotY + L.capH * tier.u;
        const rRing = L.rCap * tier.rFactor - 0.022 * S;
        for (let k = 0; k < tier.count; k++) {
            scaleIdx++;
            const ang = (k / tier.count) * Math.PI * 2 + tier.phase;
            const sc = makeMesh(`acorn_cupule_scale_${scaleIdx}`, scaleGeo, matScale);
            sc.position.set(Math.sin(ang) * rRing, ty, Math.cos(ang) * rRing);
            sc.rotation.set(0, ang, 0);
            sc.rotateX(-tier.pitch);
            animGroup.add(sc);
        }
    }
    scaleGeo.dispose();

    // Secondary 2: Flared Stem Collar & Gnarled Curved Peduncle
    const collarPts = [
        [0, 0],
        [L.rStem * 1.95, 0],
        [L.rStem * 1.65, 0.09 * S],
        [L.rStem * 1.18, 0.17 * S],
        [0, 0.17 * S]
    ];
    const stemCollar = markNamedPart(makeMesh('acorn_stem_collar', makeLatheProfile(collarPts, 16), matScale));
    stemCollar.position.set(0, L.capTopY - 0.05 * S, 0);
    animGroup.add(stemCollar);

    const stemPts = [
        [0, L.capTopY - 0.04 * S, 0],
        [-0.02 * S, L.capTopY + L.stemH * 0.32, 0.03 * S],
        [-0.10 * S, L.capTopY + L.stemH * 0.68, 0.08 * S],
        [-0.22 * S, L.capTopY + L.stemH * 0.96, 0.12 * S]
    ];
    const stemRadii = [L.rStem * 1.05, L.rStem * 0.86, L.rStem * 0.78, L.rStem * 1.08];
    const stemMesh = markNamedPart(makeMesh('acorn_stem', makeTaperedTube(stemPts, stemRadii, 12, 10, { capEnds: true }), matCap));
    animGroup.add(stemMesh);

    // Secondary 3: Hero Asymmetric Lobed Oak Leaves + Midribs
    const oakLeaf2D = [
        [0, 0],
        [0.09 * S, 0.06 * S],
        [0.19 * S, 0.14 * S],
        [0.14 * S, 0.22 * S],
        [0.26 * S, 0.34 * S],
        [0.18 * S, 0.44 * S],
        [0.24 * S, 0.58 * S],
        [0.12 * S, 0.68 * S],
        [0.0, 0.78 * S],
        [-0.12 * S, 0.68 * S],
        [-0.24 * S, 0.58 * S],
        [-0.18 * S, 0.44 * S],
        [-0.26 * S, 0.34 * S],
        [-0.14 * S, 0.22 * S],
        [-0.19 * S, 0.14 * S],
        [-0.09 * S, 0.06 * S]
    ];
    const leafGeo = makeBeveledExtrude(oakLeaf2D, 0.032 * S, 0.012 * S, { axis: 'y', cornerRadius: 0.016 * S });
    const leafConfigs = [
        { name: 'acorn_leaf_l', yaw: 0.72, pitch: 0.46, roll: -0.22, sc: 1.05 },
        { name: 'acorn_leaf_r', yaw: -1.85, pitch: 0.58, roll: 0.18, sc: 0.78 }
    ];
    for (const lc of leafConfigs) {
        const leafHolder = makeMesh(lc.name, leafGeo, matLeaf);
        leafHolder.position.set(0, L.capTopY + 0.06 * S, 0);
        leafHolder.rotation.set(lc.pitch, lc.yaw, lc.roll);
        leafHolder.scale.set(lc.sc, lc.sc, lc.sc);
        animGroup.add(leafHolder);

        const veinPts = [
            [0, 0.018 * S, 0.02 * S],
            [0, 0.024 * S, 0.36 * S * lc.sc],
            [0, 0.016 * S, 0.68 * S * lc.sc]
        ];
        const vein = makeMesh(`${lc.name}_vein`, makeTaperedTube(veinPts, [0.018 * S, 0.012 * S, 0.006 * S], 6, 6, { capEnds: true }), matScale);
        vein.position.set(0, L.capTopY + 0.06 * S, 0);
        vein.rotation.set(lc.pitch, lc.yaw, lc.roll);
        animGroup.add(vein);
    }
    leafGeo.dispose();

    // Structure Variant A: Cap Style ('mossy_crown' adds draped moss & spore buds; 'golden_gilded' adds brass rim & crown ring)
    if (capStyle === 'mossy_crown') {
        const crownMossGeo = makeSmoothBlob(0.22 * S, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 1.4, scaleY: 0.62, scaleZ: 1.1, seed: 41 });
        const mossSpots = [
            [-L.rCap * 0.56, L.capBotY + L.capH * 0.70, -L.rCap * 0.34, 0.42, -0.35],
            [-L.rCap * 0.76, L.capBotY + L.capH * 0.42, -L.rCap * 0.14, 0.25, -0.55],
            [-L.rCap * 0.32, L.capBotY + L.capH * 0.84, -L.rCap * 0.48, 0.55, -0.22],
            [L.rCap * 0.44, L.capBotY + L.capH * 0.76, -L.rCap * 0.42, 0.45, 0.32]
        ];
        mossSpots.forEach(([mx, my, mz, rx, rz], idx) => {
            const cm = makeMesh(`acorn_crown_moss_${idx + 1}`, crownMossGeo, matMoss);
            cm.position.set(mx, my, mz);
            cm.rotation.set(rx, idx * 0.7, rz);
            animGroup.add(cm);
        });
        crownMossGeo.dispose();

        const budGeo = makeSmoothBlob(0.052 * S, { wSeg: 8, hSeg: 6, amp: 0.08, seed: 52 });
        for (let b = 0; b < 3; b++) {
            const [bx, by, bz] = mossSpots[b];
            const bud = makeMesh(`acorn_crown_spore_${b + 1}`, budGeo, matGlow, false);
            bud.position.set(bx * 1.04, by + 0.11 * S, bz * 1.04);
            animGroup.add(bud);
        }
        budGeo.dispose();
    } else if (capStyle === 'golden_gilded') {
        const bandPts = [
            [L.rCap * 1.02, 0],
            [L.rCap * 1.12, 0.01 * S],
            [L.rCap * 1.13, 0.095 * S],
            [L.rCap * 1.02, 0.105 * S],
            [L.rCap * 1.02, 0]
        ];
        const brassBand = markNamedPart(makeMesh('acorn_gilded_band', makeLatheProfile(bandPts, 28), matBrass));
        brassBand.position.set(0, L.capBotY + 0.035 * S, 0);
        animGroup.add(brassBand);

        const studGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.075 * S, 0.075 * S, 0.065 * S, 0.02 * S, 1, 2.4));
        for (let s = 0; s < 8; s++) {
            const ang = (s / 8) * Math.PI * 2;
            const rStud = L.rCap * 1.12;
            const stud = makeMesh(`acorn_brass_rivet_${s + 1}`, studGeo, matBrass);
            stud.position.set(Math.sin(ang) * rStud, L.capBotY + 0.088 * S, Math.cos(ang) * rStud);
            stud.rotation.y = ang;
            animGroup.add(stud);
        }
        studGeo.dispose();

        const crownRingPts = [
            [L.rStem * 1.62, 0],
            [L.rStem * 2.15, 0.01 * S],
            [L.rStem * 2.10, 0.09 * S],
            [L.rStem * 1.56, 0.10 * S],
            [L.rStem * 1.62, 0]
        ];
        const crownRing = makeMesh('acorn_gilded_crown_ring', makeLatheProfile(crownRingPts, 20), matBrass);
        crownRing.position.set(0, L.capTopY - 0.02 * S, 0);
        animGroup.add(crownRing);
    }

    // Structure Variant B: Forest Details (Toadstools, Baby Acorn, Mossy Stones, Carved Oak-Crest Medallion)
    if (hasForestDetails) {
        // 1. Asymmetric Glowing Toadstool Cluster (clamped strictly inside plinth footprint)
        const shroomDefs = [
            { x: L.rPlinth * 0.56, z: L.rPlinth * 0.34, h: 0.38 * S, rCap: 0.19 * S, tiltZ: -0.14 },
            { x: L.rPlinth * 0.68, z: L.rPlinth * 0.14, h: 0.25 * S, rCap: 0.13 * S, tiltZ: -0.22 },
            { x: L.rPlinth * 0.44, z: L.rPlinth * 0.52, h: 0.20 * S, rCap: 0.11 * S, tiltZ: 0.12 }
        ];
        shroomDefs.forEach((sd, i) => {
            const stPts = [
                [sd.x, L.plinthH - 0.02 * S, sd.z],
                [sd.x + sd.tiltZ * 0.14 * S, L.plinthH + sd.h * 0.52, sd.z + 0.02 * S],
                [sd.x + sd.tiltZ * 0.28 * S, L.plinthH + sd.h, sd.z + 0.03 * S]
            ];
            const st = makeMesh(`forest_shroom_stem_${i + 1}`, makeTaperedTube(stPts, [sd.rCap * 0.34, sd.rCap * 0.26, sd.rCap * 0.22], 8, 8, { capEnds: true }), matCream);
            const capLathe = [
                [0, 0.02 * S],
                [sd.rCap * 0.92, 0],
                [sd.rCap * 1.04, sd.rCap * 0.22],
                [sd.rCap * 0.82, sd.rCap * 0.56],
                [sd.rCap * 0.42, sd.rCap * 0.78],
                [0, sd.rCap * 0.84]
            ];
            const sc = makeMesh(`forest_shroom_cap_${i + 1}`, makeLatheProfile(capLathe, 16), matShroom);
            sc.position.set(stPts[2][0], stPts[2][1] - 0.03 * S, stPts[2][2]);
            sc.rotation.z = sd.tiltZ;

            const gillGlow = makeMesh(`forest_shroom_glow_${i + 1}`, makeSmoothBlob(sd.rCap * 0.44, { wSeg: 8, hSeg: 6, amp: 0.05, scaleY: 0.42 }), matGlow, false);
            gillGlow.position.set(stPts[2][0], stPts[2][1] - 0.025 * S, stPts[2][2]);
            animGroup.add(st, sc, gillGlow);
        });

        // 2. Mossy Boulders (Front-Left + Back-Right for 360-degree storytelling)
        const rockDefs = [
            { x: -L.rPlinth * 0.58, z: L.rPlinth * 0.32, r: 0.19 * S, sx: 1.25, sy: 0.78, sz: 1.05, seed: 61 },
            { x: -L.rPlinth * 0.46, z: -L.rPlinth * 0.52, r: 0.22 * S, sx: 1.32, sy: 0.84, sz: 1.12, seed: 67 },
            { x: L.rPlinth * 0.48, z: -L.rPlinth * 0.54, r: 0.16 * S, sx: 1.18, sy: 0.72, sz: 1.08, seed: 73 }
        ];
        rockDefs.forEach((rd, idx) => {
            const rk = makeMesh(`forest_plinth_rock_${idx + 1}`, makeSmoothBlob(rd.r, { wSeg: 8, hSeg: 6, amp: 0.16, scaleX: rd.sx, scaleY: rd.sy, scaleZ: rd.sz, seed: rd.seed }), matStone);
            rk.position.set(rd.x, L.plinthH + rd.r * rd.sy * 0.42, rd.z);
            rk.rotation.y = idx * 1.1;
            animGroup.add(rk);
        });

        // 3. Fallen Baby Mini-Acorn nestled on Front-Left Plinth
        const miniX = -L.rPlinth * 0.36;
        const miniZ = L.rPlinth * 0.56;
        const miniY = L.plinthH + 0.11 * S;
        const miniNut = makeMesh('baby_acorn_nut', makeLatheProfile([
            [0, 0], [0.05 * S, 0.03 * S], [0.11 * S, 0.12 * S], [0.10 * S, 0.22 * S], [0, 0.25 * S]
        ], 14), matNut);
        miniNut.position.set(miniX, miniY, miniZ);
        miniNut.rotation.set(0.32, 0.45, -1.18);
        const miniCap = makeMesh('baby_acorn_cap', makeLatheProfile([
            [0, 0.02 * S], [0.125 * S, 0], [0.13 * S, 0.06 * S], [0.08 * S, 0.12 * S], [0, 0.14 * S]
        ], 14), matCap);
        miniCap.position.set(miniX - 0.12 * S, miniY + 0.05 * S, miniZ - 0.03 * S);
        miniCap.rotation.set(0.32, 0.45, -1.18);
        animGroup.add(miniNut, miniCap);

        // 4. Carved Woodland Oak-Crest Medallion + Braided Vine Cord on Front Face (+Z)
        const badgeCirclePts = [];
        for (let p = 0; p < 18; p++) {
            const a = (p / 18) * Math.PI * 2;
            badgeCirclePts.push([Math.cos(a) * L.rBadge, Math.sin(a) * L.rBadge]);
        }
        const badgeZ = L.rNut * 0.99;
        const badgeY = L.capBotY - 0.12 * S;
        const badgeMesh = markNamedPart(makeMesh('acorn_emblem_badge', makeBeveledExtrude(badgeCirclePts, 0.055 * S, 0.014 * S, { axis: 'z' }), matScale));
        badgeMesh.position.set(0, badgeY, badgeZ);
        animGroup.add(badgeMesh);

        const cordPts = [];
        for (let c = 0; c <= 16; c++) {
            const a = (c / 16) * Math.PI * 2;
            const rCord = L.rNut * 0.995;
            cordPts.push([Math.sin(a) * rCord, badgeY + 0.14 * S - Math.cos(a) * 0.04 * S, Math.cos(a) * rCord]);
        }
        const vineCord = makeMesh('acorn_vine_cord', makeTaperedTube(cordPts, 0.024 * S, 24, 6, { closed: true }), matMoss);
        animGroup.add(vineCord);

        const emblemMat = makeCanvasDecal('mat_acorn_emblem_decal', (ctx2d, w, h) => {
            const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
            ctx2d.fillStyle = '#4A2E1A';
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, r, 0, Math.PI * 2);
            ctx2d.fill();

            ctx2d.strokeStyle = '#E6B84C';
            ctx2d.lineWidth = w * 0.045;
            ctx2d.beginPath();
            ctx2d.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
            ctx2d.stroke();

            ctx2d.fillStyle = '#F0C860';
            ctx2d.beginPath();
            ctx2d.moveTo(cx, cy - r * 0.54);
            ctx2d.bezierCurveTo(cx + r * 0.36, cy - r * 0.24, cx + r * 0.34, cy + r * 0.28, cx, cy + r * 0.46);
            ctx2d.bezierCurveTo(cx - r * 0.34, cy + r * 0.28, cx - r * 0.36, cy - r * 0.24, cx, cy - r * 0.54);
            ctx2d.fill();

            ctx2d.strokeStyle = '#6E4222';
            ctx2d.lineWidth = w * 0.026;
            ctx2d.beginPath();
            ctx2d.moveTo(cx, cy - r * 0.38);
            ctx2d.lineTo(cx, cy + r * 0.52);
            ctx2d.moveTo(cx, cy - r * 0.10);
            ctx2d.lineTo(cx + r * 0.18, cy - r * 0.24);
            ctx2d.moveTo(cx, cy + r * 0.06);
            ctx2d.lineTo(cx - r * 0.18, cy - r * 0.08);
            ctx2d.stroke();
        }, { width: 512, height: 512, clipCircle: true, roughness: 0.36, metalness: 0.22 });

        mountSurfaceDecal('acorn_emblem_decal', badgeMesh, emblemMat, [L.rBadge * 1.72, L.rBadge * 1.72], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045 * S, parent: animGroup
        });
    }

    // Standard Sockets & Analytical Colliders
    addSocket('front_entry', animGroup, [0, L.plinthH, L.rPlinth * 0.88], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [-0.14 * S, L.capTopY + L.stemH * 0.85, 0.08 * S], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });
    addSocket('top_stack', animGroup, [0, L.capTopY + 0.02 * S, 0], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(plinthMesh, { name: 'col_acorn_plinth', type: 'box', parentNode: animGroup, layer: 'terrain' });
    addAutoCollider(nutMesh, { name: 'col_acorn_nut', type: 'capsule', parentNode: animGroup, layer: 'foliage' });
    addAutoCollider(capDome, { name: 'col_acorn_cap', type: 'sphere', parentNode: animGroup, layer: 'foliage' });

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