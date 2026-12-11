// Asset: extra_life_balloon | Pack: powerup_pickup_pack | OpenPoly3D V1.0 Recipe
// Iconic vinyl-chibi 1-UP extra life balloon tethered to a weighted brass anchor plinth with 512px emblem decal, skinned ribbon tail, and optional angelic wings + halo ring.

export const meta = {
    id: 'extra_life_balloon',
    name: 'Extra Life Balloon',
    pack: 'powerup_pickup_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'extra_life_powerup'],
    sceneTags: ['balloon', 'extra_life', '1up', 'powerup', 'pickup', 'arcade', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_red', options: ['classic_red', 'emerald_1up', 'royal_gold', 'star_cyan'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        balloonPlumpness: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.22, step: 0.05 },
        hasHaloAndWings: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic 1-UP Balloon', values: { colorway: 'classic_red', accentColor: '', balloonPlumpness: 1.0, hasHaloAndWings: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Pocket Mini Balloon', values: { colorway: 'emerald_1up', accentColor: '', balloonPlumpness: 0.84, hasHaloAndWings: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Grand Royal Extra Life', values: { colorway: 'royal_gold', accentColor: '', balloonPlumpness: 1.20, hasHaloAndWings: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Luminous Starlight 1-UP', values: { colorway: 'star_cyan', accentColor: '#00E5FF', balloonPlumpness: 1.05, hasHaloAndWings: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Classic Wingless Green', values: { colorway: 'emerald_1up', accentColor: '#FF9E2C', balloonPlumpness: 0.92, hasHaloAndWings: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['star_invincibility_charm', 'golden_health_heart', 'speed_boost_sneaker', 'shield_bubble_orb'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeBeveledExtrude, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, makeSkinnedTube,
        mountPivotAtLocal, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_red', 'emerald_1up', 'royal_gold', 'star_cyan'], 'classic_red');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const balloonPlumpness = clamp(options.balloonPlumpness, 0.82, 1.22, 1.0);
    const hasHaloAndWings = options.hasHaloAndWings !== undefined ? Boolean(options.hasHaloAndWings) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, balloonPlumpness, hasHaloAndWings, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, rarity: 'epic'
    });

    const PALETTES = {
        classic_red: { primary: '#E03E4F', ribbon: '#2F6FD6', brass: '#D4A24C', glow: '#FF9E2C', weight: '#3A414A', cream: '#FFF6E5' },
        emerald_1up: { primary: '#38A856', ribbon: '#C93B4B', brass: '#D8A94E', glow: '#6BFF8A', weight: '#34423C', cream: '#FFF8E8' },
        royal_gold:  { primary: '#E6A82E', ribbon: '#7A35B8', brass: '#E2BA64', glow: '#FFE066', weight: '#3D3746', cream: '#FFF9EC' },
        star_cyan:   { primary: '#269CE6', ribbon: '#D93B6B', brass: '#B8C4D0', glow: '#00E5FF', weight: '#2E3A4A', cream: '#F0FAFF' }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_red;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        rWeight: 0.088 * S,
        weightH: 0.036 * S,
        tetherH: 0.145 * S,
        knotY: 0.181 * S,
        rNeck: 0.022 * S,
        balloonBotY: 0.194 * S,
        balloonH: 0.285 * S,
        balloonTopY: 0.479 * S,
        bellyCenterY: 0.194 * S + 0.285 * S * 0.56,
        rBelly: 0.128 * balloonPlumpness * S,
        rEmblem: 0.056 * S,
        rCore: 0.022 * S,
        rHalo: 0.072 * S,
        rCord: 0.0055 * S,
        rStud: 0.0075 * S
    });

    const matBalloon = makeMat('mat_balloon_vinyl', 'primary_surface', {
        color: pal.primary, roughness: 0.24, metalness: 0.04,
        clearcoat: 0.48, clearcoatRoughness: 0.16, aoMode: 'warm'
    });
    const matCream = makeMat('mat_balloon_cream', 'secondary_trim', {
        color: pal.cream, roughness: 0.46, metalness: 0.02, aoMode: 'warm'
    });
    const matBrass = makeMat('mat_brass_trim', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.90
    });
    const matRibbon = makeMat('mat_ribbon_cloth', 'cloth_accent', {
        color: pal.ribbon, roughness: 0.78, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matWeight = makeMat('mat_weight_stone', 'stone_mineral', {
        color: pal.weight, roughness: 0.84, metalness: 0.04
    });
    const matGlow = makeMat('mat_core_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.08, aoAxis: 'radial_y',
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matEmblemDecal = makeCanvasDecal('mat_emblem_1up', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.48;
        ctx.fillStyle = pal.cream;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = pal.primary;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = pal.primary;
        ctx.beginPath();
        const hy = cy - h * 0.18;
        const hs = w * 0.12;
        ctx.moveTo(cx, hy + hs * 0.95);
        ctx.bezierCurveTo(cx - hs * 1.35, hy + hs * 0.15, cx - hs * 1.15, hy - hs * 0.95, cx, hy - hs * 0.25);
        ctx.bezierCurveTo(cx + hs * 1.15, hy - hs * 0.95, cx + hs * 1.35, hy + hs * 0.15, cx, hy + hs * 0.95);
        ctx.fill();

        ctx.fillStyle = '#262B36';
        ctx.font = `900 ${Math.round(w * 0.29)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('1UP', cx, cy + h * 0.18, w * 0.72);
    }, {
        size: 512, clipCircle: true, roughness: 0.32, metalness: 0.02,
        dayEmissive: '#000000', dayEmissiveIntensity: 0,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.22, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_red;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_balloon_vinyl) matByName.mat_balloon_vinyl.color.set(p.primary);
        if (matByName.mat_balloon_cream) matByName.mat_balloon_cream.color.set(p.cream);
        if (matByName.mat_brass_trim) matByName.mat_brass_trim.color.set(p.brass);
        if (matByName.mat_ribbon_cloth) matByName.mat_ribbon_cloth.color.set(p.ribbon);
        if (matByName.mat_weight_stone) matByName.mat_weight_stone.color.set(p.weight);
        if (matByName.mat_core_glow) {
            matByName.mat_core_glow.color.set(g);
            setDayEmissive(matByName.mat_core_glow, g, 0.35);
            setNightEmissive(matByName.mat_core_glow, g, 1.35);
        }
        if (matByName.mat_emblem_1up) {
            setNightEmissive(matByName.mat_emblem_1up, g, 0.22);
        }
    });

    // --- 1. Weighted Anchor Plinth (Flat on y = 0) ---
    const weightBodyGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rWeight * 0.96, 0], [L.rWeight, L.weightH * 0.38],
        [L.rWeight * 0.88, L.weightH * 0.82], [L.rWeight * 0.62, L.weightH], [0, L.weightH]
    ], 18));
    animGroup.add(markNamedPart(makeMesh('weight_base_body', weightBodyGeo, matWeight)));
    weightBodyGeo.dispose();

    const weightRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rWeight * 0.90, 0.004 * S], [L.rWeight * 1.05, 0.006 * S],
        [L.rWeight * 1.05, L.weightH * 0.56], [L.rWeight * 0.90, L.weightH * 0.60]
    ], 18));
    animGroup.add(makeMesh('weight_base_rim', weightRimGeo, matBrass));
    weightRimGeo.dispose();

    const weightCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.weightH - 0.004 * S], [L.rWeight * 0.44, L.weightH - 0.004 * S],
        [L.rWeight * 0.36, L.weightH + 0.012 * S], [0, L.weightH + 0.015 * S]
    ], 14));
    animGroup.add(makeMesh('weight_base_cap', weightCapGeo, matBrass));
    weightCapGeo.dispose();

    const loopPts = [];
    for (let i = 0; i <= 10; i++) {
        const a = (i / 10) * Math.PI;
        loopPts.push([Math.cos(a) * 0.018 * S, L.weightH + 0.006 * S + Math.sin(a) * 0.022 * S, 0]);
    }
    const loopGeo = makeTaperedTube(loopPts, 0.0045 * S, 10, 6);
    animGroup.add(makeMesh('weight_anchor_loop', loopGeo, matBrass));
    loopGeo.dispose();

    const studGeo = new THREE.SphereGeometry(L.rStud, 8, 6);
    for (let i = 0; i < 4; i++) {
        const a = (i * 0.5 + 0.25) * Math.PI;
        const stud = makeMesh(`weight_stud_${i + 1}`, studGeo, matBrass);
        stud.position.set(Math.cos(a) * L.rWeight * 0.98, L.weightH * 0.34, Math.sin(a) * L.rWeight * 0.98);
        animGroup.add(stud);
    }
    studGeo.dispose();

    // --- 2. Sculpted Tether String, Knot & Ribbon Bow ---
    const cordPts = [
        [0, L.weightH + 0.018 * S, 0],
        [0.014 * S, L.weightH + L.tetherH * 0.28, 0.008 * S],
        [-0.012 * S, L.weightH + L.tetherH * 0.62, -0.006 * S],
        [0.005 * S, L.weightH + L.tetherH * 0.86, 0.003 * S],
        [0, L.knotY + 0.008 * S, 0]
    ];
    const cordGeo = makeTaperedTube(cordPts, L.rCord, 14, 6);
    animGroup.add(markNamedPart(makeMesh('tether_cord', cordGeo, matRibbon)));
    cordGeo.dispose();

    const knotGeo = makeLatheProfile([
        [0, L.knotY - 0.016 * S], [L.rNeck * 1.15, L.knotY - 0.012 * S],
        [L.rNeck * 0.62, L.knotY + 0.005 * S], [L.rNeck * 0.95, L.balloonBotY + 0.012 * S], [0, L.balloonBotY + 0.012 * S]
    ], 12);
    animGroup.add(markNamedPart(makeMesh('balloon_knot', knotGeo, matBalloon)));
    knotGeo.dispose();

    const tieCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rNeck * 0.56, L.knotY - 0.002 * S], [L.rNeck * 0.98, L.knotY],
        [L.rNeck * 0.98, L.knotY + 0.014 * S], [L.rNeck * 0.56, L.knotY + 0.016 * S]
    ], 14));
    animGroup.add(makeMesh('balloon_tie_collar', tieCollarGeo, matBrass));
    tieCollarGeo.dispose();

    const bowKnotGeo = makeRoundedBox(0.022 * S, 0.018 * S, 0.018 * S, 0.005 * S, 2, 2.3);
    const bowKnot = makeMesh('ribbon_bow_knot', bowKnotGeo, matRibbon);
    bowKnot.position.set(0, L.knotY + 0.006 * S, L.rNeck * 0.78);
    animGroup.add(bowKnot);
    bowKnotGeo.dispose();

    for (const sgn of [-1, 1]) {
        const tag = sgn < 0 ? 'r' : 'l';
        const bowPts = [
            [0, L.knotY + 0.006 * S, L.rNeck * 0.72],
            [sgn * 0.030 * S, L.knotY + 0.024 * S, L.rNeck * 0.85],
            [sgn * 0.044 * S, L.knotY + 0.005 * S, L.rNeck * 0.76],
            [sgn * 0.026 * S, L.knotY - 0.014 * S, L.rNeck * 0.68],
            [0, L.knotY + 0.004 * S, L.rNeck * 0.70]
        ];
        const bowGeo = makeTaperedTube(bowPts, [0.005 * S, 0.0085 * S, 0.009 * S, 0.0075 * S, 0.005 * S], 12, 6, { profile: 'ribbon', aspect: 1.8 });
        animGroup.add(makeMesh(`ribbon_bow_${tag}`, bowGeo, matRibbon));
        bowGeo.dispose();
    }

    // Skinned flowing ribbon tail (handheld_showcase tassel chain)
    const tasselPivot = mountPivotAtLocal('tassel_pivot', animGroup, [0, L.knotY, -L.rNeck * 0.45], {
        role: 'cloth_chain', kind: 'rigid_pivot', axes: ['x', 'z'],
        limitsDeg: { x: [-25, 25], z: [-25, 25] }
    });
    const tasselPts = [
        [0, 0.008 * S, 0.006 * S],
        [0.018 * S, -0.032 * S, -0.014 * S],
        [0.008 * S, -0.072 * S, -0.026 * S],
        [0.028 * S, -0.108 * S, -0.018 * S]
    ];
    makeSkinnedTube('tassel_ribbon', tasselPts, [0.008 * S, 0.011 * S, 0.012 * S, 0.005 * S], matRibbon, {
        boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot,
        profile: 'ribbon', aspect: 2.2, normalHint: [0, 0, 1], tubularSeg: 14, radialSeg: 6
    });

    // --- 3. Plump Vinyl-Chibi Balloon Body ---
    const evalBalloonR = (u) => {
        const t = Math.max(0, Math.min(1, u));
        const bell = Math.sin(Math.pow(t, 0.78) * Math.PI);
        return L.rNeck * 0.35 * (1 - t) + L.rBelly * Math.pow(bell, 0.86);
    };
    const balloonPairs = [[0, L.balloonBotY]];
    const bSteps = 16;
    for (let i = 1; i < bSteps; i++) {
        const u = i / bSteps;
        balloonPairs.push([evalBalloonR(u), L.balloonBotY + u * L.balloonH]);
    }
    balloonPairs.push([0, L.balloonTopY]);
    const balloonGeo = makeLatheProfile(balloonPairs, 24);
    animGroup.add(markNamedPart(makeMesh('balloon_body', balloonGeo, matBalloon)));
    balloonGeo.dispose();

    // Sculpted glossy highlight beads on upper-front-left cheek for Pop Mart vinyl charm
    const hiGeo1 = new THREE.SphereGeometry(0.015 * S, 10, 8);
    hiGeo1.scale(0.85, 1.45, 0.45);
    const hi1 = makeMesh('balloon_highlight_1', hiGeo1, matCream);
    hi1.position.set(L.rBelly * 0.46, L.balloonBotY + L.balloonH * 0.76, L.rBelly * 0.62);
    hi1.rotation.set(-0.42, 0.58, -0.26);
    animGroup.add(hi1);
    hiGeo1.dispose();

    const hiGeo2 = new THREE.SphereGeometry(0.0085 * S, 8, 6);
    hiGeo2.scale(0.9, 1.1, 0.45);
    const hi2 = makeMesh('balloon_highlight_2', hiGeo2, matCream);
    hi2.position.set(L.rBelly * 0.56, L.balloonBotY + L.balloonH * 0.64, L.rBelly * 0.68);
    hi2.rotation.set(-0.22, 0.64, -0.18);
    animGroup.add(hi2);
    hiGeo2.dispose();

    // Top crown cap & energy core star crystal (top_down focal detail)
    const crownCapGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.balloonTopY - 0.012 * S], [0.032 * S, L.balloonTopY - 0.010 * S],
        [0.028 * S, L.balloonTopY + 0.006 * S], [0.016 * S, L.balloonTopY + 0.014 * S], [0, L.balloonTopY + 0.014 * S]
    ], 14));
    animGroup.add(makeMesh('balloon_crown_cap', crownCapGeo, matBrass));
    crownCapGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.balloonTopY + 0.024 * S, 0], {
        role: 'energy_core', kind: 'rigid_pivot', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y' }
    });
    const coreGeo = makeFaceted(new THREE.OctahedronGeometry(L.rCore, 0));
    coreGeo.scale(0.85, 1.25, 0.85);
    corePivot.add(markNamedPart(makeMesh('core_star_gem', coreGeo, matGlow)));
    coreGeo.dispose();

    // --- 4. Front (+Z) 1-UP Medallion Bezel & 512px Circular Decal ---
    const frontR = evalBalloonR(0.56);
    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.022 * S], [L.rEmblem * 1.16, -0.022 * S],
        [L.rEmblem * 1.18, 0.008 * S], [L.rEmblem * 1.02, 0.012 * S],
        [L.rEmblem * 0.96, 0.006 * S], [0, 0.006 * S]
    ], 20));
    const bezelMesh = makeMesh('emblem_bezel_f', bezelGeo, matBrass);
    bezelMesh.position.set(0, L.bellyCenterY, frontR - 0.004 * S);
    bezelMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(markNamedPart(bezelMesh));
    bezelGeo.dispose();

    const plateGeo = makeLatheProfile([
        [0, -0.008 * S], [L.rEmblem * 0.96, -0.008 * S],
        [L.rEmblem * 0.96, 0.011 * S], [0, 0.011 * S]
    ], 20);
    const plateMesh = makeMesh('emblem_plate_f', plateGeo, matCream);
    plateMesh.position.set(0, L.bellyCenterY, frontR - 0.004 * S);
    plateMesh.rotation.x = Math.PI * 0.5;
    animGroup.add(plateMesh);
    plateGeo.dispose();

    const decalDiam = L.rEmblem * 1.76;
    mountSurfaceDecal('emblem_decal_1up', plateMesh, matEmblemDecal, [decalDiam, decalDiam], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: false
    });

    // --- 5. Back (-Z) Sculpted Star Patch (back_34 Detail) ---
    const backDiscGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.020 * S], [L.rEmblem * 0.84, -0.020 * S],
        [L.rEmblem * 0.80, 0.008 * S], [0, 0.010 * S]
    ], 18));
    const backDisc = makeMesh('back_patch_base', backDiscGeo, matCream);
    backDisc.position.set(0, L.bellyCenterY, -(frontR - 0.004 * S));
    backDisc.rotation.x = -Math.PI * 0.5;
    animGroup.add(backDisc);
    backDiscGeo.dispose();

    const starPts = [];
    for (let i = 0; i < 10; i++) {
        const ang = (i / 10) * Math.PI * 2 + Math.PI * 0.5;
        const rad = (i % 2 === 0 ? 0.032 : 0.015) * S;
        starPts.push([Math.cos(ang) * rad, Math.sin(ang) * rad]);
    }
    const starGeo = makeBeveledExtrude(starPts, 0.012 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 });
    const backStar = makeMesh('back_patch_star', starGeo, matBrass);
    backStar.position.set(0, L.bellyCenterY, -(frontR + 0.008 * S));
    animGroup.add(backStar);
    starGeo.dispose();

    // --- 6. Optional Angelic Mini-Wings & Floating Halo Ring (Structure Knob) ---
    if (hasHaloAndWings) {
        const wingShape = [
            [0, -0.018 * S], [0.032 * S, -0.022 * S], [0.068 * S, -0.008 * S],
            [0.088 * S, 0.022 * S], [0.072 * S, 0.044 * S], [0.036 * S, 0.038 * S], [0, 0.016 * S]
        ];
        const wingMainGeo = makeBeveledExtrude(wingShape, 0.016 * S, 0.004 * S, { axis: 'z', bevelSegments: 2 });
        const featherGeo = makeRoundedBox(0.044 * S, 0.016 * S, 0.012 * S, 0.005 * S, 2, 2.3);

        for (const sgn of [-1, 1]) {
            const tag = sgn < 0 ? 'r' : 'l';
            const wGroup = makeMesh(`wing_main_${tag}`, wingMainGeo, matCream);
            wGroup.position.set(sgn * (frontR - 0.014 * S), L.bellyCenterY + 0.010 * S, -0.012 * S);
            wGroup.scale.x = sgn;
            wGroup.rotation.y = -sgn * 0.28;
            animGroup.add(markNamedPart(wGroup));

            const f1 = makeMesh(`wing_feather_upper_${tag}`, featherGeo, matCream);
            f1.position.set(sgn * (frontR + 0.032 * S), L.bellyCenterY + 0.026 * S, -0.026 * S);
            f1.rotation.set(0, -sgn * 0.28, sgn * 0.22);
            animGroup.add(f1);

            const f2 = makeMesh(`wing_feather_lower_${tag}`, featherGeo, matBrass);
            f2.position.set(sgn * (frontR + 0.016 * S), L.bellyCenterY - 0.004 * S, -0.020 * S);
            f2.scale.set(0.75, 0.85, 0.9);
            f2.rotation.set(0, -sgn * 0.28, -sgn * 0.14);
            animGroup.add(f2);
        }
        wingMainGeo.dispose();
        featherGeo.dispose();

        // Floating angelic crown halo ring above balloon (zero clipping with body or wings)
        const ringPivot = mountPivotAtLocal('ring_1_pivot', animGroup, [0, L.balloonTopY + 0.058 * S, 0], {
            role: 'vfx_spinner', kind: 'rigid_pivot', axes: ['y'],
            idleMotion: { spinRpm: 24, spinAxis: 'y', bobAmpMeters: 0.012, bobHz: 0.9 }
        });

        const haloGeo = new THREE.TorusGeometry(L.rHalo, 0.0085 * S, 10, 28);
        haloGeo.rotateX(Math.PI * 0.5);
        const haloMesh = makeMesh('halo_crown_ring', haloGeo, matGlow, false);
        haloMesh.userData.allowFloat = true;
        ringPivot.add(markNamedPart(haloMesh));
        haloGeo.dispose();

        const pipGeo = makeFaceted(new THREE.OctahedronGeometry(0.011 * S, 0));
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) * 0.5;
            const pip = makeMesh(`halo_sparkle_gem_${i + 1}`, pipGeo, matBrass, false);
            pip.position.set(Math.cos(a) * L.rHalo, 0, Math.sin(a) * L.rHalo);
            pip.userData.allowFloat = true;
            ringPivot.add(pip);
        }
        pipGeo.dispose();
    }

    // --- 7. Sockets & Physics Collider ---
    addSocket('pickup_center', animGroup, [0, L.bellyCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_extra_life_balloon', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}