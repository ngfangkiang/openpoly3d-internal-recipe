// Asset: pie_slice | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Archetype: loot_pickup (culinary_food) | Rig: handheld_showcase | Style: vinyl_chibi
// Procedural lattice pie wedge with crimped crust, fruit chunks, cream swirl, bakery flag & ceramic plate

export const meta = {
    id: 'pie_slice',
    name: 'Artisan Pie Slice',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.28, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['pie', 'dessert', 'bakery', 'food', 'pastry', 'cozy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        flavor: { type: 'select', group: 'style', default: 'apple', options: ['apple', 'cherry', 'blueberry', 'pumpkin'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        sliceAngle: { type: 'number', group: 'proportion', default: 58, min: 44, max: 76, step: 4 },
        hasGarnish: { type: 'boolean', group: 'structure', default: true },
        hasPlateAndFork: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Warm Apple Lattice',
            values: { flavor: 'apple', accentColor: '', sliceAngle: 58, hasGarnish: true, hasPlateAndFork: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Bite-Sized Berry Wedge',
            values: { flavor: 'blueberry', accentColor: '', sliceAngle: 44, hasGarnish: false, hasPlateAndFork: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Jumbo Cherry Royale',
            values: { flavor: 'cherry', accentColor: '', sliceAngle: 76, hasGarnish: true, hasPlateAndFork: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Candlelit Pumpkin Spice',
            values: { flavor: 'pumpkin', accentColor: '#FF9E2C', sliceAngle: 62, hasGarnish: true, hasPlateAndFork: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Rustic Bare Slice',
            values: { flavor: 'cherry', accentColor: '', sliceAngle: 64, hasGarnish: true, hasPlateAndFork: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['glazed_donut', 'layered_strawberry_cake', 'artisan_croissant', 'cozy_coffee_mug'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        inferPropVfxRoleProfile, makeMat, makeMesh, makeGroup,
        makeLatheProfile, makeBeveledExtrude, makeTaperedTube, makeRoundedBox, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal, bakeConvexEdgeHighlight, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const flavor = pick(options.flavor, ['apple', 'cherry', 'blueberry', 'pumpkin'], 'apple');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const sliceAngle = clamp(options.sliceAngle, 44, 76, 58);
    const hasGarnish = options.hasGarnish !== undefined ? Boolean(options.hasGarnish) : true;
    const hasPlateAndFork = options.hasPlateAndFork !== undefined ? Boolean(options.hasPlateAndFork) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ flavor, accentColor, sliceAngle, hasGarnish, hasPlateAndFork, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags
    });

    const PALETTES = {
        apple: {
            crust: '#D99B52',
            crustBaked: '#B87634',
            filling: '#C96A24',
            chunk: '#E8A849',
            berry: '#D93B3B',
            rim: '#C94B3B',
            glow: '#FF9E2C'
        },
        cherry: {
            crust: '#D4944C',
            crustBaked: '#AD6B2B',
            filling: '#9E1B32',
            chunk: '#C92A42',
            berry: '#B8142C',
            rim: '#B8334A',
            glow: '#FF4B6E'
        },
        blueberry: {
            crust: '#DC9F58',
            crustBaked: '#B67736',
            filling: '#3A326E',
            chunk: '#524899',
            berry: '#342E66',
            rim: '#4A6BB5',
            glow: '#6C8CFF'
        },
        pumpkin: {
            crust: '#CF8F46',
            crustBaked: '#A86726',
            filling: '#D4621A',
            chunk: '#E67E22',
            berry: '#B54814',
            rim: '#D97B29',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[flavor] || PALETTES.apple;
    const rimHex = resolveHex(accentColor, pal.rim);
    const glowHex = resolveHex(accentColor, pal.glow);

    const halfA = (sliceAngle * Math.PI) / 360;
    const pieLen = 0.255 * S;
    const pieShiftX = hasPlateAndFork ? -0.032 * S : 0;
    const pieRightMaxX = pieShiftX + pieLen * Math.sin(halfA);
    const forkX = Math.max(pieRightMaxX + 0.036 * S, 0.132 * S);
    const rPlate = Math.max(0.235 * S, forkX + 0.075 * S);
    const plateH = 0.026 * S;
    const plateFloorY = 0.014 * S;
    const pieBaseY = hasPlateAndFork ? (plateFloorY - 0.002 * S) : 0;
    const crustThick = 0.020 * S;
    const fillH = 0.068 * S;
    const fillBaseY = pieBaseY + crustThick * 0.78;
    const pieTopY = fillBaseY + fillH;

    const L = strictLayout({
        S,
        halfA,
        pieLen,
        pieShiftX,
        forkX,
        rPlate,
        plateH,
        plateFloorY,
        pieBaseY,
        crustThick,
        fillH,
        fillBaseY,
        pieTopY,
        zApex: pieLen * 0.54,
        backWallThick: 0.024 * S,
        rCream: 0.044 * S,
        creamH: 0.054 * S,
        rBerry: 0.017 * S
    });

    const matCrust = makeMat('mat_pie_crust', 'organic_skin', {
        color: pal.crust, roughness: 0.78, metalness: 0.02, aoMode: 'warm', microKind: 'cork', normalScale: 0.35
    });
    const matCrustBaked = makeMat('mat_pie_crust_baked', 'organic_skin', {
        color: pal.crustBaked, roughness: 0.72, metalness: 0.02, aoMode: 'warm', microKind: 'cork', normalScale: 0.40
    });
    const matFilling = makeMat('mat_pie_filling', 'primary_surface', {
        color: pal.filling, roughness: 0.16, metalness: 0.04, clearcoat: 0.72, clearcoatRoughness: 0.12, aoMode: 'warm'
    });
    const matChunk = makeMat('mat_pie_chunk', 'primary_surface', {
        color: pal.chunk, roughness: 0.22, metalness: 0.03, clearcoat: 0.55, clearcoatRoughness: 0.18, aoMode: 'warm'
    });
    const matCream = makeMat('mat_pie_cream', 'secondary_trim', {
        color: '#FFF7EA', roughness: 0.36, metalness: 0.02, aoMode: 'warm'
    });
    const matBerry = makeMat('mat_pie_berry', 'emissive_core', {
        color: pal.berry, roughness: 0.12, metalness: 0.06, clearcoat: 0.80, clearcoatRoughness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.65 : 0.0,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });
    const matMint = makeMat('mat_pie_mint', 'cloth_accent', {
        color: '#469A4A', roughness: 0.62, metalness: 0.02, aoMode: 'warm'
    });
    const matPlate = makeMat('mat_pie_plate', 'secondary_trim', {
        color: '#F7F2E8', roughness: 0.16, metalness: 0.04, clearcoat: 0.68, clearcoatRoughness: 0.10, aoMode: 'warm'
    });
    const matPlateRim = makeMat('mat_pie_plate_rim', 'emissive_core', {
        color: rimHex, roughness: 0.22, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.50 : 0.0,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.50, nightUseAccent: true
    });
    const matFork = makeMat('mat_pie_fork', 'metal_hardware', {
        color: '#C8D2DC', roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90
    });
    const matWood = makeMat('mat_pie_skewer', 'wood_natural', {
        color: '#B88954', roughness: 0.74, metalness: 0.02
    });
    const matFlagCard = makeMat('mat_pie_flag_card', 'cloth_accent', {
        color: '#FFF4DC', roughness: 0.80, metalness: 0.01, aoMode: 'warm'
    });

    const decalFlag = makeCanvasDecal('decal_bakery_flag', (ctx, w, h) => {
        ctx.fillStyle = '#FFF4DC';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = rimHex;
        ctx.lineWidth = 8;
        ctx.strokeRect(10, 10, w - 20, h - 20);
        ctx.fillStyle = '#5A341C';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FRESH PIE', w * 0.5, h * 0.46, w - 42);
        ctx.fillStyle = rimHex;
        ctx.font = 'bold 18px sans-serif';
        ctx.fillText('BAKERY NO. 1', w * 0.5, h * 0.76, w - 48);
    }, { width: 256, height: 128, roughness: 0.75, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.flavor] || PALETTES.apple;
        const rColor = rHex(applied.accentColor, p.rim);
        const gColor = rHex(applied.accentColor, p.glow);
        if (matByName.mat_pie_crust) matByName.mat_pie_crust.color.set(p.crust);
        if (matByName.mat_pie_crust_baked) matByName.mat_pie_crust_baked.color.set(p.crustBaked);
        if (matByName.mat_pie_filling) matByName.mat_pie_filling.color.set(p.filling);
        if (matByName.mat_pie_chunk) matByName.mat_pie_chunk.color.set(p.chunk);
        if (matByName.mat_pie_berry) {
            matByName.mat_pie_berry.color.set(p.berry);
            setDayEmissive(matByName.mat_pie_berry, '#000000', 0.0);
            setNightEmissive(matByName.mat_pie_berry, gColor, 0.65);
        }
        if (matByName.mat_pie_plate_rim) {
            matByName.mat_pie_plate_rim.color.set(rColor);
            setDayEmissive(matByName.mat_pie_plate_rim, '#000000', 0.0);
            setNightEmissive(matByName.mat_pie_plate_rim, gColor, 0.50);
        }
    });

    const wedgeToXZ = (r, theta) => [L.pieShiftX + r * Math.sin(theta), L.zApex - r * Math.cos(theta)];

    const buildWedgePts2D = (rMax, insetTip, angleShrink) => {
        const aEff = Math.max(0.18, L.halfA - angleShrink);
        const pts = [[0, -(L.zApex - insetTip)]];
        const segs = 10;
        for (let i = 0; i <= segs; i++) {
            const th = -aEff + (i / segs) * (2 * aEff);
            pts.push([rMax * Math.sin(th), -(L.zApex - rMax * Math.cos(th))]);
        }
        return pts;
    };

    const pieGroup = makeGroup('pie_wedge_assembly');
    animGroup.add(pieGroup);

    // 1. Bottom pastry crust
    const botCrustGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        buildWedgePts2D(L.pieLen, 0.010 * S, 0), L.crustThick, 0.004 * S,
        { axis: 'z', cornerRadius: 0.006 * S, bevelSegments: 2 }
    ));
    const botCrustMesh = markNamedPart(makeMesh('pie_bottom_crust', botCrustGeo, matCrust));
    botCrustMesh.rotation.x = -Math.PI * 0.5;
    botCrustMesh.position.set(L.pieShiftX, L.pieBaseY + L.crustThick * 0.5 + 0.004 * S, 0);
    pieGroup.add(botCrustMesh);
    botCrustGeo.dispose();

    // 2. Curved back crust wall (watertight arc band)
    const backWallPts = [];
    const rOuterWall = L.pieLen + 0.004 * S;
    const rInnerWall = L.pieLen - L.backWallThick;
    const wallSegs = 10;
    for (let i = 0; i <= wallSegs; i++) {
        const th = -L.halfA + (i / wallSegs) * (2 * L.halfA);
        backWallPts.push([rOuterWall * Math.sin(th), -(L.zApex - rOuterWall * Math.cos(th))]);
    }
    for (let i = wallSegs; i >= 0; i--) {
        const th = -L.halfA + (i / wallSegs) * (2 * L.halfA);
        backWallPts.push([rInnerWall * Math.sin(th), -(L.zApex - rInnerWall * Math.cos(th))]);
    }
    const backWallH = L.crustThick + L.fillH + 0.008 * S;
    const backWallGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(
        backWallPts, backWallH, 0.004 * S, { axis: 'z', cornerRadius: 0.004 * S, bevelSegments: 2 }
    ));
    const backWallMesh = markNamedPart(makeMesh('pie_back_crust_wall', backWallGeo, matCrustBaked));
    backWallMesh.rotation.x = -Math.PI * 0.5;
    backWallMesh.position.set(L.pieShiftX, L.pieBaseY + backWallH * 0.5 + 0.004 * S, 0);
    pieGroup.add(backWallMesh);
    backWallGeo.dispose();

    // 3. Hand-crimped fluted back rim scallops (7 pillowy ridges)
    const crimpCount = 7;
    const rCrimp = L.pieLen - L.backWallThick * 0.44;
    for (let i = 0; i < crimpCount; i++) {
        const u = (i + 0.5) / crimpCount;
        const th = -L.halfA * 0.90 + u * (L.halfA * 1.80);
        const [cx, cz] = wedgeToXZ(rCrimp, th);
        const crimpGeo = makeSmoothBlob(0.017 * S, {
            wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.15, scaleY: 0.78, scaleZ: 1.35, seed: 101 + i * 7
        });
        const crimp = makeMesh(`pie_crimped_rim_${i + 1}`, crimpGeo, i % 2 === 0 ? matCrust : matCrustBaked);
        crimp.position.set(cx, L.pieTopY + 0.013 * S, cz);
        crimp.rotation.set(
            (i % 2 === 0 ? 0.16 : -0.14) + (rand() - 0.5) * 0.05,
            -th + (i % 2 === 0 ? 0.22 : -0.22),
            (rand() - 0.5) * 0.08
        );
        pieGroup.add(crimp);
        crimpGeo.dispose();
    }

    // 4. Glossy fruit filling wedge (inset cleanly from back wall & crust edges)
    const fillGeo = makeBeveledExtrude(
        buildWedgePts2D(rInnerWall + 0.003 * S, 0.018 * S, 0.024), L.fillH, 0.005 * S,
        { axis: 'z', cornerRadius: 0.005 * S, bevelSegments: 2 }
    );
    const fillMesh = markNamedPart(makeMesh('pie_filling_core', fillGeo, matFilling));
    fillMesh.rotation.x = -Math.PI * 0.5;
    fillMesh.position.set(L.pieShiftX, L.fillBaseY + L.fillH * 0.5, 0);
    pieGroup.add(fillMesh);
    fillGeo.dispose();

    // 5. Exposed caramelized fruit chunks along both cut faces (6 organic chunks)
    const chunkDefs = [
        [0.32, -1, 0.34, 1.05],
        [0.54, -1, 0.62, 1.18],
        [0.74, -1, 0.38, 0.96],
        [0.36, 1, 0.58, 1.02],
        [0.58, 1, 0.32, 1.15],
        [0.76, 1, 0.64, 0.94]
    ];
    for (let i = 0; i < chunkDefs.length; i++) {
        const [rFrac, sideSgn, hFrac, sc] = chunkDefs[i];
        const rPos = rInnerWall * rFrac;
        const thPos = sideSgn * (L.halfA - 0.032);
        const [fx, fz] = wedgeToXZ(rPos, thPos);
        const chunkGeo = makeSmoothBlob(0.015 * S * sc, {
            wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 0.92, scaleY: 0.72, scaleZ: 1.25, seed: 210 + i * 13
        });
        const chunk = makeMesh(`pie_filling_chunk_${i + 1}`, chunkGeo, matChunk);
        chunk.position.set(fx, L.fillBaseY + L.fillH * hFrac, fz);
        chunk.rotation.set((rand() - 0.5) * 0.3, -thPos, (rand() - 0.5) * 0.25);
        pieGroup.add(chunk);
        chunkGeo.dispose();
    }

    // 6. Woven lattice top crust (4 transverse + 4 longitudinal strips with vertical weave clearance)
    const latAFracs = [0.28, 0.46, 0.64, 0.82];
    for (let i = 0; i < latAFracs.length; i++) {
        const rPos = rInnerWall * latAFracs[i];
        const pts = [];
        for (let k = 0; k <= 6; k++) {
            const u = k / 6;
            const th = -L.halfA * 0.90 + u * (L.halfA * 1.80);
            const [px, pz] = wedgeToXZ(rPos, th);
            const archY = Math.sin(u * Math.PI) * 0.005 * S;
            pts.push([px, L.pieTopY + 0.004 * S + archY, pz]);
        }
        const stripGeo = makeTaperedTube(pts, 0.011 * S, 8, 6, { profile: 'strap', aspect: 0.36, normalHint: [0, 1, 0] });
        pieGroup.add(makeMesh(`pie_lattice_strip_a_${i + 1}`, stripGeo, matCrust));
        stripGeo.dispose();
    }

    const latBFracs = [-0.62, -0.22, 0.22, 0.62];
    for (let i = 0; i < latBFracs.length; i++) {
        const th = L.halfA * latBFracs[i];
        const rStart = 0.042 * S + Math.abs(latBFracs[i]) * 0.040 * S;
        const rEnd = rInnerWall + 0.008 * S;
        const pts = [];
        for (let k = 0; k <= 6; k++) {
            const u = k / 6;
            const rPos = rStart + u * (rEnd - rStart);
            const [px, pz] = wedgeToXZ(rPos, th);
            const weaveY = Math.sin(u * Math.PI) * 0.004 * S;
            pts.push([px, L.pieTopY + 0.010 * S + weaveY, pz]);
        }
        const stripGeo = makeTaperedTube(pts, 0.0105 * S, 8, 6, { profile: 'strap', aspect: 0.36, normalHint: [0, 1, 0] });
        pieGroup.add(makeMesh(`pie_lattice_strip_b_${i + 1}`, stripGeo, matCrustBaked));
        stripGeo.dispose();
    }

    // 7. Baked streusel sugar crumbs scattered on lattice crust (4 micro-accents)
    const crumbDefs = [
        [0.36, -0.35], [0.52, 0.42], [0.72, -0.48], [0.78, 0.30]
    ];
    for (let i = 0; i < crumbDefs.length; i++) {
        const [rFrac, thFrac] = crumbDefs[i];
        const [cx, cz] = wedgeToXZ(rInnerWall * rFrac, L.halfA * thFrac);
        const crumbGeo = makeSmoothBlob(0.0075 * S, {
            wSeg: 6, hSeg: 5, amp: 0.16, scaleX: 1.1, scaleY: 0.75, scaleZ: 1.0, seed: 330 + i * 9
        });
        const crumb = makeMesh(`pie_sugar_crumb_${i + 1}`, crumbGeo, matCrust);
        crumb.position.set(cx, L.pieTopY + 0.014 * S, cz);
        pieGroup.add(crumb);
        crumbGeo.dispose();
    }

    // 8. Optional Garnish: Piped whipped cream rosette, glossy berry, mint leaves & bakery flag
    if (hasGarnish) {
        const garnishGroup = makeGroup('pie_garnish_assembly');
        const [gx, gz] = wedgeToXZ(L.pieLen * 0.56, -L.halfA * 0.08);
        garnishGroup.position.set(gx, L.pieTopY + 0.008 * S, gz);
        animGroup.add(garnishGroup);

        const creamGeo = makeLatheProfile([
            [0, 0],
            [L.rCream * 0.95, 0],
            [L.rCream, L.creamH * 0.18],
            [L.rCream * 0.80, L.creamH * 0.44],
            [L.rCream * 0.52, L.creamH * 0.72],
            [L.rCream * 0.22, L.creamH * 0.90],
            [0.004 * S, L.creamH],
            [0, L.creamH]
        ], 16);
        garnishGroup.add(markNamedPart(makeMesh('pie_whipped_cream', creamGeo, matCream)));
        creamGeo.dispose();

        for (let i = 0; i < 6; i++) {
            const baseA = (i / 6) * Math.PI * 2;
            const ribPts = [];
            for (let k = 0; k <= 5; k++) {
                const u = k / 5;
                const a = baseA + u * 1.15;
                const rr = L.rCream * (1.0 - u * 0.82);
                const yy = u * L.creamH * 0.92;
                ribPts.push([Math.cos(a) * rr, yy, Math.sin(a) * rr]);
            }
            const fluteGeo = makeTaperedTube(ribPts, [0.009 * S, 0.007 * S, 0.003 * S], 8, 6);
            garnishGroup.add(makeMesh(`pie_cream_flute_${i + 1}`, fluteGeo, matCream));
            fluteGeo.dispose();
        }

        const berryGeo = makeSmoothBlob(L.rBerry, {
            wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 1.04, scaleY: 0.94, scaleZ: 1.04, seed: 412
        });
        const berry = markNamedPart(makeMesh('pie_garnish_berry', berryGeo, matBerry));
        berry.position.set(0.010 * S, L.creamH * 0.84, 0.008 * S);
        garnishGroup.add(berry);
        berryGeo.dispose();

        const stemGeo = makeTaperedTube([
            [0.010 * S, L.creamH * 0.84 + L.rBerry * 0.7, 0.008 * S],
            [0.014 * S, L.creamH * 0.84 + L.rBerry * 1.65, 0.004 * S],
            [0.022 * S, L.creamH * 0.84 + L.rBerry * 2.15, -0.002 * S]
        ], [0.0024 * S, 0.0018 * S, 0.0012 * S], 6, 5);
        garnishGroup.add(makeMesh('pie_berry_stem', stemGeo, matMint));
        stemGeo.dispose();

        const leafPts = [
            [0, 0], [0.012 * S, 0.008 * S], [0.014 * S, 0.024 * S],
            [0, 0.040 * S], [-0.014 * S, 0.024 * S], [-0.012 * S, 0.008 * S]
        ];
        const leafGeo = makeBeveledExtrude(leafPts, 0.003 * S, 0.001 * S, { axis: 'z', bevelSegments: 1 });
        for (const [idx, yaw, pitch] of [[1, 0.65, -0.95], [2, -0.78, -0.88]]) {
            const leaf = makeMesh(`pie_mint_leaf_${idx}`, leafGeo, matMint);
            leaf.position.set((idx === 1 ? -0.024 : 0.026) * S, 0.012 * S, 0.016 * S);
            leaf.rotation.set(pitch, yaw, (rand() - 0.5) * 0.14);
            garnishGroup.add(leaf);
        }
        leafGeo.dispose();

        // Vintage bakery flag pick tucked behind the cream swirl
        const flagX = -0.028 * S;
        const flagZ = -0.036 * S;
        const skewerH = 0.098 * S;
        const skewerGeo = makeTaperedTube([
            [flagX, -0.018 * S, flagZ],
            [flagX, skewerH, flagZ]
        ], 0.0026 * S, 6, 6);
        garnishGroup.add(makeMesh('pie_flag_skewer', skewerGeo, matWood));
        skewerGeo.dispose();

        const flagCardGeo = makeRoundedBox(0.068 * S, 0.036 * S, 0.005 * S, 0.002 * S, 1, 2.4);
        const flagCard = markNamedPart(makeMesh('pie_bakery_flag', flagCardGeo, matFlagCard));
        flagCard.position.set(flagX + 0.028 * S, skewerH - 0.018 * S, flagZ);
        garnishGroup.add(flagCard);
        flagCardGeo.dispose();

        mountSurfaceDecal('pie_flag_label', flagCard, decalFlag, [0.062 * S, 0.031 * S], {
            face: '+z',
            surfaceOffset: 0.0045,
            parent: garnishGroup
        });
    }

    // 9. Optional Ceramic Dessert Plate & Brushed Metal Dessert Fork
    if (hasPlateAndFork) {
        const plateGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [0, 0],
            [L.rPlate * 0.62, 0],
            [L.rPlate * 0.68, 0.007 * S],
            [L.rPlate * 0.88, 0.014 * S],
            [L.rPlate, L.plateH],
            [L.rPlate * 0.96, L.plateH + 0.004 * S],
            [L.rPlate * 0.82, L.plateFloorY + 0.005 * S],
            [L.rPlate * 0.64, L.plateFloorY],
            [0, L.plateFloorY]
        ], 24));
        animGroup.add(markNamedPart(makeMesh('pie_ceramic_plate', plateGeo, matPlate)));
        plateGeo.dispose();

        const rimGeo = makeLatheProfile([
            [L.rPlate * 0.90, L.plateH - 0.002 * S],
            [L.rPlate * 0.985, L.plateH + 0.005 * S],
            [L.rPlate * 0.955, L.plateH + 0.007 * S],
            [L.rPlate * 0.885, L.plateH]
        ], 24);
        animGroup.add(makeMesh('pie_plate_rim_band', rimGeo, matPlateRim));
        rimGeo.dispose();

        const forkGroup = makeGroup('pie_dessert_fork');
        forkGroup.position.set(L.forkX, L.plateFloorY + 0.008 * S, 0.008 * S);
        forkGroup.rotation.y = -0.14;
        animGroup.add(forkGroup);

        const handleGeo = makeTaperedTube([
            [0, 0.002 * S, -0.092 * S],
            [0, 0.001 * S, -0.036 * S],
            [0, 0.003 * S, 0.012 * S]
        ], [0.009 * S, 0.006 * S, 0.005 * S], 8, 6, { profile: 'strap', aspect: 0.42, normalHint: [0, 1, 0] });
        forkGroup.add(markNamedPart(makeMesh('pie_fork_handle', handleGeo, matFork)));
        handleGeo.dispose();

        const forkHeadGeo = makeRoundedBox(0.024 * S, 0.0045 * S, 0.020 * S, 0.002 * S, 1, 2.4);
        const forkHead = makeMesh('pie_fork_shoulder', forkHeadGeo, matFork);
        forkHead.position.set(0, 0.003 * S, 0.022 * S);
        forkGroup.add(forkHead);
        forkHeadGeo.dispose();

        for (let t = -1; t <= 1; t++) {
            const tx = t * 0.0082 * S;
            const tineGeo = makeTaperedTube([
                [tx, 0.003 * S, 0.028 * S],
                [tx, 0.004 * S, 0.056 * S],
                [tx, 0.007 * S, 0.082 * S]
            ], [0.0024 * S, 0.0020 * S, 0.0010 * S], 6, 5);
            forkGroup.add(makeMesh(`pie_fork_tine_${t + 2}`, tineGeo, matFork));
            tineGeo.dispose();
        }
    }

    addSocket('pickup_center', animGroup, [L.pieShiftX, L.pieTopY * 0.65, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_pie_slice_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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