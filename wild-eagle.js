// Asset: wild_eagle | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Sub-Archetype: 02C aquatic_flyer (Avian Raptor) | Rig: aquatic_flyer

export const meta = {
    id: 'wild_eagle',
    name: 'Soaring Mountain Eagle',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 1.35, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flying_creature', 'raptor_swoop', 'aerial_scout'],
    sceneTags: ['eagle', 'raptor', 'bird', 'avian', 'wildlife', 'flyer', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'bald_eagle', options: ['bald_eagle', 'golden_eagle', 'frost_roc'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpan: { type: 'number', group: 'proportion', default: 2.30, min: 1.75, max: 2.85, step: 0.05 },
        wingFold: { type: 'number', group: 'proportion', default: 0.08, min: 0.0, max: 0.65, step: 0.05 },
        crestStyle: { type: 'select', group: 'structure', default: 'royal_crown', options: ['royal_crown', 'messenger_gear', 'sleek_wild'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Bald Eagle Soaring', values: { colorway: 'bald_eagle', accentColor: '', wingSpan: 2.30, wingFold: 0.08, crestStyle: 'royal_crown', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Stooping Falconet', values: { colorway: 'golden_eagle', accentColor: '', wingSpan: 1.75, wingFold: 0.55, crestStyle: 'sleek_wild', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Imperial Sky Roc', values: { colorway: 'golden_eagle', accentColor: '#FF9E2C', wingSpan: 2.85, wingFold: 0.0, crestStyle: 'messenger_gear', nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Moonlit Sentinel', values: { colorway: 'frost_roc', accentColor: '#00E5FF', wingSpan: 2.40, wingFold: 0.14, crestStyle: 'royal_crown', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Courier Raptor', values: { colorway: 'bald_eagle', accentColor: '#D4A24C', wingSpan: 2.15, wingFold: 0.28, crestStyle: 'messenger_gear', nightMode: false, scale: 0.96 } }
    },
    relatedAssets: ['mountain_wolf', 'alpine_pine_cliff', 'falconer_perch_post', 'golden_aegis_wings'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal, makeOffsetGroup,
        createCreatureTorsoSpec, buildCreatureNeck, buildCreatureTail,
        makeCreatureHeadLoft, buildCreatureFacialFeatures, evalCreatureHeadPoint,
        makeBackMountWingChain, buildAvianWingPlumage, makeFeatherGeo,
        makeSculptedPawOrHoof, makeTaperedTube, makeCurvedPatch, makeLatheProfile, makeFaceted,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addCollider, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['bald_eagle', 'golden_eagle', 'frost_roc'], 'bald_eagle');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpan = clamp(options.wingSpan, 1.75, 2.85, 2.30);
    const wingFold = clamp(options.wingFold, 0.0, 0.65, 0.08);
    const crestStyle = pick(options.crestStyle, ['royal_crown', 'messenger_gear', 'sleek_wild'], 'royal_crown');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, wingSpan, wingFold, crestStyle, nightMode, scale: S });

    const PALETTES = {
        bald_eagle: {
            body: '#4B3224', head: '#F7F3EA', covert: '#664632', tip: '#241A15',
            beak: '#E8A830', talon: '#1E1B1A', leather: '#5A3A22', brass: '#D4A24C', glow: '#FF9E2C'
        },
        golden_eagle: {
            body: '#5C3B22', head: '#C99649', covert: '#7A5130', tip: '#291D14',
            beak: '#D6993A', talon: '#1C1918', leather: '#4D2E1B', brass: '#D4A24C', glow: '#FF9E2C'
        },
        frost_roc: {
            body: '#3C4F66', head: '#EEF5FB', covert: '#5D7694', tip: '#1E2A38',
            beak: '#D9A74A', talon: '#202630', leather: '#3B4252', brass: '#B8C4D0', glow: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.bald_eagle;
    const glowHex = resolveHex(accentColor, pal.glow);

    const halfWingSpan = wingSpan * 0.5 * S;
    const torsoLen = 0.78 * S;
    const chestRx = 0.175 * S;
    const chestRy = 0.195 * S;
    const armBudget = Math.max(0.55 * S, halfWingSpan - chestRx * 0.76);
    const L = strictLayout({
        S,
        len: torsoLen,
        halfL: torsoLen * 0.5,
        chestRx,
        chestRy,
        headLen: 0.28 * S,
        craniumW: 0.175 * S,
        craniumH: 0.165 * S,
        neckH: 0.12 * S,
        neckFwd: 0.13 * S,
        wingSpanWorld: wingSpan * S,
        humerusLen: armBudget * 0.30,
        radiusLen: armBudget * 0.34,
        manusLen: armBudget * 0.36,
        chordScale: clamp(wingSpan / 2.30, 0.84, 1.18, 1.0),
        tailBaseLen: 0.18 * S,
        tailFeatherLen: 0.38 * S,
        rThigh: 0.056 * S,
        rTarsus: 0.020 * S,
        rRing: 0.026 * S,
        rBell: 0.015 * S,
        rScroll: 0.032 * S,
        foldedWidth: (chestRx * 2 + armBudget * (1 - wingFold * 0.62) * 0.45)
    });

    const matBody = makeMat('mat_eagle_body', 'organic_skin', { color: pal.body, roughness: 0.72, metalness: 0.02, microKind: 'cloth_fold' });
    const matHead = makeMat('mat_eagle_head', 'primary_surface', { color: pal.head, roughness: 0.68, metalness: 0.02, microKind: 'cloth_fold' });
    const matCovert = makeMat('mat_eagle_covert', 'secondary_trim', { color: pal.covert, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold' });
    const matTip = makeMat('mat_eagle_tip', 'secondary_trim', { color: pal.tip, roughness: 0.64, metalness: 0.03 });
    const matBeak = makeMat('mat_eagle_beak', 'organic_skin', { color: pal.beak, roughness: 0.36, metalness: 0.05, microKind: 'horn_bone' });
    const matTalon = makeMat('mat_eagle_talon', 'stone_mineral', { color: pal.talon, roughness: 0.18, metalness: 0.12 });
    const matLeather = makeMat('mat_eagle_leather', 'cloth_accent', { color: pal.leather, roughness: 0.74, metalness: 0.03, microKind: 'leather' });
    const matBrass = makeMat('mat_eagle_brass', 'metal_hardware', { color: pal.brass, roughness: 0.28, metalness: 0.56, hdrMetalness: 0.86 });
    const matGlow = makeMat('mat_eagle_glow', 'emissive_core', {
        color: glowHex, roughness: 0.10, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.55 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matSealDecal = makeCanvasDecal('decal_eagle_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#8C2323';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E6B85C';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.84, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#FFF3D1';
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.52);
        ctx.lineTo(cx + r * 0.42, cy + r * 0.12);
        ctx.lineTo(cx, cy - r * 0.05);
        ctx.lineTo(cx - r * 0.42, cy + r * 0.12);
        ctx.closePath();
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.38, metalness: 0.15 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.bald_eagle;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_eagle_body) matByName.mat_eagle_body.color.set(p.body);
        if (matByName.mat_eagle_head) matByName.mat_eagle_head.color.set(p.head);
        if (matByName.mat_eagle_covert) matByName.mat_eagle_covert.color.set(p.covert);
        if (matByName.mat_eagle_tip) matByName.mat_eagle_tip.color.set(p.tip);
        if (matByName.mat_eagle_beak) matByName.mat_eagle_beak.color.set(p.beak);
        if (matByName.mat_eagle_talon) matByName.mat_eagle_talon.color.set(p.talon);
        if (matByName.mat_eagle_leather) matByName.mat_eagle_leather.color.set(p.leather);
        if (matByName.mat_eagle_brass) matByName.mat_eagle_brass.color.set(p.brass);
        if (matByName.mat_eagle_glow) {
            matByName.mat_eagle_glow.color.set(g);
            setDayEmissive(matByName.mat_eagle_glow, g, 0.30);
            setNightEmissive(matByName.mat_eagle_glow, g, 1.55);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 28], y: [-35, 35], z: [-30, 30] }
    }));
    const bodyOffset = makeBoneOffset(bodyPivot, 'body_offset', [-0.25, 0, 0], [0, 0, 0], { isPreview: false });

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.74, 0.54, 0.018 * S, {
        dorsalRidge: 0.08, sternalKeel: 0.19, bellyFlat: 0.06
    });
    const torsoMesh = markNamedPart(makeMesh('eagle_torso', torsoSpec.makeTorsoGeo(), matBody));
    bodyOffset.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.halfL * 0.25);
    const sMid = torsoSpec.evalAtZ(0);
    const sRear = torsoSpec.evalAtZ(-L.halfL * 0.45);

    const keelGeo = makeCurvedPatch(sFront.rx * 1.18, L.len * 0.52, 0.012 * S, 1 / (sFront.rx * 0.95), 0.35, { oval: 0.88 });
    const keelMesh = makeMesh('eagle_breast_keel', keelGeo, matCovert);
    keelMesh.rotation.x = Math.PI * 0.5;
    keelMesh.position.set(0, sMid.botY + 0.006 * S, L.halfL * 0.14);
    bodyOffset.add(keelMesh);
    keelGeo.dispose();

    const mantleGeo = makeCurvedPatch(sMid.rx * 1.24, L.len * 0.44, 0.010 * S, 1 / (sMid.rx * 1.05), 0.25, { oval: 0.82 });
    const mantleMesh = makeMesh('eagle_mantle_saddle', mantleGeo, matCovert);
    mantleMesh.rotation.x = -Math.PI * 0.5;
    mantleMesh.position.set(0, sMid.topY - 0.004 * S, -L.halfL * 0.05);
    bodyOffset.add(mantleMesh);
    mantleGeo.dispose();

    const neckRes = buildCreatureNeck(torsoSpec, bodyOffset, matHead, {
        scale: S, zNeck: L.halfL * 0.80, neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: L.chestRy * 0.54, rMid: L.chestRy * 0.44, rTip: L.chestRy * 0.36,
        craniumW: L.craniumW, craniumH: L.craniumH, boneCount: 3, name: 'eagle_neck'
    });
    markNamedPart(neckRes.neckPivot);

    for (let i = 0; i < 5; i++) {
        const u = 0.12 + (i / 4) * 0.58;
        const ang = (i - 2) * 0.42;
        const pt = neckRes.evalNeckSurfaceAt(u, ang, -0.004 * S);
        const fGeo = makeFeatherGeo(0.115 * S, 0.044 * S, 0.010 * S, { droop: 0.025 * S, side: ang >= 0 ? 'l' : 'r', style: 'avian_organic' });
        const fMesh = makeMesh(`eagle_nape_hackle_${i}`, fGeo, matHead);
        fMesh.position.set(pt.localPos[0], pt.localPos[1], pt.localPos[2]);
        fMesh.rotation.set(0.35 + (rand() - 0.5) * 0.06, Math.PI + ang * 0.45, (rand() - 0.5) * 0.08);
        pt.bone.add(fMesh);
        fGeo.dispose();
    }
    for (let i = 0; i < 3; i++) {
        const u = 0.15 + i * 0.22;
        const pt = neckRes.evalNeckSurfaceAt(u, Math.PI, -0.004 * S);
        const fGeo = makeFeatherGeo(0.10 * S, 0.046 * S, 0.010 * S, { droop: -0.018 * S, style: 'avian_organic' });
        const fMesh = makeMesh(`eagle_throat_ruff_${i}`, fGeo, matHead);
        fMesh.position.set(pt.localPos[0], pt.localPos[1], pt.localPos[2]);
        fMesh.rotation.set(-0.42, Math.PI + (i - 1) * 0.22, 0);
        pt.bone.add(fMesh);
        fGeo.dispose();
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, neckRes.headAnchorLocal, {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-25, 30], y: [-45, 45], z: [-20, 20] }
    }));
    const headOffset = makeOffsetGroup(headPivot, 'head_offset', [0.22, 0, 0], [0, 0, 0]);
    const headSpec = {
        headProfile: 'avian_raptor', headLen: L.headLen,
        craniumW: L.craniumW, craniumH: L.craniumH,
        snoutW: 0.072 * S, snoutH: 0.078 * S, snoutDrop: 0.022 * S, browRidge: 0.18
    };
    const headMesh = markNamedPart(makeMesh('eagle_head', makeCreatureHeadLoft(headSpec), matHead));
    headOffset.add(headMesh);
    const face = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matHead, primary: matHead, trim: matBeak, horn: matBeak
    }, {
        faceHost: headOffset, archetypeRole: 'avian_raptor',
        irisColor: glowHex, pupilShape: 'round', browFierceness: 0.85, hasArticulatedJaw: true
    });

    const cerePt = evalCreatureHeadPoint(headSpec, 0.56, 0, -0.004 * S);
    const cereGeo = makeCurvedPatch(0.068 * S, 0.056 * S, 0.016 * S, 10 / S, 4 / S, { oval: 0.85 });
    const cereMesh = makeMesh('eagle_cere', cereGeo, matBeak);
    cereMesh.rotation.x = -Math.PI * 0.42;
    cereMesh.position.set(0, cerePt[1] - 0.004 * S, cerePt[2]);
    headOffset.add(cereMesh);
    cereGeo.dispose();

    const beakBasePt = evalCreatureHeadPoint(headSpec, 0.64, 0, -0.006 * S);
    const beakHookGeo = makeTaperedTube([
        [0, beakBasePt[1] - 0.008 * S, beakBasePt[2] - 0.016 * S],
        [0, beakBasePt[1] - 0.010 * S, beakBasePt[2] + 0.046 * S],
        [0, beakBasePt[1] - 0.036 * S, beakBasePt[2] + 0.088 * S],
        [0, beakBasePt[1] - 0.078 * S, beakBasePt[2] + 0.092 * S]
    ], [0.036 * S, 0.028 * S, 0.015 * S, 0.004 * S], 12, 8, { profile: 'd_trim', normalHint: [0, 1, 0], aspect: 1.25 });
    headOffset.add(markNamedPart(makeMesh('eagle_beak_hook', beakHookGeo, matBeak)));
    beakHookGeo.dispose();

    const lowerBeakGeo = makeTaperedTube([
        [0, beakBasePt[1] - 0.038 * S, beakBasePt[2] - 0.024 * S],
        [0, beakBasePt[1] - 0.044 * S, beakBasePt[2] + 0.026 * S],
        [0, beakBasePt[1] - 0.048 * S, beakBasePt[2] + 0.054 * S]
    ], [0.024 * S, 0.017 * S, 0.006 * S], 8, 6, { profile: 'd_trim', normalHint: [0, -1, 0] });
    (face?.jawHost || headOffset).add(makeMesh('eagle_beak_lower', lowerBeakGeo, matBeak));
    lowerBeakGeo.dispose();

    for (const sgn of [-1, 1]) {
        const browPt = evalCreatureHeadPoint(headSpec, 0.34, sgn * 34, -0.002 * S);
        const browGeo = makeFeatherGeo(0.088 * S, 0.024 * S, 0.008 * S, { droop: 0.01 * S, side: sgn > 0 ? 'l' : 'r', style: 'avian_organic' });
        const browPlume = makeMesh(`eagle_brow_plume_${sgn > 0 ? 'l' : 'r'}`, browGeo, matHead);
        browPlume.position.set(browPt[0], browPt[1], browPt[2]);
        browPlume.rotation.set(0.18, Math.PI + sgn * 0.28, sgn * 0.14);
        headOffset.add(browPlume);
        browGeo.dispose();
    }

    const tuftPt = evalCreatureHeadPoint(headSpec, 0.16, -24, -0.003 * S);
    const asymTuftGeo = makeFeatherGeo(0.105 * S, 0.028 * S, 0.009 * S, { droop: 0.018 * S, side: 'r', style: 'avian_organic' });
    const asymTuft = makeMesh('eagle_wind_tuft_r', asymTuftGeo, matHead);
    asymTuft.position.set(tuftPt[0], tuftPt[1], tuftPt[2]);
    asymTuft.rotation.set(0.32, Math.PI - 0.34, -0.18);
    headOffset.add(asymTuft);
    asymTuftGeo.dispose();

    if (crestStyle === 'royal_crown') {
        for (let i = 0; i < 5; i++) {
            const spread = (i - 2) * 0.24;
            const cPt = evalCreatureHeadPoint(headSpec, 0.22 - Math.abs(i - 2) * 0.03, (i - 2) * 16, -0.004 * S);
            const cLen = (0.145 - Math.abs(i - 2) * 0.018) * S;
            const cGeo = makeFeatherGeo(cLen, 0.028 * S, 0.009 * S, { droop: 0.022 * S, side: spread >= 0 ? 'l' : 'r', style: 'avian_organic' });
            const cMesh = makeMesh(`eagle_crown_crest_${i}`, cGeo, i === 2 ? matBeak : matHead);
            cMesh.position.set(cPt[0], cPt[1], cPt[2]);
            cMesh.rotation.set(0.46 - Math.abs(i - 2) * 0.08, Math.PI + spread, (rand() - 0.5) * 0.06);
            headOffset.add(cMesh);
            cGeo.dispose();
        }
        const gemPt = evalCreatureHeadPoint(headSpec, 0.44, 0, 0.003 * S);
        const browGem = makeMesh('eagle_brow_talisman', makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0)), matGlow, false);
        browGem.position.set(0, gemPt[1], gemPt[2]);
        browGem.scale.set(0.75, 1.25, 0.65);
        headOffset.add(browGem);
    }

    const wingChains = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const chain = makeBackMountWingChain(side, bodyOffset, {
            space: 'creature_body', wingType: 'avian', scale: S,
            scapulaPos: [sgn * L.chestRx * 0.78, L.chestRy * 0.36, L.halfL * 0.24],
            humerusLength: L.humerusLen, radiusLength: L.radiusLen, manusLength: L.manusLen,
            foldAmount: wingFold
        });
        wingChains[side] = chain;
        markNamedPart(chain.shoulderPivot);
        markNamedPart(chain.elbowPivot);
        markNamedPart(chain.wristPivot);

        buildAvianWingPlumage(chain, {
            primary: matBody, covert: matCovert, tip: matTip, frame: matBody
        }, {
            scale: S, style: 'avian_organic',
            scapularCount: 5, secondaryCount: 7, primaryCount: 8,
            chordScale: L.chordScale
        });
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyOffset, matBody, {
        scale: S, style: 'terrestrial', name: 'eagle_tail_base',
        zAttach: -L.halfL * 0.80, length: L.tailBaseLen,
        rBase: sRear.rx * 0.62, rMid: sRear.rx * 0.42, rTip: sRear.rx * 0.24,
        boneCount: 2, bonePrefix: 'tail'
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_rudder', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 25], y: [-20, 20] } });
    }

    const tailCount = 9;
    for (let i = 0; i < tailCount; i++) {
        const t = (i / (tailCount - 1)) * 2 - 1;
        const fLen = L.tailFeatherLen * (1.0 - Math.abs(t) * 0.14);
        const fGeo = makeFeatherGeo(fLen, 0.068 * S, 0.010 * S, {
            droop: 0.016 * S, side: t >= 0 ? 'l' : 'r', style: 'avian_organic'
        });
        const fMesh = makeMesh(`eagle_tail_feather_${i}`, fGeo, matHead);
        fMesh.position.set(t * 0.036 * S, (i % 2 === 0 ? 0.005 : -0.003) * S, 0.032 * S);
        fMesh.rotation.set(-0.08 + (rand() - 0.5) * 0.03, Math.PI + t * 0.52, t * 0.06);
        tailRes.tipBone.add(fMesh);
        fGeo.dispose();
    }
    for (let i = 0; i < 3; i++) {
        const t = i - 1;
        const cGeo = makeFeatherGeo(L.tailFeatherLen * 0.46, 0.062 * S, 0.010 * S, { droop: 0.010 * S, style: 'avian_organic' });
        const cMesh = makeMesh(`eagle_tail_covert_${i}`, cGeo, matCovert);
        cMesh.position.set(t * 0.034 * S, 0.022 * S, 0.042 * S);
        cMesh.rotation.set(-0.04, Math.PI + t * 0.28, 0);
        tailRes.tipBone.add(cMesh);
        cGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const legPivot = markNamedPart(mountPivotAtLocal(`leg_${side}_pivot`, bodyOffset, [
            sgn * L.chestRx * 0.46, -L.chestRy * 0.62, -L.halfL * 0.22
        ], {
            role: 'talon_leg', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-45, 45], z: [-20, 20] }
        }));
        const legOff = makeOffsetGroup(legPivot, `leg_${side}_offset`, { rot: [0.64, 0, sgn * 0.14], pos: [0, 0, 0] });

        const thighGeo = makeLatheProfile([
            [0, 0.025 * S], [L.rThigh * 0.92, 0.018 * S], [L.rThigh, -0.032 * S],
            [L.rThigh * 0.62, -0.105 * S], [L.rTarsus * 1.15, -0.125 * S], [0, -0.125 * S]
        ], 10);
        legOff.add(makeMesh(`eagle_thigh_${side}`, thighGeo, matBody));
        thighGeo.dispose();

        const tarsusGeo = makeTaperedTube([
            [0, -0.108 * S, 0], [0, -0.165 * S, 0.016 * S], [0, -0.215 * S, 0.032 * S]
        ], [L.rTarsus * 1.12, L.rTarsus, L.rTarsus * 1.08], 8, 8);
        legOff.add(makeMesh(`eagle_tarsus_${side}`, tarsusGeo, matBeak));
        tarsusGeo.dispose();

        const talonGrp = makeSculptedPawOrHoof(`eagle_talon_${side}`, 'reptile_talon', {
            primary: matBeak, claw: matTalon, pad: matBeak
        }, { scale: S * 0.72 });
        talonGrp.position.set(0, -0.212 * S, 0.036 * S);
        talonGrp.rotation.x = 0.28;
        legOff.add(talonGrp);

        if (side === 'l') {
            const bandGeo = makeLatheProfile([
                [0, 0.016 * S], [L.rRing, 0.016 * S], [L.rRing * 1.08, 0], [L.rRing, -0.016 * S], [0, -0.016 * S]
            ], 12);
            const bandMesh = makeMesh('eagle_falconry_band_l', bandGeo, matBrass);
            bandMesh.position.set(0, -0.168 * S, 0.016 * S);
            legOff.add(bandMesh);
            bandGeo.dispose();

            const jessGeo = makeTaperedTube([
                [L.rRing * 0.85, -0.172 * S, 0.014 * S],
                [L.rRing * 1.45, -0.205 * S, -0.042 * S],
                [L.rRing * 1.15, -0.235 * S, -0.115 * S]
            ], [0.008 * S, 0.007 * S, 0.004 * S], 8, 6, { profile: 'strap', normalHint: [0, 1, 0] });
            legOff.add(makeMesh('eagle_falconry_jess_l', jessGeo, matLeather));
            jessGeo.dispose();

            const bellGeo = new THREE.SphereGeometry(L.rBell, 8, 6);
            const bellMesh = makeMesh('eagle_falconry_bell_l', bellGeo, matBrass);
            bellMesh.position.set(L.rRing * 1.02, -0.184 * S, 0.006 * S);
            legOff.add(bellMesh);
            bellGeo.dispose();
        }
    }

    if (crestStyle === 'messenger_gear') {
        const strapPts = [];
        for (let i = 0; i <= 14; i++) {
            const ang = (i / 14) * Math.PI * 2;
            const zPos = L.halfL * 0.22 + Math.cos(ang) * 0.04 * S;
            strapPts.push(torsoSpec.evalSurfaceAt(zPos, ang, 0.008 * S));
        }
        const harnessGeo = makeTaperedTube(strapPts, 0.013 * S, 18, 6, { profile: 'strap', closed: true, normalHint: [0, 0, 1] });
        bodyOffset.add(makeMesh('eagle_courier_harness', harnessGeo, matLeather));
        harnessGeo.dispose();

        const claspPt = torsoSpec.evalSurfaceAt(L.halfL * 0.28, Math.PI, 0.014 * S);
        const claspGem = makeMesh('eagle_harness_sigil', makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0)), matGlow, false);
        claspGem.position.set(0, claspPt[1], claspPt[2]);
        claspGem.scale.set(1.1, 0.6, 1.1);
        bodyOffset.add(claspGem);

        const flankPt = torsoSpec.evalSurfaceAt(-L.halfL * 0.14, -Math.PI * 0.56, 0.020 * S);
        const scrollGrp = makeOffsetGroup(bodyOffset, 'eagle_scroll_mount', { rot: [0, 0.12, -0.18], pos: flankPt });
        const tubeGeo = makeLatheProfile([
            [0, -0.095 * S], [L.rScroll * 1.12, -0.095 * S], [L.rScroll * 1.12, -0.072 * S],
            [L.rScroll, -0.070 * S], [L.rScroll, 0.070 * S],
            [L.rScroll * 1.12, 0.072 * S], [L.rScroll * 1.12, 0.095 * S], [0, 0.095 * S]
        ], 12);
        tubeGeo.rotateX(Math.PI * 0.5);
        const scrollMesh = makeMesh('eagle_courier_scroll_tube', tubeGeo, matLeather);
        scrollGrp.add(scrollMesh);
        tubeGeo.dispose();

        const capGeo = new THREE.CylinderGeometry(L.rScroll * 1.15, L.rScroll * 1.15, 0.022 * S, 10);
        capGeo.rotateX(Math.PI * 0.5);
        const capFwd = makeMesh('eagle_scroll_cap_fwd', capGeo, matBrass);
        capFwd.position.set(0, 0, 0.084 * S);
        scrollGrp.add(capFwd);
        const capRear = makeMesh('eagle_scroll_cap_rear', capGeo, matBrass);
        capRear.position.set(0, 0, -0.084 * S);
        scrollGrp.add(capRear);
        capGeo.dispose();

        mountSurfaceDecal('eagle_scroll_seal', scrollMesh, matSealDecal, [L.rScroll * 1.65, L.rScroll * 1.65], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: scrollGrp
        });
    }

    addSocket('head_top', headOffset, [0, L.craniumH * 0.54, L.headLen * 0.10], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headOffset, face?.jawMouthAnchorLocal || [0, -0.02 * S, L.headLen * 0.84], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('familiar_perch', bodyOffset, [0, sMid.topY + 0.015 * S, -L.halfL * 0.04], [0, 0, 0], { accepts: ['prop_small', 'vfx_trail'] });

    addAutoCollider(torsoMesh, { name: 'col_eagle_body', type: 'capsule', axis: 'z', parentNode: bodyOffset, layer: 'creature' });
    addCollider({
        name: 'col_wing_l', type: 'box', parentNode: wingChains.l.elbowPivot,
        center: [L.radiusLen * 0.45, 0, -0.08 * S], rot: [0, -0.18, 0.08],
        halfExtents: [L.radiusLen * 0.72, 0.05 * S, 0.24 * S], layer: 'creature'
    });
    addCollider({
        name: 'col_wing_r', type: 'box', parentNode: wingChains.r.elbowPivot,
        center: [-L.radiusLen * 0.45, 0, -0.08 * S], rot: [0, 0.18, -0.08],
        halfExtents: [L.radiusLen * 0.72, 0.05 * S, 0.24 * S], layer: 'creature'
    });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'locked',
        rigMetrics: {
            wingSpan: Number(L.wingSpanWorld.toFixed(4)),
            humerusLength: Number(L.humerusLen.toFixed(4)),
            radiusLength: Number(L.radiusLen.toFixed(4)),
            manusLength: Number(L.manusLen.toFixed(4)),
            foldedWidth: Number(L.foldedWidth.toFixed(4))
        }
    });
}