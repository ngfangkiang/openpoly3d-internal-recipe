// Asset: cerberus_hellhound | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Three-headed mythological guardian hound with triple articulated necks, snarling canine jaws,
// forged underworld collars, asymmetric broken chain, magma spine cores, and digitigrade paws.

export const meta = {
    id: 'cerberus_hellhound',
    name: 'Three-Headed Cerberus Hellhound',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.25, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['boss_creature', 'triple_breath_fx', 'equippable_sockets'],
    sceneTags: ['cerberus', 'hellhound', 'mythology', 'monster', 'quadruped', 'canine', 'underworld'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'obsidian_ember', options: ['obsidian_ember', 'crimson_hades', 'spectral_styx'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.44, min: 1.30, max: 1.62, step: 0.04 },
        hornScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.7, max: 1.4, step: 0.1 },
        armorTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Obsidian Gatekeeper',
            values: { colorway: 'obsidian_ember', accentColor: '', bodyLength: 1.44, hornScale: 1.0, armorTier: 2, nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Unchained Feral',
            values: { colorway: 'obsidian_ember', accentColor: '', bodyLength: 1.30, hornScale: 0.7, armorTier: 0, nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Hades Dreadlord',
            values: { colorway: 'crimson_hades', accentColor: '', bodyLength: 1.62, hornScale: 1.4, armorTier: 3, nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Spectral Styx',
            values: { colorway: 'spectral_styx', accentColor: '#00E5FF', bodyLength: 1.48, hornScale: 1.1, armorTier: 2, nightMode: true, scale: 1.05 }
        },
        alt_silhouette: {
            label: 'Collared Stalker',
            values: { colorway: 'crimson_hades', accentColor: '#FF9E2C', bodyLength: 1.38, hornScale: 1.2, armorTier: 1, nightMode: false, scale: 0.95 }
        }
    },
    relatedAssets: ['underworld_gate_arch', 'hades_bident_spear', 'volcanic_lava_brazier', 'obsidian_dungeon_chain'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout, rand,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail, makeSkinnedTube, makeSkinnedLimb,
        makeConformedHeadArmor, makeConformedLimbCuff, makeSculptedPawOrHoof, blendSeamNormals,
        makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch, makeSmoothBlob,
        makeCanvasDecal, mountSurfaceDecal, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['obsidian_ember', 'crimson_hades', 'spectral_styx'], 'obsidian_ember');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.30, 1.62, 1.44);
    const hornScale = clamp(options.hornScale, 0.7, 1.4, 1.0);
    const armorTier = clampInt(options.armorTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, hornScale, armorTier, nightMode, scale: S });

    const PALETTES = {
        obsidian_ember: {
            coat: '#262932', belly: '#484D59', mane: '#181A20',
            iron: '#3B3F48', bronze: '#C8923E', bone: '#D6CBB8',
            magma: '#FF5A1F', iris: '#FF7A1A', gum: '#4A1F24'
        },
        crimson_hades: {
            coat: '#3B1E24', belly: '#693E45', mane: '#201014',
            iron: '#353138', bronze: '#D4A24C', bone: '#E2D4BC',
            magma: '#FF9E2C', iris: '#FFB833', gum: '#5A1B22'
        },
        spectral_styx: {
            coat: '#1E2A3C', belly: '#475B75', mane: '#121924',
            iron: '#455160', bronze: '#9AA8B8', bone: '#DCE6F0',
            magma: '#00E5FF', iris: '#38F2FF', gum: '#233248'
        }
    };
    const pal = PALETTES[colorway] || PALETTES.obsidian_ember;
    const magmaHex = resolveHex(accentColor, pal.magma);
    const irisHex = resolveHex(accentColor, pal.iris);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.34 * S,
        chestRy: 0.36 * S,
        hipY: 0.82 * S,
        frontZ: bodyLength * 0.31 * S,
        rearZ: -bodyLength * 0.33 * S,
        saddleZ: 0.02 * S,
        centerHeadLen: 0.44 * S,
        sideHeadLen: 0.39 * S,
        centerNeckH: 0.44 * S,
        centerNeckFwd: 0.34 * S,
        hornS: hornScale * S,
        armorTier
    });

    const matCoat = makeMat('mat_cerberus_coat', 'organic_skin', {
        color: pal.coat, roughness: 0.62, metalness: 0.03, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matBelly = makeMat('mat_cerberus_belly', 'organic_skin', {
        color: pal.belly, roughness: 0.72, metalness: 0.02, microKind: 'hide_wrinkle', aoMode: 'warm'
    });
    const matMane = makeMat('mat_cerberus_mane', 'cloth_accent', {
        color: pal.mane, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matIron = makeMat('mat_cerberus_iron', 'metal_hardware', {
        color: pal.iron, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88
    });
    const matBronze = makeMat('mat_cerberus_bronze', 'secondary_trim', {
        color: pal.bronze, roughness: 0.25, metalness: 0.56, hdrMetalness: 0.90
    });
    const matBone = makeMat('mat_cerberus_bone', 'stone_mineral', {
        color: pal.bone, roughness: 0.78, metalness: 0.02, microKind: 'horn_bone'
    });
    const matMagma = makeMat('mat_cerberus_magma', 'emissive_core', {
        color: magmaHex, roughness: 0.14, metalness: 0.10,
        emissive: magmaHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: magmaHex, dayEmissiveIntensity: 0.45,
        nightEmissive: magmaHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    const matSigil = makeCanvasDecal('mat_cerberus_sigil', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.44;
        ctx.fillStyle = '#201816';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.bronze;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = magmaHex;
        ctx.lineWidth = w * 0.048;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(cx, cy - r * 0.52);
        ctx.lineTo(cx, cy + r * 0.52);
        ctx.moveTo(cx - r * 0.38, cy - r * 0.32);
        ctx.lineTo(cx - r * 0.24, cy + r * 0.18);
        ctx.lineTo(cx, cy + r * 0.05);
        ctx.lineTo(cx + r * 0.24, cy + r * 0.18);
        ctx.lineTo(cx + r * 0.38, cy - r * 0.32);
        ctx.stroke();
        ctx.fillStyle = magmaHex;
        ctx.beginPath();
        ctx.arc(cx, cy - r * 0.52, w * 0.045, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.28, metalness: 0.45,
        emissive: magmaHex, emissiveIntensity: nightMode ? 1.45 : 0.35,
        dayEmissive: magmaHex, dayEmissiveIntensity: 0.35,
        nightEmissive: magmaHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.obsidian_ember;
        const mHex = rHex(applied.accentColor, p.magma);
        if (matByName.mat_cerberus_coat) matByName.mat_cerberus_coat.color.set(p.coat);
        if (matByName.mat_cerberus_belly) matByName.mat_cerberus_belly.color.set(p.belly);
        if (matByName.mat_cerberus_mane) matByName.mat_cerberus_mane.color.set(p.mane);
        if (matByName.mat_cerberus_iron) matByName.mat_cerberus_iron.color.set(p.iron);
        if (matByName.mat_cerberus_bronze) matByName.mat_cerberus_bronze.color.set(p.bronze);
        if (matByName.mat_cerberus_bone) matByName.mat_cerberus_bone.color.set(p.bone);
        if (matByName.mat_cerberus_magma) {
            matByName.mat_cerberus_magma.color.set(mHex);
            setDayEmissive(matByName.mat_cerberus_magma, mHex, 0.45);
            setNightEmissive(matByName.mat_cerberus_magma, mHex, 1.55);
        }
        if (matByName.mat_cerberus_sigil) {
            setDayEmissive(matByName.mat_cerberus_sigil, mHex, 0.35);
            setNightEmissive(matByName.mat_cerberus_sigil, mHex, 1.45);
        }
    });

    // ---- 1. Root & Muscular Anatomical Torso ----
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-38, 38], z: [-18, 18] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.78, 0.90, 0.055 * S, {
        proportionMode: 'heroic_steed',
        dorsalRidge: 0.06,
        sternalKeel: 0.16,
        bellyFlat: 0.08,
        muscleProfile: { pectoralBulge: 0.16, ribFluting: 0.08, flankTuck: 0.14, haunchFlare: 0.14 }
    });
    const torsoMesh = markNamedPart(makeMesh('cerberus_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 18, radialSeg: 16 }), matCoat));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);
    const sChest = torsoSpec.evalAtZ(L.halfL * 0.74);

    // Static muscular scapula & haunch volumes on bodyPivot
    const scapulaGeo = makeSmoothBlob(0.165 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 0.74, scaleY: 1.18, scaleZ: 1.12, seed: 11 });
    const haunchGeo = makeSmoothBlob(0.175 * S, { wSeg: 10, hSeg: 8, amp: 0.06, scaleX: 0.78, scaleY: 1.16, scaleZ: 1.18, seed: 23 });
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const scap = makeMesh(`cerberus_scapula_${side}`, scapulaGeo, matCoat);
        scap.position.set(sgn * (sFront.rx * 0.78), sFront.cy + sFront.ry * 0.16, L.frontZ + 0.02 * S);
        bodyPivot.add(scap);
        blendSeamNormals(scap, null, torsoMesh, null, 0.06 * S);

        const haunch = makeMesh(`cerberus_haunch_${side}`, haunchGeo, matCoat);
        haunch.position.set(sgn * (sRear.rx * 0.76), sRear.cy + sRear.ry * 0.10, L.rearZ - 0.01 * S);
        bodyPivot.add(haunch);
        blendSeamNormals(haunch, null, torsoMesh, null, 0.06 * S);
    }
    scapulaGeo.dispose();
    haunchGeo.dispose();

    // Ventral warm countershading belly scutes (strictly inside [-0.72*halfL, +0.72*halfL])
    for (let i = 0; i < 4; i++) {
        const zScute = L.halfL * (0.58 - i * 0.36);
        const sl = torsoSpec.evalAtZ(zScute);
        const scuteGeo = makeCurvedPatch(sl.rx * 1.15, L.halfL * 0.34, 0.014 * S, 1.4, 0.4, { segX: 6, segY: 3, oval: 0.55 });
        const scute = makeMesh(`cerberus_belly_scute_${i}`, scuteGeo, matBelly);
        scute.position.set(0, sl.botY + 0.008 * S, zScute);
        scute.rotation.x = Math.PI * 0.5;
        bodyPivot.add(scute);
        scuteGeo.dispose();
    }

    // Broad muscular chest ruff collar bridge
    const chestRuffGeo = makeSmoothBlob(0.24 * S, { wSeg: 10, hSeg: 8, amp: 0.10, scaleX: 1.38, scaleY: 0.92, scaleZ: 0.85, seed: 37 });
    const chestRuff = markNamedPart(makeMesh('cerberus_chest_ruff', chestRuffGeo, matMane));
    chestRuff.position.set(0, sChest.cy + 0.03 * S, L.halfL * 0.76);
    bodyPivot.add(chestRuff);
    chestRuffGeo.dispose();

    // ---- Helper: Build Canine Ears, Horns, Collar & Magma Brow Rune on Any Head ----
    const buildHeadAdornments = (tag, headSpec, headOffset, isAlpha) => {
        const hLen = headSpec.headLen;
        const earGeo = makeTaperedTube(
            [[0, 0, 0], [0, 0.085 * S, -0.012 * S], [0, 0.165 * S, -0.028 * S]],
            [0.044 * S, 0.032 * S, 0.006 * S],
            8, 8, { profile: 'd_trim', aspect: 0.38, normalHint: [0, 0, 1] }
        );
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const earPt = evalCreatureHeadPoint(headSpec, 0.18, sgn * 52, -0.010 * S);
            const ear = makeMesh(`cerberus_${tag}_ear_${side}`, earGeo, matCoat);
            ear.position.set(...earPt);
            ear.rotation.set(-0.24, sgn * 0.28, -sgn * 0.34);
            headOffset.add(ear);
        }
        earGeo.dispose();

        // Curved underworld horns (asymmetric chipped right horn on right head!)
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const isChipped = (tag === 'head_r' && side === 'r');
            const hMult = (isAlpha ? 1.18 : 0.86) * (isChipped ? 0.56 : 1.0) * L.hornS;
            const hornPt = evalCreatureHeadPoint(headSpec, 0.24, sgn * 32, -0.012 * S);
            const pts = isChipped
                ? [[0, 0, 0], [sgn * 0.045 * hMult, 0.075 * hMult, -0.055 * hMult], [sgn * 0.068 * hMult, 0.105 * hMult, -0.095 * hMult]]
                : [[0, 0, 0], [sgn * 0.055 * hMult, 0.095 * hMult, -0.075 * hMult], [sgn * 0.082 * hMult, 0.165 * hMult, -0.165 * hMult], [sgn * 0.055 * hMult, 0.225 * hMult, -0.205 * hMult]];
            const radii = isChipped
                ? [0.030 * S, 0.022 * S, 0.016 * S]
                : [0.032 * S, 0.024 * S, 0.015 * S, 0.004 * S];
            const hornGeo = makeTaperedTube(pts, radii, 8, 7, { profile: 'round' });
            const horn = makeMesh(`cerberus_${tag}_horn_${side}`, hornGeo, matBone);
            horn.position.set(...hornPt);
            headOffset.add(horn);
            hornGeo.dispose();
        }

        // Cheekbone ruff spikes
        const cheekGeo = makeLatheProfile([[0, 0], [0.022 * S, 0.006 * S], [0.014 * S, 0.048 * S], [0, 0.082 * S]], 6);
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const cPt = evalCreatureHeadPoint(headSpec, 0.34, sgn * 96, -0.008 * S);
            const cheek = makeMesh(`cerberus_${tag}_cheek_tuft_${side}`, cheekGeo, matMane);
            cheek.position.set(...cPt);
            cheek.rotation.set(-0.95, sgn * 0.45, -sgn * 0.72);
            headOffset.add(cheek);
        }
        cheekGeo.dispose();

        // Alpha head conformed chamfron at armorTier >= 3
        const hasChamfron = isAlpha && armorTier >= 3;
        if (hasChamfron) {
            const chamGeo = makeConformedHeadArmor(headSpec, {
                tStart: 0.16, tEnd: 0.78, spanAngleDeg: 72,
                clearance: 0.012 * S, thickness: 0.012 * S, crestHeight: 0.018 * S
            });
            headOffset.add(markNamedPart(makeMesh('cerberus_alpha_chamfron', chamGeo, matIron)));
            chamGeo.dispose();
        }

        // Glowing magma brow rune crystal (proud of chamfron if active)
        const browOffset = hasChamfron ? 0.046 * S : 0.010 * S;
        const browPt = evalCreatureHeadPoint(headSpec, 0.36, 0, browOffset);
        const browGeo = makeRoundedBox(0.028 * S, 0.036 * S, 0.022 * S, 0.008 * S, 1, 2.2);
        const browCrystal = makeMesh(`cerberus_${tag}_brow_rune`, browGeo, matMagma);
        browCrystal.position.set(...browPt);
        browCrystal.rotation.x = 0.25;
        headOffset.add(browCrystal);
        browGeo.dispose();

        return hLen;
    };

    // ---- 2. Center Alpha Neck & Head (Mandatory `neck_pivot -> head_pivot -> jaw_pivot`) ----
    const centerHeadSpec = {
        headProfile: 'canine_fox',
        headLen: L.centerHeadLen,
        craniumW: 0.225 * S,
        craniumH: 0.215 * S,
        snoutW: 0.125 * S,
        snoutH: 0.115 * S,
        snoutDrop: 0.022 * S,
        browRidge: 0.022 * S,
        cheekboneFlare: 0.028 * S,
        tubularSeg: 10,
        radialSeg: 10
    };
    const centerNeck = buildCreatureNeck(torsoSpec, bodyPivot, matCoat, {
        scale: S, name: 'cerberus_neck_c', pivotName: 'neck_pivot', bonePrefix: 'neck',
        zNeck: L.halfL * 0.80, neckH: L.centerNeckH, neckFwd: L.centerNeckFwd,
        rBase: 0.165 * S, rMid: 0.132 * S, rTip: 0.105 * S,
        craniumW: centerHeadSpec.craniumW, craniumH: centerHeadSpec.craniumH, boneCount: 3
    });

    // Dorsal neck mane spikes via evalNeckAt (never +Y on tipBone)
    const neckSpikeGeo = makeLatheProfile([[0, 0], [0.024 * S, 0.008 * S], [0.015 * S, 0.055 * L.hornS], [0, 0.105 * L.hornS]], 6);
    for (let i = 0; i < 3; i++) {
        const u = 0.22 + i * 0.26;
        const info = centerNeck.evalNeckAt(u, -0.010 * S);
        const sp = makeMesh(`cerberus_neck_c_mane_${i}`, neckSpikeGeo, i === 1 ? matBone : matMane);
        sp.position.set(...info.localPos);
        sp.rotation.x = -0.58;
        info.bone.add(sp);
    }
    // Ventral throat ruff via evalNeckSurfaceAt(u, Math.PI, ...)
    const throatInfo = centerNeck.evalNeckSurfaceAt(0.36, Math.PI, -0.010 * S);
    const throatRuffGeo = makeSmoothBlob(0.085 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.25, scaleY: 0.72, scaleZ: 1.15, seed: 41 });
    const throatRuff = makeMesh('cerberus_throat_c_ruff', throatRuffGeo, matMane);
    throatRuff.position.set(...throatInfo.localPos);
    throatRuff.rotation.x = throatInfo.rotX;
    throatInfo.bone.add(throatRuff);
    throatRuffGeo.dispose();

    const headPivot = markNamedPart(makeBonePivot('head_pivot', centerNeck.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-30, 35], y: [-45, 45], z: [-22, 22] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_c_offset', [0.16, 0, 0], [0, 0, 0], { isPreview: false });
    const headCenterMesh = markNamedPart(makeMesh('cerberus_head_c', makeCreatureHeadLoft(centerHeadSpec), matCoat));
    headOffset.add(headCenterMesh);
    const centerFace = buildCreatureFacialFeatures(
        centerHeadSpec, headCenterMesh, headPivot,
        { skin: matCoat, trim: matMane, horn: matBone, teeth: matBone },
        {
            faceHost: headOffset, archetypeRole: 'canine_fox',
            irisColor: irisHex, pupilShape: 'slit', gumColor: pal.gum,
            browFierceness: 0.85, hasArticulatedJaw: true, jawOpenRatio: 0.24, fangPairs: 2
        }
    );
    buildHeadAdornments('head_c', centerHeadSpec, headOffset, true);

    // ---- 3. Flanking Left & Right Necks + Snarling Heads ----
    const sideHeadSpec = {
        headProfile: 'canine_fox',
        headLen: L.sideHeadLen,
        craniumW: 0.198 * S,
        craniumH: 0.192 * S,
        snoutW: 0.112 * S,
        snoutH: 0.104 * S,
        snoutDrop: 0.020 * S,
        browRidge: 0.020 * S,
        cheekboneFlare: 0.024 * S,
        tubularSeg: 10,
        radialSeg: 10
    };
    const sideHeadPivots = {};
    const sideNeckPivots = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const nPivot = markNamedPart(makeBonePivot(`neck_${side}_pivot`, bodyPivot, [
            sgn * (sChest.rx * 0.58),
            sChest.cy + sChest.ry * 0.12,
            L.halfL * 0.72
        ], {
            role: 'neck_side', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-26, 28], y: [-38, 38], z: [-20, 20] }
        }));
        sideNeckPivots[side] = nPivot;

        const pts = [
            [-sgn * 0.03 * S, -0.02 * S, -0.05 * S],
            [sgn * 0.11 * S, 0.10 * S, 0.12 * S],
            [sgn * 0.22 * S, 0.24 * S, 0.28 * S]
        ];
        const radii = [0.132 * S, 0.108 * S, 0.088 * S];
        const sideNeckRig = makeSkinnedTube(`cerberus_neck_${side}`, pts, radii, matCoat, {
            boneCount: 2, bonePrefix: `neck_${side}`, parent: nPivot, pinRoot: true,
            normalHint: [0, 1, 0], tubularSeg: 10, radialSeg: 10
        });
        if (sideNeckRig.bones[1]) {
            registerJoint(sideNeckRig.bones[1], {
                role: 'neck_side_mid', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
                limitsDeg: { x: [-22, 22], y: [-30, 30], z: [-15, 15] }
            });
        }

        const hSidePivot = markNamedPart(makeBonePivot(`head_${side}_pivot`, sideNeckRig.tipBone, [0, 0, 0], {
            role: 'head_side', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
            limitsDeg: { x: [-28, 32], y: [-40, 40], z: [-20, 20] }
        }));
        sideHeadPivots[side] = hSidePivot;
        const hSideOffset = makeBoneOffset(
            hSidePivot, `head_${side}_offset`,
            [0.24, sgn * 0.42, -sgn * 0.10], [0, 0, 0], { isPreview: false }
        );
        const hSideMesh = markNamedPart(makeMesh(`cerberus_head_${side}`, makeCreatureHeadLoft(sideHeadSpec), matCoat));
        hSideOffset.add(hSideMesh);
        buildCreatureFacialFeatures(
            sideHeadSpec, hSideMesh, hSidePivot,
            { skin: matCoat, trim: matMane, horn: matBone, teeth: matBone },
            {
                faceHost: hSideOffset, archetypeRole: 'canine_fox',
                irisColor: irisHex, pupilShape: 'slit', gumColor: pal.gum,
                browFierceness: 0.90, hasArticulatedJaw: false, fangPairs: 2
            }
        );
        buildHeadAdornments(`head_${side}`, sideHeadSpec, hSideOffset, false);
    }

    // ---- 4. Quadruped Digitigrade Legs & Canine Paws (All 4 Planted Flat on y = 0) ----
    const deg = Math.PI / 180;
    let frontLegLenVal = L.hipY - 0.055 * S;
    let rearLegLenVal = L.hipY - 0.055 * S;
    let frontLeftLegRef = null;
    let frontRightLegRef = null;

    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 10 : -20;
        const lowerX = isFront ? -14 : 40;
        const ankleX = isFront ? -4 : -20;
        const a1 = restX * deg, a2 = (restX + lowerX) * deg, a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.42 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.22;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - 0.055 * S) / Math.max(0.6, cosSum);
        if (isFront) frontLegLenVal = totalDrop;
        else rearLegLenVal = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matCoat, {
                digitigrade: true,
                upperLen: totalDrop * 0.42,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.22,
                rTop: (isFront ? 0.125 : 0.132) * S,
                rJoint: 0.078 * S,
                rEnd: 0.056 * S,
                chubbyFlare: 0.18,
                profile: 'anatomical_leg',
                isLeg: true,
                radialSeg: 10,
                rings: 12,
                origin: [sgn * (sLeg.rx * 0.74), originY, zPos],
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
                primary: matCoat, claw: matBone, pad: matMane
            }, { scale: S * 1.08 });
            paw.position.set(...leg.footLocalPos);
            paw.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(paw);

            if (isFront && side === 'l') frontLeftLegRef = leg;
            if (isFront && side === 'r') frontRightLegRef = leg;
        }
    }

    // ---- 5. Articulated Barbed Hellhound Tail ----
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matCoat, {
        scale: S, style: 'terrestrial', name: 'cerberus_tail',
        points: [
            [0, 0, 0],
            [0, 0.06 * S, -0.22 * S],
            [0, 0.18 * S, -0.44 * S],
            [0, 0.28 * S, -0.62 * S]
        ],
        radii: [0.068 * S, 0.048 * S, 0.032 * S, 0.018 * S],
        boneCount: 3, bonePrefix: 'tail', tubularSeg: 10, radialSeg: 8
    });
    for (const b of tailRes.bones) {
        registerJoint(b, {
            role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'],
            limitsDeg: { x: [-28, 32], y: [-40, 40] }
        });
    }
    const tailBladeGeo = makeLatheProfile([
        [0, 0], [0.038 * L.hornS, 0.035 * S], [0.052 * L.hornS, 0.075 * S],
        [0.022 * L.hornS, 0.14 * S], [0, 0.185 * S]
    ], 6, [0.42, 1.0, 1.0]);
    const tailBlade = markNamedPart(makeMesh('cerberus_tail_spade', tailBladeGeo, matIron));
    tailBlade.rotation.x = -Math.PI * 0.44;
    tailRes.tipBone.add(tailBlade);
    const tailCoreGeo = makeRoundedBox(0.022 * S, 0.022 * S, 0.055 * S, 0.008 * S, 1, 2.2);
    const tailCore = makeMesh('cerberus_tail_ember', tailCoreGeo, matMagma);
    tailCore.position.set(0, 0.015 * S, -0.055 * S);
    tailRes.tipBone.add(tailCore);
    tailBladeGeo.dispose();
    tailCoreGeo.dispose();

    // ---- 6. Dorsal Obsidian Spines & Magma Fissure Nodes (Strictly Clear of Rider Seat!) ----
    const dorsalZs = [L.halfL * 0.44, L.halfL * 0.28, -L.halfL * 0.28, -L.halfL * 0.48, -L.halfL * 0.68];
    const dorsalSpikeGeo = makeLatheProfile([[0, 0], [0.026 * S, 0.008 * S], [0.016 * S, 0.065 * L.hornS], [0, 0.125 * L.hornS]], 6);
    const magmaNodeGeo = makeSmoothBlob(0.026 * S, { wSeg: 8, hSeg: 6, amp: 0.08, scaleX: 1.0, scaleY: 0.65, scaleZ: 1.45, seed: 53 });
    for (let i = 0; i < dorsalZs.length; i++) {
        const zVal = dorsalZs[i];
        if (Math.abs(zVal - L.saddleZ) <= 0.145 * S) continue;
        const ptTop = torsoSpec.evalSurfaceAt(zVal, 0, -0.012 * S);
        const sp = makeMesh(`cerberus_dorsal_spine_${i}`, dorsalSpikeGeo, matBone);
        sp.position.set(...ptTop);
        sp.rotation.set(-0.42 + (rand() - 0.5) * 0.08, 0, (rand() - 0.5) * 0.08);
        bodyPivot.add(sp);

        if (i % 2 === 0 || armorTier >= 3) {
            const mNode = makeMesh(`cerberus_magma_node_${i}`, magmaNodeGeo, matMagma);
            mNode.position.set(ptTop[0], ptTop[1] + 0.006 * S, ptTop[2] - 0.032 * S);
            bodyPivot.add(mNode);
        }
    }
    dorsalSpikeGeo.dispose();
    magmaNodeGeo.dispose();
    neckSpikeGeo.dispose();

    // ---- 7. Structure Knob `armorTier` (0: Feral, 1: Collars, 2: Broken Chain + Shackle, 3: Barding) ----
    if (armorTier >= 1) {
        // Forged iron spiked collar on center neck
        const collarInfo = centerNeck.evalNeckAt(0.46, 0);
        const rCollarC = collarInfo.radius + 0.018 * S;
        const collarGeoC = makeLatheProfile([
            [rCollarC - 0.014 * S, -0.038 * S], [rCollarC + 0.016 * S, -0.034 * S],
            [rCollarC + 0.018 * S, 0.034 * S], [rCollarC - 0.014 * S, 0.038 * S],
            [rCollarC - 0.014 * S, -0.038 * S]
        ], 14);
        const collarC = markNamedPart(makeMesh('cerberus_collar_c', collarGeoC, matIron));
        collarC.position.set(...collarInfo.localPos);
        collarC.rotation.x = 0.62;
        collarInfo.bone.add(collarC);
        collarGeoC.dispose();

        const studGeo = makeLatheProfile([[0, 0], [0.018 * S, 0.005 * S], [0, 0.044 * S]], 6);
        for (let k = 0; k < 6; k++) {
            const ang = (k / 6) * Math.PI * 2;
            const stud = makeMesh(`cerberus_collar_c_stud_${k}`, studGeo, matBronze);
            stud.position.set(Math.sin(ang) * (rCollarC + 0.010 * S), 0, Math.cos(ang) * (rCollarC + 0.010 * S));
            stud.rotation.set(Math.PI * 0.5, 0, -ang);
            collarC.add(stud);
        }

        // Front underworld gatekeeper medallion with 256px circular canvas decal
        const discGeo = makeLatheProfile([
            [0, -0.012 * S], [0.068 * S, -0.012 * S], [0.072 * S, 0],
            [0.066 * S, 0.012 * S], [0, 0.012 * S]
        ], 14);
        const medDisc = markNamedPart(makeMesh('cerberus_collar_medallion', discGeo, matBronze));
        medDisc.position.set(0, -0.018 * S, rCollarC + 0.022 * S);
        medDisc.rotation.x = Math.PI * 0.5;
        collarC.add(medDisc);
        mountSurfaceDecal('cerberus_medallion_sigil', medDisc, matSigil, [0.112 * S, 0.112 * S], {
            face: '+y', shape: 'circle', surfaceOffset: 0.0045
        });
        discGeo.dispose();

        // Spiked collars on left & right flanking necks
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const rCollarS = 0.116 * S;
            const colGeoS = makeLatheProfile([
                [rCollarS - 0.012 * S, -0.030 * S], [rCollarS + 0.014 * S, -0.026 * S],
                [rCollarS + 0.016 * S, 0.026 * S], [rCollarS - 0.012 * S, 0.030 * S],
                [rCollarS - 0.012 * S, -0.030 * S]
            ], 12);
            const colS = makeMesh(`cerberus_collar_${side}`, colGeoS, matIron);
            colS.position.set(sgn * 0.11 * S, 0.10 * S, 0.12 * S);
            colS.rotation.set(0.68, sgn * 0.42, -sgn * 0.25);
            sideNeckPivots[side].add(colS);
            colGeoS.dispose();

            for (let k = 0; k < 4; k++) {
                const ang = (k / 4) * Math.PI * 2 + 0.4;
                const st = makeMesh(`cerberus_collar_${side}_stud_${k}`, studGeo, matBronze);
                st.position.set(Math.sin(ang) * (rCollarS + 0.008 * S), 0, Math.cos(ang) * (rCollarS + 0.008 * S));
                st.rotation.set(Math.PI * 0.5, 0, -ang);
                colS.add(st);
            }
        }
        studGeo.dispose();
    }

    if (armorTier >= 2) {
        // HERO ASYMMETRY #1: Broken underworld iron chain hanging from left collar/chest only
        const linkGeo = makeRoundedBox(0.036 * S, 0.072 * S, 0.016 * S, 0.006 * S, 1, 2.2);
        for (let i = 0; i < 4; i++) {
            const link = makeMesh(`cerberus_broken_chain_${i}`, linkGeo, matIron);
            link.position.set(
                0.24 * S + i * 0.012 * S,
                sChest.cy + 0.06 * S - i * 0.056 * S,
                L.halfL * 0.80 + 0.04 * S - i * 0.008 * S
            );
            link.rotation.set(0.12 * i, (i % 2 === 0 ? 0.2 : Math.PI * 0.5 + 0.2), -0.14);
            bodyPivot.add(link);
        }
        linkGeo.dispose();

        // HERO ASYMMETRY #2: Heavy forged shackle cuff on front-left foreleg, magma scar band on front-right
        if (frontLeftLegRef) {
            const cuffGeoL = makeConformedLimbCuff(frontLeftLegRef, {
                segment: 'lower', yStartFrac: 0.48, yEndFrac: 0.82,
                clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.006 * S, radialSeg: 10
            });
            frontLeftLegRef.lowerAttachFrame.add(markNamedPart(makeMesh('cerberus_shackle_fl', cuffGeoL, matIron)));
            cuffGeoL.dispose();
        }
        if (frontRightLegRef) {
            const cuffGeoR = makeConformedLimbCuff(frontRightLegRef, {
                segment: 'lower', yStartFrac: 0.56, yEndFrac: 0.72,
                clearance: 0.012 * S, flareTop: 0.004 * S, flareBot: 0.004 * S, radialSeg: 10
            });
            frontRightLegRef.lowerAttachFrame.add(makeMesh('cerberus_ember_band_fr', cuffGeoR, matMagma));
            cuffGeoR.dispose();
        }
    }

    if (armorTier >= 3) {
        // Heavy underworld shoulder & croup barding plates (flank-conformed via evalSurfaceFrameAt)
        const plateGeo = makeCurvedPatch(0.24 * S, 0.22 * S, 0.018 * S, 1.5, 0.9, { segX: 6, segY: 4, oval: 0.35 });
        const trimGeo = makeRoundedBox(0.028 * S, 0.16 * S, 0.022 * S, 0.006 * S, 1, 2.2);
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const shFrame = torsoSpec.evalSurfaceFrameAt(L.frontZ + 0.02 * S, sgn * 1.18, 0.008 * S);
            const shPlate = makeMesh(`cerberus_shoulder_plate_${side}`, plateGeo, matIron);
            shPlate.position.set(...shFrame.pos);
            shPlate.rotation.set(0, sgn * Math.PI * 0.5, -sgn * 0.28);
            bodyPivot.add(shPlate);

            const shTrim = makeMesh(`cerberus_shoulder_trim_${side}`, trimGeo, matBronze);
            shTrim.position.set(0, 0, 0.012 * S);
            shPlate.add(shTrim);

            const crFrame = torsoSpec.evalSurfaceFrameAt(L.rearZ - 0.02 * S, sgn * 1.10, 0.008 * S);
            const crPlate = makeMesh(`cerberus_croup_plate_${side}`, plateGeo, matIron);
            crPlate.position.set(...crFrame.pos);
            crPlate.rotation.set(0, sgn * Math.PI * 0.5, -sgn * 0.22);
            crPlate.scale.set(0.86, 0.86, 1.0);
            bodyPivot.add(crPlate);
        }
        plateGeo.dispose();
        trimGeo.dispose();
    }

    // ---- 8. Strongly-Bound Sockets & Analytical Colliders ----
    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, 0.028 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headOffset, [0, 0.145 * S, 0.04 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    const mouthHost = (centerFace && centerFace.jawPivot) ? centerFace.jawPivot : headOffset;
    const mouthPos = (centerFace && centerFace.jawMouthAnchorLocal) ? centerFace.jawMouthAnchorLocal : [0, -0.04 * S, L.centerHeadLen * 0.80];
    addSocket('mouth_fx', mouthHost, mouthPos, [0, 0, 0], { accepts: ['vfx_breath'] });
    addSocket('mouth_fx_l', sideHeadPivots.l, [0.12 * S, -0.04 * S, L.sideHeadLen * 0.72], [0, 0.42, 0], { accepts: ['vfx_breath'] });
    addSocket('mouth_fx_r', sideHeadPivots.r, [-0.12 * S, -0.04 * S, L.sideHeadLen * 0.72], [0, -0.42, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(torsoMesh, { name: 'col_cerberus_body', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z', pad: 0.04 * S });
    addAutoCollider([headCenterMesh, sideHeadPivots.l, sideHeadPivots.r], { name: 'col_cerberus_heads', type: 'box', parentNode: bodyPivot, layer: 'creature', pad: 0.03 * S });

    return finalizeAsset({
        id: meta.id,
        pack: meta.pack,
        archetype: meta.archetype,
        rigClass: meta.rigClass,
        pivot: meta.pivot,
        shading: meta.shading,
        alignMode: 'bottom-only',
        rigMetrics: {
            legLength: Number(((frontLegLenVal + rearLegLenVal) * 0.5).toFixed(4)),
            frontLegLength: Number(frontLegLenVal.toFixed(4)),
            rearLegLength: Number(rearLegLenVal.toFixed(4)),
            hipHeight: Number(L.hipY.toFixed(4)),
            axleSpan: Number((L.frontZ - L.rearZ).toFixed(4)),
            saddleStraddleWidth: Number((sMid.rx * 2).toFixed(4))
        }
    });
}