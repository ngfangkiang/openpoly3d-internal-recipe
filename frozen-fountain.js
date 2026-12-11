// Asset: frozen_fountain | Pack: arctic_tundra | OpenPoly3D V1.0 Recipe
// Multi-tier arctic stone plaza fountain with frozen water cascades, icicle curtains, frost crystal core & asymmetric snow-capped lantern.
// Archetype: nature_structure (#15) | Rig: static_diorama | Pivot: bottom-center

export const meta = {
    id: 'frozen_fountain',
    name: 'Frozen Arctic Fountain',
    pack: 'arctic_tundra',
    archetype: 'nature_structure',
    rigClass: 'static_diorama',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 2.6, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['biome_landmark', 'night_beacon', 'equippable_sockets'],
    sceneTags: ['fountain', 'frozen', 'ice', 'arctic', 'tundra', 'winter', 'plaza', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'glacier_granite', options: ['glacier_granite', 'nordic_slate', 'aurora_marble'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        basinRadius: { type: 'number', group: 'proportion', default: 1.85, min: 1.55, max: 2.2, step: 0.15 },
        tierCount: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        hasFrostLanterns: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Glacier Plaza Fountain', values: { colorway: 'glacier_granite', accentColor: '', basinRadius: 1.85, tierCount: 2, hasFrostLanterns: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Compact Frost Basin', values: { colorway: 'nordic_slate', accentColor: '', basinRadius: 1.55, tierCount: 1, hasFrostLanterns: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Aurora Cascade', values: { colorway: 'aurora_marble', accentColor: '', basinRadius: 2.2, tierCount: 3, hasFrostLanterns: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Aurora Night Beacon', values: { colorway: 'glacier_granite', accentColor: '#00E5FF', basinRadius: 1.85, tierCount: 2, hasFrostLanterns: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Bare Triple Spire', values: { colorway: 'nordic_slate', accentColor: '#7CE8FF', basinRadius: 2.0, tierCount: 3, hasFrostLanterns: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['arctic_ice_lantern', 'frozen_stone_bench', 'snowy_pine_tree', 'frost_crystal_shrine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferWorldTerrainRoleProfile,
        makeMat, makeMesh, makeRoundedBox, makeRecessedPanel, makeLatheProfile,
        makeTaperedTube, makeSmoothBlob, makeFaceted, makeStrutBetween,
        bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['glacier_granite', 'nordic_slate', 'aurora_marble'], 'glacier_granite');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const basinRadius = clamp(options.basinRadius, 1.55, 2.2, 1.85);
    const tierCount = clampInt(options.tierCount, 1, 3, 2);
    const hasFrostLanterns = options.hasFrostLanterns !== undefined ? Boolean(options.hasFrostLanterns) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, accentColor, basinRadius, tierCount, hasFrostLanterns, nightMode, scale: S });

    const roleProfile = inferWorldTerrainRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        glacier_granite: { stone: '#8E9AA8', darkStone: '#535D6B', metal: '#586A7D', ice: '#9EE6FF', iceSolid: '#74CBEB', snow: '#EEF5FB', glow: '#00E5FF' },
        nordic_slate: { stone: '#687382', darkStone: '#3B424D', metal: '#B89456', ice: '#8ED8F8', iceSolid: '#5FAFD6', snow: '#E9F2FA', glow: '#66E3FF' },
        aurora_marble: { stone: '#D4DCE6', darkStone: '#6E7A8C', metal: '#D4A24C', ice: '#B2F2FF', iceSolid: '#7ED9F2', snow: '#F4F9FD', glow: '#38F2D1' }
    };
    const pal = PALETTES[colorway] || PALETTES.glacier_granite;
    const glowHex = resolveHex(accentColor, pal.glow);

    const rBasin = basinRadius * S;
    const rDais = (basinRadius + 0.52) * S;
    const L = strictLayout({
        S,
        tierCount,
        hasFrostLanterns: hasFrostLanterns ? 1 : 0,
        rDais,
        daisH: 0.24 * S,
        rBasin,
        rBasinInner: rBasin - 0.24 * S,
        basinH: 0.64 * S,
        poolY: 0.24 * S + 0.50 * S,
        rPedestalBase: 0.54 * S,
        tierStepH: 0.72 * S,
        finialH: 0.68 * S
    });

    const matStone = makeMat('mat_ff_stone', 'stone_mineral', { color: pal.stone, roughness: 0.88, metalness: 0.02, weathering: roleProfile.weatheringPreset });
    const matDarkStone = makeMat('mat_ff_dark_stone', 'stone_mineral', { color: pal.darkStone, roughness: 0.90, metalness: 0.04 });
    const matSnow = makeMat('mat_ff_snow', 'primary_surface', { color: pal.snow, roughness: 0.84, metalness: 0.0, aoMode: 'cool' });
    const matMetal = makeMat('mat_ff_metal', 'metal_hardware', { color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90 });
    const matIceSolid = makeMat('mat_ff_ice_solid', 'primary_surface', { color: pal.iceSolid, roughness: 0.14, metalness: 0.12, aoMode: 'cool' });
    const matIce = makeMat('mat_ff_ice', 'glass_clear', {
        color: pal.ice, roughness: 0.10, metalness: 0.14,
        transparent: true, opacity: 0.78, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_ff_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.glacier_granite;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_ff_stone) matByName.mat_ff_stone.color.set(p.stone);
        if (matByName.mat_ff_dark_stone) matByName.mat_ff_dark_stone.color.set(p.darkStone);
        if (matByName.mat_ff_metal) matByName.mat_ff_metal.color.set(p.metal);
        if (matByName.mat_ff_ice) matByName.mat_ff_ice.color.set(p.ice);
        if (matByName.mat_ff_ice_solid) matByName.mat_ff_ice_solid.color.set(p.iceSolid);
        if (matByName.mat_ff_glow) {
            matByName.mat_ff_glow.color.set(g);
            setDayEmissive(matByName.mat_ff_glow, g, 0.35);
            setNightEmissive(matByName.mat_ff_glow, g, 1.65);
        }
    });

    // 1. Stepped Octagonal Arctic Stone Dais
    const daisGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rDais + 0.06 * S, 0],
        [L.rDais + 0.02 * S, L.daisH * 0.48],
        [L.rDais - 0.06 * S, L.daisH * 0.56],
        [L.rDais - 0.08 * S, L.daisH - 0.03 * S],
        [L.rDais - 0.14 * S, L.daisH],
        [0, L.daisH]
    ], 8));
    daisGeo.rotateY(Math.PI / 8);
    const daisMesh = markNamedPart(makeMesh('fountain_stone_dais', daisGeo, matDarkStone));
    animGroup.add(daisMesh);
    daisGeo.dispose();

    // 2. Main Sculpted Octagonal Basin
    const basinBaseY = L.daisH - 0.02 * S;
    const basinGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rBasin * 0.94, 0],
        [L.rBasin * 0.90, L.basinH * 0.22],
        [L.rBasin * 0.98, L.basinH * 0.78],
        [L.rBasin + 0.08 * S, L.basinH * 0.88],
        [L.rBasin + 0.06 * S, L.basinH],
        [L.rBasinInner + 0.04 * S, L.basinH],
        [L.rBasinInner, L.basinH - 0.08 * S],
        [L.rBasinInner - 0.06 * S, L.basinH * 0.32],
        [0, L.basinH * 0.32]
    ], 8));
    basinGeo.rotateY(Math.PI / 8);
    const basinMesh = markNamedPart(makeMesh('fountain_main_basin', basinGeo, matStone));
    basinMesh.position.set(0, basinBaseY, 0);
    animGroup.add(basinMesh);
    basinGeo.dispose();

    // 3. Solid Frozen Pool Surface with Concentric Ice Ripples
    const poolGeo = makeLatheProfile([
        [0, 0],
        [L.rBasinInner + 0.02 * S, 0],
        [L.rBasinInner + 0.02 * S, 0.09 * S],
        [L.rBasinInner * 0.72, 0.115 * S],
        [L.rBasinInner * 0.46, 0.095 * S],
        [L.rBasinInner * 0.24, 0.12 * S],
        [0, 0.11 * S]
    ], 16);
    const poolMesh = markNamedPart(makeMesh('fountain_frozen_pool', poolGeo, matIceSolid));
    poolMesh.position.set(0, L.poolY - 0.08 * S, 0);
    animGroup.add(poolMesh);
    poolGeo.dispose();

    // 4. Four Corner Coping Piers + Brass Clamp Bands around Basin
    const pierGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.38 * S, L.basinH + 0.14 * S, 0.38 * S, 0.045 * S, 2, 2.5, 0.90));
    const pierCapGeo = makeRoundedBox(0.46 * S, 0.11 * S, 0.46 * S, 0.03 * S, 2, 2.4);
    const bandGeo = makeRoundedBox(0.41 * S, 0.08 * S, 0.41 * S, 0.02 * S, 1, 2.5);
    const rPier = L.rBasin - 0.02 * S;
    for (let i = 0; i < 4; i++) {
        const ang = Math.PI * 0.25 + i * Math.PI * 0.5;
        const px = Math.cos(ang) * rPier;
        const pz = Math.sin(ang) * rPier;
        const pier = makeMesh(`fountain_corner_pier_${i + 1}`, pierGeo, matDarkStone);
        pier.position.set(px, basinBaseY + (L.basinH + 0.14 * S) * 0.5 - 0.02 * S, pz);
        pier.rotation.y = -ang + Math.PI * 0.25;
        const cap = makeMesh(`fountain_pier_cap_${i + 1}`, pierCapGeo, matStone);
        cap.position.set(px, basinBaseY + L.basinH + 0.14 * S, pz);
        cap.rotation.y = pier.rotation.y;
        const band = makeMesh(`fountain_pier_band_${i + 1}`, bandGeo, matMetal);
        band.position.set(px, basinBaseY + L.basinH * 0.56, pz);
        band.rotation.y = pier.rotation.y;
        animGroup.add(pier, cap, band);
    }
    pierGeo.dispose();
    pierCapGeo.dispose();
    bandGeo.dispose();

    // 5. Front Entry Step & Recessed Nordic Frost Crest Plaque (+Z)
    const stepMesh = markNamedPart(makeMesh('fountain_front_step', makeRoundedBox(1.18 * S, L.daisH * 0.58, 0.42 * S, 0.04 * S, 2, 2.4), matStone));
    stepMesh.position.set(0, L.daisH * 0.29, L.rDais + 0.08 * S);
    animGroup.add(stepMesh);

    const plaquePanel = markNamedPart(makeMesh('fountain_front_plaque_frame', makeRecessedPanel(0.76 * S, 0.46 * S, 0.14 * S, 0.07 * S, 0.06 * S, 0.018 * S), matDarkStone));
    plaquePanel.position.set(0, basinBaseY + L.basinH * 0.52, L.rBasin * 0.94 + 0.05 * S);
    animGroup.add(plaquePanel);

    const crestMat = makeCanvasDecal('mat_ff_crest_decal', (ctx2d, w, h) => {
        ctx2d.fillStyle = '#253240';
        ctx2d.fillRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.metal;
        ctx2d.lineWidth = 14;
        ctx2d.strokeRect(16, 16, w - 32, h - 32);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = Math.min(w, h) * 0.30;
        ctx2d.strokeStyle = glowHex;
        ctx2d.lineWidth = 10;
        ctx2d.lineCap = 'round';
        for (let k = 0; k < 6; k++) {
            const a = (k / 6) * Math.PI * 2;
            const ex = cx + Math.cos(a) * r;
            const ey = cy + Math.sin(a) * r;
            ctx2d.beginPath();
            ctx2d.moveTo(cx, cy);
            ctx2d.lineTo(ex, ey);
            ctx2d.stroke();
            const mx = cx + Math.cos(a) * r * 0.62;
            const my = cy + Math.sin(a) * r * 0.62;
            for (const s of [-1, 1]) {
                ctx2d.beginPath();
                ctx2d.moveTo(mx, my);
                ctx2d.lineTo(mx + Math.cos(a + s * 0.72) * r * 0.28, my + Math.sin(a + s * 0.72) * r * 0.28);
                ctx2d.stroke();
            }
        }
        ctx2d.fillStyle = '#EEF5FB';
        ctx2d.font = 'bold 34px sans-serif';
        ctx2d.textAlign = 'center';
        ctx2d.fillText('FROST', cx, h - 28, w - 72);
    }, { width: 512, height: 320, roughness: 0.32, metalness: 0.16, dayEmissive: glowHex, dayEmissiveIntensity: 0.22, nightEmissive: glowHex, nightEmissiveIntensity: 1.15 });
    mountSurfaceDecal('fountain_front_crest_decal', plaquePanel, crestMat, [0.58 * S, 0.30 * S], { face: '+z', insideRecess: true, recessDepth: 0.06 * S, surfaceOffset: 0.005 * S, parent: animGroup });

    // 6. Central Pedestal Plinth + Multi-Tier Bowls + Bronze Spouts + Frozen Water Cascades + Icicles
    const pedFootGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rPedestalBase, 0],
        [L.rPedestalBase * 0.92, 0.18 * S],
        [L.rPedestalBase * 0.66, 0.34 * S],
        [L.rPedestalBase * 0.62, 0.44 * S],
        [0, 0.44 * S]
    ], 8));
    const pedFoot = markNamedPart(makeMesh('fountain_pedestal_foot', pedFootGeo, matDarkStone));
    pedFoot.position.set(0, L.poolY - 0.12 * S, 0);
    animGroup.add(pedFoot);
    pedFootGeo.dispose();

    const icicleGeo = makeFaceted(makeLatheProfile([
        [0, 0],
        [0.012 * S, 0.04 * S],
        [0.042 * S, 0.22 * S],
        [0.062 * S, 0.34 * S],
        [0, 0.36 * S]
    ], 6));
    const spoutGeo = makeLatheProfile([
        [0, 0],
        [0.065 * S, 0],
        [0.055 * S, 0.08 * S],
        [0.042 * S, 0.16 * S],
        [0.050 * S, 0.19 * S],
        [0, 0.19 * S]
    ], 8);
    spoutGeo.rotateX(Math.PI * 0.5);

    let prevBowlY = L.poolY;
    let prevBowlR = L.rBasinInner * 0.66;
    let currentY = L.poolY + 0.24 * S;

    for (let t = 0; t < L.tierCount; t++) {
        const tierFrac = t / Math.max(1, L.tierCount);
        const colH = (0.58 - t * 0.07) * S;
        const rCol = (0.30 - t * 0.05) * S;
        const rBowl = Math.max(0.48 * S, (L.rBasin * 0.56) * Math.pow(0.72, t));
        const bowlH = (0.28 - t * 0.025) * S;

        const colGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [rCol * 1.18, 0],
            [rCol * 0.92, colH * 0.22],
            [rCol * 0.84, colH * 0.55],
            [rCol * 1.08, colH * 0.88],
            [rCol * 1.24, colH],
            [0, colH]
        ], 10));
        const colMesh = makeMesh(`fountain_tier_${t + 1}_column`, colGeo, matStone);
        colMesh.position.set(0, currentY - 0.04 * S, 0);
        animGroup.add(colMesh);
        colGeo.dispose();

        const bowlBaseY = currentY + colH - 0.06 * S;
        const bowlGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [rCol * 1.15, 0],
            [rBowl * 0.78, bowlH * 0.36],
            [rBowl, bowlH * 0.84],
            [rBowl + 0.04 * S, bowlH],
            [rBowl - 0.09 * S, bowlH],
            [rBowl - 0.14 * S, bowlH * 0.52],
            [0, bowlH * 0.52]
        ], 12));
        const bowlMesh = markNamedPart(makeMesh(`fountain_tier_${t + 1}_bowl`, bowlGeo, matStone));
        bowlMesh.position.set(0, bowlBaseY, 0);
        animGroup.add(bowlMesh);
        bowlGeo.dispose();

        const bowlIceGeo = makeLatheProfile([
            [0, 0],
            [rBowl - 0.08 * S, 0],
            [rBowl - 0.08 * S, 0.055 * S],
            [rBowl * 0.45, 0.075 * S],
            [0, 0.065 * S]
        ], 12);
        const bowlIce = makeMesh(`fountain_tier_${t + 1}_ice_fill`, bowlIceGeo, matIceSolid);
        bowlIce.position.set(0, bowlBaseY + bowlH * 0.58, 0);
        animGroup.add(bowlIce);
        bowlIceGeo.dispose();

        const rimY = bowlBaseY + bowlH - 0.02 * S;
        const dropR = Math.min(prevBowlR, rBowl + (0.34 - tierFrac * 0.08) * S);

        // 4 Frozen Water Cascade Arcs + Bronze Spouts per Tier
        for (let s = 0; s < 4; s++) {
            const ang = s * Math.PI * 0.5 + (t % 2) * (Math.PI * 0.25);
            const ca = Math.cos(ang);
            const sa = Math.sin(ang);

            const spout = makeMesh(`fountain_tier_${t + 1}_spout_${s + 1}`, spoutGeo, matMetal);
            spout.position.set(ca * (rBowl - 0.06 * S), rimY - 0.02 * S, sa * (rBowl - 0.06 * S));
            spout.rotation.y = Math.atan2(ca, sa);
            animGroup.add(spout);

            const rStart = rBowl + 0.02 * S;
            const rMid = (rStart + dropR) * 0.52;
            const arcPts = [
                [ca * (rStart - 0.06 * S), rimY - 0.01 * S, sa * (rStart - 0.06 * S)],
                [ca * rMid, rimY - 0.08 * S, sa * rMid],
                [ca * (dropR * 0.94), (rimY + prevBowlY) * 0.52, sa * (dropR * 0.94)],
                [ca * dropR, prevBowlY - 0.04 * S, sa * dropR]
            ];
            const arcGeo = makeTaperedTube(arcPts, [0.048 * S, 0.058 * S, 0.068 * S, 0.095 * S], 10, 7, { capEnds: true });
            const arcMesh = makeMesh(`fountain_tier_${t + 1}_cascade_${s + 1}`, arcGeo, matIce, false);
            animGroup.add(arcMesh);
            arcGeo.dispose();
        }

        // Hanging Icicles along Bowl Rim Underside
        const icicleCount = 6 + (2 - t) * 2;
        for (let k = 0; k < icicleCount; k++) {
            const ang = (k / icicleCount) * Math.PI * 2 + t * 0.35;
            const icScale = 0.65 + rand() * 0.72;
            const ic = makeMesh(`fountain_tier_${t + 1}_icicle_${k + 1}`, icicleGeo, matIce, false);
            ic.scale.set(0.75 + rand() * 0.35, icScale, 0.75 + rand() * 0.35);
            ic.position.set(Math.cos(ang) * (rBowl - 0.02 * S), rimY - 0.33 * S * icScale + 0.02 * S, Math.sin(ang) * (rBowl - 0.02 * S));
            animGroup.add(ic);
        }

        prevBowlY = bowlBaseY + bowlH * 0.64;
        prevBowlR = rBowl * 0.64;
        currentY = bowlBaseY + bowlH;
    }

    // Icicles Hanging from Main Basin Outer Rim
    for (let k = 0; k < 8; k++) {
        const ang = (k / 8) * Math.PI * 2 + 0.19;
        if (Math.abs(Math.sin(ang) - 1) < 0.14) continue;
        const icScale = 0.62 + rand() * 0.58;
        const ic = makeMesh(`fountain_basin_icicle_${k + 1}`, icicleGeo, matIce, false);
        ic.scale.set(0.85, icScale, 0.85);
        ic.position.set(Math.cos(ang) * (L.rBasin + 0.02 * S), basinBaseY + L.basinH - 0.33 * S * icScale + 0.02 * S, Math.sin(ang) * (L.rBasin + 0.02 * S));
        animGroup.add(ic);
    }
    icicleGeo.dispose();
    spoutGeo.dispose();

    // 7. Crown Finial Collar + Glowing Frost Core Crystal (core_pivot)
    const finialBaseY = currentY - 0.05 * S;
    const crownCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [0.24 * S, 0],
        [0.19 * S, 0.14 * S],
        [0.22 * S, 0.22 * S],
        [0, 0.22 * S]
    ], 8));
    const crownCollar = markNamedPart(makeMesh('fountain_crown_collar', crownCollarGeo, matMetal));
    crownCollar.position.set(0, finialBaseY, 0);
    animGroup.add(crownCollar);
    crownCollarGeo.dispose();

    // Frozen Geyser Ice Shards surrounding the Core
    const shardGeo = makeFaceted(makeLatheProfile([
        [0, 0],
        [0.09 * S, 0.10 * S],
        [0.06 * S, 0.38 * S],
        [0, 0.56 * S]
    ], 5));
    for (let sh = 0; sh < 5; sh++) {
        const ang = (sh / 5) * Math.PI * 2 + 0.25;
        const shard = makeMesh(`fountain_geyser_shard_${sh + 1}`, shardGeo, matIce, false);
        const shScale = 0.72 + (sh % 2) * 0.26;
        shard.scale.set(0.85, shScale, 0.85);
        shard.position.set(Math.cos(ang) * 0.11 * S, finialBaseY + 0.16 * S, Math.sin(ang) * 0.11 * S);
        shard.rotation.set(Math.sin(ang) * 0.28, -ang, -Math.cos(ang) * 0.28);
        animGroup.add(shard);
    }
    shardGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, finialBaseY + 0.44 * S, 0], {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 12, spinAxis: 'y', bobAmpMeters: 0.025 * S, bobHz: 0.65 }
    });
    const coreGeo = bakeConvexEdgeHighlight(makeFaceted(makeLatheProfile([
        [0, -0.26 * S],
        [0.14 * S, -0.04 * S],
        [0.13 * S, 0.08 * S],
        [0, 0.30 * S]
    ], 6)));
    const coreMesh = markNamedPart(makeMesh('fountain_frost_core', coreGeo, matGlow, false));
    corePivot.add(coreMesh);
    coreGeo.dispose();

    // 8. Plump Stylized Snowdrifts (Asymmetric Front, Rim & Back-3/4 Storytelling)
    const driftSpecs = [
        { name: 'fountain_snowdrift_back_l', pos: [L.rBasin * 0.78, L.daisH + 0.10 * S, -L.rBasin * 0.66], r: 0.44 * S, sx: 1.4, sy: 0.58, sz: 1.1, ry: 0.4 },
        { name: 'fountain_snowdrift_back_r', pos: [-L.rBasin * 0.68, L.daisH + 0.09 * S, -L.rBasin * 0.74], r: 0.38 * S, sx: 1.25, sy: 0.54, sz: 1.05, ry: -0.5 },
        { name: 'fountain_snowdrift_front_r', pos: [-L.rBasin * 0.84, L.daisH + 0.08 * S, L.rBasin * 0.44], r: 0.34 * S, sx: 1.2, sy: 0.50, sz: 0.95, ry: 0.25 },
        { name: 'fountain_rim_snow_cap_1', pos: [-L.rBasin * 0.64, basinBaseY + L.basinH + 0.03 * S, -L.rBasin * 0.66], r: 0.26 * S, sx: 1.35, sy: 0.42, sz: 0.92, ry: 0.75 },
        { name: 'fountain_rim_snow_cap_2', pos: [L.rBasin * 0.88, basinBaseY + L.basinH + 0.03 * S, -0.18 * S], r: 0.22 * S, sx: 0.95, sy: 0.40, sz: 1.35, ry: -0.2 }
    ];
    for (const d of driftSpecs) {
        const dGeo = makeSmoothBlob(d.r, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: d.sx, scaleY: d.sy, scaleZ: d.sz, seed: Math.round(rand() * 1000) });
        const dMesh = makeMesh(d.name, dGeo, matSnow);
        dMesh.position.set(d.pos[0], d.pos[1], d.pos[2]);
        dMesh.rotation.y = d.ry;
        animGroup.add(dMesh);
        dGeo.dispose();
    }

    // Back-Right Asymmetric Frozen Ice Crystal Cluster on Dais (Back-3/4 Interest)
    const backClusterX = -L.rBasin * 0.46;
    const backClusterZ = -L.rBasin * 0.96;
    const clGeo = makeFaceted(makeLatheProfile([[0, 0], [0.10 * S, 0.08 * S], [0.07 * S, 0.36 * S], [0, 0.48 * S]], 5));
    for (let c = 0; c < 3; c++) {
        const crys = makeMesh(`fountain_back_crystal_${c + 1}`, clGeo, c === 1 ? matGlow : matIce, false);
        const sc = c === 0 ? 1.1 : c === 1 ? 0.82 : 0.68;
        crys.scale.set(sc, sc, sc);
        crys.position.set(backClusterX + (c - 1) * 0.14 * S, L.daisH - 0.02 * S, backClusterZ + (c === 1 ? 0.08 * S : -0.04 * S));
        crys.rotation.set((c - 1) * 0.18, c * 1.1, (1 - c) * 0.22);
        animGroup.add(crys);
    }
    clGeo.dispose();

    // 9. Optional Hero Asymmetric Wrought-Iron Frost Lantern Post & Perimeter Rune Bollards
    if (hasFrostLanterns) {
        const lampX = L.rDais * 0.68;
        const lampZ = L.rDais * 0.56;
        const postH = 2.08 * S;

        const lampPlinth = makeMesh('fountain_lantern_base', makeRoundedBox(0.32 * S, 0.24 * S, 0.32 * S, 0.04 * S, 2, 2.5, 0.86), matDarkStone);
        lampPlinth.position.set(lampX, L.daisH + 0.10 * S, lampZ);
        animGroup.add(lampPlinth);

        const polePts = [
            [lampX, L.daisH + 0.18 * S, lampZ],
            [lampX, L.daisH + postH * 0.72, lampZ],
            [lampX - 0.04 * S, L.daisH + postH, lampZ - 0.03 * S],
            [lampX - 0.34 * S, L.daisH + postH + 0.12 * S, lampZ - 0.24 * S],
            [lampX - 0.46 * S, L.daisH + postH - 0.02 * S, lampZ - 0.32 * S]
        ];
        const poleGeo = makeTaperedTube(polePts, [0.055 * S, 0.042 * S, 0.036 * S, 0.030 * S, 0.024 * S], 14, 8, { capEnds: true });
        const poleMesh = markNamedPart(makeMesh('fountain_lantern_post', poleGeo, matMetal));
        animGroup.add(poleMesh);
        poleGeo.dispose();

        const hangX = lampX - 0.46 * S;
        const hangZ = lampZ - 0.32 * S;
        const hangTopY = L.daisH + postH - 0.02 * S;
        const lanternY = hangTopY - 0.30 * S;

        makeStrutBetween('fountain_lantern_chain', [hangX, hangTopY, hangZ], [hangX, lanternY + 0.18 * S, hangZ], 0.014 * S, matMetal, { parent: animGroup, embed: 0.02 * S });

        const lanternCap = makeMesh('fountain_lantern_cap', makeLatheProfile([
            [0, 0], [0.16 * S, 0], [0.12 * S, 0.07 * S], [0.04 * S, 0.13 * S], [0, 0.14 * S]
        ], 6), matMetal);
        lanternCap.position.set(hangX, lanternY + 0.10 * S, hangZ);

        const lanternGlow = markNamedPart(makeMesh('fountain_lantern_core', makeRoundedBox(0.17 * S, 0.24 * S, 0.17 * S, 0.03 * S, 1, 2.4), matGlow, false));
        lanternGlow.position.set(hangX, lanternY, hangZ);

        const lanternFoot = makeMesh('fountain_lantern_foot', makeRoundedBox(0.20 * S, 0.07 * S, 0.20 * S, 0.02 * S, 1, 2.4), matMetal);
        lanternFoot.position.set(hangX, lanternY - 0.14 * S, hangZ);

        const lanternSnow = makeMesh('fountain_lantern_snow', makeSmoothBlob(0.11 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.3, scaleY: 0.52, scaleZ: 1.3 }), matSnow);
        lanternSnow.position.set(hangX, lanternY + 0.21 * S, hangZ);
        animGroup.add(lanternCap, lanternGlow, lanternFoot, lanternSnow);

        // 3 Low Bronze-Capped Rune Bollards Clamped Strictly Inside Dais Edge
        const bolGeo = makeRoundedBox(0.24 * S, 0.48 * S, 0.24 * S, 0.035 * S, 1, 2.5, 0.88);
        const bolCapGeo = makeRoundedBox(0.28 * S, 0.08 * S, 0.28 * S, 0.02 * S, 1, 2.5);
        const bolRuneGeo = makeRoundedBox(0.14 * S, 0.12 * S, 0.26 * S, 0.015 * S, 1, 2.5);
        const rBol = L.rDais - 0.24 * S;
        for (const [bi, ang] of [[1, Math.PI * 0.72], [2, -Math.PI * 0.75], [3, -Math.PI * 0.22]]) {
            const bx = Math.cos(ang) * rBol;
            const bz = Math.sin(ang) * rBol;
            const bol = makeMesh(`fountain_bollard_${bi}`, bolGeo, matDarkStone);
            bol.position.set(bx, L.daisH + 0.22 * S, bz);
            bol.rotation.y = -ang;
            const bCap = makeMesh(`fountain_bollard_cap_${bi}`, bolCapGeo, matMetal);
            bCap.position.set(bx, L.daisH + 0.46 * S, bz);
            bCap.rotation.y = -ang;
            const bRune = makeMesh(`fountain_bollard_rune_${bi}`, bolRuneGeo, matGlow, false);
            bRune.position.set(bx, L.daisH + 0.26 * S, bz);
            bRune.rotation.y = -ang;
            animGroup.add(bol, bCap, bRune);
        }
        bolGeo.dispose();
        bolCapGeo.dispose();
        bolRuneGeo.dispose();
    }

    const totalTopY = finialBaseY + 0.78 * S;

    addSocket('front_entry', animGroup, [0, L.daisH, L.rDais + 0.24 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('roof_mount', animGroup, [0, totalTopY + 0.10 * S, 0], [0, 0, 0], { accepts: ['vfx_status', 'prop_small'] });

    addCollider({
        name: 'col_fountain_basin',
        type: 'box',
        parentNode: animGroup,
        center: [0, (L.daisH + L.basinH) * 0.5, 0],
        halfExtents: [L.rDais * 0.96, (L.daisH + L.basinH) * 0.5, L.rDais * 0.96],
        layer: 'architecture'
    });
    addCollider({
        name: 'col_fountain_spire',
        type: 'box',
        parentNode: animGroup,
        center: [0, L.poolY + (totalTopY - L.poolY) * 0.5, 0],
        halfExtents: [L.rBasin * 0.56, (totalTopY - L.poolY) * 0.5, L.rBasin * 0.56],
        layer: 'architecture'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only', rigMetrics: {}
    });
}