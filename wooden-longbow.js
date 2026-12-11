// Asset: wooden_longbow | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Chunky vinyl-chibi ranger wooden longbow with laminated D-section limbs, wrapped grip, horn nocks, prismatic string draw, and skinned tassel.
export const meta = {
    id: 'wooden_longbow',
    name: 'Wooden Longbow',
    pack: 'loot_pack',
    archetype: 'handheld_weapon',
    rigClass: 'handheld_showcase',
    pivot: 'grip-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'socket', clearanceRadius: 0.72, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_ranged', 'two_handed_optional', 'energy_core'],
    sceneTags: ['weapon', 'bow', 'longbow', 'ranger', 'wood', 'medieval', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 38, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        woodFinish: { type: 'select', group: 'style', default: 'yew_classic', options: ['yew_classic', 'ash_hunter', 'ebony_ranger'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bowHeight: { type: 'number', group: 'proportion', default: 1.36, min: 1.12, max: 1.56, step: 0.08 },
        limbCurve: { type: 'number', group: 'proportion', default: 0.24, min: 0.16, max: 0.34, step: 0.03 },
        hasRangerTrim: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Yew Ranger Longbow', values: { woodFinish: 'yew_classic', accentColor: '', bowHeight: 1.36, limbCurve: 0.24, hasRangerTrim: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Scout Shortbow', values: { woodFinish: 'ash_hunter', accentColor: '', bowHeight: 1.12, limbCurve: 0.19, hasRangerTrim: false, nightMode: false, scale: 0.88 } },
        grand_max: { label: 'Grand War Longbow', values: { woodFinish: 'yew_classic', accentColor: '#D4A24C', bowHeight: 1.56, limbCurve: 0.28, hasRangerTrim: true, nightMode: false, scale: 1.15 } },
        night_or_state: { label: 'Moonwood Nightbow', values: { woodFinish: 'ebony_ranger', accentColor: '#00E5FF', bowHeight: 1.40, limbCurve: 0.25, hasRangerTrim: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Deep Recurve Bow', values: { woodFinish: 'ash_hunter', accentColor: '#FF9E2C', bowHeight: 1.28, limbCurve: 0.34, hasRangerTrim: false, nightMode: false, scale: 1.02 } }
    },
    relatedAssets: ['ranger_arrow_bundle', 'leather_back_quiver', 'golden_vinyl_ranger', 'wooden_target_dummy'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        inferEquipmentRoleProfile, makeBeveledExtrude, makeRoundedBox,
        makeLatheProfile, makeTaperedTube, makeFaceted, makeSkinnedTube,
        makeFeatherGeo, wrapRibbonOnSurface, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const woodFinish = pick(options.woodFinish, ['yew_classic', 'ash_hunter', 'ebony_ranger'], 'yew_classic');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bowHeight = clamp(options.bowHeight, 1.12, 1.56, 1.36);
    const limbCurve = clamp(options.limbCurve, 0.16, 0.34, 0.24);
    const hasRangerTrim = options.hasRangerTrim !== undefined ? Boolean(options.hasRangerTrim) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ woodFinish, accentColor, bowHeight, limbCurve, hasRangerTrim, nightMode, scale: S });

    const roleProfile = inferEquipmentRoleProfile({
        id: meta.id, name: meta.name, sceneTags: meta.sceneTags,
        rarity: hasRangerTrim ? 'rare' : 'uncommon'
    });

    const PALETTES = {
        yew_classic: {
            woodMain: '#8C5830', woodBack: '#C89B62', grip: '#4E311E', brass: '#D4A24C',
            iron: '#3E4550', horn: '#362D29', string: '#E6D8BE', tassel: '#3B8C5A', feather: '#FFF4DE', glow: '#FF9E2C'
        },
        ash_hunter: {
            woodMain: '#A87D4E', woodBack: '#DEC08F', grip: '#5C3C24', brass: '#C49A48',
            iron: '#4A515C', horn: '#4A3D34', string: '#EFE4CC', tassel: '#C93B4B', feather: '#F4DFC0', glow: '#56D364'
        },
        ebony_ranger: {
            woodMain: '#473B38', woodBack: '#7A6454', grip: '#2D2426', brass: '#B8C4D0',
            iron: '#2E3440', horn: '#232024', string: '#D0DAE4', tassel: '#2F6FD6', feather: '#C8D8E8', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[woodFinish] || PALETTES.yew_classic;
    const glowHex = resolveHex(accentColor, pal.glow);

    const halfH = bowHeight * 0.5 * S;
    const curveZ = limbCurve * S;
    const recurveAmt = Math.max(0, (limbCurve - 0.24) / 0.10) * 0.032 * S;
    const evalLimbZ = (t) => 0.004 * S - curveZ * Math.pow(t, 1.62) + recurveAmt * Math.pow(Math.max(0, (t - 0.72) / 0.28), 2.0);
    const tipZ = evalLimbZ(1.0);
    const nockY = halfH - 0.022 * S;
    const stringZ = tipZ + 0.004 * S;

    const L = strictLayout({
        S,
        halfH,
        curveZ,
        recurveAmt,
        riserHalfH: 0.178 * S,
        riserThickX: 0.044 * S,
        riserFrontZ: 0.036 * S,
        rGrip: 0.022 * S,
        arrowShelfY: 0.088 * S,
        nockY,
        tipZ,
        stringZ,
        rString: 0.0045 * S,
        drawStroke: 0.30 * S
    });

    const matWoodMain = makeMat('mat_bow_wood_main', 'wood_natural', {
        color: pal.woodMain, roughness: 0.70, metalness: 0.03, microKind: 'wood', weathering: roleProfile.weatheringPreset
    });
    const matWoodBack = makeMat('mat_bow_wood_back', 'wood_natural', {
        color: pal.woodBack, roughness: 0.66, metalness: 0.03, microKind: 'wood'
    });
    const matGrip = makeMat('mat_bow_grip', 'secondary_trim', {
        color: pal.grip, roughness: 0.74, metalness: 0.04, microKind: 'leather'
    });
    const matBrass = makeMat('mat_bow_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
    });
    const matIron = makeMat('mat_bow_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.38, metalness: 0.52, hdrMetalness: 0.84
    });
    const matHorn = makeMat('mat_bow_horn', 'organic_skin', {
        color: pal.horn, roughness: 0.42, metalness: 0.06, microKind: 'horn_bone'
    });
    const matString = makeMat('mat_bow_string', 'cloth_accent', {
        color: pal.string, roughness: 0.86, metalness: 0.02, microKind: 'cloth'
    });
    const matTassel = makeMat('mat_bow_tassel', 'cloth_accent', {
        color: pal.tassel, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matFeather = makeMat('mat_bow_feather', 'cloth_accent', {
        color: pal.feather, roughness: 0.78, metalness: 0.02, microKind: 'cloth'
    });
    const matGem = makeMat('mat_bow_gem', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.woodFinish] || PALETTES.yew_classic;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_bow_wood_main) matByName.mat_bow_wood_main.color.set(p.woodMain);
        if (matByName.mat_bow_wood_back) matByName.mat_bow_wood_back.color.set(p.woodBack);
        if (matByName.mat_bow_grip) matByName.mat_bow_grip.color.set(p.grip);
        if (matByName.mat_bow_brass) matByName.mat_bow_brass.color.set(p.brass);
        if (matByName.mat_bow_iron) matByName.mat_bow_iron.color.set(p.iron);
        if (matByName.mat_bow_horn) matByName.mat_bow_horn.color.set(p.horn);
        if (matByName.mat_bow_string) matByName.mat_bow_string.color.set(p.string);
        if (matByName.mat_bow_tassel) matByName.mat_bow_tassel.color.set(p.tassel);
        if (matByName.mat_bow_feather) matByName.mat_bow_feather.color.set(p.feather);
        if (matByName.mat_bow_gem) {
            matByName.mat_bow_gem.color.set(g);
            setDayEmissive(matByName.mat_bow_gem, g, 0.25);
            setNightEmissive(matByName.mat_bow_gem, g, 1.45);
        }
    });

    // Layer 1: Sculpted Ergonomic Riser, Spiral Leather Grip & Arrow Shelf
    const riserGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
        [-0.022 * S, -L.riserHalfH],
        [0.028 * S, -L.riserHalfH],
        [0.036 * S, -0.095 * S],
        [0.026 * S, -0.045 * S],
        [0.026 * S, 0.045 * S],
        [0.036 * S, 0.088 * S],
        [0.034 * S, 0.145 * S],
        [0.026 * S, L.riserHalfH],
        [-0.022 * S, L.riserHalfH],
        [-0.028 * S, 0.092 * S],
        [-0.022 * S, 0.0],
        [-0.028 * S, -0.095 * S]
    ], L.riserThickX, 0.008 * S, { axis: 'x', cornerRadius: 0.010 * S, bevelSegments: 2 }), 0.10);
    const riserMesh = markNamedPart(makeMesh('bow_riser_core', riserGeo, matWoodMain));
    animGroup.add(riserMesh);
    riserGeo.dispose();

    const gripSpiralGeo = wrapRibbonOnSurface(
        (_y, t) => L.rGrip + 0.004 * S * Math.sin(t * Math.PI),
        -0.072 * S, 0.072 * S,
        { turns: 5.5, samples: 48, thickness: 0.0065 * S, width: 0.022 * S, embed: 0.002 * S, profile: 'strap' }
    );
    const gripSpiral = markNamedPart(makeMesh('bow_grip_spiral', gripSpiralGeo, matGrip));
    gripSpiral.scale.set(1.12, 1.0, 1.18);
    animGroup.add(gripSpiral);
    gripSpiralGeo.dispose();

    for (const [idx, sy] of [-1, 1].entries()) {
        const collarGeo = makeLatheProfile([
            [0, -0.011 * S], [0.027 * S, -0.011 * S], [0.030 * S, 0],
            [0.027 * S, 0.011 * S], [0, 0.011 * S]
        ], 14, [1.02, 1.0, 1.16]);
        const collar = makeMesh(`bow_grip_collar_${idx === 0 ? 'bot' : 'top'}`, collarGeo, matGrip);
        collar.position.set(0, sy * 0.076 * S, 0.002 * S);
        animGroup.add(collar);
        collarGeo.dispose();
    }

    const shelfGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.028 * S, 0.016 * S, 0.056 * S, 0.006 * S, 2, 2.5));
    const arrowShelf = markNamedPart(makeMesh('bow_arrow_shelf', shelfGeo, matGrip));
    arrowShelf.position.set(L.riserThickX * 0.5 + 0.006 * S, L.arrowShelfY - 0.008 * S, 0.006 * S);
    animGroup.add(arrowShelf);
    shelfGeo.dispose();

    const passPlateGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.008 * S, 0.036 * S, 0.044 * S, 0.003 * S, 2, 2.4));
    const passPlate = makeMesh('bow_arrow_pass_plate', passPlateGeo, matBrass);
    passPlate.position.set(L.riserThickX * 0.5 + 0.002 * S, L.arrowShelfY + 0.012 * S, 0.004 * S);
    animGroup.add(passPlate);
    passPlateGeo.dispose();

    const crestMat = makeCanvasDecal('mat_bow_riser_crest', (ctx2d, w, h) => {
        ctx2d.clearRect(0, 0, w, h);
        ctx2d.strokeStyle = pal.brass;
        ctx2d.lineWidth = 10;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.12);
        ctx2d.lineTo(w * 0.5, h * 0.88);
        ctx2d.stroke();
        ctx2d.fillStyle = pal.brass;
        ctx2d.beginPath();
        ctx2d.moveTo(w * 0.5, h * 0.10);
        ctx2d.lineTo(w * 0.68, h * 0.34);
        ctx2d.lineTo(w * 0.5, h * 0.28);
        ctx2d.lineTo(w * 0.32, h * 0.34);
        ctx2d.closePath();
        ctx2d.fill();
        ctx2d.strokeStyle = pal.woodBack;
        ctx2d.lineWidth = 8;
        ctx2d.beginPath();
        ctx2d.arc(w * 0.5, h * 0.54, w * 0.24, -Math.PI * 0.78, Math.PI * 0.78);
        ctx2d.stroke();
    }, { width: 256, height: 256, roughness: 0.36, metalness: 0.28 });
    mountSurfaceDecal('bow_riser_crest_l', riserMesh, crestMat, [0.034 * S, 0.044 * S], {
        face: '+x', offsetUV: [0, -0.122 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });
    mountSurfaceDecal('bow_riser_crest_r', riserMesh, crestMat, [0.034 * S, 0.044 * S], {
        face: '-x', offsetUV: [0, 0.122 * S], surfaceOffset: 0.0045 * S, parent: animGroup
    });

    // Layer 2: Upper & Lower Tapered D-Section Laminated Wooden Limbs
    const limbStartY = L.riserHalfH * 0.82;
    const limbSpanY = L.halfH - limbStartY;
    const buildLimbCurve = (sy, zShift) => {
        const pts = [];
        for (let i = 0; i <= 7; i++) {
            const t = i / 7;
            pts.push([0, sy * (limbStartY + t * limbSpanY), evalLimbZ(t) + zShift]);
        }
        return pts;
    };
    const mainRadii = [0.025 * S, 0.0235 * S, 0.0215 * S, 0.0195 * S, 0.0175 * S, 0.0155 * S, 0.0138 * S, 0.0122 * S];
    const backRadii = [0.019 * S, 0.0178 * S, 0.0162 * S, 0.0148 * S, 0.0132 * S, 0.0118 * S, 0.0104 * S, 0.0092 * S];

    for (const [idx, sy] of [1, -1].entries()) {
        const tag = idx === 0 ? 'upper' : 'lower';
        const limbGeo = makeTaperedTube(buildLimbCurve(sy, 0), mainRadii, 24, 12, {
            profile: 'd_trim', aspect: 0.84, normalHint: [0, 0, 1], capEnds: true
        });
        animGroup.add(markNamedPart(makeMesh(`bow_limb_${tag}`, limbGeo, matWoodMain)));
        limbGeo.dispose();

        const backGeo = makeTaperedTube(buildLimbCurve(sy, 0.009 * S), backRadii, 20, 10, {
            profile: 'd_trim', aspect: 0.62, normalHint: [0, 0, 1], capEnds: true
        });
        animGroup.add(makeMesh(`bow_backing_${tag}`, backGeo, matWoodBack));
        backGeo.dispose();
    }

    // Layer 3: Structural Collars, Rivets, Sinew Wraps & Horn Nocks
    const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    for (const [idx, sy] of [1, -1].entries()) {
        const tag = idx === 0 ? 'upper' : 'lower';
        const fadeCollarGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.052 * S, 0.032 * S, 0.056 * S, 0.008 * S, 2, 2.5));
        const fadeCollar = markNamedPart(makeMesh(`bow_fade_collar_${tag}`, fadeCollarGeo, matBrass));
        fadeCollar.position.set(0, sy * (L.riserHalfH - 0.008 * S), 0.003 * S);
        animGroup.add(fadeCollar);
        fadeCollarGeo.dispose();

        for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
                const riv = makeMesh(`bow_collar_rivet_${tag}_${sx > 0 ? 'l' : 'r'}_${sz > 0 ? 'f' : 'b'}`, rivetGeo, matIron);
                riv.position.set(sx * 0.025 * S, sy * (L.riserHalfH - 0.008 * S), 0.003 * S + sz * 0.015 * S);
                animGroup.add(riv);
            }
        }

        for (const [wIdx, tWrap] of [0.36, 0.68].entries()) {
            const wy = sy * (limbStartY + tWrap * limbSpanY);
            const wz = evalLimbZ(tWrap);
            const tSlope = (evalLimbZ(Math.min(1, tWrap + 0.04)) - evalLimbZ(Math.max(0, tWrap - 0.04))) / (0.08 * limbSpanY);
            const pitchX = -sy * Math.atan(tSlope);
            const wrapR = (0.022 - tWrap * 0.008) * S;
            const wrapGeo = makeLatheProfile([
                [0, -0.016 * S], [wrapR, -0.016 * S], [wrapR + 0.003 * S, 0],
                [wrapR, 0.016 * S], [0, 0.016 * S]
            ], 12, [1.06, 1.0, 1.12]);
            const wrap = makeMesh(`bow_sinew_wrap_${tag}_${wIdx + 1}`, wrapGeo, matGrip);
            wrap.position.set(0, wy, wz + 0.002 * S);
            wrap.rotation.x = pitchX;
            animGroup.add(wrap);
            wrapGeo.dispose();
        }

        const tipSlope = (evalLimbZ(1.0) - evalLimbZ(0.90)) / (0.10 * limbSpanY);
        const tipPitchX = -sy * Math.atan(tipSlope);

        if (hasRangerTrim) {
            const hornGeo = bakeConvexEdgeHighlight(makeLatheProfile([
                [0, -0.012 * S], [0.016 * S, -0.012 * S], [0.017 * S, 0.016 * S],
                [0.011 * S, 0.026 * S], [0.015 * S, 0.036 * S], [0.008 * S, 0.056 * S], [0, 0.062 * S]
            ], 12, [0.95, sy, 1.08]), 0.12);
            const horn = markNamedPart(makeMesh(`bow_horn_nock_${tag}`, hornGeo, matHorn));
            horn.position.set(0, sy * (L.halfH - 0.026 * S), L.tipZ);
            horn.rotation.x = tipPitchX;
            animGroup.add(horn);
            hornGeo.dispose();

            const ferGeo = makeLatheProfile([
                [0, -0.010 * S], [0.0185 * S, -0.010 * S], [0.0195 * S, 0],
                [0.0185 * S, 0.010 * S], [0, 0.010 * S]
            ], 12, [1.0, 1.0, 1.1]);
            const ferrule = makeMesh(`bow_tip_ferrule_${tag}`, ferGeo, matBrass);
            ferrule.position.set(0, sy * (L.halfH - 0.038 * S), evalLimbZ(0.96));
            ferrule.rotation.x = tipPitchX;
            animGroup.add(ferrule);
            ferGeo.dispose();

            const runeY = sy * (limbStartY + 0.16 * limbSpanY);
            const runeZ = evalLimbZ(0.16);
            const runeBandGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.044 * S, 0.024 * S, 0.046 * S, 0.006 * S, 2, 2.5));
            const runeBand = makeMesh(`bow_rune_band_${tag}`, runeBandGeo, matIron);
            runeBand.position.set(0, runeY, runeZ + 0.002 * S);
            animGroup.add(runeBand);
            runeBandGeo.dispose();

            const runeStudGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.010 * S, 0)));
            const runeStud = makeMesh(`bow_rune_gem_${tag}`, runeStudGeo, matGem, false);
            runeStud.position.set(0, runeY, runeZ + 0.025 * S);
            animGroup.add(runeStud);
            runeStudGeo.dispose();
        } else {
            const woodNockGeo = makeLatheProfile([
                [0, -0.010 * S], [0.0145 * S, -0.010 * S], [0.010 * S, 0.012 * S],
                [0.013 * S, 0.024 * S], [0.007 * S, 0.036 * S], [0, 0.040 * S]
            ], 10, [0.95, sy, 1.05]);
            const woodNock = makeMesh(`bow_wood_nock_${tag}`, woodNockGeo, matWoodBack);
            woodNock.position.set(0, sy * (L.halfH - 0.022 * S), L.tipZ);
            woodNock.rotation.x = tipPitchX;
            animGroup.add(woodNock);
            woodNockGeo.dispose();
        }
    }
    rivetGeo.dispose();

    // Layer 4: Braided Bowstring, End Loops & Prismatic String Draw Pivot
    const stringGeo = makeTaperedTube([
        [0, L.nockY, L.stringZ],
        [0, L.arrowShelfY, L.stringZ],
        [0, -L.nockY, L.stringZ]
    ], L.rString, 16, 8, { capEnds: true });
    animGroup.add(markNamedPart(makeMesh('bow_string_main', stringGeo, matString)));
    stringGeo.dispose();

    const loopGeo = new THREE.TorusGeometry(0.014 * S, 0.0045 * S, 6, 12);
    for (const [idx, sy] of [1, -1].entries()) {
        const loop = makeMesh(`bow_string_loop_${idx === 0 ? 'upper' : 'lower'}`, loopGeo, matString);
        loop.position.set(0, sy * L.nockY, L.tipZ);
        loop.rotation.x = Math.PI * 0.5;
        animGroup.add(loop);
    }
    loopGeo.dispose();

    const stringDrawPivot = markNamedPart(mountPivotAtLocal('string_draw_pivot', animGroup, [0, L.arrowShelfY, L.stringZ], {
        role: 'string_draw', kind: 'prismatic_slide', axes: ['z'],
        limitsMeters: { z: [-L.drawStroke, 0] }, defaultOpenRatio: 0
    }));
    const servingGeo = makeLatheProfile([
        [0, -0.055 * S], [0.0072 * S, -0.055 * S], [0.0080 * S, 0],
        [0.0072 * S, 0.055 * S], [0, 0.055 * S]
    ], 10);
    stringDrawPivot.add(makeMesh('bow_string_serving', servingGeo, matGrip));
    servingGeo.dispose();

    const beadGeo = new THREE.TorusGeometry(0.0078 * S, 0.0028 * S, 6, 10);
    for (const [idx, dy] of [-0.012 * S, 0.012 * S].entries()) {
        const bead = makeMesh(`bow_nock_bead_${idx === 0 ? 'lower' : 'upper'}`, beadGeo, matBrass);
        bead.position.set(0, dy, 0);
        bead.rotation.x = Math.PI * 0.5;
        stringDrawPivot.add(bead);
    }
    beadGeo.dispose();

    // Layer 5: Focal Energy Core Gem & Asymmetric Ranger Tassel + Feather Charm
    const bezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.008 * S], [0.022 * S, -0.008 * S], [0.024 * S, 0.004 * S],
        [0.018 * S, 0.010 * S], [0, 0.010 * S]
    ], 12));
    const gemBezel = makeMesh('bow_gem_bezel', bezelGeo, matBrass);
    gemBezel.position.set(0, 0.132 * S, L.riserFrontZ - 0.002 * S);
    gemBezel.rotation.x = Math.PI * 0.5;
    animGroup.add(gemBezel);
    bezelGeo.dispose();

    const corePivot = markNamedPart(mountPivotAtLocal('core_pivot', animGroup, [0, 0.132 * S, L.riserFrontZ + 0.008 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        idleMotion: { spinRpm: 14, spinAxis: 'z', bobAmpMeters: 0, bobHz: 0 }
    }));
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)));
    corePivot.add(makeMesh('bow_core_gem', gemGeo, matGem, false));
    gemGeo.dispose();

    if (hasRangerTrim) {
        const ringGeo = new THREE.TorusGeometry(0.016 * S, 0.0045 * S, 6, 12);
        const tasselRing = makeMesh('bow_tassel_ring', ringGeo, matBrass);
        tasselRing.position.set(0, -L.riserHalfH + 0.006 * S, L.riserFrontZ - 0.004 * S);
        tasselRing.rotation.y = Math.PI * 0.5;
        animGroup.add(tasselRing);
        ringGeo.dispose();

        const tasselPivot = markNamedPart(makeBonePivot('tassel_pivot', animGroup, [0, -L.riserHalfH - 0.004 * S, L.riserFrontZ - 0.004 * S], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-45, 45] }
        }));
        const tassel = makeSkinnedTube('bow_ranger_tassel', [
            [0, 0, 0],
            [0.006 * S, -0.068 * S, 0.012 * S],
            [0.012 * S, -0.142 * S, 0.020 * S]
        ], [0.012 * S, 0.019 * S, 0.007 * S], matTassel, {
            boneCount: 3, bonePrefix: 'tassel', parent: tasselPivot, profile: 'ribbon', aspect: 0.24
        });
        for (const b of tassel.bones) {
            registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-35, 35], z: [-35, 35] } });
        }

        const charmY = limbStartY + 0.68 * limbSpanY;
        const charmZ = evalLimbZ(0.68);
        const featherGeo = makeFeatherGeo(0.115 * S, 0.032 * S, 0.007 * S, {
            segL: 5, ringPts: 6, droop: 0.014 * S, side: 'l', style: 'avian_organic'
        });
        const featherCharm = makeMesh('bow_feather_charm', featherGeo, matFeather);
        featherCharm.position.set(0.016 * S, charmY, charmZ + 0.004 * S);
        featherCharm.rotation.set(Math.PI * 0.44, 0.26, -0.22);
        animGroup.add(featherCharm);
        featherGeo.dispose();
    }

    addSocket('grip', animGroup, [0, 0, 0], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('grip_offhand', animGroup, [0, L.arrowShelfY, L.stringZ], [0, 0, 0], { provides: 'weapon_ranged' });
    addSocket('muzzle_fx', animGroup, [0, L.arrowShelfY, L.riserFrontZ + 0.055 * S], [0, 0, 0], { accepts: ['vfx_muzzle', 'vfx_trail'] });
    addAutoCollider(animGroup, { name: 'col_longbow_main', type: 'box', parentNode: animGroup, layer: 'equipment' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked', rigMetrics: {}
    });
}