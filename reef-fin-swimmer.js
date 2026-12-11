// Asset: reef_fin_swimmer | Pack: underwater | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (aquatic_flyer) | Pivot: center | Align: locked
// Hydrodynamic swimming creature with articulated pectoral/pelvic/dorsal/caudal fins & skinned propulsion tail

export const meta = {
    id: 'reef_fin_swimmer',
    name: 'Reef Fin Swimmer',
    pack: 'underwater',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'water', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['swimming_creature', 'articulated_fins', 'bioluminescent_accent'],
    sceneTags: ['aquatic', 'creature', 'swimming', 'fin', 'underwater', 'reef', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'lagoon_cobalt', options: ['lagoon_cobalt', 'sunburst_coral', 'abyssal_jade'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.32, min: 1.12, max: 1.56, step: 0.11 },
        finSpan: { type: 'number', group: 'proportion', default: 0.54, min: 0.38, max: 0.68, step: 0.06 },
        crestStyle: { type: 'select', group: 'structure', default: 'sail_crest', options: ['sail_crest', 'twin_barbel', 'streamlined'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Lagoon Sail Swimmer',
            values: { colorway: 'lagoon_cobalt', accentColor: '', bodyLength: 1.32, finSpan: 0.54, crestStyle: 'sail_crest', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Juvenile Reef Dart',
            values: { colorway: 'sunburst_coral', accentColor: '', bodyLength: 1.12, finSpan: 0.38, crestStyle: 'streamlined', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Elder Tide Glider',
            values: { colorway: 'abyssal_jade', accentColor: '', bodyLength: 1.56, finSpan: 0.68, crestStyle: 'sail_crest', nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Abyssal Night Hunt',
            values: { colorway: 'abyssal_jade', accentColor: '#00E5FF', bodyLength: 1.34, finSpan: 0.56, crestStyle: 'twin_barbel', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Coral Barbel Scout',
            values: { colorway: 'sunburst_coral', accentColor: '#FF9E2C', bodyLength: 1.42, finSpan: 0.60, crestStyle: 'twin_barbel', nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['coral_arch_reef', 'abyssal_jelly_lantern', 'nautilus_shell_pickup', 'kelp_forest_cluster'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint,
        makeConformedHeadArmor, buildCreatureFacialFeatures,
        buildCreatureFin, buildCreatureTail,
        makeTaperedTube, makeCurvedPatch, makeRoundedBox, makeFaceted,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['lagoon_cobalt', 'sunburst_coral', 'abyssal_jade'], 'lagoon_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.12, 1.56, 1.32);
    const finSpan = clamp(options.finSpan, 0.38, 0.68, 0.54);
    const crestStyle = pick(options.crestStyle, ['sail_crest', 'twin_barbel', 'streamlined'], 'sail_crest');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, finSpan, crestStyle, nightMode, scale: S });

    const PALETTES = {
        lagoon_cobalt: {
            body: '#1F5E8A', belly: '#DCECF2', fin: '#2E9BB0',
            ray: '#163D59', ridge: '#4D6B7D', dark: '#152533', glow: '#00E5FF', brass: '#D4A24C'
        },
        sunburst_coral: {
            body: '#D95A45', belly: '#F9E1C3', fin: '#EE9A38',
            ray: '#8C3327', ridge: '#7A5848', dark: '#3B1E1A', glow: '#FF9E2C', brass: '#D4A24C'
        },
        abyssal_jade: {
            body: '#184D4A', belly: '#8ABBB3', fin: '#2A7F73',
            ray: '#10302E', ridge: '#3D5E5A', dark: '#0E1F21', glow: '#00E5FF', brass: '#C89B4B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.lagoon_cobalt;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.23 * S,
        chestRy: 0.27 * S,
        headLen: 0.44 * S,
        craniumW: 0.30 * S,
        craniumH: 0.25 * S,
        snoutW: 0.21 * S,
        snoutH: 0.15 * S,
        finSpan: finSpan * S,
        pelvicSpan: finSpan * 0.44 * S,
        dorsalSpan: finSpan * (crestStyle === 'sail_crest' ? 0.78 : 0.58) * S,
        tailLen: 0.74 * S,
        rPhotophore: 0.017 * S,
        rTagTube: 0.012 * S
    });

    const matBody = makeMat('mat_swimmer_body', 'organic_skin', {
        color: pal.body, roughness: 0.38, metalness: 0.06, microKind: 'scales'
    });
    const matBelly = makeMat('mat_swimmer_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.48, metalness: 0.02
    });
    const matFin = makeMat('mat_swimmer_fin', 'secondary_trim', {
        color: pal.fin, roughness: 0.44, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matRay = makeMat('mat_swimmer_ray', 'primary_surface', {
        color: pal.ray, roughness: 0.34, metalness: 0.12
    });
    const matRidge = makeMat('mat_swimmer_ridge', 'stone_mineral', {
        color: pal.ridge, roughness: 0.72, metalness: 0.04, microKind: 'horn_bone'
    });
    const matDark = makeMat('mat_swimmer_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.62, metalness: 0.05
    });
    const matBrass = makeMat('mat_swimmer_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.86
    });
    const matGlow = makeMat('mat_swimmer_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.lagoon_cobalt;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_swimmer_body) matByName.mat_swimmer_body.color.set(p.body);
        if (matByName.mat_swimmer_belly) matByName.mat_swimmer_belly.color.set(p.belly);
        if (matByName.mat_swimmer_fin) matByName.mat_swimmer_fin.color.set(p.fin);
        if (matByName.mat_swimmer_ray) matByName.mat_swimmer_ray.color.set(p.ray);
        if (matByName.mat_swimmer_ridge) matByName.mat_swimmer_ridge.color.set(p.ridge);
        if (matByName.mat_swimmer_dark) matByName.mat_swimmer_dark.color.set(p.dark);
        if (matByName.mat_swimmer_brass) matByName.mat_swimmer_brass.color.set(p.brass);
        if (matByName.mat_swimmer_glow) {
            matByName.mat_swimmer_glow.color.set(g);
            setDayEmissive(matByName.mat_swimmer_glow, g, 0.42);
            setNightEmissive(matByName.mat_swimmer_glow, g, 1.65);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-28, 28] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.78, 0.60, 0.03 * S, {
        dorsalRidge: 0.11, sternalKeel: 0.15, bellyFlat: 0.08
    });
    const torsoMesh = markNamedPart(makeMesh('swimmer_torso', torsoSpec.makeTorsoGeo(), matBody));
    bodyPivot.add(torsoMesh);

    const sMid = torsoSpec.evalAtZ(0);
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.24, L.len * 0.56, 0.011 * S, 1 / (sMid.rx * 1.04), 0, { oval: 0.86 });
    const bellyMesh = makeMesh('swimmer_belly_plastron', bellyGeo, matBelly);
    bellyMesh.rotation.x = Math.PI * 0.5;
    bellyMesh.position.set(0, sMid.botY + 0.004 * S, 0.02 * S);
    bodyPivot.add(bellyMesh);
    bellyGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const gillPt = torsoSpec.evalSurfaceAt(L.halfL * 0.54, sgn * (96 * Math.PI / 180), 0.004 * S);
        const gillGeo = makeTaperedTube(
            [[0, 0.085 * S, 0.022 * S], [sgn * 0.014 * S, 0, 0], [0, -0.085 * S, 0.022 * S]],
            [0.011 * S, 0.017 * S, 0.011 * S], 8, 6,
            { profile: 'd_trim', normalHint: [sgn, 0, 0] }
        );
        const gillMesh = makeMesh(`swimmer_gill_cover_${side}`, gillGeo, matRidge);
        gillMesh.position.set(gillPt[0], gillPt[1], gillPt[2]);
        bodyPivot.add(gillMesh);
        gillGeo.dispose();

        for (let gi = 0; gi < 2; gi++) {
            const slitZ = L.halfL * (0.43 - gi * 0.08);
            const slitPt = torsoSpec.evalSurfaceAt(slitZ, sgn * (98 * Math.PI / 180), 0.002 * S);
            const slitGeo = makeTaperedTube(
                [[0, 0.052 * S, 0.010 * S], [sgn * 0.006 * S, 0, 0], [0, -0.052 * S, 0.010 * S]],
                [0.005 * S, 0.008 * S, 0.005 * S], 6, 5,
                { profile: 'd_trim', normalHint: [sgn, 0, 0] }
            );
            const slitMesh = makeMesh(`swimmer_gill_slit_${side}${gi + 1}`, slitGeo, matDark);
            slitMesh.position.set(slitPt[0], slitPt[1], slitPt[2]);
            bodyPivot.add(slitMesh);
            slitGeo.dispose();
        }

        const latPts = [];
        for (let i = 0; i <= 5; i++) {
            const zVal = L.halfL * (0.40 - i * 0.22);
            latPts.push(torsoSpec.evalSurfaceAt(zVal, sgn * (86 * Math.PI / 180), 0.003 * S));
        }
        const latGeo = makeTaperedTube(latPts, [0.008 * S, 0.011 * S, 0.010 * S, 0.009 * S, 0.007 * S, 0.005 * S], 12, 6, {
            profile: 'd_trim', normalHint: [sgn, 0, 0]
        });
        bodyPivot.add(makeMesh(`swimmer_lateral_stripe_${side}`, latGeo, matRay));
        latGeo.dispose();

        const photoZList = [0.22, -0.08, -0.38];
        for (let pi = 0; pi < photoZList.length; pi++) {
            const pPos = torsoSpec.evalSurfaceAt(L.halfL * photoZList[pi], sgn * (82 * Math.PI / 180), 0.002 * S);
            const gemGeo = makeFaceted(new THREE.OctahedronGeometry(L.rPhotophore * (1 - pi * 0.12), 0));
            const gem = makeMesh(`swimmer_photophore_${side}${pi + 1}`, gemGeo, matGlow, false);
            gem.position.set(pPos[0], pPos[1], pPos[2]);
            gem.scale.set(0.55, 0.72, 1.35);
            bodyPivot.add(gem);
            gemGeo.dispose();
        }
    }

    const scuteZFracs = [0.64, 0.46, -0.44, -0.62];
    for (let si = 0; si < scuteZFracs.length; si++) {
        const scZ = L.halfL * scuteZFracs[si];
        const scPos = torsoSpec.evalSurfaceAt(scZ, 0, -0.004 * S);
        const scGeo = makeRoundedBox(0.054 * S, 0.028 * S, 0.085 * S, 0.010 * S, { segments: 2, smoothness: 2.3, taper: 0.72 });
        const scMesh = makeMesh(`swimmer_dorsal_scute_${si + 1}`, scGeo, matRidge);
        scMesh.position.set(scPos[0], scPos[1] + 0.008 * S, scPos[2]);
        scMesh.rotation.x = si < 2 ? -0.14 : 0.16;
        bodyPivot.add(scMesh);
        scGeo.dispose();
    }

    const tagPts = [];
    for (let ti = 0; ti <= 4; ti++) {
        const ang = (55 + ti * 18) * Math.PI / 180;
        tagPts.push(torsoSpec.evalSurfaceAt(L.halfL * 0.14, ang, 0.005 * S));
    }
    const tagBandGeo = makeTaperedTube(tagPts, L.rTagTube, 10, 6, { profile: 'strap', normalHint: [1, 0, 0] });
    bodyPivot.add(makeMesh('swimmer_tag_band_l', tagBandGeo, matBrass));
    tagBandGeo.dispose();

    const claspPos = torsoSpec.evalSurfaceAt(L.halfL * 0.14, 92 * Math.PI / 180, 0.012 * S);
    const claspGeo = makeRoundedBox(0.022 * S, 0.052 * S, 0.044 * S, 0.006 * S, { segments: 2, smoothness: 2.2 });
    const claspMesh = makeMesh('swimmer_tag_clasp_l', claspGeo, matBrass);
    claspMesh.position.set(claspPos[0], claspPos[1], claspPos[2]);
    bodyPivot.add(claspMesh);
    claspGeo.dispose();

    buildCreatureFin('swimmer_dorsal_fin', torsoSpec, matFin, {
        scale: S, placement: 'dorsal',
        zStart: L.halfL * 0.36, zEnd: -L.halfL * 0.36,
        finSpan: L.dorsalSpan, sweepBack: 0.25 * S,
        rayCount: crestStyle === 'sail_crest' ? 5 : 4,
        rayMat: matRay, parent: bodyPivot
    });

    if (crestStyle === 'sail_crest') {
        buildCreatureFin('swimmer_aft_finlet', torsoSpec, matFin, {
            scale: S, placement: 'dorsal',
            zStart: -L.halfL * 0.48, zEnd: -L.halfL * 0.76,
            finSpan: L.dorsalSpan * 0.42, sweepBack: 0.14 * S,
            rayCount: 2, rayMat: matGlow, parent: bodyPivot
        });
    }

    const finPivots = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const pPt = torsoSpec.evalSurfaceAt(L.halfL * 0.34, sgn * (108 * Math.PI / 180), -0.02 * S);
        const finPivot = markNamedPart(mountPivotAtLocal(`fin_${side}_pivot`, bodyPivot, pPt, {
            role: 'pectoral_fin', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: [-35, 35], z: [-30, 30] }
        }));
        finPivots[side] = finPivot;

        const cuffGeo = makeRoundedBox(0.075 * S, 0.062 * S, 0.14 * S, 0.022 * S, { segments: 2, smoothness: 2.4 });
        const cuffMesh = makeMesh(`swimmer_pec_cuff_${side}`, cuffGeo, matRidge);
        cuffMesh.position.set(sgn * 0.025 * S, 0, -0.01 * S);
        finPivot.add(cuffMesh);
        cuffGeo.dispose();

        buildCreatureFin(`swimmer_pectoral_${side}`, null, matFin, {
            scale: S, placement: `pectoral_${side}`,
            zStart: 0.13 * S, zEnd: -0.15 * S,
            finSpan: L.finSpan, sweepBack: 0.22 * S,
            rayCount: 5, rayMat: matRay, parent: finPivot
        });

        const spurGeo = makeTaperedTube(
            [[sgn * 0.01 * S, 0.008 * S, 0.11 * S], [sgn * L.finSpan * 0.56, -0.01 * S, 0.02 * S], [sgn * L.finSpan * 0.96, -0.03 * S, -0.14 * S]],
            [0.019 * S, 0.013 * S, 0.005 * S], 10, 6
        );
        finPivot.add(makeMesh(`swimmer_pec_spur_${side}`, spurGeo, matRay));
        spurGeo.dispose();

        const pelvPt = torsoSpec.evalSurfaceAt(-L.halfL * 0.24, sgn * (134 * Math.PI / 180), -0.015 * S);
        const pelvPivot = markNamedPart(mountPivotAtLocal(`fin_pelvic_${side}_pivot`, bodyPivot, pelvPt, {
            role: 'pelvic_fin', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: [-24, 24], z: [-22, 22] }
        }));
        buildCreatureFin(`swimmer_pelvic_${side}`, null, matFin, {
            scale: S, placement: `pectoral_${side}`,
            zStart: 0.07 * S, zEnd: -0.08 * S,
            finSpan: L.pelvicSpan, sweepBack: 0.14 * S,
            rayCount: 3, rayMat: matRay, parent: pelvPivot
        });
    }

    const analPos = torsoSpec.evalSurfaceAt(-L.halfL * 0.52, Math.PI, -0.012 * S);
    const analGeo = makeTaperedTube(
        [[0, 0.02 * S, 0.08 * S], [0, -0.09 * S, -0.03 * S], [0, -0.11 * S, -0.16 * S]],
        [0.016 * S, 0.012 * S, 0.005 * S], 8, 6,
        { profile: 'ribbon', aspect: 2.2, normalHint: [0, 1, 0] }
    );
    const analMesh = makeMesh('swimmer_anal_fin', analGeo, matFin);
    analMesh.position.set(analPos[0], analPos[1], analPos[2]);
    bodyPivot.add(analMesh);
    analGeo.dispose();

    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyPivot, [0, 0.02 * S, L.halfL - 0.04 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 20], y: [-35, 35], z: [-15, 15] }
    }));
    const headSpec = {
        headProfile: 'abyssal_predator',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.snoutW,
        snoutH: L.snoutH,
        snoutDrop: 0.025 * S
    };
    const headMesh = markNamedPart(makeMesh('swimmer_head', makeCreatureHeadLoft(headSpec), matBody));
    headPivot.add(headMesh);

    const face = buildCreatureFacialFeatures(
        headSpec, headMesh, headPivot,
        { skin: matBody, trim: matFin, horn: matRidge },
        { archetypeRole: 'abyssal_predator', irisColor: glowHex }
    );

    const browGeo = makeConformedHeadArmor(headSpec, {
        tStart: 0.06, tEnd: 0.62, spanAngleDeg: 112, thickness: 0.016 * S, clearance: 0.005 * S, crestHeight: 0.024 * S
    });
    headPivot.add(makeMesh('swimmer_brow_plate', browGeo, matRidge));
    browGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const cheekRoot = evalCreatureHeadPoint(headSpec, 0.26, sgn * 102, -0.02 * S);
        const cheekGeo = makeTaperedTube(
            [
                cheekRoot,
                [cheekRoot[0] + sgn * 0.075 * S, cheekRoot[1] - 0.01 * S, cheekRoot[2] - 0.07 * S],
                [cheekRoot[0] + sgn * 0.13 * S, cheekRoot[1] - 0.025 * S, cheekRoot[2] - 0.16 * S]
            ],
            [0.016 * S, 0.012 * S, 0.005 * S], 8, 6,
            { profile: 'ribbon', aspect: 1.9, normalHint: [0, 1, 0] }
        );
        headPivot.add(makeMesh(`swimmer_cheek_fin_${side}`, cheekGeo, matFin));
        cheekGeo.dispose();
    }

    if (crestStyle === 'sail_crest') {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const cRoot = evalCreatureHeadPoint(headSpec, 0.24, sgn * 32, -0.02 * S);
            const cGeo = makeTaperedTube(
                [
                    cRoot,
                    [cRoot[0] + sgn * 0.03 * S, cRoot[1] + 0.08 * S, cRoot[2] - 0.08 * S],
                    [cRoot[0] + sgn * 0.045 * S, cRoot[1] + 0.13 * S, cRoot[2] - 0.20 * S]
                ],
                [0.016 * S, 0.010 * S, 0.004 * S], 8, 6
            );
            headPivot.add(makeMesh(`swimmer_crest_spine_${side}`, cGeo, matRay));
            cGeo.dispose();
        }
    }

    if (crestStyle === 'twin_barbel') {
        const lureGeo = makeTaperedTube(
            [[0, 0.11 * S, 0.04 * S], [0, 0.30 * S, 0.24 * S], [0, 0.28 * S, 0.45 * S], [0, 0.18 * S, 0.54 * S]],
            [0.014 * S, 0.010 * S, 0.007 * S, 0.005 * S], 12, 6
        );
        headPivot.add(makeMesh('swimmer_lure_stalk', lureGeo, matRay));
        lureGeo.dispose();

        const bulbGeo = makeFaceted(new THREE.OctahedronGeometry(0.044 * S, 0));
        const bulbMesh = makeMesh('swimmer_lure_bulb', bulbGeo, matGlow, false);
        bulbMesh.position.set(0, 0.16 * S, 0.54 * S);
        headPivot.add(bulbMesh);
        bulbGeo.dispose();

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const bRoot = evalCreatureHeadPoint(headSpec, 0.56, sgn * 145, -0.03 * S);
            const bMid = [bRoot[0] + sgn * 0.07 * S, bRoot[1] - 0.07 * S, bRoot[2] + 0.04 * S];
            const bTip = [bRoot[0] + sgn * 0.11 * S, bRoot[1] - 0.14 * S, bRoot[2] - 0.06 * S];
            const barbelGeo = makeTaperedTube([bRoot, bMid, bTip], [0.013 * S, 0.008 * S, 0.004 * S], 10, 6);
            headPivot.add(makeMesh(`swimmer_barbel_${side}`, barbelGeo, matFin));
            barbelGeo.dispose();

            const tipGeo = makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0));
            const tipMesh = makeMesh(`swimmer_barbel_tip_${side}`, tipGeo, matGlow, false);
            tipMesh.position.set(bTip[0], bTip[1], bTip[2]);
            headPivot.add(tipMesh);
            tipGeo.dispose();
        }
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matBody, {
        scale: S, style: 'aquatic_propulsion', name: 'swimmer_tail',
        length: L.tailLen, rMid: 0.078 * S, rTip: 0.030 * S,
        boneCount: 3, bonePrefix: 'tail'
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_swim', kind: 'skinned_bone', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-38, 38] } });
    }

    for (let ki = 0; ki < 2; ki++) {
        const keelGeo = makeRoundedBox(0.024 * S, 0.038 * S, 0.095 * S, 0.008 * S, { segments: 2, smoothness: 2.3, taper: 0.65 });
        const keelMesh = makeMesh(`swimmer_tail_keel_${ki + 1}`, keelGeo, matRidge);
        keelMesh.position.set(0, (0.068 - ki * 0.018) * S, -0.06 * S);
        tailRes.bones[ki].add(keelMesh);
        keelGeo.dispose();
    }

    buildCreatureFin('swimmer_caudal_fluke', null, matFin, {
        scale: S, placement: 'caudal',
        zStart: 0.12 * S, zEnd: -0.12 * S,
        finSpan: L.finSpan * 0.78, sweepBack: 0.28 * S,
        embed: 0.025 * S, rayCount: 5, rayMat: matRay,
        parent: tailRes.tipBone
    });

    const flukeGlowGeo = makeFaceted(new THREE.OctahedronGeometry(0.024 * S, 0));
    const flukeGlow = makeMesh('swimmer_fluke_glow', flukeGlowGeo, matGlow, false);
    flukeGlow.position.set(0, 0, -0.04 * S);
    flukeGlow.scale.set(0.55, 1.35, 1.2);
    tailRes.tipBone.add(flukeGlow);
    flukeGlowGeo.dispose();

    addSocket('head_top', headPivot, [0, 0.15 * S, 0.09 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.04 * S, L.headLen * 0.74], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(torsoMesh, { name: 'col_swimmer_body', type: 'capsule', axis: 'z', parentNode: bodyPivot, layer: 'creature' });
    addAutoCollider(finPivots.l, { name: 'col_fin_l', type: 'box', parentNode: finPivots.l, layer: 'creature' });
    addAutoCollider(finPivots.r, { name: 'col_fin_r', type: 'box', parentNode: finPivots.r, layer: 'creature' });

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