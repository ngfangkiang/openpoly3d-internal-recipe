// Asset: ventilated_wire_shelf | Pack: interior | OpenPoly3D V1.0 Recipe
// Ventilated wire shelving unit with adjustable tiers, rear X-bracing, casters/levelers, and pull-out wire basket.
// Rig: hinge_mechanism (prismatic_slide pull-out basket) | Align: bottom-only | Faces: +Z

export const meta = {
    id: 'ventilated_wire_shelf',
    name: 'Ventilated Wire Shelf',
    pack: 'interior',
    archetype: 'ergonomic_furniture',
    rigClass: 'hinge_mechanism',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.85, canStackOnTop: true, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['storage_rack', 'openable_drawer', 'surface_placement'],
    sceneTags: ['shelf', 'wire_rack', 'storage', 'furniture', 'interior', 'industrial', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 25, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'chrome_steel', options: ['chrome_steel', 'matte_obsidian', 'sage_enamel'] },
        widthSpan: { type: 'number', group: 'proportion', default: 1.10, min: 0.85, max: 1.45, step: 0.15 },
        shelfTiers: { type: 'integer', group: 'structure', default: 4, min: 3, max: 5, step: 1 },
        hasRollingCasters: { type: 'boolean', group: 'structure', default: true },
        openAmount: { type: 'number', group: 'state', default: 0.0, min: 0.0, max: 1.0, step: 0.2 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.15, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Chrome Utility Rack',
            values: { colorway: 'chrome_steel', widthSpan: 1.10, shelfTiers: 4, hasRollingCasters: true, openAmount: 0.0, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Compact Sage Pantry',
            values: { colorway: 'sage_enamel', widthSpan: 0.85, shelfTiers: 3, hasRollingCasters: false, openAmount: 0.0, nightMode: false, scale: 0.90 }
        },
        grand_max: {
            label: 'Tall Obsidian Storage',
            values: { colorway: 'matte_obsidian', widthSpan: 1.45, shelfTiers: 5, hasRollingCasters: true, openAmount: 0.8, nightMode: false, scale: 1.10 }
        },
        night_or_state: {
            label: 'Lit Studio Rack',
            values: { colorway: 'chrome_steel', widthSpan: 1.25, shelfTiers: 4, hasRollingCasters: true, openAmount: 0.4, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Wide Fixed Pantry',
            values: { colorway: 'sage_enamel', widthSpan: 1.25, shelfTiers: 4, hasRollingCasters: false, openAmount: 0.2, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['rolling_utility_cart', 'modular_storage_bins', 'pantry_pegboard_wall', 'industrial_step_stool'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, strictLayout, inferSpatialPropRoleProfile,
        makeMat, makeMesh, mountPivotAtLocal, makeOffsetGroup,
        makeRoundedBox, makeRecessedPanel, makeLatheProfile, makeStrutBetween,
        makeTaperedTube, makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['chrome_steel', 'matte_obsidian', 'sage_enamel'], 'chrome_steel');
    const widthSpan = clamp(options.widthSpan, 0.85, 1.45, 1.10);
    const shelfTiers = clampInt(options.shelfTiers, 3, 5, 4);
    const hasRollingCasters = options.hasRollingCasters !== undefined ? Boolean(options.hasRollingCasters) : true;
    const openAmount = clamp(options.openAmount, 0.0, 1.0, 0.0);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.15, 1.0);

    setAppliedOptions({ colorway, widthSpan, shelfTiers, hasRollingCasters, openAmount, nightMode, scale: S });

    const roleProfile = inferSpatialPropRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags, colorway
    });

    const PALETTES = {
        chrome_steel: {
            metal: '#C4CFD9', polymer: '#2E343E', hardware: '#D4A24C',
            bin: '#E5ECF2', wood: '#9C6B3F', labelBg: '#2F6FD6', glow: '#FFF2C6'
        },
        matte_obsidian: {
            metal: '#3A414A', polymer: '#22262E', hardware: '#C89B4B',
            bin: '#525964', wood: '#7A4F2B', labelBg: '#C93B4B', glow: '#00E5FF'
        },
        sage_enamel: {
            metal: '#6E9480', polymer: '#36443D', hardware: '#D4A24C',
            bin: '#F2EFE6', wood: '#A8784A', labelBg: '#3B8C5A', glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.chrome_steel;

    const footH = (hasRollingCasters ? 0.115 : 0.048) * S;
    const tierStep = 0.36 * S;
    const postBodyH = (0.14 + (shelfTiers - 1) * 0.36 + 0.10) * S;
    const shelfW = widthSpan * S;
    const shelfD = 0.48 * S;
    const postInsetX = 0.036 * S;
    const postInsetZ = 0.036 * S;
    const basketW = shelfW - 0.16 * S;
    const basketD = shelfD - 0.08 * S;
    const basketH = 0.135 * S;

    const L = strictLayout({
        S,
        shelfW,
        shelfD,
        shelfTiers,
        footH,
        postBodyH,
        totalH: footH + postBodyH,
        postHalfX: shelfW * 0.5 - postInsetX,
        postHalfZ: shelfD * 0.5 - postInsetZ,
        rPost: 0.017 * S,
        rCollar: 0.024 * S,
        rRim: 0.0085 * S,
        rWire: 0.0048 * S,
        rWheel: 0.036 * S,
        deckThick: 0.036 * S,
        firstTierY: footH + 0.12 * S,
        tierStep,
        basketW,
        basketD,
        basketH,
        basketStroke: 0.30 * S,
        ribCount: Math.max(9, Math.round(widthSpan * 10))
    });

    const matFrame = makeMat('mat_wire_frame', 'metal_hardware', {
        color: pal.metal,
        roughness: colorway === 'chrome_steel' ? 0.22 : 0.34,
        metalness: colorway === 'chrome_steel' ? 0.58 : 0.42,
        hdrMetalness: colorway === 'chrome_steel' ? 0.92 : 0.72,
        weathering: roleProfile.weatheringPreset
    });
    const matPolymer = makeMat('mat_collar_polymer', 'secondary_trim', {
        color: pal.polymer,
        roughness: 0.84,
        metalness: 0.02,
        microKind: 'rubber'
    });
    const matHardware = makeMat('mat_brass_hardware', 'metal_hardware', {
        color: pal.hardware,
        roughness: 0.26,
        metalness: 0.55,
        hdrMetalness: 0.88
    });
    const matBin = makeMat('mat_shelf_bin', 'primary_surface', {
        color: pal.bin,
        roughness: 0.48,
        metalness: 0.04
    });
    const matWood = makeMat('mat_crate_wood', 'wood_natural', {
        color: pal.wood,
        roughness: 0.74,
        metalness: 0.02
    });
    const matGlow = makeMat('mat_led_strip', 'emissive_core', {
        color: pal.glow,
        roughness: 0.14,
        metalness: 0.05,
        emissive: pal.glow,
        emissiveIntensity: nightMode ? 1.55 : 0.18,
        dayEmissive: pal.glow,
        dayEmissiveIntensity: 0.18,
        nightEmissive: pal.glow,
        nightEmissiveIntensity: 1.55
    });

    const matLabelDecal = makeCanvasDecal('mat_rack_label_decal', (ctx, w, h) => {
        ctx.fillStyle = '#F7F5EE';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = pal.labelBg;
        ctx.fillRect(0, 0, w, h * 0.34);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = 'bold 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('ZONE A-04', w * 0.5, h * 0.18, w * 0.86);
        ctx.fillStyle = '#22262E';
        ctx.font = 'bold 24px monospace';
        ctx.fillText('VENT-RACK 120KG', w * 0.5, h * 0.62, w * 0.88);
        ctx.fillStyle = '#6A727E';
        for (let i = 0; i < 16; i++) {
            const bw = (i % 3 === 0 ? 6 : 3);
            ctx.fillRect(w * 0.16 + i * (w * 0.042), h * 0.78, bw, h * 0.14);
        }
    }, { width: 256, height: 128, roughness: 0.42, metalness: 0.02, transparent: false });

    registerStyleUpdater((applied, { matByName, setDayEmissive, setNightEmissive, setBasePbr }) => {
        const p = PALETTES[applied.colorway] || PALETTES.chrome_steel;
        if (matByName.mat_wire_frame) {
            matByName.mat_wire_frame.color.set(p.metal);
            const isChrome = applied.colorway === 'chrome_steel';
            setBasePbr(matByName.mat_wire_frame, {
                roughness: isChrome ? 0.22 : 0.34,
                metalness: isChrome ? 0.58 : 0.42,
                hdrMetalness: isChrome ? 0.92 : 0.72
            });
        }
        if (matByName.mat_collar_polymer) matByName.mat_collar_polymer.color.set(p.polymer);
        if (matByName.mat_brass_hardware) matByName.mat_brass_hardware.color.set(p.hardware);
        if (matByName.mat_shelf_bin) matByName.mat_shelf_bin.color.set(p.bin);
        if (matByName.mat_crate_wood) matByName.mat_crate_wood.color.set(p.wood);
        if (matByName.mat_led_strip) {
            matByName.mat_led_strip.color.set(p.glow);
            setDayEmissive(matByName.mat_led_strip, p.glow, 0.18);
            setNightEmissive(matByName.mat_led_strip, p.glow, 1.55);
        }
    });

    // 1. Four Corner Tubular Posts with Machined Adjustment Grooves & Top Caps
    const postProfile = [[0, 0], [L.rPost, 0]];
    const grooveCount = Math.max(6, Math.floor(L.postBodyH / (0.14 * S)));
    for (let g = 1; g < grooveCount; g++) {
        const gy = (g / grooveCount) * L.postBodyH;
        postProfile.push([L.rPost, gy - 0.005 * S]);
        postProfile.push([L.rPost * 0.84, gy]);
        postProfile.push([L.rPost, gy + 0.005 * S]);
    }
    postProfile.push([L.rPost, L.postBodyH], [0, L.postBodyH]);
    const postGeo = makeLatheProfile(postProfile, 10);

    const capGeo = makeLatheProfile([
        [0, 0], [L.rPost * 1.12, 0], [L.rPost * 1.16, 0.012 * S],
        [L.rPost * 0.92, 0.024 * S], [0, 0.028 * S]
    ], 10);

    const wheelGeo = makeLatheProfile([
        [0, -0.014 * S], [L.rWheel * 0.72, -0.014 * S], [L.rWheel, -0.010 * S],
        [L.rWheel, 0.010 * S], [L.rWheel * 0.72, 0.014 * S], [0, 0.014 * S]
    ], 12);

    const footGeo = makeLatheProfile([
        [0, 0], [0.028 * S, 0], [0.026 * S, 0.014 * S],
        [0.016 * S, 0.022 * S], [0.016 * S, 0.044 * S], [0, 0.044 * S]
    ], 10);

    const footStemGeo = makeLatheProfile([
        [0, 0], [0.020 * S, 0], [0.020 * S, 0.016 * S], [0.011 * S, 0.018 * S],
        [0.011 * S, 0.036 * S], [0, 0.036 * S]
    ], 8);

    const postCorners = [
        { sx: 1, sz: 1, tag: 'lf' },
        { sx: -1, sz: 1, tag: 'rf' },
        { sx: 1, sz: -1, tag: 'lb' },
        { sx: -1, sz: -1, tag: 'rb' }
    ];

    for (const c of postCorners) {
        const px = c.sx * L.postHalfX;
        const pz = c.sz * L.postHalfZ;
        const post = markNamedPart(makeMesh(`shelf_post_${c.tag}`, postGeo, matFrame));
        post.position.set(px, L.footH, pz);
        const cap = makeMesh(`shelf_post_cap_${c.tag}`, capGeo, matPolymer);
        cap.position.set(px, L.footH + L.postBodyH - 0.004 * S, pz);
        animGroup.add(post, cap);

        if (hasRollingCasters) {
            const stem = makeMesh(`caster_stem_${c.tag}`, footStemGeo, matHardware);
            stem.position.set(px, L.footH - 0.024 * S, pz);
            const fork = makeMesh(`caster_fork_${c.tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.056 * S, 0.052 * S, 0.008 * S, 1, 2.5)), matFrame);
            fork.position.set(px, L.rWheel + 0.028 * S, pz - 0.006 * S);
            const wheel = markNamedPart(makeMesh(`caster_wheel_${c.tag}`, wheelGeo, matPolymer));
            wheel.rotation.z = Math.PI * 0.5;
            wheel.position.set(px, L.rWheel, pz - 0.010 * S);
            const hub = makeMesh(`caster_hub_${c.tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.048 * S, 0.014 * S, 0.014 * S, 0.004 * S, 1, 2.5)), matHardware);
            hub.position.set(px, L.rWheel, pz - 0.010 * S);
            animGroup.add(stem, fork, wheel, hub);

            if (c.sz > 0) {
                const brake = makeMesh(`caster_brake_${c.tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.032 * S, 0.010 * S, 0.038 * S, 0.003 * S, 1, 2.5)), matHardware);
                brake.position.set(px, L.rWheel + 0.026 * S, pz + 0.024 * S);
                brake.rotation.x = 0.28;
                animGroup.add(brake);
            }
        } else {
            const pad = markNamedPart(makeMesh(`level_foot_${c.tag}`, footGeo, matPolymer));
            pad.position.set(px, 0, pz);
            const nut = makeMesh(`level_nut_${c.tag}`, bakeConvexEdgeHighlight(makeRoundedBox(0.034 * S, 0.016 * S, 0.034 * S, 0.005 * S, 1, 2.5)), matHardware);
            nut.position.set(px, 0.034 * S, pz);
            animGroup.add(pad, nut);
        }
    }
    postGeo.dispose(); capGeo.dispose(); wheelGeo.dispose(); footGeo.dispose(); footStemGeo.dispose();

    // 2. Ventilated Wire Shelf Tiers (Truss Perimeter + Open Wire Ribs + Corner Locking Collars)
    const collarGeo = makeLatheProfile([
        [0, 0], [L.rCollar * 1.06, 0], [L.rCollar * 1.08, 0.010 * S],
        [L.rCollar * 0.94, L.deckThick + 0.010 * S], [0, L.deckThick + 0.010 * S]
    ], 10);

    const tierYs = [];
    for (let t = 0; t < L.shelfTiers; t++) {
        const yBot = L.firstTierY + t * L.tierStep;
        const yTop = yBot + L.deckThick;
        tierYs.push(yTop);

        for (const c of postCorners) {
            const collar = makeMesh(`tier_${t}_collar_${c.tag}`, collarGeo, matPolymer);
            collar.position.set(c.sx * L.postHalfX, yBot - 0.005 * S, c.sz * L.postHalfZ);
            animGroup.add(collar);
        }

        // Front & Back upper/lower perimeter truss rails
        for (const sz of [-1, 1]) {
            const zRail = sz * L.postHalfZ;
            const faceTag = sz > 0 ? 'f' : 'b';
            makeStrutBetween(`tier_${t}_rail_${faceTag}_top`, [-L.postHalfX, yTop, zRail], [L.postHalfX, yTop, zRail], L.rRim, matFrame, { parent: animGroup, embed: 0.010 * S, radialSeg: 6 });
            makeStrutBetween(`tier_${t}_rail_${faceTag}_bot`, [-L.postHalfX, yBot, zRail], [L.postHalfX, yBot, zRail], L.rRim * 0.85, matFrame, { parent: animGroup, embed: 0.010 * S, radialSeg: 6 });

            const trussSegs = Math.max(4, Math.round(widthSpan * 4));
            const spanX = L.postHalfX * 2 - 0.06 * S;
            for (let k = 0; k < trussSegs; k++) {
                const x0 = -spanX * 0.5 + (k / trussSegs) * spanX;
                const x1 = -spanX * 0.5 + ((k + 1) / trussSegs) * spanX;
                const yA = (k % 2 === 0) ? yBot : yTop;
                const yB = (k % 2 === 0) ? yTop : yBot;
                makeStrutBetween(`tier_${t}_truss_${faceTag}_${k}`, [x0, yA, zRail], [x1, yB, zRail], L.rWire * 0.92, matFrame, { parent: animGroup, embed: 0.006 * S, radialSeg: 6 });
            }
        }

        // Left & Right side perimeter rails
        for (const sx of [-1, 1]) {
            const xRail = sx * L.postHalfX;
            const sideTag = sx > 0 ? 'l' : 'r';
            makeStrutBetween(`tier_${t}_side_${sideTag}_top`, [xRail, yTop, -L.postHalfZ], [xRail, yTop, L.postHalfZ], L.rRim, matFrame, { parent: animGroup, embed: 0.010 * S, radialSeg: 6 });
            makeStrutBetween(`tier_${t}_side_${sideTag}_bot`, [xRail, yBot, -L.postHalfZ], [xRail, yBot, L.postHalfZ], L.rRim * 0.85, matFrame, { parent: animGroup, embed: 0.010 * S, radialSeg: 6 });
        }

        // Longitudinal under-deck stiffener bars (stepped below ribs for zero Z-fighting)
        for (const zOff of [-L.postHalfZ * 0.42, L.postHalfZ * 0.42]) {
            const barTag = zOff > 0 ? 'f' : 'b';
            makeStrutBetween(`tier_${t}_underbar_${barTag}`, [-L.postHalfX, yTop - 0.011 * S, zOff], [L.postHalfX, yTop - 0.011 * S, zOff], L.rWire * 1.15, matFrame, { parent: animGroup, embed: 0.008 * S, radialSeg: 6 });
        }

        // Ventilated front-to-back wire deck ribs
        const ribSpan = L.postHalfX * 2 - 0.08 * S;
        for (let r = 0; r < L.ribCount; r++) {
            const rx = -ribSpan * 0.5 + (r / (L.ribCount - 1)) * ribSpan;
            makeStrutBetween(`tier_${t}_rib_${r}`, [rx, yTop, -L.postHalfZ], [rx, yTop, L.postHalfZ], L.rWire, matFrame, { parent: animGroup, embed: 0.008 * S, radialSeg: 6 });
        }
    }
    collarGeo.dispose();

    // 3. Rear X-Brace Stabilizer & Anti-Tip Wall Brackets (Rich Back-3/4 Detail)
    const braceBotY = tierYs[0];
    const braceTopY = tierYs[tierYs.length - 1] - 0.02 * S;
    const braceZ = -L.postHalfZ - 0.016 * S;
    makeStrutBetween('rear_xbrace_a', [-L.postHalfX, braceBotY, braceZ], [L.postHalfX, braceTopY, braceZ], L.rWire * 1.35, matFrame, { parent: animGroup, embed: 0.012 * S, radialSeg: 6 });
    makeStrutBetween('rear_xbrace_b', [L.postHalfX, braceBotY, braceZ - 0.010 * S], [-L.postHalfX, braceTopY, braceZ - 0.010 * S], L.rWire * 1.35, matFrame, { parent: animGroup, embed: 0.012 * S, radialSeg: 6 });
    const braceHub = markNamedPart(makeMesh('rear_xbrace_hub', bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.052 * S, 0.028 * S, 0.012 * S, 1, 2.4)), matHardware));
    braceHub.position.set(0, (braceBotY + braceTopY) * 0.5, braceZ - 0.005 * S);
    animGroup.add(braceHub);

    for (const sx of [-1, 1]) {
        const wBracket = makeMesh(`rear_wall_bracket_${sx > 0 ? 'l' : 'r'}`, bakeConvexEdgeHighlight(makeRoundedBox(0.036 * S, 0.042 * S, 0.054 * S, 0.008 * S, 1, 2.5)), matPolymer);
        wBracket.position.set(sx * L.postHalfX, braceTopY, -L.postHalfZ - 0.022 * S);
        animGroup.add(wBracket);
    }

    // 4. Articulated Pull-Out Ventilated Wire Basket (Prismatic Slide under Tier 1)
    const basketHostY = tierYs[1] - L.deckThick - 0.012 * S;
    for (const sx of [-1, 1]) {
        const rail = makeMesh(`basket_slide_rail_${sx > 0 ? 'l' : 'r'}`, makeRoundedBox(0.018 * S, 0.022 * S, L.basketD + 0.04 * S, 0.005 * S, 1, 2.5), matPolymer);
        rail.position.set(sx * (L.basketW * 0.5 + 0.012 * S), basketHostY - 0.010 * S, 0);
        animGroup.add(rail);
    }

    const basketPivot = markNamedPart(mountPivotAtLocal('basket_drawer_pivot', animGroup, [0, basketHostY - L.basketH * 0.5 - 0.012 * S, 0], {
        role: 'drawer_slide',
        kind: 'prismatic_slide',
        axes: ['z'],
        limitsMeters: { z: [0, L.basketStroke] },
        defaultOpenRatio: openAmount
    }));
    const basketOff = makeOffsetGroup(basketPivot, 'basket_slide_offset', { pos: [0, 0, openAmount * L.basketStroke] });

    const bHalfW = L.basketW * 0.5;
    const bHalfD = L.basketD * 0.5;
    const bTopY = L.basketH * 0.5;
    const bBotY = -L.basketH * 0.5;

    // Basket top & bottom perimeter wire frames
    for (const yLvl of [bTopY, bBotY]) {
        const lvlTag = yLvl > 0 ? 'top' : 'bot';
        makeStrutBetween(`basket_rail_f_${lvlTag}`, [-bHalfW, yLvl, bHalfD], [bHalfW, yLvl, bHalfD], L.rWire * 1.35, matFrame, { parent: basketOff, embed: 0.006 * S, radialSeg: 6 });
        makeStrutBetween(`basket_rail_b_${lvlTag}`, [-bHalfW, yLvl, -bHalfD], [bHalfW, yLvl, -bHalfD], L.rWire * 1.35, matFrame, { parent: basketOff, embed: 0.006 * S, radialSeg: 6 });
        makeStrutBetween(`basket_rail_l_${lvlTag}`, [bHalfW, yLvl, -bHalfD], [bHalfW, yLvl, bHalfD], L.rWire * 1.35, matFrame, { parent: basketOff, embed: 0.006 * S, radialSeg: 6 });
        makeStrutBetween(`basket_rail_r_${lvlTag}`, [-bHalfW, yLvl, -bHalfD], [-bHalfW, yLvl, bHalfD], L.rWire * 1.35, matFrame, { parent: basketOff, embed: 0.006 * S, radialSeg: 6 });
    }
    // Basket vertical corner struts & ventilated bottom ribs
    for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
            makeStrutBetween(`basket_post_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, [sx * bHalfW, bBotY, sz * bHalfD], [sx * bHalfW, bTopY, sz * bHalfD], L.rWire * 1.3, matFrame, { parent: basketOff, embed: 0.006 * S, radialSeg: 6 });
        }
    }
    const bRibs = Math.max(6, Math.round(L.basketW / (0.10 * S)));
    for (let i = 0; i < bRibs; i++) {
        const bx = -(bHalfW - 0.04 * S) + (i / (bRibs - 1)) * (L.basketW - 0.08 * S);
        makeStrutBetween(`basket_bot_rib_${i}`, [bx, bBotY, -bHalfD], [bx, bBotY, bHalfD], L.rWire, matFrame, { parent: basketOff, embed: 0.005 * S, radialSeg: 6 });
        makeStrutBetween(`basket_front_rib_${i}`, [bx, bBotY, bHalfD], [bx, bTopY, bHalfD], L.rWire, matFrame, { parent: basketOff, embed: 0.005 * S, radialSeg: 6 });
    }

    // Basket front handle + clip-on index label plate with decal
    const basketHandle = markNamedPart(makeMesh('basket_front_handle', bakeConvexEdgeHighlight(makeRoundedBox(0.16 * S, 0.024 * S, 0.026 * S, 0.008 * S, 1, 2.5)), matHardware));
    basketHandle.position.set(0, 0.015 * S, bHalfD + 0.018 * S);
    basketOff.add(basketHandle);

    // 5. Front Shelf Clip-On Label Holder & 256x128 Canvas Decal (Mounted on Tier 2 Front Rail)
    const labelTierY = tierYs[Math.min(2, tierYs.length - 1)] - L.deckThick * 0.5;
    const labelPlate = markNamedPart(makeMesh('shelf_label_holder', bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S, 0.068 * S, 0.018 * S, 0.005 * S, 1, 2.5)), matPolymer));
    labelPlate.position.set(-L.shelfW * 0.24, labelTierY, L.postHalfZ + 0.016 * S);
    animGroup.add(labelPlate);
    mountSurfaceDecal('shelf_label_decal', labelPlate, matLabelDecal, [0.195 * S, 0.052 * S], { face: '+z', surfaceOffset: 0.0045 });

    // 6. Asymmetric Utility Storytelling: Side S-Hooks + Top Shelf Crate & Ventilated Bin
    const hookRailY = tierYs[tierYs.length - 2];
    for (let h = 0; h < 3; h++) {
        const hz = -0.11 * S + h * 0.11 * S;
        const hookPts = [
            [-L.postHalfX, hookRailY + 0.010 * S, hz],
            [-L.postHalfX - 0.026 * S, hookRailY + 0.016 * S, hz],
            [-L.postHalfX - 0.032 * S, hookRailY - 0.036 * S, hz],
            [-L.postHalfX - 0.052 * S, hookRailY - 0.064 * S, hz],
            [-L.postHalfX - 0.066 * S, hookRailY - 0.044 * S, hz]
        ];
        const sHook = makeMesh(`side_s_hook_${h}`, makeTaperedTube(hookPts, 0.0048 * S, 10, 6), matHardware);
        animGroup.add(sHook);
    }

    // Top shelf wooden organizer crate (left) + frosted ventilated bin (right) with subtle organic micro-yaw
    const topY = tierYs[tierYs.length - 1];
    const crateW = L.shelfW * 0.34;
    const crateH = 0.145 * S;
    const crateD = L.shelfD * 0.68;
    const woodCrate = markNamedPart(makeMesh('top_wood_crate', makeRecessedPanel(crateW, crateH, crateD, 0.018 * S, crateH * 0.78, 0.006 * S, { upAxis: '+y' }), matWood));
    woodCrate.position.set(L.shelfW * 0.22, topY + crateH * 0.5 - 0.004 * S, 0);
    woodCrate.rotation.y = (rand() - 0.5) * 0.06;
    animGroup.add(woodCrate);

    const binW = L.shelfW * 0.28;
    const binH = 0.16 * S;
    const binD = L.shelfD * 0.64;
    const topBin = markNamedPart(makeMesh('top_storage_bin', makeRecessedPanel(binW, binH, binD, 0.016 * S, binH * 0.80, 0.007 * S, { upAxis: '+y' }), matBin));
    topBin.position.set(-L.shelfW * 0.24, topY + binH * 0.5 - 0.004 * S, -0.01 * S);
    topBin.rotation.y = (rand() - 0.5) * 0.05;
    const binLidRim = makeMesh('top_bin_handle_f', bakeConvexEdgeHighlight(makeRoundedBox(binW * 0.42, 0.022 * S, 0.020 * S, 0.006 * S, 1, 2.5)), matPolymer);
    binLidRim.position.set(0, binH * 0.28, binD * 0.5 + 0.006 * S);
    topBin.add(binLidRim);
    animGroup.add(topBin);

    // 7. Localized Under-Shelf LED Task Light Bar (Night Mode Accent <= 10%)
    const ledY = topY - L.deckThick - 0.010 * S;
    const ledBarW = L.shelfW * 0.64;
    const ledHousing = makeMesh('under_shelf_led_housing', bakeConvexEdgeHighlight(makeRoundedBox(ledBarW, 0.016 * S, 0.028 * S, 0.005 * S, 1, 2.5)), matPolymer);
    ledHousing.position.set(0, ledY, L.postHalfZ - 0.042 * S);
    const ledDiffuser = markNamedPart(makeMesh('under_shelf_led_diffuser', makeRoundedBox(ledBarW * 0.92, 0.008 * S, 0.018 * S, 0.003 * S, 1, 2.5), matGlow, false));
    ledDiffuser.position.set(0, ledY - 0.009 * S, L.postHalfZ - 0.042 * S);
    animGroup.add(ledHousing, ledDiffuser);

    // 8. Standard Sockets & Analytical Collider
    addSocket('tabletop_center', animGroup, [0, topY, 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    addSocket('shelf_slot_1', animGroup, [0, tierYs[0], 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    if (tierYs.length > 2) {
        addSocket('shelf_slot_2', animGroup, [0, tierYs[2], 0], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    }
    addSocket('interior_socket', basketOff, [0, bBotY + 0.01 * S, 0], [0, 0, 0], { accepts: ['pickup', 'prop_small'] });
    addAutoCollider(animGroup, { name: 'col_wire_shelf_main', type: 'box', parentNode: animGroup, layer: 'prop' });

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