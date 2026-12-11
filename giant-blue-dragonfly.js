// Asset: giant_blue_dragonfly | Pack: insects_micro | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (2C aquatic_flyer) | Rig: aquatic_flyer | Pivot: center (locked)
// Features: 4 airfoil translucent wings, segmented skinned abdomen, 6 articulated legs, compound eyes

export const meta = {
    id: 'giant_blue_dragonfly',
    name: 'Giant Blue Dragonfly',
    pack: 'insects_micro',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 1.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flying_insect', 'translucent_wings', 'articulated_abdomen', 'compound_eyes'],
    sceneTags: ['insect', 'dragonfly', 'flyer', 'blue', 'arthropod', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'sapphire_azure', options: ['sapphire_azure', 'emerald_hawker', 'cobalt_emperor'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 0.85, min: 0.65, max: 1.05, step: 0.05 },
        wingSpan: { type: 'number', group: 'proportion', default: 1.80, min: 1.35, max: 2.25, step: 0.10 },
        crestStyle: { type: 'select', group: 'structure', default: 'royal_crown', options: ['royal_crown', 'sleek_streamline', 'spined_sentinel'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Sapphire Emperor', values: { colorway: 'sapphire_azure', accentColor: '', bodyLength: 0.85, wingSpan: 1.80, crestStyle: 'royal_crown', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Emerald Darner', values: { colorway: 'emerald_hawker', accentColor: '', bodyLength: 0.65, wingSpan: 1.35, crestStyle: 'sleek_streamline', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Titan Cobalt Hawker', values: { colorway: 'cobalt_emperor', accentColor: '', bodyLength: 1.05, wingSpan: 2.25, crestStyle: 'spined_sentinel', nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Bioluminescent Dusk', values: { colorway: 'sapphire_azure', accentColor: '#00E5FF', bodyLength: 0.85, wingSpan: 1.85, crestStyle: 'royal_crown', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Amber Meadow Glider', values: { colorway: 'emerald_hawker', accentColor: '#FF9E2C', bodyLength: 0.95, wingSpan: 2.05, crestStyle: 'sleek_streamline', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['golden_scarab_beetle', 'giant_monarch_butterfly', 'bioluminescent_lily_pad', 'chitin_mantis_guardian'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        createCreatureTorsoSpec, makeCreatureHeadLoft, buildCreatureFacialFeatures,
        buildCreatureTail, makeLoftSurface, makeTaperedTube, makeCurvedPatch,
        makeRoundedBox, makeSmoothBlob, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['sapphire_azure', 'emerald_hawker', 'cobalt_emperor'], 'sapphire_azure');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 0.65, 1.05, 0.85);
    const wingSpan = clamp(options.wingSpan, 1.35, 2.25, 1.80);
    const crestStyle = pick(options.crestStyle, ['royal_crown', 'sleek_streamline', 'spined_sentinel'], 'royal_crown');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, wingSpan, crestStyle, nightMode, scale: S });

    const PALETTES = {
        sapphire_azure: { primary: '#1E6FD9', dark: '#10284D', belly: '#7EC8F5', wing: '#8AD8FF', vein: '#153B73', eye: '#00B8E6', brass: '#D4A24C', glow: '#00E5FF' },
        emerald_hawker: { primary: '#1D8F72', dark: '#0E3830', belly: '#8CE0C8', wing: '#9BF0D8', vein: '#124D40', eye: '#2CE6B8', brass: '#D8A652', glow: '#38FFC6' },
        cobalt_emperor: { primary: '#254AC9', dark: '#131D4F', belly: '#7CA3F0', wing: '#99B8FF', vein: '#1B2D73', eye: '#3B9EFF', brass: '#C99B42', glow: '#66C2FF' }
    };
    const pal = PALETTES[colorway] || PALETTES.sapphire_azure;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.19 * S,
        chestRy: 0.21 * S,
        headLen: 0.34 * S,
        wingHalfSpan: wingSpan * 0.5 * S,
        foreChord: 0.23 * S,
        hindChord: 0.27 * S,
        wingThick: 0.014 * S,
        tailLen: (bodyLength * 1.48) * S,
        legLen: 0.36 * S,
        hipH: 0.26 * S,
        rEye: 0.105 * S,
        rVein: 0.009 * S,
        rLeg: 0.015 * S
    });

    const matChitin = makeMat('mat_df_chitin', 'primary_surface', {
        color: pal.primary, roughness: 0.34, metalness: 0.22, hdrMetalness: 0.58,
        clearcoat: 0.35, clearcoatRoughness: 0.22, microKind: 'scales'
    });
    const matChitinDark = makeMat('mat_df_chitin_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.44, metalness: 0.18, hdrMetalness: 0.45, microKind: 'panel_lines'
    });
    const matBelly = makeMat('mat_df_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.52, metalness: 0.04
    });
    const matBrass = makeMat('mat_df_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.85
    });
    const matWing = makeMat('mat_df_wing_glass', 'glass_clear', {
        color: pal.wing, roughness: 0.11, metalness: 0.14, transparent: true, opacity: 0.48,
        depthWrite: false, clearcoat: 0.55, clearcoatRoughness: 0.12
    });
    const matVein = makeMat('mat_df_wing_vein', 'secondary_trim', {
        color: pal.vein, roughness: 0.30, metalness: 0.36, hdrMetalness: 0.65
    });
    const matEye = makeMat('mat_df_eye', 'glass_clear', {
        color: pal.eye, roughness: 0.09, metalness: 0.26, clearcoat: 0.70, clearcoatRoughness: 0.08
    });
    const matGlow = makeMat('mat_df_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matThoraxDecal = makeCanvasDecal('mat_df_thorax_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#E6F7FF';
        ctx.fillStyle = glowHex;
        ctx.lineWidth = w * 0.035;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.10);
        ctx.lineTo(w * 0.80, h * 0.48);
        ctx.lineTo(w * 0.5, h * 0.90);
        ctx.lineTo(w * 0.20, h * 0.48);
        ctx.closePath();
        ctx.globalAlpha = 0.85;
        ctx.fill();
        ctx.globalAlpha = 1.0;
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.24);
        ctx.lineTo(w * 0.66, h * 0.48);
        ctx.lineTo(w * 0.5, h * 0.74);
        ctx.lineTo(w * 0.34, h * 0.48);
        ctx.closePath();
        ctx.fillStyle = '#0D2245';
        ctx.fill();
    }, {
        size: 256, roughness: 0.24, metalness: 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.sapphire_azure;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_df_chitin) matByName.mat_df_chitin.color.set(p.primary);
        if (matByName.mat_df_chitin_dark) matByName.mat_df_chitin_dark.color.set(p.dark);
        if (matByName.mat_df_belly) matByName.mat_df_belly.color.set(p.belly);
        if (matByName.mat_df_wing_glass) matByName.mat_df_wing_glass.color.set(p.wing);
        if (matByName.mat_df_wing_vein) matByName.mat_df_wing_vein.color.set(p.vein);
        if (matByName.mat_df_eye) matByName.mat_df_eye.color.set(p.eye);
        if (matByName.mat_df_brass) matByName.mat_df_brass.color.set(p.brass);
        if (matByName.mat_df_glow) {
            matByName.mat_df_glow.color.set(g);
            setDayEmissive(matByName.mat_df_glow, g, 0.38);
            setNightEmissive(matByName.mat_df_glow, g, 1.65);
        }
        if (matByName.mat_df_thorax_decal) {
            setDayEmissive(matByName.mat_df_thorax_decal, g, 0.18);
            setNightEmissive(matByName.mat_df_thorax_decal, g, 0.95);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-28, 28] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.76, 0.58, 0.04 * S, {
        dorsalRidge: 0.14, sternalKeel: 0.18
    });
    const thoraxMesh = markNamedPart(makeMesh('dragonfly_thorax', torsoSpec.makeTorsoGeo({
        tubularSeg: lodSeg(14, 8), radialSeg: lodSeg(12, 8)
    }), matChitin));
    bodyPivot.add(thoraxMesh);

    const sMid = torsoSpec.evalAtZ(0);
    const sFront = torsoSpec.evalAtZ(L.halfL * 0.58);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.56);

    const bellyGeo = makeCurvedPatch(sMid.rx * 1.24, L.len * 0.62, 0.012 * S, 1 / (sMid.rx * 1.05), 0, { oval: 0.85, segX: 8, segY: 8 });
    const bellyMesh = makeMesh('dragonfly_sternum', bellyGeo, matBelly);
    bellyMesh.rotation.x = Math.PI * 0.5;
    bellyMesh.position.set(0, sMid.botY + 0.005 * S, 0);
    bodyPivot.add(bellyMesh);
    bellyGeo.dispose();

    const carapaceGeo = makeCurvedPatch(sMid.rx * 1.32, L.len * 0.54, 0.014 * S, 1 / (sMid.rx * 1.15), 0.35 / S, { oval: 0.78, segX: 8, segY: 8 });
    const carapaceMesh = makeMesh('dragonfly_dorsal_carapace', carapaceGeo, matChitinDark);
    carapaceMesh.rotation.x = -Math.PI * 0.5;
    carapaceMesh.position.set(0, sMid.topY + 0.006 * S, 0.02 * S);
    bodyPivot.add(carapaceMesh);
    carapaceGeo.dispose();

    mountSurfaceDecal('dragonfly_thorax_insignia', carapaceMesh, matThoraxDecal, [sMid.rx * 0.72, L.len * 0.24], {
        face: '+y', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: bodyPivot
    });

    const collarPts = [];
    const rCollarX = sFront.rx * 0.88;
    const rCollarY = sFront.ry * 0.86;
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        collarPts.push([Math.cos(a) * rCollarX, sFront.cy + Math.sin(a) * rCollarY, L.halfL * 0.68]);
    }
    const collarGeo = makeTaperedTube(collarPts, 0.018 * S, lodSeg(14, 8), 6, { closed: true, profile: 'round' });
    bodyPivot.add(makeMesh('dragonfly_prothorax_collar', collarGeo, matBrass));
    collarGeo.dispose();

    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        for (const [idx, zOff] of [0.16, -0.06].entries()) {
            const pTop = torsoSpec.evalSurfaceAt((zOff + 0.08) * L.halfL, sgn * (48 * Math.PI / 180), 0.005 * S);
            const pMid = torsoSpec.evalSurfaceAt(zOff * L.halfL, sgn * (88 * Math.PI / 180), 0.006 * S);
            const pBot = torsoSpec.evalSurfaceAt((zOff - 0.10) * L.halfL, sgn * (128 * Math.PI / 180), 0.005 * S);
            const ribGeo = makeTaperedTube([pTop, pMid, pBot], [0.009 * S, 0.015 * S, 0.009 * S], 8, 6, {
                profile: 'd_trim', normalHint: [sgn, 0, 0]
            });
            bodyPivot.add(makeMesh(`dragonfly_pleuron_rib_${side}_${idx + 1}`, ribGeo, matChitinDark));
            ribGeo.dispose();
        }
    }

    if (crestStyle === 'royal_crown') {
        for (const [idx, sgn] of [-1, 0, 1].entries()) {
            const cBase = torsoSpec.evalSurfaceAt(L.halfL * (0.48 - Math.abs(sgn) * 0.12), sgn * (22 * Math.PI / 180), -0.01 * S);
            const cGeo = makeTaperedTube([
                cBase,
                [cBase[0] + sgn * 0.04 * S, cBase[1] + 0.075 * S, cBase[2] - 0.03 * S],
                [cBase[0] + sgn * 0.07 * S, cBase[1] + 0.12 * S, cBase[2] - 0.11 * S]
            ], [0.022 * S, 0.014 * S, 0.004 * S], 8, 6, { profile: 'd_trim', normalHint: [0, 1, 0] });
            bodyPivot.add(makeMesh(`dragonfly_royal_crest_${idx + 1}`, cGeo, idx === 1 ? matBrass : matChitin));
            cGeo.dispose();
        }
    } else if (crestStyle === 'spined_sentinel') {
        for (let i = 0; i < 4; i++) {
            const zS = L.halfL * (0.44 - i * 0.28);
            const spBase = torsoSpec.evalSurfaceAt(zS, 0, -0.012 * S);
            const spH = (0.11 - i * 0.014) * S;
            const spGeo = makeTaperedTube([
                spBase,
                [0, spBase[1] + spH * 0.65, spBase[2] - 0.03 * S],
                [0, spBase[1] + spH, spBase[2] - 0.10 * S]
            ], [0.020 * S, 0.012 * S, 0.003 * S], 6, 5, { profile: 'd_trim', normalHint: [0, 1, 0] });
            bodyPivot.add(makeMesh(`dragonfly_dorsal_spine_${i + 1}`, spGeo, i % 2 === 0 ? matChitinDark : matBrass));
            spGeo.dispose();
        }
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyPivot, [0, 0.02 * S, L.halfL - 0.03 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-24, 24], y: [-40, 40], z: [-18, 18] }
    }));

    const headSpec = {
        headProfile: 'arthropod_insect',
        headLen: L.headLen,
        craniumW: 0.34 * S,
        craniumH: 0.27 * S,
        snoutW: 0.18 * S,
        snoutH: 0.14 * S,
        snoutDrop: 0.04 * S
    };
    const headMesh = markNamedPart(makeMesh('dragonfly_head', makeCreatureHeadLoft(headSpec), matChitin));
    headPivot.add(headMesh);

    const face = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matChitin, trim: matChitinDark, horn: matBrass
    }, {
        archetypeRole: 'arthropod_insect', irisColor: glowHex, skipEyes: true
    });

    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const eyeGeo = makeSmoothBlob(L.rEye, { wSeg: lodSeg(14, 10), hSeg: lodSeg(12, 8), amp: 0.02, scaleX: 0.92, scaleY: 1.12, scaleZ: 1.05, seed: sgn > 0 ? 11 : 17 });
        const eyeMesh = markNamedPart(makeMesh(`dragonfly_compound_eye_${side}`, eyeGeo, matEye));
        eyeMesh.position.set(sgn * 0.115 * S, 0.035 * S, 0.11 * S);
        eyeMesh.rotation.set(0.08, sgn * 0.22, -sgn * 0.12);
        headPivot.add(eyeMesh);
        eyeGeo.dispose();

        const rimPts = [];
        for (let i = 0; i < 10; i++) {
            const a = (i / 10) * Math.PI * 2;
            rimPts.push([sgn * 0.088 * S + Math.cos(a) * 0.014 * S, 0.035 * S + Math.sin(a) * L.rEye * 0.98, 0.095 * S + Math.cos(a) * L.rEye * 0.92]);
        }
        const rimGeo = makeTaperedTube(rimPts, 0.011 * S, 10, 6, { closed: true });
        headPivot.add(makeMesh(`dragonfly_eye_rim_${side}`, rimGeo, matBrass));
        rimGeo.dispose();

        const antGeo = makeTaperedTube([
            [sgn * 0.038 * S, 0.045 * S, 0.19 * S],
            [sgn * 0.085 * S, 0.095 * S, 0.27 * S],
            [sgn * 0.145 * S, 0.075 * S, 0.34 * S]
        ], [0.008 * S, 0.005 * S, 0.0025 * S], 8, 5);
        headPivot.add(makeMesh(`dragonfly_antenna_${side}`, antGeo, matChitinDark));
        antGeo.dispose();
    }

    for (const [idx, ox] of [-0.032, 0, 0.032].entries()) {
        const ocellus = makeMesh(`dragonfly_ocellus_${idx + 1}`, makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0)), matGlow, false);
        ocellus.position.set(ox * S, 0.122 * S, (0.14 + (idx === 1 ? 0.022 : 0)) * S);
        headPivot.add(ocellus);
    }

    function buildDragonflyWing(side, isFore) {
        const sgn = side === 'l' ? 1 : -1;
        const span = isFore ? L.wingHalfSpan : L.wingHalfSpan * 0.90;
        const chord = isFore ? L.foreChord : L.hindChord;
        const rootZ = isFore ? 0.07 * S : -0.09 * S;
        const rootY = isFore ? sMid.topY - 0.025 * S : sMid.topY - 0.038 * S;
        const rootX = sgn * (sMid.rx * 0.78);
        const pivotName = isFore ? `wing_${side}_pivot` : `wing_hind_${side}_pivot`;

        const wingPivot = markNamedPart(makeBonePivot(pivotName, bodyPivot, [rootX, rootY, rootZ], {
            role: isFore ? 'wing_fore_flap' : 'wing_hind_flap',
            kind: 'skinned_bone',
            order: 'XYZ',
            axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-25, 25], y: [-18, 18], z: sgn > 0 ? [-42, 48] : [-48, 42] }
        }));

        const dihedral = isFore ? sgn * 0.11 : -sgn * 0.04;
        const sweepY = isFore ? sgn * 0.09 : -sgn * 0.12;
        const wingOff = makeOffsetGroup(wingPivot, `${pivotName}_offset`, { rot: [isFore ? 0.06 : -0.04, sweepY, dihedral], pos: [0, 0, 0] });

        const tegulaGeo = makeRoundedBox(0.055 * S, 0.038 * S, 0.075 * S, 0.012 * S, 2);
        const tegula = makeMesh(`dragonfly_tegula_${isFore ? 'fore' : 'hind'}_${side}`, tegulaGeo, matBrass);
        tegula.position.set(sgn * 0.012 * S, 0.004 * S, 0);
        wingOff.add(tegula);
        tegulaGeo.dispose();

        const path = [
            [sgn * 0.01 * S, 0, 0],
            [sgn * span * 0.30, 0.018 * S, (isFore ? 0.02 : -0.02) * S],
            [sgn * span * 0.70, 0.024 * S, (isFore ? 0.01 : -0.03) * S],
            [sgn * span, 0.008 * S, (isFore ? -0.02 : -0.05) * S]
        ];
        const stations = [
            { t: 0.00, profile: 'airfoil', thickness: L.wingThick * 1.15, chord: chord * (isFore ? 0.56 : 0.78) },
            { t: 0.28, profile: 'airfoil', thickness: L.wingThick * 1.05, chord: chord * (isFore ? 0.94 : 1.05) },
            { t: 0.68, profile: 'airfoil', thickness: L.wingThick * 0.85, chord: chord * 0.86 },
            { t: 0.94, profile: 'airfoil', thickness: L.wingThick * 0.55, chord: chord * 0.44 },
            { t: 1.00, profile: 'airfoil', thickness: L.wingThick * 0.28, chord: chord * 0.16 }
        ];
        const wingGeo = makeLoftSurface(path, stations, {
            tubularSeg: lodSeg(10, 6), radialSeg: lodSeg(10, 8),
            normalHint: [0, 1, 0], binormalHint: [0, 0, 1],
            mirrorSide: side, smoothCapNormals: true
        });
        const wingMesh = makeMesh(`dragonfly_wing_blade_${isFore ? 'fore' : 'hind'}_${side}`, wingGeo, matWing, false);
        wingMesh.receiveShadow = false;
        wingOff.add(wingMesh);
        wingGeo.dispose();

        const costaPts = path.map((p, idx) => [p[0], p[1] + 0.003 * S, p[2] + chord * (idx === 0 ? 0.24 : idx === 3 ? 0.06 : 0.40)]);
        const costaGeo = makeTaperedTube(costaPts, [L.rVein * 1.35, L.rVein * 1.05, L.rVein * 0.75, L.rVein * 0.45], 10, 6);
        wingOff.add(makeMesh(`dragonfly_wing_costa_${isFore ? 'fore' : 'hind'}_${side}`, costaGeo, matVein));
        costaGeo.dispose();

        const midVeinPts = path.map((p, idx) => [p[0], p[1] + 0.004 * S, p[2] + chord * (idx === 0 ? 0.02 : idx === 3 ? -0.02 : 0.06)]);
        const midVeinGeo = makeTaperedTube(midVeinPts, [L.rVein * 0.95, L.rVein * 0.75, L.rVein * 0.52, L.rVein * 0.30], 8, 5);
        wingOff.add(makeMesh(`dragonfly_wing_vein_mid_${isFore ? 'fore' : 'hind'}_${side}`, midVeinGeo, matVein));
        midVeinGeo.dispose();

        const rearVeinPts = [
            [sgn * 0.02 * S, 0.002 * S, -chord * 0.18],
            [sgn * span * 0.32, 0.016 * S, -chord * 0.36],
            [sgn * span * 0.66, 0.020 * S, -chord * 0.26]
        ];
        const rearVeinGeo = makeTaperedTube(rearVeinPts, [L.rVein * 0.75, L.rVein * 0.55, L.rVein * 0.35], 6, 5);
        wingOff.add(makeMesh(`dragonfly_wing_vein_rear_${isFore ? 'fore' : 'hind'}_${side}`, rearVeinGeo, matVein));
        rearVeinGeo.dispose();

        const stigmaMat = (isFore && side === 'l') ? matBrass : matGlow;
        const stigmaGeo = makeRoundedBox(span * 0.12, L.wingThick * 1.18, chord * 0.16, 0.004 * S, 2);
        const stigma = makeMesh(`dragonfly_pterostigma_${isFore ? 'fore' : 'hind'}_${side}`, stigmaGeo, stigmaMat, false);
        stigma.position.set(sgn * span * 0.80, 0.018 * S, (isFore ? 0.06 : 0.03) * S);
        wingOff.add(stigma);
        stigmaGeo.dispose();

        return wingPivot;
    }

    const wingLPivot = buildDragonflyWing('l', true);
    const wingRPivot = buildDragonflyWing('r', true);
    buildDragonflyWing('l', false);
    buildDragonflyWing('r', false);

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matChitin, {
        scale: S,
        style: 'terrestrial',
        name: 'dragonfly_abdomen',
        length: L.tailLen,
        rBase: Math.min(0.115 * S, sRear.rx * 0.84),
        rMid: 0.072 * S,
        rTip: 0.052 * S,
        droopY: -0.06 * S,
        boneCount: 4,
        bonePrefix: 'tail',
        tubularSeg: lodSeg(14, 10),
        radialSeg: lodSeg(10, 8)
    });
    markNamedPart(tailRes.tailPivot);

    for (let i = 0; i < tailRes.bones.length; i++) {
        const b = tailRes.bones[i];
        registerJoint(b, { role: 'abdomen_flex', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-22, 22], y: [-24, 24] } });
        const segR = (0.095 - i * 0.013) * S;
        const ringPts = [];
        for (let k = 0; k < 10; k++) {
            const a = (k / 10) * Math.PI * 2;
            ringPts.push([Math.cos(a) * segR, Math.sin(a) * segR * 0.92, -0.02 * S]);
        }
        const ringGeo = makeTaperedTube(ringPts, 0.012 * S, 10, 5, { closed: true });
        b.add(makeMesh(`dragonfly_tergite_ring_${i + 1}`, ringGeo, matChitinDark));
        ringGeo.dispose();

        const gemGeo = makeRoundedBox(segR * 0.56, 0.014 * S, 0.075 * S, 0.005 * S, 2);
        const gem = makeMesh(`dragonfly_abdomen_rune_${i + 1}`, gemGeo, matGlow, false);
        gem.position.set(0, segR * 0.90, -0.10 * S);
        b.add(gem);
        gemGeo.dispose();
    }

    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        const cerciLen = crestStyle === 'sleek_streamline' ? 0.14 * S : 0.21 * S;
        const cerciGeo = makeTaperedTube([
            [sgn * 0.020 * S, 0.006 * S, 0.02 * S],
            [sgn * 0.052 * S, 0.016 * S, -cerciLen * 0.55],
            [sgn * 0.032 * S, 0.004 * S, -cerciLen]
        ], [0.016 * S, 0.012 * S, 0.004 * S], 8, 5, { profile: 'd_trim', normalHint: [0, 1, 0] });
        tailRes.tipBone.add(makeMesh(`dragonfly_cerci_${side}`, cerciGeo, matChitinDark));
        cerciGeo.dispose();
    }

    const legZOffsets = [L.halfL * 0.44, L.halfL * 0.12, -L.halfL * 0.22];
    for (const sgn of [-1, 1]) {
        const side = sgn > 0 ? 'l' : 'r';
        for (let i = 0; i < 3; i++) {
            const zLeg = legZOffsets[i];
            const legOrigin = torsoSpec.evalSurfaceAt(zLeg, sgn * (132 * Math.PI / 180), -0.012 * S);
            const legPivot = markNamedPart(mountPivotAtLocal(`leg_${side}${i + 1}_pivot`, bodyPivot, legOrigin, {
                role: 'insect_leg', order: 'XYZ', axes: ['x', 'z'],
                limitsDeg: { x: [-35, 35], z: sgn > 0 ? [-25, 40] : [-40, 25] }
            }));
            const yawPose = sgn * (0.28 - i * 0.26);
            const legOff = makeOffsetGroup(legPivot, `leg_${side}${i + 1}_offset`, { rot: [0.15 - i * 0.10, yawPose, 0], pos: [0, 0, 0] });

            const femurEnd = [sgn * 0.11 * S, -0.075 * S, 0.06 * S];
            const tibiaEnd = [sgn * 0.14 * S, -0.21 * S, 0.14 * S];
            const tarsusEnd = [sgn * 0.09 * S, -0.27 * S, 0.21 * S];

            const legGeo = makeTaperedTube([[0, 0, 0], femurEnd, tibiaEnd, tarsusEnd], [L.rLeg * 1.15, L.rLeg * 0.95, L.rLeg * 0.65, L.rLeg * 0.35], 10, 6);
            legOff.add(makeMesh(`dragonfly_leg_limb_${side}${i + 1}`, legGeo, matChitinDark));
            legGeo.dispose();

            const kneeGeo = makeSmoothBlob(L.rLeg * 1.28, { wSeg: 8, hSeg: 6, amp: 0.04 });
            const knee = makeMesh(`dragonfly_leg_knee_${side}${i + 1}`, kneeGeo, matChitin);
            knee.position.set(femurEnd[0], femurEnd[1], femurEnd[2]);
            legOff.add(knee);
            kneeGeo.dispose();

            if (side === 'r' && i === 0) {
                const bandGeo = makeRoundedBox(0.036 * S, 0.032 * S, 0.036 * S, 0.010 * S, 2);
                const band = makeMesh('dragonfly_asymmetric_leg_band', bandGeo, matBrass);
                band.position.set(femurEnd[0] * 0.65, femurEnd[1] * 0.65, femurEnd[2] * 0.65);
                legOff.add(band);
                bandGeo.dispose();
            }
        }
    }

    addSocket('head_top', headPivot, [0, 0.16 * S, 0.08 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.04 * S, L.headLen * 0.72], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('saddle_mount', bodyPivot, [0, sMid.topY + 0.025 * S, 0.02 * S], [0, 0, 0], { accepts: ['character_rider', 'prop_small'] });

    addCollider({ name: 'col_dragonfly_thorax', type: 'capsule', parentNode: bodyPivot, center: [0, 0, 0], radius: L.chestRy * 1.05, height: L.len * 1.1, axis: 'z', layer: 'creature' });
    addCollider({ name: 'col_dragonfly_wing_l', type: 'box', parentNode: wingLPivot, center: [L.wingHalfSpan * 0.5, 0.02 * S, 0], halfExtents: [L.wingHalfSpan * 0.5, 0.03 * S, L.foreChord * 0.55], rot: [0.06, 0.09, 0.11], layer: 'creature' });
    addCollider({ name: 'col_dragonfly_wing_r', type: 'box', parentNode: wingRPivot, center: [-L.wingHalfSpan * 0.5, 0.02 * S, 0], halfExtents: [L.wingHalfSpan * 0.5, 0.03 * S, L.foreChord * 0.55], rot: [0.06, -0.09, -0.11], layer: 'creature' });
    addCollider({ name: 'col_dragonfly_abdomen', type: 'capsule', parentNode: tailRes.tailPivot, center: [0, -0.03 * S, -L.tailLen * 0.5], radius: 0.095 * S, height: L.tailLen, axis: 'z', layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {
            wingSpan: Number((L.wingHalfSpan * 2).toFixed(4)),
            tailLength: Number(L.tailLen.toFixed(4)),
            legLength: Number(L.legLen.toFixed(4)),
            hipHeight: Number(L.hipH.toFixed(4)),
            stridePhaseCount: 2
        }
    });
}