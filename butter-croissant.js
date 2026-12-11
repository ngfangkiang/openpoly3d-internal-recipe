// Asset: butter_croissant | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Sculpted flaky French butter croissant with laminated folds, glossy glaze & optional café platter.

export const meta = {
    id: 'butter_croissant',
    name: 'French Butter Croissant',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.26, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food', 'bakery_pastry'],
    sceneTags: ['croissant', 'pastry', 'bakery', 'food', 'breakfast', 'french', 'culinary', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        bakeStyle: { type: 'select', group: 'style', default: 'golden_butter', options: ['golden_butter', 'chocolate_drizzle', 'matcha_glaze'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        crescentCurl: { type: 'number', group: 'proportion', default: 0.65, min: 0.35, max: 0.95, step: 0.10 },
        layerCount: { type: 'number', group: 'structure', default: 5, min: 3, max: 7, step: 2 },
        hasPlatterAndGarnish: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Café Butter Croissant', values: { bakeStyle: 'golden_butter', accentColor: '', crescentCurl: 0.65, layerCount: 5, hasPlatterAndGarnish: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Petite Bakery Roll', values: { bakeStyle: 'golden_butter', accentColor: '', crescentCurl: 0.45, layerCount: 3, hasPlatterAndGarnish: false, nightMode: false, scale: 0.80 } },
        grand_max: { label: 'Grand Pain au Chocolat Platter', values: { bakeStyle: 'chocolate_drizzle', accentColor: '', crescentCurl: 0.85, layerCount: 7, hasPlatterAndGarnish: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Candlelit Matcha Bistro', values: { bakeStyle: 'matcha_glaze', accentColor: '#FF9E2C', crescentCurl: 0.75, layerCount: 5, hasPlatterAndGarnish: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Curved Berry-Glaze Crescent', values: { bakeStyle: 'chocolate_drizzle', accentColor: '#C93B4B', crescentCurl: 0.90, layerCount: 7, hasPlatterAndGarnish: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['cafe_latte_cup', 'artisan_sourdough_loaf', 'glazed_berry_tart', 'french_macaron_box'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout, lodSeg,
        inferPropVfxRoleProfile, makeMat, makeMesh, makeGroup,
        makeLatheProfile, makeLoftSurface, makeTaperedTube, makeRoundedBox,
        makeSmoothBlob, makeCurvedPatch, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const bakeStyle = pick(options.bakeStyle, ['golden_butter', 'chocolate_drizzle', 'matcha_glaze'], 'golden_butter');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const crescentCurl = clamp(options.crescentCurl, 0.35, 0.95, 0.65);
    const layerCount = clampInt(options.layerCount, 3, 7, 5);
    const hasPlatterAndGarnish = options.hasPlatterAndGarnish !== undefined ? Boolean(options.hasPlatterAndGarnish) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ bakeStyle, accentColor, crescentCurl, layerCount, hasPlatterAndGarnish, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        golden_butter: {
            crust: '#C97B2B', crustTip: '#9D5318', crumb: '#F4D8A4',
            glaze: '#E69B30', jam: '#B8293D', butter: '#F9E69E',
            topping: '#F1DFC0', tagBg: '#FFF6E5', tagInk: '#6E4726', nightGlow: '#FF9E2C'
        },
        chocolate_drizzle: {
            crust: '#BD6E24', crustTip: '#8A4414', crumb: '#F0CFA0',
            glaze: '#3A1F14', jam: '#9E2338', butter: '#F8E398',
            topping: '#EBD3B0', tagBg: '#FFF4E2', tagInk: '#4A2616', nightGlow: '#FF8C3B'
        },
        matcha_glaze: {
            crust: '#C57D30', crustTip: '#96541C', crumb: '#F4DCA9',
            glaze: '#5B8A3C', jam: '#C93B4B', butter: '#FAF0B8',
            topping: '#98B858', tagBg: '#F4F9EE', tagInk: '#355422', nightGlow: '#FFC14D'
        }
    };
    const pal = PALETTES[bakeStyle] || PALETTES.golden_butter;
    const glazeHex = resolveHex(accentColor, pal.glaze);
    const jamHex = resolveHex(accentColor, pal.jam);
    const nightHex = resolveHex(accentColor, pal.nightGlow);

    const plateFloorY = 0.022 * S;
    const plateRimY = 0.044 * S;
    const L = strictLayout({
        S,
        layerCount,
        crescentCurl,
        halfSpan: 0.192 * S,
        curlDepth: (0.046 + 0.092 * crescentCurl) * S,
        coreH: 0.118 * S,
        coreD: 0.132 * S,
        rPlate: 0.256 * S,
        plateFloorY,
        plateRimY,
        pastryBaseY: hasPlatterAndGarnish ? plateFloorY - 0.004 * S : 0,
        pastryShiftZ: hasPlatterAndGarnish ? -0.032 * S : 0,
        rRamekin: 0.042 * S,
        ramekinH: 0.034 * S,
        butterW: 0.052 * S,
        butterH: 0.022 * S,
        butterD: 0.038 * S
    });

    const matCrust = makeMat('mat_croissant_crust', 'organic_skin', {
        color: pal.crust, roughness: 0.62, metalness: 0.0,
        aoMode: 'warm', microKind: 'leather', normalScale: 0.35
    });
    const matCrustTip = makeMat('mat_croissant_tip', 'organic_skin', {
        color: pal.crustTip, roughness: 0.56, metalness: 0.0,
        aoMode: 'warm', microKind: 'leather', normalScale: 0.30
    });
    const matCrumb = makeMat('mat_croissant_crumb', 'primary_surface', {
        color: pal.crumb, roughness: 0.86, metalness: 0.0,
        aoMode: 'warm', microKind: 'cork', normalScale: 0.45
    });
    const matGlaze = makeMat('mat_croissant_glaze', 'secondary_trim', {
        color: glazeHex, roughness: 0.14, metalness: 0.04,
        clearcoat: 0.70, clearcoatRoughness: 0.12
    });
    const matTopping = makeMat('mat_croissant_topping', 'wood_natural', {
        color: pal.topping, roughness: 0.72, metalness: 0.0, aoMode: 'warm'
    });
    const matPlate = makeMat('mat_cafe_plate', 'stone_mineral', {
        color: '#FFF8EE', roughness: 0.18, metalness: 0.04,
        clearcoat: 0.55, clearcoatRoughness: 0.15
    });
    const matPlateRim = makeMat('mat_cafe_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matButter = makeMat('mat_normandy_butter', 'organic_skin', {
        color: pal.butter, roughness: 0.34, metalness: 0.0, aoMode: 'warm'
    });
    const matJam = makeMat('mat_berry_jam', 'emissive_core', {
        color: jamHex, roughness: 0.12, metalness: 0.05,
        clearcoat: 0.80, clearcoatRoughness: 0.10,
        emissive: nightHex, emissiveIntensity: nightMode ? 0.85 : 0.0,
        dayEmissive: '#000000', dayEmissiveIntensity: 0.0,
        nightEmissive: nightHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });
    const matMint = makeMat('mat_mint_leaf', 'cloth_accent', {
        color: '#3B8C5A', roughness: 0.58, metalness: 0.0, aoMode: 'warm'
    });

    const tagDecalMat = makeCanvasDecal('mat_bakery_tag_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.tagBg;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 14;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.strokeStyle = pal.tagInk;
        ctx.lineWidth = 4;
        ctx.strokeRect(32, 32, w - 64, h - 64);
        ctx.fillStyle = pal.tagInk;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 54px Georgia, serif';
        ctx.fillText('BOULANGERIE', w * 0.5, h * 0.36, w - 96);
        ctx.fillStyle = '#C97B2B';
        ctx.font = 'bold 34px Georgia, serif';
        ctx.fillText('PUR BEURRE', w * 0.5, h * 0.68, w - 110);
    }, { width: 512, height: 256, roughness: 0.72, metalness: 0.0, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.bakeStyle] || PALETTES.golden_butter;
        const gHex = rHex(applied.accentColor, p.glaze);
        const jHex = rHex(applied.accentColor, p.jam);
        const nHex = rHex(applied.accentColor, p.nightGlow);
        if (matByName.mat_croissant_crust) matByName.mat_croissant_crust.color.set(p.crust);
        if (matByName.mat_croissant_tip) matByName.mat_croissant_tip.color.set(p.crustTip);
        if (matByName.mat_croissant_crumb) matByName.mat_croissant_crumb.color.set(p.crumb);
        if (matByName.mat_croissant_glaze) matByName.mat_croissant_glaze.color.set(gHex);
        if (matByName.mat_croissant_topping) matByName.mat_croissant_topping.color.set(p.topping);
        if (matByName.mat_normandy_butter) matByName.mat_normandy_butter.color.set(p.butter);
        if (matByName.mat_berry_jam) {
            matByName.mat_berry_jam.color.set(jHex);
            setDayEmissive(matByName.mat_berry_jam, '#000000', 0.0);
            setNightEmissive(matByName.mat_berry_jam, nHex, 0.85);
        }
    });

    const evalEnvelope = (u) => Math.pow(Math.max(0.06, 1 - u * u * 0.90), 0.56);
    const evalSpine = (u) => {
        const env = evalEnvelope(u);
        const x = u * L.halfSpan * (1 - 0.14 * L.crescentCurl * u * u);
        const z = L.pastryShiftZ + L.curlDepth * (u * u - 0.45);
        const rY = L.coreH * 0.50 * env;
        const rZ = L.coreD * 0.50 * env;
        const y = L.pastryBaseY + rY * 0.55;
        return { x, y, z, rY, rZ, env };
    };

    const pastryProfile = [];
    const profSeg = 12;
    for (let i = 0; i < profSeg; i++) {
        const a = (i / profSeg) * Math.PI * 2;
        const up = Math.cos(a);
        const fb = Math.sin(a);
        const px = up < 0 ? up * 0.55 : up * (1.0 + 0.06 * Math.cos(a * 2));
        const py = fb * (up < 0 ? 0.92 : 1.0);
        pastryProfile.push([px, py]);
    }

    const pastryGroup = makeGroup('croissant_pastry_group');
    animGroup.add(pastryGroup);

    const corePath = [];
    const coreStations = [];
    const coreCount = 11;
    for (let i = 0; i < coreCount; i++) {
        const t = i / (coreCount - 1);
        const u = t * 2 - 1;
        const sp = evalSpine(u);
        corePath.push([sp.x, sp.y, sp.z]);
        coreStations.push({ t, profile: pastryProfile, scaleX: sp.rY * 0.94, scaleY: sp.rZ * 0.94 });
    }
    const coreGeo = makeLoftSurface(corePath, coreStations, {
        tubularSeg: lodSeg(20, 12), radialSeg: lodSeg(12, 8),
        normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
    });
    pastryGroup.add(markNamedPart(makeMesh('croissant_core_body', coreGeo, matCrust)));
    coreGeo.dispose();

    const midIdx = (L.layerCount - 1) * 0.5;
    const foldSpan = 1.62 / (L.layerCount + 0.45);
    for (let i = 0; i < L.layerCount; i++) {
        const normPos = midIdx > 0 ? (i - midIdx) / midIdx : 0;
        const distCenter = Math.abs(normPos);
        const uCenter = normPos * 0.76;
        const halfU = foldSpan * (0.64 - 0.12 * distCenter);
        const foldPts = [];
        const foldSts = [];
        const swell = 1.14 + 0.10 * (1 - distCenter);
        const samples = 5;
        for (let k = 0; k < samples; k++) {
            const frac = k / (samples - 1);
            const u = Math.max(-0.96, Math.min(0.96, uCenter + (frac * 2 - 1) * halfU));
            const sp = evalSpine(u);
            const dome = Math.sin(frac * Math.PI);
            const mult = 0.84 + (swell - 0.84) * Math.pow(dome, 0.72);
            const tiltY = (rand() - 0.5) * 0.002 * S;
            foldPts.push([sp.x, sp.y + 0.002 * S * dome + tiltY, sp.z]);
            foldSts.push({ t: frac, profile: pastryProfile, scaleX: sp.rY * mult, scaleY: sp.rZ * (mult * 1.03) });
        }
        const foldGeo = makeLoftSurface(foldPts, foldSts, {
            tubularSeg: lodSeg(10, 6), radialSeg: lodSeg(10, 8),
            normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
        });
        const foldMesh = makeMesh(`croissant_fold_${i + 1}`, foldGeo, matCrust);
        foldMesh.rotation.z = (rand() - 0.5) * 0.04;
        pastryGroup.add(markNamedPart(foldMesh));
        foldGeo.dispose();
    }

    const seamCount = L.layerCount + 1;
    for (let i = 0; i < seamCount; i++) {
        const uSeam = -0.82 + (i / (seamCount - 1)) * 1.64;
        const sp = evalSpine(uSeam);
        const archPts = [];
        for (let k = 0; k <= 6; k++) {
            const ang = (-0.42 + (k / 6) * 0.84) * Math.PI;
            const py = sp.y + Math.cos(ang) * sp.rY * 1.04;
            const pz = sp.z + Math.sin(ang) * sp.rZ * 1.05;
            const px = sp.x + Math.sin(ang) * 0.006 * S * (uSeam >= 0 ? 1 : -1);
            archPts.push([px, py, pz]);
        }
        const seamGeo = makeTaperedTube(archPts, [0.004 * S, 0.009 * S, 0.010 * S, 0.009 * S, 0.004 * S], lodSeg(8, 6), 6, {
            profile: 'd_trim', normalHint: [0, 1, 0]
        });
        pastryGroup.add(makeMesh(`croissant_seam_${i + 1}`, seamGeo, matCrumb));
        seamGeo.dispose();
    }

    const centerSp = evalSpine(0);
    const flapGeo = makeCurvedPatch(0.068 * S, 0.056 * S, 0.011 * S, 0.012 * S, 0.010 * S, { segX: 6, segY: 6, oval: 0.75 });
    const flapMesh = makeMesh('croissant_top_flap', flapGeo, matCrustTip);
    flapMesh.position.set(0, centerSp.y + centerSp.rY * 1.15, centerSp.z + 0.014 * S);
    flapMesh.rotation.set(-Math.PI * 0.36, (rand() - 0.5) * 0.08, (rand() - 0.5) * 0.06);
    pastryGroup.add(markNamedPart(flapMesh));
    flapGeo.dispose();

    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const spEnd = evalSpine(sgn * 0.92);
        const tipPts = [];
        for (let k = 0; k <= 4; k++) {
            const f = k / 4;
            const u = sgn * (0.86 + f * 0.16);
            const sp = evalSpine(Math.max(-1, Math.min(1, u)));
            tipPts.push([sp.x + sgn * f * 0.014 * S, sp.y + f * 0.006 * S, sp.z + f * 0.016 * S]);
        }
        const tipGeo = makeTaperedTube(tipPts, [spEnd.rY * 0.85, spEnd.rY * 0.62, spEnd.rY * 0.32], lodSeg(8, 6), 8);
        pastryGroup.add(markNamedPart(makeMesh(`croissant_horn_tip_${side}`, tipGeo, matCrustTip)));
        tipGeo.dispose();
    }

    const ribbonCount = Math.min(5, L.layerCount);
    for (let i = 0; i < ribbonCount; i++) {
        const uRib = ribbonCount === 1 ? 0 : -0.46 + (i / (ribbonCount - 1)) * 0.92;
        const sp = evalSpine(uRib);
        const ribPts = [];
        for (let k = 0; k <= 6; k++) {
            const ang = (-0.34 + (k / 6) * 0.68) * Math.PI;
            const rx = sp.x + (k - 3) * 0.0045 * S;
            const ry = sp.y + Math.cos(ang) * sp.rY * 1.21;
            const rz = sp.z + Math.sin(ang) * sp.rZ * 1.16;
            ribPts.push([rx, ry, rz]);
        }
        const ribGeo = makeTaperedTube(ribPts, [0.003 * S, 0.0065 * S, 0.007 * S, 0.0065 * S, 0.003 * S], lodSeg(10, 6), 6, {
            profile: 'ribbon', aspect: 0.45, normalHint: [0, 1, 0]
        });
        pastryGroup.add(makeMesh(`croissant_glaze_ribbon_${i + 1}`, ribGeo, matGlaze));
        ribGeo.dispose();
    }

    const toppingOffsets = [
        [-0.30, 0.12], [-0.14, -0.16], [0.02, 0.18], [0.18, -0.12], [0.34, 0.10], [-0.04, -0.24]
    ];
    const almondGeo = makeRoundedBox(0.024 * S, 0.005 * S, 0.015 * S, 0.002 * S, 1, 2.4);
    toppingOffsets.forEach(([uOff, angOff], idx) => {
        const sp = evalSpine(uOff);
        const chip = makeMesh(`croissant_almond_slice_${idx + 1}`, almondGeo, matTopping);
        chip.position.set(
            sp.x + (rand() - 0.5) * 0.006 * S,
            sp.y + Math.cos(angOff) * sp.rY * 1.20,
            sp.z + Math.sin(angOff) * sp.rZ * 1.12
        );
        chip.rotation.set(angOff * 0.85, (rand() - 0.5) * 1.8, (rand() - 0.5) * 0.35);
        pastryGroup.add(chip);
    });
    almondGeo.dispose();

    const blisterGeo = makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0.14, scaleX: 1.3, scaleY: 0.42, scaleZ: 1.1, seed: 17 });
    for (const [bi, uB, zSign] of [[1, -0.44, 0.22], [2, 0.40, -0.20]]) {
        const sp = evalSpine(uB);
        const bl = makeMesh(`croissant_crust_blister_${bi}`, blisterGeo, matCrustTip);
        bl.position.set(sp.x, sp.y + sp.rY * 1.02, sp.z + zSign * sp.rZ);
        bl.rotation.set(zSign * 0.45, rand() * 1.5, (rand() - 0.5) * 0.3);
        pastryGroup.add(bl);
    }
    blisterGeo.dispose();

    if (hasPlatterAndGarnish) {
        const plateGeo = makeLatheProfile([
            [0, 0], [L.rPlate * 0.56, 0], [L.rPlate * 0.60, 0.010 * S],
            [L.rPlate * 0.84, 0.018 * S], [L.rPlate, L.plateRimY],
            [L.rPlate * 0.96, L.plateRimY + 0.004 * S], [L.rPlate * 0.78, L.plateFloorY],
            [0, L.plateFloorY]
        ], lodSeg(28, 16));
        animGroup.add(markNamedPart(makeMesh('croissant_cafe_plate', plateGeo, matPlate)));
        plateGeo.dispose();

        const rimGeo = bakeConvexEdgeHighlight(makeLatheProfile([
            [L.rPlate * 0.935, L.plateRimY + 0.001 * S], [L.rPlate * 1.006, L.plateRimY - 0.001 * S],
            [L.rPlate * 1.006, L.plateRimY + 0.005 * S], [L.rPlate * 0.945, L.plateRimY + 0.006 * S]
        ], lodSeg(28, 16)));
        animGroup.add(makeMesh('croissant_plate_rim', rimGeo, matPlateRim));
        rimGeo.dispose();

        const ramX = 0.092 * S;
        const ramZ = 0.102 * S;
        const ramY = L.plateFloorY - 0.003 * S;
        const ramekinGeo = makeLatheProfile([
            [0, ramY], [L.rRamekin * 0.78, ramY], [L.rRamekin, ramY + L.ramekinH],
            [L.rRamekin * 0.86, ramY + L.ramekinH], [L.rRamekin * 0.78, ramY + 0.009 * S],
            [0, ramY + 0.009 * S]
        ], lodSeg(18, 12));
        const ramekinMesh = makeMesh('croissant_jam_ramekin', ramekinGeo, matPlate);
        ramekinMesh.position.set(ramX, 0, ramZ);
        animGroup.add(markNamedPart(ramekinMesh));
        ramekinGeo.dispose();

        const jamGeo = makeLatheProfile([
            [0, ramY + 0.009 * S], [L.rRamekin * 0.76, ramY + 0.009 * S],
            [L.rRamekin * 0.84, ramY + L.ramekinH * 0.82],
            [L.rRamekin * 0.56, ramY + L.ramekinH * 0.90], [0, ramY + L.ramekinH * 0.86]
        ], lodSeg(16, 10));
        const jamMesh = makeMesh('croissant_berry_jam', jamGeo, matJam);
        jamMesh.position.set(ramX, 0, ramZ);
        animGroup.add(markNamedPart(jamMesh));
        jamGeo.dispose();

        const butX = -0.086 * S;
        const butZ = 0.100 * S;
        const butterGeo = makeRoundedBox(L.butterW, L.butterH, L.butterD, 0.005 * S, 2, 2.35);
        const butterMesh = makeMesh('croissant_butter_pat', butterGeo, matButter);
        butterMesh.position.set(butX, L.plateFloorY + L.butterH * 0.5 - 0.003 * S, butZ);
        butterMesh.rotation.y = 0.24;
        animGroup.add(markNamedPart(butterMesh));
        butterGeo.dispose();

        const curlGeo = makeSmoothBlob(0.013 * S, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 1.35, scaleY: 0.75, scaleZ: 0.95, seed: 31 });
        const curlMesh = makeMesh('croissant_butter_curl', curlGeo, matButter);
        curlMesh.position.set(butX + 0.004 * S, L.plateFloorY + L.butterH + 0.002 * S, butZ - 0.002 * S);
        curlMesh.rotation.set(0.12, -0.35, 0.18);
        animGroup.add(curlMesh);
        curlGeo.dispose();

        const leafGeo = makeCurvedPatch(0.032 * S, 0.020 * S, 0.0035 * S, 0.005 * S, 0.004 * S, { segX: 5, segY: 4, oval: 0.85 });
        for (const [li, lx, lz, ry, rx] of [
            [1, ramX - 0.038 * S, ramZ + 0.022 * S, 0.65, -0.32],
            [2, ramX - 0.046 * S, ramZ + 0.004 * S, 1.35, -0.24]
        ]) {
            const leaf = makeMesh(`croissant_mint_leaf_${li}`, leafGeo, matMint);
            leaf.position.set(lx, L.plateFloorY + 0.006 * S, lz);
            leaf.rotation.set(rx, ry, 0.18);
            animGroup.add(leaf);
        }
        leafGeo.dispose();

        const tagGeo = makeRoundedBox(0.076 * S, 0.038 * S, 0.010 * S, 0.003 * S, 1, 2.4);
        const tagMesh = makeMesh('croissant_bakery_tag', tagGeo, matPlateRim);
        tagMesh.position.set(0, L.plateFloorY + 0.016 * S, 0.156 * S);
        tagMesh.rotation.x = -0.36;
        animGroup.add(markNamedPart(tagMesh));
        tagGeo.dispose();

        mountSurfaceDecal('croissant_bakery_tag_decal', tagMesh, tagDecalMat, [0.068 * S, 0.032 * S], {
            face: '+z', shape: 'rect', surfaceOffset: 0.0045, conformToSurface: 'auto'
        });

        const crumbGeo = makeSmoothBlob(0.007 * S, { wSeg: 6, hSeg: 5, amp: 0.22, scaleX: 1.2, scaleY: 0.65, scaleZ: 0.9, seed: 53 });
        for (const [ci, cx, cz, cs] of [
            [1, -0.028, 0.072, 1.0],
            [2, 0.034, 0.084, 0.82],
            [3, -0.145, 0.068, 0.90]
        ]) {
            const crumb = makeMesh(`croissant_plate_crumb_${ci}`, crumbGeo, matCrumb);
            crumb.position.set(cx * S, L.plateFloorY + 0.001 * S, cz * S);
            crumb.scale.setScalar(cs);
            crumb.rotation.y = rand() * Math.PI;
            animGroup.add(crumb);
        }
        crumbGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.pastryBaseY + L.coreH * 0.5, L.pastryShiftZ], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_croissant_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'auto-bottom', rigMetrics: {}
    });
}