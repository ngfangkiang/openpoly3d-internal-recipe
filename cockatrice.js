// Asset: cockatrice | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Mythical bipedal winged Cockatrice: rooster-crested avian torso, Z-fold bat-dragon wings, spurred raptor talons, and barbed serpent tail.

export const meta = {
    id: 'cockatrice',
    name: 'Cockatrice',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'aquatic_flyer',
    pivot: 'center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'air', clearanceRadius: 1.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['flying_creature', 'petrifying_gaze', 'venom_tail'],
    sceneTags: ['mythical', 'cockatrice', 'avian', 'dragon', 'flyer', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'emerald_rooster', options: ['emerald_rooster', 'ash_basilisk', 'crimson_wyrm'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        wingSpan: { type: 'number', group: 'proportion', default: 1.65, min: 1.30, max: 2.05, step: 0.15 },
        wingFold: { type: 'number', group: 'proportion', default: 0.18, min: 0.0, max: 0.75, step: 0.15 },
        hasVenomCrest: { type: 'boolean', group: 'structure', default: true },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Emerald Cockatrice', values: { colorway: 'emerald_rooster', accentColor: '', wingSpan: 1.65, wingFold: 0.18, hasVenomCrest: true, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Fledgling Basilisk', values: { colorway: 'ash_basilisk', accentColor: '', wingSpan: 1.30, wingFold: 0.45, hasVenomCrest: false, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elder Wyrm-Cockerel', values: { colorway: 'crimson_wyrm', accentColor: '', wingSpan: 2.05, wingFold: 0.05, hasVenomCrest: true, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Petrifying Gaze', values: { colorway: 'emerald_rooster', accentColor: '#7CFF3B', wingSpan: 1.75, wingFold: 0.12, hasVenomCrest: true, nightMode: true, scale: 1.02 } },
        alt_silhouette: { label: 'Dive-Folded Raider', values: { colorway: 'crimson_wyrm', accentColor: '#FF9E2C', wingSpan: 1.50, wingFold: 0.65, hasVenomCrest: false, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['wyvern_hatchling', 'basilisk_serpent', 'griffin_scout', 'phoenix_fledgling'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, pick, resolveHex, strictLayout, lodSeg,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, makeOffsetGroup, makeStrutBetween,
        makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeFaceted, makeFeatherGeo,
        createCreatureTorsoSpec, buildCreatureNeck, buildCreatureTail,
        makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures, makeSculptedPawOrHoof,
        makeBackMountWingChain, makeSkinnedWingMembrane,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['emerald_rooster', 'ash_basilisk', 'crimson_wyrm'], 'emerald_rooster');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const wingSpan = clamp(options.wingSpan, 1.30, 2.05, 1.65);
    const wingFold = clamp(options.wingFold, 0.0, 0.75, 0.18);
    const hasVenomCrest = options.hasVenomCrest !== undefined ? Boolean(options.hasVenomCrest) : true;
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, wingSpan, wingFold, hasVenomCrest, nightMode, scale: S });

    const PALETTES = {
        emerald_rooster: { feather: '#2D6B4F', scale: '#3F523B', belly: '#D8C798', membrane: '#5E3B42', comb: '#C93B4B', horn: '#D9C29C', glow: '#7CFF3B' },
        ash_basilisk: { feather: '#4B5563', scale: '#363D47', belly: '#C7CFD9', membrane: '#56475E', comb: '#B84A58', horn: '#C9C0B1', glow: '#00E5FF' },
        crimson_wyrm: { feather: '#8C2D36', scale: '#4A2B2E', belly: '#E8C59B', membrane: '#3E2B33', comb: '#E0483E', horn: '#DFC592', glow: '#FF9E2C' }
    };
    const pal = PALETTES[colorway] || PALETTES.emerald_rooster;
    const glowHex = resolveHex(accentColor, pal.glow);

    const halfSpan = wingSpan * 0.5 * S;
    const L = strictLayout({
        S,
        bodyLen: 0.88 * S,
        halfL: 0.44 * S,
        chestRx: 0.21 * S,
        chestRy: 0.23 * S,
        neckH: 0.28 * S,
        neckFwd: 0.19 * S,
        rNeckBase: 0.115 * S,
        rNeckMid: 0.082 * S,
        rNeckTip: 0.068 * S,
        headLen: 0.34 * S,
        craniumW: 0.21 * S,
        craniumH: 0.20 * S,
        snoutW: 0.11 * S,
        snoutH: 0.11 * S,
        wingSpan: wingSpan * S,
        humerusLen: halfSpan * 0.34,
        radiusLen: halfSpan * 0.36,
        manusLen: halfSpan * 0.30,
        foldedWidth: (0.42 + (1 - wingFold) * (wingSpan - 0.42)) * S,
        thighLen: 0.22 * S,
        shinLen: 0.24 * S,
        tailLen: 0.96 * S,
        rTailBase: 0.088 * S,
        rTailMid: 0.052 * S,
        rTailTip: 0.020 * S
    });

    const matFeather = makeMat('mat_cockatrice_feather', 'primary_surface', { color: pal.feather, roughness: 0.62, metalness: 0.06, microKind: 'cloth_fold' });
    const matScale = makeMat('mat_cockatrice_scale', 'organic_skin', { color: pal.scale, roughness: 0.46, metalness: 0.08, microKind: 'scales' });
    const matBelly = makeMat('mat_cockatrice_belly', 'organic_skin', { color: pal.belly, roughness: 0.50, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matMembrane = makeMat('mat_cockatrice_membrane', 'secondary_trim', { color: pal.membrane, roughness: 0.74, metalness: 0.02, side: THREE.DoubleSide, microKind: 'leather' });
    const matComb = makeMat('mat_cockatrice_comb', 'cloth_accent', { color: pal.comb, roughness: 0.42, metalness: 0.04 });
    const matHorn = makeMat('mat_cockatrice_horn', 'secondary_trim', { color: pal.horn, roughness: 0.56, metalness: 0.06, microKind: 'horn_bone' });
    const matBrass = makeMat('mat_cockatrice_brass', 'metal_hardware', { color: '#C99748', roughness: 0.28, metalness: 0.56, hdrMetalness: 0.88 });
    const matGlow = makeMat('mat_cockatrice_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.65 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35, nightEmissive: glowHex, nightEmissiveIntensity: 1.65, nightUseAccent: true
    });

    const wardDecalMat = makeCanvasDecal('mat_cockatrice_ward_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#3B2C1A';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#E6BC6A';
        ctx.lineWidth = w * 0.05;
        ctx.stroke();
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.moveTo(w * 0.26, h * 0.5);
        ctx.quadraticCurveTo(w * 0.5, h * 0.22, w * 0.74, h * 0.5);
        ctx.quadraticCurveTo(w * 0.5, h * 0.78, w * 0.26, h * 0.5);
        ctx.stroke();
        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.ellipse(w * 0.5, h * 0.5, w * 0.04, h * 0.14, 0, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.42, dayEmissive: glowHex, dayEmissiveIntensity: 0.2, nightEmissive: glowHex, nightEmissiveIntensity: 1.1, nightUseAccent: true });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.emerald_rooster;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_cockatrice_feather) matByName.mat_cockatrice_feather.color.set(p.feather);
        if (matByName.mat_cockatrice_scale) matByName.mat_cockatrice_scale.color.set(p.scale);
        if (matByName.mat_cockatrice_belly) matByName.mat_cockatrice_belly.color.set(p.belly);
        if (matByName.mat_cockatrice_membrane) matByName.mat_cockatrice_membrane.color.set(p.membrane);
        if (matByName.mat_cockatrice_comb) matByName.mat_cockatrice_comb.color.set(p.comb);
        if (matByName.mat_cockatrice_horn) matByName.mat_cockatrice_horn.color.set(p.horn);
        if (matByName.mat_cockatrice_glow) {
            matByName.mat_cockatrice_glow.color.set(g);
            setDayEmissive(matByName.mat_cockatrice_glow, g, 0.35);
            setNightEmissive(matByName.mat_cockatrice_glow, g, 1.65);
        }
        if (matByName.mat_cockatrice_ward_decal) {
            setDayEmissive(matByName.mat_cockatrice_ward_decal, g, 0.2);
            setNightEmissive(matByName.mat_cockatrice_ward_decal, g, 1.1);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, 0, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-25, 25] }
    }));
    const bodyOffset = makeBoneOffset(bodyPivot, 'body_offset', [-0.24, 0, 0], [0, 0, 0], { isPreview: false });

    const torsoSpec = createCreatureTorsoSpec(L.bodyLen, L.chestRx, L.chestRy, 0.74, 0.54, 0.03 * S, {
        dorsalRidge: 0.10, sternalKeel: 0.18
    });
    const torsoMesh = markNamedPart(makeMesh('cockatrice_torso', torsoSpec.makeTorsoGeo({ tubularSeg: lodSeg(16, 12), radialSeg: lodSeg(14, 10) }), matFeather));
    bodyOffset.add(torsoMesh);

    const sMid = torsoSpec.evalAtZ(0.06 * S);
    const keelGeo = makeCurvedPatch(sMid.rx * 1.24, L.bodyLen * 0.56, 0.012 * S, 1 / (sMid.rx * 0.98), 0, { oval: 0.86, segX: 8, segY: 8 });
    const keelMesh = makeMesh('cockatrice_breast_keel', keelGeo, matBelly);
    keelMesh.rotation.x = Math.PI * 0.5;
    keelMesh.position.set(0, sMid.botY + 0.004 * S, 0.05 * S);
    bodyOffset.add(keelMesh);
    keelGeo.dispose();

    const neck = buildCreatureNeck(torsoSpec, bodyOffset, matFeather, {
        scale: S, zNeck: L.halfL * 0.80, neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: L.rNeckBase, rMid: L.rNeckMid, rTip: L.rNeckTip,
        craniumW: L.craniumW, craniumH: L.craniumH, boneCount: 3,
        name: 'cockatrice_neck', pivotName: 'neck_pivot', bonePrefix: 'neck'
    });
    markNamedPart(neck.neckPivot);

    const hackleCount = 6;
    for (let i = 0; i < hackleCount; i++) {
        const ang = (i / hackleCount) * Math.PI * 2 + 0.25;
        const nSurf = neck.evalNeckSurfaceAt(0.18, ang, -0.008 * S);
        const hGeo = makeFeatherGeo(0.16 * S, 0.065 * S, 0.012 * S, { side: Math.sin(ang) >= 0 ? 'l' : 'r', droop: 0.025 * S, style: 'avian_organic' });
        const hackle = makeMesh(`cockatrice_hackle_${i}`, hGeo, i % 2 === 0 ? matFeather : matScale);
        hackle.position.set(nSurf.localPos[0], nSurf.localPos[1], nSurf.localPos[2]);
        hackle.rotation.set(0.55 + Math.cos(ang) * 0.25, Math.sin(ang) * 0.55 + Math.PI, 0);
        nSurf.bone.add(hackle);
        hGeo.dispose();
    }

    for (let i = 0; i < 4; i++) {
        const u = 0.24 + i * 0.19;
        const throat = neck.evalNeckSurfaceAt(u, Math.PI, -0.003 * S);
        const scuteGeo = makeCurvedPatch(0.082 * S * (1 - i * 0.08), 0.044 * S, 0.009 * S, 8 / S, 0, { oval: 0.75, segX: 6, segY: 4 });
        const scute = makeMesh(`cockatrice_throat_scute_${i}`, scuteGeo, matBelly);
        scute.position.set(throat.localPos[0], throat.localPos[1], throat.localPos[2]);
        scute.rotation.x = throat.rotX;
        throat.bone.add(scute);
        scuteGeo.dispose();
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neck.tipBone, neck.headAnchorLocal, {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 32], y: [-45, 45], z: [-22, 22] }
    }));
    const headSpec = {
        headProfile: 'avian_raptor', headLen: L.headLen,
        craniumW: L.craniumW, craniumH: L.craniumH,
        snoutW: L.snoutW, snoutH: L.snoutH, snoutDrop: 0.028 * S, browRidge: 0.022 * S
    };
    const headMesh = markNamedPart(makeMesh('cockatrice_head', makeCreatureHeadLoft(headSpec), matFeather));
    headPivot.add(headMesh);

    const face = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matFeather, primary: matFeather, trim: matComb, horn: matHorn, trimDark: matScale
    }, {
        archetypeRole: 'avian_raptor', irisColor: glowHex, pupilShape: 'slit', hasArticulatedJaw: true
    });

    const beakTipPt = evalCreatureHeadPoint(headSpec, 0.94, 0, -0.005 * S);
    const beakHookGeo = makeTaperedTube([
        [0, beakTipPt[1] + 0.015 * S, beakTipPt[2] - 0.045 * S],
        [0, beakTipPt[1] + 0.006 * S, beakTipPt[2] + 0.015 * S],
        [0, beakTipPt[1] - 0.042 * S, beakTipPt[2] + 0.048 * S]
    ], [0.036 * S, 0.024 * S, 0.005 * S], 8, 6, { profile: 'd_trim', normalHint: [0, 1, 0] });
    headPivot.add(makeMesh('cockatrice_beak_hook', beakHookGeo, matHorn));
    beakHookGeo.dispose();

    const combLobes = [
        { u: 0.16, h: 0.095, r: 0.026, tilt: -0.30 },
        { u: 0.34, h: 0.125, r: 0.030, tilt: -0.10 },
        { u: 0.52, h: 0.112, r: 0.028, tilt: 0.10 },
        { u: 0.68, h: 0.082, r: 0.022, tilt: 0.25 }
    ];
    combLobes.forEach((lobe, idx) => {
        const basePt = evalCreatureHeadPoint(headSpec, lobe.u, 0, -0.016 * S);
        const lobeGeo = makeLatheProfile([
            [0, 0], [lobe.r * S, 0.015 * S], [lobe.r * 0.92 * S, lobe.h * 0.62 * S],
            [lobe.r * 0.45 * S, lobe.h * 0.92 * S], [0, lobe.h * S]
        ], 8, [0.46, 1.0, 1.15]);
        const lobeMesh = makeMesh(`cockatrice_comb_lobe_${idx}`, lobeGeo, matComb);
        lobeMesh.position.set(basePt[0], basePt[1], basePt[2]);
        lobeMesh.rotation.x = lobe.tilt;
        headPivot.add(lobeMesh);
        lobeGeo.dispose();
    });

    for (const sgn of [-1, 1]) {
        const wattlePt = evalCreatureHeadPoint(headSpec, 0.50, sgn * 150, -0.020 * S);
        const wattleGeo = makeLatheProfile([
            [0, 0], [0.014 * S, -0.012 * S], [0.025 * S, -0.052 * S],
            [0.020 * S, -0.082 * S], [0, -0.095 * S]
        ], 8, [0.55, 1.0, 1.05]);
        const wattle = makeMesh(`cockatrice_wattle_${sgn > 0 ? 'l' : 'r'}`, wattleGeo, matComb);
        wattle.position.set(wattlePt[0], wattlePt[1], wattlePt[2]);
        wattle.rotation.z = sgn * 0.18;
        (face?.jawPivot || headPivot).add(wattle);
        wattleGeo.dispose();
    }

    const asymPlumePt = evalCreatureHeadPoint(headSpec, 0.22, -62, -0.012 * S);
    const asymPlumeGeo = makeFeatherGeo(0.18 * S, 0.045 * S, 0.010 * S, { side: 'r', droop: -0.02 * S, style: 'avian_organic' });
    const asymPlume = makeMesh('cockatrice_asym_crest_plume_r', asymPlumeGeo, matComb);
    asymPlume.position.set(asymPlumePt[0], asymPlumePt[1], asymPlumePt[2]);
    asymPlume.rotation.set(0.32, Math.PI - 0.48, -0.25);
    headPivot.add(asymPlume);
    asymPlumeGeo.dispose();

    if (hasVenomCrest) {
        for (const sgn of [-1, 1]) {
            const hornBase = evalCreatureHeadPoint(headSpec, 0.26, sgn * 52, -0.016 * S);
            const hornLen = sgn > 0 ? 0.14 * S : 0.105 * S;
            const hornGeo = makeTaperedTube([
                [0, 0, 0],
                [sgn * hornLen * 0.35, hornLen * 0.42, -hornLen * 0.55],
                [sgn * hornLen * 0.48, hornLen * 0.72, -hornLen * 1.05]
            ], [0.020 * S, 0.013 * S, 0.004 * S], 8, 6);
            const hornMesh = makeMesh(`cockatrice_brow_horn_${sgn > 0 ? 'l' : 'r'}`, hornGeo, matHorn);
            hornMesh.position.set(hornBase[0], hornBase[1], hornBase[2]);
            headPivot.add(hornMesh);
            hornGeo.dispose();
        }
        for (let i = 0; i < 4; i++) {
            const zD = L.halfL * (0.48 - i * 0.30);
            const dPt = torsoSpec.evalSurfaceAt(zD, 0, -0.014 * S);
            const spineGeo = makeFaceted(makeLatheProfile([
                [0, 0], [0.018 * S, 0.015 * S], [0.011 * S, 0.068 * S], [0, 0.095 * S]
            ], 6, [0.55, 1.0, 1.3]));
            const spine = makeMesh(`cockatrice_dorsal_spine_${i}`, spineGeo, i % 2 === 0 ? matHorn : matGlow, false);
            spine.position.set(dPt[0], dPt[1], dPt[2]);
            spine.rotation.x = -0.35;
            bodyOffset.add(spine);
            spineGeo.dispose();
        }
    }

    const wingChains = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scapPt = torsoSpec.evalSurfaceAt(L.halfL * 0.34, sgn * (68 * Math.PI / 180), -0.025 * S);
        const chain = makeBackMountWingChain(side, bodyOffset, {
            space: 'creature_body',
            wingType: 'bat_dragon',
            scale: S,
            scapulaPos: scapPt,
            humerusLength: L.humerusLen,
            radiusLength: L.radiusLen,
            manusLength: L.manusLen,
            foldAmount: wingFold
        });
        wingChains[side] = chain;
        markNamedPart(chain.shoulderPivot);
        markNamedPart(chain.elbowPivot);
        markNamedPart(chain.wristPivot);

        const humGeo = makeTaperedTube([[0, 0, 0], chain.humerusEndLocal], [0.038 * S, 0.026 * S], 6, 7);
        chain.shoulderHost.add(makeMesh(`cockatrice_wing_humerus_${side}`, humGeo, matScale));
        humGeo.dispose();

        const radGeo = makeTaperedTube([[0, 0, 0], chain.radiusEndLocal], [0.026 * S, 0.018 * S], 6, 7);
        chain.elbowHost.add(makeMesh(`cockatrice_wing_radius_${side}`, radGeo, matScale));
        radGeo.dispose();

        const manGeo = makeTaperedTube([[0, 0, 0], chain.manusEndLocal], [0.018 * S, 0.008 * S], 6, 6);
        chain.wristHost.add(makeMesh(`cockatrice_wing_manus_${side}`, manGeo, matHorn));
        manGeo.dispose();

        const thumbGeo = makeTaperedTube([
            [0, 0, 0],
            [sgn * 0.028 * S, 0.048 * S, 0.042 * S],
            [sgn * 0.036 * S, 0.068 * S, 0.078 * S]
        ], [0.015 * S, 0.010 * S, 0.003 * S], 6, 6);
        chain.wristHost.add(makeMesh(`cockatrice_wing_thumb_claw_${side}`, thumbGeo, matHorn));
        thumbGeo.dispose();

        chain.fingerSparsInWrist.forEach((spar, fIdx) => {
            if (spar.isLeadingEdge) return;
            const sparGeo = makeTaperedTube([spar.start, spar.end], [0.012 * S, 0.004 * S], 6, 5);
            chain.wristHost.add(makeMesh(`cockatrice_wing_spar_${side}_${fIdx}`, sparGeo, matHorn));
            sparGeo.dispose();
        });

        for (let c = 0; c < 3; c++) {
            const t = 0.18 + c * 0.28;
            const covGeo = makeFeatherGeo(0.18 * S * (1 - c * 0.12), 0.072 * S, 0.012 * S, { side, droop: 0.018 * S, style: 'avian_organic' });
            const cov = makeMesh(`cockatrice_wing_covert_${side}_${c}`, covGeo, matFeather);
            cov.position.set(
                chain.humerusEndLocal[0] * t,
                chain.humerusEndLocal[1] * t + 0.015 * S,
                chain.humerusEndLocal[2] * t - 0.010 * S
            );
            cov.rotation.set(-0.18, Math.PI + sgn * (0.28 + c * 0.12), sgn * 0.14);
            chain.shoulderHost.add(cov);
            covGeo.dispose();
        }

        makeSkinnedWingMembrane(`cockatrice_wing_membrane_${side}`, chain.fingerCurves, chain.boneChain, matMembrane, {
            parent: bodyOffset,
            segU: lodSeg(14, 10),
            segV: lodSeg(6, 4),
            scallopDepth: 0.22,
            camber: 0.045,
            expectedNormal: chain.wingPlaneNormal,
            receiveShadow: false
        });
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const hipPt = torsoSpec.evalSurfaceAt(-L.halfL * 0.14, sgn * (132 * Math.PI / 180), -0.025 * S);
        const legPivot = markNamedPart(makeBonePivot(`leg_${side}_pivot`, bodyOffset, hipPt, {
            role: 'leg_hip', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-40, 45], z: [-18, 18] }
        }));
        const legOff = makeOffsetGroup(legPivot, `leg_${side}_offset`, { rot: [-0.38, 0, sgn * 0.12], pos: [0, 0, 0] });

        const thighGeo = makeTaperedTube(
            [[0, 0.02 * S, 0], [0, -L.thighLen * 0.5, 0.02 * S], [0, -L.thighLen, 0.01 * S]],
            [0.072 * S, 0.064 * S, 0.036 * S], 8, 8
        );
        legOff.add(makeMesh(`cockatrice_thigh_${side}`, thighGeo, matFeather));
        thighGeo.dispose();

        const shinPivot = markNamedPart(makeBonePivot(`shin_${side}_pivot`, legOff, [0, -L.thighLen, 0.01 * S], {
            role: 'leg_knee', kind: 'skinned_bone', order: 'XYZ', axes: ['x'],
            limitsDeg: { x: [-15, 75] }
        }));
        const shinOff = makeOffsetGroup(shinPivot, `shin_${side}_offset`, { rot: [0.62, 0, 0], pos: [0, 0, 0] });

        const shinGeo = makeTaperedTube(
            [[0, 0.015 * S, 0], [0, -L.shinLen * 0.55, -0.01 * S], [0, -L.shinLen, 0]],
            [0.032 * S, 0.024 * S, 0.022 * S], 8, 7
        );
        shinOff.add(makeMesh(`cockatrice_shin_${side}`, shinGeo, matScale));
        shinGeo.dispose();

        const spurGeo = makeTaperedTube(
            [[0, -L.shinLen * 0.56, -0.012 * S], [sgn * 0.010 * S, -L.shinLen * 0.50, -0.062 * S], [sgn * 0.014 * S, -L.shinLen * 0.42, -0.095 * S]],
            [0.012 * S, 0.008 * S, 0.0025 * S], 6, 5
        );
        shinOff.add(makeMesh(`cockatrice_rooster_spur_${side}`, spurGeo, matHorn));
        spurGeo.dispose();

        const talonGrp = makeSculptedPawOrHoof(`cockatrice_talon_${side}`, 'reptile_talon', {
            primary: matScale, skin: matScale, claw: matHorn, horn: matHorn, trim: matScale
        }, { scale: S * 0.90 });
        talonGrp.position.set(0, -L.shinLen, 0.015 * S);
        talonGrp.rotation.x = -0.35;
        shinOff.add(talonGrp);

        if (side === 'l') {
            const cuffGeo = makeLatheProfile([
                [0.024 * S, -0.020 * S], [0.036 * S, -0.020 * S], [0.038 * S, 0],
                [0.036 * S, 0.020 * S], [0.024 * S, 0.020 * S]
            ], 12);
            const cuffMesh = makeMesh('cockatrice_asym_shackle_l', cuffGeo, matBrass);
            cuffMesh.position.set(0, -L.shinLen * 0.72, -0.005 * S);
            shinOff.add(cuffMesh);
            cuffGeo.dispose();

            const tagGeo = makeLatheProfile([
                [0, -0.006 * S], [0.034 * S, -0.006 * S], [0.034 * S, 0.006 * S], [0, 0.006 * S]
            ], 14);
            const tagMesh = makeMesh('cockatrice_ward_tag_l', tagGeo, matBrass);
            tagMesh.rotation.x = Math.PI * 0.5;
            tagMesh.position.set(0.044 * S, -L.shinLen * 0.78, 0.018 * S);
            shinOff.add(tagMesh);
            tagGeo.dispose();

            makeStrutBetween('cockatrice_shackle_link_l', [0.028 * S, -L.shinLen * 0.72, 0.006 * S], [0.044 * S, -L.shinLen * 0.75, 0.018 * S], 0.006 * S, matBrass, { embed: 0.008 * S, parent: shinOff });
            mountSurfaceDecal('cockatrice_ward_emblem', tagMesh, wardDecalMat, [0.058 * S, 0.058 * S], { face: '+y', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto' });
        }
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyOffset, matScale, {
        scale: S, style: 'whip_ray', name: 'cockatrice_tail',
        length: L.tailLen, droopY: -0.14 * S,
        rBase: L.rTailBase, rMid: L.rTailMid, rTip: L.rTailTip,
        boneCount: 4, bonePrefix: 'tail', pivotName: 'tail_pivot'
    });
    markNamedPart(tailRes.tailPivot);
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_whip', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 25], y: [-38, 38] } });
    }

    for (let p = -2; p <= 2; p++) {
        const fanGeo = makeFeatherGeo((0.28 - Math.abs(p) * 0.03) * S, 0.068 * S, 0.012 * S, { side: p >= 0 ? 'l' : 'r', droop: 0.045 * S, style: 'avian_organic' });
        const fan = makeMesh(`cockatrice_croup_plume_${p + 2}`, fanGeo, p === 0 ? matComb : matFeather);
        const cPt = torsoSpec.evalSurfaceAt(-L.halfL * 0.72, p * 0.28, -0.014 * S);
        fan.position.set(cPt[0], cPt[1] + 0.02 * S, cPt[2]);
        fan.rotation.set(0.32 - Math.abs(p) * 0.06, Math.PI + p * 0.26, 0);
        bodyOffset.add(fan);
        fanGeo.dispose();
    }

    const tipDir = tailRes.tailRig.tipTangent;
    const spadeGeo = makeFaceted(makeLatheProfile([
        [0, -0.025 * S], [0.018 * S, 0], [0.068 * S, 0.065 * S],
        [0.032 * S, 0.135 * S], [0, 0.185 * S]
    ], 6, [1.25, 1.0, 0.32]));
    const spadeMesh = makeMesh('cockatrice_tail_spade', spadeGeo, matHorn);
    spadeMesh.position.set(-tipDir[0] * 0.022 * S, -tipDir[1] * 0.022 * S, -tipDir[2] * 0.022 * S);
    spadeMesh.rotation.x = -Math.PI * 0.5;
    tailRes.tipBone.add(spadeMesh);
    spadeGeo.dispose();

    if (hasVenomCrest) {
        for (const sgn of [-1, 1]) {
            const barbGeo = makeFaceted(new THREE.OctahedronGeometry(0.026 * S, 0));
            const barb = makeMesh(`cockatrice_venom_crystal_${sgn > 0 ? 'l' : 'r'}`, barbGeo, matGlow, false);
            barb.scale.set(0.65, 1.5, 0.65);
            barb.position.set(sgn * 0.038 * S, 0.010 * S, -0.055 * S);
            barb.rotation.set(-0.45, 0, sgn * 0.55);
            tailRes.tipBone.add(barb);
            barbGeo.dispose();
        }
    }

    addSocket('head_top', headPivot, [0, 0.15 * S, 0.04 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', face?.jawPivot || headPivot, face?.jawMouthAnchorLocal || [0, -0.02 * S, L.headLen * 0.80], [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('back_mount', bodyOffset, [0, L.chestRy * 0.95, 0], [0, Math.PI, 0], { accepts: ['prop_small', 'vfx_status'] });

    addAutoCollider(torsoMesh, { name: 'col_cockatrice_body', type: 'capsule', axis: 'z', parentNode: bodyOffset, layer: 'creature' });
    addAutoCollider(headMesh, { name: 'col_cockatrice_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });
    addAutoCollider(wingChains.l.elbowHost, { name: 'col_cockatrice_wing_l', type: 'box', parentNode: wingChains.l.elbowPivot, layer: 'creature' });
    addAutoCollider(wingChains.r.elbowHost, { name: 'col_cockatrice_wing_r', type: 'box', parentNode: wingChains.r.elbowPivot, layer: 'creature' });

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
            foldedWidth: Number(L.foldedWidth.toFixed(4)),
            tailLength: Number(L.tailLen.toFixed(4))
        }
    });
}