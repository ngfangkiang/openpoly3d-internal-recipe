// Asset: winged_valkyrie_helmet_trophy | Pack: loot_pack | OpenPoly3D V1.0 Recipe
// Sculpted Valkyrie winged helmet trophy on a stepped Nordic plinth with feathered wings, nasal guard, brow gem core, and optional dorsal crest & laurel arcs.
// Rig: handheld_showcase (core_pivot + wing_l/r_pivot) | Socket: pickup_center | 5 Presets

export const meta = {
    id: 'winged_valkyrie_helmet_trophy',
    name: 'Winged Valkyrie Helmet Trophy',
    pack: 'loot_pack',
    archetype: 'loot_pickup',
    rigClass: 'handheld_showcase',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.30, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['collectible_pickup', 'trophy_award', 'display_relic'],
    sceneTags: ['trophy', 'valkyrie', 'helmet', 'winged', 'nordic', 'loot', 'pickup', 'relic', 'award', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 40, elevationDeg: 26, fillRatio: 0.72 },
    parameters: {
        tier: { type: 'select', group: 'style', default: 'gold', options: ['bronze', 'silver', 'gold', 'mythril'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpan: { type: 'number', group: 'proportion', default: 1.0, min: 0.78, max: 1.28, step: 0.05 },
        hasHaloCrest: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Champion Gold',
            values: { tier: 'gold', accentColor: '', wingSpan: 1.0, hasHaloCrest: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Bronze Skirmisher',
            values: { tier: 'bronze', accentColor: '', wingSpan: 0.78, hasHaloCrest: false, nightMode: false, scale: 0.80 }
        },
        grand_max: {
            label: 'Grand Mythril Sovereign',
            values: { tier: 'mythril', accentColor: '#00E5FF', wingSpan: 1.25, hasHaloCrest: true, nightMode: false, scale: 1.22 }
        },
        night_or_state: {
            label: 'Runic Night Vigil',
            values: { tier: 'gold', accentColor: '#00E5FF', wingSpan: 1.05, hasHaloCrest: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Silver Valkyrie Crestless',
            values: { tier: 'silver', accentColor: '#FF3B6B', wingSpan: 1.15, hasHaloCrest: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['valkyrie_battle_standard', 'nordic_rune_chalice', 'golden_elixir_flask', 'royal_champion_pedestal'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, inferPropVfxRoleProfile,
        makeMat, makeMesh, makeLatheProfile, makeRoundedBox, makeBeveledExtrude,
        makeTaperedTube, makeHelmetShell, evalVinylHeadPoint, makeFeatherGeo,
        makeFaceted, bakeConvexEdgeHighlight, makeCanvasDecal, mountSurfaceDecal,
        mountPivotAtLocal, makeOffsetGroup, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const tier = pick(options.tier, ['bronze', 'silver', 'gold', 'mythril'], 'gold');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpan = clamp(options.wingSpan, 0.78, 1.28, 1.0);
    const hasHaloCrest = options.hasHaloCrest !== undefined ? Boolean(options.hasHaloCrest) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ tier, accentColor, wingSpan, hasHaloCrest, nightMode, scale: S });

    const rarityMap = { bronze: 'uncommon', silver: 'rare', gold: 'epic', mythril: 'legendary' };
    inferPropVfxRoleProfile({
        id: meta.id,
        name: meta.name,
        pack: meta.pack,
        archetype: meta.archetype,
        sceneTags: meta.sceneTags,
        rarity: rarityMap[tier] || 'epic',
        hostRoleTrack: 'paladin_knight'
    });

    const PALETTES = {
        bronze: {
            helm: '#A8734A', trim: '#D49A62', featherPri: '#F2E7D5', featherSec: '#C9A882',
            cloth: '#8C333B', gem: '#FF9E2C', wood: '#5A3A22', stone: '#4E545E'
        },
        silver: {
            helm: '#C2CDD8', trim: '#E4ECF4', featherPri: '#F6FAFF', featherSec: '#B9C7D8',
            cloth: '#2F5FA8', gem: '#38BDF8', wood: '#4D3628', stone: '#454C57'
        },
        gold: {
            helm: '#D8A648', trim: '#F2CA6B', featherPri: '#FFF8EB', featherSec: '#E4C687',
            cloth: '#B83242', gem: '#00E5FF', wood: '#5E3B22', stone: '#3E444F'
        },
        mythril: {
            helm: '#A9C8E4', trim: '#E6D08A', featherPri: '#F2FAFF', featherSec: '#9BBCD8',
            cloth: '#58389A', gem: '#00E5FF', wood: '#3A3244', stone: '#343A48'
        }
    };
    const pal = PALETTES[tier] || PALETTES.gold;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        wingSpan,
        rPlinthBase: 0.146 * S,
        plinthBaseH: 0.036 * S,
        rPedestal: 0.108 * S,
        pedestalTopY: 0.122 * S,
        capTopY: 0.148 * S,
        cushionTopY: 0.164 * S,
        rStem: 0.022 * S,
        stemTopY: 0.258 * S,
        helmH: 0.215 * S,
        helmCenterY: 0.328 * S,
        helmExpand: 0.015 * S,
        helmWallThick: 0.013 * S,
        rRosette: 0.028 * S,
        rGem: 0.016 * S,
        wingLen: 0.195 * S * wingSpan,
        plaqueW: 0.104 * S,
        plaqueH: 0.044 * S,
        plaqueD: 0.012 * S
    });

    const matWood = makeMat('mat_trophy_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.72, metalness: 0.03, microKind: 'wood', aoMode: 'warm'
    });
    const matStone = makeMat('mat_trophy_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.02, microKind: 'stone', aoMode: 'cool'
    });
    const matCloth = makeMat('mat_trophy_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.84, metalness: 0.0, microKind: 'cloth_fold', aoMode: 'warm'
    });
    const matHelm = makeMat('mat_trophy_helm', 'primary_surface', {
        color: pal.helm, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, aoMode: 'warm'
    });
    const matTrim = makeMat('mat_trophy_trim', 'metal_hardware', {
        color: pal.trim, roughness: 0.22, metalness: 0.58, hdrMetalness: 0.92, aoMode: 'warm'
    });
    const matFeatherPri = makeMat('mat_trophy_feather_pri', 'primary_surface', {
        color: pal.featherPri, roughness: 0.44, metalness: 0.14, hdrMetalness: 0.28, aoMode: 'warm'
    });
    const matFeatherSec = makeMat('mat_trophy_feather_sec', 'secondary_trim', {
        color: pal.featherSec, roughness: 0.38, metalness: 0.26, hdrMetalness: 0.48, aoMode: 'warm'
    });
    const matGem = makeMat('mat_trophy_gem', 'emissive_core', {
        color: gemHex, roughness: 0.10, metalness: 0.20,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.55 : 0.32,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.32,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const matPlaqueDecal = makeCanvasDecal('mat_trophy_plaque_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#F7DC8C';
        ctx.lineWidth = 10;
        ctx.strokeRect(18, 18, w - 36, h - 36);
        ctx.strokeStyle = '#8F6424';
        ctx.lineWidth = 4;
        ctx.strokeRect(32, 32, w - 64, h - 64);

        ctx.fillStyle = '#FFF3C4';
        ctx.font = 'bold 74px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('VALKYRIE', w * 0.5, h * 0.42, w - 96);

        ctx.fillStyle = '#E6C272';
        ctx.font = 'bold 34px sans-serif';
        ctx.fillText('CHAMPION TROPHY', w * 0.5, h * 0.72, w - 104);
    }, {
        width: 512, height: 256, roughness: 0.34, metalness: 0.42, alphaTest: 0.15
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.tier] || PALETTES.gold;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_trophy_wood) matByName.mat_trophy_wood.color.set(p.wood);
        if (matByName.mat_trophy_stone) matByName.mat_trophy_stone.color.set(p.stone);
        if (matByName.mat_trophy_cloth) matByName.mat_trophy_cloth.color.set(p.cloth);
        if (matByName.mat_trophy_helm) matByName.mat_trophy_helm.color.set(p.helm);
        if (matByName.mat_trophy_trim) matByName.mat_trophy_trim.color.set(p.trim);
        if (matByName.mat_trophy_feather_pri) matByName.mat_trophy_feather_pri.color.set(p.featherPri);
        if (matByName.mat_trophy_feather_sec) matByName.mat_trophy_feather_sec.color.set(p.featherSec);
        if (matByName.mat_trophy_gem) {
            matByName.mat_trophy_gem.color.set(g);
            setDayEmissive(matByName.mat_trophy_gem, g, 0.32);
            setNightEmissive(matByName.mat_trophy_gem, g, 1.55);
        }
    });

    // ---- 1. Stepped Octagonal Trophy Plinth ----
    const plinthBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [L.rPlinthBase, 0], [L.rPlinthBase, L.plinthBaseH * 0.52],
        [L.rPlinthBase * 0.90, L.plinthBaseH], [0, L.plinthBaseH]
    ], 8));
    const plinthBaseMesh = markNamedPart(makeMesh('trophy_plinth_base', plinthBaseGeo, matWood));
    plinthBaseMesh.rotation.y = Math.PI / 8;
    animGroup.add(plinthBaseMesh);
    plinthBaseGeo.dispose();

    const pedestalGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.plinthBaseH - 0.008 * S],
        [L.rPedestal * 1.06, L.plinthBaseH - 0.008 * S],
        [L.rPedestal, L.plinthBaseH + 0.014 * S],
        [L.rPedestal * 0.90, L.pedestalTopY - 0.012 * S],
        [L.rPedestal * 0.98, L.pedestalTopY],
        [0, L.pedestalTopY]
    ], 8));
    const pedestalMesh = markNamedPart(makeMesh('trophy_pedestal_column', pedestalGeo, matStone));
    pedestalMesh.rotation.y = Math.PI / 8;
    animGroup.add(pedestalMesh);
    pedestalGeo.dispose();

    const capGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.pedestalTopY - 0.008 * S],
        [L.rPedestal * 1.12, L.pedestalTopY - 0.008 * S],
        [L.rPedestal * 1.16, L.pedestalTopY + 0.010 * S],
        [L.rPedestal * 1.02, L.capTopY],
        [0, L.capTopY]
    ], 8));
    const capMesh = makeMesh('trophy_pedestal_cap', capGeo, matTrim);
    capMesh.rotation.y = Math.PI / 8;
    animGroup.add(capMesh);
    capGeo.dispose();

    const cushionGeo = makeLatheProfile([
        [0, L.capTopY - 0.006 * S],
        [L.rPedestal * 0.86, L.capTopY - 0.006 * S],
        [L.rPedestal * 0.84, L.capTopY + 0.008 * S],
        [L.rPedestal * 0.56, L.cushionTopY],
        [0, L.cushionTopY + 0.004 * S]
    ], 16);
    animGroup.add(makeMesh('trophy_velvet_cushion', cushionGeo, matCloth));
    cushionGeo.dispose();

    const cornerStudGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.024 * S, 0.022 * S, 0.024 * S, 0.005 * S, 2, 2.3));
    for (let i = 0; i < 4; i++) {
        const ang = (i * 0.5 + 0.25) * Math.PI;
        const stud = makeMesh(`trophy_base_stud_${i + 1}`, cornerStudGeo, matTrim);
        stud.position.set(Math.cos(ang) * L.rPlinthBase * 0.86, L.plinthBaseH * 0.58, Math.sin(ang) * L.rPlinthBase * 0.86);
        stud.rotation.y = -ang;
        animGroup.add(stud);
    }
    cornerStudGeo.dispose();

    const plaqueZ = L.rPedestal * Math.cos(Math.PI / 8) + 0.005 * S;
    const plaqueGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.plaqueW, L.plaqueH, L.plaqueD, 0.003 * S, 2, 2.4));
    const plaqueMesh = markNamedPart(makeMesh('trophy_nameplate', plaqueGeo, matTrim));
    plaqueMesh.position.set(0, (L.plinthBaseH + L.pedestalTopY) * 0.5, plaqueZ);
    animGroup.add(plaqueMesh);
    plaqueGeo.dispose();

    mountSurfaceDecal('trophy_nameplate_decal', plaqueMesh, matPlaqueDecal, [L.plaqueW * 0.90, L.plaqueH * 0.82], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: animGroup
    });

    const rearSealGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.026 * S, 0], [0.028 * S, 0.007 * S], [0.020 * S, 0.011 * S], [0, 0.012 * S]
    ], 12));
    const rearSealMesh = makeMesh('trophy_rear_medallion', rearSealGeo, matTrim);
    rearSealMesh.rotation.x = -Math.PI * 0.5;
    rearSealMesh.position.set(0, (L.plinthBaseH + L.pedestalTopY) * 0.5, -(L.rPedestal * Math.cos(Math.PI / 8) - 0.002 * S));
    animGroup.add(rearSealMesh);
    rearSealGeo.dispose();

    // ---- 2. Sculpted Display Stem & Inner Stand Dome ----
    const stemGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, L.capTopY],
        [L.rStem * 2.1, L.capTopY],
        [L.rStem * 1.4, L.cushionTopY + 0.010 * S],
        [L.rStem * 0.92, L.cushionTopY + 0.036 * S],
        [L.rStem * 1.38, L.cushionTopY + 0.056 * S],
        [L.rStem * 0.95, L.cushionTopY + 0.074 * S],
        [L.rStem * 1.65, L.stemTopY],
        [0, L.stemTopY]
    ], 14));
    animGroup.add(markNamedPart(makeMesh('trophy_support_stem', stemGeo, matTrim)));
    stemGeo.dispose();

    const innerFormGeo = makeLatheProfile([
        [0, L.stemTopY - 0.010 * S],
        [L.helmH * 0.30, L.stemTopY - 0.010 * S],
        [L.helmH * 0.38, L.helmCenterY - 0.015 * S],
        [L.helmH * 0.36, L.helmCenterY + 0.048 * S],
        [L.helmH * 0.22, L.helmCenterY + 0.088 * S],
        [0, L.helmCenterY + 0.095 * S]
    ], 14);
    animGroup.add(makeMesh('trophy_inner_display_form', innerFormGeo, matStone));
    innerFormGeo.dispose();

    // ---- 3. Valkyrie Helmet Shell & Armor Hardware ----
    const helmCfg = {
        style: 'combat_helm',
        expand: L.helmExpand,
        crownExpand: L.helmExpand * 1.15,
        sideExpand: L.helmExpand,
        backExpand: L.helmExpand * 1.10,
        wallThick: L.helmWallThick,
        faceOpenHalfWDeg: 52,
        faceTopElevDeg: 22,
        faceBotElevDeg: -38,
        chinGuard: false,
        browPeak: 0.018 * S,
        browOverhang: 0.014 * S,
        crownRidge: 0.016 * S,
        cheekDropDeg: 18,
        napeDropDeg: 16,
        napeFlare: 0.014 * S
    };
    const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.helmH, helmCfg));
    const helmMesh = markNamedPart(makeMesh('valkyrie_helmet_shell', helmGeo, matHelm));
    helmMesh.position.set(0, L.helmCenterY, 0);
    animGroup.add(helmMesh);
    helmGeo.dispose();

    const evalHelmPt = (azDeg, elDeg, extraOff = 0) => {
        const pt = evalVinylHeadPoint(L.helmH, azDeg, elDeg, L.helmExpand + L.helmWallThick + extraOff);
        return [pt[0], pt[1] + L.helmCenterY, pt[2]];
    };

    // Gilded V-shaped brow diadem band
    const browPts = [];
    for (let i = -5; i <= 5; i++) {
        const az = i * 16;
        const tAbs = Math.abs(i) / 5;
        const el = 24 - 9 * tAbs;
        browPts.push(evalHelmPt(az, el, 0.004 * S));
    }
    const browBandGeo = bakeConvexEdgeHighlight(makeTaperedTube(browPts, [
        0.007 * S, 0.009 * S, 0.011 * S, 0.013 * S, 0.014 * S, 0.016 * S,
        0.014 * S, 0.013 * S, 0.011 * S, 0.009 * S, 0.007 * S
    ], 18, 8, { profile: 'd_trim', normalHint: [0, 1, 0], aspect: 0.72 }));
    animGroup.add(markNamedPart(makeMesh('valkyrie_brow_diadem', browBandGeo, matTrim)));
    browBandGeo.dispose();

    // Sculpted Norse nasal guard descending from center brow peak
    const browPeakPt = evalHelmPt(0, 22, 0.008 * S);
    const nasalShape = [
        [-0.015 * S, 0.012 * S],
        [0.015 * S, 0.012 * S],
        [0.010 * S, -0.026 * S],
        [0.006 * S, -0.068 * S],
        [0, -0.080 * S],
        [-0.006 * S, -0.068 * S],
        [-0.010 * S, -0.026 * S]
    ];
    const nasalGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(nasalShape, 0.010 * S, 0.003 * S, {
        axis: 'z', bevelSegments: 2
    }));
    const nasalMesh = markNamedPart(makeMesh('valkyrie_nasal_guard', nasalGeo, matTrim));
    nasalMesh.position.set(0, browPeakPt[1] - 0.006 * S, browPeakPt[2] + 0.004 * S);
    nasalMesh.rotation.x = 0.08;
    animGroup.add(nasalMesh);
    nasalGeo.dispose();

    // Rear crown-to-nape spine rib (back_34 detail)
    const spinePts = [];
    for (let i = 0; i <= 6; i++) {
        const el = 68 - i * 18;
        spinePts.push(evalHelmPt(180, el, 0.004 * S));
    }
    const spineGeo = bakeConvexEdgeHighlight(makeTaperedTube(spinePts, 0.008 * S, 12, 6, {
        profile: 'd_trim', normalHint: [1, 0, 0]
    }));
    animGroup.add(makeMesh('valkyrie_rear_spine_rib', spineGeo, matTrim));
    spineGeo.dispose();

    // Decorative brow & rear nape dome rivets
    const rivetGeo = new THREE.SphereGeometry(0.0065 * S, 8, 6);
    const rivetAngles = [
        [-42, 18], [42, 18], [-68, 12], [68, 12],
        [-142, -16], [142, -16], [180, -24]
    ];
    for (const [idx, [az, el]] of rivetAngles.entries()) {
        const rPt = evalHelmPt(az, el, 0.002 * S);
        const rv = makeMesh(`valkyrie_helm_rivet_${idx + 1}`, rivetGeo, matTrim);
        rv.position.set(rPt[0], rPt[1], rPt[2]);
        animGroup.add(rv);
    }
    rivetGeo.dispose();

    // ---- 4. Brow Energy Core Gem (`core_pivot`) ----
    const gemPt = evalHelmPt(0, 29, 0.009 * S);
    const corePivot = mountPivotAtLocal('core_pivot', animGroup, gemPt, {
        role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-360, 360] }
    });
    const gemBezelGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.008 * S], [L.rGem * 1.32, -0.008 * S], [L.rGem * 1.26, 0.006 * S], [L.rGem * 0.92, 0.008 * S], [0, 0.004 * S]
    ], 6));
    const gemBezelMesh = makeMesh('valkyrie_brow_gem_bezel', gemBezelGeo, matTrim);
    gemBezelMesh.rotation.x = Math.PI * 0.5;
    corePivot.add(gemBezelMesh);
    gemBezelGeo.dispose();

    const gemRawGeo = new THREE.OctahedronGeometry(L.rGem, 0);
    gemRawGeo.scale(0.82, 1.25, 0.65);
    const gemGeo = bakeConvexEdgeHighlight(makeFaceted(gemRawGeo));
    const gemMesh = markNamedPart(makeMesh('valkyrie_brow_gem', gemGeo, matGem, false));
    gemMesh.position.set(0, 0, 0.006 * S);
    corePivot.add(gemMesh);
    gemGeo.dispose();

    // ---- 5. Sculpted Feathered Valkyrie Wings (`wing_l_pivot` / `wing_r_pivot`) ----
    const rosetteGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, -0.012 * S], [L.rRosette * 1.05, -0.012 * S], [L.rRosette, 0.006 * S],
        [L.rRosette * 0.72, 0.014 * S], [0, 0.016 * S]
    ], 12));

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const templePt = evalHelmPt(sgn * 90, 10, -0.002 * S);

        const wingPivot = mountPivotAtLocal(`wing_${side}_pivot`, animGroup, templePt, {
            role: 'wing_accent',
            kind: 'rigid_pivot',
            order: 'XYZ',
            axes: ['z'],
            limitsDeg: { z: sgn > 0 ? [-10, 18] : [-18, 10] }
        });
        const wingHost = makeOffsetGroup(wingPivot, `wing_${side}_offset`, { rot: [0, 0, sgn * 0.06] });

        const rosette = markNamedPart(makeMesh(`wing_rosette_${side}`, rosetteGeo, matTrim));
        rosette.rotation.z = -sgn * Math.PI * 0.5;
        wingHost.add(rosette);

        // Swept golden leading-edge wing spar
        const sparPts = [
            [-sgn * 0.008 * S, 0, 0],
            [sgn * 0.036 * S * wingSpan, 0.045 * S, -0.018 * S],
            [sgn * 0.072 * S * wingSpan, 0.118 * S, -0.048 * S],
            [sgn * 0.095 * S * wingSpan, 0.195 * S, -0.078 * S],
            [sgn * 0.088 * S * wingSpan, 0.242 * S, -0.102 * S]
        ];
        const sparGeo = bakeConvexEdgeHighlight(makeTaperedTube(sparPts, [
            0.013 * S, 0.012 * S, 0.010 * S, 0.008 * S, 0.005 * S
        ], 14, 8, { profile: 'd_trim', normalHint: [0, 0, 1] }));
        wingHost.add(markNamedPart(makeMesh(`wing_spar_${side}`, sparGeo, matTrim)));
        sparGeo.dispose();

        // Primary flight feathers (5 fanned upward & backward)
        const primaryConfigs = [
            { ax: 0.022, ay: 0.026, az: -0.012, len: 0.145, w: 0.032, up: 0.52, sweep: 0.58, roll: 0.14 },
            { ax: 0.044, ay: 0.068, az: -0.028, len: 0.168, w: 0.035, up: 0.68, sweep: 0.66, roll: 0.16 },
            { ax: 0.066, ay: 0.116, az: -0.046, len: 0.185, w: 0.036, up: 0.84, sweep: 0.72, roll: 0.18 },
            { ax: 0.082, ay: 0.164, az: -0.066, len: 0.172, w: 0.034, up: 1.00, sweep: 0.78, roll: 0.20 },
            { ax: 0.086, ay: 0.205, az: -0.084, len: 0.142, w: 0.029, up: 1.14, sweep: 0.84, roll: 0.22 }
        ];
        for (const [fi, cfg] of primaryConfigs.entries()) {
            const fGeo = makeFeatherGeo(cfg.len * S * wingSpan, cfg.w * S, 0.007 * S, {
                side, style: 'avian_organic', droop: 0.012 * S, curveX: 0.010 * S, tipSharpness: 0.74
            });
            const fMesh = makeMesh(`wing_feather_pri_${side}_${fi + 1}`, fGeo, matFeatherPri);
            fMesh.position.set(sgn * cfg.ax * S * wingSpan, cfg.ay * S, cfg.az * S);
            fMesh.rotation.order = 'YXZ';
            fMesh.rotation.set(-cfg.up, sgn * (Math.PI * 0.5 + cfg.sweep), sgn * cfg.roll);
            wingHost.add(fMesh);
            fGeo.dispose();
        }

        // Secondary layered covert feathers (4 overlapping on outer face, offset cleanly to avoid Z-fighting)
        const secConfigs = [
            { ax: 0.016, ay: 0.014, az: 0.004, len: 0.095, w: 0.026, up: 0.44, sweep: 0.52, roll: 0.10 },
            { ax: 0.034, ay: 0.050, az: -0.010, len: 0.112, w: 0.028, up: 0.60, sweep: 0.60, roll: 0.12 },
            { ax: 0.052, ay: 0.092, az: -0.026, len: 0.118, w: 0.028, up: 0.76, sweep: 0.66, roll: 0.14 },
            { ax: 0.068, ay: 0.134, az: -0.044, len: 0.104, w: 0.025, up: 0.92, sweep: 0.72, roll: 0.16 }
        ];
        for (const [fi, cfg] of secConfigs.entries()) {
            const fGeo = makeFeatherGeo(cfg.len * S * wingSpan, cfg.w * S, 0.0065 * S, {
                side, style: 'avian_organic', droop: 0.008 * S, curveX: 0.007 * S, tipSharpness: 0.68
            });
            const fMesh = makeMesh(`wing_feather_sec_${side}_${fi + 1}`, fGeo, matFeatherSec);
            fMesh.position.set(sgn * cfg.ax * S * wingSpan, cfg.ay * S, cfg.az * S + 0.009 * S);
            fMesh.rotation.order = 'YXZ';
            fMesh.rotation.set(-cfg.up, sgn * (Math.PI * 0.5 + cfg.sweep), sgn * cfg.roll);
            wingHost.add(fMesh);
            fGeo.dispose();
        }
    }
    rosetteGeo.dispose();

    // ---- 6. Structure Toggle: Dorsal Valkyrie Crest Plume & Pedestal Laurel Arcs ----
    if (hasHaloCrest) {
        const combPts = [];
        for (let i = 0; i <= 6; i++) {
            const u = i / 6;
            const el = 38 + u * 52;
            const pt = evalHelmPt(0, el, 0.003 * S);
            combPts.push([pt[2], pt[1]]);
        }
        for (let i = 1; i <= 4; i++) {
            const el = 90 - i * 16;
            const pt = evalHelmPt(180, el, 0.003 * S);
            combPts.push([pt[2], pt[1]]);
        }
        // Build outer crest ridge profile in (z, y) plane
        const combOutline = [
            ...combPts,
            [combPts[combPts.length - 1][0] - 0.022 * S, combPts[combPts.length - 1][1] + 0.018 * S],
            [-0.088 * S, L.helmCenterY + 0.142 * S],
            [-0.012 * S, L.helmCenterY + 0.164 * S],
            [0.056 * S, L.helmCenterY + 0.148 * S],
            [combPts[0][0] + 0.008 * S, combPts[0][1] + 0.024 * S]
        ];
        const combGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(combOutline, 0.016 * S, 0.003 * S, {
            axis: 'x', bevelSegments: 2
        }));
        animGroup.add(markNamedPart(makeMesh('valkyrie_crest_comb', combGeo, matTrim)));
        combGeo.dispose();

        // Flowing horsehair crest plume sweeping aft
        const plumePts = [
            [0, L.helmCenterY + 0.145 * S, 0.048 * S],
            [0, L.helmCenterY + 0.175 * S, -0.008 * S],
            [0, L.helmCenterY + 0.162 * S, -0.085 * S],
            [0, L.helmCenterY + 0.105 * S, -0.145 * S],
            [0, L.helmCenterY + 0.028 * S, -0.168 * S]
        ];
        const plumeGeo = makeTaperedTube(plumePts, [
            0.014 * S, 0.022 * S, 0.025 * S, 0.020 * S, 0.009 * S
        ], 16, 8, { profile: 'ribbon', aspect: 1.55, normalHint: [0, 1, 0] });
        animGroup.add(markNamedPart(makeMesh('valkyrie_crest_plume', plumeGeo, matCloth)));
        plumeGeo.dispose();

        // Twin gilded pedestal laurel arcs embracing the helmet stem
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const laurelPts = [
                [sgn * L.rPedestal * 0.72, L.capTopY - 0.006 * S, 0.010 * S],
                [sgn * L.rPedestal * 1.18, L.cushionTopY + 0.038 * S, 0.004 * S],
                [sgn * L.rPedestal * 1.24, L.stemTopY + 0.012 * S, -0.006 * S],
                [sgn * L.rPedestal * 0.96, L.helmCenterY - 0.018 * S, -0.014 * S]
            ];
            const laurelGeo = bakeConvexEdgeHighlight(makeTaperedTube(laurelPts, [
                0.010 * S, 0.011 * S, 0.009 * S, 0.005 * S
            ], 12, 8, { profile: 'd_trim', normalHint: [0, 0, 1] }));
            animGroup.add(makeMesh(`trophy_laurel_arc_${side}`, laurelGeo, matTrim));
            laurelGeo.dispose();
        }
    }

    // ---- 7. Standard Socket & Colliders ----
    addSocket('pickup_center', animGroup, [0, L.helmCenterY * 0.82, 0], [0, 0, 0], { provides: 'pickup' });
    addAutoCollider([plinthBaseMesh, pedestalMesh, capMesh], {
        name: 'col_trophy_plinth', type: 'box', parentNode: animGroup, layer: 'pickup'
    });
    addAutoCollider(helmMesh, {
        name: 'col_trophy_helm', type: 'capsule', axis: 'y', parentNode: animGroup, layer: 'pickup', pad: 0.02 * S
    });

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