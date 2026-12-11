// Asset: manatee | Pack: underwater | OpenPoly3D V1.0 Recipe
// Gentle Vinyl-Chibi Sea Cow Manatee with horizontal spatulate paddle tail, whiskered split-lip snout, vestigial flipper nails, and optional asymmetric barnacle/seagrass accents.

export const meta = {
    id: 'manatee',
    name: 'Gentle Sea Cow Manatee',
    pack: 'underwater',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'water', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['swimming_creature', 'gentle_grazer', 'herbivore_mount'],
    sceneTags: ['aquatic', 'manatee', 'sea_cow', 'underwater', 'marine_mammal', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'lagoon_slate', options: ['lagoon_slate', 'warm_manatee', 'biolum_lagoon'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.38, min: 1.18, max: 1.62, step: 0.06 },
        flipperSpan: { type: 'number', group: 'proportion', default: 0.38, min: 0.30, max: 0.48, step: 0.03 },
        hasSeagrassAndBarnacles: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Lagoon Sea Cow',
            values: { colorway: 'lagoon_slate', accentColor: '', bodyLength: 1.38, flipperSpan: 0.38, hasSeagrassAndBarnacles: true, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Manatee Calf',
            values: { colorway: 'warm_manatee', accentColor: '', bodyLength: 1.18, flipperSpan: 0.30, hasSeagrassAndBarnacles: false, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Elder Lagoon Bull',
            values: { colorway: 'lagoon_slate', accentColor: '', bodyLength: 1.62, flipperSpan: 0.48, hasSeagrassAndBarnacles: true, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Bioluminescent Lagoon',
            values: { colorway: 'biolum_lagoon', accentColor: '#00E5FF', bodyLength: 1.40, flipperSpan: 0.40, hasSeagrassAndBarnacles: true, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Sleek River Glider',
            values: { colorway: 'warm_manatee', accentColor: '#56A846', bodyLength: 1.50, flipperSpan: 0.44, hasSeagrassAndBarnacles: false, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['sea_turtle', 'kelp_forest_cluster', 'coral_reef_arch', 'dugong_calf'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, mountPivotAtLocal, makeOffsetGroup,
        createCreatureTorsoSpec, makeCreatureHeadLoft, buildStylizedEye,
        buildCreatureTail, makeLoftSurface, makeTaperedTube, makeCurvedPatch,
        makeSmoothBlob, makeRoundedBox, makeLatheProfile, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['lagoon_slate', 'warm_manatee', 'biolum_lagoon'], 'lagoon_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.18, 1.62, 1.38);
    const flipperSpan = clamp(options.flipperSpan, 0.30, 0.48, 0.38);
    const hasSeagrassAndBarnacles = options.hasSeagrassAndBarnacles !== undefined ? Boolean(options.hasSeagrassAndBarnacles) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, flipperSpan, hasSeagrassAndBarnacles, nightMode, scale: S });

    const PALETTES = {
        lagoon_slate: {
            body: '#6E7A82',
            belly: '#A6B0B5',
            flipper: '#535F68',
            snout: '#7C878F',
            nail: '#C8BFA8',
            grass: '#4F9A52',
            barnacle: '#D8CFC0',
            blush: '#C88D8A',
            glow: '#48E5FF'
        },
        warm_manatee: {
            body: '#7B756D',
            belly: '#B8B0A4',
            flipper: '#5E5952',
            snout: '#8B847B',
            nail: '#D5C7AE',
            grass: '#56A846',
            barnacle: '#E2D7C5',
            blush: '#D6948A',
            glow: '#FF9E2C'
        },
        biolum_lagoon: {
            body: '#3C5468',
            belly: '#7A96AA',
            flipper: '#2B3F50',
            snout: '#4A6478',
            nail: '#B9C8D2',
            grass: '#2D9E7A',
            barnacle: '#C4D2DB',
            blush: '#927FA6',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.lagoon_slate;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.34 * S,
        chestRy: 0.31 * S,
        headLen: 0.44 * S,
        headW: 0.34 * S,
        headH: 0.30 * S,
        flipperSpan: flipperSpan * S,
        tailLen: 0.84 * S,
        peduncleLen: 0.46 * S,
        flukeLen: 0.44 * S,
        flukeHalfW: 0.27 * S,
        rEye: 0.032 * S,
        rLip: 0.078 * S,
        hasSeagrassAndBarnacles
    });

    const matBody = makeMat('mat_manatee_body', 'organic_skin', {
        color: pal.body, roughness: 0.56, metalness: 0.02,
        microTexture: true, microKind: 'hide_wrinkle', normalScale: 0.35, aoMode: 'cool'
    });
    const matBelly = makeMat('mat_manatee_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.62, metalness: 0.02, aoMode: 'warm'
    });
    const matFlipper = makeMat('mat_manatee_flipper', 'secondary_trim', {
        color: pal.flipper, roughness: 0.50, metalness: 0.03,
        microTexture: true, microKind: 'hide_wrinkle', normalScale: 0.28
    });
    const matSnout = makeMat('mat_manatee_snout', 'organic_skin', {
        color: pal.snout, roughness: 0.54, metalness: 0.02
    });
    const matDark = makeMat('mat_manatee_dark', 'secondary_trim', {
        color: '#2B3137', roughness: 0.46, metalness: 0.04
    });
    const matOral = makeMat('mat_manatee_oral', 'organic_skin', {
        color: '#5A3A40', roughness: 0.42, metalness: 0.02
    });
    const matNail = makeMat('mat_manatee_nail', 'stone_mineral', {
        color: pal.nail, roughness: 0.34, metalness: 0.04,
        microTexture: true, microKind: 'horn_bone', normalScale: 0.22
    });
    const matSeagrass = makeMat('mat_manatee_seagrass', 'cloth_accent', {
        color: pal.grass, roughness: 0.72, metalness: 0.02
    });
    const matBarnacle = makeMat('mat_manatee_barnacle', 'stone_mineral', {
        color: pal.barnacle, roughness: 0.86, metalness: 0.02,
        microTexture: true, microKind: 'stone', normalScale: 0.4
    });
    const matBlush = makeMat('mat_manatee_blush', 'organic_skin', {
        color: pal.blush, roughness: 0.58, metalness: 0.01
    });
    const matGlow = makeMat('mat_manatee_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const backMottleDecal = makeCanvasDecal('mat_manatee_back_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const grad = ctx.createRadialGradient(cx, cy, w * 0.06, cx, cy, w * 0.44);
        grad.addColorStop(0, 'rgba(210, 224, 228, 0.42)');
        grad.addColorStop(0.55, 'rgba(182, 202, 208, 0.22)');
        grad.addColorStop(1, 'rgba(182, 202, 208, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.ellipse(cx, cy, w * 0.42, h * 0.36, 0.15, 0, Math.PI * 2);
        ctx.fill();

        const spots = [
            [0.34, 0.38, 0.08, 0.05, 0.3],
            [0.62, 0.44, 0.10, 0.06, -0.2],
            [0.48, 0.64, 0.09, 0.05, 0.1],
            [0.38, 0.56, 0.05, 0.04, 0.5],
            [0.64, 0.32, 0.06, 0.04, -0.4]
        ];
        ctx.fillStyle = 'rgba(232, 240, 242, 0.34)';
        for (const [sx, sy, rx, ry, rot] of spots) {
            ctx.beginPath();
            ctx.ellipse(w * sx, h * sy, w * rx, h * ry, rot, 0, Math.PI * 2);
            ctx.fill();
        }
    }, { size: 256, clipCircle: true, roughness: 0.58, metalness: 0.01 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.lagoon_slate;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_manatee_body) matByName.mat_manatee_body.color.set(p.body);
        if (matByName.mat_manatee_belly) matByName.mat_manatee_belly.color.set(p.belly);
        if (matByName.mat_manatee_flipper) matByName.mat_manatee_flipper.color.set(p.flipper);
        if (matByName.mat_manatee_snout) matByName.mat_manatee_snout.color.set(p.snout);
        if (matByName.mat_manatee_nail) matByName.mat_manatee_nail.color.set(p.nail);
        if (matByName.mat_manatee_seagrass) matByName.mat_manatee_seagrass.color.set(p.grass);
        if (matByName.mat_manatee_barnacle) matByName.mat_manatee_barnacle.color.set(p.barnacle);
        if (matByName.mat_manatee_blush) matByName.mat_manatee_blush.color.set(p.blush);
        if (matByName.mat_manatee_glow) {
            matByName.mat_manatee_glow.color.set(g);
            setDayEmissive(matByName.mat_manatee_glow, g, 0.25);
            setNightEmissive(matByName.mat_manatee_glow, g, 1.55);
        }
    });

    // 1. Primary Trunk Pivot & Plump Fusiform Torso
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-30, 30], z: [-22, 22] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.94, 0.72, 0.025 * S, {
        dorsalRidge: 0.03,
        sternalKeel: 0.04,
        bellyFlat: 0.14
    });
    const torsoMesh = markNamedPart(makeMesh('manatee_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 22, radialSeg: 18 }), matBody));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.45);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.52);

    // Countershaded Ventral Belly Patch
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.36, L.len * 0.62, 0.012 * S, 1 / (sMid.rx * 1.08), 0, { segX: 12, segY: 12, oval: 0.88 });
    const bellyMesh = makeMesh('manatee_belly', bellyGeo, matBelly);
    bellyMesh.rotation.x = Math.PI * 0.5;
    bellyMesh.position.set(0, sMid.botY + 0.006 * S, 0.02 * S);
    bodyPivot.add(bellyMesh);
    bellyGeo.dispose();

    // Subtle Dorsal Mottling Decal (Top-Down & Back-3/4 Polish)
    mountSurfaceDecal('manatee_dorsal_mottle', torsoMesh, backMottleDecal, [sMid.rx * 1.12, L.len * 0.46], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto',
        offsetUV: [-0.03 * S, 0.05 * S], parent: bodyPivot
    });

    // Soft Chubby Neck-Shoulder & Mid-Flank Skin Folds
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const foldPts = [
            torsoSpec.evalSurfaceAt(L.halfL * 0.58, sgn * (48 * Math.PI / 180), -0.004 * S),
            torsoSpec.evalSurfaceAt(L.halfL * 0.54, sgn * (90 * Math.PI / 180), 0.004 * S),
            torsoSpec.evalSurfaceAt(L.halfL * 0.52, sgn * (128 * Math.PI / 180), -0.004 * S)
        ];
        const neckFoldGeo = makeTaperedTube(foldPts, [0.016 * S, 0.026 * S, 0.014 * S], 10, 8, { profile: 'd_trim', normalHint: [sgn, 0, 0] });
        bodyPivot.add(makeMesh(`manatee_shoulder_fold_${side}`, neckFoldGeo, matBody));
        neckFoldGeo.dispose();

        const waistPts = [
            torsoSpec.evalSurfaceAt(-L.halfL * 0.34, sgn * (55 * Math.PI / 180), -0.005 * S),
            torsoSpec.evalSurfaceAt(-L.halfL * 0.38, sgn * (96 * Math.PI / 180), 0.003 * S),
            torsoSpec.evalSurfaceAt(-L.halfL * 0.36, sgn * (132 * Math.PI / 180), -0.005 * S)
        ];
        const waistFoldGeo = makeTaperedTube(waistPts, [0.013 * S, 0.022 * S, 0.012 * S], 10, 8, { profile: 'd_trim', normalHint: [sgn, 0, 0] });
        bodyPivot.add(makeMesh(`manatee_flank_fold_${side}`, waistFoldGeo, matBody));
        waistFoldGeo.dispose();

        // Localized Bioluminescent Sea-Sparkle Nodes (Night Mode Accent <= 10%)
        const glowPt = torsoSpec.evalSurfaceAt(L.halfL * 0.16, sgn * (62 * Math.PI / 180), -0.004 * S);
        const glowGeo = makeSmoothBlob(0.015 * S, { wSeg: 8, hSeg: 6, amp: 0.05, scaleX: 1.1, scaleY: 0.7, scaleZ: 1.2 });
        const glowNode = makeMesh(`manatee_lagoon_sparkle_${side}`, glowGeo, matGlow, false);
        glowNode.position.set(glowPt[0], glowPt[1], glowPt[2]);
        bodyPivot.add(glowNode);
        glowGeo.dispose();
    }

    // 2. Broad, Whiskered, Gentle Manatee Head & Split Prehensile Lip Pads
    const headPivot = markNamedPart(makeBonePivot('head_pivot', bodyPivot, [0, -0.012 * S, L.halfL - 0.06 * S], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-32, 32], z: [-16, 16] }
    }));

    // Chubby Neck Roll Seam Bridge
    const neckCollarGeo = makeSmoothBlob(0.21 * S, { wSeg: 14, hSeg: 10, amp: 0.03, scaleX: 1.12, scaleY: 0.96, scaleZ: 0.72, seed: 11 });
    const neckCollar = makeMesh('manatee_neck_collar', neckCollarGeo, matBody);
    neckCollar.position.set(0, 0.01 * S, -0.02 * S);
    headPivot.add(neckCollar);
    neckCollarGeo.dispose();

    const headSpec = {
        stylizedPet: true,
        headProfile: 'default',
        headLen: L.headLen,
        craniumW: L.headW,
        craniumH: L.headH,
        snoutW: 0.30 * S,
        snoutH: 0.24 * S,
        snoutDrop: 0.045 * S,
        cheekFullness: 0.24,
        snoutProtrude: 0.88,
        faceFlatten: 0.32
    };
    const headMesh = markNamedPart(makeMesh('manatee_head', makeCreatureHeadLoft(headSpec), matBody));
    headPivot.add(headMesh);

    // Iconic Split Prehensile Upper Lip Pads + Whiskers + Nostrils + Eyes
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;

        // Plump Upper Lip Cheek Pad
        const lipGeo = makeSmoothBlob(L.rLip, { wSeg: 12, hSeg: 10, amp: 0.06, scaleX: 1.06, scaleY: 0.92, scaleZ: 1.14, seed: sgn > 0 ? 21 : 22 });
        const lipPad = markNamedPart(makeMesh(`manatee_lip_pad_${side}`, lipGeo, matSnout));
        lipPad.position.set(sgn * 0.068 * S, -0.042 * S, L.headLen * 0.64);
        lipPad.rotation.set(0.14, sgn * 0.18, sgn * -0.10);
        headPivot.add(lipPad);
        lipGeo.dispose();

        // Valve Nostril on Upper Snout Tip
        const nostrilGeo = makeSmoothBlob(0.018 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleX: 1.25, scaleY: 0.55, scaleZ: 0.95 });
        const nostril = makeMesh(`manatee_nostril_${side}`, nostrilGeo, matDark);
        nostril.position.set(sgn * 0.036 * S, 0.032 * S, L.headLen * 0.72);
        nostril.rotation.set(-0.22, sgn * 0.25, 0);
        headPivot.add(nostril);
        nostrilGeo.dispose();

        // Gentle Stylized Vinyl Eye + Soft Brow Ridge
        const eye = buildStylizedEye(`manatee_eye_${side}`, {
            radius: L.rEye,
            irisColor: '#1E2A32',
            scleraColor: '#25313A',
            pupilShape: 'round',
            highlightStyle: 'anime_dual',
            depthScale: 0.68,
            showLash: false,
            showEyelid: true,
            eyelidColor: pal.body,
            skinMat: matBody
        });
        eye.group.position.set(sgn * 0.128 * S, 0.042 * S, L.headLen * 0.34);
        eye.group.rotation.set(-0.06, sgn * 0.82, 0);
        headPivot.add(eye.group);

        const browGeo = makeTaperedTube([
            [sgn * 0.118 * S, 0.072 * S, L.headLen * 0.26],
            [sgn * 0.132 * S, 0.078 * S, L.headLen * 0.35],
            [sgn * 0.114 * S, 0.066 * S, L.headLen * 0.44]
        ], [0.008 * S, 0.013 * S, 0.007 * S], 8, 6);
        headPivot.add(makeMesh(`manatee_brow_${side}`, browGeo, matFlipper));
        browGeo.dispose();

        // Warm Subtle Cheek Blush
        const blushGeo = makeSmoothBlob(0.026 * S, { wSeg: 8, hSeg: 6, amp: 0.03, scaleX: 0.55, scaleY: 0.65, scaleZ: 1.15 });
        const blush = makeMesh(`manatee_cheek_blush_${side}`, blushGeo, matBlush);
        blush.position.set(sgn * 0.138 * S, -0.004 * S, L.headLen * 0.38);
        headPivot.add(blush);
        blushGeo.dispose();

        // 3 Chunky Vibrissae Whiskers per Side (Embedded >= 0.02*S into Lip Pads)
        const whiskerSpecs = [
            { dy: 0.012, dz: 0.035, len: 0.062, tiltY: 0.014, spreadZ: 0.022 },
            { dy: -0.008, dz: 0.042, len: 0.070, tiltY: -0.006, spreadZ: 0.015 },
            { dy: -0.028, dz: 0.032, len: 0.056, tiltY: -0.020, spreadZ: 0.006 }
        ];
        whiskerSpecs.forEach((w, idx) => {
            const bx = sgn * 0.078 * S;
            const by = (-0.038 + w.dy) * S;
            const bz = L.headLen * 0.62 + w.dz * S;
            const wGeo = makeTaperedTube([
                [bx - sgn * 0.018 * S, by, bz - 0.012 * S],
                [bx + sgn * (w.len * 0.55 * S), by + w.tiltY * 0.5 * S, bz + w.spreadZ * 0.6 * S],
                [bx + sgn * (w.len * S), by + w.tiltY * S, bz + w.spreadZ * S]
            ], [0.0065 * S, 0.0048 * S, 0.0022 * S], 6, 5);
            headPivot.add(makeMesh(`manatee_whisker_${side}${idx + 1}`, wGeo, matNail));
            wGeo.dispose();
        });
    }

    // Articulated Gentle Lower Jaw
    const jawPivot = markNamedPart(makeBonePivot('jaw_pivot', headPivot, [0, -0.088 * S, L.headLen * 0.24], {
        role: 'jaw_open', kind: 'skinned_bone', order: 'XYZ', axes: ['x'],
        limitsDeg: { x: [0, 26] }
    }));
    const jawGeo = makeSmoothBlob(0.086 * S, { wSeg: 12, hSeg: 8, amp: 0.04, scaleX: 1.18, scaleY: 0.58, scaleZ: 1.48, seed: 31 });
    const jawMesh = makeMesh('manatee_lower_jaw', jawGeo, matBelly);
    jawMesh.position.set(0, -0.012 * S, 0.11 * S);
    jawPivot.add(jawMesh);
    jawGeo.dispose();

    const mouthPadGeo = makeRoundedBox(0.11 * S, 0.026 * S, 0.14 * S, 0.010 * S, { segments: 2, smoothness: 2.3 });
    const mouthPad = makeMesh('manatee_mouth_cavity', mouthPadGeo, matOral);
    mouthPad.position.set(0, 0.018 * S, 0.10 * S);
    jawPivot.add(mouthPad);
    mouthPadGeo.dispose();

    // 3. Broad Spoon-Shaped Pectoral Flippers with 3 Vestigial Fingernails Each
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const pPt = torsoSpec.evalSurfaceAt(L.halfL * 0.42, sgn * (114 * Math.PI / 180), -0.032 * S);
        const finPivot = markNamedPart(mountPivotAtLocal(`fin_${side}_pivot`, bodyPivot, pPt, {
            role: 'pectoral_fin', order: 'XYZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-28, 28], y: [-35, 35], z: [-28, 28] }
        }));
        const finOffset = makeOffsetGroup(finPivot, `fin_${side}_offset`, {
            rot: [0.16, sgn * -0.18, sgn * -0.34],
            pos: [0, 0, 0]
        });

        // Muscular Shoulder Socket Cuff
        const cuffGeo = makeSmoothBlob(0.072 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 1.05, scaleY: 0.82, scaleZ: 1.18 });
        const cuff = makeMesh(`manatee_flipper_shoulder_${side}`, cuffGeo, matBody);
        cuff.position.set(sgn * 0.018 * S, 0, 0);
        finOffset.add(cuff);
        cuffGeo.dispose();

        // Rounded Paddle Flipper Blade
        const fLen = L.flipperSpan;
        const flipPts = [
            [sgn * -0.02 * S, 0, 0],
            [sgn * (fLen * 0.28), -0.015 * S, -0.015 * S],
            [sgn * (fLen * 0.62), -0.035 * S, -0.035 * S],
            [sgn * (fLen * 0.88), -0.048 * S, -0.045 * S],
            [sgn * fLen, -0.054 * S, -0.048 * S]
        ];
        const flipStations = [
            { t: 0.0, profile: 'circle', scaleX: 0.046 * S, scaleY: 0.062 * S },
            { t: 0.28, profile: 'circle', scaleX: 0.032 * S, scaleY: 0.088 * S },
            { t: 0.64, profile: 'circle', scaleX: 0.024 * S, scaleY: 0.114 * S },
            { t: 0.88, profile: 'circle', scaleX: 0.017 * S, scaleY: 0.096 * S },
            { t: 1.0, profile: 'circle', scaleX: 0.008 * S, scaleY: 0.038 * S }
        ];
        const flipGeo = makeLoftSurface(flipPts, flipStations, {
            tubularSeg: 14, radialSeg: 14, normalHint: [0, 1, 0], binormalHint: [0, 0, 1], smoothCapNormals: true
        });
        finOffset.add(markNamedPart(makeMesh(`manatee_flipper_${side}`, flipGeo, matFlipper)));
        flipGeo.dispose();

        // 3 Iconic Vestigial Manatee Fingernails along Outer Flipper Rim
        const nailOffsets = [
            { u: 0.90, dz: 0.042, rotY: sgn * 0.28 },
            { u: 0.95, dz: 0.004, rotY: sgn * 0.05 },
            { u: 0.91, dz: -0.034, rotY: sgn * -0.22 }
        ];
        nailOffsets.forEach((n, idx) => {
            const nailGeo = makeRoundedBox(0.022 * S, 0.010 * S, 0.020 * S, 0.004 * S, { segments: 2, smoothness: 2.3 });
            const nail = makeMesh(`manatee_nail_${side}${idx + 1}`, nailGeo, matNail);
            nail.position.set(sgn * (fLen * n.u), -0.038 * S, -0.045 * S + n.dz * S);
            nail.rotation.set(0, n.rotY, sgn * -0.18);
            finOffset.add(nail);
            nailGeo.dispose();
        });
    }

    // 4. Skinned Tail Peduncle & Iconic Horizontal Spatulate Paddle Fluke
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matBody, {
        scale: S,
        style: 'aquatic_propulsion',
        name: 'manatee_tail_peduncle',
        length: L.peduncleLen,
        rBase: Math.min(sRear.rx * 0.86, 0.20 * S),
        rMid: 0.135 * S,
        rTip: 0.088 * S,
        boneCount: 3,
        bonePrefix: 'tail',
        limitsDeg: { x: [-28, 28], y: [-22, 22] }
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_swim', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-26, 26], y: [-20, 20] } });
    }

    // Broad Horizontal Beaver-Like Rounded Paddle Fluke (Watertight Loft along -Z)
    const fL = L.flukeLen;
    const fW = L.flukeHalfW;
    const flukePts = [
        [0, 0, 0.06 * S],
        [0, 0, -fL * 0.22],
        [0, 0, -fL * 0.56],
        [0, 0, -fL * 0.84],
        [0, 0, -fL]
    ];
    const flukeStations = [
        { t: 0.0, profile: 'circle', scaleX: 0.086 * S, scaleY: 0.058 * S },
        { t: 0.24, profile: 'circle', scaleX: fW * 0.72, scaleY: 0.038 * S },
        { t: 0.58, profile: 'circle', scaleX: fW, scaleY: 0.025 * S },
        { t: 0.85, profile: 'circle', scaleX: fW * 0.86, scaleY: 0.017 * S },
        { t: 1.0, profile: 'circle', scaleX: fW * 0.28, scaleY: 0.008 * S }
    ];
    const flukeGeo = makeLoftSurface(flukePts, flukeStations, {
        tubularSeg: 16, radialSeg: 18, normalHint: [1, 0, 0], binormalHint: [0, 1, 0], smoothCapNormals: true
    });
    const flukeMesh = markNamedPart(makeMesh('manatee_paddle_fluke', flukeGeo, matFlipper));
    tailRes.tipBone.add(flukeMesh);
    flukeGeo.dispose();

    // Central Dorsal Vertebral Keel & Subtle Paddle Contour Ridges (Back-3/4 & Top-Down Polish)
    const keelGeo = makeTaperedTube([
        [0, 0.038 * S, 0.05 * S],
        [0, 0.026 * S, -fL * 0.36],
        [0, 0.014 * S, -fL * 0.74]
    ], [0.028 * S, 0.020 * S, 0.008 * S], 10, 6, { profile: 'd_trim', normalHint: [0, 1, 0] });
    tailRes.tipBone.add(makeMesh('manatee_fluke_keel', keelGeo, matBody));
    keelGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const ribGeo = makeTaperedTube([
            [sgn * 0.036 * S, 0.022 * S, -fL * 0.14],
            [sgn * (fW * 0.44), 0.018 * S, -fL * 0.46],
            [sgn * (fW * 0.62), 0.010 * S, -fL * 0.76]
        ], [0.012 * S, 0.010 * S, 0.005 * S], 8, 5, { profile: 'd_trim', normalHint: [0, 1, 0] });
        tailRes.tipBone.add(makeMesh(`manatee_fluke_rib_${side}`, ribGeo, matBody));
        ribGeo.dispose();
    }

    // 5. Structural Toggle: Hero Asymmetric Barnacle Cluster, Back Seagrass Tuft & Chewable Mouth Sprig
    if (L.hasSeagrassAndBarnacles) {
        // Left-Dorsal Shoulder Barnacle Cluster (+X Asymmetry)
        const barnacleSpecs = [
            { z: L.halfL * 0.24, ang: 38, rBot: 0.036, h: 0.030 },
            { z: L.halfL * 0.14, ang: 48, rBot: 0.028, h: 0.024 },
            { z: L.halfL * 0.30, ang: 52, rBot: 0.022, h: 0.019 }
        ];
        barnacleSpecs.forEach((b, idx) => {
            const frame = torsoSpec.evalSurfaceFrameAt(b.z, b.ang * Math.PI / 180, -0.006 * S);
            const rB = b.rBot * S;
            const hB = b.h * S;
            const bGeo = makeLatheProfile([
                [0, 0],
                [rB, 0],
                [rB * 0.88, hB * 0.42],
                [rB * 0.62, hB * 0.92],
                [rB * 0.46, hB],
                [0, hB * 0.72]
            ], 10);
            const barnacle = makeMesh(`manatee_barnacle_${idx + 1}`, bGeo, matBarnacle);
            barnacle.position.set(frame.pos[0], frame.pos[1], frame.pos[2]);
            barnacle.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(...frame.normal).normalize());
            bodyPivot.add(barnacle);
            bGeo.dispose();

            if (idx < 2) {
                const polypGeo = makeSmoothBlob(rB * 0.34, { wSeg: 8, hSeg: 6, amp: 0.05 });
                const polyp = makeMesh(`manatee_barnacle_polyp_${idx + 1}`, polypGeo, matGlow, false);
                polyp.position.set(0, hB * 0.82, 0);
                barnacle.add(polyp);
                polypGeo.dispose();
            }
        });

        // Right-Mid Back Seagrass Cushion & Swaying Blades (-X Asymmetry)
        const mossFrame = torsoSpec.evalSurfaceFrameAt(-L.halfL * 0.14, -36 * Math.PI / 180, -0.008 * S);
        const mossGeo = makeSmoothBlob(0.058 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 1.25, scaleY: 0.42, scaleZ: 1.55, seed: 47 });
        const mossPatch = makeMesh('manatee_back_moss', mossGeo, matSeagrass);
        mossPatch.position.set(mossFrame.pos[0], mossFrame.pos[1], mossFrame.pos[2]);
        mossPatch.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(...mossFrame.normal).normalize());
        bodyPivot.add(mossPatch);
        mossGeo.dispose();

        const bladeSpecs = [
            { dx: -0.012, dz: 0.025, h: 0.14, sweepZ: -0.10, sweepX: -0.04 },
            { dx: 0.010, dz: 0.005, h: 0.17, sweepZ: -0.13, sweepX: -0.01 },
            { dx: -0.006, dz: -0.022, h: 0.12, sweepZ: -0.09, sweepX: 0.03 }
        ];
        bladeSpecs.forEach((bl, idx) => {
            const jitter = (rand() - 0.5) * 0.012 * S;
            const bladeGeo = makeTaperedTube([
                [bl.dx * S, -0.008 * S, bl.dz * S],
                [(bl.dx + bl.sweepX * 0.45) * S + jitter, bl.h * 0.55 * S, (bl.dz + bl.sweepZ * 0.45) * S],
                [(bl.dx + bl.sweepX) * S, bl.h * S, (bl.dz + bl.sweepZ) * S]
            ], [0.014 * S, 0.011 * S, 0.003 * S], 8, 5, { profile: 'ribbon', aspect: 0.35, normalHint: [0, 1, 0] });
            mossPatch.add(makeMesh(`manatee_back_seagrass_${idx + 1}`, bladeGeo, matSeagrass));
            bladeGeo.dispose();
        });

        // Cute Asymmetric Chewable Seagrass Sprig Tucked in Right Mouth Corner
        const sprig1Geo = makeTaperedTube([
            [-0.025 * S, 0.018 * S, 0.12 * S],
            [-0.088 * S, 0.002 * S, 0.17 * S],
            [-0.145 * S, -0.032 * S, 0.19 * S]
        ], [0.009 * S, 0.008 * S, 0.003 * S], 8, 5, { profile: 'ribbon', aspect: 0.36, normalHint: [0, 1, 0] });
        jawPivot.add(makeMesh('manatee_mouth_seagrass_1', sprig1Geo, matSeagrass));
        sprig1Geo.dispose();

        const sprig2Geo = makeTaperedTube([
            [-0.022 * S, 0.016 * S, 0.12 * S],
            [-0.072 * S, -0.016 * S, 0.16 * S],
            [-0.115 * S, -0.056 * S, 0.16 * S]
        ], [0.008 * S, 0.007 * S, 0.0025 * S], 8, 5, { profile: 'ribbon', aspect: 0.36, normalHint: [0, 1, 0] });
        jawPivot.add(makeMesh('manatee_mouth_seagrass_2', sprig2Geo, matSeagrass));
        sprig2Geo.dispose();
    }

    // 6. Standard Sockets & Analytical Colliders
    addSocket('head_top', headPivot, [0, 0.155 * S, L.headLen * 0.24], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', jawPivot, [0, 0.015 * S, 0.16 * S], [0, 0, 0], { accepts: ['vfx_breath', 'prop_small'] });
    addSocket('familiar_perch', bodyPivot, [0, sFront.topY + 0.008 * S, L.halfL * 0.12], [0, 0, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(torsoMesh, { name: 'col_manatee_body', type: 'capsule', axis: 'z', parentNode: bodyPivot, layer: 'creature' });
    addAutoCollider(headMesh, { name: 'col_manatee_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });
    addAutoCollider(flukeMesh, { name: 'col_manatee_fluke', type: 'box', parentNode: tailRes.tipBone, layer: 'creature' });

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