// Asset: lich | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Arcane Lich: Biped Hybrid-Skinned Rig, Hood/Iron Crown, Rib Gorget, Phylactery Core & Arcana Halo
// 4-View Polish: Skull-Vinyl Face + Runic Tabard + Asymmetric Hip Reliquary + Dorsal Spine-Halo & Skinned Mantle

export const meta = {
    id: 'lich',
    name: 'Arcane Lich',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'lich', 'mage', 'undead', 'necromancer', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crypt_violet', options: ['crypt_violet', 'frost_phylactery', 'ember_sovereign'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 0.98, min: 0.86, max: 1.16, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'hood_crown', options: ['hood_crown', 'iron_crown', 'deep_hood'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Crypt Archlich', values: { colorway: 'crypt_violet', accentColor: '', buildWidth: 0.98, pauldronsTier: 2, headgearStyle: 'hood_crown', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Acolyte Lich', values: { colorway: 'crypt_violet', accentColor: '', buildWidth: 0.86, pauldronsTier: 1, headgearStyle: 'deep_hood', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Dread Sovereign', values: { colorway: 'ember_sovereign', accentColor: '', buildWidth: 1.16, pauldronsTier: 3, headgearStyle: 'iron_crown', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Frost Phylactery', values: { colorway: 'frost_phylactery', accentColor: '#00E5FF', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'hood_crown', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crowned Necrolord', values: { colorway: 'ember_sovereign', accentColor: '#FF3B6B', buildWidth: 0.92, pauldronsTier: 3, headgearStyle: 'iron_crown', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['soul_phylactery_staff', 'necromancer_grimoire', 'crypt_bone_altar', 'spectral_wisp_orb'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeFaceted, bakeConvexEdgeHighlight, makeVinylHead, makeHoodShell, evalVinylHeadPoint,
        makeStrutBetween, mountPivotAtLocal, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap, buildStylizedEye,
        buildHumanoidFacialFeatures, makeSkinnedLimb, makeConformedLimbCuff,
        buildVinylMittenHand, buildStylizedBoot, buildHumanoidCape, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crypt_violet', 'frost_phylactery', 'ember_sovereign'], 'crypt_violet');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.86, 1.16, 0.98);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['hood_crown', 'iron_crown', 'deep_hood'], 'hood_crown');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        crypt_violet: { robe: '#342B4F', innerRobe: '#4C396B', trim: '#252033', bone: '#DDD2BC', metal: '#C8A04A', dark: '#1B1824', gem: '#3CF59B' },
        frost_phylactery: { robe: '#243B55', innerRobe: '#355473', trim: '#1C2636', bone: '#DDE5EE', metal: '#A6BAC9', dark: '#161D28', gem: '#00E5FF' },
        ember_sovereign: { robe: '#4B232D', innerRobe: '#67303C', trim: '#281C20', bone: '#D9C8AE', metal: '#D49A42', dark: '#1E1619', gem: '#FF3B6B' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.crypt_violet;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.45 * S,
        torsoW: 0.34 * S * buildWidth,
        torsoD: 0.24 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.46 * S,
        shoulderLocalY: 0.38 * S,
        shoulderHalfW: 0.194 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.094 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        rHalo: 0.23 * S
    });

    const matBone = makeMat('mat_lich_bone', 'organic_skin', { color: pal.bone, roughness: 0.48, metalness: 0.02, microKind: 'horn_bone' });
    const matRobe = makeMat('mat_lich_robe', 'cloth_accent', { color: pal.robe, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matInnerRobe = makeMat('mat_lich_inner_robe', 'cloth_accent', { color: pal.innerRobe, roughness: 0.82, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_lich_leather', 'secondary_trim', { color: pal.trim, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matMetal = makeMat('mat_lich_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matDark = makeMat('mat_lich_dark', 'primary_surface', { color: pal.dark, roughness: 0.78, metalness: 0.04 });
    const matGem = makeMat('mat_lich_gem', 'emissive_core', {
        color: gemHex, roughness: 0.10, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.55 : 0.42,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.42,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });

    const matSealDecal = makeCanvasDecal('mat_lich_seal_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rOuter = w * 0.44;
        ctx.fillStyle = '#1D1829';
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.88, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = gemHex;
        ctx.lineWidth = w * 0.028;
        ctx.beginPath();
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2 - Math.PI * 0.5;
            const px = cx + Math.cos(a) * rOuter * 0.62;
            const py = cy + Math.sin(a) * rOuter * 0.62;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.arc(cx, cy, rOuter * 0.18, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.35, metalness: 0.20,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.18,
        nightEmissive: gemHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    const matScrollDecal = makeCanvasDecal('mat_lich_scroll_decal', (ctx, w, h) => {
        ctx.fillStyle = '#D9CBB0';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#6B5238';
        ctx.lineWidth = w * 0.05;
        ctx.strokeRect(w * 0.08, h * 0.08, w * 0.84, h * 0.84);
        ctx.fillStyle = '#2B2238';
        for (let row = 0; row < 4; row++) {
            const y = h * (0.24 + row * 0.17);
            ctx.fillRect(w * 0.18, y, w * (row === 3 ? 0.42 : 0.64), h * 0.055);
        }
        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.arc(w * 0.72, h * 0.76, w * 0.10, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, transparent: false, roughness: 0.78, metalness: 0.02 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crypt_violet;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_lich_robe) matByName.mat_lich_robe.color.set(p.robe);
        if (matByName.mat_lich_inner_robe) matByName.mat_lich_inner_robe.color.set(p.innerRobe);
        if (matByName.mat_lich_leather) matByName.mat_lich_leather.color.set(p.trim);
        if (matByName.mat_lich_bone) matByName.mat_lich_bone.color.set(p.bone);
        if (matByName.mat_lich_metal) matByName.mat_lich_metal.color.set(p.metal);
        if (matByName.mat_lich_dark) matByName.mat_lich_dark.color.set(p.dark);
        if (matByName.mat_lich_gem) {
            matByName.mat_lich_gem.color.set(g);
            setDayEmissive(matByName.mat_lich_gem, g, 0.42);
            setNightEmissive(matByName.mat_lich_gem, g, 1.55);
        }
        if (matByName.mat_lich_seal_decal) {
            setDayEmissive(matByName.mat_lich_seal_decal, g, 0.18);
            setNightEmissive(matByName.mat_lich_seal_decal, g, 0.85);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.20 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matInnerRobe);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('lich_torso', torsoSpec.makeTorsoGeo(), matInnerRobe));
    trunk.torsoPivot.add(torsoMesh);

    const outerRobeGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 32, lapelFlare: 0.016 * S, hemFlare: 0.024 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('lich_outer_robe', outerRobeGeo, matRobe)));
    outerRobeGeo.dispose();

    const gorgetGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.54, L.torsoH * 0.92, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.016 * S
    });
    const gorgetMesh = markNamedPart(makeMesh('lich_chest_gorget', gorgetGeo, matMetal));
    gorgetMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(gorgetMesh);
    gorgetGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.145 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('lich_waist_sash', beltGeo, matLeather)));
    beltGeo.dispose();

    // Sculpted skeletal rib arches across upper chest
    for (let i = 0; i < 3; i++) {
        const yRib = L.torsoH * (0.58 + i * 0.105);
        const yHost = trunk.toUpperTorsoY(yRib);
        for (const sgn of [-1, 1]) {
            const p0 = torsoSpec.evalOuterSurfaceAt(yRib, sgn * 0.14, 0.008 * S);
            const p1 = torsoSpec.evalOuterSurfaceAt(yRib + 0.01 * S, sgn * 0.55, 0.011 * S);
            const p2 = torsoSpec.evalOuterSurfaceAt(yRib + 0.018 * S, sgn * 1.05, 0.007 * S);
            const ribGeo = makeTaperedTube(
                [[p0[0], yHost, p0[2]], [p1[0], yHost + 0.01 * S, p1[2]], [p2[0], yHost + 0.018 * S, p2[2]]],
                [0.011 * S, 0.013 * S, 0.008 * S], 10, 6, { profile: 'd_trim', normalHint: [0, 1, 0] }
            );
            trunk.upperTorsoHost.add(makeMesh(`lich_rib_${i}_${sgn > 0 ? 'l' : 'r'}`, ribGeo, matBone));
            ribGeo.dispose();
        }
    }

    // Standard core_pivot: Chest Phylactery Soul-Gem
    const corePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.014 * S);
    const coreBezelGeo = makeLatheProfile([
        [0, -0.014 * S], [0.038 * S, -0.012 * S], [0.044 * S, 0], [0.036 * S, 0.014 * S], [0, 0.012 * S]
    ], 12);
    const coreBezel = makeMesh('phylactery_bezel', coreBezelGeo, matMetal);
    coreBezel.rotation.x = Math.PI * 0.5;
    coreBezel.position.set(corePos[0], trunk.toUpperTorsoY(corePos[1]), corePos[2] - 0.006 * S);
    trunk.upperTorsoHost.add(coreBezel);
    coreBezelGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [corePos[0], trunk.toUpperTorsoY(corePos[1]), corePos[2] + 0.008 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] },
        idleMotion: { spinRpm: 14, spinAxis: 'z' }
    });
    const coreGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.030 * S, 0));
    coreGemGeo.scale(0.86, 1.25, 0.65);
    const coreGem = markNamedPart(makeMesh('phylactery_core_gem', coreGemGeo, matGem, false));
    corePivot.add(coreGem);

    // Belt buckle + front hanging necromancer tabard
    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.004 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.056 * S, 0.024 * S, 0.008 * S, 2, 2.5), 0.14);
    const buckleMesh = makeMesh('lich_belt_buckle', buckleGeo, matMetal);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const buckleGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.016 * S, 0));
    const buckleGem = makeMesh('lich_buckle_gem', buckleGemGeo, matGem, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.011 * S);
    trunk.torsoPivot.add(buckleGem);

    // Front tabard cloth panel hanging from belt
    const tabardGeo = makeRoundedBox(0.14 * S, 0.30 * S, 0.018 * S, 0.006 * S, 2, 2.2, 0.88);
    const tabardMesh = markNamedPart(makeMesh('lich_front_tabard', tabardGeo, matRobe));
    tabardMesh.position.set(0, -0.07 * S, pelvisD * 0.5 + 0.018 * S);
    tabardMesh.rotation.x = -0.06;
    trunk.hipsPivot.add(tabardMesh);
    tabardGeo.dispose();

    const tabardTrimGeo = makeRoundedBox(0.148 * S, 0.024 * S, 0.022 * S, 0.005 * S, 2, 2.4);
    const tabardTrim = makeMesh('lich_tabard_hem_trim', tabardTrimGeo, matMetal);
    tabardTrim.position.set(0, -0.205 * S, pelvisD * 0.5 + 0.026 * S);
    tabardTrim.rotation.x = -0.06;
    trunk.hipsPivot.add(tabardTrim);
    tabardTrimGeo.dispose();

    // Hero Asymmetry #1: Diagonal runic bandolier strap + left-hip reliquary seal & runic scroll
    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, -0.62, 0.010 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, 0.85, 0.012 * S);
    const strapGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.018 * S, strapWidth: 0.032 * S, strapThick: 0.009 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('lich_runic_bandolier', strapGeo, matLeather)));
    strapGeo.dispose();

    const claspPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.80, -0.52, 0.014 * S);
    const claspMesh = makeMesh('lich_bandolier_clasp', new THREE.CylinderGeometry(0.022 * S, 0.022 * S, 0.012 * S, 10), matMetal);
    claspMesh.rotation.x = Math.PI * 0.5;
    claspMesh.position.set(claspPos[0], claspPos[1], claspPos[2]);
    trunk.torsoPivot.add(claspMesh);

    // Left-hip reliquary disc with circular decal + hanging runic parchment slate
    const hipDiscGeo = new THREE.CylinderGeometry(0.044 * S, 0.044 * S, 0.016 * S, 14);
    const hipDisc = markNamedPart(makeMesh('lich_hip_reliquary', hipDiscGeo, matMetal));
    hipDisc.rotation.z = Math.PI * 0.5;
    hipDisc.position.set(pelvisW * 0.5 + 0.016 * S, 0.04 * S, 0.035 * S);
    trunk.hipsPivot.add(hipDisc);
    mountSurfaceDecal('lich_reliquary_seal', hipDisc, matSealDecal, [0.072 * S, 0.072 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    const scrollSlateGeo = makeRoundedBox(0.078 * S, 0.115 * S, 0.016 * S, 0.004 * S, 2, 2.3);
    const scrollSlate = makeMesh('lich_hip_scroll', scrollSlateGeo, matLeather);
    scrollSlate.position.set(-pelvisW * 0.46, -0.05 * S, pelvisD * 0.42);
    scrollSlate.rotation.set(-0.08, -0.35, 0.06);
    trunk.hipsPivot.add(scrollSlate);
    scrollSlateGeo.dispose();
    mountSurfaceDecal('lich_scroll_runes', scrollSlate, matScrollDecal, [0.062 * S, 0.094 * S], {
        face: '+z', surfaceOffset: 0.0045
    });

    // Neck column + sculpted bone cervical collar + high necromancer collar
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.054 * S, 0.062 * S, 0.115 * S, 12), matBone);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.016 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0, 0], [0.082 * S, 0], [0.096 * S, 0.025 * S], [0.112 * S, 0.075 * S],
        [0.098 * S, 0.080 * S], [0.076 * S, 0.032 * S], [0, 0.020 * S]
    ], 16);
    const collarMesh = markNamedPart(makeMesh('lich_high_collar', collarGeo, matRobe));
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.022 * S), -0.008 * S);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    // Skull-Vinyl Head + Hollowed Orbital Sockets + Glowing Lich Eyes + Facial Morphs
    const headMesh = markNamedPart(makeMesh('lich_skull_head', makeVinylHead(L.headH, 20), matBone));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.068 * L.headH;
    for (const sgn of [-1, 1]) {
        const socketGeo = new THREE.SphereGeometry(rEye * 1.32, 12, 10);
        socketGeo.scale(1.12, 0.96, 0.42);
        const socketMesh = makeMesh(`lich_orbit_${sgn > 0 ? 'l' : 'r'}`, socketGeo, matDark, false);
        snapToSurface(socketMesh, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.28
        });

        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye * 0.88, irisColor: gemHex, scleraColor: pal.dark,
            pupilShape: 'slit', highlightStyle: 'star', showLash: false, showEyelid: true,
            eyelidColor: pal.bone, skinMat: matBone
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.14
        });

        const sparkGeo = makeFaceted(new THREE.OctahedronGeometry(rEye * 0.34, 0));
        const sparkMesh = makeMesh(`lich_eye_glow_${sgn > 0 ? 'l' : 'r'}`, sparkGeo, matGem, false);
        snapToSurface(sparkMesh, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: rEye * 0.08
        });
    }

    // Nasal cavity bridge accent for undead skull read
    const nasalGeo = makeFaceted(new THREE.ConeGeometry(0.016 * S, 0.036 * S, 4));
    const nasalMesh = makeMesh('lich_nasal_cavity', nasalGeo, matDark, false);
    snapToSurface(nasalMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: 0, elevationDeg: -14, normalOffset: -0.004 * S });

    buildHumanoidFacialFeatures(
        headMesh, trunk.headPivot,
        { skin: matBone, lip: matDark, nose: matDark, oralCavity: matDark, teeth: matBone },
        { headH: L.headH, noseStyle: 'chiseled_bridge', mouthStyle: 'stoic_line' }
    );

    // Headgear (Structure Knob: 'hood_crown' | 'iron_crown' | 'deep_hood')
    const showHood = headgearStyle === 'hood_crown' || headgearStyle === 'deep_hood';
    const showCrown = headgearStyle === 'hood_crown' || headgearStyle === 'iron_crown';

    if (showHood) {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'mage_deep', expand: 1.14, crownExpand: 1.18, backExpand: 1.16,
            faceOpenHalfWDeg: 52, browPeak: 0.026 * S, browOverhang: 0.028 * S,
            tailLength: 0.22 * S, tailDroop: 0.10 * S, shoulderFlare: 0.04 * S
        });
        const hoodMesh = markNamedPart(makeMesh('lich_mage_hood', hoodGeo, matRobe));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        // Gold braided trim along hood brow arch
        const hoodTrimPts = [];
        for (let i = -3; i <= 3; i++) {
            const az = i * 16;
            const el = 32 - Math.abs(i) * 5;
            const pt = evalVinylHeadPoint(L.headH, az, el, 0.042 * S);
            hoodTrimPts.push([pt[0], pt[1] + L.headH * 0.46, pt[2] + 0.012 * S]);
        }
        const hoodTrimGeo = makeTaperedTube(hoodTrimPts, 0.009 * S, 12, 6, { profile: 'd_trim' });
        trunk.headPivot.add(makeMesh('lich_hood_trim', hoodTrimGeo, matMetal));
        hoodTrimGeo.dispose();
    }

    if (showCrown) {
        const rCrown = L.headRx * (showHood ? 1.18 : 1.04);
        const crownY = L.headH * (showHood ? 0.84 : 0.80);
        const circletGeo = makeLatheProfile([
            [0, -0.018 * S], [rCrown, -0.018 * S], [rCrown * 1.05, 0],
            [rCrown * 1.02, 0.026 * S], [rCrown * 0.94, 0.026 * S], [0, 0.018 * S]
        ], 18, [1.0, 1.0, 0.96]);
        const circletMesh = markNamedPart(makeMesh('lich_iron_crown', circletGeo, matMetal));
        circletMesh.position.set(0, crownY, 0);
        trunk.headPivot.add(circletMesh);
        circletGeo.dispose();

        // 5 Gothic crown spires (Hero Asymmetry #2: right-front spire taller & curved)
        const spireSpecs = [
            { az: 0, h: 0.145 * S, lean: 0.02 * S, tiltX: 0 },
            { az: 48, h: 0.115 * S, lean: 0.025 * S, tiltX: 0.01 * S },
            { az: -48, h: 0.165 * S, lean: 0.032 * S, tiltX: -0.022 * S },
            { az: 112, h: 0.095 * S, lean: 0.022 * S, tiltX: 0.01 * S },
            { az: -112, h: 0.095 * S, lean: 0.022 * S, tiltX: -0.01 * S }
        ];
        for (const [idx, sp] of spireSpecs.entries()) {
            const rad = (sp.az * Math.PI) / 180;
            const bx = Math.sin(rad) * rCrown * 0.98;
            const bz = Math.cos(rad) * rCrown * 0.94;
            const mx = Math.sin(rad) * (rCrown + sp.lean * 0.5) + sp.tiltX * 0.5;
            const mz = Math.cos(rad) * (rCrown + sp.lean * 0.45);
            const tx = Math.sin(rad) * (rCrown + sp.lean) + sp.tiltX;
            const tz = Math.cos(rad) * (rCrown + sp.lean * 0.85);
            const spireGeo = makeTaperedTube(
                [[bx, crownY + 0.010 * S, bz], [mx, crownY + sp.h * 0.55, mz], [tx, crownY + sp.h, tz]],
                [0.017 * S, 0.011 * S, 0.002 * S], 8, 5, { profile: 'blade_lock' }
            );
            trunk.headPivot.add(makeMesh(`lich_crown_spire_${idx}`, spireGeo, matMetal));
            spireGeo.dispose();
        }

        const crownGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.022 * S, 0));
        crownGemGeo.scale(0.82, 1.35, 0.65);
        const crownGem = makeMesh('lich_crown_gem', crownGemGeo, matGem, false);
        crownGem.position.set(0, crownY + 0.042 * S, rCrown * 0.99);
        trunk.headPivot.add(crownGem);

        if (!showHood) {
            // Back-of-skull occipital filigree band for iron_crown back-3/4 richness
            const occPts = [
                evalVinylHeadPoint(L.headH, 130, 18, 0.006 * S),
                evalVinylHeadPoint(L.headH, 180, 12, 0.008 * S),
                evalVinylHeadPoint(L.headH, -130, 18, 0.006 * S)
            ].map((p) => [p[0], p[1] + L.headH * 0.46, p[2]]);
            const occGeo = makeTaperedTube(occPts, [0.010 * S, 0.014 * S, 0.010 * S], 10, 6, { profile: 'd_trim' });
            trunk.headPivot.add(makeMesh('lich_occipital_band', occGeo, matMetal));
            occGeo.dispose();
        }
    }

    // Skinned Arms, Flared Necromancer Sleeves, Skeletal Mitten Hands & Tiered Pauldrons
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matInnerRobe, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.056 * S, rJoint: 0.046 * S, rEnd: 0.040 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const sleeveGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.06, yEndFrac: 0.94,
            clearance: 0.014 * S, flareTop: 0.006 * S, flareBot: 0.030 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`lich_sleeve_${side}`, sleeveGeo, matRobe)));
        sleeveGeo.dispose();

        const cuffTrimGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.80, yEndFrac: 0.98,
            clearance: 0.018 * S, flareTop: 0.022 * S, flareBot: 0.032 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`lich_cuff_trim_${side}`, cuffTrimGeo, matMetal));
        cuffTrimGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matBone, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier === 1) {
            const padGeo = makeCurvedPatch(0.105 * S, 0.105 * S, 0.018 * S, 24, 14, { oval: 0.78 });
            const padMesh = makeMesh(`lich_mantle_pad_${side}`, padGeo, matRobe);
            padMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.45);
            padMesh.position.set(sgn * (L.shoulderHalfW + 0.018 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.042 * S), 0);
            trunk.upperTorsoHost.add(padMesh);
            padGeo.dispose();
        } else {
            const pPivot = mountPivotAtLocal(
                `pauldron_${side}_pivot`,
                trunk.upperTorsoHost,
                [sgn * (L.shoulderHalfW - 0.015 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0],
                {
                    role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                    limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
                }
            );
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(
                makeCurvedPatch(pW, 0.135 * S, 0.022 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.74 }),
                0.14
            );
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matMetal));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const spikeGeo = makeTaperedTube(
                [[sgn * (pW * 0.42), 0.032 * S, 0], [sgn * (pW * 0.62), 0.095 * S, -0.012 * S]],
                [0.016 * S, 0.003 * S], 6, 5, { profile: 'blade_lock' }
            );
            pPivot.add(makeMesh(`pauldron_horn_${side}`, spikeGeo, matBone));
            spikeGeo.dispose();

            if (pauldronsTier >= 3) {
                const lameGeo = bakeConvexEdgeHighlight(
                    makeCurvedPatch(pW * 0.92, 0.095 * S, 0.018 * S, 2.6 / Math.max(0.05, pW), 1.2 / Math.max(0.05, 0.095 * S), { oval: 0.76 }),
                    0.12
                );
                const lameMesh = makeMesh(`pauldron_lame_${side}`, lameGeo, matLeather);
                lameMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.58);
                lameMesh.position.set(sgn * (pW * 0.44), -0.024 * S, 0);
                pPivot.add(lameMesh);
                lameGeo.dispose();

                const studGeo = makeFaceted(new THREE.OctahedronGeometry(0.015 * S, 0));
                const studMesh = makeMesh(`pauldron_gem_${side}`, studGeo, matGem, false);
                studMesh.position.set(sgn * (pW * 0.32), 0.044 * S, 0.042 * S);
                pPivot.add(studMesh);
            }
        }
    }

    // Skinned Legs + Stylized Armored Lich Boots
    const legLimitScale = 0.75;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matInnerRobe, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        const upperSpec = { ...leg.jointSpecs.upper, limitsDeg: { x: [-30 * legLimitScale, 30 * legLimitScale], y: [-18, 18], z: [-18, 18] } };
        registerJoint(leg.upperBone, upperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matDark, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    // Back-3/4 Focal Anchor 1: Garment-conformed Skinned Necromancer Mantle (after all torso shells)
    buildHumanoidCape(torsoSpec, trunk, matRobe, {
        scale: S, style: 'full_cape', length: 0.70 * S,
        topWidth: L.torsoW * 0.90, bottomWidthRatio: 1.38,
        flareZ: -0.10 * S, pleatAmp: 0.014 * S, pleatCount: 5,
        claspMat: matMetal
    });

    // Back-3/4 & Top-Down Focal Anchor 2: Dorsal Spine Bracket + Articulated Arcana Halo (halo_pivot)
    const haloCenterY = trunk.toUpperTorsoY(L.torsoH + 0.14 * S);
    const haloZ = -L.torsoD * 0.56 - 0.055 * S;
    const spineStart = [0, trunk.toUpperTorsoY(L.torsoH * 0.68), -L.torsoD * 0.44];
    const spineEnd = [0, haloCenterY - L.rHalo * 0.85, haloZ];
    makeStrutBetween('lich_halo_bracket', spineStart, spineEnd, [0.018 * S, 0.014 * S], matMetal, {
        embed: 0.022 * S, radialSeg: 8, parent: trunk.upperTorsoHost
    });

    const haloPivot = mountPivotAtLocal('halo_pivot', trunk.upperTorsoHost, [0, haloCenterY, haloZ], {
        role: 'arcana_halo', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] },
        idleMotion: { spinRpm: 8, spinAxis: 'z' }
    });
    const haloRingGeo = new THREE.TorusGeometry(L.rHalo, 0.013 * S, 8, 28);
    const haloRing = markNamedPart(makeMesh('lich_arcana_halo_ring', haloRingGeo, matMetal));
    haloPivot.add(haloRing);

    const haloCount = 6;
    for (let i = 0; i < haloCount; i++) {
        const ang = (i / haloCount) * Math.PI * 2 + Math.PI / 6;
        const hx = Math.cos(ang) * (L.rHalo + 0.036 * S);
        const hy = Math.sin(ang) * (L.rHalo + 0.036 * S);
        const rayGeo = makeFaceted(new THREE.ConeGeometry(0.014 * S, 0.068 * S, 4));
        const rayMesh = makeMesh(`lich_halo_ray_${i}`, rayGeo, i % 2 === 0 ? matMetal : matBone);
        rayMesh.position.set(hx, hy, 0);
        rayMesh.rotation.z = ang - Math.PI * 0.5;
        haloPivot.add(rayMesh);

        if (i % 2 === 0) {
            const pipGeo = makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0));
            const pipMesh = makeMesh(`lich_halo_pip_${i}`, pipGeo, matGem, false);
            pipMesh.position.set(Math.cos(ang) * L.rHalo, Math.sin(ang) * L.rHalo, 0.012 * S);
            haloPivot.add(pipMesh);
        }
    }

    // Standard Mandatory Sockets + Mage Role Extensions
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.96, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.52, 0.06 * S, 0.04 * S], [0, Math.PI * 0.35, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [-L.shoulderHalfW * 0.94, trunk.toUpperTorsoY(L.shoulderLocalY + 0.13 * S), -0.02 * S], [0, 0, 0], {
        accepts: ['vfx_status', 'prop_small']
    });

    addAutoCollider(animGroup, { name: 'col_lich_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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