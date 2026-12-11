// Asset: collapsible_spyglass | Pack: loot_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'collapsible_spyglass',
    name: 'Collapsible Brass Spyglass',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'telescoping_optic', 'handheld_tool'],
    sceneTags: ['spyglass', 'telescope', 'collapsible', 'brass', 'nautical', 'explorer', 'loot', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 24, fillRatio: 0.72 },
    parameters: {
        rarity: { type: 'select', group: 'style', default: 'legendary', options: ['rare', 'epic', 'legendary'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        extensionAmount: { type: 'number', group: 'proportion', default: 0.85, min: 0.0, max: 1.0, step: 0.05 },
        drawStages: { type: 'select', group: 'structure', default: '3', options: ['2', '3'] },
        hasDisplayStand: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Admiral Brass Spyglass', values: { rarity: 'legendary', accentColor: '', extensionAmount: 0.85, drawStages: '3', hasDisplayStand: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Collapsed Pocket Scope', values: { rarity: 'rare', accentColor: '', extensionAmount: 0.0, drawStages: '2', hasDisplayStand: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Navigator Extended', values: { rarity: 'legendary', accentColor: '', extensionAmount: 1.0, drawStages: '3', hasDisplayStand: true, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Starlight Astral Scope', values: { rarity: 'epic', accentColor: '#00E5FF', extensionAmount: 0.70, drawStages: '3', hasDisplayStand: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Field Scout Half-Draw', values: { rarity: 'epic', accentColor: '#FF9E2C', extensionAmount: 0.45, drawStages: '2', hasDisplayStand: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['brass_pocket_compass', 'navigator_astrolabe', 'captain_sextant', 'leather_map_scroll_case'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        inferPropVfxRoleProfile, makeLatheProfile, makeRoundedBox, makeBeveledExtrude,
        makeTaperedTube, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const rarity = pick(options.rarity, ['rare', 'epic', 'legendary'], 'legendary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const extensionAmount = clamp(options.extensionAmount, 0.0, 1.0, 0.85);
    const drawStages = pick(String(options.drawStages ?? '3'), ['2', '3'], '3');
    const hasDisplayStand = options.hasDisplayStand !== undefined ? Boolean(options.hasDisplayStand) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ rarity, accentColor, extensionAmount, drawStages, hasDisplayStand, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity
    });

    const PALETTES = {
        rare: { brass: '#B8C4D0', darkMetal: '#38414C', leather: '#4B3A2C', wood: '#7D5434', velvet: '#274C77', glow: '#38BDF8', title: 'MARINER IV' },
        epic: { brass: '#C7924A', darkMetal: '#2F3342', leather: '#4A2C3B', wood: '#5C3B28', velvet: '#5A2A6A', glow: '#A855F7', title: 'ASTRAL MK-II' },
        legendary: { brass: '#D4A24C', darkMetal: '#3A414A', leather: '#5A3A22', wood: '#6E4726', velvet: '#8B2635', glow: '#FF9E2C', title: 'ADMIRAL PRIME' }
    };
    const pal = PALETTES[rarity] || PALETTES.legendary;
    const glowHex = resolveHex(accentColor, pal.glow);

    const isThreeStage = drawStages === '3';
    const L = strictLayout({
        S,
        barrelY: (hasDisplayStand ? 0.148 : 0.068) * S,
        mainHalfLen: 0.112 * S,
        rMainBrass: 0.054 * S,
        rMainLeather: 0.058 * S,
        rCollar: 0.063 * S,
        rEyeNeck: 0.036 * S,
        rEyecup: 0.044 * S,
        rMidTube: 0.046 * S,
        rMidCollar: 0.051 * S,
        midLen: 0.142 * S,
        midStroke: 0.100 * S,
        midRestZ: 0.110 * S,
        rFrontTube: 0.038 * S,
        rFrontCollar: 0.043 * S,
        frontLen: 0.132 * S,
        frontStroke: 0.092 * S,
        frontRestZ: (isThreeStage ? 0.022 : 0.110) * S,
        rObjBell: 0.064 * S,
        objFrontZ: 0.056 * S,
        plinthW: 0.148 * S,
        plinthD: 0.248 * S,
        plinthH: 0.036 * S
    });

    const matBrass = makeMat('mat_spy_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, weathering: 'subtle'
    });
    const matDarkMetal = makeMat('mat_spy_dark_metal', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84
    });
    const matLeather = makeMat('mat_spy_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matWood = makeMat('mat_spy_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.70, metalness: 0.03, microKind: 'wood'
    });
    const matVelvet = makeMat('mat_spy_velvet', 'cloth_accent', {
        color: pal.velvet, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matOpticCore = makeMat('mat_spy_optic_core', 'emissive_core', {
        color: '#183C4E', roughness: 0.10, metalness: 0.22,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.30 : 0.16,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.16,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.30, nightUseAccent: true
    });
    const matGlass = makeMat('mat_spy_glass', 'glass_clear', {
        color: '#B8ECFF', roughness: 0.08, metalness: 0.12,
        transparent: true, opacity: 0.40, side: THREE.FrontSide, depthWrite: false
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.rarity] || PALETTES.legendary;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_spy_brass) matByName.mat_spy_brass.color.set(p.brass);
        if (matByName.mat_spy_dark_metal) matByName.mat_spy_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_spy_leather) matByName.mat_spy_leather.color.set(p.leather);
        if (matByName.mat_spy_wood) matByName.mat_spy_wood.color.set(p.wood);
        if (matByName.mat_spy_velvet) matByName.mat_spy_velvet.color.set(p.velvet);
        if (matByName.mat_spy_optic_core) {
            setDayEmissive(matByName.mat_spy_optic_core, g, 0.16);
            setNightEmissive(matByName.mat_spy_optic_core, g, 1.30);
        }
    });

    const addZLathe = (name, pairs, segs, mat, parent, pos = [0, 0, 0], highlight = 0.0, shadow = true) => {
        let geo = makeLatheProfile(pairs, segs);
        if (highlight > 0) geo = bakeConvexEdgeHighlight(geo, highlight);
        const mesh = makeMesh(name, geo, mat, shadow);
        mesh.rotation.x = Math.PI * 0.5;
        mesh.position.set(pos[0], pos[1], pos[2]);
        parent.add(mesh);
        geo.dispose();
        return mesh;
    };

    // --- Stage 0: Main Outer Barrel & Leather Grip ---
    const mainCore = markNamedPart(addZLathe('spyglass_main_barrel', [
        [0, -L.mainHalfLen], [L.rMainBrass, -L.mainHalfLen],
        [L.rMainBrass, L.mainHalfLen], [0, L.mainHalfLen]
    ], 20, matBrass, animGroup, [0, L.barrelY, 0], 0.10));

    markNamedPart(addZLathe('spyglass_leather_sleeve', [
        [L.rMainBrass - 0.002 * S, -0.084 * S], [L.rMainLeather, -0.080 * S],
        [L.rMainLeather + 0.0015 * S, 0], [L.rMainLeather, 0.080 * S],
        [L.rMainBrass - 0.002 * S, 0.084 * S]
    ], 22, matLeather, animGroup, [0, L.barrelY, 0]));

    for (const [tag, zPos] of [['rear', -0.098 * S], ['front', 0.098 * S]]) {
        markNamedPart(addZLathe(`spyglass_collar_${tag}`, [
            [L.rMainBrass - 0.002 * S, -0.018 * S], [L.rCollar, -0.014 * S],
            [L.rCollar + 0.0025 * S, 0], [L.rCollar, 0.014 * S],
            [L.rMainBrass - 0.002 * S, 0.018 * S]
        ], 20, matBrass, animGroup, [0, L.barrelY, zPos], 0.14));

        const trimRingGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rMainLeather - 0.001 * S, -0.005 * S], [L.rCollar + 0.001 * S, -0.004 * S],
            [L.rCollar + 0.001 * S, 0.004 * S], [L.rMainLeather - 0.001 * S, 0.005 * S]
        ], 18), 0.12);
        const trimRing = makeMesh(`spyglass_dark_ring_${tag}`, trimRingGeo, matDarkMetal);
        trimRing.rotation.x = Math.PI * 0.5;
        trimRing.position.set(0, L.barrelY, zPos + (tag === 'rear' ? 0.017 * S : -0.017 * S));
        animGroup.add(trimRing);
        trimRingGeo.dispose();
    }

    const rivetGeo = new THREE.SphereGeometry(0.0052 * S, 8, 6);
    for (const [tag, zPos] of [['rear', -0.098 * S], ['front', 0.098 * S]]) {
        for (let i = 0; i < 6; i++) {
            const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
            const riv = makeMesh(`collar_rivet_${tag}_${i + 1}`, rivetGeo, matDarkMetal);
            riv.position.set(Math.cos(ang) * (L.rCollar + 0.0015 * S), L.barrelY + Math.sin(ang) * (L.rCollar + 0.0015 * S), zPos);
            animGroup.add(riv);
        }
    }
    rivetGeo.dispose();

    // Top Compass Medallion Plaque + Circular Decal (top_down hero detail)
    const compassBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.025 * S, 0], [0.026 * S, 0.009 * S],
        [0.021 * S, 0.013 * S], [0, 0.013 * S]
    ], 18), 0.14);
    const compassBezel = markNamedPart(makeMesh('spyglass_compass_bezel', compassBezelGeo, matBrass));
    compassBezel.position.set(0, L.barrelY + L.rMainLeather - 0.004 * S, 0);
    animGroup.add(compassBezel);
    compassBezelGeo.dispose();

    const compassDecalMat = makeCanvasDecal('mat_spy_compass_decal', (ctx2d, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.44;
        ctx2d.fillStyle = '#1E2530';
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx2d.fill();
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 8;
        ctx2d.stroke();
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4;
            const outer = i % 2 === 0 ? rad * 0.80 : rad * 0.52;
            ctx2d.fillStyle = i === 0 ? glowHex : (i % 2 === 0 ? '#FFF6E5' : pal.brass);
            ctx2d.beginPath();
            ctx2d.moveTo(cx + Math.cos(a) * outer, cy + Math.sin(a) * outer);
            ctx2d.lineTo(cx + Math.cos(a + 0.35) * rad * 0.22, cy + Math.sin(a + 0.35) * rad * 0.22);
            ctx2d.lineTo(cx, cy);
            ctx2d.lineTo(cx + Math.cos(a - 0.35) * rad * 0.22, cy + Math.sin(a - 0.35) * rad * 0.22);
            ctx2d.closePath();
            ctx2d.fill();
        }
        ctx2d.fillStyle = glowHex;
        ctx2d.beginPath();
        ctx2d.arc(cx, cy, rad * 0.14, 0, Math.PI * 2);
        ctx2d.fill();
    }, {
        width: 256, height: 256, roughness: 0.26, metalness: 0.25, clipCircle: true,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.08,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });
    mountSurfaceDecal('spyglass_compass_dial', compassBezel, compassDecalMat, [0.036 * S, 0.036 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.003 * S, parent: animGroup
    });

    // Side Brass Strap Lug + Rear Lanyard Ring (asymmetry & back_34 richness)
    const seamWeltGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.014 * S, 0.008 * S, 0.146 * S, 0.003 * S, 2, 2.5));
    const seamWelt = makeMesh('spyglass_leather_seam', seamWeltGeo, matDarkMetal);
    seamWelt.position.set(0, L.barrelY - L.rMainLeather + 0.001 * S, 0);
    animGroup.add(seamWelt);
    seamWeltGeo.dispose();

    const lugGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.016 * S, 0.024 * S, 0.004 * S, 2, 2.4));
    const sideLug = makeMesh('spyglass_lanyard_lug', lugGeo, matBrass);
    sideLug.position.set(L.rCollar + 0.003 * S, L.barrelY - 0.006 * S, -0.098 * S);
    animGroup.add(sideLug);
    lugGeo.dispose();

    const lanyardPts = [
        [L.rCollar + 0.008 * S, L.barrelY - 0.008 * S, -0.098 * S],
        [L.rCollar + 0.024 * S, L.barrelY - 0.026 * S, -0.118 * S],
        [L.rCollar + 0.014 * S, L.barrelY - 0.044 * S, -0.132 * S],
        [L.rCollar - 0.004 * S, L.barrelY - 0.034 * S, -0.116 * S],
        [L.rCollar + 0.006 * S, L.barrelY - 0.010 * S, -0.100 * S]
    ];
    const lanyardGeo = makeTaperedTube(lanyardPts, 0.0052 * S, 14, 6, { profile: 'strap' });
    animGroup.add(markNamedPart(makeMesh('spyglass_wrist_loop', lanyardGeo, matLeather)));
    lanyardGeo.dispose();

    // --- Rear Eyepiece Assembly (-Z Back 3/4 Detail) ---
    markNamedPart(addZLathe('spyglass_eyepiece_neck', [
        [0, -0.148 * S], [L.rEyeNeck, -0.148 * S],
        [L.rEyeNeck * 1.15, -0.128 * S], [L.rMainBrass * 0.96, -0.112 * S],
        [0, -0.112 * S]
    ], 18, matBrass, animGroup, [0, L.barrelY, 0], 0.12));

    markNamedPart(addZLathe('spyglass_eyecup_housing', [
        [L.rEyeNeck * 0.62, -0.166 * S], [L.rEyecup, -0.166 * S],
        [L.rEyecup * 1.04, -0.156 * S], [L.rEyeNeck * 1.06, -0.144 * S],
        [L.rEyeNeck * 0.62, -0.144 * S], [L.rEyeNeck * 0.62, -0.166 * S]
    ], 18, matDarkMetal, animGroup, [0, L.barrelY, 0], 0.10));

    addZLathe('spyglass_ocular_backing', [
        [0, -0.150 * S], [L.rEyeNeck * 0.64, -0.150 * S],
        [L.rEyeNeck * 0.64, -0.144 * S], [0, -0.144 * S]
    ], 14, matOpticCore, animGroup, [0, L.barrelY, 0], 0.0, false);

    addZLathe('spyglass_ocular_glass', [
        [0, -0.158 * S], [L.rEyeNeck * 0.60, -0.154 * S],
        [L.rEyeNeck * 0.60, -0.152 * S], [0, -0.155 * S]
    ], 14, matGlass, animGroup, [0, L.barrelY, 0], 0.0, false);

    const shutterTabGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.010 * S, 0.018 * S, 0.003 * S, 2, 2.4));
    const shutterTab = makeMesh('spyglass_eyepiece_shutter_tab', shutterTabGeo, matBrass);
    shutterTab.position.set(0, L.barrelY + L.rEyecup + 0.002 * S, -0.155 * S);
    animGroup.add(shutterTab);
    shutterTabGeo.dispose();

    // --- Telescoping Stage 1: Middle Draw Tube (3-Stage Only) ---
    let frontParent = animGroup;
    if (isThreeStage) {
        const drawMidPivot = markNamedPart(mountPivotAtLocal('draw_mid_pivot', animGroup, [0, L.barrelY, L.midRestZ], {
            role: 'telescope_draw', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [0, L.midStroke] }, defaultOpenRatio: extensionAmount
        }));
        const drawMidOffset = makeOffsetGroup(drawMidPivot, 'draw_mid_offset', { rot: [0, 0, 0], pos: [0, 0, L.midStroke * extensionAmount] });

        markNamedPart(addZLathe('spyglass_mid_tube', [
            [0, -L.midLen], [L.rMidTube, -L.midLen],
            [L.rMidTube, 0.014 * S], [0, 0.014 * S]
        ], 20, matBrass, drawMidOffset, [0, 0, 0], 0.10));

        addZLathe('spyglass_mid_collar', [
            [L.rMidTube - 0.002 * S, -0.004 * S], [L.rMidCollar, 0],
            [L.rMidCollar + 0.0018 * S, 0.010 * S], [L.rMidCollar, 0.020 * S],
            [L.rMidTube - 0.002 * S, 0.022 * S]
        ], 20, matDarkMetal, drawMidOffset, [0, 0, 0], 0.14);

        addZLathe('spyglass_mid_trim_band', [
            [L.rMidTube - 0.001 * S, -0.036 * S], [L.rMidTube + 0.0022 * S, -0.034 * S],
            [L.rMidTube + 0.0022 * S, -0.026 * S], [L.rMidTube - 0.001 * S, -0.024 * S]
        ], 18, matDarkMetal, drawMidOffset, [0, 0, 0], 0.10);

        frontParent = drawMidOffset;
    }

    // --- Telescoping Stage 2: Front Draw Tube & Objective Bell ---
    const drawFrontPivot = markNamedPart(mountPivotAtLocal(
        'draw_front_pivot',
        frontParent,
        [0, frontParent === animGroup ? L.barrelY : 0, L.frontRestZ],
        {
            role: 'telescope_draw', kind: 'prismatic_slide', axes: ['z'],
            limitsMeters: { z: [0, L.frontStroke] }, defaultOpenRatio: extensionAmount
        }
    ));
    const drawFrontOffset = makeOffsetGroup(drawFrontPivot, 'draw_front_offset', {
        rot: [0, 0, 0], pos: [0, 0, L.frontStroke * extensionAmount]
    });

    markNamedPart(addZLathe('spyglass_front_tube', [
        [0, -L.frontLen], [L.rFrontTube, -L.frontLen],
        [L.rFrontTube, 0.008 * S], [0, 0.008 * S]
    ], 20, matBrass, drawFrontOffset, [0, 0, 0], 0.10));

    addZLathe('spyglass_front_neck_ring', [
        [L.rFrontTube - 0.002 * S, -0.004 * S], [L.rFrontCollar, 0.0],
        [L.rFrontCollar, 0.014 * S], [L.rFrontTube - 0.002 * S, 0.016 * S]
    ], 18, matDarkMetal, drawFrontOffset, [0, 0, 0], 0.12);

    // Flared Objective Bell & Sunshade Hood
    markNamedPart(addZLathe('spyglass_objective_bell', [
        [0, 0.006 * S], [L.rFrontCollar, 0.006 * S],
        [L.rObjBell * 0.94, 0.024 * S], [L.rObjBell, 0.044 * S],
        [L.rObjBell + 0.003 * S, L.objFrontZ], [L.rObjBell * 0.80, L.objFrontZ],
        [L.rObjBell * 0.78, 0.036 * S], [0, 0.036 * S]
    ], 22, matBrass, drawFrontOffset, [0, 0, 0], 0.15));

    addZLathe('spyglass_objective_bezel_band', [
        [L.rObjBell - 0.001 * S, 0.032 * S], [L.rObjBell + 0.004 * S, 0.035 * S],
        [L.rObjBell + 0.004 * S, 0.046 * S], [L.rObjBell - 0.001 * S, 0.048 * S]
    ], 22, matDarkMetal, drawFrontOffset, [0, 0, 0], 0.12);

    // Inner Opaque Optical Chamber + Outer Convex Glass Lens
    markNamedPart(addZLathe('spyglass_objective_optic_core', [
        [0, 0.036 * S], [L.rObjBell * 0.76, 0.036 * S],
        [L.rObjBell * 0.76, 0.042 * S], [0, 0.044 * S]
    ], 18, matOpticCore, drawFrontOffset, [0, 0, 0], 0.0, false));

    markNamedPart(addZLathe('spyglass_objective_lens', [
        [0, 0.049 * S], [L.rObjBell * 0.75, 0.049 * S],
        [L.rObjBell * 0.75, 0.052 * S], [L.rObjBell * 0.42, 0.058 * S],
        [0, 0.060 * S]
    ], 20, matGlass, drawFrontOffset, [0, 0, 0], 0.0, false));

    // Hinged Brass Objective Lens Cap (Opens upward/forward via -X)
    const capHingeY = L.rObjBell + 0.004 * S;
    const capOpenRad = extensionAmount <= 0.05 ? 0 : (0.28 + 0.72 * extensionAmount) * (112 * Math.PI / 180);
    const lensCapPivot = markNamedPart(mountPivotAtLocal('lens_cap_pivot', drawFrontOffset, [0, capHingeY, L.objFrontZ + 0.003 * S], {
        role: 'lens_cap_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [-135, 0] }, defaultOpenRatio: extensionAmount
    }));
    const lensCapOffset = makeOffsetGroup(lensCapPivot, 'lens_cap_offset', { rot: [-capOpenRad, 0, 0] });

    const hingeBarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.026 * S, 0.012 * S, 0.012 * S, 0.003 * S, 2, 2.4));
    lensCapOffset.add(makeMesh('spyglass_cap_hinge_knuckle', hingeBarGeo, matDarkMetal));
    hingeBarGeo.dispose();

    const capArmGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.016 * S, 0.022 * S, 0.008 * S, 0.002 * S, 2, 2.4));
    const capArm = makeMesh('spyglass_cap_hinge_arm', capArmGeo, matBrass);
    capArm.position.set(0, -0.012 * S, 0.004 * S);
    lensCapOffset.add(capArm);
    capArmGeo.dispose();

    markNamedPart(addZLathe('spyglass_lens_cap_disc', [
        [0, 0.0], [L.rObjBell * 0.96, 0.0],
        [L.rObjBell * 1.00, 0.006 * S], [L.rObjBell * 0.88, 0.014 * S],
        [0, 0.016 * S]
    ], 20, matBrass, lensCapOffset, [0, -capHingeY, 0.002 * S], 0.14));

    const capLatchGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.022 * S, 0.012 * S, 0.010 * S, 0.003 * S, 2, 2.4));
    const capLatch = makeMesh('spyglass_cap_latch', capLatchGeo, matDarkMetal);
    capLatch.position.set(0, -capHingeY - L.rObjBell * 0.96, 0.007 * S);
    lensCapOffset.add(capLatch);
    capLatchGeo.dispose();

    // --- Optional Sculpted Walnut & Brass Display Stand ---
    if (hasDisplayStand) {
        const footH = 0.012 * S;
        const baseGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW, L.plinthH * 0.56, L.plinthD, 0.008 * S, 2, 2.4));
        const baseMesh = markNamedPart(makeMesh('stand_plinth_base', baseGeo, matWood));
        baseMesh.position.set(0, footH + L.plinthH * 0.28, 0);
        animGroup.add(baseMesh);
        baseGeo.dispose();

        const deckGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plinthW - 0.018 * S, L.plinthH * 0.48, L.plinthD - 0.018 * S, 0.006 * S, 2, 2.4));
        const deckMesh = markNamedPart(makeMesh('stand_plinth_deck', deckGeo, matWood));
        deckMesh.position.set(0, footH + L.plinthH * 0.56 + L.plinthH * 0.24 - 0.002 * S, 0);
        animGroup.add(deckMesh);
        deckGeo.dispose();

        const footGeo = makeLatheProfile([
            [0, 0], [0.014 * S, 0], [0.017 * S, footH * 0.5], [0.012 * S, footH + 0.004 * S], [0, footH + 0.004 * S]
        ], 10);
        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const foot = makeMesh(`stand_foot_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, footGeo, matBrass);
                foot.position.set(sx * (L.plinthW * 0.38), 0, sz * (L.plinthD * 0.40));
                animGroup.add(foot);
            }
        }
        footGeo.dispose();

        const deckTopY = footH + L.plinthH - 0.002 * S;
        const cradleGapY = L.barrelY - L.rMainLeather - deckTopY;
        const yokePts = [
            [-0.046 * S, 0], [0.046 * S, 0],
            [0.056 * S, cradleGapY + 0.036 * S], [0.044 * S, cradleGapY + 0.038 * S],
            [0.034 * S, cradleGapY + 0.008 * S], [0, cradleGapY - 0.002 * S],
            [-0.034 * S, cradleGapY + 0.008 * S], [-0.044 * S, cradleGapY + 0.038 * S],
            [-0.056 * S, cradleGapY + 0.036 * S]
        ];
        const yokeGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(yokePts, 0.018 * S, 0.003 * S, {
            axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2
        }), 0.14);
        const padGeo = makeRoundedBox(0.068 * S, 0.010 * S, 0.022 * S, 0.004 * S, 2, 2.4);

        for (const [tag, zPos] of [['rear', -0.064 * S], ['front', 0.064 * S]]) {
            const yoke = markNamedPart(makeMesh(`stand_yoke_${tag}`, yokeGeo, matBrass));
            yoke.position.set(0, deckTopY - 0.004 * S, zPos);
            animGroup.add(yoke);

            const pad = makeMesh(`stand_velvet_pad_${tag}`, padGeo, matVelvet);
            pad.position.set(0, L.barrelY - L.rMainLeather - 0.001 * S, zPos);
            animGroup.add(pad);
        }
        yokeGeo.dispose();
        padGeo.dispose();

        // Front Engraved Brass Nameplate + Canvas Decal
        const plateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.092 * S, 0.022 * S, 0.008 * S, 0.002 * S, 2, 2.4));
        const plateMesh = markNamedPart(makeMesh('stand_nameplate', plateGeo, matBrass));
        plateMesh.position.set(0, footH + L.plinthH * 0.42, L.plinthD * 0.5 + 0.003 * S);
        animGroup.add(plateMesh);
        plateGeo.dispose();

        const plateMat = makeCanvasDecal('mat_spy_nameplate', (ctx2d, w, h) => {
            ctx2d.fillStyle = '#242933';
            ctx2d.fillRect(0, 0, w, h);
            ctx2d.strokeStyle = pal.brass;
            ctx2d.lineWidth = 6;
            ctx2d.strokeRect(8, 8, w - 16, h - 16);
            ctx2d.fillStyle = '#FFF6E5';
            ctx2d.font = 'bold 34px Georgia, serif';
            ctx2d.textAlign = 'center';
            ctx2d.textBaseline = 'middle';
            ctx2d.fillText(pal.title, w * 0.5, h * 0.52, w - 36);
        }, { width: 256, height: 64, roughness: 0.30, metalness: 0.35 });
        mountSurfaceDecal('stand_nameplate_text', plateMesh, plateMat, [0.084 * S, 0.017 * S], {
            face: '+z', surfaceOffset: 0.0035 * S, parent: animGroup
        });
    }

    // --- Sockets & Analytical Colliders ---
    addSocket('pickup_center', animGroup, [0, L.barrelY, 0], [0, 0, 0], { provides: 'pickup' });
    addSocket('grip', animGroup, [0, L.barrelY, 0], [0, 0, 0], { provides: 'tool' });
    addSocket('optic_lens_fx', drawFrontOffset, [0, 0, L.objFrontZ + 0.012 * S], [0, 0, 0], { accepts: ['vfx_status', 'vfx_muzzle'] });
    addAutoCollider(animGroup, { name: 'col_spyglass_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}