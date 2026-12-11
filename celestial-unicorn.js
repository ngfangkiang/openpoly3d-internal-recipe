// Asset: celestial_unicorn | Pack: mounts_riding | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (quadruped_mount) | Rig: quadruped_creature
// Celestial Unicorn Mount with spiral horn, flowing mane/tail, counter-pitched ears, royal barding & swinging stirrups.

export const meta = {
    id: 'celestial_unicorn',
    name: 'Celestial Unicorn Mount',
    pack: 'mounts_riding',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.18, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets'],
    sceneTags: ['mount', 'unicorn', 'horse', 'fantasy', 'quadruped', 'celestial'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'moonlight_pearl', options: ['moonlight_pearl', 'starlight_rose', 'eclipse_obsidian'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.50, min: 1.34, max: 1.66, step: 0.06 },
        hornScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.1 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Moonlight Celestial Unicorn',
            values: { colorway: 'moonlight_pearl', accentColor: '', bodyLength: 1.50, hornScale: 1.0, armorTier: 2, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Wild Rose Foal',
            values: { colorway: 'starlight_rose', accentColor: '', bodyLength: 1.34, hornScale: 0.8, armorTier: 0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Sovereign War Unicorn',
            values: { colorway: 'moonlight_pearl', accentColor: '#FF9E2C', bodyLength: 1.66, hornScale: 1.35, armorTier: 3, nightMode: false, scale: 1.18 }
        },
        night_or_state: {
            label: 'Eclipse Starlight Charger',
            values: { colorway: 'eclipse_obsidian', accentColor: '#00E5FF', bodyLength: 1.52, hornScale: 1.15, armorTier: 2, nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Rose Courser Saddled',
            values: { colorway: 'starlight_rose', accentColor: '#FF3B6B', bodyLength: 1.56, hornScale: 1.1, armorTier: 1, nightMode: false, scale: 1.05 }
        }
    },
    relatedAssets: ['elven_ranger_hero', 'starlight_lance', 'elven_stable_pavilion', 'arcane_healing_potion'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail, blendSeamNormals,
        makeConformedHeadArmor, makeConformedSaddlePad, makeConformedLimbCuff,
        buildSaddleBedroll, makeSkinnedLimb, makeSculptedPawOrHoof,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeSmoothBlob,
        wrapRibbonOnSurface, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addCollider, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['moonlight_pearl', 'starlight_rose', 'eclipse_obsidian'], 'moonlight_pearl');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.34, 1.66, 1.50);
    const hornScale = clamp(options.hornScale, 0.75, 1.35, 1.0);
    const armorTier = clampInt(options.armorTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, hornScale, armorTier, nightMode, scale: S });

    const PALETTES = {
        moonlight_pearl: {
            coat: '#F2EFE9', ventral: '#FFF8EE', mane: '#C8B4E8', maneHi: '#E8DCFA',
            leather: '#5C4372', cloth: '#2F58A8', armor: '#D8AE52', horn: '#FFF4D8', hoof: '#B99446', gem: '#00E5FF'
        },
        starlight_rose: {
            coat: '#F7E8EC', ventral: '#FFF6F8', mane: '#E699B8', maneHi: '#FFD6E6',
            leather: '#6E3B4E', cloth: '#9E345E', armor: '#E0B46C', horn: '#FFEAF0', hoof: '#C49368', gem: '#FF3B6B'
        },
        eclipse_obsidian: {
            coat: '#2A2D3B', ventral: '#464C61', mane: '#4D5982', maneHi: '#7B8DC4',
            leather: '#2B2233', cloth: '#3A2B68', armor: '#A4B3C8', horn: '#DCEAFF', hoof: '#5C677A', gem: '#00E5FF'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.moonlight_pearl;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.29 * S,
        chestRy: 0.33 * S,
        hipY: 0.90 * S,
        frontZ: bodyLength * 0.32 * S,
        rearZ: -bodyLength * 0.32 * S,
        saddleZ: 0.02 * S,
        headLen: 0.48 * S,
        headPitch: 0.84,
        neckH: 0.58 * S,
        neckFwd: 0.37 * S,
        hornLen: 0.40 * hornScale * S,
        rHornBase: 0.032 * Math.pow(hornScale, 0.45) * S,
        rHornTip: 0.004 * S
    });

    const matCoat = makeMat('mat_unicorn_coat', 'organic_skin', {
        color: pal.coat, roughness: 0.46, metalness: 0.04, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matVentral = makeMat('mat_unicorn_ventral', 'organic_skin', {
        color: pal.ventral, roughness: 0.54, metalness: 0.02, aoMode: 'warm'
    });
    const matMane = makeMat('mat_unicorn_mane', 'cloth_accent', {
        color: pal.mane, roughness: 0.72, metalness: 0.04, microKind: 'cloth_fold'
    });
    const matManeHi = makeMat('mat_unicorn_mane_hi', 'cloth_accent', {
        color: pal.maneHi, roughness: 0.68, metalness: 0.04
    });
    const matLeather = makeMat('mat_unicorn_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather'
    });
    const matCloth = makeMat('mat_unicorn_cloth', 'primary_surface', {
        color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matArmor = makeMat('mat_unicorn_armor', 'metal_hardware', {
        color: pal.armor, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90
    });
    const matHoof = makeMat('mat_unicorn_hoof', 'metal_hardware', {
        color: pal.hoof, roughness: 0.30, metalness: 0.42, hdrMetalness: 0.74
    });
    const matHorn = makeMat('mat_unicorn_horn', 'secondary_trim', {
        color: pal.horn, roughness: 0.16, metalness: 0.18, microKind: 'horn_bone',
        emissive: gemHex, emissiveIntensity: nightMode ? 0.55 : 0.10,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.10, nightEmissive: gemHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });
    const matGem = makeMat('mat_unicorn_gem', 'emissive_core', {
        color: gemHex, roughness: 0.10, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.40 : 0.22,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.22, nightEmissive: gemHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('mat_unicorn_crest_decal', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = pal.cloth;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.armor;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.armor;
        ctx.beginPath();
        ctx.arc(cx - r * 0.08, cy, r * 0.48, 0.45, Math.PI * 2 - 0.45);
        ctx.arc(cx + r * 0.14, cy, r * 0.38, Math.PI * 2 - 0.62, 0.62, true);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = gemHex;
        ctx.beginPath();
        for (let i = 0; i < 8; i++) {
            const ang = (i * Math.PI) / 4;
            const rad = i % 2 === 0 ? r * 0.28 : r * 0.11;
            const px = cx + r * 0.22 + Math.cos(ang) * rad;
            const py = cy + Math.sin(ang) * rad;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.48, metalness: 0.18 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.moonlight_pearl;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_unicorn_coat) matByName.mat_unicorn_coat.color.set(p.coat);
        if (matByName.mat_unicorn_ventral) matByName.mat_unicorn_ventral.color.set(p.ventral);
        if (matByName.mat_unicorn_mane) matByName.mat_unicorn_mane.color.set(p.mane);
        if (matByName.mat_unicorn_mane_hi) matByName.mat_unicorn_mane_hi.color.set(p.maneHi);
        if (matByName.mat_unicorn_leather) matByName.mat_unicorn_leather.color.set(p.leather);
        if (matByName.mat_unicorn_cloth) matByName.mat_unicorn_cloth.color.set(p.cloth);
        if (matByName.mat_unicorn_armor) matByName.mat_unicorn_armor.color.set(p.armor);
        if (matByName.mat_unicorn_hoof) matByName.mat_unicorn_hoof.color.set(p.hoof);
        if (matByName.mat_unicorn_horn) {
            matByName.mat_unicorn_horn.color.set(p.horn);
            setDayEmissive(matByName.mat_unicorn_horn, g, 0.10);
            setNightEmissive(matByName.mat_unicorn_horn, g, 0.55);
        }
        if (matByName.mat_unicorn_gem) {
            matByName.mat_unicorn_gem.color.set(g);
            setDayEmissive(matByName.mat_unicorn_gem, g, 0.22);
            setNightEmissive(matByName.mat_unicorn_gem, g, 1.40);
        }
    });

    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-20, 20], y: [-35, 35], z: [-15, 15] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.84, 0.94, 0.045 * S, {
        proportionMode: 'heroic_steed',
        dorsalRidge: 0.04,
        sternalKeel: 0.14,
        bellyFlat: 0.06,
        muscleProfile: { pectoralBulge: 0.14, ribFluting: 0.06, flankTuck: 0.12, haunchFlare: 0.14 }
    });
    const torsoMesh = markNamedPart(makeMesh('unicorn_torso', torsoSpec.makeTorsoGeo(), matCoat));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    const bellyPatch = makeMesh('unicorn_ventral_patch', makeCurvedPatch(sMid.rx * 1.15, L.halfL * 1.28, 0.012 * S, 1.35, 0.18, { segX: 6, segY: 3, oval: 0.85 }), matVentral);
    bellyPatch.position.set(0, sMid.botY + 0.014 * S, 0);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bodyPivot.add(bellyPatch);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scap = makeMesh(`unicorn_scapula_${side}`, makeSmoothBlob(0.145 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.58, scaleY: 1.18, scaleZ: 1.05, seed: sgn > 0 ? 11 : 17 }), matCoat);
        scap.position.set(sgn * (sFront.rx * 0.78), sFront.cy - 0.02 * S, L.frontZ - 0.02 * S);
        bodyPivot.add(scap);
        blendSeamNormals(scap, null, torsoMesh, null, 0.08 * S);

        const haunch = makeMesh(`unicorn_haunch_${side}`, makeSmoothBlob(0.165 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleX: 0.62, scaleY: 1.22, scaleZ: 1.15, seed: sgn > 0 ? 23 : 29 }), matCoat);
        haunch.position.set(sgn * (sRear.rx * 0.76), sRear.cy + 0.01 * S, L.rearZ + 0.02 * S);
        bodyPivot.add(haunch);
        blendSeamNormals(haunch, null, torsoMesh, null, 0.09 * S);
    }

    const headSpec = {
        headProfile: 'equine_horse',
        headLen: L.headLen,
        craniumW: 0.205 * S,
        craniumH: 0.225 * S,
        snoutW: 0.110 * S,
        snoutH: 0.116 * S,
        snoutDrop: 0.036 * S
    };

    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matCoat, {
        scale: S, name: 'unicorn_neck', zNeck: L.halfL * 0.82,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.158 * S, rMid: 0.124 * S, rTip: 0.092 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });

    const maneUs = [0.14, 0.29, 0.44, 0.59, 0.74, 0.88];
    for (let i = 0; i < maneUs.length; i++) {
        const u = maneUs[i];
        const info = neckRes.evalNeckAt(u, -0.012 * S);
        const lockLen = (0.20 + 0.06 * Math.sin(u * Math.PI)) * S;
        const lockMat = i % 2 === 0 ? matMane : matManeHi;
        const driftX = (0.045 + (i % 2) * 0.022 + (rand() - 0.5) * 0.015) * S;
        const lockGeo = makeTaperedTube(
            [
                [0, 0, 0],
                [driftX * 0.55, 0.038 * S, -lockLen * 0.42],
                [driftX, -0.035 * S, -lockLen * 0.85],
                [driftX * 1.12, -0.095 * S, -lockLen]
            ],
            [0.036 * S, 0.046 * S, 0.030 * S, 0.008 * S],
            10, 7, { profile: 'ribbon', aspect: 1.55, normalHint: [0, 1, 0] }
        );
        const lockMesh = makeMesh(`unicorn_mane_lock_${i}`, lockGeo, lockMat);
        lockMesh.position.set(...info.localPos);
        info.bone.add(lockMesh);
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-30, 35], y: [-45, 45], z: [-20, 20] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [L.headPitch, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('unicorn_head', makeCreatureHeadLoft(headSpec), matCoat));
    headOffset.add(headMesh);

    buildCreatureFacialFeatures(headSpec, headMesh, headPivot, { skin: matCoat, trim: matMane, horn: matHorn }, {
        faceHost: headOffset, archetypeRole: 'equine_horse', irisColor: gemHex, pupilShape: 'horizontal', hasArticulatedJaw: false
    });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earAnchor = evalCreatureHeadPoint(headSpec, 0.16, sgn * 50, -0.010 * S);
        const earPivot = markNamedPart(makeBonePivot(`ear_${side}_pivot`, headOffset, earAnchor, {
            role: 'ear_twitch', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-20, 25], z: [-18, 18] }
        }));
        const earOffset = makeBoneOffset(earPivot, `ear_${side}_offset`, [-L.headPitch * 0.78, sgn * 0.18, sgn * 0.16], [0, 0, 0], { isPreview: false });
        const earOuter = makeMesh(`unicorn_ear_outer_${side}`, makeLatheProfile([
            [0, 0], [0.026 * S, 0.014 * S], [0.030 * S, 0.055 * S], [0.020 * S, 0.110 * S], [0.006 * S, 0.148 * S], [0, 0.156 * S]
        ], 10, [0.92, 1.0, 0.56]), matCoat);
        earOffset.add(earOuter);
        const earInner = makeMesh(`unicorn_ear_inner_${side}`, makeLatheProfile([
            [0, 0.018 * S], [0.018 * S, 0.032 * S], [0.014 * S, 0.095 * S], [0, 0.128 * S]
        ], 8, [0.76, 1.0, 0.34]), matVentral);
        earInner.position.set(0, 0.004 * S, 0.009 * S);
        earOffset.add(earInner);
    }

    const hornRootPt = evalCreatureHeadPoint(headSpec, 0.31, 0, -0.014 * S);
    const hornGroup = makeBoneOffset(headOffset, 'unicorn_horn_mount', [-L.headPitch * 0.68, 0, 0], hornRootPt, { isPreview: false });
    const hornGeo = makeLatheProfile([
        [0, 0],
        [L.rHornBase * 1.08, 0.016 * S],
        [L.rHornBase * 0.94, L.hornLen * 0.18],
        [L.rHornBase * 0.68, L.hornLen * 0.48],
        [L.rHornBase * 0.38, L.hornLen * 0.78],
        [L.rHornTip, L.hornLen * 0.96],
        [0, L.hornLen]
    ], 14);
    const hornMesh = markNamedPart(makeMesh('unicorn_spiral_horn', hornGeo, matHorn));
    hornGroup.add(hornMesh);

    const spiralGeo = wrapRibbonOnSurface(
        (_y, t) => L.rHornBase * (1.0 - 0.88 * t),
        0.018 * S, L.hornLen * 0.93,
        { turns: 3.5, samples: 44, thickness: 0.0065 * S, width: 0.011 * S, embed: 0.002 * S, profile: 'round' }
    );
    hornGroup.add(makeMesh('unicorn_horn_spiral_flute', spiralGeo, matArmor));

    const coronet = makeMesh('unicorn_horn_coronet', makeLatheProfile([
        [0, 0], [L.rHornBase * 1.48, 0.006 * S], [L.rHornBase * 1.56, 0.020 * S],
        [L.rHornBase * 1.24, 0.034 * S], [0, 0.036 * S]
    ], 12), matArmor);
    hornGroup.add(coronet);

    const browGem = makeMesh('unicorn_brow_star_gem', makeRoundedBox(0.032 * S, 0.020 * S, 0.008 * S, 1, 2.4), matGem);
    browGem.position.set(0, 0.020 * S, L.rHornBase * 1.38);
    browGem.rotation.z = Math.PI * 0.25;
    hornGroup.add(browGem);

    const forelockPt = evalCreatureHeadPoint(headSpec, 0.24, 24, -0.008 * S);
    const forelock = makeMesh('unicorn_forelock_l', makeTaperedTube([
        [0, 0, 0], [0.032 * S, 0.020 * S, 0.045 * S], [0.068 * S, -0.025 * S, 0.088 * S], [0.075 * S, -0.085 * S, 0.105 * S]
    ], [0.024 * S, 0.030 * S, 0.018 * S, 0.005 * S], 9, 6, { profile: 'ribbon', aspect: 1.4 }), matManeHi);
    forelock.position.set(...forelockPt);
    headOffset.add(forelock);

    if (armorTier >= 2) {
        const chamfron = markNamedPart(makeMesh('unicorn_chamfron', makeConformedHeadArmor(headSpec, {
            tStart: 0.42, tEnd: 0.88, clearance: 0.012 * S, thickness: 0.011 * S, spanAngleDeg: 72, crestHeight: 0.010 * S
        }), matArmor));
        headOffset.add(chamfron);
    }

    if (armorTier >= 1) {
        const noseRing = makeMesh('unicorn_bridle_noseband', makeTaperedTube([
            [-headSpec.snoutW * 0.56, -0.030 * S, L.headLen * 0.68],
            [-headSpec.snoutW * 0.50, 0.036 * S, L.headLen * 0.67],
            [0, 0.058 * S, L.headLen * 0.66],
            [headSpec.snoutW * 0.50, 0.036 * S, L.headLen * 0.67],
            [headSpec.snoutW * 0.56, -0.030 * S, L.headLen * 0.68]
        ], 0.009 * S, 12, 6, { profile: 'strap', aspect: 0.5 }), matLeather);
        headOffset.add(noseRing);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const cheekStrap = makeMesh(`unicorn_bridle_cheek_${side}`, makeTaperedTube([
                [sgn * headSpec.snoutW * 0.54, -0.030 * S, L.headLen * 0.68],
                [sgn * headSpec.craniumW * 0.48, 0.015 * S, L.headLen * 0.34],
                [sgn * headSpec.craniumW * 0.44, 0.072 * S, L.headLen * 0.12]
            ], 0.008 * S, 8, 6, { profile: 'strap', aspect: 0.5 }), matLeather);
            headOffset.add(cheekStrap);

            const bitRing = makeMesh(`unicorn_bit_ring_${side}`, makeLatheProfile([
                [0, -0.006 * S], [0.022 * S, -0.006 * S], [0.024 * S, 0], [0.022 * S, 0.006 * S], [0, 0.006 * S]
            ], 10), matArmor);
            bitRing.position.set(sgn * (headSpec.snoutW * 0.56), -0.036 * S, L.headLen * 0.70);
            bitRing.rotation.z = Math.PI * 0.5;
            headOffset.add(bitRing);
        }
    }

    const deg = Math.PI / 180;
    let frontLegLen = 0;
    let rearLegLen = 0;
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 11 : -19;
        const lowerX = isFront ? -15 : 40;
        const ankleX = isFront ? -10 : -21;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - 0.058 * S) / Math.max(0.6, cosSum);
        if (isFront) frontLegLen = totalDrop;
        else rearLegLen = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: (isFront ? 0.104 : 0.116) * S,
                rJoint: 0.068 * S,
                rEnd: 0.050 * S,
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

            const hoof = makeSculptedPawOrHoof(`hoof_${prefix}${side}`, 'equine_hoof', { primary: matCoat, claw: matHoof }, { scale: S });
            hoof.position.set(...leg.footLocalPos);
            hoof.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(hoof);

            const fetlock = makeMesh(`fetlock_tuft_${prefix}${side}`, makeTaperedTube([
                [0, 0.02 * S, -0.028 * S], [0, -0.05 * S, -0.055 * S], [0, -0.11 * S, -0.072 * S]
            ], [0.028 * S, 0.032 * S, 0.008 * S], 6, 6, { profile: 'ribbon', aspect: 1.3 }), matManeHi);
            fetlock.position.set(leg.footLocalPos[0], leg.footLocalPos[1] + 0.085 * S, leg.footLocalPos[2]);
            leg.ankleBone.add(fetlock);

            if (armorTier >= 3) {
                const greave = makeMesh(`leg_greave_${prefix}${side}`, makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.84,
                    clearance: 0.012 * S, flareTop: 0.009 * S, flareBot: 0.006 * S, radialSeg: 10
                }), matArmor);
                leg.lowerAttachFrame.add(greave);
            }
        }
    }

    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matMane, {
        scale: S, style: 'terrestrial', name: 'unicorn_tail',
        points: [[0, 0, 0], [0, -0.14 * S, -0.18 * S], [0, -0.38 * S, -0.26 * S], [0, -0.62 * S, -0.22 * S]],
        radii: [0.042 * S, 0.074 * S, 0.058 * S, 0.018 * S],
        boneCount: 3, bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-35, 35] } });
    }
    const tailRing = makeMesh('unicorn_tail_ring', makeLatheProfile([
        [0, -0.014 * S], [0.052 * S, -0.014 * S], [0.056 * S, 0], [0.052 * S, 0.014 * S], [0, 0.014 * S]
    ], 10), matArmor);
    tailRing.rotation.x = Math.PI * 0.42;
    tailRes.bones[0].add(tailRing);

    const tailStreamer = makeMesh('unicorn_tail_streamer', makeTaperedTube([
        [0, 0, -0.02 * S], [0.035 * S, -0.14 * S, -0.06 * S], [0.018 * S, -0.34 * S, -0.05 * S]
    ], [0.026 * S, 0.036 * S, 0.010 * S], 8, 6, { profile: 'ribbon', aspect: 1.45 }), matManeHi);
    tailRes.bones[1].add(tailStreamer);

    if (armorTier >= 1) {
        const caparison = markNamedPart(makeMesh('unicorn_saddlecloth', makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.28 * S, L.saddleZ + 0.24 * S, {
            thickness: 0.016 * S, clearance: 0.008 * S, spanAngleDeg: 136
        }), matCloth));
        bodyPivot.add(caparison);

        const saddleSeat = markNamedPart(makeMesh('unicorn_saddle_seat', makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.18 * S, L.saddleZ + 0.16 * S, {
            thickness: 0.020 * S, clearance: 0.024 * S, spanAngleDeg: 92
        }), matLeather));
        bodyPivot.add(saddleSeat);

        const pommelPt = torsoSpec.evalSurfaceAt(L.saddleZ + 0.17 * S, 0, 0.044 * S);
        const pommel = makeMesh('unicorn_saddle_pommel', makeRoundedBox(0.24 * S, 0.075 * S, 0.055 * S, 0.020 * S, 2, 2.4), matArmor);
        pommel.position.set(pommelPt[0], pommelPt[1], pommelPt[2]);
        pommel.rotation.x = -0.18;
        bodyPivot.add(pommel);

        const cantlePt = torsoSpec.evalSurfaceAt(L.saddleZ - 0.18 * S, 0, 0.052 * S);
        const cantle = makeMesh('unicorn_saddle_cantle', makeRoundedBox(0.28 * S, 0.092 * S, 0.060 * S, 0.022 * S, 2, 2.4), matLeather);
        cantle.position.set(cantlePt[0], cantlePt[1], cantlePt[2]);
        cantle.rotation.x = 0.24;
        bodyPivot.add(cantle);

        const girthPts = [];
        for (let i = 0; i <= 14; i++) {
            const ang = -Math.PI * 0.92 + (i / 14) * Math.PI * 1.84;
            girthPts.push(torsoSpec.evalSurfaceAt(L.saddleZ + 0.04 * S, ang, 0.010 * S));
        }
        bodyPivot.add(makeMesh('unicorn_girth_strap', makeTaperedTube(girthPts, 0.016 * S, 16, 6, { profile: 'strap', aspect: 0.45 }), matLeather));

        buildSaddleBedroll('unicorn_bedroll_r', torsoSpec, { cloth: matCloth, strap: matLeather, buckle: matArmor }, {
            scale: S, zCenter: L.saddleZ - 0.28 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const badgeFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.14 * S, sgn * Math.PI * 0.42, 0.026 * S);
            const badgeDisk = makeMesh(`unicorn_crest_plaque_${side}`, makeLatheProfile([
                [0, -0.006 * S], [0.066 * S, -0.006 * S], [0.068 * S, 0.006 * S], [0, 0.006 * S]
            ], 14), matArmor);
            badgeDisk.position.set(...badgeFrame.pos);
            badgeDisk.rotation.set(0, 0, -sgn * Math.PI * 0.5);
            bodyPivot.add(badgeDisk);
            mountSurfaceDecal(`unicorn_crest_decal_${side}`, badgeDisk, matCrestDecal, [0.118 * S, 0.118 * S], {
                face: '+y', shape: 'circle', surfaceOffset: 0.0045
            });
        }
    }

    if (armorTier >= 2) {
        const peytralPts = [];
        for (let i = 0; i <= 10; i++) {
            const ang = -Math.PI * 0.48 + (i / 10) * Math.PI * 0.96;
            const p = torsoSpec.evalSurfaceAt(L.halfL * 0.72, ang, 0.016 * S);
            peytralPts.push([p[0], p[1] - Math.cos(ang) * 0.12 * S, p[2] + Math.cos(ang) * 0.08 * S]);
        }
        bodyPivot.add(markNamedPart(makeMesh('unicorn_peytral_collar', makeTaperedTube(peytralPts, 0.024 * S, 14, 6, { profile: 'strap', aspect: 0.55 }), matArmor)));

        const chestMedallion = makeMesh('unicorn_chest_medallion', makeLatheProfile([
            [0, -0.010 * S], [0.056 * S, -0.010 * S], [0.060 * S, 0.012 * S], [0, 0.012 * S]
        ], 12), matArmor);
        chestMedallion.position.set(0, sFront.cy - 0.04 * S, L.halfL * 0.92);
        chestMedallion.rotation.x = Math.PI * 0.5;
        bodyPivot.add(chestMedallion);

        const chestGem = makeMesh('unicorn_chest_star_gem', makeRoundedBox(0.042 * S, 0.042 * S, 0.022 * S, 0.010 * S, 1, 2.4), matGem);
        chestGem.position.set(0, sFront.cy - 0.04 * S, L.halfL * 0.935);
        chestGem.rotation.z = Math.PI * 0.25;
        bodyPivot.add(chestGem);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const croupF = torsoSpec.evalSurfaceFrameAt(L.rearZ + 0.04 * S, sgn * Math.PI * 0.36, 0.014 * S);
            const croupGuard = makeMesh(`unicorn_croup_plate_${side}`, makeRoundedBox(0.024 * S, 0.16 * S, 0.22 * S, 0.010 * S, 2, 2.4), matArmor);
            croupGuard.position.set(...croupF.pos);
            croupGuard.rotation.set(0, sgn * 0.16, -sgn * 0.35);
            bodyPivot.add(croupGuard);
        }
    }

    if (armorTier >= 3) {
        const satF = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.26 * S, Math.PI * 0.44, 0.026 * S);
        const satchel = markNamedPart(makeMesh('unicorn_arcane_satchel_l', makeRoundedBox(0.085 * S, 0.15 * S, 0.18 * S, 0.020 * S, 2, 2.4), matLeather));
        satchel.position.set(...satF.pos);
        satchel.rotation.set(0, 0.10, -0.22);
        bodyPivot.add(satchel);

        const vial = makeMesh('unicorn_arcane_vial_l', makeLatheProfile([
            [0, 0], [0.022 * S, 0.012 * S], [0.026 * S, 0.048 * S], [0.012 * S, 0.072 * S], [0, 0.076 * S]
        ], 10), matGem);
        vial.position.set(satF.pos[0] + 0.036 * S, satF.pos[1] - 0.015 * S, satF.pos[2] + 0.035 * S);
        bodyPivot.add(vial);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const shF = torsoSpec.evalSurfaceFrameAt(L.frontZ + 0.04 * S, sgn * Math.PI * 0.44, 0.018 * S);
            const pauldron = makeMesh(`unicorn_shoulder_plate_${side}`, makeRoundedBox(0.028 * S, 0.17 * S, 0.20 * S, 0.012 * S, 2, 2.4), matArmor);
            pauldron.position.set(...shF.pos);
            pauldron.rotation.set(0, -sgn * 0.14, -sgn * 0.28);
            bodyPivot.add(pauldron);
        }
    }

    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, (armorTier >= 1 ? 0.052 : 0.018) * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stPivot = mountPivotAtLocal(`stirrup_${side}_pivot`, bodyPivot, [sgn * (sMid.rx + 0.026 * S), sMid.cy + 0.04 * S, L.saddleZ + 0.05 * S], {
            role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 35], z: [-15, 25] }
        });
        const strapMat = armorTier >= 1 ? matLeather : matMane;
        const ironMat = armorTier >= 1 ? matArmor : matHoof;
        const strap = makeMesh(`stirrup_strap_${side}`, makeRoundedBox(0.016 * S, 0.28 * S, 0.026 * S, 0.006 * S, 1, 2.2), strapMat);
        strap.position.set(0, -0.14 * S, 0);
        stPivot.add(strap);
        const iron = makeMesh(`stirrup_iron_${side}`, makeRoundedBox(0.024 * S, 0.085 * S, 0.092 * S, 0.012 * S, 1, 2.6), ironMat);
        iron.position.set(0, -0.31 * S, 0);
        stPivot.add(iron);
        addSocket(`stirrup_${side}`, stPivot, [0, -0.34 * S, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });
        addSocket(`bridle_${side}`, headOffset, [sgn * (headSpec.snoutW * 0.58), -0.036 * S, L.headLen * 0.70], [0, 0, 0], { accepts: ['reins_anchor'] });
        addSocket(`saddlebag_${side}`, bodyPivot, [sgn * (sMid.rx + 0.04 * S), sMid.cy + 0.02 * S, L.saddleZ - 0.26 * S], [0, 0, 0], { accepts: ['prop_small', 'pickup'] });
    }

    addSocket('head_top', headOffset, [0, 0.14 * S, 0.05 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', headOffset, [0, -0.055 * S, L.headLen * 0.84], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(animGroup, { name: 'col_unicorn_torso', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });
    addCollider({
        name: 'col_unicorn_head', type: 'sphere', parentNode: headPivot,
        center: [0, 0.04 * S, L.headLen * 0.35], radius: 0.22 * S, layer: 'creature'
    });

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
            stirrupDropY: Number((0.35 * S).toFixed(4))
        }
    });
}