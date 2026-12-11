// Asset: roc_giant_bird | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Mythic giant bird of prey with pitched keel torso, 3-stage Z-fold feathered wings,
// articulated neck/tail/talons, asymmetric brass anklet, and toggleable royal harness.

export const meta = {
    id: 'roc_giant_bird',
    name: 'Roc Giant Bird',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 2.1, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flying_creature', 'aerial_mount', 'raptor_swoop'],
    sceneTags: ['roc', 'giant_bird', 'raptor', 'mythic', 'flyer', 'avian', 'vinyl_chibi'],
    region: ['arabian', 'desert', 'mountain'],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'golden_desert', options: ['golden_desert', 'obsidian_storm', 'sunfire_crimson'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpan: { type: 'number', group: 'proportion', default: 2.8, min: 2.2, max: 3.4, step: 0.2 },
        crestStyle: { type: 'select', group: 'structure', default: 'imperial_crown', options: ['imperial_crown', 'horned_tufts', 'sleek_raptor'] },
        hasRoyalHarness: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Golden Desert Roc', values: { colorway: 'golden_desert', accentColor: '', wingSpan: 2.8, crestStyle: 'imperial_crown', hasRoyalHarness: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Swift Cliff Fledgling', values: { colorway: 'golden_desert', accentColor: '', wingSpan: 2.2, crestStyle: 'sleek_raptor', hasRoyalHarness: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Sovereign Sky Titan', values: { colorway: 'sunfire_crimson', accentColor: '', wingSpan: 3.4, crestStyle: 'imperial_crown', hasRoyalHarness: true, nightMode: false, scale: 1.25 } },
        night_or_state: { label: 'Stormcaller Night Roc', values: { colorway: 'obsidian_storm', accentColor: '#00E5FF', wingSpan: 3.0, crestStyle: 'horned_tufts', hasRoyalHarness: true, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Wild Sunfire Hunter', values: { colorway: 'sunfire_crimson', accentColor: '#FF9E2C', wingSpan: 2.6, crestStyle: 'horned_tufts', hasRoyalHarness: false, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['desert_falcon_perch', 'arabian_sky_saddle', 'golden_roc_nest', 'desert_wind_vortex'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal, makeOffsetGroup,
        createCreatureTorsoSpec, buildCreatureNeck, buildCreatureTail,
        makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        makeBackMountWingChain, buildAvianWingPlumage, makeFeatherGeo,
        makeConformedSaddlePad, makeSculptedPawOrHoof,
        makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeRoundedBox, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['golden_desert', 'obsidian_storm', 'sunfire_crimson'], 'golden_desert');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpanOpt = clamp(options.wingSpan, 2.2, 3.4, 2.8);
    const crestStyle = pick(options.crestStyle, ['imperial_crown', 'horned_tufts', 'sleek_raptor'], 'imperial_crown');
    const hasRoyalHarness = options.hasRoyalHarness !== undefined ? Boolean(options.hasRoyalHarness) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, wingSpan: wingSpanOpt, crestStyle, hasRoyalHarness, nightMode, scale: S });

    const PALETTES = {
        golden_desert: {
            primary: '#A87339',
            covert: '#6E4520',
            belly: '#F2E3C6',
            tip: '#3A2718',
            beak: '#D99B38',
            leather: '#5A3A22',
            brass: '#D4A24C',
            cloth: '#C93B4B',
            glow: '#FF9E2C'
        },
        obsidian_storm: {
            primary: '#353C4A',
            covert: '#232833',
            belly: '#B8C4D0',
            tip: '#161922',
            beak: '#C8A45D',
            leather: '#3B2F2F',
            brass: '#B8C4D0',
            cloth: '#2F6FD6',
            glow: '#00E5FF'
        },
        sunfire_crimson: {
            primary: '#B5382E',
            covert: '#78221D',
            belly: '#F7DCBA',
            tip: '#38161A',
            beak: '#E2A73B',
            leather: '#522A1B',
            brass: '#E0B252',
            cloth: '#2F6FD6',
            glow: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.golden_desert;
    const glowHex = resolveHex(accentColor, pal.glow);

    const spanScale = wingSpanOpt / 2.8;
    const L = strictLayout({
        S,
        len: 1.24 * S,
        halfL: 0.62 * S,
        chestRx: 0.28 * S,
        chestRy: 0.31 * S,
        neckH: 0.30 * S,
        neckFwd: 0.22 * S,
        headLen: 0.36 * S,
        craniumW: 0.22 * S,
        craniumH: 0.21 * S,
        wingSpan: wingSpanOpt * S,
        humerusLen: 0.38 * spanScale * S,
        radiusLen: 0.44 * spanScale * S,
        manusLen: 0.48 * spanScale * S,
        chordScale: clamp(0.92 + (spanScale - 1.0) * 0.35, 0.85, 1.15, 0.95),
        tailLen: 0.74 * S,
        rThigh: 0.092 * S,
        rTarsus: 0.036 * S,
        rAnklet: 0.046 * S,
        rMedallion: 0.068 * S
    });

    const matPrimary = makeMat('mat_roc_primary', 'primary_surface', { color: pal.primary, roughness: 0.72, metalness: 0.02, microKind: 'cloth_fold' });
    const matCovert = makeMat('mat_roc_covert', 'secondary_trim', { color: pal.covert, roughness: 0.64, metalness: 0.04, microKind: 'cloth_fold' });
    const matBelly = makeMat('mat_roc_belly', 'organic_skin', { color: pal.belly, roughness: 0.78, metalness: 0.02 });
    const matTip = makeMat('mat_roc_tip', 'cloth_accent', { color: pal.tip, roughness: 0.56, metalness: 0.06 });
    const matBeak = makeMat('mat_roc_beak', 'organic_skin', { color: pal.beak, roughness: 0.42, metalness: 0.06, microKind: 'horn_bone' });
    const matLeather = makeMat('mat_roc_leather', 'wood_natural', { color: pal.leather, roughness: 0.72, metalness: 0.03, microKind: 'leather' });
    const matBrass = makeMat('mat_roc_brass', 'metal_hardware', { color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matCloth = makeMat('mat_roc_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold' });
    const matGlow = makeMat('mat_roc_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.65,
        nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_roc_crest_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#4A2E14';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#F2C96B';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFE08A';
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r * 0.74, cy + Math.sin(a) * r * 0.74);
            ctx.lineTo(cx + Math.cos(a - 0.22) * r * 0.34, cy + Math.sin(a - 0.22) * r * 0.34);
            ctx.lineTo(cx + Math.cos(a + 0.22) * r * 0.34, cy + Math.sin(a + 0.22) * r * 0.34);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#FF9E2C';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.22, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.34, metalness: 0.42 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.golden_desert;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_roc_primary) matByName.mat_roc_primary.color.set(p.primary);
        if (matByName.mat_roc_covert) matByName.mat_roc_covert.color.set(p.covert);
        if (matByName.mat_roc_belly) matByName.mat_roc_belly.color.set(p.belly);
        if (matByName.mat_roc_tip) matByName.mat_roc_tip.color.set(p.tip);
        if (matByName.mat_roc_beak) matByName.mat_roc_beak.color.set(p.beak);
        if (matByName.mat_roc_leather) matByName.mat_roc_leather.color.set(p.leather);
        if (matByName.mat_roc_brass) matByName.mat_roc_brass.color.set(p.brass);
        if (matByName.mat_roc_cloth) matByName.mat_roc_cloth.color.set(p.cloth);
        if (matByName.mat_roc_glow) {
            matByName.mat_roc_glow.color.set(g);
            setDayEmissive(matByName.mat_roc_glow, g, 0.35);
            setNightEmissive(matByName.mat_roc_glow, g, 1.65);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-24, 24], y: [-35, 35], z: [-28, 28] }
    }));
    const bodyOffset = makeBoneOffset(bodyPivot, 'body_offset', [-0.24, 0, 0], [0, 0, 0], { isPreview: false });

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.75, 0.54, 0.035 * S, {
        dorsalRidge: 0.08,
        sternalKeel: 0.19,
        muscleProfile: { pectoralBulge: 0.12, flankTuck: 0.08 }
    });
    const torsoMesh = markNamedPart(makeMesh('roc_torso', torsoSpec.makeTorsoGeo(), matPrimary));
    bodyOffset.add(torsoMesh);

    const sMid = torsoSpec.evalAtZ(0.06 * S);
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.42, L.len * 0.62, 0.014 * S, 1 / (sMid.rx * 0.98), 0, { oval: 0.88 });
    const bellyMesh = makeMesh('roc_breast_keel', bellyGeo, matBelly);
    bellyMesh.rotation.x = Math.PI * 0.5;
    bellyMesh.position.set(0, sMid.botY + 0.008 * S, 0.05 * S);
    bodyOffset.add(bellyMesh);
    bellyGeo.dispose();

    const mantleGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.42, L.halfL * 0.54, {
        segZ: 8, segA: 10, spanAngleDeg: 112, thickness: 0.016 * S, clearance: 0.005 * S
    });
    bodyOffset.add(makeMesh('roc_dorsal_mantle', mantleGeo, matCovert));
    mantleGeo.dispose();

    const neck = buildCreatureNeck(torsoSpec, bodyOffset, matPrimary, {
        scale: S,
        zNeck: L.halfL * 0.80,
        neckH: L.neckH,
        neckFwd: L.neckFwd,
        rBase: L.chestRy * 0.52,
        rMid: L.chestRy * 0.38,
        rTip: L.chestRy * 0.30,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        boneCount: 3,
        name: 'roc_neck',
        pivotName: 'neck_pivot',
        bonePrefix: 'neck'
    });
    markNamedPart(neck.neckPivot);
    for (const b of neck.bones) {
        registerJoint(b, { role: 'neck_flex', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-18, 22], y: [-24, 24], z: [-14, 14] } });
    }

    for (let i = 0; i < 6; i++) {
        const ang = ((i - 2.5) / 2.5) * (110 * Math.PI / 180);
        const surf = neck.evalNeckSurfaceAt(0.24, ang, -0.008 * S);
        const hackleGeo = makeFeatherGeo(0.16 * S, 0.058 * S, 0.012 * S, { droop: 0.03 * S, style: 'avian_organic' });
        const hackle = makeMesh(`roc_ruff_feather_${i + 1}`, hackleGeo, i % 2 === 0 ? matBelly : matCovert);
        hackle.position.set(surf.localPos[0], surf.localPos[1], surf.localPos[2]);
        hackle.rotation.set(0.75, Math.PI + ang * 0.55, 0);
        surf.bone.add(hackle);
        hackleGeo.dispose();
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neck.tipBone, neck.headAnchorLocal, {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 24], y: [-40, 40], z: [-18, 18] }
    }));
    const headSpec = {
        headProfile: 'avian_raptor',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: 0.13 * S,
        snoutH: 0.14 * S,
        snoutDrop: 0.065 * S,
        browRidge: 0.024 * S
    };
    const headMesh = markNamedPart(makeMesh('roc_head', makeCreatureHeadLoft(headSpec), matBelly));
    headPivot.add(headMesh);

    const face = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matBelly, primary: matPrimary, trim: matBeak, horn: matBeak
    }, {
        archetypeRole: 'avian_raptor',
        irisColor: glowHex,
        pupilShape: 'round',
        browFierceness: 0.78
    });

    const beakBase = evalCreatureHeadPoint(headSpec, 0.64, 0, -0.006 * S);
    const beakHookGeo = makeTaperedTube([
        [0, 0.012 * S, -0.02 * S],
        [0, 0.008 * S, 0.075 * S],
        [0, -0.026 * S, 0.142 * S],
        [0, -0.072 * S, 0.155 * S]
    ], [0.044 * S, 0.036 * S, 0.020 * S, 0.006 * S], 10, 7, { aspect: 1.25, normalHint: [0, 1, 0] });
    const beakHook = markNamedPart(makeMesh('roc_beak_hook', beakHookGeo, matBeak));
    beakHook.position.set(beakBase[0], beakBase[1], beakBase[2]);
    headPivot.add(beakHook);
    beakHookGeo.dispose();

    const cereGeo = makeRoundedBox(0.088 * S, 0.048 * S, 0.056 * S, 0.016 * S, 2);
    const cereMesh = makeMesh('roc_beak_cere', cereGeo, matBrass);
    cereMesh.position.set(beakBase[0], beakBase[1] + 0.012 * S, beakBase[2] + 0.005 * S);
    headPivot.add(cereMesh);
    cereGeo.dispose();

    if (crestStyle === 'imperial_crown') {
        const crownAngles = [-0.42, -0.20, 0, 0.20, 0.42];
        for (const [idx, yaw] of crownAngles.entries()) {
            const isCenter = idx === 2;
            const cPt = evalCreatureHeadPoint(headSpec, 0.34, yaw * 65, -0.012 * S);
            const fGeo = makeFeatherGeo((isCenter ? 0.28 : 0.22 - Math.abs(yaw) * 0.12) * S, 0.048 * S, 0.012 * S, {
                droop: -0.03 * S, style: 'plume_phoenix'
            });
            const plume = makeMesh(`roc_crown_plume_${idx + 1}`, fGeo, isCenter ? matGlow : matCovert);
            plume.position.set(cPt[0], cPt[1], cPt[2]);
            plume.rotation.set(-0.52, Math.PI + yaw, 0);
            headPivot.add(plume);
            fGeo.dispose();
        }
    } else if (crestStyle === 'horned_tufts') {
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const earPt = evalCreatureHeadPoint(headSpec, 0.38, sgn * 48, -0.010 * S);
            for (let k = 0; k < 2; k++) {
                const tGeo = makeFeatherGeo((0.24 - k * 0.05) * S, 0.042 * S, 0.012 * S, { side: tag, style: 'avian_organic' });
                const tuft = makeMesh(`roc_horn_tuft_${tag}_${k + 1}`, tGeo, k === 0 ? matTip : matCovert);
                tuft.position.set(earPt[0], earPt[1] - k * 0.012 * S, earPt[2] - k * 0.015 * S);
                tuft.rotation.set(-0.68 + k * 0.14, Math.PI + sgn * 0.34, sgn * 0.22);
                headPivot.add(tuft);
                tGeo.dispose();
            }
        }
    } else {
        for (const sgn of [-1, 1]) {
            const cPt = evalCreatureHeadPoint(headSpec, 0.26, sgn * 22, -0.010 * S);
            const sGeo = makeFeatherGeo(0.14 * S, 0.038 * S, 0.010 * S, { style: 'avian_organic' });
            const sleek = makeMesh(`roc_sleek_crest_${sgn > 0 ? 'l' : 'r'}`, sGeo, matCovert);
            sleek.position.set(cPt[0], cPt[1], cPt[2]);
            sleek.rotation.set(-0.20, Math.PI + sgn * 0.14, 0);
            headPivot.add(sleek);
            sGeo.dispose();
        }
    }

    const wingChains = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scapPt = torsoSpec.evalSurfaceAt(L.halfL * 0.38, sgn * (62 * Math.PI / 180), -0.025 * S);
        const chain = makeBackMountWingChain(side, bodyOffset, {
            space: 'creature_body',
            wingType: 'avian',
            scale: S,
            scapulaPos: scapPt,
            humerusLength: L.humerusLen,
            radiusLength: L.radiusLen,
            manusLength: L.manusLen,
            foldAmount: 0.06
        });
        markNamedPart(chain.shoulderPivot);
        markNamedPart(chain.elbowPivot);
        markNamedPart(chain.wristPivot);
        buildAvianWingPlumage(chain, {
            primary: matPrimary,
            covert: matCovert,
            tip: matTip,
            frame: matBeak
        }, {
            scale: S,
            style: crestStyle === 'imperial_crown' ? 'plume_phoenix' : 'avian_organic',
            scapularCount: 5,
            secondaryCount: 7,
            primaryCount: 8,
            featherThickness: 0.015 * S,
            chordScale: L.chordScale
        });
        wingChains[side] = chain;
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyOffset, matCovert, {
        scale: S,
        style: 'terrestrial',
        name: 'roc_tail_base',
        zAttach: -L.halfL * 0.78,
        length: L.tailLen * 0.36,
        droopY: -0.04 * S,
        rMid: 0.082 * S,
        rTip: 0.052 * S,
        boneCount: 3,
        bonePrefix: 'tail'
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_rudder', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 25], y: [-30, 30] } });
    }

    const tailFanCount = 9;
    for (let i = 0; i < tailFanCount; i++) {
        const u = (i / (tailFanCount - 1)) * 2 - 1;
        const lenF = (0.58 - Math.abs(u) * 0.12) * S;
        const fGeo = makeFeatherGeo(lenF, 0.088 * S, 0.014 * S, { droop: 0.04 * S, style: 'avian_organic' });
        const fMesh = makeMesh(`roc_tail_rectrix_${i + 1}`, fGeo, Math.abs(u) > 0.65 ? matTip : matPrimary);
        fMesh.position.set(u * 0.036 * S, -Math.abs(u) * 0.008 * S, 0.03 * S);
        fMesh.rotation.set(0.08, Math.PI - u * 0.62, u * 0.08);
        tailRes.tipBone.add(fMesh);
        fGeo.dispose();
    }
    for (let i = 0; i < 5; i++) {
        const u = (i / 4) * 2 - 1;
        const cGeo = makeFeatherGeo(0.28 * S, 0.072 * S, 0.012 * S, { droop: 0.02 * S, style: 'avian_organic' });
        const cMesh = makeMesh(`roc_tail_covert_${i + 1}`, cGeo, matCovert);
        cMesh.position.set(u * 0.030 * S, 0.026 * S, 0.04 * S);
        cMesh.rotation.set(0.04, Math.PI - u * 0.44, u * 0.06);
        tailRes.tipBone.add(cMesh);
        cGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hipPt = torsoSpec.evalSurfaceAt(-L.halfL * 0.26, sgn * (138 * Math.PI / 180), -0.025 * S);
        const legPivot = markNamedPart(mountPivotAtLocal(`leg_${side}_pivot`, bodyOffset, hipPt, {
            role: 'raptor_leg', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 55], z: [-18, 18] }
        }));
        const legOffset = makeOffsetGroup(legPivot, `leg_${side}_offset`, { rot: [0.48, 0, sgn * 0.08], pos: [0, 0, 0] });

        const thighGeo = makeLatheProfile([
            [0, 0.04 * S],
            [L.rThigh * 0.92, 0.01 * S],
            [L.rThigh, -0.07 * S],
            [L.rThigh * 0.64, -0.17 * S],
            [L.rTarsus * 1.15, -0.22 * S],
            [0, -0.23 * S]
        ], 10);
        legOffset.add(makeMesh(`roc_thigh_${side}`, thighGeo, matBelly));
        thighGeo.dispose();

        const tarsusGeo = makeTaperedTube([
            [0, -0.19 * S, 0],
            [0, -0.32 * S, 0.04 * S],
            [0, -0.42 * S, 0.08 * S]
        ], [L.rTarsus * 1.05, L.rTarsus * 0.88, L.rTarsus * 0.96], 8, 8);
        legOffset.add(makeMesh(`roc_tarsus_${side}`, tarsusGeo, matBeak));
        tarsusGeo.dispose();

        const talonGrp = makeSculptedPawOrHoof(`roc_talon_${side}`, 'reptile_talon', {
            primary: matBeak, horn: matTip, claw: matTip, trim: matBeak
        }, { scale: S * 1.18 });
        talonGrp.position.set(0, -0.43 * S, 0.09 * S);
        talonGrp.rotation.x = 0.42;
        legOffset.add(talonGrp);

        if (side === 'l') {
            const ankletGeo = new THREE.TorusGeometry(L.rAnklet, 0.012 * S, 8, 14);
            const anklet = markNamedPart(makeMesh('roc_brass_anklet_l', ankletGeo, matBrass));
            anklet.position.set(0, -0.35 * S, 0.052 * S);
            anklet.rotation.x = Math.PI * 0.5 + 0.25;
            legOffset.add(anklet);
            ankletGeo.dispose();

            const ribbonGeo = makeTaperedTube([
                [0.032 * S, -0.35 * S, 0.04 * S],
                [0.075 * S, -0.38 * S, -0.08 * S],
                [0.062 * S, -0.41 * S, -0.24 * S]
            ], [0.022 * S, 0.028 * S, 0.010 * S], 8, 6, { profile: 'ribbon', aspect: 0.28, normalHint: [0, 1, 0] });
            legOffset.add(makeMesh('roc_anklet_pennant_l', ribbonGeo, matCloth));
            ribbonGeo.dispose();
        }
    }

    if (hasRoyalHarness) {
        const padGeo = makeConformedSaddlePad(torsoSpec, -L.halfL * 0.22, L.halfL * 0.34, {
            segZ: 8, segA: 10, spanAngleDeg: 96, thickness: 0.020 * S, clearance: 0.020 * S
        });
        bodyOffset.add(markNamedPart(makeMesh('roc_royal_saddle_pad', padGeo, matCloth)));
        padGeo.dispose();

        const sFront = torsoSpec.evalAtZ(L.halfL * 0.48);
        const sBack = torsoSpec.evalAtZ(-L.halfL * 0.14);
        const breastStrapPts = [];
        for (let i = 0; i <= 10; i++) {
            const a = ((i / 10) * 2 - 1) * (120 * Math.PI / 180);
            const pt = torsoSpec.evalSurfaceAt(L.halfL * 0.46, a, 0.016 * S);
            breastStrapPts.push(pt);
        }
        const bStrapGeo = makeTaperedTube(breastStrapPts, 0.022 * S, 12, 6, { profile: 'strap', aspect: 0.45, normalHint: [0, 0, 1] });
        bodyOffset.add(makeMesh('roc_breast_strap', bStrapGeo, matLeather));
        bStrapGeo.dispose();

        const girthPts = [];
        for (let i = 0; i <= 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            girthPts.push(torsoSpec.evalSurfaceAt(0.04 * S, a, 0.022 * S));
        }
        const girthGeo = makeTaperedTube(girthPts, 0.020 * S, 16, 6, { profile: 'strap', aspect: 0.42, closed: true, normalHint: [0, 0, 1] });
        bodyOffset.add(makeMesh('roc_girth_strap', girthGeo, matLeather));
        girthGeo.dispose();

        const pommelGeo = makeRoundedBox(0.16 * S, 0.085 * S, 0.075 * S, 0.020 * S, 2);
        const pommel = makeMesh('roc_saddle_pommel', pommelGeo, matBrass);
        pommel.position.set(0, sFront.topY + 0.036 * S, L.halfL * 0.26);
        bodyOffset.add(pommel);
        pommelGeo.dispose();

        const cantleGeo = makeRoundedBox(0.18 * S, 0.095 * S, 0.068 * S, 0.020 * S, 2);
        const cantle = makeMesh('roc_saddle_cantle', cantleGeo, matBrass);
        cantle.position.set(0, sBack.topY + 0.042 * S, -L.halfL * 0.16);
        cantle.rotation.x = -0.28;
        bodyOffset.add(cantle);
        cantleGeo.dispose();

        const chestPt = torsoSpec.evalSurfaceAt(L.halfL * 0.56, Math.PI, 0.024 * S);
        const medGeo = makeLatheProfile([
            [0, -0.012 * S],
            [L.rMedallion, -0.010 * S],
            [L.rMedallion * 1.04, 0.008 * S],
            [L.rMedallion * 0.88, 0.018 * S],
            [0, 0.018 * S]
        ], 14);
        const medallion = markNamedPart(makeMesh('roc_chest_medallion', medGeo, matBrass));
        medallion.position.set(chestPt[0], chestPt[1], chestPt[2]);
        medallion.rotation.x = Math.PI * 0.5 + 0.48;
        bodyOffset.add(medallion);
        medGeo.dispose();

        mountSurfaceDecal('roc_medallion_emblem', medallion, matCrestDecal, [L.rMedallion * 1.55, L.rMedallion * 1.55], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S
        });

        const gemGeo = makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0));
        const gem = makeMesh('roc_pommel_gem', gemGeo, matGlow, false);
        gem.position.set(0, sFront.topY + 0.088 * S, L.halfL * 0.26);
        bodyOffset.add(gem);
        gemGeo.dispose();

        const scrollPt = torsoSpec.evalSurfaceAt(-L.halfL * 0.06, -68 * Math.PI / 180, 0.036 * S);
        const scrollGeo = makeLatheProfile([
            [0, -0.10 * S],
            [0.032 * S, -0.095 * S],
            [0.028 * S, -0.075 * S],
            [0.028 * S, 0.075 * S],
            [0.032 * S, 0.095 * S],
            [0, 0.10 * S]
        ], 10);
        const scrollTube = makeMesh('roc_scroll_case_r', scrollGeo, matBrass);
        scrollTube.position.set(scrollPt[0], scrollPt[1], scrollPt[2]);
        scrollTube.rotation.set(Math.PI * 0.5, 0.12, 0);
        bodyOffset.add(scrollTube);
        scrollGeo.dispose();
    }

    const sTop = torsoSpec.evalAtZ(0.05 * S);
    addSocket('head_top', headPivot, [0, L.craniumH * 0.56, 0.04 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.04 * S, L.headLen * 0.78], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('saddle_mount', bodyOffset, [0, sTop.topY + (hasRoyalHarness ? 0.042 : 0.015) * S, 0.04 * S], [0.24, 0, 0], { accepts: ['character_rider', 'prop_small'] });

    addAutoCollider(torsoMesh, { name: 'col_roc_body', type: 'capsule', axis: 'z', parentNode: bodyPivot, layer: 'creature' });
    addAutoCollider(wingChains.l.elbowPivot, { name: 'col_roc_wing_l', type: 'box', parentNode: wingChains.l.elbowPivot, layer: 'creature' });
    addAutoCollider(wingChains.r.elbowPivot, { name: 'col_roc_wing_r', type: 'box', parentNode: wingChains.r.elbowPivot, layer: 'creature' });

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
            tailLength: Number(L.tailLen.toFixed(4))
        }
    });
}