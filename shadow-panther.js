// Asset: shadow_panther | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Sleek feline shadow predator with 3-zone countershading, articulated jaw/ears/tail,
// asymmetric battle scar & ear rings, and tiered runic obsidian armor.

export const meta = {
    id: 'shadow_panther',
    name: 'Shadow Panther',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.95, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['wild_predator', 'equippable_sockets', 'rideable_mount'],
    sceneTags: ['panther', 'feline', 'shadow', 'predator', 'fantasy', 'quadruped'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_void', options: ['obsidian_void', 'midnight_amethyst', 'ashen_eclipse'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.32, min: 1.18, max: 1.46, step: 0.04 },
        crestScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.7, max: 1.35, step: 0.05 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Obsidian Stalker', values: { colorway: 'obsidian_void', accentColor: '', bodyLength: 1.32, crestScale: 1.0, armorTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Wild Shadow Cub', values: { colorway: 'obsidian_void', accentColor: '', bodyLength: 1.18, crestScale: 0.7, armorTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Alpha Umbral Sovereign', values: { colorway: 'midnight_amethyst', accentColor: '', bodyLength: 1.46, crestScale: 1.35, armorTier: 3, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Astral Night Prowler', values: { colorway: 'midnight_amethyst', accentColor: '#00E5FF', bodyLength: 1.34, crestScale: 1.15, armorTier: 2, nightMode: true, scale: 1.02 } },
        alt_silhouette: { label: 'Runic Collar Hunter', values: { colorway: 'ashen_eclipse', accentColor: '#FF9E2C', bodyLength: 1.38, crestScale: 0.9, armorTier: 1, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['shadow_ranger_vinyl', 'obsidian_fang_dagger', 'moonlit_forest_shrine', 'arcane_soul_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail,
        makeConformedHeadArmor, makeConformedLimbCuff, makeSkinnedLimb, makeSculptedPawOrHoof,
        makeCurvedPatch, makeRoundedBox, makeLatheProfile, makeSmoothBlob, makeTaperedTube,
        makeCanvasDecal, mountSurfaceDecal, blendSeamNormals,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_void', 'midnight_amethyst', 'ashen_eclipse'], 'obsidian_void');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.18, 1.46, 1.32);
    const crestScale = clamp(options.crestScale, 0.7, 1.35, 1.0);
    const armorTier = clampInt(options.armorTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, crestScale, armorTier, nightMode, scale: S });

    const PALETTES = {
        obsidian_void: { coat: '#232630', belly: '#3B4050', furDark: '#15171F', leather: '#3A2A24', armor: '#8A95A8', claw: '#D8D4C8', glow: '#A855F7' },
        midnight_amethyst: { coat: '#251F38', belly: '#43385E', furDark: '#161124', leather: '#33243B', armor: '#B8A6D9', claw: '#E4DFF0', glow: '#00E5FF' },
        ashen_eclipse: { coat: '#333840', belly: '#565E6A', furDark: '#1E2228', leather: '#4A3324', armor: '#C99A4B', claw: '#E2DACB', glow: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_void;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.23 * S,
        chestRy: 0.255 * S,
        hipY: 0.70 * S,
        frontZ: bodyLength * 0.31 * S,
        rearZ: -bodyLength * 0.32 * S,
        seatZ: -0.02 * S,
        headLen: 0.34 * S,
        craniumW: 0.205 * S,
        craniumH: 0.185 * S,
        neckH: 0.24 * S,
        neckFwd: 0.24 * S,
        crestS: crestScale * S,
        footClearY: 0.052 * S
    });

    const matCoat = makeMat('mat_panther_coat', 'organic_skin', { color: pal.coat, roughness: 0.56, metalness: 0.03, microKind: 'hide_wrinkle' });
    const matBelly = makeMat('mat_panther_belly', 'organic_skin', { color: pal.belly, roughness: 0.64, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matFurDark = makeMat('mat_panther_fur_dark', 'cloth_accent', { color: pal.furDark, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_panther_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matArmor = makeMat('mat_panther_armor', 'metal_hardware', { color: pal.armor, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matClaw = makeMat('mat_panther_claw', 'secondary_trim', { color: pal.claw, roughness: 0.34, metalness: 0.04, microKind: 'horn_bone' });
    const matNose = makeMat('mat_panther_nose', 'organic_skin', { color: '#1A161E', roughness: 0.36, metalness: 0.04 });
    const matGum = makeMat('mat_panther_gum', 'organic_skin', { color: '#3E202B', roughness: 0.48, metalness: 0.02 });
    const matTongue = makeMat('mat_panther_tongue', 'organic_skin', { color: '#7D3B4D', roughness: 0.44, metalness: 0.02 });
    const matCore = makeMat('mat_panther_core', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.12,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.35,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matScarDecal = makeCanvasDecal('mat_panther_scar', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const slashes = [
            { x0: w * 0.22, y0: h * 0.18, x1: w * 0.74, y1: h * 0.78, lw: w * 0.048 },
            { x0: w * 0.34, y0: h * 0.12, x1: w * 0.84, y1: h * 0.68, lw: w * 0.042 },
            { x0: w * 0.14, y0: h * 0.30, x1: w * 0.62, y1: h * 0.86, lw: w * 0.036 }
        ];
        ctx.lineCap = 'round';
        for (const s of slashes) {
            ctx.strokeStyle = 'rgba(20, 14, 28, 0.85)';
            ctx.lineWidth = s.lw * 1.45;
            ctx.beginPath();
            ctx.moveTo(s.x0, s.y0);
            ctx.quadraticCurveTo((s.x0 + s.x1) * 0.52, (s.y0 + s.y1) * 0.44, s.x1, s.y1);
            ctx.stroke();

            ctx.strokeStyle = 'rgba(218, 206, 240, 0.92)';
            ctx.lineWidth = s.lw * 0.55;
            ctx.beginPath();
            ctx.moveTo(s.x0, s.y0);
            ctx.quadraticCurveTo((s.x0 + s.x1) * 0.52, (s.y0 + s.y1) * 0.44, s.x1, s.y1);
            ctx.stroke();
        }
    }, { size: 256, roughness: 0.45, metalness: 0.05, transparent: true, alphaTest: 0.08 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_void;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_panther_coat) matByName.mat_panther_coat.color.set(p.coat);
        if (matByName.mat_panther_belly) matByName.mat_panther_belly.color.set(p.belly);
        if (matByName.mat_panther_fur_dark) matByName.mat_panther_fur_dark.color.set(p.furDark);
        if (matByName.mat_panther_leather) matByName.mat_panther_leather.color.set(p.leather);
        if (matByName.mat_panther_armor) matByName.mat_panther_armor.color.set(p.armor);
        if (matByName.mat_panther_claw) matByName.mat_panther_claw.color.set(p.claw);
        if (matByName.mat_panther_core) {
            matByName.mat_panther_core.color.set(g);
            setDayEmissive(matByName.mat_panther_core, g, 0.35);
            setNightEmissive(matByName.mat_panther_core, g, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-40, 40], z: [-18, 18] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.78, 0.88, 0.036 * S, {
        dorsalRidge: 0.03,
        sternalKeel: 0.09,
        bellyFlat: 0.10,
        muscleProfile: { pectoralBulge: 0.14, ribFluting: 0.04, flankTuck: 0.15, haunchFlare: 0.13 }
    });
    const torsoMesh = markNamedPart(makeMesh('panther_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 16 }), matCoat));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.seatZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    const bellyPatch = makeMesh(
        'panther_belly_patch',
        makeCurvedPatch(sMid.rx * 1.42, L.len * 0.56, 0.016 * S, 2.1 / S, 0.18 / S, { segX: 6, segY: 3, oval: 0.86 }),
        matBelly
    );
    bellyPatch.rotation.x = Math.PI * 0.5;
    bellyPatch.position.set(0, sMid.botY + 0.012 * S, 0.02 * S);
    bodyPivot.add(bellyPatch);

    const chestRuff = makeMesh(
        'panther_chest_ruff',
        makeSmoothBlob(0.115 * S, { wSeg: 10, hSeg: 8, scaleX: 1.05, scaleY: 1.25, scaleZ: 0.72, amp: 0.06, seed: 19 }),
        matBelly
    );
    chestRuff.position.set(0, sFront.cy - sFront.ry * 0.34, L.halfL * 0.78);
    bodyPivot.add(chestRuff);

    let scapulaMeshL = null;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scap = makeMesh(
            `panther_scapula_${side}`,
            makeSmoothBlob(0.125 * S, { wSeg: 10, hSeg: 8, scaleX: 0.72, scaleY: 1.18, scaleZ: 1.22, amp: 0.05, seed: side === 'l' ? 31 : 37 }),
            matCoat
        );
        scap.position.set(sgn * (sFront.rx * 0.76), sFront.cy + 0.02 * S, L.frontZ - 0.02 * S);
        bodyPivot.add(scap);
        if (side === 'l') scapulaMeshL = scap;

        const haunch = makeMesh(
            `panther_haunch_${side}`,
            makeSmoothBlob(0.132 * S, { wSeg: 10, hSeg: 8, scaleX: 0.74, scaleY: 1.16, scaleZ: 1.28, amp: 0.05, seed: side === 'l' ? 41 : 43 }),
            matCoat
        );
        haunch.position.set(sgn * (sRear.rx * 0.74), sRear.cy + 0.015 * S, L.rearZ + 0.01 * S);
        bodyPivot.add(haunch);

        const flankFrame = torsoSpec.evalSurfaceFrameAt(L.seatZ - 0.06 * S, sgn * Math.PI * 0.54, 0.004 * S);
        const flankMark = makeMesh(
            `panther_flank_stripe_${side}`,
            makeCurvedPatch(0.18 * S, 0.08 * S, 0.010 * S, 1.8 / S, 0.2 / S, { segX: 6, segY: 3, oval: 0.92 }),
            matFurDark
        );
        flankMark.position.set(...flankFrame.pos);
        flankMark.rotation.set(0, sgn * Math.PI * 0.5, 0.14 * sgn);
        bodyPivot.add(flankMark);
    }

    bodyPivot.updateMatrixWorld(true);
    if (scapulaMeshL) {
        blendSeamNormals(scapulaMeshL, null, torsoMesh, null, 0.07 * S);
        mountSurfaceDecal('panther_scar_decal', scapulaMeshL, matScarDecal, [0.115 * S, 0.115 * S], {
            face: '+x', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: bodyPivot
        });
    }

    const headSpec = {
        headProfile: 'feline',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: 0.106 * S,
        snoutH: 0.092 * S,
        snoutDrop: 0.018 * S,
        browRidge: 0.08,
        cheekboneFlare: 0.12
    };

    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matCoat, {
        scale: S,
        name: 'panther_neck',
        pivotName: 'neck_pivot',
        bonePrefix: 'neck',
        zNeck: L.halfL * 0.82,
        neckH: L.neckH,
        neckFwd: L.neckFwd,
        rBase: L.chestRy * 0.56,
        rMid: 0.112 * S,
        rTip: 0.094 * S,
        craniumW: headSpec.craniumW,
        craniumH: headSpec.craniumH,
        boneCount: 3
    });

    const maneUs = [0.18, 0.42, 0.66];
    for (let i = 0; i < maneUs.length; i++) {
        const u = maneUs[i];
        const info = neckRes.evalNeckAt(u, 0.008 * S);
        const tuftLen = (0.095 - i * 0.014) * L.crestS;
        const tuftGeo = makeLatheProfile([
            [0, 0],
            [0.032 * L.crestS, tuftLen * 0.22],
            [0.022 * L.crestS, tuftLen * 0.62],
            [0, tuftLen]
        ], 8, [0.72, 1, 1.35]);
        const tuft = makeMesh(`panther_neck_mane_${i + 1}`, tuftGeo, matFurDark);
        tuft.position.set(...info.localPos);
        tuft.rotation.set(-0.78 - i * 0.08, 0, 0);
        info.bone.add(tuft);
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-30, 35], y: [-50, 50], z: [-25, 25] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.22, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('panther_head', makeCreatureHeadLoft(headSpec), matCoat));
    headOffset.add(headMesh);

    const faceRes = buildCreatureFacialFeatures(
        headSpec,
        headMesh,
        headPivot,
        { skin: matCoat, primary: matCoat, trim: matFurDark, nostril: matNose, gum: matGum, teeth: matClaw, tongue: matTongue },
        {
            faceHost: headOffset,
            archetypeRole: 'feline',
            irisColor: glowHex,
            pupilShape: 'slit',
            hasArticulatedJaw: true,
            fangPairs: 2,
            browFierceness: 0.72,
            attachCorrectives: true
        }
    );

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earBase = evalCreatureHeadPoint(headSpec, 0.24, sgn * 50, -0.010 * S);
        const earPivot = markNamedPart(makeBonePivot(`ear_${side}_pivot`, headOffset, earBase, {
            role: 'ear_twitch', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-28, 18], z: sgn > 0 ? [-15, 25] : [-25, 15] }
        }));

        const earH = 0.098 * L.crestS;
        const earW = 0.068 * S;
        const earOuter = makeMesh(
            `panther_ear_outer_${side}`,
            makeCurvedPatch(earW, earH, 0.014 * S, 5.2 / S, 0.8 / S, { segX: 6, segY: 4, oval: 0.72 }),
            matCoat
        );
        earOuter.position.set(0, earH * 0.44, 0);
        earOuter.rotation.set(-0.24, sgn * 0.34, -sgn * 0.26);
        earPivot.add(earOuter);

        const earInner = makeMesh(
            `panther_ear_inner_${side}`,
            makeCurvedPatch(earW * 0.62, earH * 0.68, 0.008 * S, 4.4 / S, 0.6 / S, { segX: 5, segY: 3, oval: 0.78 }),
            matBelly
        );
        earInner.position.set(-sgn * 0.003 * S, earH * 0.40, 0.007 * S);
        earInner.rotation.set(-0.24, sgn * 0.34, -sgn * 0.26);
        earPivot.add(earInner);

        const tipTuft = makeMesh(
            `panther_ear_tuft_${side}`,
            makeLatheProfile([[0, 0], [0.010 * S, 0.012 * L.crestS], [0, 0.036 * L.crestS]], 6),
            matFurDark
        );
        tipTuft.position.set(sgn * 0.016 * S, earH * 0.86, -0.012 * S);
        tipTuft.rotation.set(-0.32, 0, -sgn * 0.28);
        earPivot.add(tipTuft);

        if (side === 'r') {
            for (let r = 0; r < 2; r++) {
                const rRing = 0.013 * S;
                const ringGeo = new THREE.TorusGeometry(rRing, 0.0034 * S, 6, 12);
                const earRing = makeMesh(`panther_ear_ring_r_${r + 1}`, ringGeo, matArmor);
                earRing.position.set(-0.026 * S, earH * (0.44 + r * 0.20), 0.006 * S);
                earRing.rotation.set(0.2, Math.PI * 0.42, 0.15);
                earPivot.add(earRing);
            }
        }

        const cheekPt = evalCreatureHeadPoint(headSpec, 0.36, sgn * 84, -0.008 * S);
        const cheekTuft = makeMesh(
            `panther_cheek_tuft_${side}`,
            makeLatheProfile([[0, 0], [0.024 * S, 0.018 * S], [0, 0.068 * L.crestS]], 7, [0.7, 1, 1.15]),
            matFurDark
        );
        cheekTuft.position.set(...cheekPt);
        cheekTuft.rotation.set(-0.62, sgn * 0.35, -sgn * 1.18);
        headOffset.add(cheekTuft);
    }

    if (armorTier >= 2) {
        headOffset.add(markNamedPart(makeMesh(
            'panther_head_armor',
            makeConformedHeadArmor(headSpec, {
                tStart: 0.16, tEnd: 0.74, clearance: 0.012 * S, thickness: 0.011 * S, spanAngleDeg: 68, crestHeight: 0.014 * S
            }),
            matArmor
        )));
        const gemPt = evalCreatureHeadPoint(headSpec, 0.44, 0, 0.041 * S);
        const browGem = makeMesh(
            'panther_brow_gem',
            makeLatheProfile([[0, -0.014 * S], [0.015 * S, 0], [0, 0.026 * S]], 6, [0.75, 1, 0.65]),
            matCore
        );
        browGem.position.set(...gemPt);
        browGem.rotation.x = 0.52;
        headOffset.add(browGem);
    }

    const deg = Math.PI / 180;
    let frontLegLen = L.hipY - L.footClearY;
    let rearLegLen = L.hipY - L.footClearY;
    let hockHeight = L.hipY * 0.26;

    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 10 : -20;
        const lowerX = isFront ? -14 : 42;
        const ankleX = isFront ? 4 : -22;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - L.footClearY) / Math.max(0.6, cosSum);

        if (isFront) frontLegLen = totalDrop;
        else {
            rearLegLen = totalDrop;
            hockHeight = totalDrop * 0.22 * Math.cos(a3) + L.footClearY;
        }

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: (isFront ? 0.088 : 0.096) * S,
                rJoint: 0.056 * S,
                rEnd: 0.042 * S,
                chubbyFlare: 0.18,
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
                primary: matCoat, claw: matClaw, pad: matFurDark
            }, { scale: S * 0.90 });
            paw.position.set(...leg.footLocalPos);
            paw.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(paw);

            if ((isFront && armorTier >= 2) || (!isFront && armorTier >= 3)) {
                const cuff = makeMesh(
                    `panther_cuff_${prefix}${side}`,
                    makeConformedLimbCuff(leg, {
                        segment: 'lower', yStartFrac: 0.24, yEndFrac: 0.74,
                        clearance: 0.010 * S, flareTop: 0.006 * S, flareBot: 0.004 * S
                    }),
                    matArmor
                );
                leg.lowerAttachFrame.add(cuff);
            }
        }
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matCoat, {
        scale: S,
        style: 'terrestrial',
        name: 'panther_tail',
        zAttach: -L.halfL * 0.82,
        points: [
            [0, 0, 0],
            [0, -0.05 * S, -0.24 * S],
            [0, -0.13 * S, -0.48 * S],
            [0, -0.03 * S, -0.72 * S],
            [0, 0.09 * S, -0.88 * S]
        ],
        radii: [0.052 * S, 0.043 * S, 0.036 * S, 0.030 * S, 0.022 * S],
        boneCount: 4,
        bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, {
            role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-30, 35], y: [-45, 45] }
        });
    }

    const tailPlume = makeMesh(
        'panther_tail_plume',
        makeLatheProfile([[0, -0.02 * S], [0.034 * L.crestS, 0.03 * S], [0.022 * L.crestS, 0.09 * S], [0, 0.14 * L.crestS]], 8),
        matFurDark
    );
    tailPlume.rotation.x = -Math.PI * 0.42;
    tailRes.tipBone.add(tailPlume);

    if (armorTier >= 1) {
        const sCollar = torsoSpec.evalAtZ(L.halfL * 0.72);
        const rCollar = Math.max(sCollar.rx, sCollar.ry) * 0.86;
        const collarGeo = new THREE.TorusGeometry(rCollar, 0.024 * S, 8, 20);
        const collar = markNamedPart(makeMesh('panther_runic_collar', collarGeo, matLeather));
        collar.position.set(0, sCollar.cy + 0.04 * S, L.halfL * 0.76);
        collar.rotation.x = 0.56;
        bodyPivot.add(collar);

        const collarTrimGeo = new THREE.TorusGeometry(rCollar + 0.012 * S, 0.010 * S, 6, 20);
        const collarTrim = makeMesh('panther_collar_trim', collarTrimGeo, matArmor);
        collarTrim.position.copy(collar.position);
        collarTrim.rotation.copy(collar.rotation);
        bodyPivot.add(collarTrim);

        const corePivot = markNamedPart(makeBonePivot(
            'core_pivot',
            bodyPivot,
            [0, sCollar.botY + 0.02 * S, L.halfL * 0.86],
            { role: 'energy_core', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-20, 20], z: [-20, 20] } }
        ));
        const bezel = makeMesh('panther_pendant_bezel', makeRoundedBox(0.056 * S, 0.072 * S, 0.028 * S, 0.010 * S, 2, 2.3), matArmor);
        bezel.position.set(0, -0.034 * S, 0);
        corePivot.add(bezel);
        const crystal = makeMesh(
            'panther_pendant_crystal',
            makeLatheProfile([[0, -0.036 * S], [0.022 * S, 0], [0, 0.036 * S]], 6, [0.85, 1, 0.65]),
            matCore
        );
        crystal.position.set(0, -0.038 * S, 0.012 * S);
        corePivot.add(crystal);

        const tailBandBone = tailRes.bones[Math.min(2, tailRes.bones.length - 1)];
        const tailBand = makeMesh('panther_tail_band', new THREE.TorusGeometry(0.038 * S, 0.008 * S, 6, 12), matArmor);
        tailBand.rotation.x = Math.PI * 0.5;
        tailBandBone.add(tailBand);
    }

    if (armorTier >= 2) {
        const harnessPts = [];
        for (let i = 0; i <= 12; i++) {
            const ang = -Math.PI * 0.78 + (i / 12) * Math.PI * 1.56;
            harnessPts.push(torsoSpec.evalSurfaceAt(L.frontZ - 0.05 * S, ang, 0.012 * S));
        }
        bodyPivot.add(makeMesh(
            'panther_chest_harness',
            makeTaperedTube(harnessPts, 0.016 * S, 14, 6, { profile: 'strap', aspect: 0.45 }),
            matLeather
        ));

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const shFrame = torsoSpec.evalSurfaceFrameAt(L.frontZ - 0.02 * S, sgn * 1.12, 0.014 * S);
            const pauldron = markNamedPart(makeMesh(
                `panther_shoulder_guard_${side}`,
                makeCurvedPatch(0.19 * S, 0.14 * S, 0.016 * S, 2.6 / S, 1.4 / S, { segX: 6, segY: 4, oval: 0.78 }),
                matArmor
            ));
            pauldron.position.set(...shFrame.pos);
            pauldron.rotation.set(0.18, sgn * Math.PI * 0.48, -sgn * 0.34);
            bodyPivot.add(pauldron);
        }
    }

    if (armorTier >= 3) {
        const spineZs = [L.frontZ + 0.04 * S, L.frontZ - 0.10 * S, L.rearZ + 0.02 * S];
        for (let i = 0; i < spineZs.length; i++) {
            const zSp = spineZs[i];
            if (Math.abs(zSp - L.seatZ) <= 0.14 * S) continue;
            const pt = torsoSpec.evalSurfaceAt(zSp, 0, -0.008 * S);
            const spH = (0.115 - i * 0.014) * L.crestS;
            const spine = makeMesh(
                `panther_shadow_spine_${i + 1}`,
                makeLatheProfile([[0, 0], [0.022 * S, spH * 0.25], [0.014 * S, spH * 0.65], [0, spH]], 6, [0.55, 1, 1.45]),
                i === 0 ? matCore : matArmor
            );
            spine.position.set(...pt);
            spine.rotation.x = -0.64;
            bodyPivot.add(spine);
        }

        const tailCrystal = makeMesh(
            'panther_tail_crystal',
            makeLatheProfile([[0, 0], [0.018 * S, 0.03 * S], [0, 0.095 * L.crestS]], 6),
            matCore
        );
        tailCrystal.position.set(0, 0.02 * S, -0.05 * S);
        tailCrystal.rotation.x = -Math.PI * 0.46;
        tailRes.tipBone.add(tailCrystal);
    }

    const seatPt = torsoSpec.evalSurfaceAt(L.seatZ, 0, 0.026 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headOffset, evalCreatureHeadPoint(headSpec, 0.34, 0, 0.028 * S), [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket(
        'mouth_fx',
        faceRes && faceRes.jawPivot ? faceRes.jawPivot : headOffset,
        faceRes && faceRes.jawMouthAnchorLocal ? faceRes.jawMouthAnchorLocal : [0, -0.04 * S, L.headLen * 0.80],
        [0, 0, 0],
        { accepts: ['vfx_breath'] }
    );

    addAutoCollider(torsoMesh, { name: 'col_panther_body', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_panther_head', type: 'sphere', parentNode: headOffset, layer: 'creature' });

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
            hockHeight: Number(hockHeight.toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4))
        }
    });
}