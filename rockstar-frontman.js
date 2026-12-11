// Asset: rockstar_frontman | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl Chibi Rockstar Frontman with biker jacket, mohawk/headset swap, articulated spiked pauldrons, and stage scarf.
// Hybrid skinned biped_humanoid (lite_11 / standard_15 ready) with 6-channel facial morphs and blind-plug sockets.

export const meta = {
    id: 'rockstar_frontman',
    name: 'Vinyl Rockstar Frontman',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'rockstar', 'music_stage', 'punk', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_punk', options: ['crimson_punk', 'glam_midnight', 'cyber_amp'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.18, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'mohawk_shades', options: ['mohawk_shades', 'spiky_headset', 'mohawk_bare'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crimson Punk', values: { colorway: 'crimson_punk', accentColor: '', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'mohawk_shades', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Acoustic Rebel', values: { colorway: 'crimson_punk', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'mohawk_bare', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Arena Headliner', values: { colorway: 'glam_midnight', accentColor: '', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'mohawk_shades', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Cyber Encore', values: { colorway: 'cyber_amp', accentColor: '#00E5FF', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'spiky_headset', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Glam Vocalist', values: { colorway: 'glam_midnight', accentColor: '#FF3B6B', buildWidth: 0.94, pauldronsTier: 1, headgearStyle: 'spiky_headset', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['electric_v_guitar', 'stage_amp_stack', 'retro_stage_microphone', 'concert_truss_arch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeTaperedTube,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, mountPivotAtLocal,
        makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidScarf, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_punk', 'glam_midnight', 'cyber_amp'], 'crimson_punk');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.18, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['mohawk_shades', 'spiky_headset', 'mohawk_bare'], 'mohawk_shades');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        crimson_punk: {
            leather: '#272B35', tee: '#C93B4B', pants: '#323C4F', metal: '#C4CFD9',
            skin: '#F4C6A8', hair: '#D12E4D', scarf: '#C93B4B', neon: '#FF3B6B', lens: '#2A1830'
        },
        glam_midnight: {
            leather: '#2B2642', tee: '#5E3899', pants: '#2E323D', metal: '#E0B04B',
            skin: '#F2C1A0', hair: '#8D6EE6', scarf: '#D4A24C', neon: '#FF9E2C', lens: '#382048'
        },
        cyber_amp: {
            leather: '#22323D', tee: '#2D3642', pants: '#252D3B', metal: '#B8C4D0',
            skin: '#EFC0A2', hair: '#2B3648', scarf: '#2B8FA8', neon: '#00E5FF', lens: '#163547'
        }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.crimson_punk;
    const neonHex = resolveHex(accentColor, pal.neon);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.34 * S * buildWidth,
        torsoD: 0.24 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.048 * S
    });

    const matSkin = makeMat('mat_rock_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_rock_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.52, metalness: 0.0 });
    const matTee = makeMat('mat_rock_tee', 'cloth_accent', { color: pal.tee, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matPants = makeMat('mat_rock_pants', 'primary_surface', { color: pal.pants, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_rock_leather', 'secondary_trim', { color: pal.leather, roughness: 0.68, metalness: 0.05, microKind: 'leather' });
    const matScarf = makeMat('mat_rock_scarf', 'cloth_accent', { color: pal.scarf, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matMetal = makeMat('mat_rock_metal', 'metal_hardware', { color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matHair = makeMat('mat_rock_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matSole = makeMat('mat_rock_sole', 'secondary_trim', { color: '#242830', roughness: 0.84, metalness: 0.02, microKind: 'rubber' });
    const matGlass = makeMat('mat_rock_lens', 'glass_clear', {
        color: pal.lens, roughness: 0.10, metalness: 0.20,
        transparent: true, opacity: 0.74, depthWrite: false
    });
    const matNeon = makeMat('mat_rock_neon', 'emissive_core', {
        color: neonHex, roughness: 0.14, metalness: 0.12,
        emissive: neonHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: neonHex, dayEmissiveIntensity: 0.28,
        nightEmissive: neonHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const decalTee = makeCanvasDecal('decal_rock_tee', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.moveTo(w * 0.54, h * 0.10);
        ctx.lineTo(w * 0.30, h * 0.52);
        ctx.lineTo(w * 0.48, h * 0.52);
        ctx.lineTo(w * 0.40, h * 0.90);
        ctx.lineTo(w * 0.72, h * 0.44);
        ctx.lineTo(w * 0.52, h * 0.44);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = neonHex;
        ctx.lineWidth = w * 0.045;
        ctx.stroke();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(h * 0.12)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('LIVE', w * 0.50, h * 0.96, w * 0.72);
    }, { size: 256, roughness: 0.76, metalness: 0.02, alphaTest: 0.25 });

    const decalBack = makeCanvasDecal('decal_rock_back', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = '#FFF6E5';
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.38, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = neonHex;
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
            const ang = -Math.PI * 0.5 + (i * Math.PI) / 5;
            const rad = i % 2 === 0 ? w * 0.32 : w * 0.13;
            const px = w * 0.5 + Math.cos(ang) * rad;
            const py = h * 0.5 + Math.sin(ang) * rad;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(h * 0.11)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('ROCK TOUR', w * 0.5, h * 0.92, w * 0.78);
    }, {
        size: 256, roughness: 0.62, metalness: 0.06, alphaTest: 0.25,
        dayEmissive: neonHex, dayEmissiveIntensity: 0.08,
        nightEmissive: neonHex, nightEmissiveIntensity: 0.55, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_punk;
        const nHex = rHex(applied.accentColor, p.neon);
        if (matByName.mat_rock_leather) matByName.mat_rock_leather.color.set(p.leather);
        if (matByName.mat_rock_tee) matByName.mat_rock_tee.color.set(p.tee);
        if (matByName.mat_rock_pants) matByName.mat_rock_pants.color.set(p.pants);
        if (matByName.mat_rock_metal) matByName.mat_rock_metal.color.set(p.metal);
        if (matByName.mat_rock_hair) matByName.mat_rock_hair.color.set(p.hair);
        if (matByName.mat_rock_scarf) matByName.mat_rock_scarf.color.set(p.scarf);
        if (matByName.mat_rock_lens) matByName.mat_rock_lens.color.set(p.lens);
        if (matByName.mat_rock_neon) {
            matByName.mat_rock_neon.color.set(nHex);
            setDayEmissive(matByName.mat_rock_neon, nHex, 0.28);
            setNightEmissive(matByName.mat_rock_neon, nHex, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH,
        buildWidth,
        chestRx: L.torsoW * 0.5,
        chestRz: L.torsoD * 0.5
    });

    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.32);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matPants);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matTee));
    trunk.torsoPivot.add(torsoMesh);

    mountSurfaceDecal('decal_tee_bolt', torsoMesh, decalTee, [0.105 * S, 0.12 * S], {
        face: '+z',
        surfaceOffset: 0.0045 * S,
        offsetUV: [0, 0.065 * S],
        conformToSurface: 'auto',
        parent: trunk.torsoPivot
    });

    const jacketGeo = makeConformedGarmentShell(torsoSpec, 0.035 * S, L.torsoH * 0.95, {
        clearance: 0.015 * S,
        thickness: 0.018 * S,
        openFrontDeg: 62,
        lapelFlare: 0.018 * S,
        hemFlare: 0.020 * S
    });
    const jacketMesh = markNamedPart(makeMesh('char_jacket', jacketGeo, matLeather));
    trunk.torsoPivot.add(jacketMesh);
    jacketGeo.dispose();

    mountSurfaceDecal('decal_jacket_back', jacketMesh, decalBack, [0.16 * S, 0.16 * S], {
        face: '-z',
        surfaceOffset: 0.005 * S,
        offsetUV: [0, 0.055 * S],
        conformToSurface: 'auto',
        parent: trunk.torsoPivot
    });

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, {
        overOuterGarment: true,
        thickness: 0.016 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.003 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.056 * S, 0.022 * S, 0.008 * S, 2, 2.4), 0.14);
    const buckleMesh = makeMesh('char_belt_buckle', buckleGeo, matMetal);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const buckleCoreGeo = makeRoundedBox(0.034 * S, 0.024 * S, 0.012 * S, 0.005 * S, 2, 2.2);
    const buckleCore = makeMesh('char_belt_buckle_core', buckleCoreGeo, matNeon, false);
    buckleCore.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.009 * S);
    trunk.torsoPivot.add(buckleCore);
    buckleCoreGeo.dispose();

    const rStud = 0.010 * S;
    const studGeo = new THREE.CylinderGeometry(rStud * 0.45, rStud, 0.012 * S, 6);
    studGeo.rotateX(Math.PI * 0.5);
    const beltAngles = [-2.55, -1.75, -0.95, 0.95, 1.75, 2.55];
    for (let i = 0; i < beltAngles.length; i++) {
        const ang = beltAngles[i];
        const pt = torsoSpec.evalOuterSurfaceAt(0.095 * S, ang, 0.002 * S);
        const stud = makeMesh(`belt_stud_${i}`, studGeo, matMetal, false);
        stud.position.set(pt[0], pt[1], pt[2]);
        stud.rotation.y = ang;
        trunk.torsoPivot.add(stud);
    }

    const lapelAngles = [-0.62, 0.62];
    const lapelHeights = [L.torsoH * 0.78, L.torsoH * 0.62];
    for (let i = 0; i < lapelAngles.length; i++) {
        for (let j = 0; j < lapelHeights.length; j++) {
            const pt = torsoSpec.evalOuterSurfaceAt(lapelHeights[j], lapelAngles[i], 0.004 * S);
            const pin = makeMesh(`lapel_stud_${i}_${j}`, studGeo, matMetal, false);
            pin.position.set(pt[0], pt[1], pt[2]);
            pin.rotation.y = lapelAngles[i];
            trunk.torsoPivot.add(pin);
        }
    }
    studGeo.dispose();

    const bandolierStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.72, 0.006 * S);
    const bandolierEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -1.25, 0.008 * S);
    const strapGeo = makeTorsoConformedStrap(torsoSpec, bandolierStart, bandolierEnd, {
        mode: 'cross_chest',
        clearance: 0.020 * S,
        strapWidth: 0.042 * S,
        strapThick: 0.010 * S,
        inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('guitar_strap_bandolier', strapGeo, matLeather)));
    strapGeo.dispose();

    const strapRingGeo = new THREE.TorusGeometry(0.014 * S, 0.004 * S, 6, 12);
    const ringTop = makeMesh('strap_ring_top', strapRingGeo, matMetal, false);
    ringTop.position.set(bandolierStart[0], bandolierStart[1], bandolierStart[2] + 0.008 * S);
    ringTop.rotation.y = 0.72;
    trunk.torsoPivot.add(ringTop);
    const ringBot = makeMesh('strap_ring_bot', strapRingGeo, matMetal, false);
    ringBot.position.set(bandolierEnd[0], bandolierEnd[1], bandolierEnd[2]);
    ringBot.rotation.y = -1.25;
    trunk.torsoPivot.add(ringBot);
    strapRingGeo.dispose();

    const chainPts = [
        torsoSpec.evalOuterSurfaceAt(0.08 * S, -0.78, 0.006 * S),
        torsoSpec.evalOuterSurfaceAt(0.01 * S, -1.25, 0.022 * S),
        torsoSpec.evalOuterSurfaceAt(-0.01 * S, -1.68, 0.024 * S),
        torsoSpec.evalOuterSurfaceAt(0.08 * S, -2.15, 0.006 * S)
    ];
    const chainGeo = makeTaperedTube(chainPts, 0.007 * S, 14, 6);
    trunk.torsoPivot.add(makeMesh('hip_wallet_chain', chainGeo, matMetal, false));
    chainGeo.dispose();

    const iemPos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 2.55, 0.012 * S);
    const iemPackGeo = makeRoundedBox(0.056 * S, 0.072 * S, 0.028 * S, 0.008 * S, 2, 2.4);
    const iemPack = markNamedPart(makeMesh('stage_iem_pack', iemPackGeo, matLeather));
    iemPack.position.set(iemPos[0], iemPos[1], iemPos[2]);
    iemPack.rotation.y = 2.55;
    trunk.torsoPivot.add(iemPack);
    iemPackGeo.dispose();

    const iemAntGeo = new THREE.CylinderGeometry(0.004 * S, 0.005 * S, 0.068 * S, 6);
    const iemAnt = makeMesh('stage_iem_antenna', iemAntGeo, matMetal, false);
    iemAnt.position.set(0.014 * S, 0.056 * S, 0);
    iemPack.add(iemAnt);
    iemAntGeo.dispose();

    const iemLedGeo = makeRoundedBox(0.014 * S, 0.010 * S, 0.008 * S, 0.003 * S, 2, 2.0);
    const iemLed = makeMesh('stage_iem_led', iemLedGeo, matNeon, false);
    iemLed.position.set(-0.010 * S, 0.018 * S, 0.014 * S);
    iemPack.add(iemLed);
    iemLedGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarPts = [];
    for (let i = 0; i <= 10; i++) {
        const ang = -Math.PI * 0.72 + (i / 10) * Math.PI * 1.44;
        collarPts.push([
            Math.sin(ang) * 0.088 * S,
            trunk.toUpperTorsoY(L.torsoH + 0.004 * S),
            -Math.cos(ang) * 0.084 * S
        ]);
    }
    const collarGeo = makeTaperedTube(collarPts, 0.018 * S, 16, 8, { profile: 'd_trim' });
    trunk.upperTorsoHost.add(makeMesh('jacket_collar_rim', collarGeo, matLeather));
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.065 * L.headH;
    const rBlush = 0.036 * L.headH;
    const blushGeo = makeRoundedBox(rBlush * 1.9, rBlush * 1.05, rBlush * 0.45, rBlush * 0.25, 2, 2.4);
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye,
            irisColor: neonHex,
            highlightStyle: 'star',
            showLash: true,
            showEyelid: true,
            eyelidColor: pal.skin,
            skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot,
            azimuthDeg: sgn * 22,
            elevationDeg: -4,
            normalOffset: -rEye * 0.22
        });
        const blush = makeMesh(`cheek_blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blush, headMesh, {
            parent: trunk.headPivot,
            azimuthDeg: sgn * 30,
            elevationDeg: -14,
            normalOffset: -rBlush * 0.14
        });
    }
    blushGeo.dispose();

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH,
        noseStyle: 'upturned_cute',
        mouthStyle: 'sculpted_cavity'
    });

    const hairStyle = headgearStyle === 'spiky_headset' ? 'spiky_hero' : 'mohawk';
    const hair = buildStylizedHairstyle(L.headH, hairStyle, matHair, {
        hasAhoge: headgearStyle === 'spiky_headset',
        hasTail: hairStyle === 'mohawk',
        claspMat: matMetal
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    const rHoop = 0.015 * S;
    const hoopGeo = new THREE.TorusGeometry(rHoop, 0.004 * S, 6, 12);
    const earPt1 = evalVinylHeadPoint(L.headH, 92, -12, 0.010 * S);
    const earPt2 = evalVinylHeadPoint(L.headH, 94, -20, 0.012 * S);
    for (let i = 0; i < 2; i++) {
        const pt = i === 0 ? earPt1 : earPt2;
        const hoop = makeMesh(`ear_piercing_${i}`, hoopGeo, matMetal, false);
        hoop.position.set(pt[0], pt[1] + L.headH * 0.46, pt[2]);
        hoop.rotation.y = Math.PI * 0.45;
        trunk.headPivot.add(hoop);
    }
    hoopGeo.dispose();

    if (headgearStyle === 'mohawk_shades') {
        const bridgePt = evalVinylHeadPoint(L.headH, 0, -2, 0.022 * S);
        const bridgeY = bridgePt[1] + L.headH * 0.46;
        const bridgeZ = bridgePt[2];
        const bridgeGeo = makeRoundedBox(0.056 * S, 0.014 * S, 0.014 * S, 0.005 * S, 2, 2.2);
        const bridgeMesh = markNamedPart(makeMesh('rock_shades_bridge', bridgeGeo, matMetal));
        bridgeMesh.position.set(0, bridgeY, bridgeZ);
        trunk.headPivot.add(bridgeMesh);
        bridgeGeo.dispose();

        const frameGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.098 * S, 0.066 * S, 0.016 * S, 0.012 * S, 2, 2.2), 0.14);
        const lensGeo = makeRoundedBox(0.082 * S, 0.050 * S, 0.010 * S, 0.008 * S, 2, 2.2);
        const rimDotGeo = makeRoundedBox(0.014 * S, 0.014 * S, 0.012 * S, 0.004 * S, 2, 2.0);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const lensCenterX = sgn * 0.072 * S;
            const frame = makeMesh(`rock_shades_frame_${side}`, frameGeo, matMetal);
            frame.position.set(lensCenterX, bridgeY - 0.004 * S, bridgeZ - 0.006 * S);
            frame.rotation.set(0, sgn * 0.24, -sgn * 0.08);
            trunk.headPivot.add(frame);

            const lens = makeMesh(`rock_shades_lens_${side}`, lensGeo, matGlass, false);
            lens.position.set(0, 0, 0.005 * S);
            frame.add(lens);

            const dot = makeMesh(`rock_shades_accent_${side}`, rimDotGeo, matNeon, false);
            dot.position.set(sgn * 0.044 * S, 0.024 * S, 0.007 * S);
            frame.add(dot);

            const templeStart = [lensCenterX + sgn * 0.046 * S, bridgeY + 0.004 * S, bridgeZ - 0.018 * S];
            const earAnchor = evalVinylHeadPoint(L.headH, sgn * 90, -2, 0.014 * S);
            const templeGeo = makeTaperedTube([
                templeStart,
                [sgn * (L.headRx + 0.022 * S), bridgeY + 0.006 * S, bridgeZ * 0.45],
                [earAnchor[0], earAnchor[1] + L.headH * 0.46, earAnchor[2]]
            ], 0.008 * S, 10, 6);
            trunk.headPivot.add(makeMesh(`rock_shades_temple_${side}`, templeGeo, matMetal, false));
            templeGeo.dispose();
        }
        frameGeo.dispose();
        lensGeo.dispose();
        rimDotGeo.dispose();
    } else if (headgearStyle === 'spiky_headset') {
        const bandPts = [];
        for (let i = 0; i <= 10; i++) {
            const el = -6 + (i / 10) * 192;
            const az = el <= 90 ? 90 : -90;
            const elev = el <= 90 ? el : 180 - el;
            const pt = evalVinylHeadPoint(L.headH, az, elev, 0.036 * S);
            bandPts.push([pt[0], pt[1] + L.headH * 0.46, pt[2] - 0.012 * S]);
        }
        const bandGeo = makeTaperedTube(bandPts, 0.014 * S, 18, 8, { profile: 'strap' });
        trunk.headPivot.add(markNamedPart(makeMesh('stage_headset_band', bandGeo, matLeather)));
        bandGeo.dispose();

        const rEarCup = 0.046 * S;
        const cupGeo = new THREE.CylinderGeometry(rEarCup, rEarCup * 1.08, 0.030 * S, 14);
        cupGeo.rotateZ(Math.PI * 0.5);
        const cupRingGeo = new THREE.TorusGeometry(rEarCup * 0.72, 0.006 * S, 6, 14);
        cupRingGeo.rotateY(Math.PI * 0.5);

        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const ep = evalVinylHeadPoint(L.headH, sgn * 90, -6, 0.018 * S);
            const cup = makeMesh(`headset_cup_${side}`, cupGeo, matMetal);
            cup.position.set(ep[0], ep[1] + L.headH * 0.46, ep[2] - 0.008 * S);
            trunk.headPivot.add(cup);

            const ring = makeMesh(`headset_ring_${side}`, cupRingGeo, matNeon, false);
            ring.position.set(sgn * 0.014 * S, 0, 0);
            cup.add(ring);
        }
        cupGeo.dispose();
        cupRingGeo.dispose();

        const micStart = evalVinylHeadPoint(L.headH, 86, -12, 0.022 * S);
        const micMid = evalVinylHeadPoint(L.headH, 48, -22, 0.030 * S);
        const micEnd = evalVinylHeadPoint(L.headH, 16, -24, 0.034 * S);
        const boomGeo = makeTaperedTube([
            [micStart[0], micStart[1] + L.headH * 0.46, micStart[2]],
            [micMid[0], micMid[1] + L.headH * 0.46, micMid[2]],
            [micEnd[0], micEnd[1] + L.headH * 0.46, micEnd[2]]
        ], 0.006 * S, 12, 6);
        trunk.headPivot.add(makeMesh('headset_mic_boom', boomGeo, matMetal, false));
        boomGeo.dispose();

        const rMicTip = 0.014 * S;
        const tipGeo = makeRoundedBox(rMicTip * 1.4, rMicTip * 1.1, rMicTip * 1.8, rMicTip * 0.45, 2, 2.4);
        const micTip = makeMesh('headset_mic_tip', tipGeo, matSole, false);
        micTip.position.set(micEnd[0], micEnd[1] + L.headH * 0.46, micEnd[2]);
        trunk.headPivot.add(micTip);
        tipGeo.dispose();
    }

    const rSpike = 0.011 * S;
    const spikeGeo = new THREE.CylinderGeometry(0.002 * S, rSpike, 0.028 * S, 6);

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matLeather, {
            upperLen: L.upperArmLen,
            lowerLen: L.lowerArmLen,
            rTop: 0.058 * S,
            rJoint: 0.048 * S,
            rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20,
            lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`,
            lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, {
            clearance: 0.013 * S,
            flareTop: 0.010 * S,
            flareBot: 0.006 * S
        });
        const bracer = makeMesh(`wrist_cuff_${side}`, cuffGeo, matLeather);
        arm.lowerAttachFrame.add(bracer);
        cuffGeo.dispose();

        for (let k = 0; k < 3; k++) {
            const ang = -0.9 + k * 0.9;
            const wStud = makeMesh(`wrist_spike_${side}_${k}`, spikeGeo, matMetal, false);
            wStud.position.set(
                Math.sin(ang) * 0.056 * S,
                -L.lowerArmLen * 0.72,
                Math.cos(ang) * 0.056 * S
            );
            wStud.rotation.set(Math.cos(ang) * Math.PI * 0.5, 0, -Math.sin(ang) * Math.PI * 0.5);
            arm.lowerAttachFrame.add(wStud);
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen,
            endRestRot: arm.endRestRot,
            scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(
                `pauldron_${side}_pivot`,
                trunk.upperTorsoHost,
                [sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0],
                {
                    role: 'pauldron_hinge',
                    order: 'XYZ',
                    axes: ['z'],
                    limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
                }
            );
            const pW = 0.125 * S * (0.88 + pauldronsTier * 0.10);
            const pH = 0.135 * S;
            const pGeo = bakeConvexEdgeHighlight(
                makeCurvedPatch(pW, pH, 0.022 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.72 }),
                0.14
            );
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matLeather));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const spikeCount = pauldronsTier === 3 ? 3 : 2;
            for (let sIdx = 0; sIdx < spikeCount; sIdx++) {
                const sp = makeMesh(`pauldron_spike_${side}_${sIdx}`, spikeGeo, matMetal, false);
                const zOff = (sIdx - (spikeCount - 1) * 0.5) * 0.042 * S;
                sp.position.set(sgn * (pW * 0.44), 0.040 * S, zOff);
                sp.rotation.z = -sgn * 0.48;
                pPivot.add(sp);
            }

            if (pauldronsTier === 3) {
                const subGeo = bakeConvexEdgeHighlight(
                    makeCurvedPatch(pW * 0.92, pH * 0.62, 0.016 * S, 2.5 / Math.max(0.05, pW), 1.1 / Math.max(0.05, pH), { oval: 0.65 }),
                    0.12
                );
                const subMesh = makeMesh(`pauldron_tier2_${side}`, subGeo, matMetal);
                subMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.52);
                subMesh.position.set(sgn * (pW * 0.52), -0.020 * S, 0);
                pPivot.add(subMesh);
                subGeo.dispose();
            }
        } else {
            const epGeo = makeRoundedBox(0.082 * S, 0.018 * S, 0.046 * S, 0.007 * S, 2, 2.2);
            const epMesh = makeMesh(`shoulder_epaulet_${side}`, epGeo, matMetal);
            epMesh.position.set(sgn * (L.shoulderHalfW - 0.032 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.052 * S), 0);
            epMesh.rotation.z = -sgn * 0.24;
            trunk.upperTorsoHost.add(epMesh);
            epGeo.dispose();
        }
    }
    spikeGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matPants, {
            upperLen: L.upperLegLen,
            lowerLen: L.lowerLegLen,
            rTop: 0.068 * S,
            rJoint: 0.056 * S,
            rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0],
            isLeg: true,
            profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`,
            lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneePatchGeo = makeRoundedBox(0.072 * S, 0.056 * S, 0.020 * S, 0.008 * S, 2, 2.2);
        const kneePatch = makeMesh(`knee_pad_${side}`, kneePatchGeo, matLeather, false);
        kneePatch.position.set(0, -0.012 * S, 0.054 * S);
        leg.lowerAttachFrame.add(kneePatch);
        kneePatchGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(
            side,
            footPivot ?? leg.lowerAttachFrame,
            { leather: matLeather, sole: matSole, hardware: matMetal },
            { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true }
        );
    }

    buildHumanoidScarf(torsoSpec, trunk, matScarf, {
        scale: S,
        side: 'r',
        tasselMat: matMetal
    });

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.14 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.hipSpreadX + 0.09 * S, 0.04 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider(animGroup, { name: 'col_char_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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