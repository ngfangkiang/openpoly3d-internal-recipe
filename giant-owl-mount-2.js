// Asset: giant_owl_mount | Pack: mounts_riding | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (02C avian flyer) | Rig: aquatic_flyer | Pivot: center (locked)
// Features: 3-stage Z-fold feathered wings, fanned rectrices tail, tucked talons, modular saddle & arcane barding

export const meta = {
    id: 'giant_owl_mount',
    name: 'Giant Owl Mount',
    pack: 'mounts_riding',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 2.0, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flying_mount', 'wing_glide', 'rider_seat'],
    sceneTags: ['owl', 'mount', 'flying', 'avian', 'bird', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'snowy_owl', options: ['snowy_owl', 'tawny_forest', 'midnight_arcane'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpan: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 },
        wingFold: { type: 'number', group: 'proportion', default: 0.08, min: 0.0, max: 0.75, step: 0.05 },
        saddleStyle: { type: 'select', group: 'structure', default: 'ranger_harness', options: ['wild_bare', 'ranger_harness', 'arcane_barding'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Snowy Ranger Owl',
            values: { colorway: 'snowy_owl', accentColor: '', wingSpan: 1.0, wingFold: 0.08, saddleStyle: 'ranger_harness', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Wild Tawny Percher',
            values: { colorway: 'tawny_forest', accentColor: '', wingSpan: 0.85, wingFold: 0.65, saddleStyle: 'wild_bare', nightMode: false, scale: 0.88 }
        },
        grand_max: {
            label: 'Sovereign War Owl',
            values: { colorway: 'snowy_owl', accentColor: '#D4A24C', wingSpan: 1.22, wingFold: 0.0, saddleStyle: 'arcane_barding', nightMode: false, scale: 1.16 }
        },
        night_or_state: {
            label: 'Astral Night Watch',
            values: { colorway: 'midnight_arcane', accentColor: '#00E5FF', wingSpan: 1.05, wingFold: 0.12, saddleStyle: 'arcane_barding', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Forest Scout Glide',
            values: { colorway: 'tawny_forest', accentColor: '#FF9E2C', wingSpan: 1.12, wingFold: 0.30, saddleStyle: 'ranger_harness', nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['owl_rider_ranger', 'avian_perch_roost', 'griffin_sky_mount', 'arcane_feather_cloak'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeOffsetGroup,
        makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeFaceted,
        makeFeatherGeo, makeBackMountWingChain, buildAvianWingPlumage,
        createCreatureTorsoSpec, buildCreatureNeck, buildCreatureTail,
        makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        makeConformedHeadArmor, makeConformedSaddlePad, buildSaddleBedroll,
        makeSculptedPawOrHoof, makeStrutBetween,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['snowy_owl', 'tawny_forest', 'midnight_arcane'], 'snowy_owl');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpan = clamp(options.wingSpan, 0.8, 1.25, 1.0);
    const wingFold = clamp(options.wingFold, 0.0, 0.75, 0.08);
    const saddleStyle = pick(options.saddleStyle, ['wild_bare', 'ranger_harness', 'arcane_barding'], 'ranger_harness');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, wingSpan, wingFold, saddleStyle, nightMode, scale: S });

    const PALETTES = {
        snowy_owl: {
            body: '#EEF3F7',
            chest: '#FFFBF2',
            primary: '#D7E0E8',
            secondary: '#A6B4C2',
            dark: '#3D4754',
            beak: '#3B3F47',
            talon: '#2A2D34',
            eye: '#F5B82E',
            leather: '#5E3A24',
            cloth: '#2E6F40',
            brass: '#D4A24C',
            glow: '#FF9E2C'
        },
        tawny_forest: {
            body: '#8F6242',
            chest: '#E6CFAF',
            primary: '#70492E',
            secondary: '#A97B55',
            dark: '#3D291C',
            beak: '#D6A142',
            talon: '#2D251F',
            eye: '#FF8A2B',
            leather: '#4C2E1B',
            cloth: '#8C3B3B',
            brass: '#CFA049',
            glow: '#FF9E2C'
        },
        midnight_arcane: {
            body: '#2F3854',
            chest: '#9EAAC4',
            primary: '#222940',
            secondary: '#4B577B',
            dark: '#161B2B',
            beak: '#B8C4D0',
            talon: '#232836',
            eye: '#00E5FF',
            leather: '#352A44',
            cloth: '#4F3578',
            brass: '#D8B362',
            glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.snowy_owl;
    const glowHex = resolveHex(accentColor, pal.glow);
    const clothHex = resolveHex(accentColor, pal.cloth);

    const hasSaddle = saddleStyle !== 'wild_bare';
    const hasBarding = saddleStyle === 'arcane_barding';

    const L = strictLayout({
        S,
        bodyLen: 1.48 * S,
        halfL: 0.74 * S,
        chestRx: 0.36 * S,
        chestRy: 0.38 * S,
        headLen: 0.44 * S,
        craniumW: 0.42 * S,
        craniumH: 0.38 * S,
        neckH: 0.22 * S,
        neckFwd: 0.14 * S,
        humerusLen: 0.62 * wingSpan * S,
        radiusLen: 0.74 * wingSpan * S,
        manusLen: 0.66 * wingSpan * S,
        tailLen: 0.42 * S,
        rectrixLen: 0.56 * S,
        bodyPitchRad: -0.24,
        rEye: 0.064 * S,
        rLantern: 0.056 * S
    });

    const matBody = makeMat('mat_owl_body', 'organic_skin', {
        color: pal.body, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matChest = makeMat('mat_owl_chest', 'organic_skin', {
        color: pal.chest, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matPrimaryFeather = makeMat('mat_owl_primary', 'primary_surface', {
        color: pal.primary, roughness: 0.72, metalness: 0.03, microKind: 'cloth_fold'
    });
    const matSecondaryFeather = makeMat('mat_owl_secondary', 'secondary_trim', {
        color: pal.secondary, roughness: 0.76, metalness: 0.03, microKind: 'cloth_fold'
    });
    const matDarkFeather = makeMat('mat_owl_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.74, metalness: 0.04
    });
    const matBeak = makeMat('mat_owl_beak', 'secondary_trim', {
        color: pal.beak, roughness: 0.36, metalness: 0.08, microKind: 'horn_bone'
    });
    const matTalon = makeMat('mat_owl_talon', 'secondary_trim', {
        color: pal.talon, roughness: 0.28, metalness: 0.14, microKind: 'horn_bone'
    });
    const matLeather = makeMat('mat_owl_leather', 'wood_natural', {
        color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_owl_cloth', 'cloth_accent', {
        color: clothHex, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_owl_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.86
    });
    const matGlass = makeMat('mat_owl_lantern_glass', 'glass_clear', {
        color: '#CFEFFF', roughness: 0.12, metalness: 0.12, transparent: true, opacity: 0.42, depthWrite: false
    });
    const matGlow = makeMat('mat_owl_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.08,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.75 : 0.38,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.38,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.75,
        nightUseAccent: true
    });

    const crestDecalMat = makeCanvasDecal('mat_owl_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx.fillStyle = '#252B3B';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.055;
        ctx.stroke();
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.68, -Math.PI * 0.85, Math.PI * 0.35);
        ctx.stroke();
        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.moveTo(cx, cy - rOuter * 0.42);
        ctx.lineTo(cx + rOuter * 0.24, cy);
        ctx.lineTo(cx, cy + rOuter * 0.42);
        ctx.lineTo(cx - rOuter * 0.24, cy);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(w * 0.13)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('NOCT', cx, cy + rOuter * 0.68, w * 0.52);
    }, {
        size: 256,
        clipCircle: true,
        roughness: 0.32,
        metalness: 0.25,
        dayEmissive: glowHex,
        dayEmissiveIntensity: 0.12,
        nightEmissive: glowHex,
        nightEmissiveIntensity: 0.95,
        nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.snowy_owl;
        const g = rHex(applied.accentColor, p.glow);
        const c = rHex(applied.accentColor, p.cloth);
        if (matByName.mat_owl_body) matByName.mat_owl_body.color.set(p.body);
        if (matByName.mat_owl_chest) matByName.mat_owl_chest.color.set(p.chest);
        if (matByName.mat_owl_primary) matByName.mat_owl_primary.color.set(p.primary);
        if (matByName.mat_owl_secondary) matByName.mat_owl_secondary.color.set(p.secondary);
        if (matByName.mat_owl_dark) matByName.mat_owl_dark.color.set(p.dark);
        if (matByName.mat_owl_beak) matByName.mat_owl_beak.color.set(p.beak);
        if (matByName.mat_owl_talon) matByName.mat_owl_talon.color.set(p.talon);
        if (matByName.mat_owl_leather) matByName.mat_owl_leather.color.set(p.leather);
        if (matByName.mat_owl_cloth) matByName.mat_owl_cloth.color.set(c);
        if (matByName.mat_owl_brass) matByName.mat_owl_brass.color.set(p.brass);
        if (matByName.mat_owl_glow) {
            matByName.mat_owl_glow.color.set(g);
            setDayEmissive(matByName.mat_owl_glow, g, 0.38);
            setNightEmissive(matByName.mat_owl_glow, g, 1.75);
        }
        if (matByName.mat_owl_crest_decal) {
            setDayEmissive(matByName.mat_owl_crest_decal, g, 0.12);
            setNightEmissive(matByName.mat_owl_crest_decal, g, 0.95);
        }
    });

    // ---- 1. Root & Pitched Avian Torso ----
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-35, 35], z: [-30, 30] }
    }));
    const bodyOffset = makeBoneOffset(bodyPivot, 'body_offset', [L.bodyPitchRad, 0, 0], [0, 0, 0], { isPreview: false });

    const torsoSpec = createCreatureTorsoSpec(L.bodyLen, L.chestRx, L.chestRy, 0.75, 0.54, 0.03 * S, {
        dorsalRidge: 0.06,
        sternalKeel: 0.19,
        muscleProfile: { pectoralBulge: 0.14, flankTuck: 0.06 }
    });
    const torsoMesh = markNamedPart(makeMesh('owl_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 22, radialSeg: 18 }), matBody));
    bodyOffset.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.42);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.48);

    // Plush downy owl breast bib + scalloped chest plumes
    const breastGeo = makeCurvedPatch(sFront.rx * 1.48, L.bodyLen * 0.54, 0.016 * S, 1 / (sFront.rx * 0.96), 0.35, { segX: 10, segY: 8, oval: 0.88 });
    const breastMesh = makeMesh('owl_breast_bib', breastGeo, matChest);
    breastMesh.rotation.x = Math.PI * 0.56;
    breastMesh.position.set(0, sMid.botY + 0.022 * S, L.halfL * 0.14);
    bodyOffset.add(breastMesh);
    breastGeo.dispose();

    const chestTuftSpecs = [
        [0, 0.52, 0.0, 0.17, 0.11],
        [-1, 0.36, 0.42, 0.15, 0.095],
        [1, 0.36, -0.42, 0.15, 0.095],
        [0, 0.18, 0.0, 0.16, 0.10]
    ];
    for (const [idx, [sgnX, zFrac, yaw, fLen, fW]] of chestTuftSpecs.entries()) {
        const zPos = L.halfL * zFrac;
        const ang = Math.PI + sgnX * 0.42;
        const pt = torsoSpec.evalSurfaceAt(zPos, ang, -0.008 * S);
        const fGeo = makeFeatherGeo(fLen * S, fW * S, 0.014 * S, { droop: 0.14, style: 'avian_organic' });
        const tuft = makeMesh(`owl_chest_plume_${idx + 1}`, fGeo, idx % 2 === 0 ? matChest : matSecondaryFeather);
        tuft.position.set(pt[0], pt[1], pt[2]);
        tuft.rotation.set(Math.PI * 0.72, yaw, 0);
        bodyOffset.add(tuft);
        fGeo.dispose();
    }

    // ---- 2. Plush Neck & Iconic Great-Horned Owl Head ----
    const neckRes = buildCreatureNeck(torsoSpec, bodyOffset, matBody, {
        scale: S,
        name: 'owl_neck',
        pivotName: 'neck_pivot',
        bonePrefix: 'neck',
        zNeck: L.halfL * 0.80,
        neckH: L.neckH,
        neckFwd: L.neckFwd,
        rBase: L.chestRy * 0.58,
        rMid: 0.19 * S,
        rTip: 0.17 * S,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        boneCount: 3,
        limitsDeg: { x: [-25, 25], y: [-45, 45], z: [-20, 20] }
    });
    markNamedPart(neckRes.neckPivot);

    // Feathered neck ruff collar ring
    for (let i = 0; i < 8; i++) {
        const ang = (i / 8) * Math.PI * 2;
        const surf = neckRes.evalNeckSurfaceAt(0.42, ang, -0.008 * S);
        const ruffGeo = makeFeatherGeo(0.15 * S, 0.095 * S, 0.015 * S, { droop: 0.18, style: 'avian_organic' });
        const ruffMesh = makeMesh(`owl_neck_ruff_${i + 1}`, ruffGeo, i % 2 === 0 ? matChest : matBody);
        ruffMesh.position.set(surf.localPos[0], surf.localPos[1], surf.localPos[2]);
        ruffMesh.rotation.set(0.68, Math.atan2(surf.surfaceNormal[0], surf.surfaceNormal[2]), 0);
        surf.bone.add(ruffMesh);
        ruffGeo.dispose();
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, neckRes.headAnchorLocal, {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-35, 35], y: [-110, 110], z: [-35, 35] }
    }));

    const headSpec = {
        headProfile: 'avian_raptor',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: 0.12 * S,
        snoutH: 0.11 * S,
        snoutDrop: 0.045 * S,
        browRidge: 0.055,
        cheekFullness: 0.16
    };
    const headMesh = markNamedPart(makeMesh('owl_head', makeCreatureHeadLoft(headSpec), matBody));
    headPivot.add(headMesh);

    const face = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matBody,
        primary: matBody,
        trim: matBeak,
        horn: matBeak,
        trimDark: matDarkFeather
    }, {
        archetypeRole: 'avian_raptor',
        irisColor: pal.eye,
        pupilShape: 'round',
        eyeRadius: L.rEye,
        browFierceness: 0.42,
        hasArticulatedJaw: true
    });

    // Iconic owl facial discs + sweeping ear tufts (plumicorns)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;

        const discAnchor = evalCreatureHeadPoint(headSpec, 0.54, sgn * 36, 0.008 * S);
        const discGeo = makeLatheProfile([
            [0.068 * S, 0], [0.105 * S, 0.008 * S], [0.112 * S, 0.022 * S],
            [0.092 * S, 0.028 * S], [0.068 * S, 0.016 * S], [0.068 * S, 0]
        ], 14);
        const discMesh = makeMesh(`owl_facial_disc_${side}`, discGeo, matChest);
        discMesh.position.set(discAnchor[0], discAnchor[1], discAnchor[2]);
        discMesh.rotation.set(Math.PI * 0.48, sgn * 0.24, 0);
        headPivot.add(discMesh);
        discGeo.dispose();

        const rimGeo = makeTaperedTube([
            [sgn * 0.02 * S, 0.08 * S, 0.01 * S],
            [sgn * 0.085 * S, 0.045 * S, -0.01 * S],
            [sgn * 0.095 * S, -0.035 * S, -0.015 * S],
            [sgn * 0.045 * S, -0.085 * S, 0.0]
        ], [0.012 * S, 0.015 * S, 0.014 * S, 0.010 * S], 10, 6);
        const rimMesh = makeMesh(`owl_disc_rim_${side}`, rimGeo, matDarkFeather);
        rimMesh.position.set(discAnchor[0], discAnchor[1], discAnchor[2] - 0.006 * S);
        headPivot.add(rimMesh);
        rimGeo.dispose();

        // Twin layered ear tufts (plumicorns)
        const tuftBase = evalCreatureHeadPoint(headSpec, 0.36, sgn * 50, -0.014 * S);
        for (let tIdx = 0; tIdx < 2; tIdx++) {
            const fGeo = makeFeatherGeo((0.22 - tIdx * 0.05) * S, (0.062 - tIdx * 0.012) * S, 0.014 * S, {
                droop: -0.08, curveX: sgn * 0.04, side, style: 'avian_organic'
            });
            const tuft = makeMesh(`owl_ear_tuft_${side}_${tIdx + 1}`, fGeo, tIdx === 0 ? matDarkFeather : matSecondaryFeather);
            tuft.position.set(tuftBase[0] + sgn * tIdx * 0.016 * S, tuftBase[1] - tIdx * 0.012 * S, tuftBase[2] - tIdx * 0.018 * S);
            tuft.rotation.set(-0.62 - tIdx * 0.14, Math.PI + sgn * (0.48 + tIdx * 0.12), sgn * -0.18);
            headPivot.add(tuft);
            fGeo.dispose();
        }
    }

    // ---- 3. 3-Stage Z-Fold Feathered Avian Wings (+X = Left, -X = Right) ----
    const wingChains = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scapulaPos = [sgn * (L.chestRx * 0.86), L.chestRy * 0.36, L.halfL * 0.22];
        const chain = makeBackMountWingChain(side, bodyOffset, {
            space: 'creature_body',
            wingType: 'avian',
            scale: S,
            scapulaPos,
            humerusLength: L.humerusLen,
            radiusLength: L.radiusLen,
            manusLength: L.manusLen,
            foldAmount: wingFold
        });
        wingChains[side] = chain;
        markNamedPart(chain.shoulderPivot);
        markNamedPart(chain.elbowPivot);
        markNamedPart(chain.wristPivot);

        buildAvianWingPlumage(chain, {
            primary: matPrimaryFeather,
            covert: matBody,
            secondary: matSecondaryFeather,
            tip: matDarkFeather,
            frame: matDarkFeather
        }, {
            scale: S,
            style: 'avian_organic',
            scapularCount: 4,
            secondaryCount: 6,
            primaryCount: 6,
            chordScale: 1.06
        });

        if (hasBarding) {
            const guardGeo = makeCurvedPatch(0.24 * S, 0.16 * S, 0.016 * S, 2.2, 0.9, { oval: 0.82 });
            const guardMesh = makeMesh(`owl_wing_guard_${side}`, guardGeo, matBrass);
            guardMesh.position.set(sgn * 0.14 * S, 0.048 * S, 0.06 * S);
            guardMesh.rotation.set(0.22, sgn * -0.25, sgn * -0.18);
            chain.shoulderHost.add(guardMesh);
            guardGeo.dispose();
        }
    }

    // ---- 4. Articulated Fanned Owl Tail (Rectrices) ----
    const tailRes = buildCreatureTail(torsoSpec, bodyOffset, matBody, {
        scale: S,
        style: 'terrestrial',
        name: 'owl_tail_base',
        pivotName: 'tail_pivot',
        bonePrefix: 'tail',
        zAttach: -L.halfL * 0.78,
        length: L.tailLen,
        droopY: -0.05 * S,
        rMid: 0.10 * S,
        rTip: 0.052 * S,
        boneCount: 2,
        limitsDeg: { x: [-28, 28], y: [-32, 32] }
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_rudder', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-28, 28], y: [-32, 32] } });
    }

    const tailFanCount = 7;
    for (let i = 0; i < tailFanCount; i++) {
        const u = (i / (tailFanCount - 1)) * 2 - 1;
        const yaw = u * 0.56;
        const lenScale = 1.0 - Math.abs(u) * 0.16;
        const fGeo = makeFeatherGeo(L.rectrixLen * lenScale, 0.135 * S, 0.014 * S, {
            droop: 0.06,
            side: u >= 0 ? 'l' : 'r',
            style: 'avian_organic'
        });
        const fMat = (i === 0 || i === tailFanCount - 1) ? matDarkFeather : (i % 2 === 0 ? matPrimaryFeather : matSecondaryFeather);
        const rectrix = makeMesh(`owl_tail_rectrix_${i + 1}`, fGeo, fMat);
        rectrix.position.set(u * 0.048 * S, -Math.abs(u) * 0.010 * S + (i % 2) * 0.004 * S, 0.04 * S);
        rectrix.rotation.set(0.08, Math.PI + yaw, 0);
        tailRes.tipBone.add(rectrix);
        fGeo.dispose();
    }

    // ---- 5. Tucked Feathered Raptor Legs & Talons ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hipPos = [sgn * L.chestRx * 0.54, sMid.botY + 0.05 * S, -L.halfL * 0.12];
        const legPivot = markNamedPart(mountPivotAtLocal(`leg_${side}_pivot`, bodyOffset, hipPos, {
            role: 'tucked_talon_leg', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-40, 45], z: [-18, 18] }
        }));
        const legOffset = makeOffsetGroup(legPivot, `leg_${side}_offset`, { rot: [0.58, 0, sgn * 0.08], pos: [0, 0, 0] });

        const thighGeo = makeLatheProfile([
            [0, 0.04 * S], [0.105 * S, 0.01 * S], [0.115 * S, -0.08 * S],
            [0.082 * S, -0.18 * S], [0.055 * S, -0.24 * S], [0, -0.25 * S]
        ], 12);
        legOffset.add(makeMesh(`owl_thigh_${side}`, thighGeo, matChest));
        thighGeo.dispose();

        const tarsusGeo = makeLatheProfile([
            [0, -0.21 * S], [0.052 * S, -0.22 * S], [0.042 * S, -0.34 * S], [0, -0.36 * S]
        ], 10);
        legOffset.add(makeMesh(`owl_tarsus_${side}`, tarsusGeo, matBody));
        tarsusGeo.dispose();

        const talonGrp = makeSculptedPawOrHoof(`owl_talon_${side}`, 'reptile_talon', {
            primary: matBeak,
            claw: matTalon,
            trim: matDarkFeather
        }, { scale: S * 0.92 });
        talonGrp.position.set(0, -0.36 * S, 0.02 * S);
        talonGrp.rotation.set(0.32, 0, 0);
        legOffset.add(talonGrp);
    }

    // ---- 6. Modular Saddle, Harness, Hero Asymmetry & Arcane Barding ----
    const saddleSeatY = sMid.topY + 0.038 * S;
    if (hasSaddle) {
        const padGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.34, L.halfL * 0.30, {
            segZ: 12, segA: 14, spanAngleDeg: 112, thickness: 0.026 * S, clearance: 0.010 * S
        });
        const padMesh = markNamedPart(makeMesh('owl_saddle_pad', padGeo, matCloth));
        bodyOffset.add(padMesh);
        padGeo.dispose();

        const seatGeo = makeRoundedBox(0.36 * S, 0.065 * S, 0.38 * S, 0.024 * S, 3, 2.3);
        const seatMesh = makeMesh('owl_saddle_seat', seatGeo, matLeather);
        seatMesh.position.set(0, sMid.topY + 0.032 * S, -0.02 * S);
        bodyOffset.add(seatMesh);
        seatGeo.dispose();

        // High curved cantle backrest
        const cantleGeo = makeCurvedPatch(0.38 * S, 0.17 * S, 0.036 * S, 2.4, 0.4, { oval: 0.72 });
        const cantleMesh = makeMesh('owl_saddle_cantle', cantleGeo, matLeather);
        cantleMesh.position.set(0, sMid.topY + 0.105 * S, -0.20 * S);
        cantleMesh.rotation.x = -0.26;
        bodyOffset.add(cantleMesh);
        cantleGeo.dispose();

        // Forward pommel arch & brass rein ring
        const pommelGeo = makeRoundedBox(0.26 * S, 0.13 * S, 0.075 * S, 0.026 * S, 3, 2.2, 0.82);
        const pommelMesh = makeMesh('owl_saddle_pommel', pommelGeo, matLeather);
        pommelMesh.position.set(0, sMid.topY + 0.095 * S, 0.17 * S);
        pommelMesh.rotation.x = 0.22;
        bodyOffset.add(pommelMesh);
        pommelGeo.dispose();

        const pommelCap = makeMesh('owl_pommel_brass', makeRoundedBox(0.11 * S, 0.042 * S, 0.088 * S, 0.014 * S, 2, 2.1), matBrass);
        pommelCap.position.set(0, sMid.topY + 0.155 * S, 0.18 * S);
        bodyOffset.add(pommelCap);

        // Conformed leather girth strap around torso
        const girthPts = [];
        for (let i = 0; i <= 14; i++) {
            const ang = (i / 14) * Math.PI * 2;
            girthPts.push(torsoSpec.evalSurfaceAt(0.05 * S, ang, 0.012 * S));
        }
        const girthGeo = makeTaperedTube(girthPts, 0.022 * S, 22, 6, { profile: 'strap', aspect: 0.42, closed: true });
        bodyOffset.add(makeMesh('owl_saddle_girth', girthGeo, matLeather));
        girthGeo.dispose();

        // Twin leather stirrups
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const strapTop = torsoSpec.evalSurfaceAt(0.04 * S, sgn * 1.12, 0.014 * S);
            const strapBot = [strapTop[0] + sgn * 0.04 * S, strapTop[1] - 0.24 * S, strapTop[2] - 0.02 * S];
            makeStrutBetween(`owl_stirrup_strap_${side}`, strapTop, strapBot, 0.012 * S, matLeather, { embed: 0.015 * S, parent: bodyOffset });

            const ironGeo = makeTaperedTube([
                [0, 0.045 * S, 0], [0, -0.02 * S, 0.045 * S], [0, -0.045 * S, 0.032 * S],
                [0, -0.045 * S, -0.032 * S], [0, -0.02 * S, -0.045 * S], [0, 0.045 * S, 0]
            ], 0.008 * S, 12, 6, { closed: true });
            const ironMesh = makeMesh(`owl_stirrup_iron_${side}`, ironGeo, matBrass);
            ironMesh.position.set(strapBot[0], strapBot[1] - 0.035 * S, strapBot[2]);
            bodyOffset.add(ironMesh);
            ironGeo.dispose();
        }

        // Hero Asymmetry 1 (Left Flank): Conformed travel bedroll
        buildSaddleBedroll('owl_saddle_bedroll', torsoSpec, {
            cloth: matCloth,
            strap: matLeather,
            buckle: matBrass
        }, {
            scale: S,
            placement: 'flank_longitudinal',
            side: 'l',
            zCenter: -L.halfL * 0.30,
            angRad: 0.92,
            radius: 0.068 * S,
            length: 0.32 * S,
            parent: bodyOffset
        });

        // Hero Asymmetry 2 (Right Flank): Suspended brass & glowing guide lantern
        const lanAnchor = torsoSpec.evalSurfaceAt(-L.halfL * 0.22, -0.96, 0.012 * S);
        const lanHook = [lanAnchor[0] - 0.095 * S, lanAnchor[1] + 0.02 * S, lanAnchor[2] - 0.02 * S];
        makeStrutBetween('owl_lantern_bracket', lanAnchor, lanHook, 0.013 * S, matBrass, { embed: 0.018 * S, parent: bodyOffset });

        const lanPivot = markNamedPart(mountPivotAtLocal('lantern_pivot', bodyOffset, lanHook, {
            role: 'dangling_lantern', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-30, 30], z: [-25, 25] }
        }));
        const lanOffset = makeOffsetGroup(lanPivot, 'lantern_offset', { rot: [-L.bodyPitchRad, 0, 0], pos: [0, 0, 0] });
        const lanCapGeo = makeLatheProfile([
            [0, 0.02 * S], [0.024 * S, 0.01 * S], [L.rLantern * 1.08, -0.025 * S], [0, -0.03 * S]
        ], 10);
        lanOffset.add(makeMesh('owl_lantern_cap', lanCapGeo, matBrass));
        lanCapGeo.dispose();

        const lanGlassGeo = makeLatheProfile([
            [0, -0.024 * S], [L.rLantern * 0.86, -0.028 * S], [L.rLantern * 0.78, -0.115 * S], [0, -0.12 * S]
        ], 10);
        lanOffset.add(makeMesh('owl_lantern_glass', lanGlassGeo, matGlass, false));
        lanGlassGeo.dispose();

        const lanCore = makeMesh('owl_lantern_core', makeFaceted(new THREE.OctahedronGeometry(L.rLantern * 0.44, 0)), matGlow, false);
        lanCore.position.set(0, -0.072 * S, 0);
        lanOffset.add(lanCore);

        const lanBaseGeo = makeLatheProfile([
            [0, -0.115 * S], [L.rLantern * 0.92, -0.118 * S], [L.rLantern * 0.62, -0.142 * S], [0, -0.155 * S]
        ], 10);
        lanOffset.add(makeMesh('owl_lantern_base', lanBaseGeo, matBrass));
        lanBaseGeo.dispose();

        // Circular brass medallion with canvas decal on saddle cantle back (visible in back_34)
        const medalGeo = makeLatheProfile([
            [0, 0], [0.078 * S, 0], [0.078 * S, 0.018 * S], [0.068 * S, 0.022 * S], [0, 0.022 * S]
        ], 16);
        const medalMesh = makeMesh('owl_cantle_medallion', medalGeo, matBrass);
        medalMesh.position.set(0, sMid.topY + 0.11 * S, -0.225 * S);
        medalMesh.rotation.x = -Math.PI * 0.5 - 0.26;
        bodyOffset.add(medalMesh);
        medalGeo.dispose();
        mountSurfaceDecal('owl_cantle_crest', medalMesh, crestDecalMat, [0.125 * S, 0.125 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045
        });
    }

    if (hasBarding) {
        // Ornate pectoral breastplate armor + glowing rune gem
        const bPlateGeo = makeCurvedPatch(sFront.rx * 1.28, 0.28 * S, 0.022 * S, 1 / (sFront.rx * 0.88), 0.48, { oval: 0.78 });
        const bPlate = markNamedPart(makeMesh('owl_breastplate', bPlateGeo, matBrass));
        bPlate.position.set(0, sFront.botY + 0.11 * S, L.halfL * 0.58);
        bPlate.rotation.x = 0.78;
        bodyOffset.add(bPlate);
        bPlateGeo.dispose();

        const chestGem = makeMesh('owl_breast_gem', makeFaceted(new THREE.OctahedronGeometry(0.052 * S, 0)), matGlow, false);
        chestGem.position.set(0, sFront.botY + 0.095 * S, L.halfL * 0.63);
        chestGem.scale.set(0.85, 1.2, 0.55);
        bodyOffset.add(chestGem);

        // Conformed arcane brow circlet on head
        const crownGeo = makeConformedHeadArmor(headSpec, 0.18, 0.58, {
            segZ: 8, segA: 12, spanAngleDeg: 118, thickness: 0.018 * S, clearance: 0.010 * S, crestHeight: 0.028 * S
        });
        headPivot.add(markNamedPart(makeMesh('owl_brow_circlet', crownGeo, matBrass)));
        crownGeo.dispose();

        const browGemPt = evalCreatureHeadPoint(headSpec, 0.44, 0, 0.026 * S);
        const browGem = makeMesh('owl_brow_gem', makeFaceted(new THREE.OctahedronGeometry(0.032 * S, 0)), matGlow, false);
        browGem.position.set(browGemPt[0], browGemPt[1], browGemPt[2]);
        browGem.scale.set(0.75, 1.15, 0.55);
        headPivot.add(browGem);
    }

    // ---- 7. Standard Sockets & Analytical Colliders ----
    addSocket('rider_seat', bodyOffset, [0, saddleSeatY + 0.03 * S, -0.02 * S], [-L.bodyPitchRad, 0, 0], {
        accepts: ['character_rider']
    });
    addSocket('reins_anchor', bodyOffset, [0, sMid.topY + 0.14 * S, 0.18 * S], [-L.bodyPitchRad, 0, 0], {
        accepts: ['reins_anchor']
    });
    addSocket('head_top', headPivot, [0, L.craniumH * 0.58, L.headLen * 0.14], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status']
    });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.04 * S, L.headLen * 0.72], [0, 0, 0], {
        accepts: ['vfx_breath']
    });

    addAutoCollider(torsoMesh, { name: 'col_owl_torso', type: 'capsule', axis: 'z', parentNode: bodyOffset, layer: 'creature' });
    addCollider({
        name: 'col_owl_head', type: 'sphere', parentNode: headPivot,
        center: [0, 0.04 * S, L.headLen * 0.24], radius: L.craniumW * 0.56, layer: 'creature'
    });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        addCollider({
            name: `col_owl_wing_${side}`, type: 'box', parentNode: wingChains[side].elbowPivot,
            center: [sgn * L.radiusLen * 0.52, 0.02 * S, -0.18 * S],
            halfExtents: [L.radiusLen * 0.62, 0.07 * S, 0.34 * S],
            rot: [0, sgn * -0.14, 0],
            layer: 'creature'
        });
    }

    const totalWingSpan = (L.chestRx * 1.72 + (L.humerusLen + L.radiusLen + L.manusLen) * 2.0);
    const foldedWidth = (L.chestRx * 2.2 + L.humerusLen * 0.55);

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {
            wingSpan: Number(totalWingSpan.toFixed(4)),
            humerusLength: Number(L.humerusLen.toFixed(4)),
            radiusLength: Number(L.radiusLen.toFixed(4)),
            manusLength: Number(L.manusLen.toFixed(4)),
            foldedWidth: Number(foldedWidth.toFixed(4)),
            tailLength: Number((L.tailLen + L.rectrixLen).toFixed(4))
        }
    });
}