// Asset: glazed_roast_ham | Pack: food_pack | OpenPoly3D V1.0 Recipe
// Sculpted bone-in honey-glazed roast ham with carved marbled face, pleated frill, pineapple-cherry garnish, and optional oak platter.

export const meta = {
    id: 'glazed_roast_ham',
    name: 'Glazed Roast Ham',
    pack: 'food_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.34, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'consumable_food'],
    sceneTags: ['ham', 'roast', 'food', 'meal', 'feast', 'pickup', 'culinary', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        glazeStyle: { type: 'select', group: 'style', default: 'honey_amber', options: ['honey_amber', 'maple_smoked', 'spiced_cherry'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        plumpness: { type: 'number', group: 'proportion', default: 1.0, min: 0.82, max: 1.22, step: 0.05 },
        hasPlatterAndGarnish: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Honey Glazed Feast', values: { glazeStyle: 'honey_amber', accentColor: '', plumpness: 1.0, hasPlatterAndGarnish: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Traveler Shank', values: { glazeStyle: 'maple_smoked', accentColor: '', plumpness: 0.85, hasPlatterAndGarnish: false, nightMode: false, scale: 0.82 } },
        grand_max: { label: 'Banquet Roast Ham', values: { glazeStyle: 'spiced_cherry', accentColor: '', plumpness: 1.20, hasPlatterAndGarnish: true, nightMode: false, scale: 1.22 } },
        night_or_state: { label: 'Hearthside Night Feast', values: { glazeStyle: 'honey_amber', accentColor: '#FF9E2C', plumpness: 1.05, hasPlatterAndGarnish: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Platterless Smoked Ham', values: { glazeStyle: 'maple_smoked', accentColor: '#E84A5F', plumpness: 0.92, hasPlatterAndGarnish: false, nightMode: false, scale: 1.08 } }
    },
    relatedAssets: ['artisan_sourdough_loaf', 'oak_ale_tankard', 'honey_butter_corn_cob', 'roast_turkey_platter'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeRecessedPanel,
        makeSmoothBlob, makeTaperedTube, makeCanvasDecal, mountSurfaceDecal,
        bakeConvexEdgeHighlight, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const glazeStyle = pick(options.glazeStyle, ['honey_amber', 'maple_smoked', 'spiced_cherry'], 'honey_amber');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const plumpness = clamp(options.plumpness, 0.82, 1.22, 1.0);
    const hasPlatterAndGarnish = options.hasPlatterAndGarnish !== undefined ? Boolean(options.hasPlatterAndGarnish) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ glazeStyle, accentColor, plumpness, hasPlatterAndGarnish, nightMode, scale: S });

    inferPropVfxRoleProfile({
        id: meta.id, name: meta.name, pack: meta.pack,
        archetype: meta.archetype, sceneTags: meta.sceneTags
    });

    const PALETTES = {
        honey_amber: { glaze: '#C96A2B', meat: '#E4848A', cherry: '#D62839', pineapple: '#F2BE42', wood: '#9C6B3F' },
        maple_smoked: { glaze: '#9E4B24', meat: '#D8747A', cherry: '#C93B4B', pineapple: '#E8AA38', wood: '#7D512C' },
        spiced_cherry: { glaze: '#A83238', meat: '#E88C92', cherry: '#FF3B6B', pineapple: '#F5C44E', wood: '#8B5A32' }
    };
    const pal = PALETTES[glazeStyle] || PALETTES.honey_amber;
    const cherryHex = resolveHex(accentColor, pal.cherry);

    const boardH = 0.036 * S;
    const recessD = 0.010 * S;
    const deckY = boardH - recessD;
    const rHamBase = 0.105 * S * plumpness;
    const rHamY = rHamBase * 0.92;
    const rHamZ = rHamBase * 1.06;
    const hamCenterY = hasPlatterAndGarnish ? (deckY - 0.008 * S + rHamY) : rHamY;

    const L = strictLayout({
        S,
        plumpness,
        halfLen: 0.172 * S,
        rHamBase,
        rHamY,
        rHamZ,
        hamCenterY,
        rBone: 0.022 * S,
        boneLen: 0.088 * S,
        rKnuckle: 0.023 * S,
        rRingOuter: 0.034 * S,
        rRingInner: 0.014 * S,
        rCherry: 0.013 * S,
        rClove: 0.0065 * S,
        boardW: 0.56 * S,
        boardH,
        boardD: 0.36 * S,
        recessD,
        deckY,
        sliceThick: 0.015 * S
    });

    const matGlaze = makeMat('mat_ham_glaze', 'organic_skin', {
        color: pal.glaze, roughness: 0.18, metalness: 0.04,
        clearcoat: 0.55, clearcoatRoughness: 0.16, aoMode: 'warm'
    });
    const matMeat = makeMat('mat_ham_meat', 'organic_skin', {
        color: pal.meat, roughness: 0.34, metalness: 0.02, aoMode: 'warm'
    });
    const matFat = makeMat('mat_ham_fat', 'secondary_trim', {
        color: '#FFF2DC', roughness: 0.44, metalness: 0.02, aoMode: 'warm'
    });
    const matBone = makeMat('mat_ham_bone', 'secondary_trim', {
        color: '#F4ECDC', roughness: 0.78, metalness: 0.02, microKind: 'horn_bone', aoMode: 'warm'
    });
    const matPaper = makeMat('mat_ham_paper', 'cloth_accent', {
        color: '#FFF8EC', roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold'
    });
    const matTwine = makeMat('mat_ham_twine', 'cloth_accent', {
        color: '#D8BC8E', roughness: 0.86, metalness: 0.0, microKind: 'cloth'
    });
    const matPineapple = makeMat('mat_ham_pineapple', 'primary_surface', {
        color: pal.pineapple, roughness: 0.24, metalness: 0.02, aoMode: 'warm'
    });
    const matCherry = makeMat('mat_ham_cherry', 'emissive_core', {
        color: cherryHex, roughness: 0.14, metalness: 0.05,
        emissive: cherryHex, emissiveIntensity: nightMode ? 1.15 : 0.10,
        dayEmissive: cherryHex, dayEmissiveIntensity: 0.10,
        nightEmissive: cherryHex, nightEmissiveIntensity: 1.15, nightUseAccent: true
    });
    const matClove = makeMat('mat_ham_clove', 'wood_natural', {
        color: '#4A2B18', roughness: 0.72, metalness: 0.04
    });
    const matWood = makeMat('mat_ham_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood', weathering: 'subtle'
    });
    const matBrass = makeMat('mat_ham_brass', 'metal_hardware', {
        color: '#D4A24C', roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matHerb = makeMat('mat_ham_herb', 'cloth_accent', {
        color: '#4A8F3D', roughness: 0.80, metalness: 0.0, microKind: 'cloth'
    });
    const matShallot = makeMat('mat_ham_shallot', 'organic_skin', {
        color: '#B86B43', roughness: 0.56, metalness: 0.02, aoMode: 'warm'
    });

    const matMarblingDecal = makeCanvasDecal('mat_ham_marbling_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rMax = w * 0.48;
        ctx.fillStyle = '#FFF0D6';
        ctx.beginPath();
        ctx.arc(cx, cy, rMax, 0, Math.PI * 2);
        ctx.fill();

        const meatGrad = ctx.createRadialGradient(cx, cy, rMax * 0.12, cx, cy, rMax * 0.88);
        meatGrad.addColorStop(0, '#F09AA0');
        meatGrad.addColorStop(0.75, '#DE737A');
        meatGrad.addColorStop(1, '#C75860');
        ctx.fillStyle = meatGrad;
        ctx.beginPath();
        ctx.arc(cx, cy, rMax * 0.87, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = 'rgba(255, 240, 220, 0.55)';
        ctx.lineWidth = w * 0.016;
        for (let i = 0; i < 6; i++) {
            const ang = i * 1.05 + 0.3;
            ctx.beginPath();
            ctx.arc(cx + Math.cos(ang) * rMax * 0.18, cy + Math.sin(ang) * rMax * 0.18, rMax * (0.28 + (i % 3) * 0.16), ang, ang + 1.5);
            ctx.stroke();
        }
        ctx.fillStyle = '#F5ECD8';
        ctx.beginPath();
        ctx.arc(cx + rMax * 0.06, cy + rMax * 0.08, rMax * 0.16, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#A85852';
        ctx.beginPath();
        ctx.arc(cx + rMax * 0.06, cy + rMax * 0.08, rMax * 0.075, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.30, metalness: 0.02 });

    const matCrestDecal = makeCanvasDecal('mat_platter_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.45;
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#6E4726';
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.82, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#4A2B18';
        ctx.font = `bold ${Math.round(w * 0.24)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FEAST', cx, cy, w * 0.68);
    }, { size: 256, clipCircle: true, roughness: 0.30, metalness: 0.52 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.glazeStyle] || PALETTES.honey_amber;
        const cHex = rHex(applied.accentColor, p.cherry);
        if (matByName.mat_ham_glaze) matByName.mat_ham_glaze.color.set(p.glaze);
        if (matByName.mat_ham_meat) matByName.mat_ham_meat.color.set(p.meat);
        if (matByName.mat_ham_pineapple) matByName.mat_ham_pineapple.color.set(p.pineapple);
        if (matByName.mat_ham_wood) matByName.mat_ham_wood.color.set(p.wood);
        if (matByName.mat_ham_cherry) {
            matByName.mat_ham_cherry.color.set(cHex);
            setDayEmissive(matByName.mat_ham_cherry, cHex, 0.10);
            setNightEmissive(matByName.mat_ham_cherry, cHex, 1.15);
        }
    });

    // Analytical ham lathe stations: [radius, xPos]
    const hamStations = [
        [0, -L.halfLen],
        [L.rBone * 1.48, -L.halfLen],
        [L.rHamBase * 0.50, -L.halfLen * 0.72],
        [L.rHamBase * 0.85, -L.halfLen * 0.28],
        [L.rHamBase * 1.00, L.halfLen * 0.16],
        [L.rHamBase * 0.96, L.halfLen * 0.64],
        [L.rHamBase * 0.86, L.halfLen * 0.93],
        [L.rHamBase * 0.79, L.halfLen],
        [0, L.halfLen]
    ];

    const evalHamBaseR = (xVal) => {
        for (let i = 1; i < hamStations.length - 1; i++) {
            const [r0, x0] = hamStations[i];
            const [r1, x1] = hamStations[i + 1];
            if (xVal >= x0 && xVal <= x1 && x1 > x0) {
                const t = (xVal - x0) / (x1 - x0);
                return r0 + (r1 - r0) * t;
            }
        }
        return L.rHamBase * 0.8;
    };

    const yRatio = L.rHamY / L.rHamBase;
    const zRatio = L.rHamZ / L.rHamBase;

    const hamGeo = makeLatheProfile(hamStations, 24, [yRatio, 1.0, zRatio]);
    const hamBody = makeMesh('ham_roast_body', hamGeo, matGlaze);
    hamBody.rotation.z = -Math.PI * 0.5;
    hamBody.position.set(0, L.hamCenterY, 0);
    animGroup.add(markNamedPart(hamBody));
    hamGeo.dispose();

    // Carved +X cross-section cap (stepped proud for zero Z-fighting)
    const faceR = L.rHamBase * 0.77;
    const faceCapGeo = makeLatheProfile([
        [0, -0.002 * S], [faceR, -0.002 * S], [faceR * 0.97, 0.006 * S], [0, 0.006 * S]
    ], 22, [yRatio, 1.0, zRatio]);
    const faceCap = makeMesh('ham_carved_face_cap', faceCapGeo, matFat);
    faceCap.rotation.z = -Math.PI * 0.5;
    faceCap.position.set(L.halfLen, L.hamCenterY, 0);
    animGroup.add(markNamedPart(faceCap));
    faceCapGeo.dispose();

    mountSurfaceDecal('ham_marbling_decal', faceCap, matMarblingDecal, [faceR * zRatio * 1.84, faceR * yRatio * 1.84], {
        face: '+x', shape: 'circle', surfaceOffset: 0.0045
    });

    const cutBoneGeo = makeLatheProfile([
        [0, -0.004 * S], [L.rBone * 0.56, -0.004 * S], [L.rBone * 0.52, 0.009 * S], [0, 0.009 * S]
    ], 12);
    const cutBone = makeMesh('ham_cut_bone_center', cutBoneGeo, matBone);
    cutBone.rotation.z = -Math.PI * 0.5;
    cutBone.position.set(L.halfLen + 0.002 * S, L.hamCenterY - 0.008 * S, 0.006 * S);
    animGroup.add(cutBone);
    cutBoneGeo.dispose();

    // Protruding -X shank bone shaft + twin knuckle condyles
    const boneShaftGeo = makeLatheProfile([
        [0, 0], [L.rBone * 1.15, 0], [L.rBone * 0.88, L.boneLen * 0.55],
        [L.rBone * 1.05, L.boneLen * 0.92], [L.rBone * 0.72, L.boneLen + 0.036 * S], [0, L.boneLen + 0.036 * S]
    ], 14);
    const boneShaft = makeMesh('ham_shank_bone_shaft', boneShaftGeo, matBone);
    boneShaft.rotation.z = Math.PI * 0.5;
    boneShaft.position.set(-L.halfLen + 0.036 * S, L.hamCenterY, 0);
    animGroup.add(markNamedPart(boneShaft));
    boneShaftGeo.dispose();

    const knuckleGeo = makeSmoothBlob(L.rKnuckle, { wSeg: 12, hSeg: 10, amp: 0.06, scaleX: 1.05, scaleY: 0.92, scaleZ: 1.0, seed: 11 });
    for (const [idx, sgnZ, offY] of [[1, 1, 0.005 * S], [2, -1, -0.004 * S]]) {
        const kn = makeMesh(`ham_bone_knuckle_${idx}`, knuckleGeo, matBone);
        kn.position.set(-L.halfLen - L.boneLen + 0.004 * S, L.hamCenterY + offY, sgnZ * L.rKnuckle * 0.68);
        animGroup.add(kn);
    }
    knuckleGeo.dispose();

    // Pleated white chef's paper bone frill around shank junction
    const frillCollarGeo = makeLatheProfile([
        [0, -0.012 * S], [L.rBone * 1.40, -0.012 * S], [L.rBone * 2.15, 0.022 * S],
        [L.rBone * 1.95, 0.026 * S], [L.rBone * 1.12, 0.004 * S], [0, 0.004 * S]
    ], 16);
    const frillCollar = makeMesh('ham_bone_frill_collar', frillCollarGeo, matPaper);
    frillCollar.rotation.z = Math.PI * 0.5;
    frillCollar.position.set(-L.halfLen, L.hamCenterY, 0);
    animGroup.add(markNamedPart(frillCollar));
    frillCollarGeo.dispose();

    const frillPetalGeo = makeRoundedBox(0.022 * S, 0.016 * S, 0.005 * S, 0.002 * S, 1, 2.2);
    for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2;
        const pR = L.rBone * 1.82;
        const petal = makeMesh(`ham_frill_petal_${i + 1}`, frillPetalGeo, matPaper);
        petal.position.set(-L.halfLen - 0.014 * S, L.hamCenterY + Math.cos(ang) * pR, Math.sin(ang) * pR);
        petal.rotation.set(ang, 0, 0.35);
        animGroup.add(petal);
    }
    frillPetalGeo.dispose();

    // 3 sculpted butcher's twine rings hugging the glazed ham contour
    for (const [ti, xFrac] of [[1, -0.30], [2, 0.16], [3, 0.60]]) {
        const xPos = L.halfLen * xFrac;
        const rBase = evalHamBaseR(xPos) * 1.006;
        const pts = [];
        for (let k = 0; k < 20; k++) {
            const a = (k / 20) * Math.PI * 2;
            pts.push([xPos, L.hamCenterY + Math.cos(a) * rBase * yRatio, Math.sin(a) * rBase * zRatio]);
        }
        const twineGeo = makeTaperedTube(pts, 0.0045 * S, 24, 6, { closed: true, profile: 'round' });
        animGroup.add(makeMesh(`ham_butcher_twine_${ti}`, twineGeo, matTwine));
        twineGeo.dispose();
    }

    // 4 roasted pineapple rings + candied glaze cherries across top, front (+Z), and back (-Z)
    const ringGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [L.rRingInner, 0], [L.rRingOuter,0.009 * S], [L.rRingInner, 0.009 * S], [L.rRingInner, 0]
    ], 16));
    const cherryGeo = makeSmoothBlob(L.rCherry, { wSeg: 10, hSeg: 8, amp: 0.06, scaleY: 0.88, seed: 23 });
    const garnishPlacements = [
        [1, 0.22, 0.10],
        [2, -0.14, 0.58],
        [3, 0.46, -0.58],
        [4, -0.04, -0.12]
    ];
    for (const [gi, xFrac, angRad] of garnishPlacements) {
        const xPos = L.halfLen * xFrac;
        const rBase = evalHamBaseR(xPos);
        const surfY = L.hamCenterY + Math.cos(angRad) * (rBase * yRatio - 0.003 * S);
        const surfZ = Math.sin(angRad) * (rBase * zRatio - 0.003 * S);
        const ring = makeMesh(`ham_pineapple_ring_${gi}`, ringGeo, matPineapple);
        ring.position.set(xPos, surfY, surfZ);
        ring.rotation.set(angRad, 0, (rand() - 0.5) * 0.10);
        animGroup.add(ring);

        const ch = makeMesh(`ham_glaze_cherry_${gi}`, cherryGeo, matCherry);
        ch.position.set(
            xPos,
            L.hamCenterY + Math.cos(angRad) * (rBase * yRatio + 0.005 * S),
            Math.sin(angRad) * (rBase * zRatio + 0.005 * S)
        );
        animGroup.add(ch);
    }
    ringGeo.dispose();
    cherryGeo.dispose();

    // 6 embedded spiced clove studs for diamond-scored silhouette detail
    const cloveGeo = new THREE.SphereGeometry(L.rClove, 8, 6);
    const cloveCoords = [
        [1, 0.52, 0.48], [2, 0.06, 0.92], [3, -0.36, 0.22],
        [4, 0.36, -0.18], [5, -0.22, -0.82], [6, 0.64, -0.86]
    ];
    for (const [ci, xFrac, angRad] of cloveCoords) {
        const xPos = L.halfLen * xFrac;
        const rBase = evalHamBaseR(xPos);
        const cl = makeMesh(`ham_clove_stud_${ci}`, cloveGeo, matClove);
        cl.position.set(
            xPos,
            L.hamCenterY + Math.cos(angRad) * (rBase * yRatio + 0.001 * S),
            Math.sin(angRad) * (rBase * zRatio + 0.001 * S)
        );
        animGroup.add(cl);
    }
    cloveGeo.dispose();

    if (hasPlatterAndGarnish) {
        const platterGeo = bakeConvexEdgeHighlight(makeRecessedPanel(
            L.boardW, L.boardH, L.boardD, 0.032 * S, L.recessD, 0.008 * S, { upAxis: '+y' }
        ));
        const platter = makeMesh('ham_oak_platter', platterGeo, matWood);
        platter.position.set(0, L.boardH * 0.5, 0);
        animGroup.add(markNamedPart(platter));
        platterGeo.dispose();

        mountSurfaceDecal('platter_front_crest', platter, matCrestDecal, [0.026 * S, 0.026 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045
        });

        // Twin brushed brass side handles + mounting lugs
        const lugGeo = makeRoundedBox(0.018 * S, 0.016 * S, 0.018 * S, 0.004 * S, 1, 2.2);
        for (const [hi, sgnX] of [['l', 1], ['r', -1]]) {
            const xEdge = sgnX * (L.boardW * 0.5 - 0.006 * S);
            const hPts = [
                [xEdge, L.boardH * 0.52, -0.048 * S],
                [xEdge + sgnX * 0.034 * S, L.boardH * 0.56, -0.036 * S],
                [xEdge + sgnX * 0.038 * S, L.boardH * 0.58, 0],
                [xEdge + sgnX * 0.034 * S, L.boardH * 0.56, 0.036 * S],
                [xEdge, L.boardH * 0.52, 0.048 * S]
            ];
            const hGeo = makeTaperedTube(hPts, 0.0065 * S, 14, 8, { profile: 'round' });
            animGroup.add(makeMesh(`platter_handle_${hi}`, hGeo, matBrass));
            hGeo.dispose();

            for (const [li, sgnZ] of [[1, -1], [2, 1]]) {
                const lug = makeMesh(`platter_handle_lug_${hi}_${li}`, lugGeo, matBrass);
                lug.position.set(xEdge, L.boardH * 0.52, sgnZ * 0.048 * S);
                animGroup.add(lug);
            }
        }
        lugGeo.dispose();

        // 2 thick carved ham slices resting cleanly on the platter deck in front of the +X cut face
        const sliceGeo = makeRoundedBox(L.sliceThick, 0.088 * S, 0.118 * S, 0.012 * S, 2, 2.4);
        for (const [si, sx, sz, ry, rz] of [
            [1, L.halfLen + 0.032 * S, 0.018 * S, -0.14, -0.22],
            [2, L.halfLen + 0.056 * S, 0.032 * S, -0.22, -0.34]
        ]) {
            const sl = makeMesh(`ham_carved_slice_${si}`, sliceGeo, matMeat);
            sl.position.set(sx, L.deckY + 0.036 * S, sz);
            sl.rotation.set(0, ry, rz);
            animGroup.add(markNamedPart(sl));
        }
        sliceGeo.dispose();

        // 4 fresh herb sprigs (front & back corners of platter)
        const herbGeo = makeSmoothBlob(0.026 * S, { wSeg: 10, hSeg: 8, amp: 0.22, freq: 3.4, scaleX: 1.35, scaleY: 0.62, scaleZ: 0.95, seed: 41 });
        for (const [bi, hx, hz, hyRot] of [
            [1, -0.135 * S, 0.105 * S, 0.45],
            [2, 0.095 * S, 0.112 * S, -0.60],
            [3, -0.115 * S, -0.108 * S, 2.30],
            [4, 0.125 * S, -0.104 * S, -2.10]
        ]) {
            const hb = makeMesh(`platter_herb_sprig_${bi}`, herbGeo, matHerb);
            hb.position.set(hx, L.deckY + 0.010 * S, hz);
            hb.rotation.set((rand() - 0.5) * 0.12, hyRot, (rand() - 0.5) * 0.12);
            animGroup.add(hb);
        }
        herbGeo.dispose();

        // 3 roasted shallots tucked along front-left and rear platter edges
        const shallotGeo = makeSmoothBlob(0.022 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.18, scaleY: 0.84, scaleZ: 0.96, seed: 57 });
        for (const [ri, rx, rz] of [
            [1, -0.055 * S, 0.115 * S],
            [2, 0.025 * S, -0.115 * S],
            [3, -0.175 * S, -0.092 * S]
        ]) {
            const sh = makeMesh(`platter_roasted_shallot_${ri}`, shallotGeo, matShallot);
            sh.position.set(rx, L.deckY + 0.014 * S, rz);
            sh.rotation.set((rand() - 0.5) * 0.14, rand() * Math.PI, (rand() - 0.5) * 0.14);
            animGroup.add(sh);
        }
        shallotGeo.dispose();
    }

    addSocket('pickup_center', animGroup, [0, L.hamCenterY, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider(animGroup, { name: 'col_ham_main', type: 'box', parentNode: animGroup, layer: 'pickup' });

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