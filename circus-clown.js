// Asset: circus_clown | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Circus Clown with sculpted neck ruff, twin curly hair puffs, tilted headgear,
// ruffled shoulder epaulettes, oversized clown boots, and 6-channel facial morphs.

export const meta = {
    id: 'circus_clown',
    name: 'Circus Clown',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'clown', 'circus', 'jester', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'classic_bigtop', options: ['classic_bigtop', 'pastel_pierrot', 'neon_carnival'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.04, min: 0.88, max: 1.20, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'mini_tophat', options: ['mini_tophat', 'party_cone', 'none'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Classic Big Top', values: { colorway: 'classic_bigtop', accentColor: '', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'mini_tophat', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Petite Pierrot', values: { colorway: 'pastel_pierrot', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'none', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Ringmaster', values: { colorway: 'classic_bigtop', accentColor: '#FF9E2C', buildWidth: 1.20, pauldronsTier: 3, headgearStyle: 'party_cone', nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Neon Carnival', values: { colorway: 'neon_carnival', accentColor: '#00E5FF', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'party_cone', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Pastel Harlequin', values: { colorway: 'pastel_pierrot', accentColor: '#FF3B6B', buildWidth: 0.94, pauldronsTier: 3, headgearStyle: 'mini_tophat', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['circus_juggling_club', 'clown_balloon_dog', 'circus_unicycle', 'big_top_circus_tent'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeRoundedBox, makeSmoothBlob, makeLatheProfile, makeCurvedPatch,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHairCap,
        mountPivotAtLocal, inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['classic_bigtop', 'pastel_pierrot', 'neon_carnival'], 'classic_bigtop');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.20, 1.04);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['mini_tophat', 'party_cone', 'none'], 'mini_tophat');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        classic_bigtop: {
            suit: '#C93B4B', vest: '#2F6FD6', ruffle: '#FFF6E5', leather: '#5A3A22',
            metal: '#D4A24C', skin: '#FFF4E8', blush: '#FF7B7B', hair: '#D95526',
            shoe: '#C93B4B', sole: '#2E333B', hat: '#2F6FD6', nose: '#E62E3D', glow: '#FF9E2C', iris: '#2F6FD6'
        },
        pastel_pierrot: {
            suit: '#F4EDE0', vest: '#5B4E96', ruffle: '#FFF9F0', leather: '#4B3C5C',
            metal: '#DFB86B', skin: '#FFF7F2', blush: '#FF8A9E', hair: '#3B2F52',
            shoe: '#3FA89B', sole: '#343844', hat: '#5B4E96', nose: '#FF5E7E', glow: '#FF3B6B', iris: '#3FA89B'
        },
        neon_carnival: {
            suit: '#2B314E', vest: '#C93272', ruffle: '#EEF5FB', leather: '#1E2233',
            metal: '#B8C4D0', skin: '#F5EFEA', blush: '#FF6B9D', hair: '#D94B38',
            shoe: '#C93272', sole: '#232732', hat: '#232840', nose: '#FF3B6B', glow: '#00E5FF', iris: '#00E5FF'
        }
    };

    inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.classic_bigtop;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.34 * S * buildWidth,
        torsoD: 0.245 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.096 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.048 * S,
        pauldronsTier
    });

    const matSkin = makeMat('mat_clown_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_clown_blush', 'organic_skin', { color: pal.blush, roughness: 0.42, metalness: 0.02 });
    const matSuit = makeMat('mat_clown_suit', 'cloth_accent', { color: pal.suit, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matVest = makeMat('mat_clown_vest', 'primary_surface', { color: pal.vest, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matRuffle = makeMat('mat_clown_ruffle', 'secondary_trim', { color: pal.ruffle, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_clown_leather', 'secondary_trim', { color: pal.leather, roughness: 0.66, metalness: 0.04, microKind: 'leather' });
    const matMetal = makeMat('mat_clown_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_clown_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matHat = makeMat('mat_clown_hat', 'cloth_accent', { color: pal.hat, roughness: 0.78, metalness: 0.03, microKind: 'cloth_fold' });
    const matShoe = makeMat('mat_clown_shoe', 'secondary_trim', { color: pal.shoe, roughness: 0.32, metalness: 0.08 });
    const matSole = makeMat('mat_clown_sole', 'stone_mineral', { color: pal.sole, roughness: 0.90, metalness: 0.02 });
    const matNose = makeMat('mat_clown_nose', 'emissive_core', {
        color: pal.nose, roughness: 0.10, metalness: 0.12,
        emissive: pal.nose, emissiveIntensity: nightMode ? 0.95 : 0.10,
        dayEmissive: pal.nose, dayEmissiveIntensity: 0.10,
        nightEmissive: pal.nose, nightEmissiveIntensity: 0.95
    });
    const matGlow = makeMat('mat_clown_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.35 : 0.20,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.20,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matBackBadge = makeCanvasDecal('mat_clown_back_badge', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx.fillStyle = pal.vest;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.055;
        ctx.stroke();
        ctx.fillStyle = pal.ruffle;
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
            const ang = (i * Math.PI) / 5 - Math.PI * 0.5;
            const r = i % 2 === 0 ? w * 0.29 : w * 0.13;
            const px = cx + Math.cos(ang) * r;
            const py = cy + Math.sin(ang) * r;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = pal.nose;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.08, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.55, metalness: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.classic_bigtop;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_clown_skin) matByName.mat_clown_skin.color.set(p.skin);
        if (matByName.mat_clown_blush) matByName.mat_clown_blush.color.set(p.blush);
        if (matByName.mat_clown_suit) matByName.mat_clown_suit.color.set(p.suit);
        if (matByName.mat_clown_vest) matByName.mat_clown_vest.color.set(p.vest);
        if (matByName.mat_clown_ruffle) matByName.mat_clown_ruffle.color.set(p.ruffle);
        if (matByName.mat_clown_leather) matByName.mat_clown_leather.color.set(p.leather);
        if (matByName.mat_clown_metal) matByName.mat_clown_metal.color.set(p.metal);
        if (matByName.mat_clown_hair) matByName.mat_clown_hair.color.set(p.hair);
        if (matByName.mat_clown_hat) matByName.mat_clown_hat.color.set(p.hat);
        if (matByName.mat_clown_shoe) matByName.mat_clown_shoe.color.set(p.shoe);
        if (matByName.mat_clown_sole) matByName.mat_clown_sole.color.set(p.sole);
        if (matByName.mat_clown_nose) {
            matByName.mat_clown_nose.color.set(p.nose);
            setDayEmissive(matByName.mat_clown_nose, p.nose, 0.10);
            setNightEmissive(matByName.mat_clown_nose, p.nose, 0.95);
        }
        if (matByName.mat_clown_glow) {
            matByName.mat_clown_glow.color.set(g);
            setDayEmissive(matByName.mat_clown_glow, g, 0.20);
            setNightEmissive(matByName.mat_clown_glow, g, 1.35);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.070 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.15 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.046 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matSuit);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('clown_torso', torsoSpec.makeTorsoGeo(), matSuit));
    trunk.torsoPivot.add(torsoMesh);

    const vestGeo = makeConformedGarmentShell(torsoSpec, 0.04 * S, L.torsoH * 0.93, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 44, lapelFlare: 0.016 * S, hemFlare: 0.022 * S
    });
    const vestMesh = markNamedPart(makeMesh('clown_vest', vestGeo, matVest));
    trunk.torsoPivot.add(vestMesh);
    vestGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.06 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('clown_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.098 * S, 0, 0.004 * S);
    const buckleMesh = makeMesh('belt_buckle', makeRoundedBox(0.062 * S, 0.052 * S, 0.022 * S, 0.010 * S, 2, 2.5), matMetal, false);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);

    const buckleGem = makeMesh('belt_buckle_gem', makeSmoothBlob(0.018 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleZ: 0.65 }), matGlow, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.012 * S);
    trunk.torsoPivot.add(buckleGem);

    const sashGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.34, L.torsoH * 0.88, L.torsoD * 0.32],
        [-L.torsoW * 0.44, 0.11 * S, -L.torsoD * 0.12],
        { mode: 'cross_chest', clearance: 0.026 * S, strapWidth: 0.042 * S, strapThick: 0.012 * S, inBackMountSpace: false }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('circus_sash', sashGeo, matLeather)));
    sashGeo.dispose();

    const rPom = 0.024 * S;
    for (let i = 0; i < 3; i++) {
        const yBtn = (0.18 + i * 0.088) * S;
        const pBtn = torsoSpec.evalSurfaceAt(yBtn, 0, 0.012 * S);
        const btnMesh = makeMesh(`clown_pom_btn_${i + 1}`, makeSmoothBlob(rPom, { wSeg: 12, hSeg: 10, amp: 0.07, freq: 5.5, seed: 11 + i * 7 }), i === 1 ? matGlow : matRuffle);
        btnMesh.position.set(pBtn[0], pBtn[1], pBtn[2]);
        trunk.torsoPivot.add(btnMesh);
    }

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, Math.PI * 0.48, 0.014 * S);
    const pouchGeo = makeRoundedBox(0.068 * S, 0.082 * S, 0.056 * S, 0.018 * S, 2, 2.4, 0.92);
    const pouchMesh = markNamedPart(makeMesh('juggling_pouch_l', pouchGeo, matLeather));
    pouchMesh.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    pouchMesh.rotation.z = -0.10;
    trunk.hipsPivot.add(pouchMesh);
    pouchGeo.dispose();

    const pouchClasp = makeMesh('juggling_pouch_clasp', makeRoundedBox(0.022 * S, 0.020 * S, 0.014 * S, 0.005 * S, 2, 2.4), matMetal, false);
    pouchClasp.position.set(pouchPos[0] + 0.026 * S, pouchPos[1] + 0.016 * S, pouchPos[2]);
    trunk.hipsPivot.add(pouchClasp);

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const ruffGroup = markNamedPart(makeGroup('clown_neck_ruff'));
    ruffGroup.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.012 * S), 0);
    trunk.upperTorsoHost.add(ruffGroup);

    const rRuffOrbit = 0.112 * S;
    const pleatCount = 10;
    for (let i = 0; i < pleatCount; i++) {
        const ang = (i / pleatCount) * Math.PI * 2;
        const pleatGeo = makeSmoothBlob(0.052 * S, {
            wSeg: 10, hSeg: 8, amp: 0.06, freq: 3.5, scaleX: 0.95, scaleY: 0.42, scaleZ: 1.25, seed: 30 + i
        });
        const pleat = makeMesh(`ruff_pleat_${i + 1}`, pleatGeo, i % 2 === 0 ? matRuffle : matSuit);
        pleat.position.set(Math.sin(ang) * rRuffOrbit, (i % 2 === 0 ? 0.005 : -0.004) * S, Math.cos(ang) * rRuffOrbit * 0.94);
        pleat.rotation.y = ang;
        pleat.rotation.x = 0.18;
        ruffGroup.add(pleat);
        pleatGeo.dispose();
    }

    const bowHostY = trunk.toUpperTorsoY(L.torsoH - 0.048 * S);
    const bowFrontZ = L.torsoD * 0.5 + 0.042 * S;
    const bowGroup = markNamedPart(makeGroup('circus_bowtie'));
    bowGroup.position.set(0, bowHostY, bowFrontZ);
    trunk.upperTorsoHost.add(bowGroup);

    const bowKnot = makeMesh('bowtie_knot', makeRoundedBox(0.036 * S, 0.034 * S, 0.026 * S, 0.010 * S, 2, 2.5), matMetal);
    bowGroup.add(bowKnot);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const wingGeo = makeRoundedBox(0.072 * S, 0.056 * S, 0.022 * S, 0.012 * S, 2, 2.4, 1.18);
        const wing = makeMesh(`bowtie_wing_${side}`, wingGeo, matSuit);
        wing.position.set(sgn * 0.046 * S, 0, -0.004 * S);
        wing.rotation.set(0, -sgn * 0.18, sgn * 0.08);
        bowGroup.add(wing);
        wingGeo.dispose();
    }

    const backBowY = trunk.toUpperTorsoY(L.torsoH * 0.34);
    const backBowZ = -(L.torsoD * 0.5 + 0.036 * S);
    const backBow = markNamedPart(makeGroup('back_circus_bow'));
    backBow.position.set(0, backBowY, backBowZ);
    trunk.upperTorsoHost.add(backBow);

    backBow.add(makeMesh('back_bow_knot', makeRoundedBox(0.044 * S, 0.040 * S, 0.030 * S, 0.012 * S, 2, 2.5), matMetal));
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bWingGeo = makeRoundedBox(0.078 * S, 0.062 * S, 0.026 * S, 0.014 * S, 2, 2.4, 1.15);
        const bWing = makeMesh(`back_bow_wing_${side}`, bWingGeo, matRuffle);
        bWing.position.set(sgn * 0.052 * S, 0.006 * S, -0.006 * S);
        bWing.rotation.set(0.08, sgn * 0.22, -sgn * 0.14);
        backBow.add(bWing);
        bWingGeo.dispose();

        const tailGeo = makeRoundedBox(0.034 * S, 0.12 * S, 0.014 * S, 0.006 * S, 2, 2.4, 0.85);
        const tail = makeMesh(`back_ribbon_tail_${side}`, tailGeo, matSuit);
        tail.position.set(sgn * 0.034 * S, -0.068 * S, -0.010 * S);
        tail.rotation.set(0.16, 0, sgn * 0.22);
        backBow.add(tail);
        tailGeo.dispose();
    }

    mountSurfaceDecal('back_circus_crest', vestMesh, matBackBadge, [0.115 * S, 0.115 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, offsetUV: [0, 0.045 * S], conformToSurface: 'auto', parent: trunk.torsoPivot
    });

    const headMesh = markNamedPart(makeMesh('clown_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.068 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: pal.iris, highlightStyle: 'star', showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = makeSmoothBlob(0.028 * S, { wSeg: 10, hSeg: 8, amp: 0.02, scaleZ: 0.32 });
        const blushMesh = makeMesh(`cheek_blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 31, elevationDeg: -15, normalOffset: -0.004 * S });
        blushGeo.dispose();
    }

    const rNose = 0.042 * S;
    const noseGeo = makeSmoothBlob(rNose, { wSeg: 14, hSeg: 12, amp: 0.015 });
    const clownNose = markNamedPart(makeMesh('clown_red_nose', noseGeo, matNose));
    const pNose = evalVinylHeadPoint(L.headH, 0, -10, rNose * 0.62);
    clownNose.position.set(pNose[0], L.headH * 0.46 + pNose[1], pNose[2]);
    trunk.headPivot.add(clownNose);
    noseGeo.dispose();

    buildHumanoidFacialFeatures(
        headMesh,
        trunk.headPivot,
        { skin: matSkin, lip: matNose },
        { headH: L.headH, noseStyle: 'none', mouthStyle: 'sculpted_cavity', extraFeatureMeshes: [{ mesh: clownNose, partRole: 'nose' }] }
    );

    const hairGroup = markNamedPart(makeGroup('clown_curly_hair'));
    hairGroup.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hairGroup);

    const scalpGeo = makeHairCap(L.headH, { crownExpand: 1.04, sideExpand: 1.05, backExpand: 1.08, frontCutRatio: 0.46, backCutRatio: -0.22 });
    hairGroup.add(makeMesh('clown_hair_cap', scalpGeo, matHair));
    scalpGeo.dispose();

    const curlAnchors = [
        [78, 12, 0.088], [96, 22, 0.084], [116, 10, 0.086], [142, 16, 0.080], [84, -6, 0.072],
        [-78, 12, 0.088], [-96, 22, 0.084], [-116, 10, 0.086], [-142, 16, 0.080], [-84, -6, 0.072],
        [180, 14, 0.084], [166, -4, 0.074], [-166, -4, 0.074]
    ];
    for (let i = 0; i < curlAnchors.length; i++) {
        const [az, el, rBase] = curlAnchors[i];
        const rCurl = rBase * S;
        const pCurl = evalVinylHeadPoint(L.headH, az, el, rCurl * 0.38);
        const curlGeo = makeSmoothBlob(rCurl, { wSeg: 10, hSeg: 8, amp: 0.10, freq: 3.8, seed: 60 + i * 5 });
        const curlMesh = makeMesh(`hair_curl_${i + 1}`, curlGeo, matHair);
        curlMesh.position.set(pCurl[0], pCurl[1], pCurl[2]);
        hairGroup.add(curlMesh);
        curlGeo.dispose();
    }

    if (headgearStyle !== 'none') {
        const hatGroup = markNamedPart(makeGroup(`headgear_${headgearStyle}`));
        const pHat = evalVinylHeadPoint(L.headH, -18, 78, -0.010 * S);
        hatGroup.position.set(pHat[0], L.headH * 0.46 + pHat[1], pHat[2]);
        hatGroup.rotation.set(0.08, -0.12, -0.24);
        trunk.headPivot.add(hatGroup);

        if (headgearStyle === 'mini_tophat') {
            const brimGeo = makeLatheProfile([
                [0, 0], [0.118 * S, 0.004 * S], [0.124 * S, 0.016 * S], [0.114 * S, 0.024 * S], [0, 0.022 * S]
            ], 20);
            hatGroup.add(makeMesh('tophat_brim', brimGeo, matHat));
            brimGeo.dispose();

            const crownGeo = makeLatheProfile([
                [0, 0.016 * S], [0.076 * S, 0.016 * S], [0.074 * S, 0.075 * S], [0.088 * S, 0.165 * S], [0.082 * S, 0.178 * S], [0, 0.180 * S]
            ], 20);
            hatGroup.add(makeMesh('tophat_crown', crownGeo, matHat));
            crownGeo.dispose();

            const bandGeo = makeLatheProfile([
                [0, 0.022 * S], [0.081 * S, 0.022 * S], [0.081 * S, 0.056 * S], [0, 0.056 * S]
            ], 20);
            hatGroup.add(makeMesh('tophat_band', bandGeo, matSuit));
            bandGeo.dispose();

            const hatStar = makeMesh('tophat_star_pin', makeSmoothBlob(0.022 * S, { wSeg: 10, hSeg: 8, amp: 0.12, freq: 5.0, scaleZ: 0.55 }), matGlow, false);
            hatStar.position.set(0.022 * S, 0.042 * S, 0.080 * S);
            hatGroup.add(hatStar);
        } else {
            const coneGeo = makeLatheProfile([
                [0, 0], [0.092 * S, 0.004 * S], [0.086 * S, 0.028 * S], [0.046 * S, 0.145 * S], [0.010 * S, 0.250 * S], [0, 0.258 * S]
            ], 20);
            hatGroup.add(makeMesh('party_cone_body', coneGeo, matHat));
            coneGeo.dispose();

            const rimGeo = makeLatheProfile([
                [0, -0.004 * S], [0.102 * S, -0.004 * S], [0.104 * S, 0.018 * S], [0.088 * S, 0.022 * S], [0, 0.018 * S]
            ], 20);
            hatGroup.add(makeMesh('party_cone_rim', rimGeo, matRuffle));
            rimGeo.dispose();

            const pomGeo = makeSmoothBlob(0.038 * S, { wSeg: 12, hSeg: 10, amp: 0.08, freq: 5.0, seed: 91 });
            const conePom = makeMesh('party_cone_pom', pomGeo, matGlow);
            conePom.position.set(0, 0.266 * S, 0);
            hatGroup.add(conePom);
            pomGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSuit, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.062 * S, rJoint: 0.052 * S, rEnd: 0.044 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.020 * S });
        arm.lowerAttachFrame.add(makeMesh(`wrist_ruffle_${side}`, cuffGeo, matRuffle));
        cuffGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matRuffle, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(
                `pauldron_${side}_pivot`,
                trunk.upperTorsoHost,
                [sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.032 * S), 0],
                { role: 'pauldron_hinge', order: 'XYZ', axes: ['z'], limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] } }
            );
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.024 * S, 2.8 / Math.max(0.05, pW), 1.5 / Math.max(0.05, 0.135 * S), { oval: 0.78 }), 0.12);
            const pMesh = makeMesh(`shoulder_ruffle_${side}`, pGeo, matVest);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.40);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier >= 3) {
                const epTrimGeo = makeSmoothBlob(0.036 * S, { wSeg: 10, hSeg: 8, amp: 0.07, freq: 4.5, scaleY: 0.72, seed: side === 'l' ? 101 : 107 });
                const epTrim = makeMesh(`shoulder_pom_${side}`, epTrimGeo, matMetal);
                epTrim.position.set(sgn * (pW * 0.42), 0.044 * S, 0);
                pPivot.add(epTrim);
                epTrimGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matVest, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.072 * S, rJoint: 0.060 * S, rEnd: 0.050 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const ankleRuffGeo = makeConformedLimbCuff(leg, { yStartFrac: 0.58, yEndFrac: 0.86, clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.018 * S });
        leg.lowerAttachFrame.add(makeMesh(`ankle_ruffle_${side}`, ankleRuffGeo, matRuffle));
        ankleRuffGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        const bootRes = buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matShoe, sole: matSole, hardware: matMetal }, {
            leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true
        });
        if (bootRes) {
            const clownToeGeo = makeSmoothBlob(0.064 * S, { wSeg: 12, hSeg: 10, amp: 0.02, scaleX: 1.08, scaleY: 0.78, scaleZ: 1.38 });
            const clownToe = makeMesh(`clown_shoe_bulb_${side}`, clownToeGeo, matShoe);
            clownToe.position.set(0, L.soleH + 0.042 * S, 0.135 * S);
            bootRes.group.add(clownToe);
            clownToeGeo.dispose();
        }
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.10 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pouchPos[0] + 0.015 * S, pouchPos[1], pouchPos[2]], [0, Math.PI * 0.5, 0], {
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