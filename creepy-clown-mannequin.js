// Asset: creepy_clown_mannequin | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-chibi articulated porcelain clown mannequin with ruffled collar, wind-up key & facial morphs.

export const meta = {
    id: 'creepy_clown_mannequin',
    name: 'Creepy Clown Mannequin',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'clown', 'mannequin', 'horror', 'circus', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'carnival_porcelain', options: ['carnival_porcelain', 'midnight_pierrot', 'rusted_circus'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 0.96, min: 0.86, max: 1.14, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'tilted_cone', options: ['tilted_cone', 'jester_twin', 'bare_tufts'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Carnival Porcelain', values: { colorway: 'carnival_porcelain', accentColor: '', buildWidth: 0.96, pauldronsTier: 2, headgearStyle: 'tilted_cone', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Bare Doll', values: { colorway: 'carnival_porcelain', accentColor: '', buildWidth: 0.86, pauldronsTier: 1, headgearStyle: 'bare_tufts', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Jester', values: { colorway: 'rusted_circus', accentColor: '', buildWidth: 1.14, pauldronsTier: 3, headgearStyle: 'jester_twin', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Midnight Pierrot', values: { colorway: 'midnight_pierrot', accentColor: '#FF3B6B', buildWidth: 0.96, pauldronsTier: 2, headgearStyle: 'jester_twin', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Rusted Ringmaster', values: { colorway: 'rusted_circus', accentColor: '#FF9E2C', buildWidth: 0.90, pauldronsTier: 3, headgearStyle: 'tilted_cone', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['vintage_circus_mallet', 'haunted_jack_in_the_box', 'carnival_ticket_booth', 'broken_carousel_horse'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeSmoothBlob, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, mountPivotAtLocal, makeOffsetGroup,
        makeCanvasDecal, mountSurfaceDecal, inferHumanoidRoleProfile,
        buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['carnival_porcelain', 'midnight_pierrot', 'rusted_circus'], 'carnival_porcelain');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.86, 1.14, 0.96);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['tilted_cone', 'jester_twin', 'bare_tufts'], 'tilted_cone');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        carnival_porcelain: {
            skin: '#EFEAE2', suit: '#C93B4B', ruffle: '#F5ECD8', trim: '#382B36',
            wood: '#8C623E', brass: '#D4A24C', hair: '#B8323A', nose: '#D92B3A', glow: '#FF3B6B'
        },
        midnight_pierrot: {
            skin: '#E2E5EE', suit: '#2E364D', ruffle: '#D9DFEB', trim: '#1F222C',
            wood: '#5E534B', brass: '#B2BCCB', hair: '#3B425E', nose: '#A8263C', glow: '#00E5FF'
        },
        rusted_circus: {
            skin: '#E6DAC8', suit: '#9E4B38', ruffle: '#DFCDA9', trim: '#4A3326',
            wood: '#7A5132', brass: '#C48642', hair: '#9E4D24', nose: '#BF3426', glow: '#FF9E2C'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.carnival_porcelain;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.34 * S * buildWidth,
        torsoD: 0.24 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.046 * S,
        collarY: 0.43 * S,
        windupY: 0.27 * S
    });

    const matPorcelain = makeMat('mat_clown_porcelain', 'organic_skin', {
        color: pal.skin, roughness: 0.38, metalness: 0.04, clearcoat: 0.25, clearcoatRoughness: 0.24
    });
    const matSuit = makeMat('mat_clown_suit', 'cloth_accent', {
        color: pal.suit, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matRuffle = makeMat('mat_clown_ruffle', 'primary_surface', {
        color: pal.ruffle, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matTrim = makeMat('mat_clown_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matWood = makeMat('mat_mannequin_wood', 'wood_natural', {
        color: pal.wood, roughness: 0.74, metalness: 0.02, microKind: 'wood'
    });
    const matBrass = makeMat('mat_clown_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35
    });
    const matHair = makeMat('mat_clown_hair', 'primary_surface', {
        color: pal.hair, roughness: 0.50, metalness: 0.04, aoBottom: 0.72
    });
    const matNose = makeMat('mat_clown_nose', 'secondary_trim', {
        color: pal.nose, roughness: 0.12, metalness: 0.08, clearcoat: 0.55, clearcoatRoughness: 0.12
    });
    const matGlow = makeMat('mat_clown_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.22,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matFaceMakeup = makeCanvasDecal('mat_clown_face_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const drawDiamond = (cx, cy, rw, rh, fill) => {
            ctx.fillStyle = fill;
            ctx.beginPath();
            ctx.moveTo(cx, cy - rh);
            ctx.lineTo(cx + rw, cy);
            ctx.lineTo(cx, cy + rh);
            ctx.lineTo(cx - rw, cy);
            ctx.closePath();
            ctx.fill();
        };
        for (const sgn of [-1, 1]) {
            const ex = w * (0.5 + sgn * 0.20);
            drawDiamond(ex, h * 0.35, w * 0.042, h * 0.075, pal.trim);
            drawDiamond(ex, h * 0.63, w * 0.048, h * 0.095, pal.suit);
            ctx.fillStyle = 'rgba(217, 43, 58, 0.32)';
            ctx.beginPath();
            ctx.arc(w * (0.5 + sgn * 0.29), h * 0.62, w * 0.06, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.strokeStyle = 'rgba(42, 34, 38, 0.72)';
        ctx.lineWidth = Math.max(2, w * 0.008);
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(w * 0.74, h * 0.16);
        ctx.lineTo(w * 0.69, h * 0.28);
        ctx.lineTo(w * 0.72, h * 0.36);
        ctx.lineTo(w * 0.67, h * 0.47);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.69, h * 0.28);
        ctx.lineTo(w * 0.63, h * 0.31);
        ctx.stroke();
    }, { width: 256, height: 256, roughness: 0.42, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.carnival_porcelain;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_clown_porcelain) matByName.mat_clown_porcelain.color.set(p.skin);
        if (matByName.mat_clown_suit) matByName.mat_clown_suit.color.set(p.suit);
        if (matByName.mat_clown_ruffle) matByName.mat_clown_ruffle.color.set(p.ruffle);
        if (matByName.mat_clown_trim) matByName.mat_clown_trim.color.set(p.trim);
        if (matByName.mat_mannequin_wood) matByName.mat_mannequin_wood.color.set(p.wood);
        if (matByName.mat_clown_brass) matByName.mat_clown_brass.color.set(p.brass);
        if (matByName.mat_clown_hair) matByName.mat_clown_hair.color.set(p.hair);
        if (matByName.mat_clown_nose) matByName.mat_clown_nose.color.set(p.nose);
        if (matByName.mat_clown_glow) {
            matByName.mat_clown_glow.color.set(g);
            setDayEmissive(matByName.mat_clown_glow, g, 0.22);
            setNightEmissive(matByName.mat_clown_glow, g, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5
    });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = markNamedPart(makeMesh('pelvis_wrap', pelvisGeo, matTrim));
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const boltGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.012 * S], [0.014 * S, 0.018 * S], [0, 0.018 * S]], 10);
        const bolt = makeMesh(`hip_bolt_${side}`, boltGeo, matBrass);
        bolt.rotation.z = -sgn * Math.PI * 0.5;
        bolt.position.set(sgn * (pelvisW * 0.48), 0.03 * S, 0);
        trunk.hipsPivot.add(bolt);
        boltGeo.dispose();
    }

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matPorcelain));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.01 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, hemFlare: 0.034 * S
    });
    const tunicMesh = markNamedPart(makeMesh('clown_tunic', tunicGeo, matSuit));
    trunk.torsoPivot.add(tunicMesh);
    tunicGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, {
        overOuterGarment: true, thickness: 0.016 * S
    });
    const beltMesh = markNamedPart(makeMesh('clown_belt', beltGeo, matTrim));
    trunk.torsoPivot.add(beltMesh);
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const buckleGeo = makeRoundedBox(0.058 * S, 0.050 * S, 0.022 * S, 0.008 * S, 2, 2.5);
    const buckleMesh = makeMesh('clown_belt_buckle', buckleGeo, matBrass, false);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const pomFracs = [0.36, 0.56, 0.76];
    const rPom = 0.025 * S;
    for (let i = 0; i < pomFracs.length; i++) {
        const py = L.torsoH * pomFracs[i];
        const pPos = torsoSpec.evalOuterSurfaceAt(py, 0, 0.004 * S);
        const discGeo = new THREE.CylinderGeometry(rPom * 1.08, rPom * 1.15, 0.010 * S, 10);
        const disc = makeMesh(`chest_pom_base_${i + 1}`, discGeo, matBrass, false);
        disc.rotation.x = Math.PI * 0.5;
        disc.position.set(pPos[0], pPos[1], pPos[2]);
        trunk.torsoPivot.add(disc);
        discGeo.dispose();

        const pomGeo = makeSmoothBlob(rPom, { wSeg: 10, hSeg: 8, amp: 0.12, freq: 3.8, seed: 11 + i * 7 });
        const pomMat = i === 1 ? matGlow : matRuffle;
        const pom = makeMesh(`chest_pom_${i + 1}`, pomGeo, pomMat);
        pom.position.set(pPos[0], pPos[1], pPos[2] + rPom * 0.65);
        trunk.torsoPivot.add(pom);
        pomGeo.dispose();
    }

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.46, 0.010 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.16, -0.58, 0.010 * S);
    const strapGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', inBackMountSpace: false, clearance: 0.016 * S, strapWidth: 0.032 * S, strapThick: 0.008 * S
    });
    const strapMesh = markNamedPart(makeMesh('asymmetric_suspender', strapGeo, matTrim));
    trunk.torsoPivot.add(strapMesh);
    strapGeo.dispose();

    const claspPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.66, 0.18, 0.016 * S);
    const claspGeo = makeRoundedBox(0.034 * S, 0.042 * S, 0.016 * S, 0.006 * S, 2, 2.4);
    const claspMesh = makeMesh('suspender_clasp', claspGeo, matBrass, false);
    claspMesh.position.set(claspPos[0], claspPos[1], claspPos[2]);
    claspMesh.rotation.z = -0.35;
    trunk.torsoPivot.add(claspMesh);
    claspGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, 1.38, 0.016 * S);
    const pouchGeo = makeRoundedBox(0.068 * S, 0.084 * S, 0.052 * S, 0.014 * S, 2, 2.4);
    const pouchMesh = markNamedPart(makeMesh('circus_hip_pouch', pouchGeo, matTrim));
    pouchMesh.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    pouchMesh.rotation.z = 0.12;
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const collarYUpper = trunk.toUpperTorsoY(L.collarY);
    const collarBaseGeo = makeLatheProfile([
        [0, -0.012 * S], [0.068 * S, -0.012 * S], [0.135 * S, -0.006 * S],
        [0.142 * S, 0.010 * S], [0.118 * S, 0.022 * S], [0.064 * S, 0.024 * S], [0, 0.024 * S]
    ], 16);
    const collarBase = markNamedPart(makeMesh('ruffled_collar_base', collarBaseGeo, matRuffle));
    collarBase.position.set(0, collarYUpper, 0);
    trunk.upperTorsoHost.add(collarBase);
    collarBaseGeo.dispose();

    const ruffleCount = 10;
    for (let i = 0; i < ruffleCount; i++) {
        const ang = (i / ruffleCount) * Math.PI * 2;
        const lobeGeo = makeRoundedBox(0.062 * S, 0.036 * S, 0.076 * S, 0.014 * S, 2, 2.3);
        const lobe = makeMesh(`collar_ruffle_${i + 1}`, lobeGeo, i % 2 === 0 ? matRuffle : matSuit);
        lobe.position.set(Math.sin(ang) * 0.108 * S, collarYUpper + 0.008 * S + (i % 2) * 0.006 * S, Math.cos(ang) * 0.102 * S);
        lobe.rotation.set(0.22, ang, (i % 2 === 0 ? 1 : -1) * 0.16);
        trunk.upperTorsoHost.add(lobe);
        lobeGeo.dispose();
    }

    const windupPivot = mountPivotAtLocal('windup_key_pivot', trunk.upperTorsoHost, [
        0, trunk.toUpperTorsoY(L.windupY), -(L.torsoD * 0.5 + 0.024 * S)
    ], {
        role: 'windup_key_spin', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 8, spinAxis: 'z' }
    });
    const plateGeo = makeLatheProfile([[0, 0], [0.056 * S, 0], [0.056 * S, 0.014 * S], [0.044 * S, 0.022 * S], [0, 0.022 * S]], 12);
    const windupPlate = markNamedPart(makeMesh('windup_backplate', plateGeo, matBrass));
    windupPlate.rotation.x = -Math.PI * 0.5;
    windupPlate.position.set(0, 0, 0.014 * S);
    windupPivot.add(windupPlate);
    plateGeo.dispose();

    const shaftGeo = makeLatheProfile([
        [0, 0], [0.016 * S, 0], [0.016 * S, 0.115 * S], [0.026 * S, 0.125 * S], [0.026 * S, 0.145 * S], [0, 0.145 * S]
    ], 10);
    const windupShaft = makeMesh('windup_shaft', shaftGeo, matBrass);
    windupShaft.rotation.x = -Math.PI * 0.5;
    windupShaft.position.set(0, 0, 0.015 * S);
    windupPivot.add(windupShaft);
    shaftGeo.dispose();

    const keyGemGeo = makeSmoothBlob(0.022 * S, { wSeg: 10, hSeg: 8, amp: 0.05, freq: 2.0, seed: 42 });
    const keyGem = markNamedPart(makeMesh('windup_core_gem', keyGemGeo, matGlow));
    keyGem.position.set(0, 0, -0.132 * S);
    windupPivot.add(keyGem);
    keyGemGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const loopPts = [
            [0, 0.014 * S, -0.120 * S],
            [sgn * 0.055 * S, 0.068 * S, -0.128 * S],
            [sgn * 0.105 * S, 0.036 * S, -0.134 * S],
            [sgn * 0.098 * S, -0.042 * S, -0.134 * S],
            [sgn * 0.048 * S, -0.064 * S, -0.128 * S],
            [0, -0.014 * S, -0.120 * S]
        ];
        const loopGeo = makeTaperedTube(loopPts, 0.014 * S, 16, 8, { profile: 'round' });
        const loopMesh = makeMesh(`windup_loop_${side}`, loopGeo, matBrass);
        windupPivot.add(loopMesh);
        loopGeo.dispose();
    }

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.054 * S, 0.062 * S, 0.12 * S, 12), matPorcelain);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const neckBallGeo = new THREE.SphereGeometry(0.066 * S, 12, 10);
    const neckBall = makeMesh('neck_ball_joint', neckBallGeo, matWood);
    neckBall.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.025 * S), 0);
    trunk.upperTorsoHost.add(neckBall);
    neckBallGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matPorcelain));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    mountSurfaceDecal('clown_face_makeup', headMesh, matFaceMakeup, [L.headH * 0.72, L.headH * 0.62], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, -0.02 * S], parent: trunk.headPivot
    });

    const rEye = 0.066 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: glowHex, pupilShape: 'round', highlightStyle: 'single',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matPorcelain
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });
    }

    const rNose = 0.036 * S;
    const nosePt = evalVinylHeadPoint(L.headH, 0, -13, rNose * 0.45);
    const clownNoseGeo = makeSmoothBlob(rNose, { wSeg: 12, hSeg: 10, amp: 0.04, freq: 2.0, seed: 7 });
    const clownNose = markNamedPart(makeMesh('clown_nose_bulb', clownNoseGeo, matNose));
    clownNose.position.set(nosePt[0], L.headH * 0.46 + nosePt[1], nosePt[2]);
    trunk.headPivot.add(clownNose);
    clownNoseGeo.dispose();

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matPorcelain, lip: matSuit }, {
        headH: L.headH, noseStyle: 'none', mouthStyle: 'sculpted_cavity',
        extraFeatureMeshes: [{ mesh: clownNose, partRole: 'nose' }]
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tuftSpecs = [
            { az: sgn * 84, el: 14, r: 0.064 * S, seed: 21 },
            { az: sgn * 106, el: 28, r: 0.058 * S, seed: 33 },
            { az: sgn * 134, el: 18, r: 0.052 * S, seed: 47 }
        ];
        for (let t = 0; t < tuftSpecs.length; t++) {
            const sp = tuftSpecs[t];
            const pt = evalVinylHeadPoint(L.headH, sp.az, sp.el, sp.r * 0.35);
            const tGeo = makeSmoothBlob(sp.r, { wSeg: 10, hSeg: 8, amp: 0.18, freq: 3.6, scaleX: 1.05, scaleY: 1.15, scaleZ: 0.95, seed: sp.seed + (sgn > 0 ? 5 : 0) });
            const tMesh = makeMesh(`clown_hair_${side}_${t + 1}`, tGeo, matHair);
            tMesh.position.set(pt[0], L.headH * 0.46 + pt[1], pt[2]);
            trunk.headPivot.add(tMesh);
            tGeo.dispose();
        }
    }

    if (headgearStyle === 'tilted_cone') {
        const hatGroup = makeOffsetGroup(trunk.headPivot, 'clown_hat_offset', {
            rot: [0.06, 0.14, 0.28], pos: [-0.045 * S, L.headH * 0.87, 0.012 * S]
        });
        const coneGeo = makeLatheProfile([
            [0, 0], [0.088 * S, 0], [0.094 * S, 0.018 * S], [0.082 * S, 0.026 * S],
            [0.044 * S, 0.135 * S], [0.012 * S, 0.225 * S], [0, 0.232 * S]
        ], 16);
        const coneMesh = markNamedPart(makeMesh('clown_party_cone', coneGeo, matSuit));
        hatGroup.add(coneMesh);
        coneGeo.dispose();

        const brimGeo = makeLatheProfile([
            [0, -0.004 * S], [0.098 * S, -0.004 * S], [0.106 * S, 0.012 * S], [0.094 * S, 0.024 * S], [0, 0.024 * S]
        ], 16);
        const brimMesh = makeMesh('clown_hat_brim', brimGeo, matRuffle);
        hatGroup.add(brimMesh);
        brimGeo.dispose();

        const topPomGeo = makeSmoothBlob(0.032 * S, { wSeg: 10, hSeg: 8, amp: 0.14, freq: 3.8, seed: 88 });
        const topPom = makeMesh('clown_hat_pom', topPomGeo, matGlow);
        topPom.position.set(0, 0.238 * S, 0);
        hatGroup.add(topPom);
        topPomGeo.dispose();
    } else if (headgearStyle === 'jester_twin') {
        const capGeo = makeLatheProfile([
            [0, 0], [0.165 * S, 0], [0.172 * S, 0.028 * S], [0.145 * S, 0.075 * S], [0.065 * S, 0.105 * S], [0, 0.110 * S]
        ], 16);
        const capMesh = markNamedPart(makeMesh('jester_cap_base', capGeo, matTrim));
        capMesh.position.set(0, L.headH * 0.80, 0);
        trunk.headPivot.add(capMesh);
        capGeo.dispose();

        const rBell = 0.024 * S;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const asymLift = side === 'l' ? 0.025 * S : -0.015 * S;
            const hornPts = [
                [sgn * 0.055 * S, L.headH * 0.86, 0.01 * S],
                [sgn * 0.155 * S, L.headH * 1.02 + asymLift, -0.02 * S],
                [sgn * 0.235 * S, L.headH * 0.96 + asymLift, -0.06 * S],
                [sgn * 0.255 * S, L.headH * 0.82 + asymLift, -0.04 * S]
            ];
            const hornGeo = makeTaperedTube(hornPts, [0.052 * S, 0.042 * S, 0.028 * S, 0.014 * S], 14, 10, { profile: 'round' });
            const hornMesh = markNamedPart(makeMesh(`jester_horn_${side}`, hornGeo, side === 'l' ? matSuit : matRuffle));
            trunk.headPivot.add(hornMesh);
            hornGeo.dispose();

            const bellGeo = new THREE.SphereGeometry(rBell, 10, 8);
            const bellMesh = makeMesh(`jester_bell_${side}`, bellGeo, side === 'l' ? matBrass : matGlow);
            bellMesh.position.set(hornPts[3][0], hornPts[3][1] - rBell * 0.5, hornPts[3][2]);
            trunk.headPivot.add(bellMesh);
            bellGeo.dispose();
        }
    } else {
        const finialGeo = makeLatheProfile([
            [0, 0], [0.032 * S, 0], [0.032 * S, 0.014 * S], [0.014 * S, 0.022 * S],
            [0.014 * S, 0.052 * S], [0.026 * S, 0.068 * S], [0, 0.088 * S]
        ], 12);
        const finialMesh = markNamedPart(makeMesh('mannequin_crown_pin', finialGeo, matBrass));
        finialMesh.position.set(0, L.headH * 0.91, 0);
        trunk.headPivot.add(finialMesh);
        finialGeo.dispose();

        const rearPt = evalVinylHeadPoint(L.headH, 180, 32, 0.024 * S);
        const rearTuftGeo = makeSmoothBlob(0.062 * S, { wSeg: 10, hSeg: 8, amp: 0.18, freq: 3.4, scaleX: 1.35, scaleY: 0.9, scaleZ: 0.9, seed: 91 });
        const rearTuft = makeMesh('clown_hair_nape', rearTuftGeo, matHair);
        rearTuft.position.set(rearPt[0], L.headH * 0.46 + rearPt[1], rearPt[2]);
        trunk.headPivot.add(rearTuft);
        rearTuftGeo.dispose();
    }

    const rBellTier = 0.018 * S;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSuit, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.056 * S, rJoint: 0.044 * S, rEnd: 0.038 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -14,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const elbowJointGeo = new THREE.SphereGeometry(0.046 * S, 10, 8);
        const elbowJoint = makeMesh(`elbow_ball_${side}`, elbowJointGeo, matWood);
        arm.lowerAttachFrame.add(elbowJoint);
        elbowJointGeo.dispose();

        const wristCuffGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.64, yEndFrac: 0.95,
            clearance: 0.014 * S, flareTop: 0.018 * S, flareBot: 0.010 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`wrist_ruffle_${side}`, wristCuffGeo, matRuffle));
        wristCuffGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matPorcelain, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.032 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.125 * S * (0.85 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.13 * S, 0.024 * S, 2.8 / Math.max(0.05, pW), 1.5 / Math.max(0.05, 0.13 * S), { oval: 0.78 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`shoulder_puff_${side}`, pGeo, side === 'l' ? matRuffle : matSuit));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier >= 3) {
                const trimGeo = new THREE.SphereGeometry(rBellTier, 10, 8);
                const trimBell = makeMesh(`shoulder_bell_${side}`, trimGeo, matBrass);
                trimBell.position.set(sgn * (pW * 0.74), -0.024 * S, 0);
                pPivot.add(trimBell);
                trimGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, side === 'l' ? matSuit : matTrim, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.066 * S, rJoint: 0.052 * S, rEnd: 0.044 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeBallGeo = new THREE.SphereGeometry(0.055 * S, 10, 8);
        const kneeBall = makeMesh(`knee_ball_${side}`, kneeBallGeo, matWood);
        leg.lowerAttachFrame.add(kneeBall);
        kneeBallGeo.dispose();

        const ankleCuffGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.60, yEndFrac: 0.86,
            clearance: 0.014 * S, flareTop: 0.014 * S, flareBot: 0.010 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`ankle_ruffle_${side}`, ankleCuffGeo, matRuffle));
        ankleCuffGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        const bootRes = buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matSuit, sole: matWood, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
        if (bootRes) {
            const toeBulbGeo = makeSmoothBlob(0.044 * S, { wSeg: 10, hSeg: 8, amp: 0.06, freq: 2.2, scaleX: 1.15, scaleY: 0.86, scaleZ: 1.25, seed: side === 'l' ? 51 : 59 });
            const toeBulb = makeMesh(`clown_shoe_bulb_${side}`, toeBulbGeo, matNose);
            toeBulb.position.set(0, L.soleH + 0.032 * S, 0.115 * S);
            bootRes.group.add(toeBulb);
            toeBulbGeo.dispose();
        }
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.52, 0.04 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });
    addAutoCollider(animGroup, { name: 'col_clown_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number((L.upperLegLen + L.lowerLegLen + L.soleH).toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            upperLegLength: Number(L.upperLegLen.toFixed(4)),
            lowerLegLength: Number(L.lowerLegLen.toFixed(4)),
            upperArmLength: Number(L.upperArmLen.toFixed(4)),
            lowerArmLength: Number(L.lowerArmLen.toFixed(4))
        }
    });
}