// Asset: sapphire | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Royal Cut Star-Sapphire Relic with Faceted Crystal Shell, Inner Asterism Core, Ornate Setting & Orbiting Halo
export const meta = {
    id: 'sapphire',
    name: 'Royal Cut Sapphire',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.26, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'treasure_gem'],
    sceneTags: ['sapphire', 'gem', 'crystal', 'relic', 'loot', 'pickup', 'treasure', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'epic', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        facetSides: { type: 'number', group: 'proportion', default: 8, min: 6, max: 10, step: 2 },
        hasCrownSetting: { type: 'boolean', group: 'structure', default: true },
        hasOrbitRing: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Royal Star Sapphire', values: { rarity: 'epic', accentColor: '', facetSides: 8, hasCrownSetting: true, hasOrbitRing: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Uncut Pocket Gem', values: { rarity: 'rare', accentColor: '', facetSides: 6, hasCrownSetting: false, hasOrbitRing: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Imperial Crown Relic', values: { rarity: 'legendary', accentColor: '', facetSides: 10, hasCrownSetting: true, hasOrbitRing: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Astral Night Sapphire', values: { rarity: 'epic', accentColor: '#00E5FF', facetSides: 8, hasCrownSetting: true, hasOrbitRing: false, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Hex Pedestal Jewel', values: { rarity: 'legendary', accentColor: '#3B6BFF', facetSides: 6, hasCrownSetting: true, hasOrbitRing: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['ruby_heart_gem', 'emerald_prism_relic', 'golden_elixir_flask', 'stylized_treasure_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox, makeFaceted,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'epic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const facetSides = clampInt(options.facetSides, 6, 10, 8);
    const hasCrownSetting = options.hasCrownSetting !== undefined ? Boolean(options.hasCrownSetting) : true;
    const hasOrbitRing = options.hasOrbitRing !== undefined ? Boolean(options.hasOrbitRing) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, facetSides, hasCrownSetting, hasOrbitRing, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack, archetype: meta.archetype,
        sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { gem: '#2563EB', core: '#38BDF8', girdle: '#1E3A8A', metal: '#B8C4D0', velvet: '#2C2A4A', stone: '#68707C' },
        epic: { gem: '#1D4ED8', core: '#00D8FF', girdle: '#172554', metal: '#D4A24C', velvet: '#3B234A', stone: '#58606E' },
        legendary: { gem: '#2F6FD6', core: '#5CE1FF', girdle: '#1E2A6E', metal: '#E6B84C', velvet: '#4A1D3D', stone: '#4B5260' }
    };
    const pal = PALETTES[rarity] || PALETTES.epic;
    const coreHex = resolveHex(accentColor, pal.core);
    const gemHex = resolveHex(accentColor, pal.gem);

    const plinthH = hasCrownSetting ? 0.115 * S : 0.024 * S;
    const gemBotY = hasCrownSetting ? 0.096 * S : 0.016 * S;
    const pavilionH = 0.145 * S;
    const girdleBandH = 0.024 * S;
    const crownH = 0.096 * S;
    const girdleY = gemBotY + pavilionH;
    const gemTopY = girdleY + girdleBandH + crownH;
    const gemCenterY = gemBotY + (pavilionH + girdleBandH + crownH) * 0.52;

    const L = strictLayout({
        S,
        facetSides,
        rGem: 0.136 * S,
        rTable: 0.078 * S,
        rCore: 0.068 * S,
        rPlinth: 0.152 * S,
        rPad: 0.074 * S,
        rOrbit: 0.194 * S,
        plinthH,
        gemBotY,
        pavilionH,
        girdleBandH,
        crownH,
        girdleY,
        gemTopY,
        gemCenterY
    });

    const matOuterGem = makeMat('mat_sapphire_outer', 'glass_clear', {
        color: gemHex, roughness: 0.08, metalness: 0.18, clearcoat: 0.85, clearcoatRoughness: 0.08,
        transparent: true, opacity: 0.56, side: THREE.FrontSide, depthWrite: false
    });
    const matCore = makeMat('mat_sapphire_core', 'emissive_core', {
        color: coreHex, roughness: 0.14, metalness: 0.10,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.35 : 0.34,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.34,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matGirdle = makeMat('mat_sapphire_girdle', 'secondary_trim', {
        color: pal.girdle, roughness: 0.16, metalness: 0.36, hdrMetalness: 0.65
    });
    const matMetal = makeMat('mat_setting_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90,
        weathering: roleProfile.weatheringPreset
    });
    const matOrbitMetal = makeMat('mat_orbit_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.92,
        aoAxis: 'radial_y'
    });
    const matVelvet = makeMat('mat_plinth_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.86, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matStone = makeMat('mat_plinth_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.84, metalness: 0.02, microKind: 'stone'
    });
    const matCrestDecal = makeCanvasDecal('mat_sapphire_crest', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#172554';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E6B84C';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#5CE1FF';
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4 - Math.PI * 0.5;
            const rad = i % 2 === 0 ? r * 0.68 : r * 0.28;
            const px = cx + Math.cos(ang) * rad;
            const py = cy + Math.sin(ang) * rad;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.14, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.28, metalness: 0.45 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.epic;
        const cHex = rHex(applied.accentColor, p.core);
        const gHex = rHex(applied.accentColor, p.gem);
        if (matByName.mat_sapphire_outer) matByName.mat_sapphire_outer.color.set(gHex);
        if (matByName.mat_sapphire_girdle) matByName.mat_sapphire_girdle.color.set(p.girdle);
        if (matByName.mat_setting_metal) matByName.mat_setting_metal.color.set(p.metal);
        if (matByName.mat_orbit_metal) matByName.mat_orbit_metal.color.set(p.metal);
        if (matByName.mat_plinth_velvet) matByName.mat_plinth_velvet.color.set(p.velvet);
        if (matByName.mat_plinth_stone) matByName.mat_plinth_stone.color.set(p.stone);
        if (matByName.mat_sapphire_core) {
            matByName.mat_sapphire_core.color.set(cHex);
            setDayEmissive(matByName.mat_sapphire_core, cHex, 0.34);
            setNightEmissive(matByName.mat_sapphire_core, cHex, 1.35);
        }
    });

    const evalGemOuterR = (y) => {
        if (y <= L.gemBotY) return 0.016 * S;
        if (y < L.girdleY) {
            const t = (y - L.gemBotY) / L.pavilionH;
            return 0.016 * S + (L.rGem - 0.016 * S) * Math.pow(t, 0.88);
        }
        if (y <= L.girdleY + L.girdleBandH) return L.rGem;
        const t = Math.min(1, (y - (L.girdleY + L.girdleBandH)) / L.crownH);
        return L.rGem + (L.rTable - L.rGem) * t;
    };

    const restPadGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rPad * 0.96, 0], [L.rPad, 0.014 * S], [L.rPad * 0.82, 0.024 * S], [0, 0.020 * S]
    ], 16));
    const restPad = markNamedPart(makeMesh('sapphire_rest_pad', restPadGeo, matVelvet));
    restPad.position.set(0, hasCrownSetting ? L.plinthH - 0.014 * S : 0, 0);
    animGroup.add(restPad);
    restPadGeo.dispose();

    const outerCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, L.gemBotY],
        [0.018 * S, L.gemBotY + 0.004 * S],
        [L.rGem * 0.62, L.gemBotY + L.pavilionH * 0.54],
        [L.rGem, L.girdleY],
        [L.rGem, L.girdleY + L.girdleBandH],
        [L.rGem * 0.86, L.girdleY + L.girdleBandH + L.crownH * 0.56],
        [L.rTable, L.gemTopY],
        [0, L.gemTopY]
    ], L.facetSides)), 0.16);
    animGroup.add(markNamedPart(makeMesh('sapphire_outer_crystal', outerCrystalGeo, matOuterGem, false)));
    outerCrystalGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.gemCenterY, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        limitsDeg: { y: [-360, 360] },
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.006 * S, bobHz: 0.75 }
    });
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.072 * S],
        [L.rCore * 0.74, -0.024 * S],
        [L.rCore, 0.004 * S],
        [L.rCore * 0.68, 0.044 * S],
        [0, 0.068 * S]
    ], L.facetSides)), 0.14);
    corePivot.add(markNamedPart(makeMesh('sapphire_inner_core', coreGeo, matCore, false)));
    coreGeo.dispose();

    const starRayGeo = makeFaceted(makeRoundedBox(L.rCore * 1.65, 0.012 * S, 0.012 * S, 0.003 * S, 1, 2.2));
    for (let i = 0; i < 3; i++) {
        const ray = makeMesh(`sapphire_star_axis_${i + 1}`, starRayGeo, matCore, false);
        ray.rotation.set(0.18 * (i - 1), (i * Math.PI) / 3, 0.25 * (i % 2 === 0 ? 1 : -1));
        corePivot.add(ray);
    }
    starRayGeo.dispose();

    const tableCapGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, L.gemTopY + 0.001 * S],
        [L.rTable * 0.88, L.gemTopY + 0.001 * S],
        [L.rTable * 0.74, L.gemTopY + 0.009 * S],
        [0, L.gemTopY + 0.009 * S]
    ], L.facetSides)), 0.14);
    animGroup.add(markNamedPart(makeMesh('sapphire_table_cap', tableCapGeo, matGirdle)));
    tableCapGeo.dispose();

    const girdleGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [L.rGem * 0.96, L.girdleY - 0.004 * S],
        [L.rGem + 0.007 * S, L.girdleY + 0.002 * S],
        [L.rGem + 0.007 * S, L.girdleY + L.girdleBandH - 0.002 * S],
        [L.rGem * 0.96, L.girdleY + L.girdleBandH + 0.004 * S]
    ], L.facetSides)), 0.14);
    animGroup.add(markNamedPart(makeMesh('sapphire_girdle_band', girdleGeo, matGirdle)));
    girdleGeo.dispose();

    const culetGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.gemBotY - 0.006 * S],
        [0.026 * S, L.gemBotY + 0.002 * S],
        [0.036 * S, L.gemBotY + 0.022 * S],
        [0, L.gemBotY + 0.022 * S]
    ], 12));
    animGroup.add(markNamedPart(makeMesh('sapphire_culet_cap', culetGeo, matMetal)));
    culetGeo.dispose();

    const studGeo = new THREE.SphereGeometry(0.009 * S, 8, 6);
    for (let i = 0; i < 6; i++) {
        const ang = (i * Math.PI) / 3;
        const stud = makeMesh(`sapphire_girdle_stud_${i + 1}`, studGeo, matMetal);
        stud.position.set(
            Math.cos(ang) * (L.rGem + 0.007 * S),
            L.girdleY + L.girdleBandH * 0.5,
            Math.sin(ang) * (L.rGem + 0.007 * S)
        );
        animGroup.add(stud);
    }
    studGeo.dispose();

    const sideSpecs = [
        { ang: 0.42, tilt: 0.48, h: 0.088 * S, r: 0.026 * S },
        { ang: 2.52, tilt: 0.56, h: 0.072 * S, r: 0.022 * S },
        { ang: 4.38, tilt: 0.44, h: 0.078 * S, r: 0.024 * S }
    ];
    sideSpecs.forEach((sc, idx) => {
        const sideGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, 0], [sc.r * 0.85, sc.h * 0.12], [sc.r, sc.h * 0.65], [0, sc.h]
        ], 6)), 0.14);
        const shard = makeMesh(`sapphire_side_crystal_${idx + 1}`, sideGeo, matGirdle);
        const yBase = L.gemBotY + L.pavilionH * 0.34;
        const rBase = evalGemOuterR(yBase) - 0.006 * S;
        shard.position.set(Math.cos(sc.ang) * rBase, yBase, Math.sin(sc.ang) * rBase);
        shard.rotation.set(Math.sin(sc.ang) * sc.tilt, -sc.ang, -Math.cos(sc.ang) * sc.tilt);
        animGroup.add(shard);
        sideGeo.dispose();
    });

    if (hasCrownSetting) {
        const plinthGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rPlinth, 0],
            [L.rPlinth, 0.028 * S],
            [L.rPlinth * 0.88, 0.042 * S],
            [L.rPlinth * 0.84, L.plinthH - 0.024 * S],
            [L.rPlinth * 0.92, L.plinthH - 0.006 * S],
            [L.rPlinth * 0.78, L.plinthH],
            [0, L.plinthH - 0.016 * S]
        ], 16));
        animGroup.add(markNamedPart(makeMesh('sapphire_plinth_base', plinthGeo, matStone)));
        plinthGeo.dispose();

        const botTrimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rPlinth * 0.96, 0.006 * S], [L.rPlinth + 0.008 * S, 0.010 * S],
            [L.rPlinth + 0.008 * S, 0.024 * S], [L.rPlinth * 0.96, 0.028 * S]
        ], 16));
        animGroup.add(makeMesh('sapphire_plinth_trim_bot', botTrimGeo, matMetal));
        botTrimGeo.dispose();

        const topTrimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rPlinth * 0.86, L.plinthH - 0.022 * S], [L.rPlinth * 0.96, L.plinthH - 0.016 * S],
            [L.rPlinth * 0.96, L.plinthH - 0.002 * S], [L.rPlinth * 0.82, L.plinthH + 0.002 * S]
        ], 16));
        animGroup.add(makeMesh('sapphire_plinth_trim_top', topTrimGeo, matMetal));
        topTrimGeo.dispose();

        const footGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.022 * S, 0.036 * S, 0.006 * S, 2, 2.3));
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const foot = makeMesh(`sapphire_plinth_foot_${i + 1}`, footGeo, matMetal);
            foot.position.set(Math.cos(ang) * L.rPlinth * 0.92, 0.011 * S, Math.sin(ang) * L.rPlinth * 0.92);
            foot.rotation.y = -ang;
            animGroup.add(foot);
        }
        footGeo.dispose();

        const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.064 * S, 0.018 * S, 0.005 * S, 2, 2.4));
        const plaqueMesh = markNamedPart(makeMesh('sapphire_plinth_plaque', plaqueGeo, matMetal));
        plaqueMesh.position.set(0, L.plinthH * 0.48, L.rPlinth * 0.84);
        animGroup.add(plaqueMesh);
        plaqueGeo.dispose();

        mountSurfaceDecal('sapphire_crest_decal', plaqueMesh, matCrestDecal, [0.052 * S, 0.052 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
        });

        const tipGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.028 * S, 0.022 * S, 0.007 * S, 2, 2.4));
        for (let i = 0; i < 4; i++) {
            const ang = (i * 0.5 + 0.25) * Math.PI;
            const c = Math.cos(ang), s = Math.sin(ang);
            const yBot = L.plinthH * 0.72;
            const yTop = L.girdleY + L.girdleBandH + L.crownH * 0.34;
            const prongPts = [];
            for (let k = 0; k <= 6; k++) {
                const t = k / 6;
                const y = yBot + t * (yTop - yBot);
                const rClear = evalGemOuterR(y) + (t < 0.85 ? 0.012 * S : 0.007 * S);
                const rAnchor = L.rPlinth * 0.78 * (1 - t) + rClear * t;
                const r = Math.max(rClear, rAnchor);
                prongPts.push([c * r, y, s * r]);
            }
            const prongGeo = bakeConvexEdgeHighlight(makeTaperedTube(prongPts, [0.012 * S, 0.010 * S, 0.008 * S], 12, 6, { profile: 'strap' }));
            animGroup.add(markNamedPart(makeMesh(`sapphire_prong_${i + 1}`, prongGeo, matMetal)));
            prongGeo.dispose();

            const lastPt = prongPts[prongPts.length - 1];
            const tip = makeMesh(`sapphire_prong_tip_${i + 1}`, tipGeo, matMetal);
            tip.position.set(lastPt[0], lastPt[1] + 0.004 * S, lastPt[2]);
            tip.rotation.y = -ang;
            animGroup.add(tip);
        }
        tipGeo.dispose();
    }

    if (hasOrbitRing) {
        const ringPivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.gemCenterY, 0], {
            role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
            limitsDeg: { y: [-360, 360] },
            idleMotion: { spinRpm: 18, spinAxis: 'y' }
        });
        const ringOffset = makeOffsetGroup(ringPivot, 'ring_1_offset', { rot: [0.22, 0, -0.14] });

        const haloPts = [];
        for (let i = 0; i < 24; i++) {
            const a = (i / 24) * Math.PI * 2;
            haloPts.push([Math.cos(a) * L.rOrbit, 0, Math.sin(a) * L.rOrbit]);
        }
        const haloGeo = bakeConvexEdgeHighlight(makeTaperedTube(haloPts, 0.0075 * S, 24, 8, { profile: 'strap', closed: true }));
        ringOffset.add(markNamedPart(makeMesh('sapphire_orbit_ring', haloGeo, matOrbitMetal)));
        haloGeo.dispose();

        const shardGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
            [0, -0.022 * S], [0.013 * S, 0], [0, 0.026 * S]
        ], 6)), 0.14);
        const claspGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.020 * S, 0.016 * S, 0.022 * S, 0.004 * S, 1, 2.3));
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.5;
            const c = Math.cos(ang), s = Math.sin(ang);
            const clasp = makeMesh(`sapphire_orbit_clasp_${i + 1}`, claspGeo, matOrbitMetal);
            clasp.position.set(c * L.rOrbit, 0, s * L.rOrbit);
            clasp.rotation.y = -ang;
            ringOffset.add(clasp);

            const shard = makeMesh(`sapphire_orbit_shard_${i + 1}`, shardGeo, matCore, false);
            shard.position.set(c * (L.rOrbit + 0.008 * S), 0.014 * S, s * (L.rOrbit + 0.008 * S));
            shard.rotation.y = -ang;
            ringOffset.add(shard);
        }
        shardGeo.dispose();
        claspGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.gemCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_sapphire_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}