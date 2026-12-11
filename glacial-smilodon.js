// Asset: glacial_smilodon | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Saber-Toothed Glacial Smilodon — Apex Ice-Age Feline with Curved Sabers, Winter Ruff & Faceted Frost Crystals
// Archetype: creature_mount (quadruped_creature) | 4-View Stylized Vinyl-Hero Standard

export const meta = {
    id: 'glacial_smilodon',
    name: 'Saber-Toothed Glacial Smilodon',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: {
        surface: 'floor',
        clearanceRadius: 1.05,
        canStackOnTop: false,
        defaultForwardAxis: '+Z',
        upAxis: '+Y'
    },
    affordances: ['wild_predator', 'rideable_mount', 'equippable_sockets'],
    sceneTags: ['smilodon', 'sabertooth', 'ice_age', 'glacial', 'feline', 'predator', 'arctic', 'quadruped'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: {
            type: 'select',
            group: 'style',
            default: 'glacier_white',
            options: ['glacier_white', 'tundra_ochre', 'permafrost_obsidian']
        },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.38, min: 1.22, max: 1.54, step: 0.06 },
        saberScale: { type: 'number', group: 'proportion', default: 1.05, min: 0.75, max: 1.35, step: 0.1 },
        frostTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Glacial Stalker',
            values: { colorway: 'glacier_white', accentColor: '', bodyLength: 1.38, saberScale: 1.05, frostTier: 2, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Tundra Cub-Alpha',
            values: { colorway: 'tundra_ochre', accentColor: '', bodyLength: 1.22, saberScale: 0.75, frostTier: 0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Permafrost Sovereign',
            values: { colorway: 'glacier_white', accentColor: '#00E5FF', bodyLength: 1.54, saberScale: 1.35, frostTier: 3, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Aurora Frostfang',
            values: { colorway: 'permafrost_obsidian', accentColor: '#00E5FF', bodyLength: 1.40, saberScale: 1.15, frostTier: 2, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Steppe Amberfang',
            values: { colorway: 'tundra_ochre', accentColor: '#FF9E2C', bodyLength: 1.44, saberScale: 1.25, frostTier: 1, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['woolly_mammoth_bull', 'glacial_ice_hunter', 'frozen_tundra_arch', 'frost_bone_spear'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        makeCanvasDecal, mountSurfaceDecal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail,
        makeConformedHeadArmor, makeConformedLimbCuff, makeSkinnedLimb, makeSculptedPawOrHoof,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeSmoothBlob,
        makeFaceted, bakeConvexEdgeHighlight, blendSeamNormals,
        registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['glacier_white', 'tundra_ochre', 'permafrost_obsidian'], 'glacier_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.22, 1.54, 1.38);
    const saberScale = clamp(options.saberScale, 0.75, 1.35, 1.05);
    const frostTier = clampInt(options.frostTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, saberScale, frostTier, nightMode, scale: S });

    const PALETTES = {
        glacier_white: {
            coat: '#DCE8F2', belly: '#F4F8FC', mane: '#EDF4FA', stripe: '#7E96AE',
            ivory: '#F2E7CF', dark: '#2E3642', metal: '#B8C8D8', ice: '#8FD8F8',
            eye: '#26C6DA', glow: '#00E5FF', leather: '#4C3A2E'
        },
        tundra_ochre: {
            coat: '#C99B6B', belly: '#EFE1CA', mane: '#DFC7A5', stripe: '#6E4C32',
            ivory: '#F5E9CE', dark: '#362A24', metal: '#C8A464', ice: '#9BDDF6',
            eye: '#FF9E2C', glow: '#FF9E2C', leather: '#5A3A22'
        },
        permafrost_obsidian: {
            coat: '#3B4554', belly: '#6E7C8F', mane: '#546275', stripe: '#232933',
            ivory: '#E8E3D5', dark: '#1A1F28', metal: '#92A4B8', ice: '#6AC6F2',
            eye: '#00E5FF', glow: '#00E5FF', leather: '#332824'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.glacier_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.30 * S,
        chestRy: 0.33 * S,
        hipY: 0.78 * S,
        frontZ: bodyLength * 0.30 * S,
        rearZ: -bodyLength * 0.31 * S,
        saddleZ: 0.01 * S,
        headLen: 0.44 * S,
        neckH: 0.28 * S,
        neckFwd: 0.23 * S,
        saberLen: 0.20 * S * saberScale,
        rSaberBase: 0.022 * S,
        frostTier
    });

    const matCoat = makeMat('mat_smilodon_coat', 'organic_skin', {
        color: pal.coat, roughness: 0.78, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'cool'
    });
    const matBelly = makeMat('mat_smilodon_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.84, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matMane = makeMat('mat_smilodon_mane', 'cloth_accent', {
        color: pal.mane, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matStripe = makeMat('mat_smilodon_stripe', 'secondary_trim', {
        color: pal.stripe, roughness: 0.76, metalness: 0.02, microKind: 'hide_wrinkle'
    });
    const matIvory = makeMat('mat_smilodon_ivory', 'stone_mineral', {
        color: pal.ivory, roughness: 0.34, metalness: 0.04, microKind: 'horn_bone'
    });
    const matDark = makeMat('mat_smilodon_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.64, metalness: 0.03, microKind: 'leather'
    });
    const matLeather = makeMat('mat_smilodon_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matGum = makeMat('mat_smilodon_gum', 'organic_skin', {
        color: '#5C3038', roughness: 0.46, metalness: 0.02
    });
    const matMetal = makeMat('mat_smilodon_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88
    });
    const matIce = makeMat('mat_smilodon_ice', 'glass_clear', {
        color: pal.ice, roughness: 0.12, metalness: 0.14,
        transparent: true, opacity: 0.84, depthWrite: false, renderOrder: 6
    });
    const matGlow = makeMat('mat_smilodon_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matRuneDecal = makeCanvasDecal('mat_smilodon_rune_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#1D2938';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.84, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#E8F7FF';
        ctx.lineWidth = w * 0.036;
        for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(cx + Math.cos(a) * r * 0.64, cy + Math.sin(a) * r * 0.64);
            ctx.stroke();
        }
        ctx.fillStyle = glowHex;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.18, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.28, metalness: 0.18,
        emissive: glowHex, emissiveIntensity: nightMode ? 0.95 : 0.15,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.15,
        nightEmissive: glowHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.glacier_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_smilodon_coat) matByName.mat_smilodon_coat.color.set(p.coat);
        if (matByName.mat_smilodon_belly) matByName.mat_smilodon_belly.color.set(p.belly);
        if (matByName.mat_smilodon_mane) matByName.mat_smilodon_mane.color.set(p.mane);
        if (matByName.mat_smilodon_stripe) matByName.mat_smilodon_stripe.color.set(p.stripe);
        if (matByName.mat_smilodon_metal) matByName.mat_smilodon_metal.color.set(p.metal);
        if (matByName.mat_smilodon_ice) matByName.mat_smilodon_ice.color.set(p.ice);
        if (matByName.mat_smilodon_leather) matByName.mat_smilodon_leather.color.set(p.leather);
        if (matByName.mat_smilodon_glow) {
            matByName.mat_smilodon_glow.color.set(g);
            setDayEmissive(matByName.mat_smilodon_glow, g, 0.25);
            setNightEmissive(matByName.mat_smilodon_glow, g, 1.45);
        }
        if (matByName.mat_smilodon_rune_decal) {
            setDayEmissive(matByName.mat_smilodon_rune_decal, g, 0.15);
            setNightEmissive(matByName.mat_smilodon_rune_decal, g, 0.95);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-18, 18] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.80, 0.86, 0.045 * S, {
        proportionMode: 'heroic_steed',
        dorsalRidge: 0.06,
        sternalKeel: 0.14,
        bellyFlat: 0.08,
        muscleProfile: { pectoralBulge: 0.22, ribFluting: 0.10, flankTuck: 0.18, haunchFlare: 0.20 }
    });
    const torsoMesh = markNamedPart(makeMesh('smilodon_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 20, radialSeg: 16 }), matCoat));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    // Ventral countershaded belly fur patches strictly inside [-0.74*halfL, +0.74*halfL]
    for (let i = 0; i < 3; i++) {
        const zBand = (-0.48 + i * 0.48) * L.halfL;
        const sl = torsoSpec.evalAtZ(zBand);
        const patchGeo = makeCurvedPatch(sl.rx * 1.18, L.len * 0.26, 0.016 * S, 1.65 / S, 0.4 / S, { segX: 6, segY: 3, oval: 0.65 });
        const patch = makeMesh(`belly_fur_${i}`, patchGeo, matBelly);
        patch.position.set(0, sl.botY + 0.008 * S, zBand);
        patch.rotation.set(Math.PI * 0.5, 0, 0);
        bodyPivot.add(patch);
    }

    // Conformed dorsal & flank stripe markings
    const stripeZList = [-0.46, -0.22, 0.04, 0.28, 0.48];
    for (const [idx, zFrac] of stripeZList.entries()) {
        const zPos = zFrac * L.halfL;
        const sl = torsoSpec.evalAtZ(zPos);
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const ang = sgn * (0.72 + (idx % 2) * 0.18);
            const surf = torsoSpec.evalSurfaceFrameAt(zPos, ang, 0.004 * S);
            const stripeGeo = makeCurvedPatch(0.055 * S, sl.ry * 0.64, 0.009 * S, 0.8 / S, 1.4 / S, { segX: 4, segY: 3, oval: 0.8 });
            const stripe = makeMesh(`flank_stripe_${idx}_${side}`, stripeGeo, matStripe);
            stripe.position.set(...surf.pos);
            stripe.rotation.set(surf.rotTransverse[0], surf.rotTransverse[1], surf.rotTransverse[2]);
            bodyPivot.add(stripe);
        }
    }

    // Static muscular scapula & haunch masses blended into torso
    bodyPivot.updateMatrixWorld(true);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scapGeo = makeSmoothBlob(0.155 * S, { wSeg: 10, hSeg: 8, scaleX: 0.72, scaleY: 1.16, scaleZ: 1.12, amp: 0.04, seed: sgn > 0 ? 11 : 17 });
        const scap = makeMesh(`scapula_muscle_${side}`, scapGeo, matCoat);
        scap.position.set(sgn * (sFront.rx * 0.72), sFront.cy + 0.04 * S, L.frontZ - 0.02 * S);
        bodyPivot.add(scap);
        scap.updateMatrixWorld(true);
        blendSeamNormals(scap, scap.matrixWorld, torsoMesh, torsoMesh.matrixWorld, 0.06 * S);

        const haunchGeo = makeSmoothBlob(0.145 * S, { wSeg: 10, hSeg: 8, scaleX: 0.74, scaleY: 1.10, scaleZ: 1.18, amp: 0.04, seed: sgn > 0 ? 23 : 29 });
        const haunch = makeMesh(`haunch_muscle_${side}`, haunchGeo, matCoat);
        haunch.position.set(sgn * (sRear.rx * 0.68), sRear.cy + 0.01 * S, L.rearZ + 0.02 * S);
        bodyPivot.add(haunch);
        haunch.updateMatrixWorld(true);
        blendSeamNormals(haunch, haunch.matrixWorld, torsoMesh, torsoMesh.matrixWorld, 0.06 * S);
    }

    // Muscular neck & winter mane ruff
    const headSpec = {
        headProfile: 'feline',
        headLen: L.headLen,
        craniumW: 0.25 * S,
        craniumH: 0.23 * S,
        snoutW: 0.145 * S,
        snoutH: 0.128 * S,
        snoutDrop: 0.026 * S,
        browRidge: 0.16,
        cheekboneFlare: 0.18
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matCoat, {
        scale: S,
        name: 'smilodon_neck',
        zNeck: L.halfL * 0.80,
        neckH: L.neckH,
        neckFwd: L.neckFwd,
        rBase: 0.185 * S,
        rMid: 0.165 * S,
        rTip: 0.142 * S,
        craniumW: headSpec.craniumW,
        craniumH: headSpec.craniumH,
        boneCount: 3
    });

    // Layered dorsal & ventral winter neck ruff tufts
    const dorsalRuffU = [0.16, 0.42, 0.66];
    for (const [idx, u] of dorsalRuffU.entries()) {
        const info = neckRes.evalNeckAt(u, -0.012 * S);
        const tuftGeo = makeSmoothBlob((0.088 - idx * 0.01) * S, { wSeg: 8, hSeg: 6, scaleX: 1.25, scaleY: 0.75, scaleZ: 1.45, amp: 0.08, seed: 41 + idx * 7 });
        const tuft = makeMesh(`neck_mane_dorsal_${idx}`, tuftGeo, matMane);
        tuft.position.set(...info.localPos);
        tuft.rotation.set(-0.35 + (rand() - 0.5) * 0.08, 0, (rand() - 0.5) * 0.06);
        info.bone.add(tuft);
    }
    const chestRuffAngles = [Math.PI, Math.PI * 0.72, -Math.PI * 0.72];
    for (const [idx, ang] of chestRuffAngles.entries()) {
        const surf = neckRes.evalNeckSurfaceAt(0.26 + (idx === 0 ? 0.06 : 0), ang, -0.014 * S);
        const ruffGeo = makeSmoothBlob(0.095 * S, { wSeg: 8, hSeg: 6, scaleX: 1.15, scaleY: 1.35, scaleZ: 0.92, amp: 0.08, seed: 61 + idx * 5 });
        const ruff = makeMesh(`chest_ruff_tuft_${idx}`, ruffGeo, matMane);
        ruff.position.set(...surf.localPos);
        ruff.rotation.set(surf.rotX + 0.18, 0, ang === Math.PI ? 0 : (ang > 0 ? 0.25 : -0.25));
        surf.bone.add(ruff);
    }

    // Articulated Head, Feline Facial Features, Curved Saber Canines & Articulated Ears
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 34], y: [-45, 45], z: [-22, 22] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.14, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('smilodon_head', makeCreatureHeadLoft(headSpec), matCoat));
    headOffset.add(headMesh);

    const faceRes = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matCoat, primary: matCoat, trim: matMane, horn: matIvory,
        nostril: matDark, trimDark: matDark, gum: matGum, teeth: matIvory
    }, {
        faceHost: headOffset,
        archetypeRole: 'feline',
        irisColor: pal.eye,
        pupilShape: 'slit',
        browFierceness: 0.85,
        jawOpenRatio: 0.16,
        hasArticulatedJaw: true,
        fangPairs: 2,
        attachCorrectives: true
    });

    // Iconic Long Curved Saber-Toothed Canines
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const rootPt = evalCreatureHeadPoint(headSpec, 0.72, sgn * 116, -0.014 * S);
        const saberPts = [
            [0, 0.018 * S, 0],
            [sgn * 0.008 * S, -L.saberLen * 0.34, 0.014 * S],
            [sgn * 0.006 * S, -L.saberLen * 0.72, 0.002 * S],
            [sgn * 0.002 * S, -L.saberLen, -0.024 * S]
        ];
        const saberGeo = makeTaperedTube(
            saberPts,
            [L.rSaberBase, L.rSaberBase * 0.88, L.rSaberBase * 0.48, 0.003 * S],
            12,
            8,
            { profile: 'blade_lock', aspect: 1.55, normalHint: [0, 0, 1], capEnds: true }
        );
        const saberMesh = markNamedPart(makeMesh(`saber_fang_${side}`, saberGeo, matIvory));
        saberMesh.position.set(rootPt[0], rootPt[1], rootPt[2]);
        headOffset.add(saberMesh);
    }

    // Cheek ruff tufts & hero asymmetric left cheek scar
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const ckPt = evalCreatureHeadPoint(headSpec, 0.36, sgn * 96, -0.010 * S);
        const ckGeo = makeSmoothBlob(0.068 * S, { wSeg: 8, hSeg: 6, scaleX: 0.65, scaleY: 0.92, scaleZ: 1.35, amp: 0.08, seed: sgn > 0 ? 73 : 79 });
        const ckMesh = makeMesh(`cheek_ruff_${side}`, ckGeo, matMane);
        ckMesh.position.set(...ckPt);
        ckMesh.rotation.set(0.18, sgn * 0.32, sgn * 0.24);
        headOffset.add(ckMesh);
    }
    const scarPt = evalCreatureHeadPoint(headSpec, 0.56, 62, 0.003 * S);
    const scarGeo = makeTaperedTube(
        [[0, 0.028 * S, 0.012 * S], [0.004 * S, 0, 0], [0.002 * S, -0.032 * S, -0.016 * S]],
        [0.003 * S, 0.006 * S, 0.0025 * S],
        6,
        6,
        { capEnds: true }
    );
    const scarMesh = makeMesh('hero_cheek_scar_l', scarGeo, matGum);
    scarMesh.position.set(...scarPt);
    headOffset.add(scarMesh);

    // Articulated Rounded Feline Ears (asymmetric battle notch on left ear)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earBase = evalCreatureHeadPoint(headSpec, 0.22, sgn * 46, -0.012 * S);
        const earPivot = markNamedPart(makeBonePivot(`ear_${side}_pivot`, headOffset, earBase, {
            role: 'ear_twitch', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-20, 25], z: [-22, 22] }
        }));
        const earOuterGeo = makeCurvedPatch(0.078 * S, 0.095 * S, 0.016 * S, 4.2 / S, 2.0 / S, { segX: 6, segY: 4, oval: 0.85 });
        const earOuter = makeMesh(`ear_outer_${side}`, earOuterGeo, matCoat);
        earOuter.position.set(sgn * 0.014 * S, 0.038 * S, 0.004 * S);
        earOuter.rotation.set(-0.22, sgn * 0.42, -sgn * 0.24);
        earPivot.add(earOuter);

        const earInnerGeo = makeCurvedPatch(0.048 * S, 0.062 * S, 0.008 * S, 3.6 / S, 1.5 / S, { segX: 4, segY: 3, oval: 0.85 });
        const earInner = makeMesh(`ear_inner_${side}`, earInnerGeo, matDark);
        earInner.position.set(sgn * 0.013 * S, 0.035 * S, 0.012 * S);
        earInner.rotation.set(-0.22, sgn * 0.42, -sgn * 0.24);
        earPivot.add(earInner);

        if (side === 'r') {
            const tuftGeo = makeSmoothBlob(0.020 * S, { wSeg: 6, hSeg: 5, scaleX: 0.7, scaleY: 1.45, scaleZ: 0.8, seed: 89 });
            const tuft = makeMesh('ear_lynx_tuft_r', tuftGeo, matMane);
            tuft.position.set(-0.026 * S, 0.088 * S, -0.002 * S);
            earPivot.add(tuft);
        }
    }

    // 4 Powerful Digitigrade Feline Limbs + Sculpted Paws + Frost Cuffs
    const deg = Math.PI / 180;
    const legPairs = [
        ['f', true, L.frontZ, 10, -14, 4, 0.132 * S, 0.086 * S, 0.068 * S],
        ['r', false, L.rearZ, -20, 40, -20, 0.128 * S, 0.082 * S, 0.064 * S]
    ];
    let frontLegLen = L.hipY - 0.055 * S;
    let rearLegLen = L.hipY - 0.055 * S;

    for (const [prefix, isFront, zPos, restX, lowerX, ankleX, rTop, rJoint, rEnd] of legPairs) {
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.43 + Math.cos(a2) * 0.37 + Math.cos(a3) * 0.20;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.20;
        const totalDrop = (L.hipY + originY - 0.055 * S) / Math.max(0.6, cosSum);
        if (isFront) frontLegLen = totalDrop;
        else rearLegLen = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                digitigrade: true,
                upperLen: totalDrop * 0.43,
                lowerLen: totalDrop * 0.37,
                tarsusLen: totalDrop * 0.20,
                rTop, rJoint, rEnd,
                chubbyFlare: 0.22,
                profile: 'anatomical_leg',
                isLeg: true,
                origin: [sgn * (sLeg.rx * 0.72), originY, zPos],
                restAngleXDeg: restX,
                lowerBendXDeg: lowerX,
                ankleBendXDeg: ankleX,
                upperBoneName: `leg_${prefix}${side}_pivot`,
                lowerBoneName: `shin_${prefix}${side}_pivot`,
                ankleBoneName: `ankle_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);
            registerJoint(leg.ankleBone, leg.jointSpecs.ankle);

            const paw = makeSculptedPawOrHoof(`paw_${prefix}${side}`, 'feline_paw', {
                primary: matCoat, claw: matIvory, pad: matDark
            }, { scale: S * 1.12 });
            paw.position.set(...leg.footLocalPos);
            paw.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(paw);

            // Winter fur cuff at ankle
            const furCuffGeo = makeConformedLimbCuff(leg, {
                segment: 'lower', yStartFrac: 0.62, yEndFrac: 0.96,
                clearance: 0.012 * S, flareTop: 0.008 * S, flareBot: 0.018 * S, radialSeg: 10
            });
            leg.lowerAttachFrame.add(makeMesh(`leg_fur_cuff_${prefix}${side}`, furCuffGeo, matMane));

            if (frostTier >= 2 && isFront) {
                const bracerGeo = makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.18, yEndFrac: 0.58,
                    clearance: 0.015 * S, flareTop: 0.012 * S, flareBot: 0.008 * S, radialSeg: 8
                });
                leg.lowerAttachFrame.add(makeMesh(`frost_bracer_${side}`, bakeConvexEdgeHighlight(makeFaceted(bracerGeo)), matIce));
            }
        }
    }

    // Authentic Short Bobbed Smilodon Tail
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matCoat, {
        scale: S,
        style: 'terrestrial',
        name: 'smilodon_tail',
        zAttach: -L.halfL * 0.82,
        points: [[0, 0, 0], [0, -0.08 * S, -0.16 * S], [0, -0.14 * S, -0.32 * S], [0, -0.10 * S, -0.40 * S]],
        radii: [0.056 * S, 0.048 * S, 0.042 * S, 0.026 * S],
        boneCount: 3,
        bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-35, 35] } });
    }
    const tailTipGeo = makeSmoothBlob(0.036 * S, { wSeg: 8, hSeg: 6, scaleX: 0.9, scaleY: 0.9, scaleZ: 1.35, seed: 97 });
    const tailTip = makeMesh('tail_fur_tip', tailTipGeo, matDark);
    tailTip.position.set(0, 0, -0.02 * S);
    tailRes.tipBone.add(tailTip);

    // Glacial Ice Crystal Clusters, Chamfron & Sovereign Tribal Collar (frostTier 1..3)
    const makeCrystalSpike = (rCrystal, hCrystal) => {
        const raw = makeLatheProfile(
            [[0, 0], [rCrystal * 0.72, 0], [rCrystal, hCrystal * 0.28], [rCrystal * 0.62, hCrystal * 0.78], [0, hCrystal]],
            6
        );
        return bakeConvexEdgeHighlight(makeFaceted(raw));
    };

    if (frostTier >= 1) {
        // Hero asymmetric glacial spire cluster on left shoulder (strictly clear of rider_seat |z - saddleZ| > 0.14*S)
        const leftShoulderZ = L.saddleZ + 0.26 * S;
        const leftSpireSpecs = [
            { z: leftShoulderZ, ang: 0.42, r: 0.052 * S, h: 0.24 * S, tiltX: -0.34, tiltZ: -0.42 },
            { z: leftShoulderZ + 0.07 * S, ang: 0.56, r: 0.038 * S, h: 0.17 * S, tiltX: -0.20, tiltZ: -0.58 },
            { z: leftShoulderZ - 0.05 * S, ang: 0.28, r: 0.036 * S, h: 0.15 * S, tiltX: -0.46, tiltZ: -0.26 }
        ];
        for (const [idx, sp] of leftSpireSpecs.entries()) {
            const pt = torsoSpec.evalSurfaceAt(sp.z, sp.ang, -0.018 * S);
            const cMesh = makeMesh(`shoulder_ice_spire_l_${idx}`, makeCrystalSpike(sp.r, sp.h), matIce);
            cMesh.position.set(...pt);
            cMesh.rotation.set(sp.tiltX, 0, sp.tiltZ);
            bodyPivot.add(cMesh);
        }

        // Smaller asymmetric counter-cluster on right haunch
        const rightRumpZ = L.saddleZ - 0.28 * S;
        const rPt = torsoSpec.evalSurfaceAt(rightRumpZ, -0.38, -0.016 * S);
        const rSpire = makeMesh('rump_ice_spire_r_0', makeCrystalSpike(0.040 * S, 0.16 * S), matIce);
        rSpire.position.set(...rPt);
        rSpire.rotation.set(-0.48, 0, 0.36);
        bodyPivot.add(rSpire);
    }

    if (frostTier >= 2) {
        // Conformed glacial brow chamfron + central frost gem
        const chamfronGeo = makeConformedHeadArmor(headSpec, {
            tStart: 0.14, tEnd: 0.62, clearance: 0.012 * S, thickness: 0.014 * S,
            spanAngleDeg: 70, crestHeight: 0.014 * S
        });
        headOffset.add(markNamedPart(makeMesh('smilodon_frost_chamfron', chamfronGeo, matMetal)));

        const browGemPt = evalCreatureHeadPoint(headSpec, 0.34, 0, 0.044 * S);
        const browGem = makeMesh('smilodon_brow_core', bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.036 * S, 0.044 * S, 0.026 * S, 0.008 * S, 1, 2.4))), matGlow);
        browGem.position.set(...browGemPt);
        headOffset.add(browGem);

        // Paired dorsal glacial crest fins on withers & rear croup (keeping rider_seat clear)
        const crestSpecs = [
            { z: L.saddleZ + 0.34 * S, h: 0.19 * S, r: 0.042 * S, tiltX: -0.40 },
            { z: L.saddleZ - 0.24 * S, h: 0.15 * S, r: 0.036 * S, tiltX: -0.52 },
            { z: L.saddleZ - 0.38 * S, h: 0.12 * S, r: 0.030 * S, tiltX: -0.60 }
        ];
        for (const [idx, cs] of crestSpecs.entries()) {
            const pt = torsoSpec.evalSurfaceAt(cs.z, 0, -0.016 * S);
            const fin = makeMesh(`dorsal_frost_crest_${idx}`, makeCrystalSpike(cs.r, cs.h), matIce);
            fin.position.set(...pt);
            fin.rotation.set(cs.tiltX, 0, 0);
            bodyPivot.add(fin);
        }
    }

    if (frostTier >= 3) {
        // Sovereign Permafrost Collar + Rune Medallion Decal + Glowing Shoulder Rune Cores
        const collarZ = L.halfL * 0.66;
        const sCol = torsoSpec.evalAtZ(collarZ);
        const collarPts = [];
        for (let i = 0; i <= 14; i++) {
            const a = (i / 14) * Math.PI * 2;
            const p = torsoSpec.evalSurfaceAt(collarZ, a, 0.010 * S);
            collarPts.push(p);
        }
        const collarGeo = makeTaperedTube(collarPts, 0.026 * S, 24, 8, { profile: 'strap', aspect: 1.7, closed: true });
        bodyPivot.add(markNamedPart(makeMesh('sovereign_frost_collar', collarGeo, matLeather)));

        // Chest medallion with circular rune decal
        const medPt = torsoSpec.evalSurfaceAt(collarZ + 0.03 * S, Math.PI, 0.022 * S);
        const rMed = 0.068 * S;
        const medGeo = makeLatheProfile([[0, -0.012 * S], [rMed, -0.012 * S], [rMed, 0.012 * S], [0, 0.012 * S]], 16);
        const medallion = markNamedPart(makeMesh('frost_rune_medallion', medGeo, matMetal));
        medallion.position.set(medPt[0], medPt[1] - 0.01 * S, medPt[2] + 0.02 * S);
        medallion.rotation.set(Math.PI * 0.38, 0, 0);
        bodyPivot.add(medallion);
        mountSurfaceDecal('frost_rune_face', medallion, matRuneDecal, [rMed * 1.65, rMed * 1.65], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045 * S, parent: medallion
        });

        // Asymmetric bone-fang charm hanging to the right of the chest medallion
        const charmPt = torsoSpec.evalSurfaceAt(collarZ + 0.01 * S, -Math.PI * 0.80, 0.018 * S);
        const charmGeo = makeTaperedTube([[0, 0, 0], [-0.014 * S, -0.055 * S, 0.010 * S], [-0.020 * S, -0.105 * S, -0.008 * S]], [0.014 * S, 0.010 * S, 0.003 * S], 8, 6, { capEnds: true });
        const charm = makeMesh('collar_fang_talisman_r', charmGeo, matIvory);
        charm.position.set(...charmPt);
        bodyPivot.add(charm);

        // Localized glowing frost-core shards embedded in shoulder ice
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const corePt = torsoSpec.evalSurfaceAt(L.saddleZ + 0.24 * S, sgn * 0.52, 0.008 * S);
            const coreMesh = makeMesh(`shoulder_frost_core_${side}`, makeCrystalSpike(0.026 * S, 0.11 * S), matGlow);
            coreMesh.position.set(...corePt);
            coreMesh.rotation.set(-0.28, 0, -sgn * 0.48);
            bodyPivot.add(coreMesh);
        }

        // Right shoulder matching crystal cluster for grand silhouette
        const rShPt = torsoSpec.evalSurfaceAt(L.saddleZ + 0.25 * S, -0.44, -0.018 * S);
        const rShSpire = makeMesh('shoulder_ice_spire_r_0', makeCrystalSpike(0.046 * S, 0.20 * S), matIce);
        rShSpire.position.set(...rShPt);
        rShSpire.rotation.set(-0.30, 0, 0.46);
        bodyPivot.add(rShSpire);
    }

    // Strongly-Bound Sockets & Analytical Colliders
    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, 0.024 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    const headTopPt = evalCreatureHeadPoint(headSpec, 0.28, 0, 0.032 * S);
    addSocket('head_top', headOffset, headTopPt, [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    const mouthHost = (faceRes && faceRes.jawPivot) ? faceRes.jawPivot : headOffset;
    const mouthPos = (faceRes && faceRes.jawMouthAnchorLocal) ? faceRes.jawMouthAnchorLocal : [0, -0.05 * S, L.headLen * 0.78];
    addSocket('mouth_fx', mouthHost, mouthPos, [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(torsoMesh, { name: 'col_smilodon_torso', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_smilodon_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(((frontLegLen + rearLegLen) * 0.5).toFixed(4)),
            frontLegLength: Number(frontLegLen.toFixed(4)),
            rearLegLength: Number(rearLegLen.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4))
        }
    });
}