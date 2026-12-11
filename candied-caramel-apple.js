// Asset: candied_caramel_apple | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (culinary_food) | Rig: handheld_showcase | License: MIT

export const meta = {
    id: 'candied_caramel_apple',
    name: 'Candied Caramel Apple',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['apple', 'caramel', 'candy', 'dessert', 'sweet', 'festival', 'food', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_crimson', options: ['classic_crimson', 'green_sour', 'berry_violet', 'golden_honey'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        glazeCoverage: { type: 'number', group: 'proportion', default: 0.72, min: 0.45, max: 0.90, step: 0.05 },
        stickHeight: { type: 'number', group: 'proportion', default: 0.16, min: 0.11, max: 0.22, step: 0.01 },
        hasToppingAndBow: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Festival Caramel Apple',
            values: { colorway: 'classic_crimson', accentColor: '', glazeCoverage: 0.72, stickHeight: 0.16, hasToppingAndBow: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Bite-Size Candy Apple',
            values: { colorway: 'green_sour', accentColor: '', glazeCoverage: 0.48, stickHeight: 0.12, hasToppingAndBow: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Deluxe Nut-Crusted Jumbo',
            values: { colorway: 'golden_honey', accentColor: '', glazeCoverage: 0.88, stickHeight: 0.21, hasToppingAndBow: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Starlight Enchanted Glaze',
            values: { colorway: 'berry_violet', accentColor: '#FF9E2C', glazeCoverage: 0.76, stickHeight: 0.16, hasToppingAndBow: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Pure Glossy Toffee Dipped',
            values: { colorway: 'classic_crimson', accentColor: '#FF3B6B', glazeCoverage: 0.62, stickHeight: 0.19, hasToppingAndBow: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['glazed_sweet_roll', 'festival_cotton_candy', 'honeycomb_berry_tart', 'spiced_cider_mug'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeLatheProfile, makeTaperedTube, makeRoundedBox,
        makeSmoothBlob, makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        inferPropVfxRoleProfile, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_crimson', 'green_sour', 'berry_violet', 'golden_honey'], 'classic_crimson');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const glazeCoverage = clamp(options.glazeCoverage, 0.45, 0.90, 0.72);
    const stickHeight = clamp(options.stickHeight, 0.11, 0.22, 0.16);
    const hasToppingAndBow = options.hasToppingAndBow !== undefined ? Boolean(options.hasToppingAndBow) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, glazeCoverage, stickHeight, hasToppingAndBow, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: nightMode ? 'epic' : 'rare'
    });

    const PALETTES = {
        classic_crimson: { apple: '#C93B4B', caramel: '#C87528', drizzle: '#FFF6E5', wrapper: '#FFF6E5', rim: '#D4A24C', bow: '#2F6FD6', leaf: '#56A846', glow: '#FF9E2C' },
        green_sour: { apple: '#56A846', caramel: '#D4822A', drizzle: '#FFF6E5', wrapper: '#FFF6E5', rim: '#D4A24C', bow: '#C93B4B', leaf: '#2E6F40', glow: '#00E5FF' },
        berry_violet: { apple: '#8A3FFC', caramel: '#B85D1E', drizzle: '#FFD8E8', wrapper: '#EEF5FB', rim: '#B8C4D0', bow: '#FF3B6B', leaf: '#3B8C5A', glow: '#FF3B6B' },
        golden_honey: { apple: '#E2A03F', caramel: '#9C5221', drizzle: '#FFF6E5', wrapper: '#FFF6E5', rim: '#D4A24C', bow: '#3B8C5A', leaf: '#56A846', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.classic_crimson;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        glazeCoverage,
        stickH: stickHeight * S,
        hasToppingAndBow,
        rSaucerBot: 0.118 * S,
        rSaucerTop: 0.156 * S,
        saucerH: 0.036 * S,
        rDoily: 0.132 * S,
        doilyY: 0.030 * S,
        puddleY: 0.035 * S,
        rPuddle: 0.098 * S,
        appleBaseY: 0.038 * S,
        rAppleMax: 0.118 * S,
        appleH: 0.195 * S,
        rStick: 0.013 * S
    });

    const matApple = makeMat('mat_apple_skin', 'organic_skin', {
        color: pal.apple,
        roughness: 0.22,
        metalness: 0.04,
        aoMode: 'warm',
        aoBottom: 0.42,
        aoTop: 1.06,
        clearcoat: 0.65,
        clearcoatRoughness: 0.14
    });

    const matCaramel = makeMat('mat_caramel_glaze', 'primary_surface', {
        color: pal.caramel,
        roughness: 0.12,
        metalness: 0.06,
        aoMode: 'warm',
        aoBottom: 0.48,
        aoTop: 1.08,
        clearcoat: 0.85,
        clearcoatRoughness: 0.08
    });

    const matDrizzle = makeMat('mat_sugar_drizzle', 'secondary_trim', {
        color: pal.drizzle,
        roughness: 0.28,
        metalness: 0.02,
        aoMode: 'warm'
    });

    const matStick = makeMat('mat_wood_stick', 'wood_natural', {
        color: '#9C6B3F',
        roughness: 0.76,
        metalness: 0.02,
        microKind: 'wood',
        weathering: roleProfile.weatheringPreset
    });

    const matNut = makeMat('mat_roasted_nut', 'wood_natural', {
        color: '#E2C285',
        roughness: 0.82,
        metalness: 0.02,
        microKind: 'cork'
    });

    const matSaucer = makeMat('mat_ceramic_saucer', 'stone_mineral', {
        color: pal.wrapper,
        roughness: 0.42,
        metalness: 0.04,
        microKind: 'stone'
    });

    const matRimBrass = makeMat('mat_saucer_brass', 'metal_hardware', {
        color: pal.rim,
        roughness: 0.26,
        metalness: 0.56,
        hdrMetalness: 0.88
    });

    const matRibbon = makeMat('mat_festive_ribbon', 'cloth_accent', {
        color: pal.bow,
        roughness: 0.72,
        metalness: 0.03,
        microKind: 'cloth_fold'
    });

    const matLeaf = makeMat('mat_mint_leaf', 'organic_skin', {
        color: pal.leaf,
        roughness: 0.54,
        metalness: 0.02,
        aoMode: 'warm'
    });

    const matMagicSugar = makeMat('mat_magic_sugar', 'emissive_core', {
        color: glowHex,
        roughness: 0.16,
        metalness: 0.12,
        emissive: glowHex,
        emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const matTagDecal = makeCanvasDecal('mat_festival_seal_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.roundRect(14, 14, w - 28, h - 28, 28);
        ctx.fill();
        ctx.lineWidth = 10;
        ctx.strokeStyle = '#D4A24C';
        ctx.stroke();

        ctx.fillStyle = '#C93B4B';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.42, 36, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#56A846';
        ctx.beginPath();
        ctx.ellipse(w * 0.56, h * 0.26, 16, 8, -0.45, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#6E4726';
        ctx.font = 'bold 28px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SWEET', w * 0.5, h * 0.76, w - 48);
    }, { width: 256, height: 256, roughness: 0.52, metalness: 0.04 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_crimson;
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_apple_skin) matByName.mat_apple_skin.color.set(p.apple);
        if (matByName.mat_caramel_glaze) matByName.mat_caramel_glaze.color.set(p.caramel);
        if (matByName.mat_sugar_drizzle) matByName.mat_sugar_drizzle.color.set(p.drizzle);
        if (matByName.mat_ceramic_saucer) matByName.mat_ceramic_saucer.color.set(p.wrapper);
        if (matByName.mat_saucer_brass) matByName.mat_saucer_brass.color.set(p.rim);
        if (matByName.mat_festive_ribbon) matByName.mat_festive_ribbon.color.set(p.bow);
        if (matByName.mat_mint_leaf) matByName.mat_mint_leaf.color.set(p.leaf);
        if (matByName.mat_magic_sugar) {
            matByName.mat_magic_sugar.color.set(gHex);
            setDayEmissive(matByName.mat_magic_sugar, gHex, 0.22);
            setNightEmissive(matByName.mat_magic_sugar, gHex, 1.35);
        }
    });

    const evalAppleR = (u) => {
        const t = Math.max(0, Math.min(1, u));
        const profile = Math.sin(Math.pow(t, 0.82) * Math.PI);
        const shoulderBulge = 0.14 * Math.sin(t * Math.PI * 2 - 0.35);
        const bottomIndent = t < 0.08 ? (t / 0.08) * 0.38 : 0.38;
        const topDimple = t > 0.90 ? (1 - (t - 0.90) / 0.10) * 0.32 : 0.32;
        if (t <= 0.08) return L.rAppleMax * bottomIndent;
        if (t >= 0.90) return L.rAppleMax * topDimple;
        return L.rAppleMax * Math.max(0.26, profile * 0.92 + shoulderBulge * 0.5);
    };

    // 1. Ceramic Presentation Saucer & Brass Trim Ring
    const saucerGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0],
        [L.rSaucerBot * 0.78, 0],
        [L.rSaucerBot, L.saucerH * 0.32],
        [L.rSaucerTop, L.saucerH * 0.88],
        [L.rSaucerTop * 0.94, L.saucerH],
        [L.rSaucerTop * 0.80, L.saucerH * 0.74],
        [0, L.saucerH * 0.72]
    ], 24));
    animGroup.add(markNamedPart(makeMesh('saucer_platter_base', saucerGeo, matSaucer)));
    saucerGeo.dispose();

    const rimBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rSaucerTop * 0.92, L.saucerH * 0.80],
        [L.rSaucerTop * 1.03, L.saucerH * 0.84],
        [L.rSaucerTop * 1.03, L.saucerH * 1.02],
        [L.rSaucerTop * 0.91, L.saucerH * 1.02]
    ], 24));
    animGroup.add(markNamedPart(makeMesh('saucer_brass_rim', rimBandGeo, matRimBrass)));
    rimBandGeo.dispose();

    // Scalloped Parchment Doily Liner
    const doilyGeo = makeLatheProfile([
        [0, L.doilyY - 0.004 * S],
        [L.rDoily * 0.85, L.doilyY - 0.002 * S],
        [L.rDoily, L.doilyY + 0.005 * S],
        [L.rDoily * 0.92, L.doilyY + 0.008 * S],
        [0, L.doilyY + 0.004 * S]
    ], 20);
    animGroup.add(markNamedPart(makeMesh('parchment_doily_liner', doilyGeo, matDrizzle)));
    doilyGeo.dispose();

    // 2. Pooled Caramel Puddle Base on Saucer
    const puddleGeo = makeLatheProfile([
        [0, L.puddleY - 0.006 * S],
        [L.rPuddle * 0.92, L.puddleY - 0.003 * S],
        [L.rPuddle, L.puddleY + 0.008 * S],
        [L.rPuddle * 0.76, L.puddleY + 0.018 * S],
        [L.rAppleMax * 0.44, L.appleBaseY + 0.012 * S],
        [0, L.appleBaseY + 0.012 * S]
    ], 22);
    animGroup.add(markNamedPart(makeMesh('caramel_pooled_base', puddleGeo, matCaramel)));
    puddleGeo.dispose();

    // 3. Sculpted Plump Apple Core Body
    const applePts = [[0, L.appleBaseY + 0.006 * S]];
    const appleSteps = 16;
    for (let i = 0; i <= appleSteps; i++) {
        const u = i / appleSteps;
        const y = L.appleBaseY + u * L.appleH;
        const r = evalAppleR(u);
        applePts.push([r, y]);
    }
    applePts.push([0, L.appleBaseY + L.appleH - 0.012 * S]);
    const appleGeo = makeLatheProfile(applePts, 24);
    const appleMesh = markNamedPart(makeMesh('apple_fruit_body', appleGeo, matApple));
    animGroup.add(appleMesh);
    appleGeo.dispose();

    // 4. Thick Dripping Caramel Glaze Shell (Conformed over top down to glazeCoverage)
    const glazeStartU = 1.0 - L.glazeCoverage * 0.82;
    const glazePts = [[0, L.appleBaseY + L.appleH - 0.005 * S]];
    const glazeSteps = 14;
    for (let i = glazeSteps; i >= 0; i--) {
        const u = glazeStartU + (i / glazeSteps) * (1.0 - glazeStartU);
        const y = L.appleBaseY + u * L.appleH;
        const baseR = evalAppleR(u);
        const lipWave = i === 0 ? 0.006 * S : 0.009 * S;
        glazePts.push([baseR + lipWave, y + 0.003 * S]);
    }
    const glazeBotY = L.appleBaseY + glazeStartU * L.appleH;
    glazePts.push([evalAppleR(glazeStartU) * 0.88, glazeBotY - 0.004 * S]);
    glazePts.push([0, glazeBotY + 0.010 * S]);
    const glazeGeo = makeLatheProfile(glazePts, 24);
    animGroup.add(markNamedPart(makeMesh('caramel_glaze_coat', glazeGeo, matCaramel)));
    glazeGeo.dispose();

    // 5. Sculpted Teardrop Caramel Drips around Equator
    const dripCount = 6;
    for (let i = 0; i < dripCount; i++) {
        const ang = (i / dripCount) * Math.PI * 2 + 0.28;
        const c = Math.cos(ang);
        const s = Math.sin(ang);
        const dripDropU = (i % 2 === 0 ? 0.24 : 0.16);
        const uTop = Math.min(0.84, glazeStartU + 0.14);
        const uBot = Math.max(0.14, glazeStartU - dripDropU);
        const dripPts = [];
        for (let k = 0; k <= 5; k++) {
            const f = k / 5;
            const u = uTop + (uBot - uTop) * f;
            const y = L.appleBaseY + u * L.appleH;
            const r = evalAppleR(u) + (0.005 + 0.006 * Math.sin(f * Math.PI)) * S;
            dripPts.push([c * r, y, s * r]);
        }
        const dripRadii = [0.010 * S, 0.012 * S, 0.011 * S, 0.013 * S, 0.016 * S, 0.007 * S];
        const dripGeo = makeTaperedTube(dripPts, dripRadii, 10, 8);
        animGroup.add(markNamedPart(makeMesh(`caramel_drip_lobe_${i + 1}`, dripGeo, matCaramel)));
        dripGeo.dispose();
    }

    // 6. Cream White Chocolate / Sugar Spiral Drizzle Ribbons
    for (let sIdx = 0; sIdx < 2; sIdx++) {
        const startAng = sIdx * Math.PI + 0.4;
        const swirlPts = [];
        const samples = 14;
        for (let k = 0; k <= samples; k++) {
            const f = k / samples;
            const u = 0.26 + f * 0.58;
            const y = L.appleBaseY + u * L.appleH;
            const theta = startAng + f * Math.PI * 1.65;
            const r = evalAppleR(u) + (u >= glazeStartU ? 0.012 * S : 0.005 * S);
            swirlPts.push([Math.cos(theta) * r, y, Math.sin(theta) * r]);
        }
        const swirlGeo = makeTaperedTube(swirlPts, 0.0055 * S, 16, 6, { profile: 'ribbon', aspect: 1.4 });
        animGroup.add(makeMesh(`sugar_drizzle_ribbon_${sIdx + 1}`, swirlGeo, matDrizzle));
        swirlGeo.dispose();
    }

    // 7. Chunky Wooden Skewer Stick & Brass Finial Ferrule
    const stickBotY = L.appleBaseY + L.appleH * 0.55;
    const stickTopY = L.appleBaseY + L.appleH + L.stickH;
    const stickGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, stickBotY],
        [L.rStick * 0.85, stickBotY],
        [L.rStick, L.appleBaseY + L.appleH * 0.90],
        [L.rStick * 1.12, stickTopY - 0.018 * S],
        [L.rStick * 0.90, stickTopY],
        [0, stickTopY]
    ], 14));
    animGroup.add(markNamedPart(makeMesh('wooden_skewer_stick', stickGeo, matStick)));
    stickGeo.dispose();

    const stickCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, stickTopY - 0.024 * S],
        [L.rStick * 1.36, stickTopY - 0.022 * S],
        [L.rStick * 1.42, stickTopY - 0.008 * S],
        [L.rStick * 1.15, stickTopY + 0.006 * S],
        [0, stickTopY + 0.008 * S]
    ], 14));
    animGroup.add(markNamedPart(makeMesh('stick_brass_finial', stickCollarGeo, matRimBrass)));
    stickCollarGeo.dispose();

    // 8. Sculpted Mint Leaf Pair at Crown Dimple
    const crownY = L.appleBaseY + L.appleH - 0.006 * S;
    for (const [li, az, tiltZ, leafScale] of [
        [1, -0.65, 0.34, 1.0],
        [2, 2.35, -0.28, 0.84]
    ]) {
        const leafGeo = makeSmoothBlob(0.026 * S * leafScale, {
            wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.2,
            scaleX: 1.65, scaleY: 0.36, scaleZ: 0.92, seed: 30 + li
        });
        const leafMesh = makeMesh(`crown_mint_leaf_${li}`, leafGeo, matLeaf);
        const rOff = 0.028 * S * leafScale;
        leafMesh.position.set(Math.cos(az) * rOff, crownY + 0.006 * S, Math.sin(az) * rOff);
        leafMesh.rotation.set((rand() - 0.5) * 0.12, -az, tiltZ);
        animGroup.add(leafMesh);
        leafGeo.dispose();
    }

    // 9. Luminous Sugar Crystal Gems (`core_pivot` for Night & Pickup Pulse)
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, [0, L.appleBaseY + L.appleH * 0.54, 0], {
        role: 'energy_core',
        kind: 'rigid_pivot',
        axes: ['y'],
        idleMotion: { spinRpm: 0, spinAxis: 'y', bobAmpMeters: 0.004, bobHz: 1.2 }
    });

    const gemGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.018 * S, 0.018 * S, 0.018 * S, 0.004 * S, 1, 2.2));
    const sugarSpots = [
        [0.62, 0.25], [0.54, 1.35], [0.68, 2.45],
        [0.48, 3.60], [0.64, 4.75], [0.52, 5.55]
    ];
    for (let i = 0; i < sugarSpots.length; i++) {
        const [u, ang] = sugarSpots[i];
        const yLocal = (u - 0.54) * L.appleH;
        const r = evalAppleR(u) + (u >= glazeStartU ? 0.010 * S : 0.003 * S);
        const gem = makeMesh(`sugar_crystal_gem_${i + 1}`, gemGeo, matMagicSugar);
        gem.position.set(Math.cos(ang) * r, yLocal, Math.sin(ang) * r);
        gem.rotation.set(0.35 * (i + 1), ang, 0.48 * i);
        corePivot.add(gem);
    }
    gemGeo.dispose();

    // 10. Conditional Structure Knob: Crushed Roasted Peanuts, Festive Ribbon Bow & Hanging Seal Tag
    if (L.hasToppingAndBow) {
        const nutGeo = makeSmoothBlob(0.012 * S, {
            wSeg: 8, hSeg: 6, amp: 0.14, freq: 2.5,
            scaleX: 1.35, scaleY: 0.78, scaleZ: 1.05, seed: 77
        });
        const nutCoords = [
            [0.24, 0.0], [0.30, 0.78], [0.22, 1.57], [0.32, 2.35],
            [0.25, 3.14], [0.29, 3.92], [0.23, 4.71], [0.31, 5.49],
            [0.74, 0.52], [0.78, 1.85], [0.72, 3.20], [0.76, 4.65]
        ];
        for (let i = 0; i < nutCoords.length; i++) {
            const [u, ang] = nutCoords[i];
            const y = L.appleBaseY + u * L.appleH;
            const r = evalAppleR(u) + (u >= glazeStartU ? 0.008 * S : 0.002 * S);
            const nut = makeMesh(`crushed_nut_crumb_${i + 1}`, nutGeo, matNut);
            nut.position.set(Math.cos(ang) * r, y, Math.sin(ang) * r);
            nut.rotation.set((rand() - 0.5) * 0.4, ang + 0.5, (rand() - 0.5) * 0.4);
            animGroup.add(nut);
        }
        nutGeo.dispose();

        // Festive Bow on Skewer Stick
        const bowY = L.appleBaseY + L.appleH + L.stickH * 0.46;
        const knotGeo = makeRoundedBox(0.028 * S, 0.024 * S, 0.028 * S, 0.008 * S, 2, 2.4);
        const knotMesh = markNamedPart(makeMesh('stick_ribbon_knot', knotGeo, matRibbon));
        knotMesh.position.set(0, bowY, L.rStick * 0.55);
        animGroup.add(knotMesh);
        knotGeo.dispose();

        const loopGeo = makeRoundedBox(0.056 * S, 0.034 * S, 0.022 * S, 0.009 * S, 2, 2.4, 1.25);
        for (const [sideTag, sgn] of [['l', 1], ['r', -1]]) {
            const loopMesh = markNamedPart(makeMesh(`stick_ribbon_loop_${sideTag}`, loopGeo, matRibbon));
            loopMesh.position.set(sgn * 0.032 * S, bowY + 0.004 * S, L.rStick * 0.65);
            loopMesh.rotation.set(0.08, sgn * -0.22, sgn * -0.38);
            animGroup.add(loopMesh);

            const tailPts = [
                [sgn * 0.014 * S, bowY - 0.006 * S, L.rStick * 0.75],
                [sgn * 0.036 * S, bowY - 0.034 * S, L.rStick * 1.45],
                [sgn * 0.052 * S, bowY - 0.064 * S, L.rStick * 1.95]
            ];
            const tailGeo = makeTaperedTube(tailPts, [0.009 * S, 0.012 * S, 0.006 * S], 8, 6, { profile: 'ribbon', aspect: 1.8 });
            animGroup.add(makeMesh(`stick_ribbon_tail_${sideTag}`, tailGeo, matRibbon));
            tailGeo.dispose();
        }
        loopGeo.dispose();

        // Hanging Festival Tag on Front-Right Shoulder (Strictly Clear of Apple Outer Radius)
        const tagW = 0.064 * S;
        const tagH = 0.064 * S;
        const tagD = 0.012 * S;
        const tagCenterY = L.appleBaseY + L.appleH * 0.72;
        const maxAppleRInSpan = Math.max(
            evalAppleR(0.55),
            evalAppleR(0.72),
            evalAppleR(0.88)
        ) + 0.022 * S;
        const tagGeo = makeRoundedBox(tagW, tagH, tagD, 0.004 * S, 2, 2.4);
        const tagMesh = markNamedPart(makeMesh('festival_label_tag', tagGeo, matStick));
        tagMesh.position.set(0, tagCenterY, maxAppleRInSpan + tagD * 0.5);
        animGroup.add(tagMesh);
        tagGeo.dispose();

        mountSurfaceDecal('festival_label_decal', tagMesh, matTagDecal, [tagW * 0.84, tagH * 0.84], {
            face: '+z',
            shape: 'rect',
            surfaceOffset: 0.0045,
            conformToSurface: 'auto',
            parent: animGroup
        });
    }

    addSocket('pickup_center', animGroup, [0, L.appleBaseY + L.appleH * 0.5, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_candied_apple_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'auto-bottom',
        rigMetrics: {}
    });
}