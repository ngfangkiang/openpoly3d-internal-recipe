// Asset: battle_boar_mount | Pack: mounts_riding | OpenPoly3D V1.0 Recipe
// Archetype: creature_mount (quadruped_mount) | Rig: quadruped_creature | Vinyl-Chibi Warboar
// Features: 3-zone muscular torso, sweeping tusks, conformed barding tiers 0-3, swinging stirrups, asymmetric bedroll/satchel

export const meta = {
    id: 'battle_boar_mount',
    name: 'Battle Boar Mount',
    pack: 'mounts_riding',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.2, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['rideable_mount', 'equippable_sockets'],
    sceneTags: ['mount', 'boar', 'warboar', 'fantasy', 'quadruped', 'armored'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'iron_tusk', options: ['iron_tusk', 'crimson_clan', 'ashen_frost'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.56, min: 1.38, max: 1.76, step: 0.06 },
        tuskScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.7, max: 1.45, step: 0.05 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Iron Tusk Warboar', values: { colorway: 'iron_tusk', accentColor: '', bodyLength: 1.56, tuskScale: 1.0, armorTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Wild Young Boar', values: { colorway: 'iron_tusk', accentColor: '', bodyLength: 1.38, tuskScale: 0.75, armorTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Warchief Siege Boar', values: { colorway: 'crimson_clan', accentColor: '', bodyLength: 1.76, tuskScale: 1.4, armorTier: 3, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Frost Rune Boar', values: { colorway: 'ashen_frost', accentColor: '#00E5FF', bodyLength: 1.58, tuskScale: 1.15, armorTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Outrider Scout Boar', values: { colorway: 'crimson_clan', accentColor: '#FF9E2C', bodyLength: 1.62, tuskScale: 1.25, armorTier: 1, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['dwarf_veteran_rider', 'war_cleaver_axe', 'viking_longhouse', 'ironbound_supply_chest'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeBonePivot, makeBoneOffset, mountPivotAtLocal,
        createCreatureTorsoSpec, blendSeamNormals, evalCreatureHeadPoint, makeCreatureHeadLoft,
        buildCreatureFacialFeatures, buildCreatureNeck, buildCreatureTail,
        makeConformedHeadArmor, makeConformedSaddlePad, buildSaddleBedroll,
        makeSkinnedLimb, makeConformedLimbCuff, makeSculptedPawOrHoof,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeSmoothBlob,
        makeStrutBetween, makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['iron_tusk', 'crimson_clan', 'ashen_frost'], 'iron_tusk');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.38, 1.76, 1.56);
    const tuskScale = clamp(options.tuskScale, 0.7, 1.45, 1.0);
    const armorTier = clampInt(options.armorTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, tuskScale, armorTier, nightMode, scale: S });

    const PALETTES = {
        iron_tusk: {
            hide: '#53433A', belly: '#8C7564', bristle: '#28201C', snout: '#785B52',
            ivory: '#EFE5CE', leather: '#5A3A22', cloth: '#9E3232', iron: '#4B535E',
            brass: '#D4A24C', rune: '#FF9E2C', eye: '#D97B1E'
        },
        crimson_clan: {
            hide: '#3E2D2A', belly: '#755A51', bristle: '#1F1616', snout: '#6E4B46',
            ivory: '#F2E7CF', leather: '#4D2C1D', cloth: '#B82E3A', iron: '#3A414A',
            brass: '#DCA644', rune: '#FF4B2B', eye: '#E85525'
        },
        ashen_frost: {
            hide: '#5E6874', belly: '#9BA6B2', bristle: '#2C333D', snout: '#7B828E',
            ivory: '#F0F5FA', leather: '#3C3532', cloth: '#2D5F8A', iron: '#667585',
            brass: '#C9B37E', rune: '#00E5FF', eye: '#29B6F6'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.iron_tusk;
    const runeHex = resolveHex(accentColor, pal.rune);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.37 * S,
        chestRy: 0.40 * S,
        hipY: 0.76 * S,
        frontZ: bodyLength * 0.29 * S,
        rearZ: -bodyLength * 0.31 * S,
        saddleZ: -0.02 * S,
        headLen: 0.52 * S,
        neckH: 0.22 * S,
        neckFwd: 0.27 * S,
        tuskScale,
        armorTier
    });

    const matHide = makeMat('mat_boar_hide', 'organic_skin', { color: pal.hide, roughness: 0.64, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matBelly = makeMat('mat_boar_belly', 'organic_skin', { color: pal.belly, roughness: 0.68, metalness: 0.02, microKind: 'hide_wrinkle' });
    const matBristle = makeMat('mat_boar_bristle', 'cloth_accent', { color: pal.bristle, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matSnout = makeMat('mat_boar_snout', 'organic_skin', { color: pal.snout, roughness: 0.46, metalness: 0.03 });
    const matIvory = makeMat('mat_boar_ivory', 'primary_surface', { color: pal.ivory, roughness: 0.38, metalness: 0.04, microKind: 'horn_bone' });
    const matLeather = makeMat('mat_boar_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matCloth = makeMat('mat_boar_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matIron = makeMat('mat_boar_iron', 'metal_hardware', { color: pal.iron, roughness: 0.29, metalness: 0.56, hdrMetalness: 0.88, weathering: 'subtle' });
    const matBrass = makeMat('mat_boar_brass', 'metal_hardware', { color: pal.brass, roughness: 0.25, metalness: 0.58, hdrMetalness: 0.92 });
    const matHoof = makeMat('mat_boar_hoof', 'stone_mineral', { color: '#272320', roughness: 0.50, metalness: 0.06, microKind: 'horn_bone' });
    const matRune = makeMat('mat_boar_rune', 'emissive_core', {
        color: runeHex, roughness: 0.14, metalness: 0.10,
        emissive: runeHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: runeHex, dayEmissiveIntensity: 0.25,
        nightEmissive: runeHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const clanEmblemMat = makeCanvasDecal('mat_boar_emblem', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5, cy = h * 0.5, rOuter = w * 0.46;
        ctx.fillStyle = pal.cloth;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.brass;
        ctx.lineWidth = w * 0.07;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = pal.ivory;
        ctx.lineWidth = w * 0.075;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(cx - w * 0.12, cy + h * 0.04, w * 0.22, Math.PI * 0.15, Math.PI * 0.95);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx + w * 0.12, cy + h * 0.04, w * 0.22, Math.PI * 0.05, Math.PI * 0.85);
        ctx.stroke();
        ctx.fillStyle = runeHex;
        ctx.beginPath();
        ctx.moveTo(cx, cy - h * 0.24);
        ctx.lineTo(cx + w * 0.09, cy - h * 0.06);
        ctx.lineTo(cx, cy + h * 0.06);
        ctx.lineTo(cx - w * 0.09, cy - h * 0.06);
        ctx.closePath();
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.55, metalness: 0.15 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.iron_tusk;
        const g = rHex(applied.accentColor, p.rune);
        if (matByName.mat_boar_hide) matByName.mat_boar_hide.color.set(p.hide);
        if (matByName.mat_boar_belly) matByName.mat_boar_belly.color.set(p.belly);
        if (matByName.mat_boar_bristle) matByName.mat_boar_bristle.color.set(p.bristle);
        if (matByName.mat_boar_snout) matByName.mat_boar_snout.color.set(p.snout);
        if (matByName.mat_boar_leather) matByName.mat_boar_leather.color.set(p.leather);
        if (matByName.mat_boar_cloth) matByName.mat_boar_cloth.color.set(p.cloth);
        if (matByName.mat_boar_iron) matByName.mat_boar_iron.color.set(p.iron);
        if (matByName.mat_boar_brass) matByName.mat_boar_brass.color.set(p.brass);
        if (matByName.mat_boar_rune) {
            matByName.mat_boar_rune.color.set(g);
            setDayEmissive(matByName.mat_boar_rune, g, 0.25);
            setNightEmissive(matByName.mat_boar_rune, g, 1.45);
        }
    });

    // ---- 1. Root Body Pivot & 3-Zone Muscular Boar Torso ----
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-18, 18], y: [-32, 32], z: [-14, 14] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.94, 0.88, 0.055 * S, {
        proportionMode: 'chibi_steed',
        dorsalRidge: 0.09,
        sternalKeel: 0.10,
        bellyFlat: 0.14,
        muscleProfile: { pectoralBulge: 0.16, ribFluting: 0.06, flankTuck: 0.08, haunchFlare: 0.14 }
    });
    const torsoMesh = markNamedPart(makeMesh('boar_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 20, radialSeg: 18 }), matHide));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    // Ventral countershading belly patch (z strictly within [-halfL*0.80, +halfL*0.80])
    const bellyGeo = makeCurvedPatch(sMid.rx * 1.16, L.len * 0.56, 0.016 * S, 1.45 / S, 0.25 / S, { segX: 6, segY: 3, oval: 0.85 });
    const bellyPatch = makeMesh('boar_belly_patch', bellyGeo, matBelly);
    bellyPatch.position.set(0, sMid.botY + 0.008 * S, 0.02 * S);
    bellyPatch.rotation.x = Math.PI * 0.5;
    bodyPivot.add(bellyPatch);

    // Static muscular shoulder & haunch masses blended into torso
    bodyPivot.updateMatrixWorld(true);
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const shGeo = makeSmoothBlob(0.19 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 0.78, scaleY: 1.08, scaleZ: 1.12, seed: sgn > 0 ? 11 : 17 });
        const shMesh = makeMesh(`boar_shoulder_mass_${side}`, shGeo, matHide);
        shMesh.position.set(sgn * (sFront.rx * 0.72), sFront.cy + 0.02 * S, L.frontZ + 0.02 * S);
        bodyPivot.add(shMesh);
        shMesh.updateMatrixWorld(true);
        blendSeamNormals(shMesh, shMesh.matrixWorld, torsoMesh, torsoMesh.matrixWorld, 0.09 * S);

        const hGeo = makeSmoothBlob(0.18 * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 0.76, scaleY: 1.05, scaleZ: 1.08, seed: sgn > 0 ? 23 : 29 });
        const hMesh = makeMesh(`boar_haunch_mass_${side}`, hGeo, matHide);
        hMesh.position.set(sgn * (sRear.rx * 0.70), sRear.cy + 0.01 * S, L.rearZ - 0.02 * S);
        bodyPivot.add(hMesh);
        hMesh.updateMatrixWorld(true);
        blendSeamNormals(hMesh, hMesh.matrixWorld, torsoMesh, torsoMesh.matrixWorld, 0.09 * S);
    }

    // ---- 2. Thick Boar Neck, Head, Flat Snout, Tusks & Ears ----
    const headSpec = {
        headProfile: 'canine_fox',
        headLen: L.headLen,
        craniumW: 0.28 * S,
        craniumH: 0.27 * S,
        snoutW: 0.155 * S,
        snoutH: 0.145 * S,
        snoutDrop: 0.032 * S,
        browRidge: 0.032 * S,
        cheekboneFlare: 0.038 * S
    };

    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matHide, {
        scale: S, name: 'boar_neck',
        zNeck: L.halfL * 0.80, neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.23 * S, rMid: 0.195 * S, rTip: 0.16 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-28, 32], y: [-38, 38], z: [-18, 18] }
    }));
    const headPitch = 0.22;
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [headPitch, 0, 0], [0, 0, 0], { isPreview: false });

    const headMesh = markNamedPart(makeMesh('boar_head', makeCreatureHeadLoft(headSpec), matHide));
    headOffset.add(headMesh);

    const faceRes = buildCreatureFacialFeatures(
        headSpec, headMesh, headPivot,
        { skin: matHide, trim: matBristle, horn: matIvory, nostril: matLeather, trimDark: matIron },
        {
            faceHost: headOffset, archetypeRole: 'canine_fox',
            irisColor: pal.eye, pupilShape: 'horizontal',
            hasArticulatedJaw: true, jawOpenRatio: 0.0,
            browFierceness: 0.78, skipNose: true, fangPairs: 1
        }
    );

    // Sculpted flat boar snout disc + nostrils + optional brass nose ring
    const snoutDiscGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0.002 * S], [0.076 * S, 0.022 * S], [0.068 * S, 0.044 * S], [0.048 * S, 0.048 * S], [0, 0.046 * S]
    ], 14, [1.14, 1.0, 0.92]);
    const snoutDisc = markNamedPart(makeMesh('boar_snout_disc', snoutDiscGeo, matSnout));
    snoutDisc.position.set(0, -0.026 * S, L.headLen * 0.78);
    snoutDisc.rotation.x = Math.PI * 0.44;
    headOffset.add(snoutDisc);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const nostGeo = makeLatheProfile([[0, 0], [0.015 * S, 0.002 * S], [0.014 * S, 0.014 * S], [0, 0.016 * S]], 8);
        const nost = makeMesh(`boar_nostril_${side}`, nostGeo, matBristle);
        nost.position.set(sgn * 0.028 * S, -0.022 * S, L.headLen * 0.865);
        nost.rotation.x = Math.PI * 0.44;
        headOffset.add(nost);
    }

    if (armorTier >= 1) {
        const ringPts = [];
        const rRing = 0.036 * S;
        for (let i = 0; i <= 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            ringPts.push([Math.cos(a) * rRing, -Math.sin(a) * rRing - rRing * 0.75, 0]);
        }
        const noseRing = makeMesh('boar_nose_ring', makeTaperedTube(ringPts, 0.0075 * S, 12, 8, { closed: true }), matBrass);
        noseRing.position.set(0, -0.056 * S, L.headLen * 0.84);
        noseRing.rotation.x = 0.25;
        headOffset.add(noseRing);
    }

    // Signature Sweeping Warboar Tusks (lower curved tusks + upper whetters + iron bands)
    const ts = L.tuskScale;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const rootPt = evalCreatureHeadPoint(headSpec, 0.66, sgn * 116, -0.018 * S);
        const tuskPts = [
            [0, 0, 0],
            [sgn * 0.058 * S * ts, -0.006 * S * ts, 0.068 * S * ts],
            [sgn * 0.118 * S * ts, 0.048 * S * ts, 0.125 * S * ts],
            [sgn * 0.132 * S * ts, 0.145 * S * ts, 0.148 * S * ts],
            [sgn * 0.108 * S * ts, 0.228 * S * ts, 0.132 * S * ts]
        ];
        const tuskGeo = makeTaperedTube(tuskPts, [0.030 * S * ts, 0.026 * S * ts, 0.020 * S * ts, 0.012 * S * ts, 0.003 * S], 14, 8);
        const tuskMesh = markNamedPart(makeMesh(`boar_tusk_${side}`, tuskGeo, matIvory));
        tuskMesh.position.set(...rootPt);
        headOffset.add(tuskMesh);

        // Smaller upper whetter tusk
        const wRoot = evalCreatureHeadPoint(headSpec, 0.58, sgn * 104, -0.014 * S);
        const wPts = [
            [0, 0, 0],
            [sgn * 0.038 * S * ts, -0.010 * S * ts, 0.032 * S * ts],
            [sgn * 0.062 * S * ts, 0.024 * S * ts, 0.052 * S * ts]
        ];
        const whetter = makeMesh(`boar_whetter_${side}`, makeTaperedTube(wPts, [0.017 * S * ts, 0.012 * S * ts, 0.003 * S], 8, 6), matIvory);
        whetter.position.set(...wRoot);
        headOffset.add(whetter);

        if (armorTier >= 2) {
            const bandGeo = makeLatheProfile([
                [0, 0], [0.027 * S * ts, 0], [0.029 * S * ts, 0.018 * S], [0.025 * S * ts, 0.032 * S], [0, 0.032 * S]
            ], 10);
            const band = makeMesh(`boar_tusk_band_${side}`, bandGeo, matIron);
            band.position.set(
                rootPt[0] + sgn * 0.088 * S * ts,
                rootPt[1] + 0.022 * S * ts,
                rootPt[2] + 0.098 * S * ts
            );
            band.rotation.set(0.55, 0, -sgn * 0.72);
            headOffset.add(band);
        }
    }

    // Articulated Pointed Boar Ears (counter-pitched upright + asymmetric left ear ring)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earAnchor = evalCreatureHeadPoint(headSpec, 0.20, sgn * 56, -0.014 * S);
        const earPivot = mountPivotAtLocal(`ear_${side}_pivot`, headOffset, earAnchor, {
            role: 'ear_twitch', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-20, 20], z: [-22, 22] }
        });
        const earH = (side === 'r' ? 0.135 : 0.15) * S;
        const earGeo = makeCurvedPatch(0.088 * S, earH, 0.016 * S, 2.2 / S, 0.8 / S, { segX: 5, segY: 4, oval: 0.78 });
        const earMesh = makeMesh(`boar_ear_${side}`, earGeo, matHide);
        earMesh.position.set(sgn * 0.018 * S, earH * 0.44, -0.01 * S);
        earMesh.rotation.set(-headPitch * 0.80, sgn * 0.42, -sgn * 0.34);
        earPivot.add(earMesh);

        if (side === 'l') {
            const eRingPts = [];
            const rEarRing = 0.018 * S;
            for (let i = 0; i <= 10; i++) {
                const a = (i / 10) * Math.PI * 2;
                eRingPts.push([Math.cos(a) * rEarRing, Math.sin(a) * rEarRing, 0]);
            }
            const earRing = makeMesh('boar_ear_ring_l', makeTaperedTube(eRingPts, 0.004 * S, 10, 6, { closed: true }), matBrass);
            earRing.position.set(0.052 * S, earH * 0.62, -0.008 * S);
            earRing.rotation.y = 0.65;
            earPivot.add(earRing);
        }
    }

    // Brow Rune Gem & Conformed Head Armor (armorTier >= 2)
    if (armorTier >= 2) {
        const chamfronGeo = makeConformedHeadArmor(headSpec, {
            tStart: 0.16, tEnd: 0.72, clearance: 0.012 * S, thickness: 0.014 * S,
            spanAngleDeg: 74, crestHeight: 0.018 * S
        });
        headOffset.add(markNamedPart(makeMesh('boar_chamfron', chamfronGeo, matIron)));

        if (armorTier >= 3) {
            const crestPts = [
                evalCreatureHeadPoint(headSpec, 0.22, 0, 0.044 * S),
                evalCreatureHeadPoint(headSpec, 0.42, 0, 0.072 * S),
                evalCreatureHeadPoint(headSpec, 0.62, 0, 0.048 * S)
            ];
            const browCrest = makeMesh('boar_brow_crest', makeTaperedTube(crestPts, [0.014 * S, 0.022 * S, 0.009 * S], 10, 6, { profile: 'd_trim' }), matBrass);
            headOffset.add(browCrest);
        }
    }
    const gemPt = evalCreatureHeadPoint(headSpec, 0.36, 0, armorTier >= 2 ? 0.048 * S : 0.012 * S);
    const browGem = makeMesh('boar_brow_rune', makeRoundedBox(0.036 * S, 0.044 * S, 0.022 * S, 0.009 * S, 1, 2.4), matRune);
    browGem.position.set(...gemPt);
    browGem.rotation.x = 0.25;
    headOffset.add(browGem);

    // ---- 3. Coarse Dorsal Bristle Mane (Strictly Clear of Rider Seat |z - saddleZ| <= 0.14*S) ----
    for (const [idx, u] of [0.22, 0.48, 0.74].entries()) {
        const nk = neckRes.evalNeckAt(u, 0.018 * S);
        const tuftGeo = makeTaperedTube(
            [[0, 0, 0], [0, 0.068 * S, -0.026 * S], [0, 0.125 * S, -0.068 * S]],
            [0.036 * S, 0.026 * S, 0.006 * S], 8, 6, { profile: 'ribbon', aspect: 0.55 }
        );
        const tuft = makeMesh(`boar_neck_bristle_${idx}`, tuftGeo, matBristle);
        tuft.position.set(...nk.localPos);
        tuft.rotation.z = (rand() - 0.5) * 0.08;
        nk.bone.add(tuft);
    }

    const dorsalZs = [L.halfL * 0.68, L.halfL * 0.50, L.halfL * 0.34, L.saddleZ - 0.28 * S, L.saddleZ - 0.44 * S];
    for (const [idx, zB] of dorsalZs.entries()) {
        if (Math.abs(zB - L.saddleZ) <= 0.16 * S) continue;
        const surf = torsoSpec.evalSurfaceAt(zB, 0, -0.012 * S);
        const hScale = zB > L.saddleZ ? 1.05 : 0.75;
        const bGeo = makeTaperedTube(
            [[0, 0, 0], [0, 0.075 * S * hScale, -0.032 * S], [0, 0.135 * S * hScale, -0.075 * S]],
            [0.040 * S, 0.028 * S, 0.006 * S], 8, 6, { profile: 'ribbon', aspect: 0.52 }
        );
        const bMesh = makeMesh(`boar_dorsal_bristle_${idx}`, bGeo, matBristle);
        bMesh.position.set(...surf);
        bMesh.rotation.z = (rand() - 0.5) * 0.07;
        bodyPivot.add(bMesh);
    }

    // ---- 4. Sturdy Quadruped Legs, Cloven Hooves & Conformed Shin Greaves ----
    const deg = Math.PI / 180;
    let frontLegLen = 0.65 * S;
    let rearLegLen = 0.65 * S;
    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 11 : -20;
        const lowerX = isFront ? -15 : 40;
        const ankleX = isFront ? -6 : -20;
        const a1 = restX * deg, a2 = (restX + lowerX) * deg, a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.43 + Math.cos(a2) * 0.35 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - 0.055 * S) / Math.max(0.6, cosSum);
        if (isFront) frontLegLen = totalDrop;
        else rearLegLen = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matHide, {
                digitigrade: true,
                upperLen: totalDrop * 0.43, lowerLen: totalDrop * 0.35, tarsusLen: totalDrop * 0.22,
                rTop: 0.132 * S, rJoint: 0.088 * S, rEnd: 0.068 * S,
                chubbyFlare: 0.22, profile: 'anatomical_leg', isLeg: true,
                origin: [sgn * (sLeg.rx * 0.72), originY, zPos],
                restAngleXDeg: restX, lowerBendXDeg: lowerX, ankleBendXDeg: ankleX,
                upperBoneName: `leg_${prefix}${side}_pivot`,
                lowerBoneName: `shin_${prefix}${side}_pivot`,
                ankleBoneName: `ankle_${prefix}${side}_pivot`,
                parent: bodyPivot
            });
            registerJoint(leg.upperBone, leg.jointSpecs.upper);
            registerJoint(leg.lowerBone, leg.jointSpecs.lower);
            registerJoint(leg.ankleBone, leg.jointSpecs.ankle);

            const hoof = makeSculptedPawOrHoof(`hoof_${prefix}${side}`, 'equine_hoof', { primary: matHide, claw: matHoof }, { scale: S * 1.12 });
            hoof.position.set(...leg.footLocalPos);
            hoof.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(hoof);

            if (armorTier >= 2) {
                const greaveGeo = makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.16, yEndFrac: 0.78,
                    clearance: 0.012 * S, flareTop: 0.008 * S, flareBot: 0.006 * S, radialSeg: 10
                });
                const greave = makeMesh(`boar_greave_${prefix}${side}`, greaveGeo, matIron);
                leg.lowerAttachFrame.add(greave);
            }
        }
    }

    // ---- 5. Muscular Curled Boar Tail & Tip Tuft ----
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matHide, {
        scale: S, style: 'terrestrial', name: 'boar_tail',
        points: [[0, 0, 0], [0, -0.05 * S, -0.11 * S], [0.015 * S, -0.14 * S, -0.19 * S], [0.025 * S, -0.10 * S, -0.25 * S]],
        radii: [0.042 * S, 0.032 * S, 0.024 * S, 0.016 * S],
        boneCount: 3, bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-25, 30], y: [-38, 38] } });
    }
    const tailTuftGeo = makeLatheProfile([[0, 0], [0.026 * S, 0.03 * S], [0.036 * S, 0.08 * S], [0.016 * S, 0.13 * S], [0, 0.15 * S]], 8);
    const tailTuft = makeMesh('boar_tail_tuft', tailTuftGeo, matBristle);
    tailTuft.position.set(0, 0, 0);
    tailTuft.rotation.x = -Math.PI * 0.65;
    tailRes.tipBone.add(tailTuft);

    // ---- 6. Saddle, Pommel/Cantle, Asymmetric Bedroll & Satchel (armorTier >= 1) ----
    if (armorTier >= 1) {
        const blanketGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.27 * S, L.saddleZ + 0.25 * S, {
            thickness: 0.014 * S, clearance: 0.008 * S, spanAngleDeg: 118
        });
        bodyPivot.add(markNamedPart(makeMesh('boar_saddle_blanket', blanketGeo, matCloth)));

        const saddleGeo = makeConformedSaddlePad(torsoSpec, L.saddleZ - 0.21 * S, L.saddleZ + 0.19 * S, {
            thickness: 0.022 * S, clearance: 0.024 * S, spanAngleDeg: 86
        });
        bodyPivot.add(markNamedPart(makeMesh('boar_saddle_leather', saddleGeo, matLeather)));

        // Sculpted front pommel & rear cantle bolsters (clear of seat center)
        const pomPt = torsoSpec.evalSurfaceAt(L.saddleZ + 0.18 * S, 0, 0.056 * S);
        const pommel = makeMesh('boar_saddle_pommel', makeRoundedBox(0.24 * S, 0.085 * S, 0.075 * S, 0.022 * S, 2, 2.3), matLeather);
        pommel.position.set(...pomPt);
        pommel.rotation.x = -0.22;
        bodyPivot.add(pommel);

        const cantPt = torsoSpec.evalSurfaceAt(L.saddleZ - 0.20 * S, 0, 0.068 * S);
        const cantle = makeMesh('boar_saddle_cantle', makeRoundedBox(0.28 * S, 0.115 * S, 0.082 * S, 0.024 * S, 2, 2.3), matLeather);
        cantle.position.set(...cantPt);
        cantle.rotation.x = 0.28;
        bodyPivot.add(cantle);

        // Hero Asymmetry #1: Rolled expedition bedroll on RIGHT flank
        buildSaddleBedroll('boar_bedroll_r', torsoSpec, { cloth: matCloth, strap: matLeather, buckle: matBrass }, {
            scale: S, zCenter: L.saddleZ - 0.22 * S, placement: 'flank_longitudinal', side: 'r', parent: bodyPivot
        });

        // Hero Asymmetry #2: War-satchel + Clan Emblem Boss on LEFT flank
        const satchFrame = torsoSpec.evalSurfaceFrameAt(L.saddleZ - 0.18 * S, Math.PI * 0.46, 0.044 * S);
        const satchel = markNamedPart(makeMesh('boar_war_satchel_l', makeRoundedBox(0.24 * S, 0.18 * S, 0.10 * S, 0.024 * S, 2, 2.3), matLeather));
        satchel.position.set(...satchFrame.pos);
        satchel.rotation.set(...satchFrame.rotLongitudinal);
        bodyPivot.add(satchel);

        const clasp = makeMesh('boar_satchel_clasp', makeRoundedBox(0.044 * S, 0.048 * S, 0.024 * S, 0.008 * S, 1, 2.4), matBrass);
        clasp.position.set(0, 0.015 * S, 0.052 * S);
        satchel.add(clasp);

        mountSurfaceDecal('boar_clan_emblem_decal', satchel, clanEmblemMat, [0.135 * S, 0.135 * S], {
            face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, -0.01 * S]
        });
    }

    // ---- 7. Heavy War Barding, Chest Plate & War-Lantern (armorTier >= 2 & 3) ----
    if (armorTier >= 2) {
        // Pectoral chest armor + brass boss & rune core
        const chestGeo = makeCurvedPatch(sFront.rx * 1.38, sFront.ry * 0.92, 0.018 * S, 1.55 / S, 0.65 / S, { segX: 6, segY: 4, oval: 0.72 });
        const chestPlate = markNamedPart(makeMesh('boar_chest_barding', chestGeo, matIron));
        chestPlate.position.set(0, sFront.cy - 0.02 * S, L.halfL * 0.86);
        chestPlate.rotation.x = 0.24;
        bodyPivot.add(chestPlate);

        const chestBossGeo = makeLatheProfile([[0, 0], [0.068 * S, 0], [0.064 * S, 0.016 * S], [0.042 * S, 0.026 * S], [0, 0.028 * S]], 12);
        const chestBoss = makeMesh('boar_chest_boss', chestBossGeo, matBrass);
        chestBoss.position.set(0, sFront.cy - 0.01 * S, L.halfL * 0.885);
        chestBoss.rotation.x = Math.PI * 0.5 + 0.24;
        bodyPivot.add(chestBoss);

        const chestRune = makeMesh('boar_chest_rune', makeRoundedBox(0.042 * S, 0.042 * S, 0.024 * S, 0.010 * S, 1, 2.4), matRune);
        chestRune.position.set(0, sFront.cy - 0.005 * S, L.halfL * 0.91);
        chestRune.rotation.set(0.24, 0, Math.PI * 0.25);
        bodyPivot.add(chestRune);

        // Twin shoulder flank barding plates
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const shF = torsoSpec.evalSurfaceFrameAt(L.frontZ + 0.01 * S, sgn * Math.PI * 0.44, 0.016 * S);
            const plateGeo = makeCurvedPatch(0.32 * S, 0.26 * S, 0.018 * S, 0.9 / S, 0.7 / S, { segX: 5, segY: 4, oval: 0.65 });
            const plate = makeMesh(`boar_shoulder_plate_${side}`, plateGeo, matIron);
            plate.position.set(...shF.pos);
            plate.rotation.set(...shF.rotLongitudinal);
            bodyPivot.add(plate);

            const rimStud = makeMesh(`boar_shoulder_stud_${side}`, makeRoundedBox(0.046 * S, 0.046 * S, 0.022 * S, 0.010 * S, 1, 2.4), matBrass);
            rimStud.position.set(0, 0.02 * S, 0.014 * S);
            rimStud.rotation.z = Math.PI * 0.25;
            plate.add(rimStud);
        }
    }

    if (armorTier >= 3) {
        // Croup rear flank barding plates
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const crF = torsoSpec.evalSurfaceFrameAt(L.rearZ - 0.02 * S, sgn * Math.PI * 0.42, 0.016 * S);
            const cPlateGeo = makeCurvedPatch(0.28 * S, 0.22 * S, 0.018 * S, 0.85 / S, 0.65 / S, { segX: 5, segY: 4, oval: 0.68 });
            const cPlate = makeMesh(`boar_croup_plate_${side}`, cPlateGeo, matIron);
            cPlate.position.set(...crF.pos);
            cPlate.rotation.set(...crF.rotLongitudinal);
            bodyPivot.add(cPlate);
        }

        // Asymmetric Clan War-Lantern Bracket on left rear cantle
        const postBase = torsoSpec.evalSurfaceAt(L.saddleZ - 0.26 * S, 0.48, -0.015 * S);
        const postTop = [postBase[0] + 0.06 * S, postBase[1] + 0.34 * S, postBase[2] - 0.06 * S];
        const armTip = [postTop[0] + 0.04 * S, postTop[1] + 0.02 * S, postTop[2] - 0.12 * S];
        makeStrutBetween('boar_lantern_post', postBase, postTop, [0.016 * S, 0.013 * S], matIron, { parent: bodyPivot, embed: 0.015 * S });
        makeStrutBetween('boar_lantern_arm', postTop, armTip, [0.012 * S, 0.010 * S], matIron, { parent: bodyPivot, embed: 0.012 * S });

        const lanternGrp = makeGroup('boar_war_lantern');
        lanternGrp.position.set(armTip[0], armTip[1] - 0.065 * S, armTip[2]);
        const lanCap = makeMesh('boar_lantern_cap', makeLatheProfile([[0, 0], [0.052 * S, 0], [0.036 * S, 0.032 * S], [0, 0.042 * S]], 8), matBrass);
        lanCap.position.y = 0.036 * S;
        const lanCore = makeMesh('boar_lantern_core', makeRoundedBox(0.058 * S, 0.072 * S, 0.058 * S, 0.014 * S, 1, 2.4), matRune);
        const lanBase = makeMesh('boar_lantern_base', makeRoundedBox(0.068 * S, 0.022 * S, 0.068 * S, 0.008 * S, 1, 2.4), matIron);
        lanBase.position.y = -0.044 * S;
        lanternGrp.add(lanCap, lanCore, lanBase);
        bodyPivot.add(lanternGrp);
    }

    // ---- 8. Mandatory Mount Sockets, Swinging Stirrups & Colliders ----
    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, armorTier >= 1 ? 0.048 * S : 0.012 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });

    const stirrupDropY = 0.34 * S;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const stPivot = mountPivotAtLocal(`stirrup_${side}_pivot`, bodyPivot, [sgn * (sMid.rx + 0.024 * S), sMid.cy + 0.04 * S, L.saddleZ + 0.05 * S], {
            role: 'stirrup_swing', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-25, 35], z: [-15, 25] }
        });
        const strap = makeMesh(`stirrup_strap_${side}`, makeRoundedBox(0.020 * S, stirrupDropY * 0.78, 0.034 * S, 0.006 * S, 1, 2.4), matLeather);
        strap.position.set(0, -stirrupDropY * 0.38, 0);
        const iron = makeMesh(`stirrup_iron_${side}`, makeRoundedBox(0.034 * S, 0.095 * S, 0.096 * S, 0.012 * S, 1, 2.5), matIron);
        iron.position.set(0, -stirrupDropY * 0.86, 0);
        stPivot.add(strap, iron);

        addSocket(`stirrup_${side}`, stPivot, [0, -stirrupDropY, 0], [0, 0, 0], { accepts: ['character_foot_ik'] });
        addSocket(`bridle_${side}`, headOffset, [sgn * 0.088 * S, -0.035 * S, L.headLen * 0.68], [0, 0, 0], { accepts: ['reins_anchor'] });

        const bagPt = torsoSpec.evalSurfaceAt(L.saddleZ - 0.18 * S, sgn * Math.PI * 0.46, 0.05 * S);
        addSocket(`saddlebag_${side}`, bodyPivot, bagPt, [0, sgn * Math.PI * 0.5, 0], { accepts: ['prop_small', 'pickup'] });
    }

    addSocket('head_top', headOffset, evalCreatureHeadPoint(headSpec, 0.28, 0, 0.04 * S), [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', (faceRes && faceRes.jawHost) || headOffset, [0, -0.04 * S, L.headLen * 0.78], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(animGroup, { name: 'col_boar_body', type: 'capsule', parentNode: animGroup, layer: 'creature', axis: 'z' });
    addAutoCollider(headOffset, { name: 'col_boar_head', type: 'sphere', parentNode: headPivot, layer: 'creature', pad: 0.02 * S });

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
            stirrupDropY: Number(stirrupDropY.toFixed(4))
        }
    });
}