// Asset: abyssal_angler_oarfish | Pack: underwater | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (aquatic_flyer) | Rig: aquatic_flyer | Pivot: center (locked)
// Silhouette: Ribbon-bodied deep-sea oarfish with crimson crown crest, angler esca lantern, pelvic oar-streamers, and vertical ribbon tail.

export const meta = {
    id: 'abyssal_angler_oarfish',
    name: 'Abyssal Angler Oarfish',
    pack: 'underwater',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'water', clearanceRadius: 1.65, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['swimming_creature', 'bioluminescent_lure', 'aquatic_mount'],
    sceneTags: ['aquatic', 'oarfish', 'anglerfish', 'abyssal', 'bioluminescent', 'underwater', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'abyssal_silver', options: ['abyssal_silver', 'crimson_trench', 'void_opal'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.55, min: 1.25, max: 1.85, step: 0.10 },
        finSpan: { type: 'number', group: 'proportion', default: 0.52, min: 0.38, max: 0.66, step: 0.04 },
        lureStyle: { type: 'select', group: 'structure', default: 'lantern_esca', options: ['lantern_esca', 'twin_filaments', 'none'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Abyssal Sovereign', values: { colorway: 'abyssal_silver', accentColor: '', bodyLength: 1.55, finSpan: 0.52, lureStyle: 'lantern_esca', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Trench Juvenile', values: { colorway: 'crimson_trench', accentColor: '', bodyLength: 1.25, finSpan: 0.38, lureStyle: 'none', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elder Hadal Wyrm', values: { colorway: 'void_opal', accentColor: '', bodyLength: 1.85, finSpan: 0.66, lureStyle: 'twin_filaments', nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Midnight Esca Hunt', values: { colorway: 'abyssal_silver', accentColor: '#00E5FF', bodyLength: 1.60, finSpan: 0.54, lureStyle: 'lantern_esca', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Solar Flare Ribbon', values: { colorway: 'crimson_trench', accentColor: '#FF9E2C', bodyLength: 1.70, finSpan: 0.60, lureStyle: 'twin_filaments', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['abyssal_lantern_jelly', 'coral_reef_seahorse', 'sunken_tide_shrine', 'deep_sea_nautilus_sub'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, makeCanvasDecal, mountSurfaceDecal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureFin, buildCreatureTail, makeTaperedTube, makeCurvedPatch, makeLatheProfile,
        makeSmoothBlob, makeFaceted, makeBeveledExtrude,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abyssal_silver', 'crimson_trench', 'void_opal'], 'abyssal_silver');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.25, 1.85, 1.55);
    const finSpan = clamp(options.finSpan, 0.38, 0.66, 0.52);
    const lureStyle = pick(options.lureStyle, ['lantern_esca', 'twin_filaments', 'none'], 'lantern_esca');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, finSpan, lureStyle, nightMode, scale: S });

    const PALETTES = {
        abyssal_silver: { body: '#244058', belly: '#C8DCE8', fin: '#D43F52', ridge: '#1A2433', metal: '#D4A24C', glow: '#00E5FF' },
        crimson_trench: { body: '#4A1F2F', belly: '#EBC8B8', fin: '#E66A3A', ridge: '#281620', metal: '#D9A75A', glow: '#FF9E2C' },
        void_opal: { body: '#28224A', belly: '#B8B0DC', fin: '#8B3FB8', ridge: '#18142E', metal: '#B8C4D0', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.abyssal_silver;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.19 * S,
        chestRy: 0.30 * S,
        headLen: 0.45 * S,
        finSpan: finSpan * S,
        tailLen: (0.86 + (bodyLength - 1.25) * 0.25) * S,
        rBulb: 0.044 * S,
        rPod: 0.015 * S
    });

    const matBody = makeMat('mat_oar_body', 'organic_skin', {
        color: pal.body, roughness: 0.42, metalness: 0.08, microKind: 'scales', aoMode: 'cool'
    });
    const matBelly = makeMat('mat_oar_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.48, metalness: 0.04, aoMode: 'warm'
    });
    const matFin = makeMat('mat_oar_fin', 'secondary_trim', {
        color: pal.fin, roughness: 0.54, metalness: 0.03, microKind: 'cloth_fold'
    });
    const matRidge = makeMat('mat_oar_ridge', 'stone_mineral', {
        color: pal.ridge, roughness: 0.86, metalness: 0.04, microKind: 'horn_bone'
    });
    const matHardware = makeMat('mat_oar_hardware', 'metal_hardware', {
        color: pal.metal, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.82
    });
    const matGlass = makeMat('mat_oar_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_oar_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.42,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.42,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matLateralDecal = makeCanvasDecal('mat_oar_lateral_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 6;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(24, h * 0.5);
        ctx.lineTo(w - 24, h * 0.5);
        ctx.stroke();
        for (let i = 0; i < 6; i++) {
            const x = 36 + i * ((w - 72) / 5);
            ctx.fillStyle = glowHex;
            ctx.beginPath();
            ctx.arc(x, h * 0.5, 9, 0, Math.PI * 2);
            ctx.fill();
            ctx.strokeStyle = 'rgba(255,255,255,0.65)';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(x - 10, h * 0.28);
            ctx.lineTo(x + 8, h * 0.5);
            ctx.lineTo(x - 10, h * 0.72);
            ctx.stroke();
        }
    }, {
        width: 256, height: 128, roughness: 0.24, metalness: 0.10,
        transparent: true, alphaTest: 0.15,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.25 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.25,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abyssal_silver;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_oar_body) matByName.mat_oar_body.color.set(p.body);
        if (matByName.mat_oar_belly) matByName.mat_oar_belly.color.set(p.belly);
        if (matByName.mat_oar_fin) matByName.mat_oar_fin.color.set(p.fin);
        if (matByName.mat_oar_ridge) matByName.mat_oar_ridge.color.set(p.ridge);
        if (matByName.mat_oar_hardware) matByName.mat_oar_hardware.color.set(p.metal);
        if (matByName.mat_oar_glow) {
            matByName.mat_oar_glow.color.set(g);
            setDayEmissive(matByName.mat_oar_glow, g, 0.42);
            setNightEmissive(matByName.mat_oar_glow, g, 1.65);
        }
        if (matByName.mat_oar_lateral_decal) {
            setDayEmissive(matByName.mat_oar_lateral_decal, g, 0.28);
            setNightEmissive(matByName.mat_oar_lateral_decal, g, 1.25);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 20], y: [-35, 35], z: [-25, 25] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.74, 0.58, 0.035 * S, {
        dorsalRidge: 0.16, sternalKeel: 0.18, bellyFlat: 0.05
    });
    const torsoMesh = markNamedPart(makeMesh('oarfish_torso', torsoSpec.makeTorsoGeo(), matBody));
    bodyPivot.add(torsoMesh);

    const sMid = torsoSpec.evalAtZ(0);
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.26, L.len * 0.62, 0.011 * S, 1 / (sMid.rx * 1.02), 0, { oval: 0.88 });
    const bellyMesh = makeMesh('oarfish_belly_keel', bellyGeo, matBelly);
    bellyMesh.rotation.x = Math.PI * 0.5;
    bellyMesh.position.set(0, sMid.botY + 0.005 * S, 0.02 * S);
    bodyPivot.add(bellyMesh);
    bellyGeo.dispose();

    const plateFracs = [0.36, 0.14, -0.08, -0.32, -0.56];
    for (let i = 0; i < plateFracs.length; i++) {
        const pz = L.halfL * plateFracs[i];
        const topPt = torsoSpec.evalSurfaceAt(pz, 0, -0.012 * S);
        const pScale = 1 - i * 0.11;
        const scuteGeo = makeBeveledExtrude([
            [-0.036 * S * pScale, 0],
            [0.036 * S * pScale, 0],
            [0.018 * S * pScale, 0.044 * S * pScale],
            [-0.028 * S * pScale, 0.032 * S * pScale]
        ], 0.026 * S * pScale, 0.005 * S, { axis: 'x', bevelSegments: 2 });
        const scute = makeMesh(`oarfish_dorsal_scute_${i + 1}`, scuteGeo, matRidge);
        scute.position.set(topPt[0], topPt[1], topPt[2]);
        scute.rotation.x = -0.18;
        bodyPivot.add(scute);
        scuteGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        for (let gIdx = 0; gIdx < 2; gIdx++) {
            const gz = L.halfL * (0.58 - gIdx * 0.11);
            const gPt = torsoSpec.evalSurfaceAt(gz, sgn * (94 * Math.PI / 180), 0.004 * S);
            const gH = (0.105 - gIdx * 0.020) * S;
            const gillGeo = makeTaperedTube([
                [0, gH, 0.026 * S],
                [sgn * 0.014 * S, 0, 0],
                [0, -gH, 0.026 * S]
            ], [0.009 * S, 0.016 * S, 0.009 * S], 10, 6, { profile: 'd_trim', normalHint: [sgn, 0, 0] });
            const gill = makeMesh(`oarfish_gill_${side}_${gIdx + 1}`, gillGeo, gIdx === 0 ? matRidge : matFin);
            gill.position.set(gPt[0], gPt[1], gPt[2]);
            bodyPivot.add(gill);
            gillGeo.dispose();
        }

        const podFracs = [0.28, 0.08, -0.12, -0.32, -0.52];
        for (let pIdx = 0; pIdx < podFracs.length; pIdx++) {
            const fz = L.halfL * podFracs[pIdx];
            const fPt = torsoSpec.evalSurfaceAt(fz, sgn * (88 * Math.PI / 180), -0.004 * S);
            const bezelGeo = new THREE.CylinderGeometry(L.rPod * 1.25, L.rPod * 1.45, 0.012 * S, 8);
            const bezel = makeMesh(`oarfish_photophore_bezel_${side}_${pIdx + 1}`, bezelGeo, matRidge);
            bezel.position.set(fPt[0], fPt[1], fPt[2]);
            bezel.rotation.z = sgn * Math.PI * 0.5;
            bodyPivot.add(bezel);
            bezelGeo.dispose();

            const podGeo = makeFaceted(new THREE.OctahedronGeometry(L.rPod * (1 - pIdx * 0.08), 0));
            const pod = makeMesh(`oarfish_photophore_${side}_${pIdx + 1}`, podGeo, matGlow, false);
            pod.position.set(fPt[0] + sgn * 0.006 * S, fPt[1], fPt[2]);
            bodyPivot.add(pod);
            podGeo.dispose();
        }

        mountSurfaceDecal(`oarfish_flank_decal_${side}`, torsoMesh, matLateralDecal, [L.len * 0.42, 0.095 * S], {
            face: side === 'l' ? '+x' : '-x',
            surfaceOffset: 0.0045,
            offsetUV: [-0.04 * S, 0.035 * S],
            conformToSurface: 'auto',
            parent: bodyPivot
        });
    }

    const asymPt = torsoSpec.evalSurfaceAt(L.halfL * 0.16, 62 * Math.PI / 180, -0.010 * S);
    for (let b = 0; b < 3; b++) {
        const bRad = (0.028 - b * 0.006) * S;
        const barnGeo = makeLatheProfile([
            [0, 0], [bRad * 1.25, 0], [bRad * 1.05, bRad * 0.75], [bRad * 0.65, bRad * 1.25], [0, bRad * 1.25]
        ], 8);
        const barn = makeMesh(`oarfish_asym_barnacle_${b + 1}`, barnGeo, matRidge);
        barn.position.set(asymPt[0] + 0.008 * S, asymPt[1] + (b - 1) * 0.022 * S, asymPt[2] - b * 0.026 * S);
        barn.rotation.set((rand() - 0.5) * 0.18, 0.15 * b, -1.15);
        bodyPivot.add(barn);
        barnGeo.dispose();
    }
    const asymPearlGeo = makeFaceted(new THREE.OctahedronGeometry(0.020 * S, 0));
    const asymPearl = makeMesh('oarfish_asym_pearl_glow', asymPearlGeo, matGlow, false);
    asymPearl.position.set(asymPt[0] + 0.026 * S, asymPt[1] + 0.008 * S, asymPt[2] - 0.012 * S);
    bodyPivot.add(asymPearl);
    asymPearlGeo.dispose();

    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyPivot, [0, 0.025 * S, L.halfL - 0.04 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 20], y: [-35, 35], z: [-15, 15] }
    }));
    const headSpec = {
        headProfile: 'abyssal_predator',
        headLen: L.headLen,
        craniumW: 0.25 * S,
        craniumH: 0.28 * S,
        snoutW: 0.18 * S,
        snoutH: 0.15 * S,
        snoutDrop: 0.035 * S,
        browRidge: 0.14,
        orbitIndent: 0.10
    };
    const headMesh = markNamedPart(makeMesh('oarfish_head', makeCreatureHeadLoft(headSpec), matBody));
    headPivot.add(headMesh);

    const face = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matBody, trim: matFin, horn: matRidge, trimDark: matRidge
    }, {
        archetypeRole: 'abyssal_predator',
        irisColor: glowHex,
        pupilShape: 'slit',
        fangPairs: 4,
        hasArticulatedJaw: true,
        jawOpenRatio: 0.22
    });

    const jawMount = face?.jawHost || face?.jawPivot || headPivot;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const barbelGeo = makeTaperedTube([
            [sgn * 0.036 * S, -0.025 * S, 0.11 * S],
            [sgn * 0.068 * S, -0.105 * S, 0.08 * S],
            [sgn * 0.095 * S, -0.185 * S, -0.02 * S],
            [sgn * 0.072 * S, -0.245 * S, -0.14 * S]
        ], [0.013 * S, 0.010 * S, 0.007 * S, 0.004 * S], 10, 6);
        const barbel = makeMesh(`oarfish_chin_barbel_${side}`, barbelGeo, matFin);
        jawMount.add(barbel);
        barbelGeo.dispose();
    }

    const crownAnchors = [0.22, 0.34, 0.46, 0.58];
    for (let c = 0; c < crownAnchors.length; c++) {
        const rootPt = evalCreatureHeadPoint(headSpec, crownAnchors[c], 0, -0.016 * S);
        const rLen = (0.34 - c * 0.045) * S;
        const tiltX = c === 1 ? 0.022 * S : 0;
        const rayGeo = makeTaperedTube([
            [rootPt[0], rootPt[1], rootPt[2]],
            [tiltX * 0.5, rootPt[1] + rLen * 0.58, rootPt[2] - rLen * 0.22],
            [tiltX, rootPt[1] + rLen * 0.92, rootPt[2] - rLen * 0.72],
            [tiltX * 1.2, rootPt[1] + rLen * 0.80, rootPt[2] - rLen * 1.12]
        ], [0.015 * S, 0.011 * S, 0.007 * S, 0.004 * S], 10, 6);
        headPivot.add(makeMesh(`oarfish_crown_ray_${c + 1}`, rayGeo, c % 2 === 0 ? matFin : matHardware));
        rayGeo.dispose();
    }
    const crownWebGeo = makeBeveledExtrude([
        [0.02 * S, 0.09 * S],
        [0.14 * S, 0.11 * S],
        [-0.08 * S, 0.36 * S],
        [-0.28 * S, 0.31 * S],
        [-0.14 * S, 0.10 * S]
    ], 0.012 * S, 0.003 * S, { axis: 'x', bevelSegments: 2 });
    const crownWeb = makeMesh('oarfish_crown_membrane', crownWebGeo, matFin);
    headPivot.add(crownWeb);
    crownWebGeo.dispose();

    if (lureStyle !== 'none') {
        const lureBase = evalCreatureHeadPoint(headSpec, 0.52, 0, -0.014 * S);
        const lurePivot = markNamedPart(makeBonePivot('lure_pivot', headPivot, lureBase, {
            role: 'angler_lure', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-22, 22], y: [-28, 28], z: [-18, 18] }
        }));

        if (lureStyle === 'lantern_esca') {
            const stalkGeo = makeTaperedTube([
                [0, -0.015 * S, 0],
                [0, 0.21 * S, 0.14 * S],
                [0, 0.24 * S, 0.34 * S],
                [0, 0.10 * S, 0.46 * S]
            ], [0.015 * S, 0.011 * S, 0.008 * S, 0.006 * S], 14, 6);
            lurePivot.add(makeMesh('oarfish_lure_stalk', stalkGeo, matRidge));
            stalkGeo.dispose();

            const collarGeo = makeLatheProfile([
                [0, -0.012 * S], [0.024 * S, -0.012 * S], [0.028 * S, 0.008 * S], [0.016 * S, 0.020 * S], [0, 0.020 * S]
            ], 10);
            const collar = makeMesh('oarfish_lure_collar', collarGeo, matHardware);
            collar.position.set(0, 0.10 * S, 0.46 * S);
            lurePivot.add(collar);
            collarGeo.dispose();

            const coreGeo = makeFaceted(new THREE.OctahedronGeometry(L.rBulb, 0));
            const coreMesh = makeMesh('oarfish_lure_esca_core', coreGeo, matGlow, false);
            coreMesh.position.set(0, 0.055 * S, 0.46 * S);
            lurePivot.add(coreMesh);
            coreGeo.dispose();

            const domeGeo = makeLatheProfile([
                [0, -0.064 * S], [0.044 * S, -0.050 * S], [0.068 * S, -0.012 * S],
                [0.064 * S, 0.032 * S], [0.032 * S, 0.056 * S], [0, 0.060 * S]
            ], 14);
            const domeMesh = makeMesh('oarfish_lure_glass_dome', domeGeo, matGlass, false);
            domeMesh.position.set(0, 0.055 * S, 0.46 * S);
            lurePivot.add(domeMesh);
            domeGeo.dispose();

            for (let t = -1; t <= 1; t++) {
                const tendrilGeo = makeTaperedTube([
                    [t * 0.018 * S, 0.015 * S, 0.46 * S],
                    [t * 0.032 * S, -0.045 * S, 0.44 * S],
                    [t * 0.020 * S, -0.095 * S, 0.41 * S]
                ], [0.005 * S, 0.004 * S, 0.0025 * S], 8, 5);
                lurePivot.add(makeMesh(`oarfish_lure_tendril_${t + 2}`, tendrilGeo, matGlow, false));
                tendrilGeo.dispose();
            }
        } else {
            for (const side of ['l', 'r']) {
                const sgn = side === 'l' ? 1 : -1;
                const asymLift = side === 'l' ? 0.045 * S : 0;
                const filGeo = makeTaperedTube([
                    [sgn * 0.014 * S, -0.015 * S, 0],
                    [sgn * 0.085 * S, 0.19 * S + asymLift, 0.16 * S],
                    [sgn * 0.135 * S, 0.20 * S + asymLift, 0.36 * S],
                    [sgn * 0.115 * S, 0.09 * S + asymLift * 0.6, 0.48 * S]
                ], [0.012 * S, 0.009 * S, 0.006 * S, 0.004 * S], 12, 6);
                lurePivot.add(makeMesh(`oarfish_twin_stalk_${side}`, filGeo, matHardware));
                filGeo.dispose();

                const orbGeo = makeLatheProfile([
                    [0, -0.036 * S], [0.026 * S, -0.018 * S], [0.030 * S, 0.008 * S], [0.014 * S, 0.032 * S], [0, 0.038 * S]
                ], 10);
                const orb = makeMesh(`oarfish_twin_orb_${side}`, orbGeo, matGlow, false);
                orb.position.set(sgn * 0.115 * S, 0.075 * S + asymLift * 0.6, 0.48 * S);
                lurePivot.add(orb);
                orbGeo.dispose();
            }
        }
    }

    buildCreatureFin('oarfish_dorsal_ribbon', torsoSpec, matFin, {
        scale: S, placement: 'dorsal',
        zStart: L.halfL * 0.62, zEnd: -L.halfL * 0.72,
        finSpan: L.finSpan * 0.58, sweepBack: 0.28 * S,
        rayCount: 7, rayMat: matHardware, parent: bodyPivot
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const pPt = torsoSpec.evalSurfaceAt(L.halfL * 0.38, sgn * (106 * Math.PI / 180), -0.02 * S);
        const finPivot = markNamedPart(makeBonePivot(`fin_${side}_pivot`, bodyPivot, pPt, {
            role: 'pectoral_fin', kind: 'skinned_bone', order: 'XYZ', axes: ['y', 'z'],
            limitsDeg: { y: [-30, 30], z: [-25, 25] }
        }));

        const bossGeo = makeSmoothBlob(0.034 * S, { scaleX: 0.85, scaleY: 0.75, scaleZ: 1.35, seed: sgn > 0 ? 11 : 23 });
        finPivot.add(makeMesh(`oarfish_fin_boss_${side}`, bossGeo, matRidge));
        bossGeo.dispose();

        buildCreatureFin(`oarfish_pectoral_${side}`, null, matFin, {
            scale: S, placement: `pectoral_${side}`,
            zStart: 0.13 * S, zEnd: -0.13 * S,
            finSpan: L.finSpan, sweepBack: 0.22 * S,
            rayCount: 5, rayMat: matHardware, parent: finPivot
        });

        const pelvPt = torsoSpec.evalSurfaceAt(L.halfL * 0.22, sgn * (152 * Math.PI / 180), -0.018 * S);
        const oarGeo = makeTaperedTube([
            [pelvPt[0], pelvPt[1] + 0.015 * S, pelvPt[2]],
            [pelvPt[0] + sgn * 0.08 * S, pelvPt[1] - 0.16 * S, pelvPt[2] - 0.18 * S],
            [pelvPt[0] + sgn * 0.12 * S, pelvPt[1] - 0.28 * S, pelvPt[2] - 0.44 * S],
            [pelvPt[0] + sgn * 0.09 * S, pelvPt[1] - 0.31 * S, pelvPt[2] - 0.66 * S]
        ], [0.012 * S, 0.009 * S, 0.007 * S, 0.005 * S], 12, 6);
        bodyPivot.add(makeMesh(`oarfish_pelvic_oar_${side}`, oarGeo, matHardware));
        oarGeo.dispose();

        const padGeo = makeBeveledExtrude([
            [-0.012 * S, 0], [0.012 * S, 0], [0.036 * S, -0.085 * S], [0, -0.145 * S], [-0.036 * S, -0.085 * S]
        ], 0.010 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 });
        const padMesh = makeMesh(`oarfish_pelvic_paddle_${side}`, padGeo, matFin);
        padMesh.position.set(pelvPt[0] + sgn * 0.09 * S, pelvPt[1] - 0.31 * S, pelvPt[2] - 0.65 * S);
        padMesh.rotation.set(1.18, sgn * 0.22, sgn * 0.18);
        bodyPivot.add(padMesh);
        padGeo.dispose();
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matBody, {
        scale: S, style: 'ribbon_vertical', name: 'oarfish_tail',
        length: L.tailLen, rMid: 0.072 * S, rTip: 0.026 * S, aspect: 1.65,
        boneCount: 4, bonePrefix: 'tail'
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_swim', kind: 'skinned_bone', order: 'XYZ', axes: ['y'], limitsDeg: { y: [-35, 35] } });
    }

    for (let tf = 1; tf <= 2; tf++) {
        const hostBone = tailRes.bones[tf];
        if (hostBone) {
            const finletGeo = makeBeveledExtrude([
                [0.08 * S, 0], [-0.10 * S, 0], [-0.15 * S, (0.14 - tf * 0.025) * S], [0.02 * S, (0.10 - tf * 0.02) * S]
            ], 0.012 * S, 0.003 * S, { axis: 'x', bevelSegments: 2 });
            const finlet = makeMesh(`oarfish_tail_finlet_${tf}`, finletGeo, matFin);
            finlet.position.set(0, (0.048 - tf * 0.010) * S, -0.04 * S);
            hostBone.add(finlet);
            finletGeo.dispose();
        }
    }

    buildCreatureFin('oarfish_caudal_fluke', null, matFin, {
        scale: S, placement: 'caudal',
        zStart: 0.11 * S, zEnd: -0.11 * S,
        finSpan: L.finSpan * 0.78, sweepBack: 0.32 * S,
        embed: 0.025 * S, rayCount: 5, rayMat: matGlow, parent: tailRes.tipBone
    });

    addSocket('head_top', headPivot, [0, 0.16 * S, 0.08 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.04 * S, L.headLen * 0.75], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('saddle_mount', bodyPivot, [0, sMid.topY + 0.02 * S, L.halfL * 0.08], [0, 0, 0], { accepts: ['character_rider'] });

    addAutoCollider(animGroup, { name: 'col_oarfish_body', type: 'capsule', axis: 'z', parentNode: animGroup, layer: 'creature' });
    addAutoCollider(headMesh, { name: 'col_oarfish_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });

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