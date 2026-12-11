// Asset: void_stalker_creature | Pack: animal_wild | OpenPoly3D V1.0 Recipe
// Blueprint: Digitigrade quadruped void predator with 3-zone countershading, chitin carapace tiers, and asymmetric rift-scar accents.
// Rig: quadruped_creature (unified skinned torso, 3-bone neck, 4x 3-bone digitigrade legs, 3-bone scythe tail, articulated jaw & ears).

export const meta = {
    id: 'void_stalker_creature',
    name: 'Void Stalker Creature',
    pack: 'animal_wild',
    archetype: 'creature_mount',
    rigClass: 'quadruped_creature',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 1.05, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['equippable_sockets', 'creature_predator'],
    sceneTags: ['creature', 'void', 'stalker', 'predator', 'fantasy', 'quadruped', 'beast'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 42, elevationDeg: 20, fillRatio: 0.73 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'abyssal_indigo', options: ['abyssal_indigo', 'astral_obsidian', 'crimson_rift'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        bodyLength: { type: 'number', group: 'proportion', default: 1.36, min: 1.18, max: 1.54, step: 0.06 },
        crestScale: { type: 'number', group: 'proportion', default: 1.0, min: 0.75, max: 1.35, step: 0.1 },
        carapaceTier: { type: 'number', group: 'structure', default: 2, min: 0, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Abyssal Stalker', values: { colorway: 'abyssal_indigo', accentColor: '', bodyLength: 1.36, crestScale: 1.0, carapaceTier: 2, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Sleek Void Prowler', values: { colorway: 'astral_obsidian', accentColor: '', bodyLength: 1.18, crestScale: 0.75, carapaceTier: 0, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elder Rift Apex', values: { colorway: 'crimson_rift', accentColor: '', bodyLength: 1.54, crestScale: 1.35, carapaceTier: 3, nightMode: false, scale: 1.18 } },
        night_or_state: { label: 'Rift-Awakened Stalker', values: { colorway: 'abyssal_indigo', accentColor: '#00E5FF', bodyLength: 1.40, crestScale: 1.1, carapaceTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Obsidian Night-Hunter', values: { colorway: 'astral_obsidian', accentColor: '#FF3B6B', bodyLength: 1.46, crestScale: 1.2, carapaceTier: 1, nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['void_rift_obelisk', 'shadow_fang_dagger', 'arcane_rune_circle', 'obsidian_cavern_arch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeBonePivot, makeBoneOffset,
        createCreatureTorsoSpec, makeCreatureHeadLoft, evalCreatureHeadPoint, buildCreatureFacialFeatures,
        buildCreatureNeck, buildCreatureTail, makeConformedHeadArmor, makeConformedLimbCuff,
        makeSkinnedLimb, makeSculptedPawOrHoof, blendSeamNormals,
        makeCurvedPatch, makeTaperedTube, makeSmoothBlob, makeRoundedBox, makeFaceted, bakeConvexEdgeHighlight,
        makeCanvasDecal, mountSurfaceDecal,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['abyssal_indigo', 'astral_obsidian', 'crimson_rift'], 'abyssal_indigo');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const bodyLength = clamp(options.bodyLength, 1.18, 1.54, 1.36);
    const crestScale = clamp(options.crestScale, 0.75, 1.35, 1.0);
    const carapaceTier = clampInt(options.carapaceTier, 0, 3, 2);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, bodyLength, crestScale, carapaceTier, nightMode, scale: S });

    const PALETTES = {
        abyssal_indigo: { hide: '#26243D', ventral: '#5C577A', chitin: '#171824', claw: '#A6B2C6', fur: '#352E52', core: '#A855F7' },
        astral_obsidian: { hide: '#222834', ventral: '#525E72', chitin: '#131720', claw: '#B8C4D0', fur: '#2B3548', core: '#00E5FF' },
        crimson_rift: { hide: '#341D2B', ventral: '#6E4A5C', chitin: '#1D1219', claw: '#D4A24C', fur: '#4B2335', core: '#FF3B6B' }
    };
    const pal = PALETTES[colorway] || PALETTES.abyssal_indigo;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        len: bodyLength * S,
        halfL: bodyLength * 0.5 * S,
        chestRx: 0.25 * S,
        chestRy: 0.28 * S,
        hipY: 0.76 * S,
        frontZ: bodyLength * 0.31 * S,
        rearZ: -bodyLength * 0.31 * S,
        saddleZ: -0.02 * S,
        headLen: 0.42 * S,
        neckH: 0.33 * S,
        neckFwd: 0.31 * S,
        crestS: crestScale * S,
        carapaceTier
    });

    const matHide = makeMat('mat_stalker_hide', 'organic_skin', {
        color: pal.hide, roughness: 0.48, metalness: 0.04, microKind: 'hide_wrinkle', aoMode: 'cool'
    });
    const matVentral = makeMat('mat_stalker_ventral', 'secondary_trim', {
        color: pal.ventral, roughness: 0.64, metalness: 0.02, microKind: 'scales', aoMode: 'cool'
    });
    const matChitin = makeMat('mat_stalker_chitin', 'stone_mineral', {
        color: pal.chitin, roughness: 0.34, metalness: 0.16, microKind: 'horn_bone', aoMode: 'cool'
    });
    const matClaw = makeMat('mat_stalker_claw', 'metal_hardware', {
        color: pal.claw, roughness: 0.26, metalness: 0.54, hdrMetalness: 0.88
    });
    const matFur = makeMat('mat_stalker_fur', 'cloth_accent', {
        color: pal.fur, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matCore = makeMat('mat_stalker_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.12,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.25,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matSigilDecal = makeCanvasDecal('mat_stalker_sigil', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = coreHex;
        ctx.lineWidth = 10;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.14);
        ctx.lineTo(w * 0.78, h * 0.50);
        ctx.lineTo(w * 0.5, h * 0.86);
        ctx.lineTo(w * 0.22, h * 0.50);
        ctx.closePath();
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.28);
        ctx.lineTo(w * 0.5, h * 0.72);
        ctx.moveTo(w * 0.34, h * 0.50);
        ctx.lineTo(w * 0.66, h * 0.50);
        ctx.stroke();
        ctx.fillStyle = coreHex;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.08, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, roughness: 0.24, metalness: 0.1, alphaTest: 0.2,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.2 : 0.2,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.2,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.2, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.abyssal_indigo;
        const c = rHex(applied.accentColor, p.core);
        if (matByName.mat_stalker_hide) matByName.mat_stalker_hide.color.set(p.hide);
        if (matByName.mat_stalker_ventral) matByName.mat_stalker_ventral.color.set(p.ventral);
        if (matByName.mat_stalker_chitin) matByName.mat_stalker_chitin.color.set(p.chitin);
        if (matByName.mat_stalker_claw) matByName.mat_stalker_claw.color.set(p.claw);
        if (matByName.mat_stalker_fur) matByName.mat_stalker_fur.color.set(p.fur);
        if (matByName.mat_stalker_core) {
            matByName.mat_stalker_core.color.set(c);
            setDayEmissive(matByName.mat_stalker_core, c, 0.25);
            setNightEmissive(matByName.mat_stalker_core, c, 1.45);
        }
        if (matByName.mat_stalker_sigil) {
            setDayEmissive(matByName.mat_stalker_sigil, c, 0.2);
            setNightEmissive(matByName.mat_stalker_sigil, c, 1.2);
        }
    });

    // ---- 1. Root & 3-Zone Anatomical Torso ----
    const bodyPivot = markNamedPart(makeBonePivot('body_pivot', animGroup, [0, L.hipY, 0], {
        role: 'creature_root', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-22, 22], y: [-35, 35], z: [-18, 18] }
    }));

    const torsoSpec = createCreatureTorsoSpec(L.len, L.chestRx, L.chestRy, 0.76, 0.88, 0.055 * S, {
        dorsalRidge: 0.08, sternalKeel: 0.14, bellyFlat: 0.06,
        muscleProfile: { pectoralBulge: 0.14, ribFluting: 0.06, flankTuck: 0.14, haunchFlare: 0.12 }
    });
    const torsoMesh = markNamedPart(makeMesh('stalker_torso', torsoSpec.makeTorsoGeo({ tubularSeg: 24, radialSeg: 18 }), matHide));
    bodyPivot.add(torsoMesh);

    const sFront = torsoSpec.evalAtZ(L.frontZ);
    const sMid = torsoSpec.evalAtZ(L.saddleZ);
    const sRear = torsoSpec.evalAtZ(L.rearZ);

    // Static scapula & haunch muscle masses blended seamlessly into torso
    for (const [tag, zPos, slice, rBase, scZ] of [
        ['scapula', L.frontZ * 0.94, sFront, 0.135 * S, 1.25],
        ['haunch', L.rearZ * 0.94, sRear, 0.145 * S, 1.32]
    ]) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const mGeo = makeSmoothBlob(rBase, { wSeg: 10, hSeg: 8, amp: 0.05, scaleX: 0.72, scaleY: 1.08, scaleZ: scZ, seed: sgn > 0 ? 11 : 17 });
            const mMesh = makeMesh(`stalker_${tag}_${side}`, mGeo, matHide);
            mMesh.position.set(sgn * (slice.rx * 0.70), slice.cy - slice.ry * 0.06, zPos);
            mMesh.updateMatrix();
            blendSeamNormals(mMesh, mMesh.matrix, torsoMesh, null, 0.09 * S);
            bodyPivot.add(mMesh);
        }
    }

    // Ventral countershading scutes strictly inside [-0.68 * halfL, +0.68 * halfL]
    for (let i = 0; i < 4; i++) {
        const u = -0.58 + i * 0.38;
        const zScute = u * L.halfL;
        const sl = torsoSpec.evalAtZ(zScute);
        const scGeo = makeCurvedPatch(sl.rx * 1.34, L.halfL * 0.36, 0.014 * S, 1.85, 0.22, { segX: 6, segY: 3, oval: 0.55 });
        const scMesh = makeMesh(`stalker_ventral_scute_${i + 1}`, scGeo, matVentral);
        scMesh.position.set(0, sl.botY + 0.004 * S, zScute);
        scMesh.rotation.set(Math.PI * 0.5, 0, 0);
        bodyPivot.add(scMesh);
    }

    // Chest rift core gem (localized emissive focal point on sternum)
    const chestFrame = torsoSpec.evalSurfaceFrameAt(L.halfL * 0.62, Math.PI, 0.008 * S);
    const chestCoreGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.044 * S, { wSeg: 6, hSeg: 5, amp: 0.08, scaleX: 0.85, scaleY: 1.25, scaleZ: 0.65, seed: 3 })), 0.14);
    const chestCore = markNamedPart(makeMesh('stalker_sternum_core', chestCoreGeo, matCore));
    chestCore.position.set(...chestFrame.pos);
    chestCore.rotation.set(0.55, 0, 0);
    bodyPivot.add(chestCore);

    // ---- 2. Dorsal Spine Spikes & Carapace Armor (Zero Seat Obstruction) ----
    const dorsalZones = L.carapaceTier >= 1
        ? [L.halfL * 0.62, L.halfL * 0.42, L.halfL * 0.24, -L.halfL * 0.34, -L.halfL * 0.56]
        : [L.halfL * 0.52, -L.halfL * 0.46];

    for (let i = 0; i < dorsalZones.length; i++) {
        const zSp = dorsalZones[i];
        if (Math.abs(zSp - L.saddleZ) <= 0.15 * S) continue;
        const isFrontZone = zSp > L.saddleZ;
        const spLen = (isFrontZone ? 0.125 : 0.105) * L.crestS * (1 - (i % 3) * 0.12);
        const pt = torsoSpec.evalSurfaceAt(zSp, 0, -0.012 * S);
        const spGeo = bakeConvexEdgeHighlight(makeFaceted(makeTaperedTube(
            [[0, 0, 0], [0, spLen * 0.55, -spLen * 0.38], [0, spLen * 0.88, -spLen * 0.86]],
            [0.030 * S, 0.018 * S, 0.004 * S], 6, 5, { profile: 'blade_lock' }
        )), 0.12);
        const spMat = (L.carapaceTier >= 2 && i === 1) ? matCore : matChitin;
        const spMesh = makeMesh(`stalker_dorsal_spine_${i + 1}`, spGeo, spMat);
        spMesh.position.set(...pt);
        spMesh.rotation.z = (rand() - 0.5) * 0.06;
        bodyPivot.add(spMesh);
    }

    if (L.carapaceTier >= 2) {
        for (const [zoneTag, zStart, zEnd, angDeg, thick] of [
            ['shoulder_plate', L.frontZ - 0.10 * S, L.frontZ + 0.14 * S, 52, 0.018 * S],
            ['haunch_plate', L.rearZ - 0.12 * S, L.rearZ + 0.10 * S, 58, 0.016 * S]
        ]) {
            const zMid = (zStart + zEnd) * 0.5;
            for (const side of ['l', 'r']) {
                const sgn = side === 'l' ? 1 : -1;
                const fr = torsoSpec.evalSurfaceFrameAt(zMid, sgn * (angDeg * Math.PI / 180), thick * 0.32);
                const pGeo = makeCurvedPatch(0.16 * S, (zEnd - zStart), thick, 2.2, 0.45, { segX: 6, segY: 4, oval: 0.45 });
                const pMesh = markNamedPart(makeMesh(`stalker_${zoneTag}_${side}`, pGeo, matChitin));
                pMesh.position.set(...fr.pos);
                pMesh.rotation.set(Math.PI * 0.5 + fr.rotLongitudinal[0] * 0.35, 0, -sgn * (angDeg * Math.PI / 180));
                bodyPivot.add(pMesh);
                if (zoneTag === 'shoulder_plate' && side === 'r') {
                    mountSurfaceDecal('stalker_flank_sigil_r', pMesh, matSigilDecal, [0.11 * S, 0.11 * S], {
                        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto'
                    });
                }
            }
        }
    }

    // Hero Asymmetry #1: Left-shoulder Rift Fracture Crystal Cluster (visible in front_34 & top_down)
    const scarFrame = torsoSpec.evalSurfaceFrameAt(L.frontZ + 0.03 * S, 0.68, -0.008 * S);
    for (let k = 0; k < 3; k++) {
        const shLen = (0.095 - k * 0.020) * L.crestS;
        const shGeo = bakeConvexEdgeHighlight(makeFaceted(makeTaperedTube(
            [[0, 0, 0], [shLen * 0.42, shLen * 0.58, -shLen * 0.25], [shLen * 0.65, shLen * 0.92, -shLen * 0.48]],
            [0.022 * S, 0.014 * S, 0.003 * S], 5, 5
        )), 0.18);
        const shMesh = makeMesh(`stalker_rift_scar_shard_${k + 1}`, shGeo, matCore);
        shMesh.position.set(scarFrame.pos[0] + (k - 1) * 0.014 * S, scarFrame.pos[1] + (k === 1 ? 0.018 : -0.008) * S, scarFrame.pos[2] - k * 0.032 * S);
        shMesh.rotation.set(-0.12 + k * 0.14, 0.18 * (k - 1), -0.22 - k * 0.10);
        bodyPivot.add(shMesh);
    }

    // ---- 3. Skinned Neck, Mane Spines, Throat Scutes & Craniofacial Head ----
    const headSpec = {
        headProfile: 'feline',
        headLen: L.headLen,
        craniumW: 0.22 * S,
        craniumH: 0.21 * S,
        snoutW: 0.12 * S,
        snoutH: 0.11 * S,
        snoutDrop: 0.025 * S,
        browRidge: 0.12,
        cheekboneFlare: 0.14
    };

    const neckRes = buildCreatureNeck(torsoSpec, bodyPivot, matHide, {
        scale: S, name: 'stalker_neck', zNeck: L.halfL * 0.80,
        neckH: L.neckH, neckFwd: L.neckFwd,
        rBase: 0.145 * S, rMid: 0.118 * S, rTip: 0.095 * S,
        craniumW: headSpec.craniumW, craniumH: headSpec.craniumH, boneCount: 3
    });

    // Dorsal neck mane tufts (strictly via evalNeckAt)
    for (let i = 0; i < 3; i++) {
        const u = 0.22 + i * 0.25;
        const info = neckRes.evalNeckAt(u, -0.008 * S);
        const mLen = (0.095 - i * 0.012) * L.crestS;
        const mGeo = makeTaperedTube([[0, 0, 0], [0, mLen * 0.5, -mLen * 0.55], [0, mLen * 0.65, -mLen * 1.05]], [0.028 * S, 0.016 * S, 0.004 * S], 6, 5);
        const mMesh = makeMesh(`stalker_neck_crest_${i + 1}`, mGeo, L.carapaceTier >= 1 ? matChitin : matFur);
        mMesh.position.set(...info.localPos);
        info.bone.add(mMesh);
    }

    // Ventral throat scutes (strictly via evalNeckSurfaceAt(u, Math.PI, ...))
    for (let i = 0; i < 2; i++) {
        const u = 0.26 + i * 0.30;
        const vInfo = neckRes.evalNeckSurfaceAt(u, Math.PI, -0.004 * S);
        const vGeo = makeCurvedPatch(vInfo.radius * 1.25, 0.075 * S, 0.012 * S, 2.4, 0.3, { segX: 6, segY: 3, oval: 0.5 });
        const vMesh = makeMesh(`stalker_throat_scute_${i + 1}`, vGeo, matVentral);
        vMesh.position.set(...vInfo.localPos);
        vMesh.rotation.set(vInfo.rotX, 0, 0);
        vInfo.bone.add(vMesh);
    }

    const headPivot = markNamedPart(makeBonePivot('head_pivot', neckRes.tipBone, [0, 0, 0], {
        role: 'head_look', kind: 'skinned_bone', order: 'YXZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-30, 35], y: [-50, 50], z: [-22, 22] }
    }));
    const headOffset = makeBoneOffset(headPivot, 'head_pitch_offset', [0.22, 0, 0], [0, 0, 0], { isPreview: false });
    const headMesh = markNamedPart(makeMesh('stalker_head', makeCreatureHeadLoft(headSpec), matHide));
    headOffset.add(headMesh);

    const faceRes = buildCreatureFacialFeatures(
        headSpec, headMesh, headPivot,
        { skin: matHide, trim: matVentral, horn: matClaw, teeth: matClaw },
        { faceHost: headOffset, archetypeRole: 'feline', irisColor: coreHex, pupilShape: 'slit', browFierceness: 0.85, hasArticulatedJaw: true, fangPairs: 2 }
    );

    // Articulated swept predator ears
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earAnchor = evalCreatureHeadPoint(headSpec, 0.24, sgn * 50, -0.008 * S);
        const earPivot = markNamedPart(makeBonePivot(`ear_${side}_pivot`, headOffset, earAnchor, {
            role: 'ear_twitch', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-20, 25], z: [-18, 18] }
        }));
        const earLen = 0.145 * L.crestS;
        const earGeo = makeTaperedTube(
            [[0, 0, 0], [sgn * earLen * 0.34, earLen * 0.52, -earLen * 0.45], [sgn * earLen * 0.46, earLen * 0.78, -earLen * 0.98]],
            [0.032 * S, 0.020 * S, 0.005 * S], 6, 6, { profile: 'd_trim', aspect: 0.55 }
        );
        earPivot.add(makeMesh(`stalker_ear_${side}`, earGeo, matHide));
        const innerEarGeo = makeTaperedTube(
            [[0, 0, 0.004 * S], [sgn * earLen * 0.28, earLen * 0.44, -earLen * 0.38]],
            [0.018 * S, 0.006 * S], 4, 5
        );
        earPivot.add(makeMesh(`stalker_ear_inner_${side}`, innerEarGeo, matVentral));
    }

    // Cheek ruffs (gives iconic feline-void predator silhouette from front_34)
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const ckAnchor = evalCreatureHeadPoint(headSpec, 0.42, sgn * 84, -0.008 * S);
        const ruffGeo = makeTaperedTube(
            [[0, 0, 0], [sgn * 0.045 * L.crestS, -0.015 * S, -0.055 * L.crestS], [sgn * 0.068 * L.crestS, -0.025 * S, -0.105 * L.crestS]],
            [0.026 * S, 0.016 * S, 0.004 * S], 5, 5
        );
        const ruffMesh = makeMesh(`stalker_cheek_ruff_${side}`, ruffGeo, matFur);
        ruffMesh.position.set(...ckAnchor);
        headOffset.add(ruffMesh);
    }

    // Conformed cranial chitin plate + forehead void-eye gem (mounted proud of chamfron)
    if (L.carapaceTier >= 1) {
        const helmGeo = makeConformedHeadArmor(headSpec, {
            tStart: 0.08, tEnd: 0.72, clearance: 0.012 * S, spanAngleDeg: 72, thickness: 0.014 * S, crestHeight: 0.016 * S
        });
        headOffset.add(markNamedPart(makeMesh('stalker_brow_carapace', helmGeo, matChitin)));
    }
    const browClear = L.carapaceTier >= 1 ? 0.048 * S : 0.010 * S;
    const browPt = evalCreatureHeadPoint(headSpec, 0.40, 0, browClear);
    const browGemGeo = bakeConvexEdgeHighlight(makeFaceted(makeRoundedBox(0.026 * S, 0.020 * S, 0.042 * S, 0.006 * S, 1, 2.2)), 0.16);
    const browGem = markNamedPart(makeMesh('stalker_brow_gem', browGemGeo, matCore));
    browGem.position.set(...browPt);
    headOffset.add(browGem);
    browGemGeo.dispose();

    // Hero Asymmetry #2: Twin sweeping void horns (carapaceTier >= 2); right horn battle-notched
    if (L.carapaceTier >= 2) {
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const isNotched = side === 'r';
            const hAnchor = evalCreatureHeadPoint(headSpec, 0.22, sgn * 32, -0.010 * S);
            const hLen = (isNotched ? 0.15 : 0.24) * L.crestS;
            const hornPts = isNotched
                ? [[0, 0, 0], [sgn * hLen * 0.38, hLen * 0.42, -hLen * 0.58], [sgn * hLen * 0.54, hLen * 0.56, -hLen * 0.96]]
                : [[0, 0, 0], [sgn * hLen * 0.34, hLen * 0.42, -hLen * 0.52], [sgn * hLen * 0.48, hLen * 0.64, -hLen * 1.05], [sgn * hLen * 0.40, hLen * 0.78, -hLen * 1.38]];
            const hornRadii = isNotched
                ? [0.024 * S, 0.018 * S, 0.013 * S]
                : [0.024 * S, 0.017 * S, 0.011 * S, 0.004 * S];
            const hornGeo = bakeConvexEdgeHighlight(makeFaceted(makeTaperedTube(hornPts, hornRadii, 8, 6)), 0.14);
            const hornMesh = markNamedPart(makeMesh(`stalker_horn_${side}`, hornGeo, matChitin));
            hornMesh.position.set(...hAnchor);
            headOffset.add(hornMesh);
            if (isNotched) {
                const tipGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.015 * S, { wSeg: 6, hSeg: 5, amp: 0.12, seed: 9 })), 0.18);
                const tipMesh = makeMesh('stalker_horn_scar_tip_r', tipGeo, matCore);
                tipMesh.position.set(hAnchor[0] + hornPts[2][0], hAnchor[1] + hornPts[2][1], hAnchor[2] + hornPts[2][2]);
                headOffset.add(tipMesh);
            }
        }
    }

    // ---- 4. Four 3-Bone Digitigrade Legs (+X Rotation Sign Law) ----
    const deg = Math.PI / 180;
    let frontLegLen = L.hipY - 0.055 * S;
    let rearLegLen = L.hipY - 0.055 * S;

    for (const [prefix, isFront, zPos] of [['f', true, L.frontZ], ['r', false, L.rearZ]]) {
        const restX = isFront ? 11 : -20;
        const lowerX = isFront ? -15 : 40;
        const ankleX = isFront ? 4 : -20;
        const a1 = restX * deg;
        const a2 = (restX + lowerX) * deg;
        const a3 = (restX + lowerX + ankleX) * deg;
        const cosSum = Math.cos(a1) * 0.40 + Math.cos(a2) * 0.36 + Math.cos(a3) * 0.24;
        const sLeg = torsoSpec.evalAtZ(zPos);
        const originY = sLeg.cy - sLeg.ry * 0.22;
        const totalDrop = (L.hipY + originY - 0.055 * S) / Math.max(0.6, cosSum);
        if (isFront) frontLegLen = totalDrop; else rearLegLen = totalDrop;

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const leg = makeSkinnedLimb(`leg_${prefix}${side}`, matHide, {
                digitigrade: true,
                upperLen: totalDrop * 0.40,
                lowerLen: totalDrop * 0.36,
                tarsusLen: totalDrop * 0.24,
                rTop: (isFront ? 0.095 : 0.105) * S,
                chubbyFlare: 0.18,
                rJoint: 0.062 * S,
                rEnd: 0.048 * S,
                profile: 'anatomical_leg',
                isLeg: true,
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

            const paw = makeSculptedPawOrHoof(`paw_${prefix}${side}`, 'feline_paw', {
                primary: matHide, claw: matClaw, pad: matChitin
            }, { scale: S * 1.05 });
            paw.position.set(...leg.footLocalPos);
            paw.rotation.set(...leg.footWorldFlatRot);
            leg.ankleBone.add(paw);

            // Tier 1+: Sculpted rear chitin spurs on forearms & hocks
            if (L.carapaceTier >= 1) {
                const spurGeo = bakeConvexEdgeHighlight(makeFaceted(makeTaperedTube(
                    [[0, -totalDrop * 0.06, -0.028 * S], [0, -totalDrop * 0.11, -0.075 * S], [0, -totalDrop * 0.08, -0.115 * S]],
                    [0.018 * S, 0.011 * S, 0.003 * S], 5, 5
                )), 0.12);
                const spurMesh = makeMesh(`stalker_leg_spur_${prefix}${side}`, spurGeo, matChitin);
                leg.lowerAttachFrame.add(spurMesh);
            }

            // Tier 3: Conformed chitin greave cuffs on lower legs
            if (L.carapaceTier >= 3) {
                const greaveGeo = makeConformedLimbCuff(leg, {
                    segment: 'lower', yStartFrac: 0.12, yEndFrac: 0.78,
                    clearance: 0.012 * S, flareTop: 0.010 * S, flareBot: 0.005 * S
                });
                leg.lowerAttachFrame.add(makeMesh(`stalker_greave_${prefix}${side}`, greaveGeo, matChitin));
            }
        }
    }

    // ---- 5. Skinned Whip Tail & Crystalline Void-Scythe Tip ----
    const tailRes = buildCreatureTail(torsoSpec, bodyPivot, matHide, {
        scale: S, style: 'terrestrial', name: 'stalker_tail',
        points: [
            [0, 0, 0],
            [0, 0.06 * S, -0.26 * S],
            [0, 0.18 * S, -0.56 * S],
            [0, 0.34 * S, -0.82 * S]
        ],
        radii: [0.056 * S, 0.042 * S, 0.028 * S, 0.016 * S],
        boneCount: 3, bonePrefix: 'tail'
    });
    for (const b of tailRes.bones) {
        registerJoint(b, { role: 'tail_wag', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y'], limitsDeg: { x: [-30, 35], y: [-40, 40] } });
    }

    // Tail-tip void scythe & glowing rift crystal mounted at [0, 0, 0] on tipBone
    const scytheCoreGeo = bakeConvexEdgeHighlight(makeFaceted(makeSmoothBlob(0.032 * S, { wSeg: 6, hSeg: 5, amp: 0.10, scaleX: 0.6, scaleY: 1.0, scaleZ: 1.6, seed: 21 })), 0.18);
    tailRes.tipBone.add(markNamedPart(makeMesh('stalker_tail_core', scytheCoreGeo, matCore)));
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const bladeGeo = bakeConvexEdgeHighlight(makeFaceted(makeTaperedTube(
            [[0, 0, 0], [sgn * 0.055 * L.crestS, 0.015 * S, -0.075 * L.crestS], [sgn * 0.025 * L.crestS, 0.032 * S, -0.175 * L.crestS]],
            [0.016 * S, 0.012 * S, 0.002 * S], 6, 4, { profile: 'blade_lock' }
        )), 0.14);
        tailRes.tipBone.add(makeMesh(`stalker_tail_blade_${side}`, bladeGeo, matChitin));
    }

    // ---- 6. Standard Sockets & Analytical Colliders ----
    const seatPt = torsoSpec.evalSurfaceAt(L.saddleZ, 0, 0.024 * S);
    addSocket('rider_seat', bodyPivot, seatPt, [0, 0, 0], { accepts: ['character_rider'] });
    addSocket('head_top', headOffset, [0, 0.125 * S, 0.04 * S], [0, 0, 0], { accepts: ['hat', 'vfx_status'] });
    addSocket('mouth_fx', (faceRes && faceRes.jawPivot) || headOffset, [0, -0.03 * S, L.headLen * 0.78], [0, 0, 0], { accepts: ['vfx_breath'] });

    addAutoCollider(bodyPivot, { name: 'col_stalker_torso', type: 'capsule', parentNode: bodyPivot, layer: 'creature', axis: 'z' });
    addAutoCollider(headOffset, { name: 'col_stalker_head', type: 'sphere', parentNode: headOffset, layer: 'creature' });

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
            hockHeight: Number((rearLegLen * 0.24).toFixed(4))
        }
    });
}