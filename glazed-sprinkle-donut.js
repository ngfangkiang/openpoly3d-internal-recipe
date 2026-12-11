// Asset: glazed_sprinkle_donut | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (culinary_food) | Rig: handheld_showcase | Pivot: bottom-center

export const meta = {
    id: 'glazed_sprinkle_donut',
    name: 'Glazed Sprinkle Donut',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.26, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['donut', 'pastry', 'bakery', 'dessert', 'food', 'pickup', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        flavor: { type: 'select', group: 'style', default: 'strawberry', options: ['strawberry', 'chocolate', 'matcha', 'blueberry'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        ringThickness: { type: 'number', group: 'proportion', default: 1.0, min: 0.78, max: 1.22, step: 0.06 },
        hasPlateAndGarnish: { type: 'boolean', group: 'structure', default: true },
        hasDrizzleAndStars: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Strawberry Frosted Hero', values: { flavor: 'strawberry', accentColor: '', ringThickness: 1.0, hasPlateAndGarnish: true, hasDrizzleAndStars: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Classic Bare Donut', values: { flavor: 'chocolate', accentColor: '', ringThickness: 0.80, hasPlateAndGarnish: false, hasDrizzleAndStars: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Matcha Deluxe', values: { flavor: 'matcha', accentColor: '', ringThickness: 1.20, hasPlateAndGarnish: true, hasDrizzleAndStars: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Starlight Berry Night', values: { flavor: 'blueberry', accentColor: '#00E5FF', ringThickness: 1.04, hasPlateAndGarnish: true, hasDrizzleAndStars: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Drizzled Cocoa Ring', values: { flavor: 'chocolate', accentColor: '#FF9E2C', ringThickness: 1.12, hasPlateAndGarnish: false, hasDrizzleAndStars: true, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['artisan_coffee_cup', 'berry_cream_cupcake', 'golden_butter_croissant', 'bakery_display_stand'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, lodSeg,
        inferPropVfxRoleProfile, makeMat, makeMesh, makeCanvasDecal, mountSurfaceDecal,
        makeLatheProfile, makeTaperedTube, makeRoundedBox, makeSmoothBlob, makeFaceted,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const flavor = pick(options.flavor, ['strawberry', 'chocolate', 'matcha', 'blueberry'], 'strawberry');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const ringThickness = clamp(options.ringThickness, 0.78, 1.22, 1.0);
    const hasPlateAndGarnish = options.hasPlateAndGarnish !== undefined ? Boolean(options.hasPlateAndGarnish) : true;
    const hasDrizzleAndStars = options.hasDrizzleAndStars !== undefined ? Boolean(options.hasDrizzleAndStars) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ flavor, accentColor, ringThickness, hasPlateAndGarnish, hasDrizzleAndStars, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        strawberry: { glaze: '#FF7EB3', drizzle: '#FFF5E6', sprA: '#FFE156', sprB: '#4FD1FF', sprC: '#FF5E7E', glow: '#FF9E2C', berry: '#E0314B' },
        chocolate: { glaze: '#4B281B', drizzle: '#F5C478', sprA: '#FF6B8B', sprB: '#FFF2CC', sprC: '#63D2FF', glow: '#FF9E2C', berry: '#D62839' },
        matcha: { glaze: '#6EB55D', drizzle: '#FFF6E5', sprA: '#FF8FA3', sprB: '#FFD166', sprC: '#FFFFFF', glow: '#A7F432', berry: '#E63946' },
        blueberry: { glaze: '#5F6CE6', drizzle: '#F2E9FF', sprA: '#FF7EB3', sprB: '#70E4FF', sprC: '#FFE66D', glow: '#00E5FF', berry: '#3F4CC2' }
    };
    const pal = PALETTES[flavor] || PALETTES.strawberry;
    const starHex = resolveHex(accentColor, pal.glow);

    const rMajor = 0.118 * S;
    const rTubeR = 0.066 * S * ringThickness;
    const rTubeY = 0.056 * S * ringThickness;
    const glazeThick = 0.009 * S;
    const plateFloorY = 0.014 * S;
    const yBase = hasPlateAndGarnish ? plateFloorY - 0.002 * S : 0;

    const L = strictLayout({
        S,
        rMajor,
        rTubeR,
        rTubeY,
        glazeThick,
        plateFloorY,
        plateRimH: 0.028 * S,
        rPlate: rMajor + rTubeR + 0.056 * S,
        yBase,
        yCenter: yBase + rTubeY * 0.86,
        azGarnish: 0.62,
        azPick: -1.18
    });

    const matDough = makeMat('mat_donut_dough', 'organic_skin', {
        color: '#D8924C', roughness: 0.80, metalness: 0.0, aoMode: 'warm', microKind: 'cork', normalScale: 0.35
    });
    const matGlaze = makeMat('mat_donut_glaze', 'primary_surface', {
        color: pal.glaze, roughness: 0.16, metalness: 0.04, clearcoat: 0.85, clearcoatRoughness: 0.12, hdrClearcoat: 0.95
    });
    const matDrizzle = makeMat('mat_donut_drizzle', 'secondary_trim', {
        color: pal.drizzle, roughness: 0.22, metalness: 0.02, clearcoat: 0.65, clearcoatRoughness: 0.18
    });
    const matSprA = makeMat('mat_sprinkle_a', 'cloth_accent', { color: pal.sprA, roughness: 0.24, metalness: 0.04 });
    const matSprB = makeMat('mat_sprinkle_b', 'cloth_accent', { color: pal.sprB, roughness: 0.24, metalness: 0.04 });
    const matSprC = makeMat('mat_sprinkle_c', 'cloth_accent', { color: pal.sprC, roughness: 0.24, metalness: 0.04 });
    const matStarGlow = makeMat('mat_sprinkle_glow', 'emissive_core', {
        color: starHex, roughness: 0.14, metalness: 0.08,
        emissive: starHex, emissiveIntensity: nightMode ? 1.35 : 0.0,
        dayEmissive: starHex, dayEmissiveIntensity: 0.0,
        nightEmissive: starHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });
    const matPlate = makeMat('mat_plate_ceramic', 'stone_mineral', {
        color: '#FAF3E6', roughness: 0.24, metalness: 0.04, clearcoat: 0.55, clearcoatRoughness: 0.20
    });
    const matGold = makeMat('mat_plate_gold', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matCream = makeMat('mat_garnish_cream', 'organic_skin', {
        color: '#FFF9EE', roughness: 0.44, metalness: 0.0, aoMode: 'warm'
    });
    const matBerry = makeMat('mat_garnish_berry', 'primary_surface', {
        color: pal.berry, roughness: 0.18, metalness: 0.04, clearcoat: 0.80, clearcoatRoughness: 0.14
    });
    const matLeaf = makeMat('mat_garnish_leaf', 'cloth_accent', {
        color: '#3F8F4A', roughness: 0.58, metalness: 0.0
    });
    const matWafer = makeMat('mat_garnish_wafer', 'wood_natural', {
        color: '#6E4226', roughness: 0.72, metalness: 0.02, microKind: 'wood'
    });
    const matPickWood = makeMat('mat_pick_wood', 'wood_natural', {
        color: '#C99B63', roughness: 0.74, metalness: 0.0, microKind: 'wood'
    });

    const matBakerySeal = makeCanvasDecal('mat_bakery_seal_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, rad = w * 0.46;
        ctx.fillStyle = '#FFF7EA';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#E85D75';
        ctx.beginPath();
        ctx.arc(cx, cy - h * 0.08, rad * 0.24, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FFF7EA';
        ctx.beginPath();
        ctx.arc(cx, cy - h * 0.08, rad * 0.09, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#5A3A22';
        ctx.font = `bold ${Math.round(w * 0.15)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FRESH', cx, cy + h * 0.24, w * 0.68);
    }, { size: 256, clipCircle: true, roughness: 0.52, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.flavor] || PALETTES.strawberry;
        const gHex = rHex(applied.accentColor, p.glow);
        if (matByName.mat_donut_glaze) matByName.mat_donut_glaze.color.set(p.glaze);
        if (matByName.mat_donut_drizzle) matByName.mat_donut_drizzle.color.set(p.drizzle);
        if (matByName.mat_sprinkle_a) matByName.mat_sprinkle_a.color.set(p.sprA);
        if (matByName.mat_sprinkle_b) matByName.mat_sprinkle_b.color.set(p.sprB);
        if (matByName.mat_sprinkle_c) matByName.mat_sprinkle_c.color.set(p.sprC);
        if (matByName.mat_garnish_berry) matByName.mat_garnish_berry.color.set(p.berry);
        if (matByName.mat_sprinkle_glow) {
            matByName.mat_sprinkle_glow.color.set(gHex);
            setDayEmissive(matByName.mat_sprinkle_glow, gHex, 0.0);
            setNightEmissive(matByName.mat_sprinkle_glow, gHex, 1.35);
        }
    });

    const evalDoughRY = (a) => {
        const ca = Math.cos(a);
        const sa = Math.sin(a);
        const sy = sa < 0 ? sa * 0.86 : sa;
        return [L.rMajor + ca * L.rTubeR, L.yCenter + sy * L.rTubeY];
    };

    const evalGlazePoint = (az, a, extra = 0) => {
        const rr = L.rTubeR + L.glazeThick + extra;
        const ry = L.rTubeY + L.glazeThick + extra;
        const ca = Math.cos(a), sa = Math.sin(a);
        const r = L.rMajor + ca * rr;
        const y = L.yCenter + sa * ry;
        const cAz = Math.cos(az), sAz = Math.sin(az);
        const nx = cAz * ca / rr;
        const ny = sa / ry;
        const nz = sAz * ca / rr;
        const inv = 1 / (Math.hypot(nx, ny, nz) || 1);
        return {
            pos: [cAz * r, y, sAz * r],
            normal: [nx * inv, ny * inv, nz * inv]
        };
    };

    const radialSegs = lodSeg(26, 16);

    // 1. Primary Sculpted Yeast-Donut Dough Ring
    const doughPts = [];
    const doughSteps = 16;
    for (let i = 0; i <= doughSteps; i++) {
        const a = -Math.PI * 0.5 + (i / doughSteps) * Math.PI * 2;
        doughPts.push(evalDoughRY(a));
    }
    const doughGeo = makeLatheProfile(doughPts, radialSegs);
    animGroup.add(markNamedPart(makeMesh('donut_dough_body', doughGeo, matDough)));
    doughGeo.dispose();

    // 2. Thick Glossy Icing Glaze Cap (closed watertight shell)
    const glazePts = [];
    const gStart = -0.08, gEnd = Math.PI + 0.08, gSteps = 12;
    for (let i = 0; i <= gSteps; i++) {
        const a = gStart + (i / gSteps) * (gEnd - gStart);
        glazePts.push([
            L.rMajor + Math.cos(a) * (L.rTubeR + L.glazeThick),
            L.yCenter + Math.sin(a) * (L.rTubeY + L.glazeThick)
        ]);
    }
    for (let i = gSteps; i >= 0; i--) {
        const a = gStart + (i / gSteps) * (gEnd - gStart);
        glazePts.push([
            L.rMajor + Math.cos(a) * (L.rTubeR - 0.005 * S),
            L.yCenter + Math.sin(a) * (L.rTubeY - 0.005 * S)
        ]);
    }
    glazePts.push(glazePts[0]);
    const glazeGeo = makeLatheProfile(glazePts, radialSegs);
    animGroup.add(markNamedPart(makeMesh('donut_glaze_cap', glazeGeo, matGlaze)));
    glazeGeo.dispose();

    // 3. Secondary Sculpted Icing Drips Around Outer Flank
    const dripCount = 10;
    for (let i = 0; i < dripCount; i++) {
        const az = (i / dripCount) * Math.PI * 2 + (rand() - 0.5) * 0.24;
        const cAz = Math.cos(az), sAz = Math.sin(az);
        const dropEnd = -0.22 - rand() * 0.36;
        const pts = [];
        for (let k = 0; k <= 4; k++) {
            const a = 0.24 + (k / 4) * (dropEnd - 0.24);
            const [rD, yD] = evalDoughRY(a);
            const rOff = rD + 0.006 * S;
            pts.push([cAz * rOff, yD, sAz * rOff]);
        }
        const rBase = (0.0095 + rand() * 0.003) * S;
        const dripGeo = makeTaperedTube(pts, [rBase * 1.15, rBase * 0.95, rBase * 0.78, rBase * 1.12, rBase * 0.45], 6, 6);
        animGroup.add(makeMesh(`donut_icing_drip_${i + 1}`, dripGeo, matGlaze));
        dripGeo.dispose();
    }

    // 4. Tertiary Candy Sprinkles Hugged to Glaze Surface
    const sprGeo = makeRoundedBox(0.022 * S, 0.0065 * S, 0.0065 * S, 0.0028 * S, 1, 2.3);
    const sprMats = [matSprA, matSprB, matSprC];
    const upVec = new THREE.Vector3(0, 1, 0);
    const nVec = new THREE.Vector3();
    const sprCount = 18;
    for (let i = 0; i < sprCount; i++) {
        const az = (i / sprCount) * Math.PI * 2 + (rand() - 0.5) * 0.20;
        const distGarnish = Math.abs(Math.atan2(Math.sin(az - L.azGarnish), Math.cos(az - L.azGarnish)));
        if (hasPlateAndGarnish && distGarnish < 0.38) continue;
        const a = 0.48 + ((i % 3) / 2) * 1.95 + (rand() - 0.5) * 0.28;
        const surf = evalGlazePoint(az, a, 0.0012 * S);
        const sprMesh = makeMesh(`donut_sprinkle_${i + 1}`, sprGeo, sprMats[i % sprMats.length]);
        sprMesh.position.set(surf.pos[0], surf.pos[1], surf.pos[2]);
        nVec.set(surf.normal[0], surf.normal[1], surf.normal[2]);
        sprMesh.quaternion.setFromUnitVectors(upVec, nVec);
        sprMesh.rotateY(rand() * Math.PI);
        animGroup.add(sprMesh);
    }
    sprGeo.dispose();

    // 5. Optional Drizzle Wave & Faceted Star Sugar Pearls
    if (hasDrizzleAndStars) {
        const drizPts = [];
        const drizSteps = 44;
        for (let i = 0; i < drizSteps; i++) {
            const az = (i / drizSteps) * Math.PI * 2;
            const a = Math.PI * 0.5 + Math.sin(az * 7) * 0.78;
            const surf = evalGlazePoint(az, a, 0.0028 * S);
            drizPts.push(surf.pos);
        }
        const drizGeo = makeTaperedTube(drizPts, 0.0042 * S, drizSteps, 6, { closed: true });
        animGroup.add(markNamedPart(makeMesh('donut_glaze_drizzle', drizGeo, matDrizzle)));
        drizGeo.dispose();

        const starRaw = new THREE.OctahedronGeometry(0.0095 * S, 0);
        const starGeo = bakeConvexEdgeHighlight(makeFaceted(starRaw));
        for (let i = 0; i < 6; i++) {
            const az = (i / 6) * Math.PI * 2 + 0.25;
            const distGarnish = Math.abs(Math.atan2(Math.sin(az - L.azGarnish), Math.cos(az - L.azGarnish)));
            const useAz = (hasPlateAndGarnish && distGarnish < 0.34) ? az + 0.45 : az;
            const a = Math.PI * 0.5 + ((i % 2 === 0) ? 0.32 : -0.32);
            const surf = evalGlazePoint(useAz, a, 0.003 * S);
            const starMesh = makeMesh(`donut_sugar_star_${i + 1}`, starGeo, matStarGlow);
            starMesh.position.set(surf.pos[0], surf.pos[1], surf.pos[2]);
            starMesh.scale.set(1.0, 0.65, 1.0);
            starMesh.rotation.y = rand() * Math.PI;
            animGroup.add(starMesh);
        }
        starGeo.dispose();
    }

    // 6. Optional Ceramic Bakery Plate, Asymmetric Cream-Berry Rosette & Bakery Pick Seal
    if (hasPlateAndGarnish) {
        const plateGeo = makeLatheProfile([
            [0, 0],
            [L.rPlate * 0.68, 0],
            [L.rPlate * 0.74, 0.006 * S],
            [L.rPlate * 0.96, L.plateRimH * 0.78],
            [L.rPlate, L.plateRimH],
            [L.rPlate * 0.94, L.plateRimH + 0.003 * S],
            [L.rPlate * 0.72, L.plateFloorY],
            [0, L.plateFloorY]
        ], radialSegs);
        animGroup.add(markNamedPart(makeMesh('bakery_plate_body', plateGeo, matPlate)));
        plateGeo.dispose();

        const goldRimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rPlate * 0.955, L.plateRimH - 0.002 * S],
            [L.rPlate + 0.004 * S, L.plateRimH],
            [L.rPlate + 0.003 * S, L.plateRimH + 0.005 * S],
            [L.rPlate * 0.945, L.plateRimH + 0.005 * S]
        ], radialSegs));
        animGroup.add(makeMesh('bakery_plate_gold_rim', goldRimGeo, matGold));
        goldRimGeo.dispose();

        // Whipped cream rosette + fresh berry + wafer stick on asymmetric shoulder
        const gSurf = evalGlazePoint(L.azGarnish, Math.PI * 0.5, -0.004 * S);
        const gx = gSurf.pos[0], gy = gSurf.pos[1], gz = gSurf.pos[2];

        const creamGeo = makeLatheProfile([
            [0, 0],
            [0.036 * S, 0],
            [0.040 * S, 0.012 * S],
            [0.028 * S, 0.022 * S],
            [0.030 * S, 0.032 * S],
            [0.016 * S, 0.044 * S],
            [0.004 * S, 0.056 * S],
            [0, 0.058 * S]
        ], 14);
        const creamMesh = markNamedPart(makeMesh('garnish_cream_swirl', creamGeo, matCream));
        creamMesh.position.set(gx, gy, gz);
        animGroup.add(creamMesh);
        creamGeo.dispose();

        const berryGeo = makeSmoothBlob(0.024 * S, { wSeg: 14, hSeg: 10, amp: 0.05, scaleX: 0.95, scaleY: 1.24, scaleZ: 0.95, seed: 7 });
        const berryMesh = markNamedPart(makeMesh('garnish_berry_body', berryGeo, matBerry));
        berryMesh.position.set(gx + 0.006 * S, gy + 0.048 * S, gz + 0.004 * S);
        berryMesh.rotation.set(0.18, 0.35, -0.22);
        animGroup.add(berryMesh);
        berryGeo.dispose();

        const calyxGeo = makeRoundedBox(0.022 * S, 0.004 * S, 0.010 * S, 0.0018 * S, 1, 2.2);
        for (let k = 0; k < 3; k++) {
            const leaf = makeMesh(`garnish_berry_leaf_${k + 1}`, calyxGeo, matLeaf);
            leaf.position.set(gx + 0.011 * S, gy + 0.072 * S, gz + 0.008 * S);
            leaf.rotation.set(0.18, k * (Math.PI / 3), -0.22);
            animGroup.add(leaf);
        }
        calyxGeo.dispose();

        const waferGeo = makeLatheProfile([
            [0, 0], [0.0085 * S, 0], [0.0085 * S, 0.095 * S], [0, 0.095 * S]
        ], 10);
        const waferMesh = markNamedPart(makeMesh('garnish_wafer_stick', waferGeo, matWafer));
        waferMesh.position.set(gx - 0.014 * S, gy + 0.014 * S, gz - 0.010 * S);
        waferMesh.rotation.set(-0.28, 0.25, 0.42);
        animGroup.add(waferMesh);
        waferGeo.dispose();

        // Bakery paper pick & circular seal medallion facing +Z
        const pSurf = evalGlazePoint(L.azPick, Math.PI * 0.5, -0.008 * S);
        const px = pSurf.pos[0], py = pSurf.pos[1], pz = pSurf.pos[2];

        const pickShaftGeo = makeLatheProfile([
            [0, 0], [0.0035 * S, 0], [0.0035 * S, 0.068 * S], [0, 0.068 * S]
        ], 8);
        const pickShaft = makeMesh('bakery_pick_shaft', pickShaftGeo, matPickWood);
        pickShaft.position.set(px, py, pz);
        animGroup.add(pickShaft);
        pickShaftGeo.dispose();

        const medGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, -0.004 * S], [0.032 * S, -0.004 * S], [0.034 * S, 0], [0.032 * S, 0.004 * S], [0, 0.004 * S]
        ], 18));
        medGeo.rotateX(Math.PI * 0.5);
        const medMesh = markNamedPart(makeMesh('bakery_pick_medallion', medGeo, matCream));
        medMesh.position.set(px, py + 0.088 * S, pz);
        animGroup.add(medMesh);
        medGeo.dispose();

        mountSurfaceDecal('bakery_pick_seal_decal', medMesh, matBakerySeal, [0.056 * S, 0.056 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0035
        });
    }

    addSocket('pickup_center', animGroup, [0, L.yCenter, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_donut_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}