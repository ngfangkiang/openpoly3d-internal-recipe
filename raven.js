// Asset: raven | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (2C aquatic_flyer) | Rig: aquatic_flyer (center / locked)
// Features: 3-stage Z-fold avian plumage, corvid hackles, wedge tail fan, courier scroll satchel

export const meta = {
    id: 'raven',
    name: 'Raven',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'air',
        clearanceRadius: 1.1,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['flying_creature', 'articulated_wings', 'perching_talons'],
    sceneTags: ['bird', 'raven', 'corvid', 'avian', 'flyer', 'wildlife', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'obsidian_plumage',
            options: ['obsidian_plumage', 'frost_corvid', 'gilded_omen']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpan: { type: 'number', group: 'proportion', default: 1.50, min: 1.25, max: 1.80, step: 0.05 },
        foldAmount: { type: 'number', group: 'state', default: 0.08, min: 0.0, max: 0.85, step: 0.05 },
        hasRunicSatchel: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Obsidian Courier',
            values: {
                colorway: 'obsidian_plumage',
                accentColor: '',
                wingSpan: 1.50,
                foldAmount: 0.08,
                hasRunicSatchel: true,
                nightMode: false,
                scale: 1.0
            }
        },
        compact_min: {
            label: 'Frost Perched',
            values: {
                colorway: 'frost_corvid',
                accentColor: '',
                wingSpan: 1.25,
                foldAmount: 0.55,
                hasRunicSatchel: false,
                nightMode: false,
                scale: 0.85
            }
        },
        grand_max: {
            label: 'Gilded Great Raven',
            values: {
                colorway: 'gilded_omen',
                accentColor: '',
                wingSpan: 1.80,
                foldAmount: 0.0,
                hasRunicSatchel: true,
                nightMode: false,
                scale: 1.18
            }
        },
        night_or_state: {
            label: 'Midnight Omen',
            values: {
                colorway: 'obsidian_plumage',
                accentColor: '#00E5FF',
                wingSpan: 1.55,
                foldAmount: 0.12,
                hasRunicSatchel: true,
                nightMode: true,
                scale: 1.0
            }
        },
        alt_silhouette: {
            label: 'Gliding Scout',
            values: {
                colorway: 'gilded_omen',
                accentColor: '#FF9E2C',
                wingSpan: 1.65,
                foldAmount: 0.35,
                hasRunicSatchel: false,
                nightMode: false,
                scale: 1.05
            }
        }
    },
    relatedAssets: ['forest_owl', 'woodland_fox', 'ancient_pine_tree', 'ranger_scout'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        createCreatureTorsoSpec, buildCreatureNeck, buildCreatureTail,
        makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        makeBackMountWingChain, buildAvianWingPlumage, makeFeatherGeo,
        makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeRoundedBox, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_plumage', 'frost_corvid', 'gilded_omen'], 'obsidian_plumage');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpan = clamp(options.wingSpan, 1.25, 1.80, 1.50);
    const foldAmount = clamp(options.foldAmount, 0.0, 0.85, 0.08);
    const hasRunicSatchel = options.hasRunicSatchel !== undefined ? Boolean(options.hasRunicSatchel) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, wingSpan, foldAmount, hasRunicSatchel, nightMode, scale: S });

    const PALETTES = {
        obsidian_plumage: {
            body: '#232735',
            covert: '#353E59',
            tips: '#1A1D28',
            beak: '#3D414A',
            hardware: '#D4A24C',
            leather: '#5A3A22',
            scroll: '#E2C285',
            glow: '#FF9E2C'
        },
        frost_corvid: {
            body: '#445166',
            covert: '#788CA8',
            tips: '#D8E3EE',
            beak: '#3A414A',
            hardware: '#B8C4D0',
            leather: '#4E3F35',
            scroll: '#EEF5FB',
            glow: '#00E5FF'
        },
        gilded_omen: {
            body: '#261F33',
            covert: '#493761',
            tips: '#C9963E',
            beak: '#3A3742',
            hardware: '#E5B85A',
            leather: '#6E4726',
            scroll: '#F0D9A8',
            glow: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_plumage;
    const glowHex = resolveHex(accentColor, pal.glow);

    const halfSpan = wingSpan * 0.5 * S;
    const L = strictLayout({
        S,
        bodyLen: 0.62 * S,
        halfL: 0.31 * S,
        chestRx: 0.145 * S,
        chestRy: 0.165 * S,
        neckH: 0.125 * S,
        headLen: 0.27 * S,
        craniumW: 0.135 * S,
        craniumH: 0.128 * S,
        wingSpan: wingSpan * S,
        humerusLen: halfSpan * 0.30,
        radiusLen: halfSpan * 0.34,
        manusLen: halfSpan * 0.36,
        tailBaseLen: 0.16 * S,
        tailFanLen: 0.32 * S,
        legThighLen: 0.11 * S,
        legTarsusLen: 0.125 * S,
        hasRunicSatchel
    });

    const matBody = makeMat('mat_raven_body', 'organic_skin', {
        color: pal.body, roughness: 0.48, metalness: 0.08,
        microKind: 'cloth_fold', aoMode: 'cool'
    });
    const matCovert = makeMat('mat_raven_covert', 'primary_surface', {
        color: pal.covert, roughness: 0.42, metalness: 0.12,
        microKind: 'cloth_fold', aoMode: 'cool'
    });
    const matTips = makeMat('mat_raven_tips', 'secondary_trim', {
        color: pal.tips, roughness: 0.52, metalness: 0.06
    });
    const matBeak = makeMat('mat_raven_beak', 'stone_mineral', {
        color: pal.beak, roughness: 0.38, metalness: 0.08,
        microKind: 'horn_bone'
    });
    const matHardware = makeMat('mat_raven_hardware', 'metal_hardware', {
        color: pal.hardware, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88
    });
    const matLeather = makeMat('mat_raven_leather', 'cloth_accent', {
        color: pal.leather, roughness: 0.72, metalness: 0.04,
        microKind: 'leather'
    });
    const matScroll = makeMat('mat_raven_scroll', 'wood_natural', {
        color: pal.scroll, roughness: 0.84, metalness: 0.02
    });
    const matGlow = makeMat('mat_raven_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55,
        nightUseAccent: true
    });

    const decalSeal = makeCanvasDecal('mat_raven_seal_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#8C2332';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.84, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.48);
        ctx.lineTo(cx + r * 0.32, cy + r * 0.18);
        ctx.lineTo(cx, cy + r * 0.02);
        ctx.lineTo(cx - r * 0.32, cy + r * 0.18);
        ctx.closePath();
        ctx.fill();
        ctx.font = `bold ${Math.round(w * 0.14)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('CORVUS', cx, cy + r * 0.56, w * 0.62);
    }, {
        size: 256, clipCircle: true, roughness: 0.36, metalness: 0.14
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_plumage;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_raven_body) matByName.mat_raven_body.color.set(p.body);
        if (matByName.mat_raven_covert) matByName.mat_raven_covert.color.set(p.covert);
        if (matByName.mat_raven_tips) matByName.mat_raven_tips.color.set(p.tips);
        if (matByName.mat_raven_beak) matByName.mat_raven_beak.color.set(p.beak);
        if (matByName.mat_raven_hardware) matByName.mat_raven_hardware.color.set(p.hardware);
        if (matByName.mat_raven_leather) matByName.mat_raven_leather.color.set(p.leather);
        if (matByName.mat_raven_scroll) matByName.mat_raven_scroll.color.set(p.scroll);
        if (matByName.mat_raven_glow) {
            matByName.mat_raven_glow.color.set(g);
            setDayEmissive(matByName.mat_raven_glow, g, 0.35);
            setNightEmissive(matByName.mat_raven_glow, g, 1.55);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-35, 35], z: [-30, 30] }
    }));
    const bodyOffset = makeBoneOffset(bodyPivot, 'body_offset', [-0.26, 0, 0], [0, 0, 0], { isPreview: false });

    const torsoSpec = createCreatureTorsoSpec(L.bodyLen, L.chestRx, L.chestRy, 0.74, 0.52, 0.025 * S, {
        dorsalRidge: 0.08,
        sternalKeel: 0.19
    });
    const torsoMesh = markNamedPart(makeMesh('raven_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 16, radialSeg: 14 }), matBody));
    bodyOffset.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.28);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.42);

    const breastGeo = makeCurvedPatch(sFront.rx * 1.38, L.bodyLen * 0.48, 0.012 * S, 1 / (sFront.rx * 1.12), 0.35, { oval: 0.88 });
    const breastMesh = makeMesh('raven_breast_keel', breastGeo, matCovert);
    breastMesh.rotation.x = Math.PI * 0.52;
    breastMesh.position.set(0, sFront.botY + 0.008 * S, L.halfL * 0.16);
    bodyOffset.add(breastMesh);
    breastGeo.dispose();

    const mantleGeo = makeCurvedPatch(sMid.rx * 1.32, L.bodyLen * 0.52, 0.011 * S, 1 / (sMid.rx * 1.05), 0.28, { oval: 0.82 });
    const mantleMesh = makeMesh('raven_back_mantle', mantleGeo, matCovert);
    mantleMesh.rotation.x = -Math.PI * 0.5;
    mantleMesh.position.set(0, sMid.topY - 0.004 * S, -L.halfL * 0.06);
    bodyOffset.add(mantleMesh);
    mantleGeo.dispose();

    const neckRes = buildCreatureNeck(torsoSpec, bodyOffset, matBody, {
        scale: S,
        zNeck: L.halfL * 0.80,
        embedChest: 0.045 * S,
        embedHead: 0.03 * S,
        neckH: L.neckH,
        neckFwd: 0.095 * S,
        rBase: L.chestRy * 0.54,
        rMid: L.chestRy * 0.44,
        rTip: L.chestRy * 0.36,
        aspect: 1.08,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        boneCount: 2,
        name: 'raven_neck',
        pivotName: 'neck_pivot',
        bonePrefix: 'neck'
    });
    markNamedPart(neckRes.neckPivot);

    const hackleOffsets = [
        { u: 0.25, ang: Math.PI, len: 0.072 * S, w: 0.026 * S },
        { u: 0.42, ang: Math.PI + 0.42, len: 0.068 * S, w: 0.024 * S },
        { u: 0.42, ang: Math.PI - 0.42, len: 0.068 * S, w: 0.024 * S },
        { u: 0.62, ang: Math.PI + 0.24, len: 0.062 * S, w: 0.022 * S },
        { u: 0.62, ang: Math.PI - 0.24, len: 0.062 * S, w: 0.022 * S }
    ];
    for (const [idx, h] of hackleOffsets.entries()) {
        const surf = neckRes.evalNeckSurfaceAt(h.u, h.ang, -0.003 * S);
        const hGeo = makeFeatherGeo(h.len, h.w, 0.008 * S, { segL: 4, ringPts: 6, droop: 0.014 * S, style: 'avian_organic' });
        const hMesh = makeMesh(`raven_throat_hackle_${idx}`, hGeo, idx % 2 === 0 ? matTips : matCovert);
        hMesh.position.set(surf.localPos[0], surf.localPos[1], surf.localPos[2]);
        hMesh.rotation.set(Math.PI * 0.58 + (rand() - 0.5) * 0.08, (h.ang - Math.PI) * 0.55, 0);
        surf.bone.add(hMesh);
        hGeo.dispose();
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, neckRes.headAnchorLocal, {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 25], y: [-40, 40], z: [-20, 20] }
    }));
    const headSpec = {
        headProfile: 'avian_raptor',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: 0.068 * S,
        snoutH: 0.064 * S,
        snoutDrop: 0.018 * S,
        browRidge: 0.012 * S
    };
    const headMesh = markNamedPart(makeMesh('raven_head', makeCreatureHeadLoft(headSpec), matBody));
    headPivot.add(headMesh);

    const face = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matBody, primary: matBody, trim: matBeak, horn: matBeak, trimDark: matTips
    }, {
        archetypeRole: 'avian_raptor',
        irisColor: glowHex,
        pupilShape: 'round',
        browFierceness: 0.55,
        hasArticulatedJaw: true
    });

    const culmenPt0 = evalCreatureHeadPoint(headSpec, 0.54, 0, -0.004 * S);
    const culmenPt1 = evalCreatureHeadPoint(headSpec, 0.84, 0, 0.006 * S);
    const culmenPt2 = evalCreatureHeadPoint(headSpec, 1.0, 0, -0.002 * S);
    const culmenGeo = makeTaperedTube([
        culmenPt0,
        [culmenPt1[0], culmenPt1[1] + 0.008 * S, culmenPt1[2] + 0.014 * S],
        [culmenPt2[0], culmenPt2[1] - 0.014 * S, culmenPt2[2] + 0.028 * S]
    ], [0.022 * S, 0.018 * S, 0.005 * S], 10, 8, { profile: 'd_trim', normalHint: [0, 1, 0] });
    headPivot.add(makeMesh('raven_beak_culmen', culmenGeo, matBeak));
    culmenGeo.dispose();

    const crownConfigs = [
        { u: 0.24, deg: 0, len: 0.088 * S, w: 0.028 * S, yaw: 0 },
        { u: 0.28, deg: 24, len: 0.074 * S, w: 0.024 * S, yaw: 0.26 },
        { u: 0.28, deg: -24, len: 0.074 * S, w: 0.024 * S, yaw: -0.26 }
    ];
    for (const [idx, cf] of crownConfigs.entries()) {
        const pt = evalCreatureHeadPoint(headSpec, cf.u, cf.deg, -0.005 * S);
        const cGeo = makeFeatherGeo(cf.len, cf.w, 0.007 * S, { segL: 4, ringPts: 6, droop: 0.012 * S, style: 'avian_organic' });
        const cMesh = makeMesh(`raven_crown_tuft_${idx}`, cGeo, idx === 0 ? matCovert : matTips);
        cMesh.position.set(pt[0], pt[1], pt[2]);
        cMesh.rotation.set(-0.24, Math.PI + cf.yaw, 0);
        headPivot.add(cMesh);
        cGeo.dispose();
    }

    const wingChains = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scapulaPos = torsoSpec.evalSurfaceAt(L.halfL * 0.34, sgn * (72 * Math.PI / 180), -0.018 * S);
        const chain = makeBackMountWingChain(side, bodyOffset, {
            space: 'creature_body',
            wingType: 'avian',
            scale: S,
            scapulaPos,
            humerusLength: L.humerusLen,
            radiusLength: L.radiusLen,
            manusLength: L.manusLen,
            foldAmount
        });
        wingChains[side] = chain;
        markNamedPart(chain.shoulderPivot);
        markNamedPart(chain.elbowPivot);
        markNamedPart(chain.wristPivot);

        buildAvianWingPlumage(chain, {
            primary: matBody,
            covert: matCovert,
            tip: matTips,
            frame: matCovert
        }, {
            scale: S,
            style: 'avian_organic',
            scapularCount: 4,
            secondaryCount: 7,
            primaryCount: 8,
            chordScale: 1.04
        });
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyOffset, matBody, {
        scale: S,
        style: 'terrestrial',
        name: 'raven_tail_base',
        zAttach: -L.halfL * 0.78,
        embed: 0.04 * S,
        length: L.tailBaseLen,
        droopY: -0.018 * S,
        rBase: 0.056 * S,
        rMid: 0.042 * S,
        rTip: 0.024 * S,
        boneCount: 2,
        bonePrefix: 'tail',
        limitsDeg: { x: [-20, 25], y: [-25, 25], z: [-15, 15] }
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_rudder', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-20, 25], y: [-25, 25] } });
    }

    const tailAngles = [-34, -22, -11, 0, 11, 22, 34];
    for (const [idx, deg] of tailAngles.entries()) {
        const rad = deg * Math.PI / 180;
        const wedgeFactor = 1.0 - Math.abs(deg) / 110;
        const fLen = L.tailFanLen * wedgeFactor;
        const fGeo = makeFeatherGeo(fLen, 0.056 * S, 0.008 * S, {
            segL: 5, ringPts: 6, droop: 0.018 * S, side: deg >= 0 ? 'l' : 'r', style: 'avian_organic'
        });
        const fMesh = makeMesh(`raven_tail_rectrix_${idx}`, fGeo, Math.abs(deg) > 18 ? matTips : matBody);
        fMesh.position.set(Math.sin(rad) * 0.014 * S, (3 - Math.abs(idx - 3)) * 0.004 * S, 0.02 * S);
        fMesh.rotation.set(0.06, Math.PI + rad, 0);
        tailRes.tipBone.add(fMesh);
        fGeo.dispose();
    }

    for (const [idx, deg] of [-16, 0, 16].entries()) {
        const rad = deg * Math.PI / 180;
        const covGeo = makeFeatherGeo(L.tailFanLen * 0.52, 0.048 * S, 0.008 * S, { segL: 4, ringPts: 6, droop: 0.01 * S, style: 'avian_organic' });
        const covMesh = makeMesh(`raven_tail_covert_${idx}`, covGeo, matCovert);
        covMesh.position.set(Math.sin(rad) * 0.012 * S, 0.020 * S, 0.03 * S);
        covMesh.rotation.set(0.02, Math.PI + rad, 0);
        tailRes.tipBone.add(covMesh);
        covGeo.dispose();
    }

    const legPivots = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hipPt = torsoSpec.evalSurfaceAt(-L.halfL * 0.24, sgn * (142 * Math.PI / 180), -0.018 * S);
        const legPivot = markNamedPart(mountPivotAtLocal(`leg_${side}_pivot`, bodyOffset, hipPt, {
            role: 'bird_leg', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-40, 45], z: [-15, 15] }
        }));
        legPivots[side] = legPivot;

        const thighGeo = makeLatheProfile([
            [0, 0.018 * S],
            [0.036 * S, 0.012 * S],
            [0.042 * S, -L.legThighLen * 0.38],
            [0.026 * S, -L.legThighLen * 0.85],
            [0.016 * S, -L.legThighLen],
            [0, -L.legThighLen - 0.008 * S]
        ], 10);
        const thighMesh = makeMesh(`raven_thigh_${side}`, thighGeo, matBody);
        thighMesh.rotation.x = 0.42;
        legPivot.add(thighMesh);
        thighGeo.dispose();

        const ankleY = -L.legThighLen * 0.92;
        const ankleZ = -L.legThighLen * 0.36;
        const tarsusPts = [
            [0, ankleY + 0.012 * S, ankleZ],
            [0, ankleY - L.legTarsusLen * 0.52, ankleZ + 0.024 * S],
            [0, ankleY - L.legTarsusLen, ankleZ + 0.056 * S]
        ];
        const tarsusGeo = makeTaperedTube(tarsusPts, [0.015 * S, 0.012 * S, 0.013 * S], 8, 8);
        legPivot.add(makeMesh(`raven_tarsus_${side}`, tarsusGeo, matBeak));
        tarsusGeo.dispose();

        const footX = 0;
        const footY = ankleY - L.legTarsusLen;
        const footZ = ankleZ + 0.056 * S;
        const toeSpecs = [
            { tag: 'inner', yaw: -0.34, len: 0.068 * S },
            { tag: 'mid', yaw: 0.0, len: 0.082 * S },
            { tag: 'outer', yaw: 0.34, len: 0.066 * S },
            { tag: 'hallux', yaw: Math.PI, len: 0.054 * S }
        ];
        for (const t of toeSpecs) {
            const dx = Math.sin(t.yaw) * t.len;
            const dz = Math.cos(t.yaw) * t.len;
            const tGeo = makeTaperedTube([
                [footX, footY + 0.004 * S, footZ],
                [footX + dx * 0.58, footY - 0.012 * S, footZ + dz * 0.58],
                [footX + dx, footY - 0.036 * S, footZ + dz * 0.94]
            ], [0.009 * S, 0.007 * S, 0.0025 * S], 6, 6);
            legPivot.add(makeMesh(`raven_toe_${side}_${t.tag}`, tGeo, matBeak));
            tGeo.dispose();
        }
    }

    if (L.hasRunicSatchel) {
        const harnessPts = [];
        for (let i = 0; i <= 12; i++) {
            const t = i / 12;
            const ang = (t * 2 - 1) * Math.PI;
            const zBand = L.halfL * (0.20 - 0.14 * Math.cos(ang));
            harnessPts.push(torsoSpec.evalSurfaceAt(zBand, ang, 0.007 * S));
        }
        const harnessGeo = makeTaperedTube(harnessPts, 0.012 * S, 20, 6, { profile: 'strap', closed: true });
        bodyOffset.add(makeMesh('raven_courier_harness', harnessGeo, matLeather));
        harnessGeo.dispose();

        const flankFrame = torsoSpec.evalSurfaceFrameAt(-L.halfL * 0.04, 108 * Math.PI / 180, 0.012 * S);
        const pouchGroup = markNamedPart(mountPivotAtLocal('courier_satchel_pivot', bodyOffset, flankFrame.pos, {
            role: 'satchel_sway', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-12, 12], z: [-10, 10] }
        }));

        const tubeGeo = makeLatheProfile([
            [0, -0.072 * S],
            [0.028 * S, -0.072 * S],
            [0.030 * S, -0.062 * S],
            [0.028 * S, 0.062 * S],
            [0.030 * S, 0.072 * S],
            [0, 0.072 * S]
        ], 12);
        const tubeMesh = makeMesh('raven_scroll_case', tubeGeo, matLeather);
        tubeMesh.rotation.x = Math.PI * 0.5;
        pouchGroup.add(tubeMesh);
        tubeGeo.dispose();

        const scrollEndGeo = makeLatheProfile([
            [0, -0.082 * S],
            [0.021 * S, -0.082 * S],
            [0.022 * S, 0.082 * S],
            [0, 0.082 * S]
        ], 10);
        const scrollEnd = makeMesh('raven_scroll_parchment', scrollEndGeo, matScroll);
        scrollEnd.rotation.x = Math.PI * 0.5;
        pouchGroup.add(scrollEnd);
        scrollEndGeo.dispose();

        for (const zCap of [-0.048 * S, 0.048 * S]) {
            const bandGeo = makeRoundedBox(0.066 * S, 0.066 * S, 0.014 * S, 0.012 * S, 2);
            const band = makeMesh(`raven_scroll_band_${zCap > 0 ? 'f' : 'r'}`, bandGeo, matHardware);
            band.position.set(0, 0, zCap);
            pouchGroup.add(band);
            bandGeo.dispose();
        }

        const sealPlateGeo = makeRoundedBox(0.010 * S, 0.042 * S, 0.042 * S, 0.004 * S, 2);
        const sealPlate = makeMesh('raven_wax_seal_plate', sealPlateGeo, matHardware);
        sealPlate.position.set(0.028 * S, 0, 0);
        pouchGroup.add(sealPlate);
        sealPlateGeo.dispose();
        mountSurfaceDecal('raven_seal_emblem', sealPlate, decalSeal, [0.034 * S, 0.034 * S], {
            face: '+x', shape: 'circle', surfaceOffset: 0.0045
        });

        const gemGeo = makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0));
        const charmGem = makeMesh('raven_chest_rune_gem', gemGeo, matGlow, false);
        const chestPt = torsoSpec.evalSurfaceAt(L.halfL * 0.42, Math.PI, 0.012 * S);
        charmGem.position.set(chestPt[0], chestPt[1], chestPt[2]);
        bodyOffset.add(charmGem);
        gemGeo.dispose();

        const bandRingGeo = makeLatheProfile([
            [0, -0.012 * S],
            [0.018 * S, -0.012 * S],
            [0.018 * S, 0.012 * S],
            [0, 0.012 * S]
        ], 10);
        const legRing = makeMesh('raven_leg_band_r', bandRingGeo, matHardware);
        legRing.position.set(0, -L.legThighLen * 0.92 - L.legTarsusLen * 0.52, -L.legThighLen * 0.36 + 0.024 * S);
        legPivots.r.add(legRing);
        bandRingGeo.dispose();
    }

    addSocket('head_top', headPivot, [0, L.craniumH * 0.52, L.headLen * 0.14], [0, 0, 0], {
        accepts: ['hat', 'vfx_status']
    });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.018 * S, L.headLen * 0.80], [0, 0, 0], {
        accepts: ['vfx_breath', 'prop_small']
    });
    addSocket('saddlebag_l', bodyOffset, [sRear.rx + 0.02 * S, sRear.cy, -L.halfL * 0.06], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider(torsoMesh, { name: 'col_raven_body', type: 'capsule', axis: 'z', parentNode: bodyOffset, layer: 'creature' });
    addAutoCollider(wingChains.l.elbowPivot, { name: 'col_raven_wing_l', type: 'box', parentNode: wingChains.l.elbowPivot, layer: 'creature' });
    addAutoCollider(wingChains.r.elbowPivot, { name: 'col_raven_wing_r', type: 'box', parentNode: wingChains.r.elbowPivot, layer: 'creature' });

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
            foldedWidth: Number((L.chestRx * 2.6).toFixed(4))
        }
    });
}