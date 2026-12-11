// Asset: great_white_shark | Pack: underwater | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi apex great white shark with countershading, 5 gill slits, articulated pectorals, skinned propulsion tail, and optional dorsal telemetry tag + flank scars.

export const meta = {
    id: 'great_white_shark',
    name: 'Great White Shark',
    pack: 'underwater',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'water', clearanceRadius: 1.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['swimming_creature', 'apex_predator', 'aquatic_mount'],
    sceneTags: ['shark', 'great_white', 'aquatic', 'underwater', 'predator', 'ocean', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ocean_slate', options: ['ocean_slate', 'deep_pelagic', 'albino_ghost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.65, min: 1.35, max: 1.95, step: 0.15 },
        finSpan: { type: 'number', group: 'proportion', default: 0.58, min: 0.44, max: 0.72, step: 0.07 },
        hasBattleScarsAndTag: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Apex Great White', values: { colorway: 'ocean_slate', accentColor: '', bodyLength: 1.65, finSpan: 0.58, hasBattleScarsAndTag: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Juvenile Reef Shark', values: { colorway: 'ocean_slate', accentColor: '', bodyLength: 1.35, finSpan: 0.44, hasBattleScarsAndTag: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Leviathan Megalodon', values: { colorway: 'deep_pelagic', accentColor: '', bodyLength: 1.95, finSpan: 0.72, hasBattleScarsAndTag: true, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Midnight Telemetry Hunt', values: { colorway: 'deep_pelagic', accentColor: '#00E5FF', bodyLength: 1.65, finSpan: 0.65, hasBattleScarsAndTag: true, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Ghost White Marauder', values: { colorway: 'albino_ghost', accentColor: '#FF9E2C', bodyLength: 1.8, finSpan: 0.65, hasBattleScarsAndTag: false, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['hammerhead_shark', 'manta_ray_glider', 'coral_reef_arch', 'abyssal_diver_rig'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, buildCreatureFacialFeatures,
        buildCreatureFin, buildCreatureTail, makeTaperedTube, makeCurvedPatch,
        makeLoftSurface, makeRoundedBox, makeFaceted, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ocean_slate', 'deep_pelagic', 'albino_ghost'], 'ocean_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.35, 1.95, 1.65);
    const finSpan = clamp(options.finSpan, 0.44, 0.72, 0.58);
    const hasBattleScarsAndTag = options.hasBattleScarsAndTag !== undefined ? Boolean(options.hasBattleScarsAndTag) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, finSpan, hasBattleScarsAndTag, nightMode, scale: S });

    const PALETTES = {
        ocean_slate: { dorsal: '#4A5D6E', belly: '#EAF0F4', finDark: '#2D3B47', tag: '#D94B38', scar: '#B8C7D1', eyeIris: '#111820', glow: '#00E5FF' },
        deep_pelagic: { dorsal: '#2B3A4D', belly: '#D6E2EC', finDark: '#1A2430', tag: '#E09F3E', scar: '#95AAB8', eyeIris: '#0B1926', glow: '#00E5FF' },
        albino_ghost: { dorsal: '#D8E0E6', belly: '#F7FAFC', finDark: '#9EB0BD', tag: '#C93B4B', scar: '#E6B8B8', eyeIris: '#B8323B', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.ocean_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.28 * S,
        chestRy: 0.31 * S,
        headLen: 0.56 * S,
        headW: 0.34 * S,
        headH: 0.28 * S,
        snoutW: 0.21 * S,
        snoutH: 0.14 * S,
        finSpan: finSpan * S,
        tailLen: 0.82 * S,
        dorsalSpan: finSpan * 0.88 * S,
        tagThick: 0.036 * S,
        tagH: 0.11 * S,
        tagLen: 0.15 * S,
        hasBattleScarsAndTag
    });

    const matDorsal = makeMat('mat_shark_dorsal', 'organic_skin', { color: pal.dorsal, roughness: 0.44, metalness: 0.04, microKind: 'hide_wrinkle', aoMode: 'cool' });
    const matBelly = makeMat('mat_shark_belly', 'organic_skin', { color: pal.belly, roughness: 0.50, metalness: 0.02, aoMode: 'warm' });
    const matFinDark = makeMat('mat_shark_fin_dark', 'secondary_trim', { color: pal.finDark, roughness: 0.48, metalness: 0.05, microKind: 'hide_wrinkle', aoMode: 'cool' });
    const matGill = makeMat('mat_shark_gill', 'secondary_trim', { color: '#18222B', roughness: 0.74, metalness: 0.02 });
    const matGum = makeMat('mat_shark_gum', 'organic_skin', { color: '#9E4452', roughness: 0.34, metalness: 0.02 });
    const matTeeth = makeMat('mat_shark_teeth', 'stone_mineral', { color: '#F8F4EC', roughness: 0.28, metalness: 0.05 });
    const matHardware = makeMat('mat_shark_hardware', 'metal_hardware', { color: '#C89B42', roughness: 0.28, metalness: 0.55, hdrMetalness: 0.85 });
    const matTagBody = makeMat('mat_shark_tag_body', 'cloth_accent', { color: pal.tag, roughness: 0.58, metalness: 0.04 });
    const matScar = makeMat('mat_shark_scar', 'organic_skin', { color: pal.scar, roughness: 0.62, metalness: 0.01 });
    const matGlow = makeMat('mat_shark_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const matTagDecal = makeCanvasDecal('mat_shark_tag_decal', (ctx, w, h) => {
        ctx.fillStyle = '#1E252D';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#E09F3E';
        ctx.lineWidth = Math.max(4, w * 0.03);
        ctx.strokeRect(w * 0.06, h * 0.08, w * 0.88, h * 0.84);
        ctx.fillStyle = '#F7FAFC';
        ctx.font = `bold ${Math.round(h * 0.34)}px monospace`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('APEX-07', w * 0.5, h * 0.42, w * 0.78);
        ctx.fillStyle = '#00E5FF';
        ctx.font = `bold ${Math.round(h * 0.18)}px sans-serif`;
        ctx.fillText('TRACKING', w * 0.5, h * 0.74, w * 0.76);
    }, { width: 256, height: 192, roughness: 0.38, metalness: 0.05, transparent: false });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ocean_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_shark_dorsal) matByName.mat_shark_dorsal.color.set(p.dorsal);
        if (matByName.mat_shark_belly) matByName.mat_shark_belly.color.set(p.belly);
        if (matByName.mat_shark_fin_dark) matByName.mat_shark_fin_dark.color.set(p.finDark);
        if (matByName.mat_shark_tag_body) matByName.mat_shark_tag_body.color.set(p.tag);
        if (matByName.mat_shark_scar) matByName.mat_shark_scar.color.set(p.scar);
        if (matByName.mat_shark_glow) {
            matByName.mat_shark_glow.color.set(g);
            setDayEmissive(matByName.mat_shark_glow, g, 0.35);
            setNightEmissive(matByName.mat_shark_glow, g, 1.65);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 20], y: [-35, 35], z: [-25, 25] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.84, 0.54, 0.025 * S, {
        dorsalRidge: 0.14,
        sternalKeel: 0.10,
        bellyFlat: 0.12,
        muscleProfile: { pectoralBulge: 0.12, ribFluting: 0.05, flankTuck: 0.08, haunchFlare: 0.06 }
    });
    const torsoMesh = markNamedPart(makeMesh('shark_torso', torsoSpec.makeTorsoGeo(), matDorsal));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.42);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.45);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.48, L.len * 0.62, 0.012 * S, 1 / (sMid.rx * 0.96), 0, { oval: 0.88, segX: 12, segY: 10 });
    const bellyMesh = makeMesh('shark_belly_patch', bellyGeo, matBelly);
    bellyMesh.rotation.x = Math.PI * 0.5;
    bellyMesh.position.set(0, sMid.botY + 0.005 * S, -0.02 * S);
    bodyPivot.add(bellyMesh);
    bellyGeo.dispose();

    const chestBellyGeo = makeCurvedPatch(sFront.rx * 1.32, L.len * 0.34, 0.012 * S, 1 / (sFront.rx * 0.98), 0, { oval: 0.85, segX: 10, segY: 8 });
    const chestBellyMesh = makeMesh('shark_chest_belly', chestBellyGeo, matBelly);
    chestBellyMesh.rotation.x = Math.PI * 0.5;
    chestBellyMesh.position.set(0, sFront.botY + 0.006 * S, L.halfL * 0.42);
    bodyPivot.add(chestBellyMesh);
    chestBellyGeo.dispose();

    const spinePts = [];
    for (let i = 0; i <= 5; i++) {
        const z = -L.halfL * (0.12 + 0.62 * (i / 5));
        const p = torsoSpec.evalSurfaceAt(z, 0, -0.004 * S);
        spinePts.push(p);
    }
    const spineGeo = makeTaperedTube(spinePts, [0.022 * S, 0.018 * S, 0.015 * S, 0.013 * S, 0.011 * S, 0.009 * S], 10, 6, { profile: 'd_trim', normalHint: [0, 1, 0] });
    bodyPivot.add(makeMesh('shark_spine_ridge', spineGeo, matFinDark));
    spineGeo.dispose();

    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const latPts = [];
        for (let i = 0; i <= 6; i++) {
            const z = L.halfL * (0.36 - 1.06 * (i / 6));
            latPts.push(torsoSpec.evalSurfaceAt(z, sgn * (92 * Math.PI / 180), -0.003 * S));
        }
        const latGeo = makeTaperedTube(latPts, [0.009 * S, 0.011 * S, 0.012 * S, 0.011 * S, 0.009 * S, 0.007 * S, 0.006 * S], 12, 6, { profile: 'd_trim', normalHint: [sgn, 0, 0] });
        bodyPivot.add(makeMesh(`shark_lateral_line_${sideTag}`, latGeo, matFinDark));
        latGeo.dispose();

        for (let g = 0; g < 5; g++) {
            const zGill = L.halfL * (0.68 - g * 0.056);
            const gTop = torsoSpec.evalSurfaceAt(zGill + 0.006 * S, sgn * (74 * Math.PI / 180), 0.002 * S);
            const gMid = torsoSpec.evalSurfaceAt(zGill - 0.008 * S, sgn * (96 * Math.PI / 180), 0.003 * S);
            const gBot = torsoSpec.evalSurfaceAt(zGill + 0.006 * S, sgn * (118 * Math.PI / 180), 0.002 * S);
            const rSlit = (0.0085 - g * 0.0005) * S;
            const gillGeo = makeTaperedTube([gTop, gMid, gBot], [rSlit * 0.65, rSlit, rSlit * 0.65], 6, 6, { profile: 'd_trim', normalHint: [sgn, 0, 0] });
            bodyPivot.add(makeMesh(`shark_gill_${sideTag}_${g}`, gillGeo, matGill));
            gillGeo.dispose();
        }
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyPivot, [0, 0.015 * S, L.halfL - 0.04 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-32, 32], z: [-14, 14] }
    }));
    const headSpec = {
        headProfile: 'abyssal_predator',
        headLen: L.headLen,
        craniumW: L.headW,
        craniumH: L.headH,
        snoutW: L.snoutW,
        snoutH: L.snoutH,
        snoutDrop: 0.01 * S,
        browRidge: 0.10,
        cheekboneFlare: 0.08
    };
    const headMesh = markNamedPart(makeMesh('shark_head', makeCreatureHeadLoft(headSpec), matDorsal));
    headPivot.add(headMesh);

    const face = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matDorsal,
        primary: matDorsal,
        trim: matFinDark,
        gum: matGum,
        teeth: matTeeth
    }, {
        archetypeRole: 'abyssal_predator',
        irisColor: pal.eyeIris,
        pupilShape: 'round',
        gumColor: '#9E4452',
        browFierceness: 0.72,
        jawOpenRatio: 0.34,
        hasArticulatedJaw: true,
        fangPairs: 5
    });

    const snoutBellyGeo = makeCurvedPatch(L.snoutW * 0.92, L.headLen * 0.56, 0.010 * S, 1 / (L.snoutW * 0.85), 0, { oval: 0.86, segX: 8, segY: 6 });
    const snoutBelly = makeMesh('shark_snout_ventral', snoutBellyGeo, matBelly);
    snoutBelly.rotation.x = Math.PI * 0.5 + 0.14;
    snoutBelly.position.set(0, -L.headH * 0.34, L.headLen * 0.44);
    headPivot.add(snoutBelly);
    snoutBellyGeo.dispose();

    for (const sgn of [-1, 1]) {
        const sideTag = sgn > 0 ? 'l' : 'r';
        const browGeo = makeTaperedTube([
            [sgn * L.headW * 0.36, L.headH * 0.24, L.headLen * 0.14],
            [sgn * L.headW * 0.44, L.headH * 0.20, L.headLen * 0.32],
            [sgn * L.snoutW * 0.42, L.headH * 0.12, L.headLen * 0.54]
        ], [0.014 * S, 0.018 * S, 0.009 * S], 8, 6, { profile: 'd_trim', normalHint: [sgn, 0.4, 0] });
        headPivot.add(makeMesh(`shark_brow_ridge_${sideTag}`, browGeo, matFinDark));
        browGeo.dispose();

        const jawMuscGeo = makeTaperedTube([
            [sgn * L.headW * 0.36, -0.01 * S, L.headLen * 0.12],
            [sgn * L.headW * 0.32, -0.07 * S, L.headLen * 0.26]
        ], [0.022 * S, 0.016 * S], 6, 6);
        headPivot.add(makeMesh(`shark_jaw_muscle_${sideTag}`, jawMuscGeo, matDorsal));
        jawMuscGeo.dispose();
    }

    buildCreatureFin('shark_dorsal_fin', torsoSpec, matDorsal, {
        scale: S, placement: 'dorsal',
        zStart: 0.26 * S, zEnd: -0.22 * S,
        finSpan: L.dorsalSpan, sweepBack: 0.24 * S,
        thickness: 0.044 * S, embed: 0.03 * S,
        rayCount: 0, parent: bodyPivot
    });

    buildCreatureFin('shark_dorsal_fin_2', torsoSpec, matFinDark, {
        scale: S, placement: 'dorsal',
        zStart: -L.halfL * 0.48, zEnd: -L.halfL * 0.68,
        finSpan: L.finSpan * 0.22, sweepBack: 0.10 * S,
        thickness: 0.020 * S, embed: 0.025 * S,
        rayCount: 0, parent: bodyPivot
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const pPt = torsoSpec.evalSurfaceAt(L.halfL * 0.30, sgn * (112 * Math.PI / 180), -0.028 * S);
        const finPivot = markNamedPart(mountPivotAtLocal(`fin_${side}_pivot`, bodyPivot, pPt, {
            role: 'pectoral_fin', order: 'XYZ', axes: ['y', 'z'], limitsDeg: { y: [-28, 28], z: [-22, 22] }
        }));
        buildCreatureFin(`shark_pectoral_${side}`, null, matDorsal, {
            scale: S, placement: `pectoral_${side}`,
            zStart: 0.18 * S, zEnd: -0.16 * S,
            finSpan: L.finSpan, sweepBack: 0.28 * S,
            thickness: 0.038 * S, embed: 0.025 * S,
            rayCount: 0, parent: finPivot
        });
        const collarGeo = makeTaperedTube([
            [-sgn * 0.02 * S, 0.015 * S, 0.14 * S],
            [sgn * 0.04 * S, 0.005 * S, 0],
            [-sgn * 0.02 * S, -0.01 * S, -0.14 * S]
        ], [0.024 * S, 0.032 * S, 0.022 * S], 8, 6);
        finPivot.add(makeMesh(`shark_pectoral_collar_${side}`, collarGeo, matFinDark));
        collarGeo.dispose();

        const pelvRoot = torsoSpec.evalSurfaceAt(-L.halfL * 0.34, sgn * (134 * Math.PI / 180), -0.022 * S);
        const pelvSpan = L.finSpan * 0.32;
        const pelvGeo = makeLoftSurface([
            pelvRoot,
            [pelvRoot[0] + sgn * pelvSpan * 0.55, pelvRoot[1] - pelvSpan * 0.20, pelvRoot[2] - pelvSpan * 0.35],
            [pelvRoot[0] + sgn * pelvSpan, pelvRoot[1] - pelvSpan * 0.36, pelvRoot[2] - pelvSpan * 0.72]
        ], [
            { t: 0, profile: 'airfoil', thickness: 0.024 * S, chord: 0.16 * S },
            { t: 0.55, profile: 'airfoil', thickness: 0.016 * S, chord: 0.11 * S },
            { t: 1, profile: 'airfoil', thickness: 0.007 * S, chord: 0.04 * S }
        ], { tubularSeg: 6, radialSeg: 8, normalHint: [0, 1, 0], binormalHint: [0, 0, 1] });
        bodyPivot.add(makeMesh(`shark_pelvic_${side}`, pelvGeo, matFinDark));
        pelvGeo.dispose();
    }

    const analRoot = torsoSpec.evalSurfaceAt(-L.halfL * 0.58, Math.PI, -0.02 * S);
    const analSpan = L.finSpan * 0.22;
    const analGeo = makeLoftSurface([
        analRoot,
        [0, analRoot[1] - analSpan * 0.55, analRoot[2] - analSpan * 0.36],
        [0, analRoot[1] - analSpan, analRoot[2] - analSpan * 0.76]
    ], [
        { t: 0, profile: 'airfoil', thickness: 0.020 * S, chord: 0.12 * S },
        { t: 0.55, profile: 'airfoil', thickness: 0.013 * S, chord: 0.08 * S },
        { t: 1, profile: 'airfoil', thickness: 0.006 * S, chord: 0.03 * S }
    ], { tubularSeg: 5, radialSeg: 8, normalHint: [1, 0, 0], binormalHint: [0, 0, 1] });
    bodyPivot.add(makeMesh('shark_anal_fin', analGeo, matFinDark));
    analGeo.dispose();

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matDorsal, {
        scale: S, style: 'aquatic_propulsion', name: 'shark_tail',
        length: L.tailLen, rMid: 0.088 * S, rTip: 0.036 * S, boneCount: 3, bonePrefix: 'tail'
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_swim', kind: 'skinned_bone', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-35, 35] } });
    }

    const keelBone = tailRes.bones[1] || tailRes.tipBone;
    for (const sgn of [-1, 1]) {
        const keelGeo = makeTaperedTube([
            [sgn * 0.038 * S, 0, 0.14 * S],
            [sgn * 0.078 * S, 0, 0],
            [sgn * 0.036 * S, 0, -0.14 * S]
        ], [0.010 * S, 0.016 * S, 0.008 * S], 8, 6, { profile: 'd_trim', normalHint: [0, 1, 0] });
        keelBone.add(makeMesh(`shark_caudal_keel_${sgn > 0 ? 'l' : 'r'}`, keelGeo, matFinDark));
        keelGeo.dispose();
    }

    buildCreatureFin('shark_caudal_fluke', null, matFinDark, {
        scale: S, placement: 'caudal',
        zStart: 0.15 * S, zEnd: -0.15 * S,
        finSpan: L.finSpan * 0.88, sweepBack: 0.34 * S,
        thickness: 0.036 * S, embed: 0.028 * S,
        rayCount: 0, parent: tailRes.tipBone
    });

    const precaudalGeo = makeTaperedTube([[0, 0.025 * S, 0.10 * S], [0, 0.042 * S, 0], [0, 0.025 * S, -0.06 * S]], [0.012 * S, 0.016 * S, 0.010 * S], 6, 6, { profile: 'd_trim', normalHint: [0, 1, 0] });
    tailRes.tipBone.add(makeMesh('shark_precaudal_ridge', precaudalGeo, matDorsal));
    precaudalGeo.dispose();

    if (L.hasBattleScarsAndTag) {
        const tagY = sMid.topY + L.dorsalSpan * 0.44;
        const tagZ = -0.03 * S;
        const tagX = 0.026 * S;
        const tagGeo = makeRoundedBox(L.tagThick, L.tagH, L.tagLen, 0.008 * S, { segments: 2, smoothness: 2.3 });
        const tagMesh = markNamedPart(makeMesh('shark_tag_housing', tagGeo, matTagBody));
        tagMesh.position.set(tagX, tagY, tagZ);
        bodyPivot.add(tagMesh);
        tagGeo.dispose();

        mountSurfaceDecal('shark_tag_decal', tagMesh, matTagDecal, [L.tagLen * 0.76, L.tagH * 0.68], {
            face: '+x', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: bodyPivot
        });

        const rTagBolt = 0.010 * S;
        for (const [idx, yOff] of [-0.032 * S, 0.032 * S].entries()) {
            const boltGeo = makeTaperedTube([
                [-0.032 * S, tagY + yOff, tagZ],
                [tagX + L.tagThick * 0.42, tagY + yOff, tagZ]
            ], [rTagBolt, rTagBolt], 4, 8);
            bodyPivot.add(makeMesh(`shark_tag_bolt_${idx}`, boltGeo, matHardware));
            boltGeo.dispose();
        }

        const antGeo = makeTaperedTube([
            [tagX, tagY + L.tagH * 0.42, tagZ - 0.03 * S],
            [tagX + 0.012 * S, tagY + L.tagH * 0.42 + 0.10 * S, tagZ - 0.08 * S],
            [tagX + 0.018 * S, tagY + L.tagH * 0.42 + 0.18 * S, tagZ - 0.14 * S]
        ], [0.008 * S, 0.005 * S, 0.003 * S], 8, 6);
        bodyPivot.add(makeMesh('shark_tag_antenna', antGeo, matHardware));
        antGeo.dispose();

        const rBeacon = 0.018 * S;
        const beaconGeo = makeFaceted(new THREE.OctahedronGeometry(rBeacon, 0));
        const beacon = makeMesh('shark_tag_beacon', beaconGeo, matGlow, false);
        beacon.position.set(tagX, tagY + L.tagH * 0.50 + rBeacon * 0.45, tagZ + 0.036 * S);
        bodyPivot.add(beacon);

        for (let sc = 0; sc < 3; sc++) {
            const zBase = L.halfL * (0.14 - sc * 0.11);
            const p0 = torsoSpec.evalSurfaceAt(zBase + 0.05 * S, -(64 * Math.PI / 180), 0.003 * S);
            const p1 = torsoSpec.evalSurfaceAt(zBase, -(84 * Math.PI / 180), 0.004 * S);
            const p2 = torsoSpec.evalSurfaceAt(zBase - 0.06 * S, -(104 * Math.PI / 180), 0.003 * S);
            const scarGeo = makeTaperedTube([p0, p1, p2], [0.005 * S, 0.009 * S, 0.005 * S], 8, 6, { profile: 'd_trim', normalHint: [-1, 0, 0] });
            bodyPivot.add(makeMesh(`shark_scar_${sc}`, scarGeo, matScar));
            scarGeo.dispose();
        }
    }

    addSocket('head_top', headPivot, [0, L.headH * 0.62, L.headLen * 0.22], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.04 * S, L.headLen * 0.72], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('saddle_seat', bodyPivot, [0, sRear.topY + 0.03 * S, 0.34 * S], [0, 0, 0], { accepts: ['character_rider'] });

    addAutoCollider(animGroup, { name: 'col_shark_body', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: { tailLength: Number(L.tailLen.toFixed(4)) }
    });
}