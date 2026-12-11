// Asset: falcon | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 02c_aquatic_flyer (Avian Raptor) | Rig: aquatic_flyer (3-Stage Z-Fold Wings)
// Blueprint: Vinyl-chibi aerodynamic falcon with pitched keel torso, skinned neck/tail, feathered Z-fold wings, tucked talons & optional falconry hardware.

export const meta = {
    id: 'falcon',
    name: 'Peregrine Falcon',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 1.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flying_creature', 'raptor_stoop', 'falconry_companion'],
    sceneTags: ['avian', 'falcon', 'raptor', 'bird', 'wild', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'peregrine_slate', options: ['peregrine_slate', 'gyrfalcon_snow', 'kestrel_russet'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpan: { type: 'number', group: 'proportion', default: 1.85, min: 1.45, max: 2.35, step: 0.10 },
        wingFold: { type: 'number', group: 'proportion', default: 0.12, min: 0.0, max: 0.75, step: 0.05 },
        falconryGear: { type: 'select', group: 'structure', default: 'jesses_band', options: ['wild', 'jesses_band', 'royal_crest_bell'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Peregrine Soar', values: { colorway: 'peregrine_slate', accentColor: '', wingSpan: 1.85, wingFold: 0.12, falconryGear: 'jesses_band', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Kestrel Dart', values: { colorway: 'kestrel_russet', accentColor: '', wingSpan: 1.45, wingFold: 0.55, falconryGear: 'wild', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Royal Gyrfalcon', values: { colorway: 'gyrfalcon_snow', accentColor: '', wingSpan: 2.35, wingFold: 0.04, falconryGear: 'royal_crest_bell', nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Twilight Hunter', values: { colorway: 'peregrine_slate', accentColor: '#FF9E2C', wingSpan: 1.95, wingFold: 0.20, falconryGear: 'royal_crest_bell', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'High-Speed Stoop', values: { colorway: 'kestrel_russet', accentColor: '#00E5FF', wingSpan: 1.75, wingFold: 0.68, falconryGear: 'wild', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['golden_eagle', 'barn_owl', 'falconer_perch', 'leather_gauntlet'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal, makeOffsetGroup,
        createCreatureTorsoSpec, buildCreatureNeck, buildCreatureTail,
        makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        makeBackMountWingChain, buildAvianWingPlumage, makeFeatherGeo, makeSculptedPawOrHoof,
        makeCurvedPatch, makeTaperedTube, makeLatheProfile, makeRoundedBox, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['peregrine_slate', 'gyrfalcon_snow', 'kestrel_russet'], 'peregrine_slate');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpan = clamp(options.wingSpan, 1.45, 2.35, 1.85);
    const wingFold = clamp(options.wingFold, 0.0, 0.75, 0.12);
    const falconryGear = pick(options.falconryGear, ['wild', 'jesses_band', 'royal_crest_bell'], 'jesses_band');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, wingSpan, wingFold, falconryGear, nightMode, scale: S });

    const PALETTES = {
        peregrine_slate: {
            body: '#4A586B',
            headDark: '#262E3A',
            breast: '#F4EDE1',
            covert: '#65758A',
            primary: '#354052',
            darkTip: '#1F252F',
            cere: '#E5B83B',
            talon: '#23272E',
            leather: '#5A3A22',
            brass: '#D4A24C',
            accent: '#FF9E2C'
        },
        gyrfalcon_snow: {
            body: '#DCE4EC',
            headDark: '#8E9BAA',
            breast: '#F8FBFE',
            covert: '#C5D1DD',
            primary: '#9BA9B8',
            darkTip: '#475261',
            cere: '#E2BA50',
            talon: '#2E343D',
            leather: '#4B3628',
            brass: '#DFB459',
            accent: '#00E5FF'
        },
        kestrel_russet: {
            body: '#9E5134',
            headDark: '#47586B',
            breast: '#F6E6CF',
            covert: '#B96643',
            primary: '#4A3B36',
            darkTip: '#242226',
            cere: '#E8B535',
            talon: '#252326',
            leather: '#52341F',
            brass: '#D4A24C',
            accent: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.peregrine_slate;
    const accentHex = resolveHex(accentColor, pal.accent);

    const bodyLen = 0.72 * S;
    const halfL = bodyLen * 0.5;
    const chestRx = 0.165 * S;
    const chestRy = 0.185 * S;
    const scapulaHalfW = chestRx * 0.80;
    const totalWingSpan = wingSpan * S;
    const singleSpan = Math.max(0.42 * S, totalWingSpan * 0.5 - scapulaHalfW);

    const L = strictLayout({
        S,
        bodyLen,
        halfL,
        chestRx,
        chestRy,
        scapulaHalfW,
        wingSpan: totalWingSpan,
        humerusLen: singleSpan * 0.30,
        radiusLen: singleSpan * 0.38,
        manusLen: singleSpan * 0.32,
        foldedWidth: chestRx * 2.0 + singleSpan * 0.22,
        headLen: 0.27 * S,
        craniumW: 0.155 * S,
        craniumH: 0.150 * S,
        snoutW: 0.088 * S,
        snoutH: 0.082 * S,
        tailLen: 0.44 * S,
        rLeg: 0.028 * S,
        rBand: 0.022 * S,
        rBell: 0.022 * S,
        rGem: 0.016 * S
    });

    const matBody = makeMat('mat_falcon_body', 'primary_surface', { color: pal.body, roughness: 0.72, metalness: 0.02, microKind: 'cloth_fold' });
    const matHeadDark = makeMat('mat_falcon_head', 'primary_surface', { color: pal.headDark, roughness: 0.68, metalness: 0.03, microKind: 'cloth_fold' });
    const matBreast = makeMat('mat_falcon_breast', 'secondary_trim', { color: pal.breast, roughness: 0.78, metalness: 0.02, microKind: 'cloth_fold' });
    const matCovert = makeMat('mat_falcon_covert', 'secondary_trim', { color: pal.covert, roughness: 0.74, metalness: 0.02, microKind: 'cloth_fold' });
    const matPrimary = makeMat('mat_falcon_primary', 'primary_surface', { color: pal.primary, roughness: 0.62, metalness: 0.04, microKind: 'cloth_fold' });
    const matDarkTip = makeMat('mat_falcon_dark_tip', 'secondary_trim', { color: pal.darkTip, roughness: 0.66, metalness: 0.04 });
    const matCere = makeMat('mat_falcon_cere', 'organic_skin', { color: pal.cere, roughness: 0.42, metalness: 0.06, microKind: 'horn_bone' });
    const matTalon = makeMat('mat_falcon_talon', 'organic_skin', { color: pal.talon, roughness: 0.24, metalness: 0.10, microKind: 'horn_bone' });
    const matLeather = makeMat('mat_falcon_leather', 'cloth_accent', { color: pal.leather, roughness: 0.74, metalness: 0.04, microKind: 'leather' });
    const matBrass = makeMat('mat_falcon_brass', 'metal_hardware', { color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matAccentGlow = makeMat('mat_falcon_accent', 'emissive_core', {
        color: accentHex, roughness: 0.12, metalness: 0.12,
        emissive: accentHex, emissiveIntensity: nightMode ? 1.55 : 0.28,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.28,
        nightEmissive: accentHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matBreastDecal = makeCanvasDecal('mat_falcon_breast_bars', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B313B';
        const rows = 5;
        for (let r = 0; r < rows; r++) {
            const y = h * (0.16 + r * 0.16);
            const cols = 3 + (r % 2);
            for (let c = 0; c < cols; c++) {
                const x = w * (0.20 + (c / Math.max(1, cols - 1)) * 0.60);
                ctx.beginPath();
                ctx.ellipse(x, y, w * 0.055, h * 0.028, 0, 0, Math.PI * 2);
                ctx.fill();
            }
        }
    }, { size: 256, roughness: 0.78, metalness: 0.02, alphaTest: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.peregrine_slate;
        const g = rHex(applied.accentColor, p.accent);
        if (matByName.mat_falcon_body) matByName.mat_falcon_body.color.set(p.body);
        if (matByName.mat_falcon_head) matByName.mat_falcon_head.color.set(p.headDark);
        if (matByName.mat_falcon_breast) matByName.mat_falcon_breast.color.set(p.breast);
        if (matByName.mat_falcon_covert) matByName.mat_falcon_covert.color.set(p.covert);
        if (matByName.mat_falcon_primary) matByName.mat_falcon_primary.color.set(p.primary);
        if (matByName.mat_falcon_dark_tip) matByName.mat_falcon_dark_tip.color.set(p.darkTip);
        if (matByName.mat_falcon_cere) matByName.mat_falcon_cere.color.set(p.cere);
        if (matByName.mat_falcon_talon) matByName.mat_falcon_talon.color.set(p.talon);
        if (matByName.mat_falcon_leather) matByName.mat_falcon_leather.color.set(p.leather);
        if (matByName.mat_falcon_brass) matByName.mat_falcon_brass.color.set(p.brass);
        if (matByName.mat_falcon_accent) {
            matByName.mat_falcon_accent.color.set(g);
            setDayEmissive(matByName.mat_falcon_accent, g, 0.28);
            setNightEmissive(matByName.mat_falcon_accent, g, 1.55);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-35, 35], z: [-30, 30] }
    }));
    const bodyOffset = makeBoneOffset(bodyPivot, 'body_offset', [-0.24, 0, 0], [0, 0, 0], { isPreview: false });

    const torsoSpec = createCreatureTorsoSpec(L.bodyLen, L.chestRx, L.chestRy, 0.74, 0.52, 0.025 * S, {
        dorsalRidge: 0.10, sternalKeel: 0.19, bellyFlat: 0.04
    });
    const torsoMesh = markNamedPart(makeMesh('falcon_torso', torsoSpec.makeTorsoGeo(), matBody));
    bodyOffset.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.32);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.45);

    const breastGeo = makeCurvedPatch(sFront.rx * 1.48, L.bodyLen * 0.56, 0.012 * S, 1 / (sFront.rx * 0.96), 0.35 / L.bodyLen, { oval: 0.88 });
    const breastMesh = makeMesh('falcon_breast_shield', breastGeo, matBreast);
    breastMesh.rotation.x = Math.PI * 0.5 + 0.12;
    breastMesh.position.set(0, sMid.botY + 0.008 * S, L.halfL * 0.08);
    bodyOffset.add(breastMesh);
    breastGeo.dispose();

    mountSurfaceDecal('falcon_breast_barring', breastMesh, matBreastDecal, [sFront.rx * 1.15, L.bodyLen * 0.36], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const mantleGeo = makeCurvedPatch(sMid.rx * 1.38, L.bodyLen * 0.48, 0.010 * S, -1 / (sMid.rx * 1.05), 0, { oval: 0.85 });
    const mantleMesh = makeMesh('falcon_dorsal_mantle', mantleGeo, matCovert);
    mantleMesh.rotation.x = -Math.PI * 0.5;
    mantleMesh.position.set(0, sMid.topY - 0.004 * S, -L.halfL * 0.04);
    bodyOffset.add(mantleMesh);
    mantleGeo.dispose();

    const neckRes = buildCreatureNeck(torsoSpec, bodyOffset, matHeadDark, {
        scale: S,
        name: 'falcon_neck',
        pivotName: 'neck_pivot',
        bonePrefix: 'neck',
        zNeck: L.halfL * 0.80,
        neckH: 0.14 * S,
        neckFwd: 0.11 * S,
        rBase: L.chestRy * 0.56,
        rMid: L.chestRy * 0.44,
        rTip: L.chestRy * 0.38,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        boneCount: 3,
        limitsDeg: { x: [-25, 25], y: [-35, 35], z: [-18, 18] }
    });
    markNamedPart(neckRes.neckPivot);

    for (let i = 0; i < 3; i++) {
        const u = 0.22 + i * 0.26;
        const throatPt = neckRes.evalNeckSurfaceAt(u, Math.PI, 0.004 * S);
        const bibGeo = makeFeatherGeo(0.068 * S, 0.048 * S, 0.009 * S, { droop: 0.010 * S, style: 'avian_organic' });
        const bib = makeMesh(`falcon_throat_hackle_${i}`, bibGeo, matBreast);
        bib.position.set(throatPt.localPos[0], throatPt.localPos[1], throatPt.localPos[2]);
        bib.rotation.set(throatPt.rotX + 1.15, (rand() - 0.5) * 0.08, 0);
        throatPt.bone.add(bib);
        bibGeo.dispose();
    }

    const napePt = neckRes.evalNeckAt(0.55, 0.005 * S);
    const napeGeo = makeFeatherGeo(0.082 * S, 0.056 * S, 0.010 * S, { droop: 0.012 * S, style: 'avian_organic' });
    const napePlume = makeMesh('falcon_nape_plume', napeGeo, matHeadDark);
    napePlume.position.set(napePt.localPos[0], napePt.localPos[1], napePt.localPos[2]);
    napePlume.rotation.set(-0.22, Math.PI, 0);
    napePt.bone.add(napePlume);
    napeGeo.dispose();

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, neckRes.headAnchorLocal, {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 28], y: [-55, 55], z: [-25, 25] }
    }));
    const headSpec = {
        headProfile: 'avian_raptor',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.snoutW,
        snoutH: L.snoutH,
        snoutDrop: 0.034 * S,
        browRidge: 0.020 * S
    };
    const headMesh = markNamedPart(makeMesh('falcon_head', makeCreatureHeadLoft(headSpec), matHeadDark));
    headPivot.add(headMesh);

    const face = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matHeadDark, primary: matHeadDark, trim: matCere, horn: matTalon, trimDark: matTalon
    }, {
        archetypeRole: 'avian_raptor',
        irisColor: accentHex,
        pupilShape: 'round',
        browFierceness: 0.88,
        hasArticulatedJaw: true
    });

    const cereGeo = makeRoundedBox(L.snoutW * 0.84, L.snoutH * 0.44, 0.034 * S, 0.012 * S, 2);
    const cereMesh = makeMesh('falcon_beak_cere', cereGeo, matCere);
    cereMesh.position.set(0, 0.012 * S, L.headLen * 0.48);
    headPivot.add(cereMesh);
    cereGeo.dispose();

    const hookGeo = makeTaperedTube(
        [[0, 0.008 * S, L.headLen * 0.56], [0, -0.006 * S, L.headLen * 0.78], [0, -0.048 * S, L.headLen * 0.86]],
        [0.024 * S, 0.016 * S, 0.004 * S], 8, 6
    );
    headPivot.add(makeMesh('falcon_beak_hook', hookGeo, matTalon));
    hookGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const cheekPt = evalCreatureHeadPoint(headSpec, 0.34, sgn * 108, 0.004 * S);
        const cheekGeo = makeCurvedPatch(0.062 * S, 0.048 * S, 0.008 * S, sgn * 8.0 / S, 0, { oval: 0.90 });
        const cheekMesh = makeMesh(`falcon_cheek_${side}`, cheekGeo, matBreast);
        cheekMesh.position.set(cheekPt[0], cheekPt[1], cheekPt[2]);
        cheekMesh.rotation.y = sgn * (Math.PI * 0.42);
        headPivot.add(cheekMesh);
        cheekGeo.dispose();

        const malarPt = evalCreatureHeadPoint(headSpec, 0.46, sgn * 84, 0.006 * S);
        const malarGeo = makeTaperedTube([[0, 0.022 * S, 0.006 * S], [0, -0.006 * S, 0], [0, -0.032 * S, -0.010 * S]], [0.008 * S, 0.010 * S, 0.005 * S], 6, 6);
        const malar = makeMesh(`falcon_malar_stripe_${side}`, malarGeo, matDarkTip);
        malar.position.set(malarPt[0], malarPt[1], malarPt[2]);
        headPivot.add(malar);
        malarGeo.dispose();
    }

    const wingChains = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const chain = makeBackMountWingChain(side, bodyOffset, {
            space: 'creature_body',
            wingType: 'avian',
            scale: S,
            scapulaPos: [sgn * L.scapulaHalfW, L.chestRy * 0.38, L.halfL * 0.22],
            humerusLength: L.humerusLen,
            radiusLength: L.radiusLen,
            manusLength: L.manusLen,
            foldAmount: wingFold
        });
        markNamedPart(chain.shoulderPivot);
        markNamedPart(chain.elbowPivot);
        markNamedPart(chain.wristPivot);
        buildAvianWingPlumage(chain, {
            primary: matPrimary,
            covert: matCovert,
            tip: matDarkTip,
            frame: matBody
        }, {
            scale: S,
            style: 'avian_organic',
            scapularCount: 5,
            secondaryCount: 7,
            primaryCount: 7,
            chordScale: 1.06
        });
        wingChains[side] = chain;
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyOffset, matBody, {
        scale: S,
        style: 'terrestrial',
        name: 'falcon_tail_rump',
        pivotName: 'tail_pivot',
        bonePrefix: 'tail',
        zAttach: -L.halfL * 0.78,
        length: L.tailLen * 0.32,
        droopY: -0.015 * S,
        rMid: 0.056 * S,
        rTip: 0.028 * S,
        boneCount: 2
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_rudder', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 25], y: [-28, 28] } });
    }

    const rectrixCount = 7;
    for (let i = 0; i < rectrixCount; i++) {
        const frac = (i / (rectrixCount - 1)) * 2 - 1;
        const fLen = L.tailLen * (0.94 - Math.abs(frac) * 0.14);
        const fGeo = makeFeatherGeo(fLen, 0.056 * S, 0.008 * S, {
            droop: 0.018 * S,
            side: frac >= 0 ? 'l' : 'r',
            style: 'avian_organic'
        });
        const fMat = Math.abs(frac) > 0.65 ? matDarkTip : (i % 2 === 0 ? matPrimary : matCovert);
        const feather = makeMesh(`falcon_tail_rectrix_${i}`, fGeo, fMat);
        feather.position.set(frac * 0.018 * S, -Math.abs(frac) * 0.005 * S, 0.018 * S);
        feather.rotation.set(0.06, Math.PI + frac * 0.36, frac * 0.06);
        tailRes.tipBone.add(feather);
        fGeo.dispose();
    }

    for (let i = 0; i < 3; i++) {
        const frac = i - 1;
        const covGeo = makeFeatherGeo(L.tailLen * 0.34, 0.052 * S, 0.009 * S, { droop: 0.012 * S, style: 'avian_organic' });
        const cov = makeMesh(`falcon_tail_covert_${i}`, covGeo, matCovert);
        cov.position.set(frac * 0.024 * S, 0.018 * S, 0.032 * S);
        cov.rotation.set(0.08, Math.PI + frac * 0.22 + (rand() - 0.5) * 0.05, 0);
        tailRes.tipBone.add(cov);
        covGeo.dispose();
    }

    const legHosts = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hipPt = torsoSpec.evalSurfaceAt(-L.halfL * 0.16, sgn * (146 * Math.PI / 180), -0.018 * S);
        const legPivot = markNamedPart(mountPivotAtLocal(`leg_${side}_pivot`, bodyOffset, hipPt, {
            role: 'raptor_leg', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 55], z: [-18, 18] }
        }));
        const legOffset = makeOffsetGroup(legPivot, `leg_${side}_offset`, { rot: [0.58, 0, sgn * 0.08], pos: [0, 0, 0] });

        const drumGeo = makeLatheProfile([[0, 0.02 * S], [L.rLeg * 1.65, 0], [L.rLeg * 1.40, -0.055 * S], [L.rLeg * 0.85, -0.105 * S], [0, -0.112 * S]], 10);
        legOffset.add(makeMesh(`falcon_thigh_${side}`, drumGeo, matBreast));
        drumGeo.dispose();

        const tarsusGeo = makeTaperedTube([[0, -0.092 * S, 0], [0, -0.165 * S, 0.014 * S], [0, -0.215 * S, 0.008 * S]], [L.rLeg * 0.62, L.rLeg * 0.50, L.rLeg * 0.44], 6, 8);
        legOffset.add(makeMesh(`falcon_tarsus_${side}`, tarsusGeo, matCere));
        tarsusGeo.dispose();

        const talonGroup = makeSculptedPawOrHoof(`falcon_talon_${side}`, 'reptile_talon', {
            primary: matCere, claw: matTalon, pad: matTalon
        }, { scale: 0.72 * S });
        talonGroup.position.set(0, -0.218 * S, 0.012 * S);
        talonGroup.rotation.x = 0.45;
        legOffset.add(talonGroup);
        legHosts[side] = legOffset;
    }

    if (falconryGear !== 'wild') {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const cuffGeo = makeLatheProfile([
                [L.rBand * 0.82, 0.014 * S], [L.rBand * 1.06, 0.012 * S],
                [L.rBand * 1.06, -0.012 * S], [L.rBand * 0.82, -0.014 * S]
            ], 12);
            const cuff = makeMesh(`falcon_jess_cuff_${side}`, cuffGeo, matLeather);
            cuff.position.set(0, -0.175 * S, 0.012 * S);
            legHosts[side].add(cuff);
            cuffGeo.dispose();

            const strapGeo = makeTaperedTube(
                [[0, -0.180 * S, 0.006 * S], [sgn * 0.012 * S, -0.205 * S, -0.055 * S], [sgn * 0.022 * S, -0.220 * S, -0.125 * S]],
                [0.006 * S, 0.005 * S, 0.003 * S], 6, 6, { profile: 'strap', aspect: 0.35 }
            );
            legHosts[side].add(makeMesh(`falcon_jess_strap_${side}`, strapGeo, matLeather));
            strapGeo.dispose();
        }

        // Asymmetric left-leg brass ID band & hawk bell
        const bandGeo = makeLatheProfile([
            [L.rBand * 0.90, 0.013 * S], [L.rBand * 1.18, 0.011 * S],
            [L.rBand * 1.18, -0.011 * S], [L.rBand * 0.90, -0.013 * S]
        ], 12);
        const idBand = makeMesh('falcon_brass_id_band_l', bandGeo, matBrass);
        idBand.position.set(0, -0.145 * S, 0.014 * S);
        legHosts.l.add(idBand);
        bandGeo.dispose();

        const bellGeo = new THREE.SphereGeometry(L.rBell, 10, 8);
        const hawkBell = makeMesh('falcon_hawk_bell_l', bellGeo, matBrass);
        hawkBell.position.set(0.022 * S, -0.172 * S, 0.002 * S);
        legHosts.l.add(hawkBell);
        bellGeo.dispose();

        const bandGemGeo = makeFaceted(new THREE.OctahedronGeometry(L.rGem * 0.65, 0));
        const bandGem = makeMesh('falcon_band_gem_l', bandGemGeo, matAccentGlow, false);
        bandGem.position.set(L.rBand * 1.16, -0.145 * S, 0.018 * S);
        legHosts.l.add(bandGem);
        bandGemGeo.dispose();
    }

    if (falconryGear === 'royal_crest_bell') {
        const crestMount = evalCreatureHeadPoint(headSpec, 0.28, 12, 0.004 * S);
        const browBandGeo = makeTaperedTube(
            [[-0.056 * S, 0.010 * S, 0.025 * S], [0, 0.026 * S, 0.048 * S], [0.056 * S, 0.010 * S, 0.025 * S]],
            [0.007 * S, 0.011 * S, 0.007 * S], 8, 6
        );
        const browBand = makeMesh('falcon_royal_diadem', browBandGeo, matBrass);
        browBand.position.set(0, crestMount[1] - 0.012 * S, crestMount[2] - 0.020 * S);
        headPivot.add(browBand);
        browBandGeo.dispose();

        const crestGemGeo = makeFaceted(new THREE.OctahedronGeometry(L.rGem, 0));
        const crestGem = makeMesh('falcon_royal_crest_gem', crestGemGeo, matAccentGlow, false);
        crestGem.position.set(0, crestMount[1] + 0.016 * S, crestMount[2] + 0.028 * S);
        headPivot.add(crestGem);
        crestGemGeo.dispose();

        for (let i = 0; i < 2; i++) {
            const pGeo = makeFeatherGeo(0.095 * S - i * 0.020 * S, 0.028 * S, 0.006 * S, { droop: 0.022 * S, style: 'avian_organic' });
            const plume = makeMesh(`falcon_royal_plume_${i}`, pGeo, i === 0 ? matBreast : matBrass);
            plume.position.set(0.010 * S * i, crestMount[1] + 0.012 * S, crestMount[2] + 0.012 * S);
            plume.rotation.set(-0.48 + i * 0.14, Math.PI + 0.16, 0.12);
            headPivot.add(plume);
            pGeo.dispose();
        }

        const badgeGeo = makeRoundedBox(0.052 * S, 0.052 * S, 0.016 * S, 0.008 * S, 2);
        const chestBadge = makeMesh('falcon_royal_chest_badge', badgeGeo, matBrass);
        chestBadge.position.set(0, sFront.botY + 0.018 * S, L.halfL * 0.56);
        chestBadge.rotation.set(0.65, 0, Math.PI * 0.25);
        bodyOffset.add(chestBadge);
        badgeGeo.dispose();

        const tailBellGeo = new THREE.SphereGeometry(L.rBell * 0.88, 10, 8);
        const tailBell = makeMesh('falcon_royal_tail_bell', tailBellGeo, matBrass);
        tailBell.position.set(0, 0.022 * S, 0.020 * S);
        tailRes.tipBone.add(tailBell);
        tailBellGeo.dispose();
    }

    addSocket('head_top', headPivot, [0, L.craniumH * 0.52, L.headLen * 0.14], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.022 * S, L.headLen * 0.78], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(torsoMesh, { name: 'col_falcon_body', type: 'capsule', axis: 'z', parentNode: bodyOffset, layer: 'creature' });
    addAutoCollider(wingChains.l.elbowPivot, { name: 'col_falcon_wing_l', type: 'box', parentNode: wingChains.l.elbowPivot, layer: 'creature' });
    addAutoCollider(wingChains.r.elbowPivot, { name: 'col_falcon_wing_r', type: 'box', parentNode: wingChains.r.elbowPivot, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'locked',
        rigMetrics: {
            wingSpan: Number(L.wingSpan.toFixed(4)),
            humerusLength: Number(L.humerusLen.toFixed(4)),
            radiusLength: Number(L.radiusLen.toFixed(4)),
            manusLength: Number(L.manusLen.toFixed(4)),
            foldedWidth: Number(L.foldedWidth.toFixed(4))
        }
    });
}