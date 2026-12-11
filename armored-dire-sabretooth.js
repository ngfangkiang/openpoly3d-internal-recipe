// Asset: armored_dire_sabretooth | Pack: mounts_riding | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (quadruped_mount) | Rig: quadruped_creature
export const meta = {
    id: 'armored_dire_sabretooth',
    name: 'Armored Dire Sabretooth',
    pack: 'mounts_riding',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets'],
    sceneTags: ['mount', 'sabretooth', 'feline', 'armored', 'fantasy', 'quadruped'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'frost_tundra', options: ['frost_tundra', 'obsidian_warlord', 'golden_savanna'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.56, min: 1.38, max: 1.74, step: 0.06 },
        fangScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.05 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Frost Dire Mount',
            values: { colorway: 'frost_tundra', accentColor: '', bodyLength: 1.56, fangScale: 1.0, armorTier: 2, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Wild Young Sabre',
            values: { colorway: 'golden_savanna', accentColor: '', bodyLength: 1.38, fangScale: 0.85, armorTier: 0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Warlord Heavy Barding',
            values: { colorway: 'obsidian_warlord', accentColor: '#FF9E2C', bodyLength: 1.74, fangScale: 1.30, armorTier: 3, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Runed Night Stalker',
            values: { colorway: 'obsidian_warlord', accentColor: '#00E5FF', bodyLength: 1.58, fangScale: 1.15, armorTier: 2, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Savanna Scout Mount',
            values: { colorway: 'golden_savanna', accentColor: '#FF3B6B', bodyLength: 1.62, fangScale: 1.10, armorTier: 1, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['frost_barbarian_rider', 'runed_battle_axe', 'nordic_war_banner', 'ironbound_supply_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        makeRoundedBox, makeLatheProfile, makeSmoothBlob, makeTaperedTube, makeCurvedPatch,
        makeCanvasDecal, mountSurfaceDecal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail,
        makeConformedHeadArmor, makeConformedSaddlePad, buildSaddleBedroll,
        makeSkinnedLimb, makeConformedLimbCuff, makeSculptedPawOrHoof, blendSeamNormals,
        registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['frost_tundra', 'obsidian_warlord', 'golden_savanna'], 'frost_tundra');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.38, 1.74, 1.56);
    const fangScale = clamp(options.fangScale, 0.75, 1.35, 1.0);
    const armorTier = clampInt(options.armorTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, fangScale, armorTier, nightMode, scale: S });

    const PALETTES = {
        frost_tundra: {
            coat: '#DCE3EC', stripe: '#697689', belly: '#F4F0E8', mane: '#C8D2DE',
            leather: '#4F3524', armor: '#8FA0B2', trim: '#D4A24C', cloth: '#2F5D8A',
            fang: '#F4ECD8', eye: '#48D6FF', gem: '#00E5FF'
        },
        obsidian_warlord: {
            coat: '#2E323C', stripe: '#1A1D24', belly: '#4E5360', mane: '#252933',
            leather: '#3A241B', armor: '#5A6370', trim: '#D99B38', cloth: '#A62B38',
            fang: '#EFE6D2', eye: '#FF9E2C', gem: '#FF6B2B'
        },
        golden_savanna: {
            coat: '#C98C47', stripe: '#6E4120', belly: '#F2DEC0', mane: '#9D622D',
            leather: '#5A3A22', armor: '#B8C4D0', trim: '#D4A24C', cloth: '#2E6F40',
            fang: '#F6EEDC', eye: '#FFB830', gem: '#FF9E2C'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.frost_tundra;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.33 * S,
        chestRy: 0.34 * S,
        hipY: 0.86 * S,
        frontZ: bodyLength * 0.31 * S,
        rearZ: -bodyLength * 0.31 * S,
        saddleZ: -0.02 * S,
        headLen: 0.44 * S,
        craniumW: 0.26 * S,
        craniumH: 0.24 * S,
        snoutW: 0.16 * S,
        snoutH: 0.135 * S,
        neckH: 0.28 * S,
        neckFwd: 0.36 * S,
        fangLen: 0.155 * fangScale * S,
        rFang: 0.024 * fangScale * S,
        rBrowGem: 0.022 * S,
        rRivet: 0.011 * S,
        stirrupDrop: 0.34 * S
    });

    const matCoat = makeMat('mat_sabre_coat', 'organic_skin', { color: pal.coat, roughness: 0.62, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matStripe = makeMat('mat_sabre_stripe', 'organic_skin', { color: pal.stripe, roughness: 0.72, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matBelly = makeMat('mat_sabre_belly', 'organic_skin', { color: pal.belly, roughness: 0.76, metalness: 0.01, microKind: 'cloth_fold' });
    const matMane = makeMat('mat_sabre_mane', 'cloth_accent', { color: pal.mane, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_sabre_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matCloth = makeMat('mat_sabre_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold' });
    const matArmor = makeMat('mat_sabre_armor', 'metal_hardware', { color: pal.armor, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, microKind: 'metal' });
    const matTrim = makeMat('mat_sabre_trim', 'metal_hardware', { color: pal.trim, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88 });
    const matFang = makeMat('mat_sabre_fang', 'organic_skin', { color: pal.fang, roughness: 0.34, metalness: 0.04, microKind: 'horn_bone' });
    const matGem = makeMat('mat_sabre_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.4 : 0.22,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.22,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.4, nightUseAccent: true
    });

    const crestDecalMat = makeCanvasDecal('mat_sabre_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = pal.cloth;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.trim;
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.fang;
        for (const sgn of [-1, 1]) {
            ctx.beginPath();
            ctx.moveTo(cx + sgn * w * 0.16, cy - h * 0.20);
            ctx.lineTo(cx + sgn * w * 0.06, cy - h * 0.20);
            ctx.lineTo(cx + sgn * w * 0.11, cy + h * 0.24);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.moveTo(cx, cy - h * 0.28);
        ctx.lineTo(cx + w * 0.07, cy - h * 0.14);
        ctx.lineTo(cx, cy - h * 0.02);
        ctx.lineTo(cx - w * 0.07, cy - h * 0.14);
        ctx.closePath();
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.38, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.frost_tundra;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_sabre_coat) matByName.mat_sabre_coat.color.set(p.coat);
        if (matByName.mat_sabre_stripe) matByName.mat_sabre_stripe.color.set(p.stripe);
        if (matByName.mat_sabre_belly) matByName.mat_sabre_belly.color.set(p.belly);
        if (matByName.mat_sabre_mane) matByName.mat_sabre_mane.color.set(p.mane);
        if (matByName.mat_sabre_leather) matByName.mat_sabre_leather.color.set(p.leather);
        if (matByName.mat_sabre_cloth) matByName.mat_sabre_cloth.color.set(p.cloth);
        if (matByName.mat_sabre_armor) matByName.mat_sabre_armor.color.set(p.armor);
        if (matByName.mat_sabre_trim) matByName.mat_sabre_trim.color.set(p.trim);
        if (matByName.mat_sabre_fang) matByName.mat_sabre_fang.color.set(p.fang);
        if (matByName.mat_sabre_gem) {
            matByName.mat_sabre_gem.color.set(g);
            setDayEmissive(matByName.mat_sabre_gem, g, 0.22);
            setNightEmissive(matByName.mat_sabre_gem, g, 1.4);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 20], y: [-35, 35], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.80, 0.90, 0.05 * S, {
        proportionMode: 'heroic_steed',
        dorsalRidge: 0.03,
        sternalKeel: 0.14,
        bellyFlat: 0.06,
        muscleProfile: { pectoralBulge: 0.18, ribFluting: 0.08, flankTuck: 0.14, haunchFlare: 0.16 }
    });
    const torsoMesh = markNamedPart(makeMesh('sabre_torso', torsoSpec.makeTorsoGeo(), matCoat));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    // Muscular scapula and haunch masses blended seamlessly onto static body_pivot
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const scapGeo = makeSmoothBlob(0.16 * S, { wSeg: 10, hSeg: 8, scaleX: 0.72, scaleY: 1.15, scaleZ: 1.05, amp: 0.04, seed: 11 + sgn });
        const scap = makeMesh(`sabre_scapula_${side}`, scapGeo, matCoat);
        scap.position.set(sgn * (sFront.rx * 0.68), sFront.cy + 0.03 * S, L.frontZ + 0.03 * S);
        bodyPivot.add(scap);
        blendSeamNormals(scap, null, torsoMesh, null, 0.05 * S);

        const haunchGeo = makeSmoothBlob(0.17 * S, { wSeg: 10, hSeg: 8, scaleX: 0.74, scaleY: 1.18, scaleZ: 1.12, amp: 0.04, seed: 23 + sgn });
        const haunch = makeMesh(`sabre_haunch_${side}`, haunchGeo, matCoat);
        haunch.position.set(sgn * (sRear.rx * 0.66), sRear.cy - 0.01 * S, L.rearZ - 0.02 * S);
        bodyPivot.add(haunch);
        blendSeamNormals(haunch, null, torsoMesh, null, 0.05 * S);
    }

    // Ventral countershading belly patch strictly within [-0.72*halfL, +0.72*halfL]
    const bellyPatchGeo = makeCurvedPatch(sMid.rx * 1.15, L.halfL * 1.28, 0.014 * S, 1.85 / S, 0.22 / S, { segX: 6, segY: 3, oval: 0.85 });
    const bellyPatch = makeMesh('sabre_belly_patch', bellyPatchGeo, matBelly);
    bellyPatch.position.set(0, sMid.botY + 0.012 * S, 0.02 * S);
    bellyPatch.rotation.set(Math.PI * 0.5, 0, 0);
    bodyPivot.add(bellyPatch);

    // Conformed feline flank stripes on ribs and haunches
    const stripeZs = [L.frontZ - 0.10 * S, L.rearZ + 0.14 * S, L.rearZ - 0.06 * S];
    for (const [idx, zPos] of stripeZs.entries()) {
        const clampedZ = Math.max(-L.halfL * 0.78, Math.min(L.halfL * 0.78, zPos));
        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const frame = torsoSpec.evalSurfaceFrameAt(clampedZ, sgn * 1.18, 0.004 * S);
            const stripeGeo = makeCurvedPatch(0.055 * S, 0.16 * S, 0.012 * S, 1.6 / S, 0.4 / S, { segX: 4, segY: 3, oval: 0.9 });
            const stripe = makeMesh(`sabre_stripe_${idx}_${side}`, stripeGeo, matStripe);
            stripe.position.set(...frame.pos);
            stripe.rotation.set(...frame.rotTransverse);
            stripe.rotateZ(sgn * (0.18 + (rand() - 0.5) * 0.08));
            bodyPivot.add(stripe);
        }
    }

    // Muscular feline neck + thick fur ruff
    const headSpec = {
        headProfile: 'feline',
        headLen: L.headLen,
        craniumW: L.craniumW,
        craniumH: L.craniumH,
        snoutW: L.snoutW,
        snoutH: L.snoutH,
        snoutDrop: 0.025 * S,
        browRidge: 0.12,
        cheekboneFlare: 0.18
    };
    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matCoat, {
        scale: S, name: 'sabre_neck', zNeck: L.halfL * 0.80,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.21 * S, rMid: 0.175 * S, rTip: 0.145 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });

    // Dorsal mane tufts along neck (u in [0.18..0.68], never on tipBone)
    for (const [idx, u] of [0.22, 0.44, 0.66].entries()) {
        const nInfo = neckRes.evalNeckAt(u, 0.010 * S);
        const tuftGeo = makeTaperedTube(
            [[0, -0.015 * S, 0.02 * S], [0, 0.055 * S, -0.03 * S], [0, 0.095 * S, -0.10 * S]],
            [0.055 * S, 0.042 * S, 0.012 * S], 6, 6, { profile: 'ribbon', aspect: 0.65, normalHint: [0, 1, 0] }
        );
        const tuft = makeMesh(`sabre_mane_dorsal_${idx}`, tuftGeo, matMane);
        tuft.position.set(...nInfo.localPos);
        nInfo.bone.add(tuft);
    }

    // Ventral & side fur ruff around throat
    for (const [idx, ang] of [Math.PI, Math.PI * 0.72, -Math.PI * 0.72].entries()) {
        const vInfo = neckRes.evalNeckSurfaceAt(0.38, ang, -0.008 * S);
        const ruffGeo = makeTaperedTube(
            [[0, 0, 0], [0, -0.04 * S, 0.03 * S], [0, -0.11 * S, -0.02 * S]],
            [0.058 * S, 0.045 * S, 0.014 * S], 6, 6, { profile: 'round' }
        );
        const ruff = makeMesh(`sabre_throat_ruff_${idx}`, ruffGeo, matMane);
        ruff.position.set(...vInfo.localPos);
        ruff.rotation.set(vInfo.rotX, 0, 0);
        vInfo.bone.add(ruff);
    }

    // Feline Head, Articulated Jaw, Ears & Iconic Curved Sabre Fangs
    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 32], y: [-45, 45], z: [-18, 18] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.12, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('sabre_head', makeCreatureHeadLoft(headSpec), matCoat));
    headOffset.add(headMesh);

    const faceRes = buildCreatureFacialFeatures(
        headSpec, headMesh, headPivot,
        { skin: matCoat, trim: matStripe, teeth: matFang, nostril: matLeather },
        { faceHost: headOffset, archetypeRole: 'feline', irisColor: pal.eye, pupilShape: 'slit', browFierceness: 0.65, hasArticulatedJaw: true, jawOpenRatio: 0.12, fangPairs: 1 }
    );

    // Iconic twin curved sabretooth upper fangs
    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const fangRoot = evalCreatureHeadPoint(headSpec, 0.72, sgn * 116, -0.014 * S);
        const fangGeo = makeTaperedTube(
            [
                [0, 0.024 * S, 0],
                [sgn * 0.006 * S, -L.fangLen * 0.42, 0.012 * S],
                [sgn * 0.004 * S, -L.fangLen * 0.78, -0.004 * S],
                [0, -L.fangLen, -0.026 * S]
            ],
            [L.rFang, L.rFang * 0.84, L.rFang * 0.52, 0.003 * S],
            10, 8, { profile: 'blade_lock', aspect: 1.45, normalHint: [0, 0, 1] }
        );
        const fang = markNamedPart(makeMesh(`sabre_fang_${side}`, fangGeo, matFang));
        fang.position.set(...fangRoot);
        headOffset.add(fang);

        // Swept feline cheek ruffs
        const cheekPt = evalCreatureHeadPoint(headSpec, 0.34, sgn * 92, -0.012 * S);
        const cheekGeo = makeTaperedTube(
            [[0, 0, 0], [sgn * 0.065 * S, -0.02 * S, -0.04 * S], [sgn * 0.095 * S, -0.065 * S, -0.10 * S]],
            [0.044 * S, 0.032 * S, 0.008 * S], 6, 6, { profile: 'ribbon', aspect: 0.7, normalHint: [0, 1, 0] }
        );
        const cheekRuff = makeMesh(`sabre_cheek_ruff_${side}`, cheekGeo, matMane);
        cheekRuff.position.set(...cheekPt);
        headOffset.add(cheekRuff);

        // Articulated lynx-style ears with hero battle-ring asymmetry on left ear
        const earPt = evalCreatureHeadPoint(headSpec, 0.16, sgn * 42, -0.012 * S);
        const earPivot = makeBonePivot(`ear_${side}_pivot`, headOffset, earPt, {
            role: 'ear_twitch', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-20, 25], z: [-25, 25] }
        });
        const earShellGeo = makeCurvedPatch(0.068 * S, 0.095 * S, 0.016 * S, 4.8 / S, 1.2 / S, { segX: 6, segY: 4, oval: 0.92 });
        const earShell = makeMesh(`sabre_ear_${side}`, earShellGeo, matCoat);
        earShell.position.set(sgn * 0.010 * S, 0.042 * S, -0.004 * S);
        earShell.rotation.set(-0.22, sgn * 0.32, -sgn * 0.24);
        earPivot.add(earShell);

        const earTipGeo = makeSmoothBlob(0.018 * S, { wSeg: 6, hSeg: 5, scaleX: 0.65, scaleY: 1.5, scaleZ: 0.65 });
        const earTip = makeMesh(`sabre_ear_tuft_${side}`, earTipGeo, matStripe);
        earTip.position.set(sgn * 0.022 * S, 0.088 * S, -0.014 * S);
        earPivot.add(earTip);

        if (side === 'l') {
            const ringGeo = makeLatheProfile([[0.014 * S, -0.005 * S], [0.020 * S, -0.005 * S], [0.020 * S, 0.005 * S], [0.014 * S, 0.005 * S]], 10);
            const earRing = makeMesh('sabre_hero_ear_ring_l', ringGeo, matTrim);
            earRing.position.set(0.036 * S, 0.052 * S, 0.002 * S);
            earRing.rotation.set(0, 0.4, Math.PI * 0.35);
            earPivot.add(earRing);
        }
    }

    // Conformed Steel Chamfron & Brow Rune Gem
    const browGemGeo = makeSmoothBlob(L.rBrowGem, { wSeg: 8, hSeg: 6, scaleX: 0.85, scaleY: 1.25, scaleZ: 0.65 });
    const browGem = makeMesh('sabre_brow_gem', browGemGeo, matGem);
    if (armorTier >= 2) {
        headOffset.add(markNamedPart(makeMesh('sabre_chamfron', makeConformedHeadArmor(headSpec, {
            tStart: 0.14, tEnd: 0.78, spanAngleDeg: 70, thickness: 0.016 * S, clearance: 0.012 * S, crestHeight: 0.014 * S
        }), matArmor)));
        const gemPt = evalCreatureHeadPoint(headSpec, 0.34, 0, 0.046 * S);
        browGem.position.set(...gemPt);
        const bezelGeo = makeRoundedBox(L.rBrowGem * 2.4, L.rBrowGem * 2.9, 0.018 * S, 0.006 * S, 1, 2.4);
        const bezel = makeMesh('sabre_brow_bezel', bezelGeo, matTrim);
        bezel.position.set(gemPt[0], gemPt[1] - 0.004 * S, gemPt[2] - 0.004 * S);
        bezel.rotation.set(-0.35, 0, 0);
        headOffset.add(bezel);
    } else {
        const gemPt = evalCreatureHeadPoint(headSpec, 0.32, 0, 0.010 * S);
        browGem.position.set(...gemPt);
    }
    headOffset.add(browGem);

    // 4 Digitigrade Feline Legs (Front +X/-X/+X, Rear -X/+X/-X, flat y=0 planting)
    const deg = Math.PI / 180;
    const legDrops = { f: L.hipY, r: L.hipY };
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 10 : -20;
        const lowerX = isFront ? -14 : 40;
        const ankleX = isFront ? 4 : -20;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - 0.055 * S) / Math.max(0.6, cosSum);
        legDrops[prefix] = totalDrop;

        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: (isFront ? 0.125 : 0.132) * S,
                chubbyFlare: 0.22,
                rJoint: 0.082 * S,
                rEnd: 0.064 * S,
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
                primary: matCoat, claw: matFang, pad: matLeather
            }, { scale: S * 1.12 });
            paw.position.set(...leg.footLocalPos);
            paw.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(paw);

            if ((isFront && armorTier >= 2) || (!isFront && armorTier >= 3)) {
                const greaveGeo = makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.12, yEndFrac: 0.82,
                    clearance: 0.012 * S, flareTop: 0.012 * S, flareBot: 0.008 * S, radialSeg: 10
                });
                const greave = makeMesh(`sabre_greave_${prefix}${side}`, greaveGeo, matArmor);
                leg.lowerAttachFrame.add(greave);

                const rondelGeo = makeLatheProfile([[0, -0.008 * S], [0.036 * S, -0.008 * S], [0.032 * S, 0.008 * S], [0, 0.012 * S]], 10);
                const rondel = makeMesh(`sabre_rondel_${prefix}${side}`, rondelGeo, matTrim);
                rondel.position.set(sgn * 0.082 * S, -0.03 * S, 0.02 * S);
                rondel.rotation.set(0, 0, -sgn * Math.PI * 0.5);
                leg.lowerAttachFrame.add(rondel);
            }
        }
    }

    // Muscular Feline Tail with Tip Tuft & Optional Armor Ring
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matCoat, {
        scale: S, style: 'terrestrial', name: 'sabre_tail',
        zAttach: -L.halfL * 0.80,
        points: [
            [0, 0, 0],
            [0, -0.10 * S, -0.22 * S],
            [0, -0.14 * S, -0.44 * S],
            [0, -0.04 * S, -0.60 * S]
        ],
        radii: [0.062 * S, 0.052 * S, 0.044 * S, 0.032 * S],
        boneCount: 3, bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-35, 35] } });
    }
    const tailTuft = makeMesh('sabre_tail_tuft', makeSmoothBlob(0.044 * S, { wSeg: 8, hSeg: 6, scaleX: 0.85, scaleY: 0.9, scaleZ: 1.55 }), matStripe);
    tailRes.tipBone.add(tailTuft);
    if (armorTier >= 2 && tailRes.bones.length >= 2) {
        const tailBandGeo = makeLatheProfile([[0.046 * S, -0.014 * S], [0.054 * S, -0.014 * S], [0.054 * S, 0.014 * S], [0.046 * S, 0.014 * S]], 10);
        const tailBand = makeMesh('sabre_tail_band', tailBandGeo, matTrim);
        tailBand.rotation.set(Math.PI * 0.5, 0, 0);
        tailRes.bones[1].add(tailBand);
    }

    // Tier 1+: War-Saddle, Blanket, Girth Strap, Bridle & Asymmetric Flank Gear
    if (armorTier >= 1) {
        bodyPivot.add(markNamedPart(makeMesh('sabre_saddle_blanket', makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.26 * S, L.saddleZ + 0.24 * S, {
            spanAngleDeg: 112, thickness: 0.020 * S, clearance: 0.008 * S
        }), matCloth)));
        bodyPivot.add(markNamedPart(makeMesh('sabre_saddle_seat', makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.20 * S, L.saddleZ + 0.18 * S, {
            spanAngleDeg: 78, thickness: 0.022 * S, clearance: 0.028 * S
        }), matLeather)));

        // Pommel (+0.18*S) & Cantle (-0.20*S) strictly outside |z - saddleZ| <= 0.14*S seat clearance
        const pommelPt = torsoSpec.evalSurfaceAt(L.saddleZ + 0.19 * S, 0, 0.056 * S);
        const pommel = makeMesh('sabre_saddle_pommel', makeRoundedBox(0.24 * S, 0.085 * S, 0.065 * S, 0.018 * S, 2, 2.3), matLeather);
        pommel.position.set(0, pommelPt[1], pommelPt[2]);
        pommel.rotation.set(0.22, 0, 0);
        bodyPivot.add(pommel);

        const cantlePt = torsoSpec.evalSurfaceAt(L.saddleZ - 0.21 * S, 0, 0.064 * S);
        const cantle = makeMesh('sabre_saddle_cantle', makeRoundedBox(0.28 * S, 0.105 * S, 0.068 * S, 0.020 * S, 2, 2.3), matLeather);
        cantle.position.set(0, cantlePt[1], cantlePt[2]);
        cantle.rotation.set(-0.28, 0, 0);
        bodyPivot.add(cantle);

        // Conformed girth cinch strap under torso
        const girthPts = [];
        for (let i = 0; i <= 10; i++) {
            const ang = (Math.PI * 0.45) + (i / 10) * (Math.PI * 1.10);
            girthPts.push(torsoSpec.evalSurfaceAt(L.saddleZ + 0.02 * S, ang, 0.010 * S));
        }
        bodyPivot.add(makeMesh('sabre_girth_strap', makeTaperedTube(girthPts, 0.016 * S, 12, 6, { profile: 'strap', aspect: 1.8 }), matLeather));

        // Hero Asymmetry #2: Rolled expedition bedroll on right flank + war-satchel on left flank
        buildSaddleBedroll('sabre_bedroll_r', torsoSpec, { cloth: matCloth, strap: matLeather, buckle: matTrim }, {
            scale: S, zCenter: L.saddleZ - 0.26 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });
        const pouchFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.24 * S, -1.12, 0.024 * S);
        const pouch = makeMesh('sabre_satchel_l', makeRoundedBox(0.095 * S, 0.16 * S, 0.19 * S, 0.022 * S, 2, 2.4), matLeather);
        pouch.position.set(...pouchFrame.pos);
        pouch.rotation.set(...pouchFrame.rotLongitudinal);
        bodyPivot.add(pouch);
        const clasp = makeMesh('sabre_satchel_clasp_l', makeRoundedBox(0.024 * S, 0.042 * S, 0.042 * S, 0.006 * S, 1, 2.4), matTrim);
        clasp.position.set(pouchFrame.pos[0] + pouchFrame.normal[0] * 0.048 * S, pouchFrame.pos[1] + pouchFrame.normal[1] * 0.048 * S, pouchFrame.pos[2] + pouchFrame.normal[2] * 0.048 * S);
        clasp.rotation.set(...pouchFrame.rotLongitudinal);
        bodyPivot.add(clasp);

        // Bridle rings on headOffset
        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const bitPt = evalCreatureHeadPoint(headSpec, 0.72, sgn * 102, 0.012 * S);
            const bitRing = makeMesh(`sabre_bridle_ring_${side}`, makeLatheProfile([[0.018 * S, -0.005 * S], [0.026 * S, -0.005 * S], [0.026 * S, 0.005 * S], [0.018 * S, 0.005 * S]], 10), matTrim);
            bitRing.position.set(...bitPt);
            bitRing.rotation.set(0, 0, Math.PI * 0.5);
            headOffset.add(bitRing);
        }
    }

    // Tier 2+: Chest Peytral Barding, Heraldic Crest Decal & Shoulder Pauldron Plates
    if (armorTier >= 2) {
        const chestFrame = torsoSpec.evalSurfaceFrameAt(L.halfL * 0.78, Math.PI * 0.78, 0.012 * S);
        const peytral = markNamedPart(makeMesh('sabre_chest_peytral', makeCurvedPatch(L.chestRx * 1.38, 0.24 * S, 0.022 * S, 1.9 / S, 0.9 / S, { segX: 8, segY: 4, oval: 0.82 }), matArmor));
        peytral.position.set(0, sFront.cy - 0.06 * S, L.halfL * 0.92);
        peytral.rotation.set(0.32, 0, 0);
        bodyPivot.add(peytral);

        // Circular chest boss medallion hosting circular 256px crest decal
        const bossGeo = makeLatheProfile([[0, -0.016 * S], [0.088 * S, -0.016 * S], [0.082 * S, 0.014 * S], [0, 0.016 * S]], 16);
        const boss = makeMesh('sabre_chest_medallion', bossGeo, matTrim);
        boss.position.set(0, sFront.cy - 0.055 * S, L.halfL * 0.955);
        boss.rotation.set(Math.PI * 0.5 + 0.32, 0, 0);
        bodyPivot.add(boss);
        mountSurfaceDecal('sabre_chest_crest_decal', boss, crestDecalMat, [0.135 * S, 0.135 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045, parent: boss
        });

        // Sculpted left & right shoulder barding plates with brass rivets
        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const pFrame = torsoSpec.evalSurfaceFrameAt(L.frontZ + 0.02 * S, sgn * 1.06, 0.014 * S);
            const pauldron = markNamedPart(makeMesh(`sabre_pauldron_${side}`, makeCurvedPatch(0.24 * S, 0.26 * S, 0.022 * S, 1.5 / S, 1.1 / S, { segX: 6, segY: 4, oval: 0.88 }), matArmor));
            pauldron.position.set(...pFrame.pos);
            pauldron.rotation.set(...pFrame.rotLongitudinal);
            bodyPivot.add(pauldron);

            for (const dz of [-0.06 * S, 0.06 * S]) {
                const rFrame = torsoSpec.evalSurfaceFrameAt(L.frontZ + 0.02 * S + dz, sgn * 1.04, 0.028 * S);
                const rivet = makeMesh(`sabre_pauldron_rivet_${side}_${dz > 0 ? 'f' : 'r'}`, makeSmoothBlob(L.rRivet, { wSeg: 6, hSeg: 5 }), matTrim);
                rivet.position.set(...rFrame.pos);
                bodyPivot.add(rivet);
            }
        }
        // Keep chestFrame reference live for clean layout alignment
        const collarStrap = makeMesh('sabre_peytral_strap', makeRoundedBox(0.036 * S, 0.024 * S, 0.12 * S, 0.008 * S, 1, 2.2), matLeather);
        collarStrap.position.set(0, chestFrame.pos[1] * 0.1 + sFront.cy - 0.16 * S, L.halfL * 0.80);
        bodyPivot.add(collarStrap);
    }

    // Tier 3: Warlord Heavy Croup Barding, Dorsal Neck Gorget Lames & Croup Rune Gems
    if (armorTier >= 3) {
        bodyPivot.add(markNamedPart(makeMesh('sabre_croup_barding', makeConformedSaddlePad(torsoSpec, L.rearZ - 0.12 * S, L.saddleZ - 0.25 * S, {
            spanAngleDeg: 108, thickness: 0.020 * S, clearance: 0.012 * S
        }), matArmor)));

        for (const [side, sgn] of [['l', 1], ['r', -1]]) {
            const cFrame = torsoSpec.evalSurfaceFrameAt(L.rearZ, sgn * 0.85, 0.034 * S);
            const cGem = makeMesh(`sabre_croup_rune_${side}`, makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, scaleX: 0.75, scaleY: 1.2, scaleZ: 0.75 }), matGem);
            cGem.position.set(...cFrame.pos);
            bodyPivot.add(cGem);
        }

        // Overlapping dorsal neck gorget lames (u = 0.24, 0.48 — strictly off tipBone)
        for (const [idx, u] of [0.24, 0.48].entries()) {
            const nInfo = neckRes.evalNeckAt(u, 0.020 * S);
            const lame = makeMesh(`sabre_neck_lame_${idx}`, makeCurvedPatch(0.24 * S, 0.11 * S, 0.018 * S, 2.6 / S, 0.5 / S, { segX: 6, segY: 3, oval: 0.85 }), matArmor);
            lame.position.set(...nInfo.localPos);
            lame.rotation.set(-0.35, 0, 0);
            nInfo.bone.add(lame);
        }
    }

    // Mandatory Sockets & Swinging Stirrups (mounts_riding contract)
    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, (armorTier >= 1 ? 0.056 : 0.018) * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });

    for (const [side, sgn] of [['l', 1], ['r', -1]]) {
        const stPivot = markNamedPart(mountPivotAtLocal(`stirrup_${side}_pivot`, bodyPivot, [sgn * (sMid.rx + 0.022 * S), sMid.cy + 0.04 * S, L.saddleZ + 0.04 * S], {
            role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 35], z: [-15, 25] }
        }));
        const strap = makeMesh(`stirrup_strap_${side}`, makeRoundedBox(0.022 * S, L.stirrupDrop * 0.72, 0.040 * S, 0.006 * S, 1, 2.2), matLeather);
        strap.position.set(0, -L.stirrupDrop * 0.36, 0);
        stPivot.add(strap);

        const iron = makeMesh(`stirrup_iron_${side}`, makeRoundedBox(0.028 * S, 0.11 * S, 0.095 * S, 0.012 * S, 2, 2.5), matTrim);
        iron.position.set(0, -L.stirrupDrop * 0.86, 0);
        stPivot.add(iron);

        addSocket(`stirrup_${side}`, stPivot, [0, -L.stirrupDrop, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });
        addSocket(`bridle_${side}`, headOffset, [sgn * 0.088 * S, -0.032 * S, L.headLen * 0.70], [0, 0, 0], { accepts: ['reins_anchor'] });
        const bagPt = torsoSpec.evalSurfaceAt(L.saddleZ - 0.24 * S, sgn * 1.15, 0.045 * S);
        addSocket(`saddlebag_${side}`, bodyPivot, bagPt, [0, sgn * Math.PI * 0.5, 0], { accepts: ['prop_small', 'pickup'] });
    }

    const headTopPt = evalCreatureHeadPoint(headSpec, 0.26, 0, 0.042 * S);
    addSocket('head_top', headOffset, headTopPt, [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    const mouthHost = faceRes && faceRes.jawPivot ? faceRes.jawPivot : headOffset;
    const mouthPos = faceRes && faceRes.jawMouthAnchorLocal ? faceRes.jawMouthAnchorLocal : [0, -0.055 * S, L.headLen * 0.84];
    addSocket('mouth_fx', mouthHost, mouthPos, [0, 0, 0], { accepts: ['vfx_breath'] });

    // Analytical Colliders
    addAutoCollider(bodyPivot, { name: 'col_sabre_body', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(headOffset, { name: 'col_sabre_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number((L.hipY - 0.06 * S).toFixed(4)),
            frontLegLength: Number(legDrops.f.toFixed(4)),
            rearLegLength: Number(legDrops.r.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            hockHeight: Number((legDrops.r * 0.22 + 0.055 * S).toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4)),
            riderPelvisPitchDeg: 0,
            stirrupDropY: Number(L.stirrupDrop.toFixed(4))
        }
    });
}