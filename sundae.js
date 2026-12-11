// Asset: sundae | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Parlor Ice Cream Sundae | Archetype: loot_pickup (culinary_food) | Rig: handheld_showcase
export const meta = {
    id: 'sundae',
    name: 'Parlor Ice Cream Sundae',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.24, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['sundae', 'ice_cream', 'dessert', 'food', 'parlor', 'culinary', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        flavor: { type: 'select', group: 'style', default: 'strawberry_fudge', options: ['strawberry_fudge', 'matcha_cream', 'choco_caramel', 'berry_galaxy'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        scoopCount: { type: 'number', group: 'structure', default: 3, min: 2, max: 3, step: 1 },
        hasWaferAndSpoon: { type: 'boolean', group: 'structure', default: true },
        glassHeight: { type: 'number', group: 'proportion', default: 0.21, min: 0.16, max: 0.26, step: 0.02 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Parlor Sundae', values: { flavor: 'strawberry_fudge', accentColor: '', scoopCount: 3, hasWaferAndSpoon: true, glassHeight: 0.21, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Junior Two-Scoop Cup', values: { flavor: 'choco_caramel', accentColor: '', scoopCount: 2, hasWaferAndSpoon: false, glassHeight: 0.16, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Royal Parfait', values: { flavor: 'matcha_cream', accentColor: '', scoopCount: 3, hasWaferAndSpoon: true, glassHeight: 0.26, nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Starlight Berry Sundae', values: { flavor: 'berry_galaxy', accentColor: '#FF3B6B', scoopCount: 3, hasWaferAndSpoon: true, glassHeight: 0.22, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Double Scoop & Wafer', values: { flavor: 'matcha_cream', accentColor: '#FF9E2C', scoopCount: 2, hasWaferAndSpoon: true, glassHeight: 0.18, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['strawberry_shortcake_slice', 'retro_milkshake_glass', 'waffle_berry_plate', 'iced_matcha_parfait'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile, makeMat, makeMesh, makeLatheProfile,
        makeSmoothBlob, makeTaperedTube, makeRoundedBox, makeCanvasDecal,
        mountSurfaceDecal, wrapRibbonOnSurface, bakeConvexEdgeHighlight,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const flavor = pick(options.flavor, ['strawberry_fudge', 'matcha_cream', 'choco_caramel', 'berry_galaxy'], 'strawberry_fudge');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const scoopCount = clampInt(options.scoopCount, 2, 3, 3);
    const hasWaferAndSpoon = options.hasWaferAndSpoon !== undefined ? Boolean(options.hasWaferAndSpoon) : true;
    const glassHeight = clamp(options.glassHeight, 0.16, 0.26, 0.21);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ flavor, accentColor, scoopCount, hasWaferAndSpoon, glassHeight, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        strawberry_fudge: {
            scoopMain: '#F8A9B8', scoopAlt: '#FFF3D9', parfaitBot: '#C93B4B', parfaitTop: '#F3D299',
            syrup: '#4A2518', glow: '#FF6B9D', sprinkleA: '#FF5C8A', sprinkleB: '#FFD166', flagBg: '#FFF6E5'
        },
        matcha_cream: {
            scoopMain: '#74A857', scoopAlt: '#FFF6E5', parfaitBot: '#466E36', parfaitTop: '#E5CFA6',
            syrup: '#6E3B1E', glow: '#7DFF9B', sprinkleA: '#FFB703', sprinkleB: '#F48C06', flagBg: '#F4FAEE'
        },
        choco_caramel: {
            scoopMain: '#7E4B32', scoopAlt: '#F2C98A', parfaitBot: '#3E2216', parfaitTop: '#C97B36',
            syrup: '#B8621B', glow: '#FF9E2C', sprinkleA: '#FFD166', sprinkleB: '#FF6B6B', flagBg: '#FFF3E0'
        },
        berry_galaxy: {
            scoopMain: '#7F68D8', scoopAlt: '#7CC6FE', parfaitBot: '#4B2E83', parfaitTop: '#B57EDC',
            syrup: '#321D5C', glow: '#00E5FF', sprinkleA: '#00E5FF', sprinkleB: '#FF3B6B', flagBg: '#F0EEFF'
        }
    };
    const pal = PALETTES[flavor] || PALETTES.strawberry_fudge;
    const glowHex = resolveHex(accentColor, pal.glow);

    const gH = glassHeight * S;
    const L = strictLayout({
        S,
        gH,
        saucerH: 0.018 * S,
        rSaucer: 0.132 * S,
        rFoot: 0.082 * S,
        rStem: 0.024 * S,
        stemTopY: 0.014 * S + gH * 0.34,
        bowlBotY: 0.014 * S + gH * 0.36,
        glassTopY: 0.014 * S + gH,
        rBowlMid: 0.096 * S,
        rBowlTop: 0.116 * S,
        rScoop: 0.068 * S,
        rCherry: 0.025 * S,
        rWafer: 0.013 * S,
        waferLen: 0.165 * S,
        scoopCount,
        hasWaferAndSpoon
    });

    const evalGlassOuterR = (y) => {
        const u = Math.max(0, Math.min(1, (y - L.bowlBotY) / Math.max(0.01, L.glassTopY - L.bowlBotY)));
        return L.rStem * 1.45 + (L.rBowlTop - L.rStem * 1.45) * Math.pow(u, 0.56);
    };

    const matSaucer = makeMat('mat_sundae_saucer', 'primary_surface', {
        color: '#FFF6E8', roughness: 0.26, metalness: 0.04, weathering: roleProfile.weatheringPreset
    });
    const matTrimMetal = makeMat('mat_sundae_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matGlass = makeMat('mat_sundae_glass', 'glass_clear', {
        color: '#DFF4FF', roughness: 0.08, metalness: 0.14,
        transparent: true, opacity: 0.38, side: THREE.FrontSide, depthWrite: false
    });
    const matParfaitBot = makeMat('mat_sundae_parfait_bot', 'primary_surface', {
        color: pal.parfaitBot, roughness: 0.16, metalness: 0.04, clearcoat: 0.6, clearcoatRoughness: 0.14
    });
    const matParfaitTop = makeMat('mat_sundae_parfait_top', 'secondary_trim', {
        color: pal.parfaitTop, roughness: 0.42, metalness: 0.02
    });
    const matScoopMain = makeMat('mat_sundae_scoop_main', 'organic_skin', {
        color: pal.scoopMain, roughness: 0.58, metalness: 0.02, aoMode: 'warm'
    });
    const matScoopAlt = makeMat('mat_sundae_scoop_alt', 'organic_skin', {
        color: pal.scoopAlt, roughness: 0.60, metalness: 0.02, aoMode: 'warm'
    });
    const matWhipped = makeMat('mat_sundae_whipped', 'organic_skin', {
        color: '#FFF8EE', roughness: 0.62, metalness: 0.0, aoMode: 'warm'
    });
    const matSyrup = makeMat('mat_sundae_syrup', 'secondary_trim', {
        color: pal.syrup, roughness: 0.12, metalness: 0.06, clearcoat: 0.85, clearcoatRoughness: 0.10
    });
    const matCherry = makeMat('mat_sundae_cherry', 'secondary_trim', {
        color: '#D91E36', roughness: 0.10, metalness: 0.06, clearcoat: 0.90, clearcoatRoughness: 0.08
    });
    const matStem = makeMat('mat_sundae_cherry_stem', 'wood_natural', {
        color: '#4E7D38', roughness: 0.72, metalness: 0.02
    });
    const matWafer = makeMat('mat_sundae_wafer', 'wood_natural', {
        color: '#D9A05B', roughness: 0.82, metalness: 0.02, microKind: 'woven_basket'
    });
    const matWaferStripe = makeMat('mat_sundae_wafer_stripe', 'secondary_trim', {
        color: '#5C341D', roughness: 0.54, metalness: 0.02
    });
    const matSprinkleA = makeMat('mat_sundae_sprinkle_a', 'cloth_accent', {
        color: pal.sprinkleA, roughness: 0.30, metalness: 0.04
    });
    const matSprinkleB = makeMat('mat_sundae_sprinkle_b', 'cloth_accent', {
        color: pal.sprinkleB, roughness: 0.30, metalness: 0.04
    });
    const matSugarGlow = makeMat('mat_sundae_sugar_glow', 'emissive_core', {
        color: glowHex, roughness: 0.16, metalness: 0.06,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.12,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matFlagCard = makeMat('mat_sundae_flag_card', 'cloth_accent', {
        color: pal.flagBg, roughness: 0.78, metalness: 0.0
    });

    const matFlagDecal = makeCanvasDecal('mat_sundae_flag_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.flagBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#C93B4B';
        ctx.font = 'bold 48px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PARLOR', w * 0.5, h * 0.36, w - 36);
        ctx.fillStyle = '#5A3A22';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('SUNDAE', w * 0.5, h * 0.68, w - 36);
    }, { width: 256, height: 160, roughness: 0.72, metalness: 0.0, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.flavor] || PALETTES.strawberry_fudge;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_sundae_scoop_main) matByName.mat_sundae_scoop_main.color.set(p.scoopMain);
        if (matByName.mat_sundae_scoop_alt) matByName.mat_sundae_scoop_alt.color.set(p.scoopAlt);
        if (matByName.mat_sundae_parfait_bot) matByName.mat_sundae_parfait_bot.color.set(p.parfaitBot);
        if (matByName.mat_sundae_parfait_top) matByName.mat_sundae_parfait_top.color.set(p.parfaitTop);
        if (matByName.mat_sundae_syrup) matByName.mat_sundae_syrup.color.set(p.syrup);
        if (matByName.mat_sundae_sprinkle_a) matByName.mat_sundae_sprinkle_a.color.set(p.sprinkleA);
        if (matByName.mat_sundae_sprinkle_b) matByName.mat_sundae_sprinkle_b.color.set(p.sprinkleB);
        if (matByName.mat_sundae_flag_card) matByName.mat_sundae_flag_card.color.set(p.flagBg);
        if (matByName.mat_sundae_sugar_glow) {
            matByName.mat_sundae_sugar_glow.color.set(g);
            setDayEmissive(matByName.mat_sundae_sugar_glow, g, 0.12);
            setNightEmissive(matByName.mat_sundae_sugar_glow, g, 1.35);
        }
    });

    // 1. Parlor Saucer Base & Brass Rim
    const saucerGeo = makeLatheProfile([
        [0, 0], [L.rSaucer * 0.72, 0], [L.rSaucer, L.saucerH * 0.75],
        [L.rSaucer * 0.96, L.saucerH], [L.rFoot * 1.08, L.saucerH * 0.84], [0, L.saucerH * 0.84]
    ], 20);
    animGroup.add(markNamedPart(makeMesh('sundae_saucer_base', saucerGeo, matSaucer)));
    saucerGeo.dispose();

    const saucerRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rSaucer * 0.92, L.saucerH * 0.86], [L.rSaucer * 1.02, L.saucerH * 0.86],
        [L.rSaucer * 1.02, L.saucerH + 0.005 * S], [L.rSaucer * 0.92, L.saucerH + 0.005 * S]
    ], 20));
    animGroup.add(makeMesh('sundae_saucer_rim', saucerRimGeo, matTrimMetal));
    saucerRimGeo.dispose();

    // 2. Fluted Tulip Parlor Sundae Glass + Stem Collar + Rim
    const footBaseY = L.saucerH * 0.78;
    const glassPts = [
        [0, footBaseY],
        [L.rFoot, footBaseY],
        [L.rFoot * 0.95, footBaseY + 0.014 * S],
        [L.rStem * 1.35, footBaseY + 0.026 * S],
        [L.rStem, footBaseY + L.gH * 0.18],
        [L.rStem * 1.28, L.stemTopY],
        [L.rBowlMid * 0.86, L.bowlBotY + (L.glassTopY - L.bowlBotY) * 0.25],
        [L.rBowlMid * 1.05, L.bowlBotY + (L.glassTopY - L.bowlBotY) * 0.58],
        [L.rBowlTop, L.glassTopY],
        [L.rBowlTop * 0.92, L.glassTopY],
        [L.rBowlMid * 0.94, L.bowlBotY + (L.glassTopY - L.bowlBotY) * 0.55],
        [L.rStem * 0.95, L.bowlBotY + 0.006 * S],
        [0, L.bowlBotY + 0.006 * S]
    ];
    const glassGeo = makeLatheProfile(glassPts, 18);
    animGroup.add(markNamedPart(makeMesh('sundae_glass_goblet', glassGeo, matGlass, false)));
    glassGeo.dispose();

    const collarY = footBaseY + L.gH * 0.19;
    const stemCollarGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, collarY - 0.010 * S], [L.rStem * 1.55, collarY - 0.008 * S],
        [L.rStem * 1.65, collarY], [L.rStem * 1.55, collarY + 0.008 * S], [0, collarY + 0.010 * S]
    ], 16));
    animGroup.add(markNamedPart(makeMesh('sundae_stem_collar', stemCollarGeo, matTrimMetal)));
    stemCollarGeo.dispose();

    const glassRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rBowlTop * 0.91, L.glassTopY - 0.005 * S], [L.rBowlTop * 1.03, L.glassTopY - 0.005 * S],
        [L.rBowlTop * 1.03, L.glassTopY + 0.006 * S], [L.rBowlTop * 0.91, L.glassTopY + 0.006 * S]
    ], 20));
    animGroup.add(makeMesh('sundae_glass_lip_ring', glassRimGeo, matTrimMetal));
    glassRimGeo.dispose();

    // 3. Opaque Layered Parfait Base Inside Glass (Zero Transparent-in-Transparent Sort Risk)
    const pBotY0 = L.bowlBotY + 0.018 * S;
    const pMidY = L.bowlBotY + (L.glassTopY - L.bowlBotY) * 0.54;
    const pTopY = L.glassTopY - 0.016 * S;
    const parfaitBotGeo = makeLatheProfile([
        [0, pBotY0],
        [evalGlassOuterR(pBotY0) * 0.72, pBotY0],
        [evalGlassOuterR(pMidY) * 0.84, pMidY],
        [0, pMidY]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('sundae_parfait_layer_1', parfaitBotGeo, matParfaitBot)));
    parfaitBotGeo.dispose();

    const parfaitTopGeo = makeLatheProfile([
        [0, pMidY - 0.004 * S],
        [evalGlassOuterR(pMidY) * 0.83, pMidY - 0.004 * S],
        [evalGlassOuterR(pTopY) * 0.85, pTopY],
        [0, pTopY]
    ], 16);
    animGroup.add(markNamedPart(makeMesh('sundae_parfait_layer_2', parfaitTopGeo, matParfaitTop)));
    parfaitTopGeo.dispose();

    // 4. Multi-Scoop Ice Cream Mound (2 or 3 Scoops)
    const scoopBaseY = pTopY + L.rScoop * 0.34;
    const scoopCenters = scoopCount === 3
        ? [
            { name: 'sundae_scoop_1', pos: [-0.036 * S, scoopBaseY, 0.022 * S], r: L.rScoop * 0.94, mat: matScoopMain, seed: 11 },
            { name: 'sundae_scoop_2', pos: [0.038 * S, scoopBaseY + 0.004 * S, -0.018 * S], r: L.rScoop * 0.92, mat: matScoopAlt, seed: 23 },
            { name: 'sundae_scoop_3', pos: [0.002 * S, scoopBaseY + L.rScoop * 1.06, 0.004 * S], r: L.rScoop * 0.98, mat: matScoopMain, seed: 37 }
        ]
        : [
            { name: 'sundae_scoop_1', pos: [-0.032 * S, scoopBaseY, 0.014 * S], r: L.rScoop * 0.98, mat: matScoopAlt, seed: 11 },
            { name: 'sundae_scoop_2', pos: [0.028 * S, scoopBaseY + L.rScoop * 0.54, -0.010 * S], r: L.rScoop * 1.02, mat: matScoopMain, seed: 23 }
        ];

    for (const sc of scoopCenters) {
        const sGeo = makeSmoothBlob(sc.r, { wSeg: 14, hSeg: 10, amp: 0.075, freq: 3.1, scaleX: 1.06, scaleY: 0.92, scaleZ: 1.04, seed: sc.seed });
        const sMesh = makeMesh(sc.name, sGeo, sc.mat);
        sMesh.position.set(sc.pos[0], sc.pos[1], sc.pos[2]);
        sMesh.rotation.set((rand() - 0.5) * 0.08, rand() * Math.PI * 2, (rand() - 0.5) * 0.08);
        animGroup.add(markNamedPart(sMesh));
        sGeo.dispose();

        // Chubby ruffled scoop rim skirt
        const skirtGeo = makeLatheProfile([
            [0, -sc.r * 0.42], [sc.r * 1.06, -sc.r * 0.40], [sc.r * 1.10, -sc.r * 0.24],
            [sc.r * 0.90, -sc.r * 0.14], [0, -sc.r * 0.14]
        ], 14);
        const skirtMesh = makeMesh(`${sc.name}_skirt`, skirtGeo, sc.mat);
        skirtMesh.position.set(sc.pos[0], sc.pos[1], sc.pos[2]);
        animGroup.add(skirtMesh);
        skirtGeo.dispose();
    }

    const topScoop = scoopCenters[scoopCenters.length - 1];
    const topScoopY = topScoop.pos[1];
    const topScoopX = topScoop.pos[0];
    const topScoopZ = topScoop.pos[2];
    const topScoopR = topScoop.r;

    // 5. Glossy Syrup Cap & Draped Drip Rivulets
    const syrupCapY = topScoopY + topScoopR * 0.58;
    const syrupCapGeo = makeSmoothBlob(topScoopR * 0.88, { wSeg: 14, hSeg: 10, amp: 0.06, freq: 2.8, scaleX: 1.04, scaleY: 0.46, scaleZ: 1.04, seed: 51 });
    const syrupCapMesh = makeMesh('sundae_syrup_cap', syrupCapGeo, matSyrup);
    syrupCapMesh.position.set(topScoopX, syrupCapY, topScoopZ);
    animGroup.add(markNamedPart(syrupCapMesh));
    syrupCapGeo.dispose();

    const dripCount = scoopCount === 3 ? 5 : 4;
    for (let i = 0; i < dripCount; i++) {
        const ang = (i / dripCount) * Math.PI * 2 + 0.35;
        const c = Math.cos(ang), s = Math.sin(ang);
        const dripDrop = (0.048 + (i % 3) * 0.016) * S;
        const pts = [
            [topScoopX + c * topScoopR * 0.45, syrupCapY + 0.008 * S, topScoopZ + s * topScoopR * 0.45],
            [topScoopX + c * topScoopR * 0.94, topScoopY + topScoopR * 0.28, topScoopZ + s * topScoopR * 0.94],
            [topScoopX + c * topScoopR * 1.00, topScoopY - dripDrop * 0.35, topScoopZ + s * topScoopR * 1.00],
            [topScoopX + c * topScoopR * 0.96, topScoopY - dripDrop, topScoopZ + s * topScoopR * 0.96]
        ];
        const dGeo = makeTaperedTube(pts, [0.011 * S, 0.009 * S, 0.007 * S, 0.010 * S], 10, 6);
        animGroup.add(makeMesh(`sundae_syrup_drip_${i + 1}`, dGeo, matSyrup));
        dGeo.dispose();
    }

    // 6. Piped Whipped Cream Swirl Peak
    const whipBaseY = syrupCapY + topScoopR * 0.24;
    const whipPts = [];
    const whipRadii = [];
    const whipSteps = 18;
    for (let k = 0; k <= whipSteps; k++) {
        const t = k / whipSteps;
        const ang = t * Math.PI * 4.4;
        const rad = (1 - t * 0.88) * 0.032 * S;
        whipPts.push([
            topScoopX + Math.cos(ang) * rad,
            whipBaseY + t * 0.056 * S,
            topScoopZ + Math.sin(ang) * rad
        ]);
        whipRadii.push((0.020 - t * 0.014) * S);
    }
    const whipGeo = makeTaperedTube(whipPts, whipRadii, 20, 8);
    animGroup.add(markNamedPart(makeMesh('sundae_whipped_cream', whipGeo, matWhipped)));
    whipGeo.dispose();

    // 7. Glossy Maraschino Cherry & Curved Stem
    const cherryY = whipBaseY + 0.058 * S;
    const cherryGeo = makeSmoothBlob(L.rCherry, { wSeg: 12, hSeg: 10, amp: 0.04, freq: 2.2, scaleX: 1.06, scaleY: 0.94, scaleZ: 1.06, seed: 77 });
    const cherryMesh = makeMesh('sundae_cherry_fruit', cherryGeo, matCherry);
    cherryMesh.position.set(topScoopX + 0.004 * S, cherryY, topScoopZ + 0.004 * S);
    animGroup.add(markNamedPart(cherryMesh));
    cherryGeo.dispose();

    const stemPts = [
        [topScoopX + 0.004 * S, cherryY + L.rCherry * 0.65, topScoopZ + 0.004 * S],
        [topScoopX + 0.010 * S, cherryY + L.rCherry * 1.75, topScoopZ - 0.004 * S],
        [topScoopX + 0.026 * S, cherryY + L.rCherry * 2.45, topScoopZ - 0.012 * S]
    ];
    const stemGeo = makeTaperedTube(stemPts, [0.0038 * S, 0.0032 * S, 0.0046 * S], 10, 6);
    animGroup.add(markNamedPart(makeMesh('sundae_cherry_stem', stemGeo, matStem)));
    stemGeo.dispose();

    // 8. Chunky Vinyl Sprinkles & Localized Glowing Sugar Stars
    const sprGeo = makeRoundedBox(0.014 * S, 0.006 * S, 0.006 * S, 0.0025 * S, 1, 2.2);
    const sprinkleAngles = [0.2, 1.15, 2.2, 3.3, 4.35, 5.4, 0.72, 2.75];
    const sprCount = scoopCount === 3 ? 8 : 6;
    for (let i = 0; i < sprCount; i++) {
        const a = sprinkleAngles[i];
        const rSp = topScoopR * (0.58 + (i % 2) * 0.24);
        const ySp = syrupCapY + (i % 2 === 0 ? 0.018 * S : -0.002 * S);
        const spr = makeMesh(`sundae_sprinkle_${i + 1}`, sprGeo, i % 2 === 0 ? matSprinkleA : matSprinkleB);
        spr.position.set(topScoopX + Math.cos(a) * rSp, ySp, topScoopZ + Math.sin(a) * rSp);
        spr.rotation.set((rand() - 0.5) * 0.9, a + (rand() - 0.5) * 0.7, (rand() - 0.5) * 0.9);
        animGroup.add(spr);
    }
    sprGeo.dispose();

    const starGeo = makeRoundedBox(0.012 * S, 0.012 * S, 0.006 * S, 0.003 * S, 1, 2.2);
    for (let i = 0; i < 3; i++) {
        const a = i * (Math.PI * 2 / 3) + 0.55;
        const st = makeMesh(`sundae_sugar_star_${i + 1}`, starGeo, matSugarGlow, false);
        st.position.set(topScoopX + Math.cos(a) * 0.036 * S, whipBaseY + (0.014 + i * 0.008) * S, topScoopZ + Math.sin(a) * 0.036 * S);
        st.rotation.set(0.35, -a + Math.PI * 0.5, 0.78);
        animGroup.add(st);
    }
    starGeo.dispose();

    // 9. Optional Asymmetric Garnishes: Rolled Wafer Stick, Vintage Parlor Spoon & Parlor Paper Flag
    if (hasWaferAndSpoon) {
        const waferGroup = new THREE.Group();
        waferGroup.name = 'sundae_wafer_group';
        waferGroup.position.set(0.048 * S, topScoopY - 0.012 * S, -0.016 * S);
        waferGroup.rotation.set(-0.18, 0.35, -0.44);

        const waferGeo = makeLatheProfile([
            [0, 0], [L.rWafer, 0], [L.rWafer, L.waferLen], [0, L.waferLen]
        ], 12);
        waferGroup.add(markNamedPart(makeMesh('sundae_wafer_stick', waferGeo, matWafer)));
        waferGeo.dispose();

        const stripeGeo = wrapRibbonOnSurface(L.rWafer + 0.0012 * S, 0.012 * S, L.waferLen - 0.010 * S, {
            turns: 2.6, samples: 28, thickness: 0.0022 * S, width: 0.006 * S, embed: 0.0005 * S, profile: 'strap'
        });
        waferGroup.add(makeMesh('sundae_wafer_stripe', stripeGeo, matWaferStripe));
        stripeGeo.dispose();
        animGroup.add(waferGroup);

        // Vintage Long-Handled Parlor Spoon tucked on opposite side
        const spoonGroup = new THREE.Group();
        spoonGroup.name = 'sundae_spoon_group';
        spoonGroup.position.set(-0.056 * S, L.glassTopY - 0.018 * S, 0.022 * S);
        spoonGroup.rotation.set(0.16, -0.42, 0.38);

        const handlePts = [
            [0, -0.032 * S, 0],
            [0, 0.045 * S, 0.004 * S],
            [0, 0.138 * S, -0.006 * S]
        ];
        const handleGeo = makeTaperedTube(handlePts, [0.0055 * S, 0.0045 * S, 0.0065 * S], 12, 8, { profile: 'strap', aspect: 0.45 });
        spoonGroup.add(markNamedPart(makeMesh('sundae_parlor_spoon', handleGeo, matTrimMetal)));
        handleGeo.dispose();

        const finialGeo = bakeConvexEdgeHighlight(makeSmoothBlob(0.011 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.0, scaleY: 1.25, scaleZ: 0.55, seed: 91 }));
        const finialMesh = makeMesh('sundae_spoon_finial', finialGeo, matTrimMetal);
        finialMesh.position.set(0, 0.144 * S, -0.006 * S);
        spoonGroup.add(finialMesh);
        finialGeo.dispose();
        animGroup.add(spoonGroup);

        // Parlor Paper Menu Flag Pick with Unobstructed Decal
        const flagGroup = new THREE.Group();
        flagGroup.name = 'sundae_flag_group';
        flagGroup.position.set(-0.042 * S, scoopBaseY + L.rScoop * 0.52, 0.044 * S);
        flagGroup.rotation.set(0.08, 0.24, 0.22);

        const pickGeo = makeLatheProfile([
            [0, -0.030 * S], [0.003 * S, -0.030 * S], [0.003 * S, 0.095 * S], [0, 0.095 * S]
        ], 8);
        flagGroup.add(makeMesh('sundae_flag_pick', pickGeo, matWafer));
        pickGeo.dispose();

        const cardW = 0.068 * S;
        const cardH = 0.042 * S;
        const cardGeo = makeRoundedBox(cardW, cardH, 0.005 * S, 0.002 * S, 1, 2.2);
        const cardMesh = makeMesh('sundae_flag_card', cardGeo, matFlagCard);
        cardMesh.position.set(cardW * 0.46, 0.072 * S, 0);
        flagGroup.add(markNamedPart(cardMesh));
        cardGeo.dispose();

        mountSurfaceDecal('sundae_flag_decal', cardMesh, matFlagDecal, [cardW * 0.88, cardH * 0.84], {
            face: '+z', surfaceOffset: 0.0035, conformToSurface: 'auto', parent: flagGroup
        });
        animGroup.add(flagGroup);
    }

    const totalCenterY = (L.glassTopY + cherryY) * 0.5;
    addSocket('pickup_center', animGroup, [0, totalCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_sundae_main', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup' });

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