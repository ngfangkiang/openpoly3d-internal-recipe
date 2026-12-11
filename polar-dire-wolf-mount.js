// Asset: polar_dire_wolf_mount | Pack: mounts_riding | OpenPoly3D V1.0 Recipe
// Polar Dire-Wolf mount with digitigrade canine rig, sculpted fur ruff, saddle, swinging stirrups, asymmetric saddlebags, and conformed expedition bedroll.
export const meta = {
    id: 'polar_dire_wolf_mount',
    name: 'Polar Dire-Wolf with Saddlebags & Bedroll',
    pack: 'mounts_riding',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.22, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets', 'cargo_storage'],
    sceneTags: ['mount', 'wolf', 'dire_wolf', 'polar', 'arctic', 'saddlebags', 'bedroll', 'quadruped'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'glacier_white', options: ['glacier_white', 'tundra_silver', 'frost_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.54, min: 1.36, max: 1.72, step: 0.06 },
        ruffScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.3, step: 0.05 },
        packTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Polar Expedition Wolf',
            values: { colorway: 'glacier_white', accentColor: '', bodyLength: 1.54, ruffScale: 1.0, packTier: 2, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Wild Tundra Wolf',
            values: { colorway: 'tundra_silver', accentColor: '', bodyLength: 1.36, ruffScale: 0.8, packTier: 0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Alpha War Dire-Wolf',
            values: { colorway: 'glacier_white', accentColor: '#FF9E2C', bodyLength: 1.72, ruffScale: 1.25, packTier: 3, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Aurora Night Stalker',
            values: { colorway: 'frost_obsidian', accentColor: '#00E5FF', bodyLength: 1.56, ruffScale: 1.1, packTier: 2, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Light Scout Mount',
            values: { colorway: 'tundra_silver', accentColor: '#C93B4B', bodyLength: 1.48, ruffScale: 0.95, packTier: 1, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['arctic_ranger_hero', 'nordic_camp_tent', 'frost_wolf_cub', 'expedition_supply_sled'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal, makeGroup,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail, makeConformedHeadArmor, makeConformedSaddlePad,
        buildSaddleBedroll, makeSkinnedLimb, makeConformedLimbCuff, makeSculptedPawOrHoof,
        makeRoundedBox, makeSmoothBlob, makeCurvedPatch, makeTaperedTube, makeLatheProfile,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['glacier_white', 'tundra_silver', 'frost_obsidian'], 'glacier_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.36, 1.72, 1.54);
    const ruffScale = clamp(options.ruffScale, 0.75, 1.3, 1.0);
    const packTier = clampInt(options.packTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, ruffScale, packTier, nightMode, scale: S });

    const PALETTES = {
        glacier_white: {
            coat: '#E6EEF6', undercoat: '#F7FBFF', dorsal: '#B2C3D4', claw: '#3B424D',
            leather: '#5A3A22', leatherDark: '#3F2716', cloth: '#C93B4B',
            brass: '#D4A24C', steel: '#99A8B8', glow: '#FF9E2C', eye: '#4FC3F7'
        },
        tundra_silver: {
            coat: '#C4CFD9', undercoat: '#EDF3F8', dorsal: '#778594', claw: '#2F353E',
            leather: '#4E3320', leatherDark: '#362214', cloth: '#2F6FD6',
            brass: '#D4A24C', steel: '#8B98A6', glow: '#FF9E2C', eye: '#FFB74D'
        },
        frost_obsidian: {
            coat: '#3B4454', undercoat: '#7C8B9E', dorsal: '#232934', claw: '#1B1F27',
            leather: '#422C1F', leatherDark: '#2A1B12', cloth: '#3B8C5A',
            brass: '#B8C4D0', steel: '#6D7E91', glow: '#00E5FF', eye: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.glacier_white;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.31 * S,
        chestRy: 0.33 * S,
        hipY: 0.82 * S,
        frontZ: bodyLength * 0.31 * S,
        rearZ: -bodyLength * 0.32 * S,
        saddleZ: 0.02 * S,
        headLen: 0.44 * S,
        neckH: 0.36 * S,
        neckFwd: 0.34 * S,
        ruffS: ruffScale * S
    });

    const matCoat = makeMat('mat_wolf_coat', 'organic_skin', {
        color: pal.coat, roughness: 0.62, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'cool'
    });
    const matUndercoat = makeMat('mat_wolf_undercoat', 'primary_surface', {
        color: pal.undercoat, roughness: 0.86, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matDorsal = makeMat('mat_wolf_dorsal', 'organic_skin', {
        color: pal.dorsal, roughness: 0.68, metalness: 0.02, microKind: 'hide_wrinkle'
    });
    const matClaw = makeMat('mat_wolf_claw', 'secondary_trim', {
        color: pal.claw, roughness: 0.36, metalness: 0.08, microKind: 'horn_bone'
    });
    const matLeather = makeMat('mat_wolf_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matLeatherDark = makeMat('mat_wolf_leather_dark', 'secondary_trim', {
        color: pal.leatherDark, roughness: 0.76, metalness: 0.03, microKind: 'leather'
    });
    const matCloth = makeMat('mat_wolf_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.88, metalness: 0.01, microKind: 'cloth_fold'
    });
    const matBrass = makeMat('mat_wolf_brass', 'metal_hardware', {
        color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matSteel = makeMat('mat_wolf_steel', 'metal_hardware', {
        color: pal.steel, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88
    });
    const matGlow = makeMat('mat_wolf_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.28,
        nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_wolf_bag_crest', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#3B2516';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#E8F0F7';
        for (let i = 0; i < 4; i++) {
            const ang = (i * Math.PI) * 0.5;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(ang) * r * 0.68, cy + Math.sin(ang) * r * 0.68);
            ctx.lineTo(cx + Math.cos(ang + 0.35) * r * 0.18, cy + Math.sin(ang + 0.35) * r * 0.18);
            ctx.lineTo(cx + Math.cos(ang - 0.35) * r * 0.18, cy + Math.sin(ang - 0.35) * r * 0.18);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.16, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.52, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.glacier_white;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_wolf_coat) matByName.mat_wolf_coat.color.set(p.coat);
        if (matByName.mat_wolf_undercoat) matByName.mat_wolf_undercoat.color.set(p.undercoat);
        if (matByName.mat_wolf_dorsal) matByName.mat_wolf_dorsal.color.set(p.dorsal);
        if (matByName.mat_wolf_claw) matByName.mat_wolf_claw.color.set(p.claw);
        if (matByName.mat_wolf_leather) matByName.mat_wolf_leather.color.set(p.leather);
        if (matByName.mat_wolf_leather_dark) matByName.mat_wolf_leather_dark.color.set(p.leatherDark);
        if (matByName.mat_wolf_cloth) matByName.mat_wolf_cloth.color.set(p.cloth);
        if (matByName.mat_wolf_brass) matByName.mat_wolf_brass.color.set(p.brass);
        if (matByName.mat_wolf_steel) matByName.mat_wolf_steel.color.set(p.steel);
        if (matByName.mat_wolf_glow) {
            matByName.mat_wolf_glow.color.set(g);
            setDayEmissive(matByName.mat_wolf_glow, g, 0.28);
            setNightEmissive(matByName.mat_wolf_glow, g, 1.45);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-18, 18] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.80, 0.90, 0.03 * S, {
        proportionMode: 'heroic_steed',
        dorsalRidge: 0.05,
        sternalKeel: 0.16,
        bellyFlat: 0.06,
        muscleProfile: { pectoralBulge: 0.14, ribFluting: 0.04, flankTuck: 0.14, haunchFlare: 0.12 }
    });
    const torsoMesh = markNamedPart(makeMesh('wolf_torso', torsoSpec.makeTorsoGeo(), matCoat));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    const dorsalMantle = makeMesh(
        'wolf_dorsal_mantle',
        makeConformedSaddlePad(torsoSpec, -L.halfL * 0.72, L.halfL * 0.68, {
            segZ: 10, segA: 10, spanAngleDeg: 58, thickness: 0.011 * S, clearance: 0.004 * S
        }),
        matDorsal
    );
    bodyPivot.add(dorsalMantle);

    const bellyPatchGeo = makeCurvedPatch(sMid.rx * 1.15, L.halfL * 1.18, 0.014 * S, 1.4, 0.22, { segX: 6, segY: 3, oval: 0.85 });
    const bellyPatch = makeMesh('wolf_ventral_coat', bellyPatchGeo, matUndercoat);
    bellyPatch.position.set(0, sMid.botY + 0.010 * S, 0.04 * S);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bodyPivot.add(bellyPatch);
    bellyPatchGeo.dispose();

    const chestPlumeGeo = makeSmoothBlob(0.19 * L.ruffS, { wSeg: 10, hSeg: 8, amp: 0.09, freq: 2.2, scaleX: 1.05, scaleY: 1.15, scaleZ: 0.82, seed: 11 });
    const chestPlume = markNamedPart(makeMesh('wolf_chest_ruff', chestPlumeGeo, matUndercoat));
    chestPlume.position.set(0, sFront.cy - 0.04 * S, L.halfL * 0.78);
    bodyPivot.add(chestPlume);
    chestPlumeGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const shGeo = makeSmoothBlob(0.145 * S, { wSeg: 9, hSeg: 7, amp: 0.06, freq: 2.0, scaleX: 0.72, scaleY: 1.18, scaleZ: 1.15, seed: side === 'l' ? 21 : 22 });
        const shMesh = makeMesh(`wolf_scapula_${side}`, shGeo, matCoat);
        shMesh.position.set(sgn * (sFront.rx * 0.76), sFront.cy + 0.03 * S, L.frontZ + 0.02 * S);
        bodyPivot.add(shMesh);
        shGeo.dispose();

        const haunchGeo = makeSmoothBlob(0.155 * S, { wSeg: 9, hSeg: 7, amp: 0.06, freq: 2.0, scaleX: 0.76, scaleY: 1.15, scaleZ: 1.24, seed: side === 'l' ? 23 : 24 });
        const haunchMesh = makeMesh(`wolf_haunch_${side}`, haunchGeo, matCoat);
        haunchMesh.position.set(sgn * (sRear.rx * 0.74), sRear.cy + 0.01 * S, L.rearZ - 0.02 * S);
        bodyPivot.add(haunchMesh);
        haunchGeo.dispose();
    }

    const headSpec = {
        headProfile: 'canine_fox',
        headLen: L.headLen,
        craniumW: 0.27 * S,
        craniumH: 0.24 * S,
        snoutW: 0.135 * S,
        snoutH: 0.125 * S,
        snoutDrop: 0.024 * S,
        browRidge: 0.016 * S,
        cheekboneFlare: 0.022 * S
    };

    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matCoat, {
        scale: S,
        name: 'wolf_neck',
        zNeck: L.halfL * 0.80,
        neckH: L.neckH,
        neckFwd: L.neckFwd,
        rBase: 0.205 * S,
        rMid: 0.165 * S,
        rTip: 0.132 * S,
        craniumW: headSpec.craniumW,
        craniumH: headSpec.craniumH,
        boneCount: 3
    });

    const dorsalTuftU = [0.20, 0.42, 0.64, 0.82];
    for (let i = 0; i < dorsalTuftU.length; i++) {
        const u = dorsalTuftU[i];
        const info = neckRes.evalNeckAt(u, -0.012 * S);
        const rTuft = (0.095 - i * 0.012) * L.ruffS;
        const tuftGeo = makeSmoothBlob(rTuft, { wSeg: 8, hSeg: 6, amp: 0.10, freq: 2.4, scaleX: 1.28, scaleY: 0.88, scaleZ: 1.45, seed: 30 + i });
        const tuft = makeMesh(`wolf_neck_mane_${i}`, tuftGeo, i < 2 ? matUndercoat : matDorsal);
        tuft.position.set(...info.localPos);
        tuft.rotation.set(-0.35 + (rand() - 0.5) * 0.08, 0, (rand() - 0.5) * 0.08);
        info.bone.add(tuft);
        tuftGeo.dispose();
    }

    for (const [u, angRad, tag, matUse] of [
        [0.32, Math.PI, 'throat_1', matUndercoat],
        [0.62, Math.PI, 'throat_2', matUndercoat],
        [0.44, Math.PI * 0.56, 'ruff_l', matUndercoat],
        [0.44, -Math.PI * 0.56, 'ruff_r', matUndercoat]
    ]) {
        const info = neckRes.evalNeckSurfaceAt(u, angRad, -0.010 * S);
        const rRuff = 0.088 * L.ruffS;
        const ruffGeo = makeSmoothBlob(rRuff, { wSeg: 8, hSeg: 6, amp: 0.10, freq: 2.3, scaleX: 1.05, scaleY: 0.82, scaleZ: 1.35, seed: 40 + tag.length });
        const ruff = makeMesh(`wolf_${tag}`, ruffGeo, matUse);
        ruff.position.set(...info.localPos);
        ruff.rotation.x = info.rotX;
        info.bone.add(ruff);
        ruffGeo.dispose();
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 32], y: [-45, 45], z: [-22, 22] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.16, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('wolf_head', makeCreatureHeadLoft(headSpec), matCoat));
    headOffset.add(headMesh);

    const facialRes = buildCreatureFacialFeatures(headSpec, headMesh, headPivot, {
        skin: matCoat, trim: matDorsal, horn: matClaw
    }, {
        faceHost: headOffset,
        archetypeRole: 'canine_fox',
        irisColor: pal.eye,
        pupilShape: 'round',
        browFierceness: 0.65,
        hasArticulatedJaw: true,
        fangPairs: 2
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPt = evalCreatureHeadPoint(headSpec, 0.24, sgn * 48, -0.014 * S);
        const earPivot = markNamedPart(makeBonePivot(`ear_${side}_pivot`, headOffset, earPt, {
            role: 'ear_swivel', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-25, 20], z: [-22, 22] }
        }));
        const earOffset = makeBoneOffset(earPivot, `ear_${side}_offset`, [-0.14, sgn * 0.24, -sgn * 0.16], [0, 0, 0], { isPreview: false });
        const earOuterGeo = makeLatheProfile([
            [0, 0], [0.044 * S, 0.015 * S], [0.038 * S, 0.085 * S], [0.016 * S, 0.148 * S], [0, 0.168 * S]
        ], 10, [1.0, 1.0, 0.36]);
        const earOuter = makeMesh(`wolf_ear_outer_${side}`, earOuterGeo, matDorsal);
        earOffset.add(earOuter);
        earOuterGeo.dispose();

        const earInnerGeo = makeLatheProfile([
            [0, 0.016 * S], [0.026 * S, 0.026 * S], [0.020 * S, 0.082 * S], [0, 0.132 * S]
        ], 8, [0.92, 1.0, 0.24]);
        const earInner = makeMesh(`wolf_ear_inner_${side}`, earInnerGeo, matUndercoat);
        earInner.position.set(0, 0, 0.008 * S);
        earOffset.add(earInner);
        earInnerGeo.dispose();

        if (side === 'l' && packTier >= 2) {
            const rRing = 0.016 * S;
            const ringPts = [];
            for (let k = 0; k <= 8; k++) {
                const a = (k / 8) * Math.PI * 2;
                ringPts.push([Math.cos(a) * rRing, Math.sin(a) * rRing, 0]);
            }
            const ringGeo = makeTaperedTube(ringPts, 0.004 * S, 10, 6, { closed: true });
            const ringMesh = makeMesh('wolf_ear_ring_l', ringGeo, matBrass);
            ringMesh.position.set(0.032 * S, 0.072 * S, 0.004 * S);
            ringMesh.rotation.y = Math.PI * 0.35;
            earOffset.add(ringMesh);
            ringGeo.dispose();
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const cheekPt = evalCreatureHeadPoint(headSpec, 0.36, sgn * 84, -0.012 * S);
        const cheekGeo = makeSmoothBlob(0.068 * L.ruffS, { wSeg: 8, hSeg: 6, amp: 0.09, freq: 2.2, scaleX: 0.72, scaleY: 0.85, scaleZ: 1.38, seed: side === 'l' ? 51 : 52 });
        const cheekMesh = makeMesh(`wolf_cheek_tuft_${side}`, cheekGeo, matUndercoat);
        cheekMesh.position.set(...cheekPt);
        cheekMesh.rotation.y = sgn * 0.28;
        headOffset.add(cheekMesh);
        cheekGeo.dispose();
    }

    if (packTier >= 3) {
        const chamfron = markNamedPart(makeMesh(
            'wolf_frost_chamfron',
            makeConformedHeadArmor(headSpec, {
                tStart: 0.24, tEnd: 0.84, clearance: 0.012 * S, spanAngleDeg: 68, thickness: 0.010 * S, crestHeight: 0.012 * S
            }),
            matSteel
        ));
        headOffset.add(chamfron);
    }

    if (packTier >= 1) {
        const noseBandPts = [];
        for (let i = 0; i <= 12; i++) {
            const ang = (i / 12) * 360;
            noseBandPts.push(evalCreatureHeadPoint(headSpec, 0.72, ang, 0.006 * S));
        }
        const noseBandGeo = makeTaperedTube(noseBandPts, 0.009 * S, 16, 6, { closed: true, profile: 'strap', aspect: 0.55 });
        headOffset.add(makeMesh('wolf_bridle_noseband', noseBandGeo, matLeather));
        noseBandGeo.dispose();

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const cheekStrapPts = [
                evalCreatureHeadPoint(headSpec, 0.72, sgn * 88, 0.006 * S),
                evalCreatureHeadPoint(headSpec, 0.48, sgn * 92, 0.007 * S),
                evalCreatureHeadPoint(headSpec, 0.20, sgn * 68, 0.007 * S)
            ];
            const strapGeo = makeTaperedTube(cheekStrapPts, 0.008 * S, 10, 6, { profile: 'strap', aspect: 0.5 });
            headOffset.add(makeMesh(`wolf_bridle_strap_${side}`, strapGeo, matLeather));
            strapGeo.dispose();

            const bitPt = evalCreatureHeadPoint(headSpec, 0.72, sgn * 94, 0.014 * S);
            const rBit = 0.016 * S;
            const bitPts = [];
            for (let k = 0; k <= 8; k++) {
                const a = (k / 8) * Math.PI * 2;
                bitPts.push([0, Math.sin(a) * rBit, Math.cos(a) * rBit]);
            }
            const bitGeo = makeTaperedTube(bitPts, 0.004 * S, 10, 6, { closed: true });
            const bitRing = makeMesh(`wolf_bridle_ring_${side}`, bitGeo, matBrass);
            bitRing.position.set(...bitPt);
            headOffset.add(bitRing);
            bitGeo.dispose();
        }
    }

    const deg = Math.PI / 180;
    let frontLegLenMetric = 0;
    let rearLegLenMetric = 0;
    let hockHeightMetric = 0;

    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 11 : -20;
        const lowerX = isFront ? -14 : 40;
        const ankleX = isFront ? -4 : -20;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - 0.055 * S) / Math.max(0.6, cosSum);
        if (isFront) frontLegLenMetric = totalDrop;
        else {
            rearLegLenMetric = totalDrop;
            hockHeightMetric = totalDrop * 0.22 * Math.cos(a3) + 0.055 * S;
        }

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: (isFront ? 0.118 : 0.124) * S,
                rJoint: 0.076 * S,
                rEnd: 0.058 * S,
                chubbyFlare: 0.20,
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

            const paw = makeSculptedPawOrHoof(`paw_${prefix}${side}`, 'canine_paw', {
                primary: matUndercoat, claw: matClaw, pad: matLeatherDark
            }, { scale: S * 1.18 });
            paw.position.set(...leg.footLocalPos);
            paw.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(paw);

            if (packTier >= 3) {
                const greaveGeo = makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.18, yEndFrac: 0.78,
                    clearance: 0.012 * S, flareTop: 0.008 * S, flareBot: 0.005 * S
                });
                const greave = makeMesh(`wolf_greave_${prefix}${side}`, greaveGeo, matSteel);
                leg.lowerAttachFrame.add(greave);
                greaveGeo.dispose();
            }
        }
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matCoat, {
        scale: S,
        style: 'terrestrial',
        name: 'wolf_tail',
        zAttach: -L.halfL * 0.80,
        points: [
            [0, 0, 0],
            [0, -0.09 * S, -0.26 * S],
            [0, -0.05 * S, -0.52 * S],
            [0, 0.05 * S, -0.68 * S]
        ],
        radii: [0.064 * S, 0.098 * S, 0.090 * S, 0.032 * S],
        boneCount: 3,
        bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-28, 32], y: [-40, 40] } });
    }
    const tailTipGeo = makeSmoothBlob(0.052 * S, { wSeg: 8, hSeg: 6, amp: 0.08, freq: 2.2, scaleX: 0.9, scaleY: 0.95, scaleZ: 1.55, seed: 61 });
    const tailTip = makeMesh('wolf_tail_tip', tailTipGeo, matDorsal);
    tailRes.tipBone.add(tailTip);
    tailTipGeo.dispose();

    if (packTier >= 1) {
        const blanket = markNamedPart(makeMesh(
            'wolf_saddle_blanket',
            makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.26 * S, L.saddleZ + 0.24 * S, {
                segZ: 10, segA: 12, spanAngleDeg: 122, thickness: 0.016 * S, clearance: 0.017 * S
            }),
            matCloth
        ));
        bodyPivot.add(blanket);

        const saddleSeat = markNamedPart(makeMesh(
            'wolf_saddle_leather',
            makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.20 * S, L.saddleZ + 0.19 * S, {
                segZ: 10, segA: 12, spanAngleDeg: 92, thickness: 0.018 * S, clearance: 0.034 * S
            }),
            matLeather
        ));
        bodyPivot.add(saddleSeat);

        for (const [tag, zArch, lift] of [['pommel', L.saddleZ + 0.19 * S, 0.085 * S], ['cantle', L.saddleZ - 0.20 * S, 0.095 * S]]) {
            const archPts = [];
            for (let i = -3; i <= 3; i++) {
                const ang = (i / 3) * 0.72;
                const pt = torsoSpec.evalSurfaceAt(zArch, ang, 0.042 * S + Math.cos(ang * 1.6) * lift);
                archPts.push(pt);
            }
            const archGeo = makeTaperedTube(archPts, [0.022 * S, 0.032 * S, 0.038 * S, 0.032 * S, 0.022 * S], 12, 8);
            bodyPivot.add(markNamedPart(makeMesh(`wolf_saddle_${tag}`, archGeo, matLeatherDark)));
            archGeo.dispose();
        }

        const girthPts = [];
        for (let i = 0; i <= 16; i++) {
            const ang = (i / 16) * Math.PI * 2;
            girthPts.push(torsoSpec.evalSurfaceAt(L.saddleZ + 0.04 * S, ang, 0.012 * S));
        }
        const girthGeo = makeTaperedTube(girthPts, 0.016 * S, 20, 6, { closed: true, profile: 'strap', aspect: 0.45 });
        bodyPivot.add(makeMesh('wolf_girth_cinch', girthGeo, matLeatherDark));
        girthGeo.dispose();

        if (packTier === 1) {
            buildSaddleBedroll('wolf_bedroll_flank', torsoSpec, { cloth: matCloth, strap: matLeatherDark, buckle: matBrass }, {
                scale: S, placement: 'flank_longitudinal', side: 'r', zCenter: L.saddleZ - 0.24 * S, radius: 0.072 * S, parent: bodyPivot
            });
        } else {
            buildSaddleBedroll('wolf_bedroll_cantle', torsoSpec, { cloth: matCloth, strap: matLeatherDark, buckle: matBrass }, {
                scale: S, placement: 'cantle_transverse', zCenter: L.saddleZ - 0.27 * S, radius: 0.082 * S, spanAngleDeg: 82, strapCount: 2, parent: bodyPivot
            });
        }
    }

    if (packTier >= 2) {
        const harnessPts = [];
        for (let i = -5; i <= 5; i++) {
            const ang = (i / 5) * 1.45;
            const zH = L.halfL * 0.62 - Math.abs(i / 5) * 0.24 * S;
            harnessPts.push(torsoSpec.evalSurfaceAt(zH, Math.PI - ang, 0.012 * S));
        }
        const harnessGeo = makeTaperedTube(harnessPts, 0.018 * S, 14, 6, { profile: 'strap', aspect: 0.45 });
        bodyPivot.add(makeMesh('wolf_chest_harness', harnessGeo, matLeather));
        harnessGeo.dispose();

        const chestMedGeo = makeLatheProfile([
            [0, 0], [0.048 * S, 0.004 * S], [0.052 * S, 0.014 * S], [0.036 * S, 0.022 * S], [0, 0.024 * S]
        ], 12);
        const chestMed = markNamedPart(makeMesh('wolf_chest_medallion', chestMedGeo, matBrass));
        const chestPt = torsoSpec.evalSurfaceAt(L.halfL * 0.64, Math.PI, 0.014 * S);
        chestMed.position.set(chestPt[0], chestPt[1] + 0.08 * S, chestPt[2] + 0.09 * S);
        chestMed.rotation.x = Math.PI * 0.42;
        bodyPivot.add(chestMed);
        chestMedGeo.dispose();

        const chestGemGeo = makeSmoothBlob(0.022 * S, { wSeg: 8, hSeg: 6, amp: 0.02, scaleZ: 0.7 });
        const chestGem = makeMesh('wolf_chest_gem', chestGemGeo, matGlow);
        chestGem.position.set(0, 0.020 * S, 0);
        chestMed.add(chestGem);
        chestGemGeo.dispose();

        const bagZ = L.saddleZ - 0.16 * S;
        const bagThick = 0.135 * S;
        const frameL = torsoSpec.evalSurfaceFrameAt(bagZ, 1.18, bagThick * 0.5 - 0.016 * S);
        const bagLGroup = markNamedPart(makeGroup('wolf_saddlebag_l'));
        bagLGroup.position.set(...frameL.pos);
        bagLGroup.rotation.set(0.08, 0.12, -0.22);
        bodyPivot.add(bagLGroup);

        const bagLBodyGeo = makeRoundedBox(bagThick, 0.25 * S, 0.30 * S, 0.028 * S, 2, 2.3);
        const bagLBody = makeMesh('wolf_bag_l_body', bagLBodyGeo, matLeather);
        bagLGroup.add(bagLBody);
        bagLBodyGeo.dispose();

        const bagLFlapGeo = makeRoundedBox(bagThick + 0.022 * S, 0.14 * S, 0.315 * S, 0.022 * S, 2, 2.3);
        const bagLFlap = makeMesh('wolf_bag_l_flap', bagLFlapGeo, matLeatherDark);
        bagLFlap.position.set(0.008 * S, 0.068 * S, 0);
        bagLGroup.add(bagLFlap);
        bagLFlapGeo.dispose();

        for (const zOff of [-0.085 * S, 0.085 * S]) {
            const stGeo = makeRoundedBox(0.016 * S, 0.21 * S, 0.030 * S, 0.005 * S, 1, 2.2);
            const st = makeMesh(`wolf_bag_l_strap_${zOff > 0 ? 'f' : 'r'}`, stGeo, matLeatherDark);
            st.position.set(bagThick * 0.5 + 0.012 * S, 0.012 * S, zOff);
            bagLGroup.add(st);
            stGeo.dispose();

            const bkGeo = makeRoundedBox(0.014 * S, 0.036 * S, 0.042 * S, 0.004 * S, 1, 2.2);
            const bk = makeMesh(`wolf_bag_l_buckle_${zOff > 0 ? 'f' : 'r'}`, bkGeo, matBrass);
            bk.position.set(bagThick * 0.5 + 0.022 * S, -0.028 * S, zOff);
            bagLGroup.add(bk);
            bkGeo.dispose();
        }

        mountSurfaceDecal('wolf_bag_l_crest_decal', bagLFlap, matCrestDecal, [0.105 * S, 0.105 * S], {
            face: '+x', shape: 'circle', surfaceOffset: 0.0045 * S, conformToSurface: 'auto'
        });

        const frameR = torsoSpec.evalSurfaceFrameAt(bagZ, -1.18, bagThick * 0.46 - 0.016 * S);
        const bagRGroup = markNamedPart(makeGroup('wolf_saddlebag_r'));
        bagRGroup.position.set(...frameR.pos);
        bagRGroup.rotation.set(0.08, -0.12, 0.22);
        bodyPivot.add(bagRGroup);

        const bagRBodyGeo = makeRoundedBox(bagThick * 0.92, 0.22 * S, 0.26 * S, 0.026 * S, 2, 2.3);
        const bagRBody = makeMesh('wolf_bag_r_body', bagRBodyGeo, matLeather);
        bagRGroup.add(bagRBody);
        bagRBodyGeo.dispose();

        const bagRFlapGeo = makeRoundedBox(bagThick * 0.92 + 0.020 * S, 0.12 * S, 0.275 * S, 0.020 * S, 2, 2.3);
        const bagRFlap = makeMesh('wolf_bag_r_flap', bagRFlapGeo, matLeatherDark);
        bagRFlap.position.set(-0.008 * S, 0.062 * S, 0);
        bagRGroup.add(bagRFlap);
        bagRFlapGeo.dispose();

        const rCanteen = 0.056 * S;
        const cantGeo = makeLatheProfile([
            [0, -0.024 * S], [rCanteen * 0.85, -0.022 * S], [rCanteen, 0],
            [rCanteen * 0.85, 0.022 * S], [0, 0.024 * S]
        ], 12);
        const canteen = markNamedPart(makeMesh('wolf_arctic_canteen', cantGeo, matBrass));
        canteen.position.set(-bagThick * 0.5 - 0.024 * S, -0.015 * S, 0.065 * S);
        canteen.rotation.z = Math.PI * 0.5;
        bagRGroup.add(canteen);
        cantGeo.dispose();

        const cantCapGeo = makeLatheProfile([
            [0, 0], [0.018 * S, 0], [0.016 * S, 0.028 * S], [0, 0.030 * S]
        ], 8);
        const cantCap = makeMesh('wolf_canteen_cap', cantCapGeo, matLeatherDark);
        cantCap.position.set(-bagThick * 0.5 - 0.024 * S, 0.042 * S, 0.065 * S);
        bagRGroup.add(cantCap);
        cantCapGeo.dispose();

        const rLantern = 0.044 * S;
        const lanternFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ + 0.14 * S, 1.12, 0.065 * S);
        const lanternGroup = markNamedPart(makeGroup('wolf_expedition_lantern'));
        lanternGroup.position.set(...lanternFrame.pos);
        lanternGroup.rotation.set(0, 0, -0.10);
        bodyPivot.add(lanternGroup);

        const lantCapGeo = makeLatheProfile([
            [0, 0.055 * S], [rLantern * 1.15, 0.055 * S], [rLantern * 0.65, 0.095 * S], [0, 0.108 * S]
        ], 10);
        lanternGroup.add(makeMesh('wolf_lantern_cap', lantCapGeo, matBrass));
        lantCapGeo.dispose();

        const lantBaseGeo = makeLatheProfile([
            [0, -0.072 * S], [rLantern * 1.05, -0.072 * S], [rLantern * 1.12, -0.052 * S], [0, -0.052 * S]
        ], 10);
        lanternGroup.add(makeMesh('wolf_lantern_base', lantBaseGeo, matBrass));
        lantBaseGeo.dispose();

        const lantCoreGeo = makeLatheProfile([
            [0, -0.054 * S], [rLantern * 0.84, -0.050 * S], [rLantern * 0.90, 0.002 * S], [rLantern * 0.82, 0.056 * S], [0, 0.058 * S]
        ], 10);
        lanternGroup.add(makeMesh('wolf_lantern_core', lantCoreGeo, matGlow));
        lantCoreGeo.dispose();

        const hookPts = [[0, 0.102 * S, 0], [-0.045 * S, 0.135 * S, 0], [-0.085 * S, 0.115 * S, 0]];
        const hookGeo = makeTaperedTube(hookPts, 0.008 * S, 8, 6);
        lanternGroup.add(makeMesh('wolf_lantern_bracket', hookGeo, matBrass));
        hookGeo.dispose();
    }

    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, (packTier >= 1 ? 0.054 : 0.024) * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stPivot = mountPivotAtLocal(`stirrup_${side}_pivot`, bodyPivot, [sgn * (sMid.rx + 0.025 * S), sMid.cy + 0.04 * S, L.saddleZ + 0.05 * S], {
            role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 35], z: [-15, 25] }
        });
        if (packTier >= 1) {
            const stStrapGeo = makeRoundedBox(0.016 * S, 0.25 * S, 0.032 * S, 0.004 * S, 1, 2.2);
            const stStrap = makeMesh(`stirrup_strap_${side}`, stStrapGeo, matLeatherDark);
            stStrap.position.set(0, -0.125 * S, 0);
            stPivot.add(stStrap);
            stStrapGeo.dispose();

            const stIronGeo = makeRoundedBox(0.028 * S, 0.095 * S, 0.086 * S, 0.012 * S, 1, 2.4);
            const stIron = makeMesh(`stirrup_iron_${side}`, stIronGeo, matBrass);
            stIron.position.set(0, -0.285 * S, 0);
            stPivot.add(stIron);
            stIronGeo.dispose();
        }
        addSocket(`stirrup_${side}`, stPivot, [0, -0.32 * S, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });

        const bridlePt = evalCreatureHeadPoint(headSpec, 0.72, sgn * 94, 0.018 * S);
        addSocket(`bridle_${side}`, headOffset, bridlePt, [0, 0, 0], { accepts: ['reins_anchor'] });

        const bagSockPt = torsoSpec.evalSurfaceAt(L.saddleZ - 0.16 * S, sgn * 1.18, 0.06 * S);
        addSocket(`saddlebag_${side}`, bodyPivot, bagSockPt, [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    }

    const headTopPt = evalCreatureHeadPoint(headSpec, 0.28, 0, 0.025 * S);
    addSocket('head_top', headOffset, headTopPt, [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    const mouthHost = facialRes && facialRes.jawPivot ? facialRes.jawPivot : headOffset;
    const mouthPos = facialRes && facialRes.jawMouthAnchorLocal ? facialRes.jawMouthAnchorLocal : [0, -0.04 * S, L.headLen * 0.78];
    addSocket('mouth_fx', mouthHost, mouthPos, [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(animGroup, { name: 'col_wolf_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });
    addAutoCollider(headMesh, { name: 'col_wolf_head', type: 'sphere', parentNode: headPivot, layer: 'creature' });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(((frontLegLenMetric + rearLegLenMetric) * 0.5).toFixed(4)),
            frontLegLength: Number(frontLegLenMetric.toFixed(4)),
            rearLegLength: Number(rearLegLenMetric.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            hockHeight: Number(hockHeightMetric.toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4)),
            riderPelvisPitchDeg: 0,
            stirrupDropY: Number((0.32 * S).toFixed(4))
        }
    });
}