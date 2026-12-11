// Asset: glazed_donut | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Vinyl-chibi culinary pickup: plump fried yeast donut with scalloped glaze drips, piped drizzle, sprinkles & optional ceramic bakery plate.
// Rig: handheld_showcase | Pivot: bottom-center (auto-bottom) | Socket: pickup_center (provides: pickup)

export const meta = {
    id: 'glazed_donut',
    name: 'Glazed Donut',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['donut', 'doughnut', 'pastry', 'bakery', 'food', 'dessert', 'glazed', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        glazeFlavor: { type: 'select', group: 'style', default: 'strawberry', options: ['strawberry', 'chocolate', 'vanilla', 'matcha'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        doughPlumpness: { type: 'number', group: 'proportion', default: 1.0, min: 0.78, max: 1.24, step: 0.06 },
        hasSprinkles: { type: 'boolean', group: 'structure', default: true },
        hasPlateAndNapkin: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Strawberry Sprinkled',
            values: { glazeFlavor: 'strawberry', accentColor: '', doughPlumpness: 1.0, hasSprinkles: true, hasPlateAndNapkin: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Classic Glazed Ring',
            values: { glazeFlavor: 'vanilla', accentColor: '', doughPlumpness: 0.80, hasSprinkles: false, hasPlateAndNapkin: false, nightMode: false, scale: 0.82 }
        },
        grand_max: {
            label: 'Jumbo Chocolate Deluxe',
            values: { glazeFlavor: 'chocolate', accentColor: '', doughPlumpness: 1.22, hasSprinkles: true, hasPlateAndNapkin: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Midnight Sugar Glow',
            values: { glazeFlavor: 'strawberry', accentColor: '#FF4F9A', doughPlumpness: 1.06, hasSprinkles: true, hasPlateAndNapkin: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Matcha Hand-Held',
            values: { glazeFlavor: 'matcha', accentColor: '', doughPlumpness: 1.12, hasSprinkles: true, hasPlateAndNapkin: false, nightMode: false, scale: 0.96 }
        }
    },
    relatedAssets: ['frosted_cupcake', 'artisan_coffee_mug', 'croissant_pastry', 'bakery_display_tray'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeGroup, makeMat, makeMesh, makeLoftSurface, makeLatheProfile, makeTaperedTube,
        makeRoundedBox, makeSmoothBlob, makeBeveledExtrude, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const glazeFlavor = pick(options.glazeFlavor, ['strawberry', 'chocolate', 'vanilla', 'matcha'], 'strawberry');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const doughPlumpness = clamp(options.doughPlumpness, 0.78, 1.24, 1.0);
    const hasSprinkles = options.hasSprinkles !== undefined ? Boolean(options.hasSprinkles) : true;
    const hasPlateAndNapkin = options.hasPlateAndNapkin !== undefined ? Boolean(options.hasPlateAndNapkin) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ glazeFlavor, accentColor, doughPlumpness, hasSprinkles, hasPlateAndNapkin, nightMode, scale: S });

    const roleProfile = inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const FLAVORS = {
        strawberry: { glaze: '#F4769B', drizzle: '#FFF5E6', star: '#FFE066', flagBg: '#FFF3E6', flagInk: '#C93B5B' },
        chocolate: { glaze: '#4B281A', drizzle: '#E8B87D', star: '#FFD24C', flagBg: '#FFF5E8', flagInk: '#5A321F' },
        vanilla: { glaze: '#FFF1D6', drizzle: '#D48A4C', star: '#FF9E5E', flagBg: '#FDF6EA', flagInk: '#9C5C2B' },
        matcha: { glaze: '#6FA856', drizzle: '#F7F4E4', star: '#FFE678', flagBg: '#F4F8EC', flagInk: '#3D6E32' }
    };
    const pal = FLAVORS[glazeFlavor] || FLAVORS.strawberry;
    const glazeHex = resolveHex(accentColor, pal.glaze);
    const starGlowHex = resolveHex(accentColor, pal.star);

    const rMajor = 0.112 * S;
    const rTubeR = 0.062 * (0.85 + 0.15 * doughPlumpness) * S;
    const rTubeY = 0.056 * doughPlumpness * S;
    const glazeThick = 0.010 * S;
    const rPlate = 0.232 * S;
    const plateWellY = 0.020 * S;
    const doilyThick = 0.006 * S;
    const doilyTopY = plateWellY + doilyThick;
    const donutCenterY = hasPlateAndNapkin ? (doilyTopY + rTubeY * 0.88 - 0.005 * S) : (rTubeY * 0.88);

    const L = strictLayout({
        S,
        rMajor,
        rTubeR,
        rTubeY,
        glazeThick,
        rPlate,
        plateWellY,
        doilyThick,
        doilyTopY,
        doilyW: 0.315 * S,
        donutCenterY,
        hasSprinkles,
        hasPlateAndNapkin
    });

    const matDough = makeMat('mat_donut_dough', 'organic_skin', {
        color: '#D89A54',
        roughness: 0.78,
        metalness: 0.0,
        aoMode: 'warm',
        microKind: 'cork',
        normalScale: 0.34,
        weathering: roleProfile.weatheringPreset === 'worn' ? 'subtle' : 'none'
    });
    const matGlaze = makeMat('mat_donut_glaze', 'primary_surface', {
        color: glazeHex,
        roughness: 0.14,
        metalness: 0.04,
        clearcoat: 0.85,
        clearcoatRoughness: 0.10,
        aoMode: 'warm'
    });
    const matDrizzle = makeMat('mat_donut_drizzle', 'secondary_trim', {
        color: pal.drizzle,
        roughness: 0.18,
        metalness: 0.02,
        clearcoat: 0.70,
        clearcoatRoughness: 0.14,
        aoMode: 'warm'
    });
    const matSprinkleA = makeMat('mat_sprinkle_cream', 'cloth_accent', { color: '#FFF7E8', roughness: 0.26, metalness: 0.02 });
    const matSprinkleB = makeMat('mat_sprinkle_lemon', 'secondary_trim', { color: '#FFD95A', roughness: 0.26, metalness: 0.02 });
    const matSprinkleC = makeMat('mat_sprinkle_mint', 'cloth_accent', { color: '#7BE0B8', roughness: 0.26, metalness: 0.02 });
    const matSprinkleD = makeMat('mat_sprinkle_coral', 'primary_surface', { color: '#FF6B7A', roughness: 0.26, metalness: 0.02 });

    const matPlate = makeMat('mat_bakery_plate', 'stone_mineral', {
        color: '#F8F2E7',
        roughness: 0.20,
        metalness: 0.04,
        aoMode: 'warm'
    });
    const matPlateRim = makeMat('mat_bakery_plate_rim', 'metal_hardware', {
        color: '#D4A24C',
        roughness: 0.28,
        metalness: 0.54,
        hdrMetalness: 0.88
    });
    const matDoily = makeMat('mat_bakery_doily', 'cloth_accent', {
        color: '#FFF9EF',
        roughness: 0.88,
        metalness: 0.0,
        microKind: 'cloth_fold',
        normalScale: 0.28,
        aoMode: 'warm'
    });
    const matPickWood = makeMat('mat_pick_wood', 'wood_natural', {
        color: '#B88652',
        roughness: 0.74,
        metalness: 0.0,
        microKind: 'wood',
        normalScale: 0.30
    });
    const matStarSugar = makeMat('mat_star_sugar', 'emissive_core', {
        color: pal.star,
        roughness: 0.14,
        metalness: 0.08,
        emissive: starGlowHex,
        emissiveIntensity: nightMode ? 1.35 : 0.14,
        dayEmissive: pal.star,
        dayEmissiveIntensity: 0.14,
        nightEmissive: starGlowHex,
        nightEmissiveIntensity: 1.35,
        nightUseAccent: true
    });

    const matFlagDecal = makeCanvasDecal('mat_bakery_flag_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.flagBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = pal.flagInk;
        ctx.lineWidth = 6;
        ctx.strokeRect(8, 8, w - 16, h - 16);
        ctx.fillStyle = pal.flagInk;
        ctx.font = 'bold 42px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FRESH', w * 0.5, h * 0.44, w * 0.78);
        ctx.font = 'bold 20px sans-serif';
        ctx.fillText('BAKERY', w * 0.5, h * 0.75, w * 0.72);
    }, { width: 256, height: 128, roughness: 0.76, metalness: 0.0, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = FLAVORS[applied.glazeFlavor] || FLAVORS.strawberry;
        const gHex = rHex(applied.accentColor, p.glaze);
        const sHex = rHex(applied.accentColor, p.star);
        if (matByName.mat_donut_glaze) matByName.mat_donut_glaze.color.set(gHex);
        if (matByName.mat_donut_drizzle) matByName.mat_donut_drizzle.color.set(p.drizzle);
        if (matByName.mat_star_sugar) {
            matByName.mat_star_sugar.color.set(p.star);
            setDayEmissive(matByName.mat_star_sugar, p.star, 0.14);
            setNightEmissive(matByName.mat_star_sugar, sHex, 1.35);
        }
    });

    // Shared closed circular centerline path for dough & glaze lofts
    const ringSegs = 28;
    const ringPath = [];
    for (let i = 0; i < ringSegs; i++) {
        const a = (i / ringSegs) * Math.PI * 2;
        ringPath.push([Math.cos(a) * L.rMajor, L.donutCenterY, Math.sin(a) * L.rMajor]);
    }

    // 1. Primary sculpted yeast dough ring (plump top, gently flattened proofing base)
    const doughProfile = [];
    const pSegs = 16;
    for (let k = 0; k < pSegs; k++) {
        const th = (k / pSegs) * Math.PI * 2;
        const v = Math.cos(th) * L.rTubeR;
        const sY = Math.sin(th);
        const u = (sY < 0 ? sY * 0.88 : sY * 1.04) * L.rTubeY;
        doughProfile.push([u, v]);
    }
    const doughStations = [];
    for (let i = 0; i < 8; i++) {
        const t = i / 8;
        const a = t * Math.PI * 2;
        const wave = 1.0 + 0.028 * Math.sin(a * 3 + 0.4) + 0.016 * Math.cos(a * 5);
        doughStations.push({ t, profile: doughProfile, scaleX: wave, scaleY: 1.0 + 0.02 * Math.cos(a * 2) });
    }
    const doughGeo = makeLoftSurface(ringPath, doughStations, {
        tubularSeg: ringSegs,
        radialSeg: pSegs,
        closed: true,
        normalHint: [0, 1, 0]
    });
    animGroup.add(markNamedPart(makeMesh('donut_dough_ring', doughGeo, matDough)));
    doughGeo.dispose();

    // 2. Glossy scalloped glaze cap hugging top hemisphere of dough
    const glazeProfile = [];
    const outerArcN = 10;
    const rGlazeR = L.rTubeR + L.glazeThick;
    const rGlazeY = L.rTubeY * 1.04 + L.glazeThick;
    for (let k = 0; k <= outerArcN; k++) {
        const th = -0.14 + (k / outerArcN) * (Math.PI + 0.28);
        glazeProfile.push([Math.sin(th) * rGlazeY, Math.cos(th) * rGlazeR]);
    }
    const innerArcN = 6;
    const rInR = L.rTubeR - 0.005 * S;
    const rInY = L.rTubeY * 0.94;
    for (let k = 0; k <= innerArcN; k++) {
        const th = (Math.PI + 0.12) - (k / innerArcN) * (Math.PI + 0.24);
        glazeProfile.push([Math.sin(th) * rInY, Math.cos(th) * rInR]);
    }
    const glazeStations = [];
    for (let i = 0; i < 12; i++) {
        const t = i / 12;
        const a = t * Math.PI * 2;
        const scallop = 1.0 + 0.045 * Math.sin(a * 4 + 0.7) + 0.025 * Math.cos(a * 7);
        glazeStations.push({ t, profile: glazeProfile, scaleX: scallop, scaleY: 1.0 + 0.03 * Math.sin(a * 3) });
    }
    const glazeGeo = makeLoftSurface(ringPath, glazeStations, {
        tubularSeg: ringSegs,
        radialSeg: glazeProfile.length,
        closed: true,
        normalHint: [0, 1, 0]
    });
    animGroup.add(markNamedPart(makeMesh('donut_glaze_cap', glazeGeo, matGlaze)));
    glazeGeo.dispose();

    // 3. Sculpted outer & inner glaze drips embedded cleanly into glaze rim
    const dripDropGeo = makeLatheProfile([
        [0, 0],
        [0.013 * S, 0.004 * S],
        [0.015 * S, 0.014 * S],
        [0.011 * S, 0.028 * S],
        [0.014 * S, 0.042 * S],
        [0, 0.048 * S]
    ], 10);
    const outerDripAngles = [0.18, 0.92, 1.68, 2.42, 3.25, 4.05, 4.88, 5.62];
    for (let i = 0; i < outerDripAngles.length; i++) {
        const a = outerDripAngles[i];
        const lenScale = 0.72 + rand() * 0.52;
        const widScale = 0.85 + rand() * 0.35;
        const rEdge = L.rMajor + L.rTubeR + 0.0015 * S;
        const drip = makeMesh(`donut_glaze_drip_${i + 1}`, dripDropGeo, matGlaze);
        drip.position.set(
            Math.cos(a) * rEdge,
            L.donutCenterY - 0.024 * S * lenScale,
            Math.sin(a) * rEdge
        );
        drip.scale.set(widScale, lenScale, widScale);
        drip.rotation.set(0, -a, (rand() - 0.5) * 0.14);
        animGroup.add(drip);
    }
    const innerDripAngles = [0.55, 2.10, 3.72, 5.20];
    for (let i = 0; i < innerDripAngles.length; i++) {
        const a = innerDripAngles[i];
        const rInner = L.rMajor - L.rTubeR - 0.001 * S;
        const drip = makeMesh(`donut_inner_drip_${i + 1}`, dripDropGeo, matGlaze);
        drip.position.set(
            Math.cos(a) * rInner,
            L.donutCenterY - 0.016 * S,
            Math.sin(a) * rInner
        );
        drip.scale.set(0.68, 0.65 + rand() * 0.28, 0.68);
        drip.rotation.y = -a;
        animGroup.add(drip);
    }
    dripDropGeo.dispose();

    // Helper: evaluate top glaze surface point & radial slope at (angle, radialFrac in [-0.65, 0.65])
    const evalGlazeTop = (ang, radialFrac, embed = 0.002 * S) => {
        const dr = radialFrac * L.rTubeR;
        const r = L.rMajor + dr;
        const normR = Math.min(0.92, Math.abs(dr) / rGlazeR);
        const ySurf = L.donutCenterY + Math.sqrt(Math.max(0.08, 1 - normR * normR)) * rGlazeY - embed;
        const slope = -Math.sign(dr) * (normR / Math.sqrt(Math.max(0.12, 1 - normR * normR))) * (rGlazeY / rGlazeR);
        return { x: Math.cos(ang) * r, y: ySurf, z: Math.sin(ang) * r, slopeRad: Math.atan(slope) };
    };

    // 4. Three contrasting piped icing drizzle arcs sweeping across the crown
    const drizzleArcs = [
        [0.05, 1.95, 5.5],
        [2.20, 4.10, 5.5],
        [4.35, 6.12, 5.0]
    ];
    for (let d = 0; d < drizzleArcs.length; d++) {
        const [a0, a1, waves] = drizzleArcs[d];
        const pts = [];
        const steps = 16;
        for (let k = 0; k <= steps; k++) {
            const u = k / steps;
            const a = a0 + (a1 - a0) * u;
            const rf = Math.sin(u * Math.PI * waves) * 0.56;
            const p = evalGlazeTop(a, rf, -0.002 * S);
            pts.push([p.x, p.y, p.z]);
        }
        const drzGeo = makeTaperedTube(pts, 0.0046 * S, 16, 6, { profile: 'ribbon', aspect: 0.52, normalHint: [0, 1, 0] });
        animGroup.add(makeMesh(`donut_icing_drizzle_${d + 1}`, drzGeo, matDrizzle));
        drzGeo.dispose();
    }

    // 5. Localized focal sugar-star charm + twin pearl dragees (<= 4% surface area for nightMode glow)
    const starPts = [];
    for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2 - Math.PI * 0.5;
        const rad = (i % 2 === 0 ? 0.023 : 0.011) * S;
        starPts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
    }
    const starGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(starPts, 0.008 * S, 0.0022 * S, { axis: 'y', bevelSegments: 2 }));
    const starAnchor = evalGlazeTop(0.68, 0.14, 0.001 * S);
    const starMesh = markNamedPart(makeMesh('donut_star_charm', starGeo, matStarSugar));
    starMesh.position.set(starAnchor.x, starAnchor.y + 0.004 * S, starAnchor.z);
    starMesh.rotation.set(0.14, 0.42, -0.10);
    animGroup.add(starMesh);
    starGeo.dispose();

    const pearlGeo = makeSmoothBlob(0.0075 * S, { wSeg: 10, hSeg: 8, amp: 0.04, seed: 17 });
    for (const [pi, pa, prf] of [[1, 0.44, -0.12], [2, 0.92, 0.28]]) {
        const pp = evalGlazeTop(pa, prf, 0.001 * S);
        const pearl = makeMesh(`donut_sugar_pearl_${pi}`, pearlGeo, matStarSugar);
        pearl.position.set(pp.x, pp.y + 0.004 * S, pp.z);
        animGroup.add(pearl);
    }
    pearlGeo.dispose();

    // 6. Optional colorful sugar sprinkles (structure knob)
    if (L.hasSprinkles) {
        const sprGeo = makeRoundedBox(0.0058 * S, 0.0058 * S, 0.0185 * S, 0.0024 * S, 1, 2.4);
        const sprMats = [matSprinkleA, matSprinkleB, matSprinkleC, matSprinkleD];
        const sprCount = 18;
        for (let i = 0; i < sprCount; i++) {
            const a = (i / sprCount) * Math.PI * 2 + (rand() - 0.5) * 0.22;
            const rf = (rand() - 0.5) * 0.96;
            const p = evalGlazeTop(a, rf, 0.0015 * S);
            const spr = makeMesh(`donut_sprinkle_${i + 1}`, sprGeo, sprMats[i % sprMats.length]);
            spr.position.set(p.x, p.y + 0.0022 * S, p.z);
            const yaw = rand() * Math.PI;
            spr.rotation.set(p.slopeRad * Math.cos(yaw) + (rand() - 0.5) * 0.08, -a + yaw, p.slopeRad * Math.sin(yaw));
            animGroup.add(spr);
        }
        sprGeo.dispose();
    }

    // 7. Optional ceramic bakery plate, folded parchment doily & asymmetric wooden flag pick (structure knob)
    if (L.hasPlateAndNapkin) {
        const plateGeo = makeLatheProfile([
            [0, 0],
            [L.rPlate * 0.66, 0],
            [L.rPlate * 0.72, 0.010 * S],
            [L.rPlate, 0.036 * S],
            [L.rPlate * 0.96, 0.043 * S],
            [L.rPlate * 0.72, L.plateWellY],
            [0, L.plateWellY]
        ], 24);
        animGroup.add(markNamedPart(makeMesh('bakery_plate_base', plateGeo, matPlate)));
        plateGeo.dispose();

        const rimBandGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rPlate * 0.935, 0.038 * S],
            [L.rPlate * 1.006, 0.037 * S],
            [L.rPlate * 0.996, 0.045 * S],
            [L.rPlate * 0.935, 0.044 * S]
        ], 24));
        animGroup.add(makeMesh('bakery_plate_rim_band', rimBandGeo, matPlateRim));
        rimBandGeo.dispose();

        const doilyGeo = makeRoundedBox(L.doilyW, L.doilyThick, L.doilyW, 0.0024 * S, 1, 2.3);
        const doilyMesh = markNamedPart(makeMesh('bakery_doily_paper', doilyGeo, matDoily));
        doilyMesh.position.set(0, L.plateWellY + L.doilyThick * 0.5, 0);
        doilyMesh.rotation.y = 0.34;
        animGroup.add(doilyMesh);
        doilyGeo.dispose();

        // Asymmetric wooden bakery pick + pennant decal planted in back-right quadrant
        const pickAnchor = evalGlazeTop(-0.88, 0.05, 0.012 * S);
        const pickGroup = makeGroup('bakery_flag_pick_grp');
        pickGroup.position.set(pickAnchor.x, pickAnchor.y, pickAnchor.z);
        pickGroup.rotation.set(-0.16, 0.42, -0.18);
        animGroup.add(pickGroup);

        const stickH = 0.135 * S;
        const stickGeo = makeLatheProfile([
            [0, -0.018 * S],
            [0.0034 * S, -0.014 * S],
            [0.0036 * S, stickH],
            [0, stickH + 0.003 * S]
        ], 8);
        pickGroup.add(makeMesh('bakery_pick_stick', stickGeo, matPickWood));
        stickGeo.dispose();

        const flagW = 0.088 * S;
        const flagH = 0.044 * S;
        const flagThick = 0.006 * S;
        const flagGeo = bakeConvexEdgeHighlight(makeRoundedBox(flagW, flagH, flagThick, 0.002 * S, 1, 2.2));
        const flagMesh = markNamedPart(makeMesh('bakery_pick_flag', flagGeo, matDoily));
        flagMesh.position.set(flagW * 0.46, stickH - flagH * 0.52, 0);
        pickGroup.add(flagMesh);
        flagGeo.dispose();

        mountSurfaceDecal('bakery_flag_decal_front', flagMesh, matFlagDecal, [flagW * 0.88, flagH * 0.84], {
            face: '+z',
            surfaceOffset: 0.0032 * S,
            parent: pickGroup
        });
        mountSurfaceDecal('bakery_flag_decal_back', flagMesh, matFlagDecal, [flagW * 0.88, flagH * 0.84], {
            face: '-z',
            surfaceOffset: 0.0032 * S,
            parent: pickGroup
        });
    }

    addSocket('pickup_center', animGroup, [0, L.donutCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_donut_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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