// Asset: sabertooth_tiger_mount | Pack: mounts_riding | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (2B quadruped_mount) | Rig: quadruped_creature
// Vinyl-Chibi Heroic Sabertooth Predator Mount with Articulated Feline Jaw, Curved Sabers & Tiered War Barding

export const meta = {
    id: 'sabertooth_tiger_mount',
    name: 'Sabertooth Tiger Mount',
    pack: 'mounts_riding',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets'],
    sceneTags: ['mount', 'sabertooth', 'tiger', 'feline', 'predator', 'fantasy', 'quadruped'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'frost_bengal', options: ['frost_bengal', 'golden_savanna', 'obsidian_shadow'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.56, min: 1.38, max: 1.74, step: 0.06 },
        fangScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.1 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Frost Bengal Warcat', values: { colorway: 'frost_bengal', accentColor: '', bodyLength: 1.56, fangScale: 1.0, armorTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Wild Savanna Stalker', values: { colorway: 'golden_savanna', accentColor: '', bodyLength: 1.38, fangScale: 0.85, armorTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Obsidian Apex Warlord', values: { colorway: 'obsidian_shadow', accentColor: '#FF9E2C', bodyLength: 1.74, fangScale: 1.35, armorTier: 3, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Runic Night Prowler', values: { colorway: 'obsidian_shadow', accentColor: '#00E5FF', bodyLength: 1.62, fangScale: 1.15, armorTier: 2, nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Golden Scout Mount', values: { colorway: 'golden_savanna', accentColor: '#C93B4B', bodyLength: 1.50, fangScale: 1.05, armorTier: 1, nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['nordic_beast_rider', 'bone_hunting_spear', 'tundra_hunter_camp', 'frost_wolf_companion'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail,
        makeConformedHeadArmor, makeConformedSaddlePad, buildSaddleBedroll,
        makeSkinnedLimb, makeConformedLimbCuff, makeSculptedPawOrHoof,
        makeRoundedBox, makeSmoothBlob, makeCurvedPatch, makeTaperedTube, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, blendSeamNormals,
        registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['frost_bengal', 'golden_savanna', 'obsidian_shadow'], 'frost_bengal');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.38, 1.74, 1.56);
    const fangScale = clamp(options.fangScale, 0.75, 1.35, 1.0);
    const armorTier = clampInt(options.armorTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, fangScale, armorTier, nightMode, scale: S });

    const PALETTES = {
        frost_bengal: {
            coat: '#E5DFD3', stripe: '#363E4D', belly: '#F7F3EA', mane: '#CFD5DE',
            leather: '#5A3A22', cloth: '#C93B4B', armor: '#B8C4D0', brass: '#D4A24C',
            ivory: '#F5ECD7', iris: '#38B6FF', gem: '#00E5FF'
        },
        golden_savanna: {
            coat: '#D98B3E', stripe: '#2E1E14', belly: '#F5E6C8', mane: '#E6B973',
            leather: '#54331C', cloth: '#2F6FD6', armor: '#C99A49', brass: '#E2B456',
            ivory: '#FFF6E5', iris: '#F5A623', gem: '#FF9E2C'
        },
        obsidian_shadow: {
            coat: '#303642', stripe: '#1A1E26', belly: '#535B6B', mane: '#252A36',
            leather: '#3D2921', cloth: '#8E293B', armor: '#8B96A6', brass: '#D4A24C',
            ivory: '#EFE9DD', iris: '#FF5C8A', gem: '#FF3B6B'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.frost_bengal;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.34 * S,
        chestRy: 0.36 * S,
        hipY: 0.78 * S,
        frontZ: bodyLength * 0.31 * S,
        rearZ: -bodyLength * 0.31 * S,
        saddleZ: -0.02 * S,
        headLen: 0.44 * S,
        neckH: 0.28 * S,
        neckFwd: 0.36 * S,
        fangLen: 0.19 * fangScale * S,
        armorTier,
        fangScale
    });

    const matCoat = makeMat('mat_saber_coat', 'organic_skin', { color: pal.coat, roughness: 0.56, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matStripe = makeMat('mat_saber_stripe', 'secondary_trim', { color: pal.stripe, roughness: 0.64, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matBelly = makeMat('mat_saber_belly', 'organic_skin', { color: pal.belly, roughness: 0.60, metalness: 0.01 });
    const matMane = makeMat('mat_saber_mane', 'cloth_accent', { color: pal.mane, roughness: 0.84, metalness: 0.01, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_saber_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matCloth = makeMat('mat_saber_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold' });
    const matArmor = makeMat('mat_saber_armor', 'metal_hardware', { color: pal.armor, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90 });
    const matBrass = makeMat('mat_saber_brass', 'metal_hardware', { color: pal.brass, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matIvory = makeMat('mat_saber_ivory', 'primary_surface', { color: pal.ivory, roughness: 0.34, metalness: 0.04, microKind: 'horn_bone' });
    const matGem = makeMat('mat_saber_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.22,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const matClanDecal = makeCanvasDecal('mat_saber_clan_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = pal.leather;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.44, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.39, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.ivory;
        for (const sgn of [-1, 1]) {
            ctx.beginPath();
            ctx.moveTo(w * (0.5 + sgn * 0.13), h * 0.26);
            ctx.lineTo(w * (0.5 + sgn * 0.21), h * 0.26);
            ctx.lineTo(w * (0.5 + sgn * 0.14), h * 0.74);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.42, w * 0.075, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.52, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.frost_bengal;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_saber_coat) matByName.mat_saber_coat.color.set(p.coat);
        if (matByName.mat_saber_stripe) matByName.mat_saber_stripe.color.set(p.stripe);
        if (matByName.mat_saber_belly) matByName.mat_saber_belly.color.set(p.belly);
        if (matByName.mat_saber_mane) matByName.mat_saber_mane.color.set(p.mane);
        if (matByName.mat_saber_leather) matByName.mat_saber_leather.color.set(p.leather);
        if (matByName.mat_saber_cloth) matByName.mat_saber_cloth.color.set(p.cloth);
        if (matByName.mat_saber_armor) matByName.mat_saber_armor.color.set(p.armor);
        if (matByName.mat_saber_brass) matByName.mat_saber_brass.color.set(p.brass);
        if (matByName.mat_saber_ivory) matByName.mat_saber_ivory.color.set(p.ivory);
        if (matByName.mat_saber_gem) {
            matByName.mat_saber_gem.color.set(g);
            setDayEmissive(matByName.mat_saber_gem, g, 0.22);
            setNightEmissive(matByName.mat_saber_gem, g, 1.35);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 22], y: [-35, 35], z: [-16, 16] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.80, 0.90, 0.03 * S, {
        proportionMode: 'heroic_steed',
        dorsalRidge: 0.035,
        sternalKeel: 0.14,
        bellyFlat: 0.16,
        muscleProfile: { pectoralBulge: 0.15, ribFluting: 0.04, flankTuck: 0.13, haunchFlare: 0.14 }
    });
    const torsoMesh = markNamedPart(makeMesh('saber_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 20, radialSeg: 18 }), matCoat));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    // Ventral countershading belly patches
    for (let i = 0; i < 3; i++) {
        const zBelly = L.halfL * (-0.54 + i * 0.54);
        const sb = torsoSpec.evalAtZ(zBelly);
        const patchGeo = makeCurvedPatch(sb.rx * 1.18, L.halfL * 0.52, 0.014 * S, 1.0 / Math.max(0.12, sb.rx * 1.15), 0.35, { segX: 6, segY: 3, oval: 0.45 });
        const patch = makeMesh(`saber_belly_patch_${i}`, patchGeo, matBelly);
        patch.position.set(0, sb.botY + 0.010 * S, zBelly);
        patch.rotation.x = Math.PI * 0.5;
        bodyPivot.add(patch);
        patchGeo.dispose();
    }

    // Muscular static scapula & haunch masses blended into torso
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scapGeo = makeSmoothBlob(0.175 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.72, scaleY: 1.12, scaleZ: 1.24, seed: 11 });
        const scap = makeMesh(`saber_scapula_${side}`, scapGeo, matCoat);
        scap.position.set(sgn * (sFront.rx * 0.66), sFront.cy + 0.02 * S, L.frontZ + 0.02 * S);
        bodyPivot.add(scap);
        scap.updateMatrixWorld(true);
        torsoMesh.updateMatrixWorld(true);
        blendSeamNormals(scap, scap.matrixWorld, torsoMesh, torsoMesh.matrixWorld, 0.08 * S);

        const haunchGeo = makeSmoothBlob(0.185 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.74, scaleY: 1.08, scaleZ: 1.28, seed: 23 });
        const haunch = makeMesh(`saber_haunch_${side}`, haunchGeo, matCoat);
        haunch.position.set(sgn * (sRear.rx * 0.64), sRear.cy + 0.01 * S, L.rearZ - 0.02 * S);
        bodyPivot.add(haunch);
        haunch.updateMatrixWorld(true);
        blendSeamNormals(haunch, haunch.matrixWorld, torsoMesh, torsoMesh.matrixWorld, 0.08 * S);
    }

    // Conformed tiger flank stripes
    const stripeZs = [-0.62, -0.44, -0.26, 0.24, 0.42, 0.60];
    for (let i = 0; i < stripeZs.length; i++) {
        const zS = L.halfL * stripeZs[i];
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const fr = torsoSpec.evalSurfaceFrameAt(zS, sgn * Math.PI * 0.44, 0.005 * S);
            const stGeo = makeRoundedBox(0.018 * S, 0.15 * S, 0.036 * S, 0.007 * S, 1, 2.3);
            const stMesh = makeMesh(`saber_stripe_${i}_${side}`, stGeo, matStripe);
            stMesh.position.set(...fr.pos);
            stMesh.rotation.set(0.12 * (i % 2 === 0 ? 1 : -1), 0, sgn * -0.18);
            bodyPivot.add(stMesh);
            stGeo.dispose();
        }
    }

    // Neck, feline fur ruff, head & saber fangs
    const headSpec = {
        headProfile: 'feline',
        headLen: L.headLen,
        craniumW: 0.25 * S,
        craniumH: 0.23 * S,
        snoutW: 0.145 * S,
        snoutH: 0.135 * S,
        snoutDrop: 0.024 * S,
        browRidge: 0.14,
        cheekboneFlare: 0.16
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matCoat, {
        scale: S, name: 'saber_neck', zNeck: L.halfL * 0.82,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.195 * S, rMid: 0.165 * S, rTip: 0.125 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });

    // Dorsal mane ridge & ventral throat ruff along neck bones[0..1]
    for (let i = 0; i < 4; i++) {
        const u = 0.20 + i * 0.18;
        const infoTop = neckRes.evalNeckAt(u, 0.018 * S);
        const tuftGeo = makeSmoothBlob((0.068 - i * 0.006) * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.25, scaleY: 0.85, scaleZ: 1.45, seed: 31 + i });
        const tuft = makeMesh(`saber_mane_tuft_${i}`, tuftGeo, matMane);
        tuft.position.set(...infoTop.localPos);
        tuft.rotation.x = -0.35;
        infoTop.bone.add(tuft);
        tuftGeo.dispose();

        if (i < 3) {
            const infoThroat = neckRes.evalNeckSurfaceAt(u + 0.04, Math.PI, 0.008 * S);
            const ruffGeo = makeSmoothBlob((0.078 - i * 0.008) * S, { wSeg: 8, hSeg: 6, amp: 0.07, scaleX: 1.45, scaleY: 0.72, scaleZ: 1.35, seed: 51 + i });
            const ruff = makeMesh(`saber_throat_ruff_${i}`, ruffGeo, matMane);
            ruff.position.set(...infoThroat.localPos);
            ruff.rotation.x = infoThroat.rotX;
            infoThroat.bone.add(ruff);
            ruffGeo.dispose();
        }
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 32], y: [-45, 45], z: [-22, 22] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.16, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('saber_head', makeCreatureHeadLoft(headSpec), matCoat));
    headOffset.add(headMesh);

    const facial = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matCoat, primary: matCoat, trim: matStripe, horn: matIvory, nostril: matStripe, teeth: matIvory
    }, {
        faceHost: headOffset, archetypeRole: 'feline', irisColor: pal.iris, pupilShape: 'slit',
        hasArticulatedJaw: true, jawOpenRatio: 0.12, fangPairs: 2
    });

    // Signature curved sabertooth upper canines (embedded in upper maxilla)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const rootPt = evalCreatureHeadPoint(headSpec, 0.74, sgn * 108, -0.008 * S);
        const fangPts = [
            [0, 0.018 * S, 0],
            [sgn * 0.004 * S, -L.fangLen * 0.34, 0.012 * S],
            [sgn * 0.002 * S, -L.fangLen * 0.72, -0.004 * S],
            [0, -L.fangLen, -0.026 * S]
        ];
        const fangGeo = makeTaperedTube(fangPts, [0.022 * S, 0.018 * S, 0.010 * S, 0.0025 * S], 10, 8, {
            profile: 'd_trim', aspect: 1.45, normalHint: [0, 0, 1]
        });
        const fang = markNamedPart(makeMesh(`saber_fang_${side}`, fangGeo, matIvory));
        fang.position.set(...rootPt);
        headOffset.add(fang);
        fangGeo.dispose();

        // Cheek fur ruffs framing the predator face
        const ckPt = evalCreatureHeadPoint(headSpec, 0.36, sgn * 88, -0.012 * S);
        const ckGeo = makeSmoothBlob(0.068 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 0.75, scaleY: 0.92, scaleZ: 1.38, seed: 70 + (sgn > 0 ? 1 : 2) });
        const ckMesh = makeMesh(`saber_cheek_ruff_${side}`, ckGeo, matMane);
        ckMesh.position.set(...ckPt);
        ckMesh.rotation.set(-0.18, sgn * 0.32, sgn * -0.22);
        headOffset.add(ckMesh);
        ckGeo.dispose();

        // Articulated feline ears
        const earPt = evalCreatureHeadPoint(headSpec, 0.24, sgn * 44, -0.014 * S);
        const earPivot = markNamedPart(makeBonePivot(`ear_${side}_pivot`, headOffset, earPt, {
            role: 'ear_twitch', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-22, 24], z: [-25, 25] }
        }));
        const earGeo = makeRoundedBox(0.068 * S, 0.095 * S, 0.026 * S, 0.011 * S, 1, 2.3, 0.55);
        const earMesh = makeMesh(`saber_ear_${side}`, earGeo, matCoat);
        earMesh.position.set(sgn * 0.012 * S, 0.042 * S, -0.006 * S);
        earMesh.rotation.set(-0.18, sgn * 0.28, sgn * -0.34);
        earPivot.add(earMesh);
        earGeo.dispose();

        const earTipGeo = makeRoundedBox(0.042 * S, 0.056 * S, 0.014 * S, 0.006 * S, 1, 2.2, 0.55);
        const earTip = makeMesh(`saber_ear_inner_${side}`, earTipGeo, matStripe);
        earTip.position.set(sgn * 0.012 * S, 0.038 * S, 0.006 * S);
        earTip.rotation.set(-0.18, sgn * 0.28, sgn * -0.34);
        earPivot.add(earTip);
        earTipGeo.dispose();
    }

    // Hero Asymmetry #1: Battle-scarred brow claw-mark band on left temple
    const scarPt = evalCreatureHeadPoint(headSpec, 0.48, 34, 0.004 * S);
    const scarGeo = makeRoundedBox(0.016 * S, 0.052 * S, 0.012 * S, 0.004 * S, 1, 2.2);
    const scar = makeMesh('saber_brow_scar_l', scarGeo, matCloth);
    scar.position.set(...scarPt);
    scar.rotation.set(0.22, 0.45, -0.35);
    headOffset.add(scar);
    scarGeo.dispose();

    // Chamfron head armor & runic brow gem
    if (armorTier >= 2) {
        headOffset.add(markNamedPart(makeMesh('saber_chamfron', makeConformedHeadArmor(headSpec, {
            tStart: 0.16, tEnd: 0.76, clearance: 0.012 * S, spanAngleDeg: 70, thickness: 0.014 * S, crestHeight: 0.016 * S
        }), matArmor)));
    }
    const browGemPt = evalCreatureHeadPoint(headSpec, 0.42, 0, (armorTier >= 2 ? 0.048 : 0.012) * S);
    const browGemGeo = makeRoundedBox(0.034 * S, 0.042 * S, 0.022 * S, 0.009 * S, 1, 2.4);
    const browGem = makeMesh('saber_brow_gem', browGemGeo, matGem);
    browGem.position.set(...browGemPt);
    browGem.rotation.x = -0.35;
    headOffset.add(browGem);
    browGemGeo.dispose();

    // Quadruped digitigrade feline legs obeying +X sign law
    const deg = Math.PI / 180;
    let frontLegLen = 0;
    let rearLegLen = 0;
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
        const totalDrop = (L.hipY + originY - 0.055 * S) / Math.max(0.6, cosSum);
        if (isFront) frontLegLen = totalDrop;
        else rearLegLen = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: (isFront ? 0.125 : 0.132) * S,
                rJoint: 0.082 * S,
                rEnd: 0.064 * S,
                chubbyFlare: 0.22,
                profile: 'anatomical_leg',
                isLeg: true,
                origin: [sgn * (sLeg.rx * 0.70), originY, zPos],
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
                primary: matCoat, claw: matIvory, pad: matStripe
            }, { scale: S * 1.16 });
            paw.position.set(...leg.footLocalPos);
            paw.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(paw);

            if (armorTier >= 3) {
                const greaveGeo = makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.16, yEndFrac: 0.84,
                    clearance: 0.010 * S, flareTop: 0.012 * S, flareBot: 0.006 * S, radialSeg: 10
                });
                const greave = makeMesh(`saber_greave_${prefix}${side}`, greaveGeo, matArmor);
                leg.lowerAttachFrame.add(greave);
                greaveGeo.dispose();
            }
        }
    }

    // Muscular expressive feline tail (3 bones)
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matCoat, {
        scale: S, style: 'terrestrial', name: 'saber_tail',
        points: [[0, 0, 0], [0, -0.08 * S, -0.22 * S], [0, -0.02 * S, -0.46 * S], [0, 0.10 * S, -0.66 * S]],
        radii: [0.062 * S, 0.052 * S, 0.044 * S, 0.036 * S],
        boneCount: 3, bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-26, 32], y: [-38, 38] } });
    }
    const tailTipGeo = makeSmoothBlob(0.054 * S, { wSeg: 8, hSeg: 6, amp: 0.06, scaleX: 0.9, scaleY: 0.9, scaleZ: 1.55, seed: 89 });
    const tailTip = makeMesh('saber_tail_tip', tailTipGeo, matStripe);
    tailTip.position.set(0, 0, 0);
    tailRes.tipBone.add(tailTip);
    tailTipGeo.dispose();

    // Saddle, harness, war barding & asymmetric expedition gear (strict seat clearance |z - saddleZ| <= 0.14*S)
    if (armorTier >= 1) {
        bodyPivot.add(markNamedPart(makeMesh('saber_saddle_blanket', makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.30 * S, L.saddleZ + 0.28 * S, {
            thickness: 0.014 * S, clearance: 0.008 * S, spanAngleDeg: 118
        }), matCloth)));

        bodyPivot.add(markNamedPart(makeMesh('saber_saddle_tree', makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.23 * S, L.saddleZ + 0.21 * S, {
            thickness: 0.024 * S, clearance: 0.024 * S, spanAngleDeg: 90
        }), matLeather)));

        // Sculpted front pommel & rear cantle strictly outside seat clearance band
        const pomPt = torsoSpec.evalSurfaceAt(L.saddleZ + 0.20 * S, 0, 0.042 * S);
        const pomGeo = makeRoundedBox(0.24 * S, 0.095 * S, 0.075 * S, 0.022 * S, 2, 2.4, 0.82);
        const pommel = makeMesh('saber_saddle_pommel', pomGeo, matLeather);
        pommel.position.set(...pomPt);
        pommel.rotation.x = 0.22;
        bodyPivot.add(pommel);
        pomGeo.dispose();

        const cantlePt = torsoSpec.evalSurfaceAt(L.saddleZ - 0.21 * S, 0, 0.046 * S);
        const cantleGeo = makeRoundedBox(0.28 * S, 0.105 * S, 0.072 * S, 0.024 * S, 2, 2.4, 1.08);
        const cantle = makeMesh('saber_saddle_cantle', cantleGeo, matLeather);
        cantle.position.set(...cantlePt);
        cantle.rotation.x = -0.26;
        bodyPivot.add(cantle);
        cantleGeo.dispose();

        // Belly cinch girth strap
        const girthPts = [];
        for (let k = 0; k <= 12; k++) {
            const ang = Math.PI * (0.42 + (k / 12) * 1.16);
            girthPts.push(torsoSpec.evalSurfaceAt(L.saddleZ + 0.04 * S, ang, 0.010 * S));
        }
        const girthGeo = makeTaperedTube(girthPts, 0.018 * S, 16, 6, { profile: 'strap', aspect: 2.2, normalHint: [0, 0, 1] });
        bodyPivot.add(makeMesh('saber_girth_strap', girthGeo, matLeather));
        girthGeo.dispose();

        // Hero Asymmetry #2: Conformed rolled expedition bedroll on right rear flank
        buildSaddleBedroll('saber_bedroll_r', torsoSpec, { cloth: matCloth, strap: matLeather, buckle: matBrass }, {
            scale: S, zCenter: L.saddleZ - 0.25 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });
    }

    if (armorTier >= 2) {
        // Asymmetric leather saddlebag on left rear flank with clan emblem decal
        const bagFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.22 * S, Math.PI * 0.44, 0.038 * S);
        const bagGeo = makeRoundedBox(0.088 * S, 0.19 * S, 0.22 * S, 0.022 * S, 2, 2.3);
        const bagMesh = markNamedPart(makeMesh('saber_saddlebag_l', bagGeo, matLeather));
        bagMesh.position.set(...bagFrame.pos);
        bagMesh.rotation.set(0.06, 0, -0.18);
        bodyPivot.add(bagMesh);
        bagGeo.dispose();

        const claspGeo = makeRoundedBox(0.020 * S, 0.046 * S, 0.036 * S, 0.006 * S, 1, 2.2);
        const clasp = makeMesh('saber_bag_clasp_l', claspGeo, matBrass);
        clasp.position.set(0.046 * S, 0.018 * S, 0);
        bagMesh.add(clasp);
        claspGeo.dispose();

        mountSurfaceDecal('saber_bag_emblem_l', bagMesh, matClanDecal, [0.11 * S, 0.11 * S], {
            face: '+x', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, -0.02 * S]
        });

        // Pectoral chest armor plate + glowing runic core gem
        const chestPt = torsoSpec.evalSurfaceAt(L.halfL * 0.78, Math.PI, 0.016 * S);
        const pectGeo = makeCurvedPatch(0.28 * S, 0.20 * S, 0.018 * S, 2.2, 1.4, { segX: 8, segY: 4, oval: 0.5 });
        const pect = markNamedPart(makeMesh('saber_pectoral_plate', pectGeo, matArmor));
        pect.position.set(chestPt[0], chestPt[1] + 0.08 * S, L.halfL * 0.86);
        pect.rotation.x = 0.34;
        bodyPivot.add(pect);
        pectGeo.dispose();

        const chestGemGeo = makeRoundedBox(0.044 * S, 0.056 * S, 0.026 * S, 0.010 * S, 1, 2.4);
        const chestGem = makeMesh('saber_chest_gem', chestGemGeo, matGem);
        chestGem.position.set(0, 0.01 * S, 0.016 * S);
        pect.add(chestGem);
        chestGemGeo.dispose();

        // Conformed shoulder barding pauldrons
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const shFrame = torsoSpec.evalSurfaceFrameAt(L.frontZ + 0.02 * S, sgn * Math.PI * 0.42, 0.022 * S);
            const shGeo = makeCurvedPatch(0.24 * S, 0.22 * S, 0.016 * S, 1.8, 1.2, { segX: 6, segY: 4, oval: 0.42 });
            const shMesh = makeMesh(`saber_shoulder_barding_${side}`, shGeo, matArmor);
            shMesh.position.set(...shFrame.pos);
            shMesh.rotation.set(0.08, sgn * Math.PI * 0.5, sgn * -0.14);
            bodyPivot.add(shMesh);
            shGeo.dispose();

            // Brass bridle cheek rings on headOffset
            const bitGeo = makeLatheProfile([[0, -0.012 * S], [0.024 * S, -0.010 * S], [0.028 * S, 0], [0.024 * S, 0.010 * S], [0, 0.012 * S]], 10);
            const bitRing = makeMesh(`saber_bridle_ring_${side}`, bitGeo, matBrass);
            bitRing.position.set(sgn * 0.082 * S, -0.036 * S, L.headLen * 0.58);
            bitRing.rotation.z = Math.PI * 0.5;
            headOffset.add(bitRing);
            bitGeo.dispose();
        }
    }

    if (armorTier >= 3) {
        // Heavy rear croup barding plates & armored pommel crest
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const crFrame = torsoSpec.evalSurfaceFrameAt(L.rearZ - 0.02 * S, sgn * Math.PI * 0.38, 0.022 * S);
            const crGeo = makeCurvedPatch(0.26 * S, 0.22 * S, 0.018 * S, 1.9, 1.3, { segX: 6, segY: 4, oval: 0.45 });
            const crMesh = makeMesh(`saber_croup_barding_${side}`, crGeo, matArmor);
            crMesh.position.set(...crFrame.pos);
            crMesh.rotation.set(-0.08, sgn * Math.PI * 0.5, sgn * -0.16);
            bodyPivot.add(crMesh);
            crGeo.dispose();

            const studGeo = makeRoundedBox(0.028 * S, 0.028 * S, 0.018 * S, 0.008 * S, 1, 2.3);
            const stud = makeMesh(`saber_croup_stud_${side}`, studGeo, matBrass);
            stud.position.set(0, 0.02 * S, 0.014 * S);
            crMesh.add(stud);
            studGeo.dispose();
        }
        const crestPt = torsoSpec.evalSurfaceAt(L.saddleZ + 0.21 * S, 0, 0.105 * S);
        const crestGeo = makeRoundedBox(0.16 * S, 0.068 * S, 0.042 * S, 0.012 * S, 1, 2.3, 0.72);
        const crest = makeMesh('saber_pommel_crest', crestGeo, matBrass);
        crest.position.set(...crestPt);
        crest.rotation.x = 0.24;
        bodyPivot.add(crest);
        crestGeo.dispose();
    }

    // Mandatory mounts_riding sockets & swinging stirrups
    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, (armorTier >= 1 ? 0.052 : 0.024) * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });

    const stirrupDrop = 0.34 * S;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stPivot = markNamedPart(mountPivotAtLocal(`stirrup_${side}_pivot`, bodyPivot, [sgn * (sMid.rx + 0.022 * S), sMid.cy + 0.05 * S, L.saddleZ + 0.06 * S], {
            role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 35], z: [-15, 25] }
        }));
        const strapGeo = makeRoundedBox(0.016 * S, stirrupDrop * 0.78, 0.032 * S, 0.005 * S, 1, 2.2);
        const strap = makeMesh(`stirrup_strap_${side}`, strapGeo, matLeather);
        strap.position.set(0, -stirrupDrop * 0.39, 0);
        stPivot.add(strap);
        strapGeo.dispose();

        const ironGeo = makeRoundedBox(0.026 * S, 0.095 * S, 0.095 * S, 0.010 * S, 1, 2.5);
        const iron = makeMesh(`stirrup_iron_${side}`, ironGeo, armorTier >= 1 ? matBrass : matLeather);
        iron.position.set(0, -stirrupDrop * 0.88, 0);
        stPivot.add(iron);
        ironGeo.dispose();

        addSocket(`stirrup_${side}`, stPivot, [0, -stirrupDrop, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });
        addSocket(`bridle_${side}`, headOffset, [sgn * 0.086 * S, -0.036 * S, L.headLen * 0.58], [0, 0, 0], { accepts: ['reins_anchor'] });
    }

    if (armorTier >= 2) {
        const sbPos = torsoSpec.evalSurfaceAt(L.saddleZ - 0.22 * S, Math.PI * 0.44, 0.09 * S);
        addSocket('saddlebag_l', bodyPivot, sbPos, [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    }
    addSocket('head_top', headOffset, [0, 0.15 * S, 0.04 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', (facial && facial.jawHost) || headOffset, [0, -0.04 * S, L.headLen * 0.76], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(animGroup, { name: 'col_saber_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_saber_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });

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
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4)),
            riderPelvisPitchDeg: 0,
            stirrupDropY: Number(stirrupDrop.toFixed(4))
        }
    });
}