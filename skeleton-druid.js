// Asset: skeleton_druid | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi undead forest druid with exposed stylized ribcage, open-front moss robe,
// antler/hood headgear, gnarled bark pauldrons, diagonal herb bandolier, and back rune totem.

export const meta = {
    id: 'skeleton_druid',
    name: 'Skeleton Druid',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'skeleton', 'druid', 'undead', 'fantasy', 'mage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'moss_lichen', options: ['moss_lichen', 'autumn_rot', 'moonlit_spore'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 0.96, min: 0.86, max: 1.14, step: 0.04 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'antler_crown', options: ['antler_crown', 'druid_hood', 'bare_skull'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Mossy Elder', values: { colorway: 'moss_lichen', accentColor: '', buildWidth: 0.96, pauldronsTier: 2, headgearStyle: 'antler_crown', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Hollow Acolyte', values: { colorway: 'moss_lichen', accentColor: '', buildWidth: 0.86, pauldronsTier: 1, headgearStyle: 'bare_skull', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Ancient Archdruid', values: { colorway: 'autumn_rot', accentColor: '', buildWidth: 1.14, pauldronsTier: 3, headgearStyle: 'antler_crown', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Moonlit Spore', values: { colorway: 'moonlit_spore', accentColor: '#00E5FF', buildWidth: 0.96, pauldronsTier: 2, headgearStyle: 'druid_hood', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Withered Hermit', values: { colorway: 'autumn_rot', accentColor: '#FF9E2C', buildWidth: 0.90, pauldronsTier: 1, headgearStyle: 'druid_hood', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['gnarled_druid_staff', 'glowing_spore_lantern', 'bone_totem_shrine', 'mossy_forest_altar'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, rand, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeSmoothBlob, makeSubdividedSheet, bakeConvexEdgeHighlight, makeVinylHead, makeHoodShell,
        evalVinylHeadPoint, mountPivotAtLocal, makeBonePivot, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        bindAutoSkinByAxis, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['moss_lichen', 'autumn_rot', 'moonlit_spore'], 'moss_lichen');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.86, 1.14, 0.96);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['antler_crown', 'druid_hood', 'bare_skull'], 'antler_crown');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        moss_lichen: {
            bone: '#E6DEC8', robe: '#2F5D46', bark: '#5B4028', moss: '#56A846',
            leather: '#4E3420', bronze: '#C99A49', socket: '#1D1B22', spore: '#39E58C'
        },
        autumn_rot: {
            bone: '#DFD2B8', robe: '#7B3F2E', bark: '#4A2F20', moss: '#B8782A',
            leather: '#3E271A', bronze: '#D4A24C', socket: '#201A1D', spore: '#FF9E2C'
        },
        moonlit_spore: {
            bone: '#D8DFE8', robe: '#28344B', bark: '#333A4A', moss: '#4E7B7D',
            leather: '#242A36', bronze: '#9BA8B8', socket: '#161A24', spore: '#00E5FF'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.moss_lichen;
    const sporeHex = resolveHex(accentColor, pal.spore);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.33 * S * buildWidth,
        torsoD: 0.23 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.192 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.092 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        pelvisD: 0.20 * S
    });

    const matBone = makeMat('mat_char_bone', 'organic_skin', {
        color: pal.bone, roughness: 0.50, metalness: 0.02, microKind: 'horn_bone', aoBottom: 0.78
    });
    const matRobe = makeMat('mat_char_robe', 'cloth_accent', {
        color: pal.robe, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matBark = makeMat('mat_char_bark', 'wood_natural', {
        color: pal.bark, roughness: 0.76, metalness: 0.03, microKind: 'bark'
    });
    const matMoss = makeMat('mat_char_moss', 'primary_surface', {
        color: pal.moss, roughness: 0.88, metalness: 0.01, microKind: 'cloth'
    });
    const matLeather = makeMat('mat_char_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather'
    });
    const matBronze = makeMat('mat_char_bronze', 'metal_hardware', {
        color: pal.bronze, roughness: 0.26, metalness: 0.55, hdrMetalness: 0.88, hdrClearcoat: 0.30
    });
    const matSocket = makeMat('mat_char_socket', 'stone_mineral', {
        color: pal.socket, roughness: 0.90, metalness: 0.02
    });
    const matSpore = makeMat('mat_char_spore', 'emissive_core', {
        color: sporeHex, roughness: 0.14, metalness: 0.10,
        emissive: sporeHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: sporeHex, dayEmissiveIntensity: 0.28,
        nightEmissive: sporeHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const drawDruidSpiral = (ctx, w, h, ringCol, glyphCol) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.44;
        ctx.fillStyle = '#2A211A';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = ringCol;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.86, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = glyphCol;
        ctx.lineWidth = w * 0.04;
        ctx.lineCap = 'round';
        for (let k = 0; k < 3; k++) {
            const baseAng = (k * Math.PI * 2) / 3 - Math.PI * 0.5;
            ctx.beginPath();
            for (let i = 0; i <= 18; i++) {
                const t = i / 18;
                const ang = baseAng + t * Math.PI * 1.45;
                const rad = r * (0.14 + t * 0.50);
                const px = cx + Math.cos(ang) * rad;
                const py = cy + Math.sin(ang) * rad;
                if (i === 0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
            }
            ctx.stroke();
        }
        ctx.fillStyle = glyphCol;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.12, 0, Math.PI * 2);
        ctx.fill();
    };

    const matRuneDecal = makeCanvasDecal('mat_druid_rune_decal', (ctx, w, h) => {
        drawDruidSpiral(ctx, w, h, pal.bronze, sporeHex);
    }, {
        size: 256, clipCircle: true, roughness: 0.42, metalness: 0.15,
        emissive: sporeHex, emissiveIntensity: nightMode ? 0.85 : 0.16,
        dayEmissive: sporeHex, dayEmissiveIntensity: 0.16,
        nightEmissive: sporeHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.moss_lichen;
        const g = rHex(applied.accentColor, p.spore);
        if (matByName.mat_char_bone) matByName.mat_char_bone.color.set(p.bone);
        if (matByName.mat_char_robe) matByName.mat_char_robe.color.set(p.robe);
        if (matByName.mat_char_bark) matByName.mat_char_bark.color.set(p.bark);
        if (matByName.mat_char_moss) matByName.mat_char_moss.color.set(p.moss);
        if (matByName.mat_char_leather) matByName.mat_char_leather.color.set(p.leather);
        if (matByName.mat_char_bronze) matByName.mat_char_bronze.color.set(p.bronze);
        if (matByName.mat_char_socket) matByName.mat_char_socket.color.set(p.socket);
        if (matByName.mat_char_spore) {
            matByName.mat_char_spore.color.set(g);
            setDayEmissive(matByName.mat_char_spore, g, 0.28);
            setNightEmissive(matByName.mat_char_spore, g, 1.45);
        }
        if (matByName.mat_druid_rune_decal) {
            setDayEmissive(matByName.mat_druid_rune_decal, g, 0.16);
            setNightEmissive(matByName.mat_druid_rune_decal, g, 0.85);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });
    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5
    });

    // Pelvis & skeletal hip wrap
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.066 * S * 1.3);
    const pelvisDepth = Math.max(hipSlice.rz * 2, L.pelvisD);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, pelvisDepth, 0.040 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matRobe);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    // Inner dark torso core + stylized bone ribcage arches
    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matSocket));
    trunk.torsoPivot.add(torsoMesh);

    for (let i = 0; i < 3; i++) {
        const ribY = L.torsoH * (0.44 + i * 0.155);
        const ribH = 0.034 * S;
        const ribGeo = makeConformedGarmentShell(torsoSpec, ribY - ribH * 0.5, ribY + ribH * 0.5, {
            isTrimBand: true, clearance: 0.004 * S, thickness: 0.011 * S
        });
        trunk.torsoPivot.add(markNamedPart(makeMesh(`rib_arch_${i + 1}`, ribGeo, matBone)));
        ribGeo.dispose();
    }

    const sternumPos = torsoSpec.evalSurfaceAt(L.torsoH * 0.62, 0, 0.008 * S);
    const sternumGeo = makeRoundedBox(0.044 * S, 0.18 * S, 0.022 * S, 0.009 * S, 2, 2.4, 0.85);
    const sternum = makeMesh('sternum_bone', sternumGeo, matBone);
    sternum.position.set(sternumPos[0], sternumPos[1], sternumPos[2]);
    trunk.torsoPivot.add(sternum);
    sternumGeo.dispose();

    const heartPos = torsoSpec.evalSurfaceAt(L.torsoH * 0.66, 0, 0.020 * S);
    const heartGeo = makeSmoothBlob(0.024 * S, { wSeg: 12, hSeg: 10, amp: 0.10, scaleX: 0.88, scaleY: 1.25, scaleZ: 0.72, seed: 19 });
    const heartSeed = markNamedPart(makeMesh('heart_seed_crystal', heartGeo, matSpore, false));
    heartSeed.position.set(heartPos[0], heartPos[1], heartPos[2]);
    trunk.torsoPivot.add(heartSeed);
    heartGeo.dispose();

    // Open-front mossy druid robe (exposes bone ribs in front V)
    const robeGeo = makeConformedGarmentShell(torsoSpec, 0.01 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 48, lapelFlare: 0.015 * S, hemFlare: 0.026 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_druid_robe', robeGeo, matRobe)));
    robeGeo.dispose();

    // Leather waist belt + circular bronze rune medallion buckle
    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, {
        overOuterGarment: true, thickness: 0.016 * S
    });
    trunk.torsoPivot.add(makeMesh('char_belt', beltGeo, matLeather));
    beltGeo.dispose();

    const rBuckle = 0.036 * S;
    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.006 * S);
    const buckleGeo = makeLatheProfile([
        [0, -0.010 * S], [rBuckle * 0.92, -0.010 * S], [rBuckle, -0.003 * S],
        [rBuckle, 0.006 * S], [rBuckle * 0.88, 0.010 * S], [0, 0.010 * S]
    ], 16);
    buckleGeo.rotateX(Math.PI * 0.5);
    const buckle = makeMesh('char_belt_buckle', buckleGeo, matBronze);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();
    mountSurfaceDecal('decal_belt_rune', buckle, matRuneDecal, [rBuckle * 1.62, rBuckle * 1.62], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });

    // Hero Asymmetry 1: Diagonal leather & herb-vial bandolier across torso
    const bandStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, 0.65, 0.008 * S);
    const bandEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -0.95, 0.008 * S);
    const bandGeo = makeTorsoConformedStrap(torsoSpec, bandStart, bandEnd, {
        mode: 'cross_chest', clearance: 0.010 * S, strapWidth: 0.034 * S, strapThick: 0.010 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('druid_bandolier', bandGeo, matLeather)));
    bandGeo.dispose();

    for (let i = 0; i < 2; i++) {
        const vialY = L.torsoH * (0.50 - i * 0.14);
        const vialAng = 0.06 - i * 0.34;
        const vp = torsoSpec.evalOuterSurfaceAt(vialY, vialAng, 0.018 * S);
        const rVial = 0.014 * S;
        const vialGeo = makeLatheProfile([
            [0, -0.024 * S], [rVial, -0.018 * S], [rVial * 0.95, 0.010 * S],
            [rVial * 0.52, 0.020 * S], [rVial * 0.52, 0.026 * S], [0, 0.026 * S]
        ], 12);
        const vial = makeMesh(`herb_vial_${i + 1}`, vialGeo, i === 0 ? matSpore : matMoss, false);
        vial.position.set(vp[0], vp[1], vp[2]);
        vial.rotation.z = -0.35 + i * 0.10;
        trunk.torsoPivot.add(vial);
        vialGeo.dispose();

        const corkGeo = makeRoundedBox(rVial * 0.9, 0.012 * S, rVial * 0.9, 0.003 * S, 2, 2.2);
        const cork = makeMesh(`herb_vial_cork_${i + 1}`, corkGeo, matBark, false);
        cork.position.set(vp[0] + 0.009 * S, vp[1] + 0.025 * S, vp[2]);
        cork.rotation.z = -0.35 + i * 0.10;
        trunk.torsoPivot.add(cork);
        corkGeo.dispose();
    }

    // Hero Asymmetry 2: Left hip druid pouch & hanging bone talisman
    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, Math.PI * 0.48, 0.022 * S);
    const pouchGeo = makeRoundedBox(0.056 * S, 0.095 * S, 0.088 * S, 0.018 * S, 2, 2.4, 0.92);
    const hipPouch = markNamedPart(makeMesh('hip_herb_pouch', pouchGeo, matLeather));
    hipPouch.position.set(pouchPos[0], 0.02 * S, pouchPos[2]);
    hipPouch.rotation.z = 0.12;
    trunk.hipsPivot.add(hipPouch);
    pouchGeo.dispose();

    const flapGeo = makeRoundedBox(0.062 * S, 0.042 * S, 0.092 * S, 0.012 * S, 2, 2.3);
    const pouchFlap = makeMesh('hip_pouch_flap', flapGeo, matMoss);
    pouchFlap.position.set(pouchPos[0] + 0.004 * S, 0.052 * S, pouchPos[2]);
    pouchFlap.rotation.z = 0.14;
    trunk.hipsPivot.add(pouchFlap);
    flapGeo.dispose();

    const charmGeo = makeSmoothBlob(0.016 * S, { wSeg: 10, hSeg: 8, amp: 0.14, scaleX: 0.75, scaleY: 1.5, scaleZ: 0.75, seed: 31 });
    const boneCharm = makeMesh('hip_bone_charm', charmGeo, matBone, false);
    boneCharm.position.set(pouchPos[0] + 0.016 * S, -0.025 * S, pouchPos[2] + 0.032 * S);
    boneCharm.rotation.x = 0.15;
    trunk.hipsPivot.add(boneCharm);
    charmGeo.dispose();

    // Skinned druid robe coattail (back waist flow)
    const robeHemPivot = makeBonePivot('robe_hem_pivot', trunk.hipsPivot, [0, 0.045 * S, -(pelvisDepth * 0.5 + 0.014 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-12, 36], y: [-16, 16], z: [-16, 16] }
    });
    const robeHemGeo = makeSubdividedSheet(0.24 * S * buildWidth, 0.34 * S, 0.014 * S, {
        segX: 8, segY: 10, topWidthRatio: 0.85, bottomWidthRatio: 1.32,
        curveZ: -0.055 * S, wrapCurvX: 1.15, pleatAmp: 0.012 * S, pleatCount: 3, centered: false
    });
    const robeHemRig = bindAutoSkinByAxis('druid_robe_hem', robeHemGeo, matRobe, {
        boneCount: 3, bonePrefix: 'robe_hem', axis: 'y', invert: true, pinRoot: true, parent: robeHemPivot
    });
    robeHemGeo.dispose();
    if (robeHemRig && robeHemRig.bones) {
        for (let i = 0; i < robeHemRig.bones.length; i++) {
            registerJoint(robeHemRig.bones[i], {
                role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
                limitsDeg: { x: [-12, 32], y: [-14, 14], z: [-14, 14] }
            });
        }
    }

    // Back-3/4 Focal Anchor: Carved Mossy Wood Rune Totem + Twisting Branches
    const rTotem = 0.088 * S;
    const backAnchorZ = -(L.torsoD * 0.5 + 0.032 * S);
    const totemY = trunk.toUpperTorsoY(L.torsoH * 0.62);
    const totemGeo = makeLatheProfile([
        [0, -0.018 * S], [rTotem * 0.86, -0.018 * S], [rTotem, -0.004 * S],
        [rTotem, 0.008 * S], [rTotem * 0.88, 0.018 * S], [0, 0.018 * S]
    ], 18);
    totemGeo.rotateX(Math.PI * 0.5);
    const backTotem = markNamedPart(makeMesh('back_druid_totem', totemGeo, matBark));
    backTotem.position.set(0, totemY, backAnchorZ);
    trunk.upperTorsoHost.add(backTotem);
    totemGeo.dispose();

    mountSurfaceDecal('decal_back_totem_rune', backTotem, matRuneDecal, [rTotem * 1.56, rTotem * 1.56], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045
    });

    for (const sgn of [-1, 1]) {
        const branchPts = [
            [sgn * 0.03 * S, totemY + 0.02 * S, backAnchorZ + 0.01 * S],
            [sgn * 0.095 * S, totemY + 0.085 * S, backAnchorZ - 0.022 * S],
            [sgn * 0.135 * S, totemY + 0.165 * S, backAnchorZ - 0.010 * S]
        ];
        const brGeo = makeTaperedTube(branchPts, [0.016 * S, 0.011 * S, 0.005 * S], 10, 7);
        trunk.upperTorsoHost.add(makeMesh(`back_totem_branch_${sgn > 0 ? 'l' : 'r'}`, brGeo, matBark));
        brGeo.dispose();

        const mossGeo = makeSmoothBlob(0.030 * S, {
            wSeg: 10, hSeg: 8, amp: 0.18, scaleX: 1.25, scaleY: 0.78, scaleZ: 0.9, seed: sgn > 0 ? 41 : 47
        });
        const mossPatch = makeMesh(`back_totem_moss_${sgn > 0 ? 'l' : 'r'}`, mossGeo, matMoss);
        mossPatch.position.set(sgn * 0.055 * S, totemY + 0.055 * S, backAnchorZ - 0.012 * S);
        trunk.upperTorsoHost.add(mossPatch);
        mossGeo.dispose();
    }

    // Neck bridge + cervical bone rings + mossy vine collar
    const neckY = trunk.toUpperTorsoY(L.torsoH + 0.015 * S);
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.052 * S, 0.058 * S, 0.11 * S, 12), matBone);
    neckMesh.position.set(0, neckY, 0);
    trunk.upperTorsoHost.add(neckMesh);

    for (let i = 0; i < 2; i++) {
        const ringGeo = new THREE.TorusGeometry(0.058 * S, 0.010 * S, 8, 16);
        ringGeo.rotateX(Math.PI * 0.5);
        const ring = makeMesh(`neck_vertebra_${i + 1}`, ringGeo, matBone);
        ring.position.set(0, neckY - 0.018 * S + i * 0.024 * S, 0);
        trunk.upperTorsoHost.add(ring);
        ringGeo.dispose();
    }

    const collarGeo = makeLatheProfile([
        [0.058 * S, -0.020 * S], [0.115 * S, -0.026 * S], [0.122 * S, -0.004 * S],
        [0.095 * S, 0.018 * S], [0.062 * S, 0.016 * S], [0.058 * S, -0.020 * S]
    ], 18);
    const mossCollar = markNamedPart(makeMesh('druid_moss_collar', collarGeo, matMoss));
    mossCollar.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.012 * S), 0);
    trunk.upperTorsoHost.add(mossCollar);
    collarGeo.dispose();

    // Stylized Vinyl Skull Head & Spirit Eyes
    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matBone));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.062 * L.headH;
    const rSocket = rEye * 1.48;
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const sockGeo = makeSmoothBlob(rSocket, { wSeg: 12, hSeg: 10, amp: 0.06, scaleX: 1.06, scaleY: 1.12, scaleZ: 0.42, seed: 11 });
        const sockMesh = makeMesh(`skull_orbit_${tag}`, sockGeo, matSocket, false);
        snapToSurface(sockMesh, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rSocket * 0.14
        });
        sockGeo.dispose();

        const eyeObj = buildStylizedEye(`eye_${tag}`, {
            radius: rEye, irisColor: sporeHex, scleraColor: '#192226',
            pupilShape: 'round', highlightStyle: 'star',
            showLash: false, showEyelid: true, eyelidColor: pal.bone, skinMat: matBone
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.18
        });
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, {
        skin: matBone, nose: matSocket, lip: matSocket, oralCavity: matSocket, teeth: matBone
    }, {
        headH: L.headH, noseStyle: 'vinyl_button', mouthStyle: 'stoic_line'
    });

    // Helper for small decorative forest mushrooms
    const addSporeMushroom = (name, parent, pos, rot, capScale) => {
        const rCap = 0.022 * S * capScale;
        const rStem = 0.007 * S * capScale;
        const stemGeo = makeLatheProfile([
            [0, 0], [rStem * 1.25, 0], [rStem, 0.016 * S * capScale],
            [rStem * 0.85, 0.026 * S * capScale], [0, 0.026 * S * capScale]
        ], 10);
        const stem = makeMesh(`${name}_stem`, stemGeo, matBone, false);
        stem.position.set(pos[0], pos[1], pos[2]);
        stem.rotation.set(rot[0], rot[1], rot[2]);
        parent.add(stem);
        stemGeo.dispose();

        const capGeo = makeLatheProfile([
            [0, 0.020 * S * capScale], [rCap, 0.020 * S * capScale],
            [rCap * 0.88, 0.032 * S * capScale], [rCap * 0.42, 0.042 * S * capScale], [0, 0.045 * S * capScale]
        ], 12);
        const cap = makeMesh(`${name}_cap`, capGeo, matSpore, false);
        cap.position.set(pos[0], pos[1], pos[2]);
        cap.rotation.set(rot[0], rot[1], rot[2]);
        parent.add(cap);
        capGeo.dispose();
    };

    // Headgear variants (antler_crown | druid_hood | bare_skull)
    const headCenterY = L.headH * 0.46;
    if (headgearStyle === 'antler_crown') {
        const crownPts = [];
        for (let i = 0; i <= 16; i++) {
            const az = -180 + (i / 16) * 360;
            const pt = evalVinylHeadPoint(L.headH, az, 36, 0.004 * S);
            crownPts.push([pt[0], pt[1] + headCenterY, pt[2]]);
        }
        const crownGeo = makeTaperedTube(crownPts, 0.016 * S, 24, 8, { closed: true });
        trunk.headPivot.add(markNamedPart(makeMesh('druid_vine_crown', crownGeo, matBark)));
        crownGeo.dispose();

        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const rootPt = evalVinylHeadPoint(L.headH, sgn * 56, 44, -0.014 * S);
            const rx = rootPt[0];
            const ry = rootPt[1] + headCenterY;
            const rz = rootPt[2];

            const mainPts = [
                [rx, ry, rz],
                [rx + sgn * 0.065 * S, ry + 0.085 * S, rz - 0.018 * S],
                [rx + sgn * 0.125 * S, ry + 0.185 * S, rz + 0.015 * S],
                [rx + sgn * 0.105 * S, ry + 0.275 * S, rz + 0.045 * S]
            ];
            const antlerGeo = makeTaperedTube(mainPts, [0.022 * S, 0.017 * S, 0.012 * S, 0.005 * S], 14, 8);
            trunk.headPivot.add(markNamedPart(makeMesh(`druid_antler_${tag}`, antlerGeo, matBark)));
            antlerGeo.dispose();

            const tine1Pts = [
                mainPts[1],
                [mainPts[1][0] + sgn * 0.042 * S, mainPts[1][1] + 0.068 * S, mainPts[1][2] + 0.048 * S]
            ];
            const t1Geo = makeTaperedTube(tine1Pts, [0.013 * S, 0.004 * S], 8, 7);
            trunk.headPivot.add(makeMesh(`antler_tine_fwd_${tag}`, t1Geo, matBark));
            t1Geo.dispose();

            const tine2Pts = [
                mainPts[2],
                [mainPts[2][0] + sgn * 0.055 * S, mainPts[2][1] + 0.052 * S, mainPts[2][2] - 0.038 * S]
            ];
            const t2Geo = makeTaperedTube(tine2Pts, [0.011 * S, 0.004 * S], 8, 7);
            trunk.headPivot.add(makeMesh(`antler_tine_aft_${tag}`, t2Geo, matBark));
            t2Geo.dispose();
        }

        // Asymmetric moss & spore mushroom on left antler base
        const lmPt = evalVinylHeadPoint(L.headH, 52, 46, 0.006 * S);
        const lmGeo = makeSmoothBlob(0.028 * S, { wSeg: 10, hSeg: 8, amp: 0.16, scaleX: 1.2, scaleY: 0.75, scaleZ: 1.0, seed: 53 });
        const lmMesh = makeMesh('antler_moss_tuft', lmGeo, matMoss);
        lmMesh.position.set(lmPt[0], lmPt[1] + headCenterY, lmPt[2]);
        trunk.headPivot.add(lmMesh);
        lmGeo.dispose();

        addSporeMushroom('antler_spore', trunk.headPivot, [lmPt[0] + 0.018 * S, lmPt[1] + headCenterY + 0.012 * S, lmPt[2]], [0.15, 0, -0.35], 0.92);
    } else if (headgearStyle === 'druid_hood') {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'mage_deep', faceOpenHalfWDeg: 52, browPeak: 0.030 * S,
            tailLength: 0.24 * S, neckDrapeDrop: 0.09 * S
        });
        const hoodMesh = markNamedPart(makeMesh('druid_hood_shell', hoodGeo, matRobe));
        hoodMesh.position.set(0, headCenterY, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const claspPt = evalVinylHeadPoint(L.headH, 0, 44, 0.038 * S);
        const claspGeo = makeRoundedBox(0.044 * S, 0.032 * S, 0.018 * S, 0.007 * S, 2, 2.4);
        const browClasp = makeMesh('hood_brow_clasp', claspGeo, matBronze);
        browClasp.position.set(claspPt[0], claspPt[1] + headCenterY, claspPt[2]);
        trunk.headPivot.add(browClasp);
        claspGeo.dispose();

        for (const sgn of [-1, 1]) {
            const nubRoot = evalVinylHeadPoint(L.headH, sgn * 54, 48, 0.012 * S);
            const nubPts = [
                [nubRoot[0], nubRoot[1] + headCenterY, nubRoot[2]],
                [nubRoot[0] + sgn * 0.068 * S, nubRoot[1] + headCenterY + 0.088 * S, nubRoot[2] + 0.016 * S]
            ];
            const nubGeo = makeTaperedTube(nubPts, [0.017 * S, 0.005 * S], 10, 7);
            trunk.headPivot.add(makeMesh(`hood_antler_nub_${sgn > 0 ? 'l' : 'r'}`, nubGeo, matBark));
            nubGeo.dispose();
        }
    } else {
        // bare_skull: asymmetric crown moss patch + 2 tiny bioluminescent mushrooms + brow bronze pin
        const mPt = evalVinylHeadPoint(L.headH, -46, 56, -0.006 * S);
        const mGeo = makeSmoothBlob(0.042 * S, { wSeg: 12, hSeg: 10, amp: 0.18, scaleX: 1.35, scaleY: 0.55, scaleZ: 1.15, seed: 61 });
        const skullMoss = markNamedPart(makeMesh('skull_crown_moss', mGeo, matMoss));
        skullMoss.position.set(mPt[0], mPt[1] + headCenterY, mPt[2]);
        skullMoss.rotation.z = 0.42;
        trunk.headPivot.add(skullMoss);
        mGeo.dispose();

        addSporeMushroom('skull_spore_1', trunk.headPivot, [mPt[0] - 0.008 * S, mPt[1] + headCenterY + 0.012 * S, mPt[2] + 0.012 * S], [0.12, 0.2, 0.35], 1.0);
        addSporeMushroom('skull_spore_2', trunk.headPivot, [mPt[0] + 0.022 * S, mPt[1] + headCenterY + 0.014 * S, mPt[2] - 0.014 * S], [-0.15, -0.2, 0.22], 0.74);

        const pinPt = evalVinylHeadPoint(L.headH, 16, 34, 0.002 * S);
        const pinGeo = makeRoundedBox(0.024 * S, 0.024 * S, 0.012 * S, 0.005 * S, 2, 2.4);
        const browPin = makeMesh('skull_brow_pin', pinGeo, matBronze, false);
        browPin.position.set(pinPt[0], pinPt[1] + headCenterY, pinPt[2]);
        browPin.rotation.z = Math.PI * 0.25;
        trunk.headPivot.add(browPin);
        pinGeo.dispose();
    }

    // Arms, draped sleeves, bark bracers, mitten hands & tiered mossy bark pauldrons
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matBone, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.048 * S, rJoint: 0.040 * S, rEnd: 0.036 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const sleeveGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.06, yEndFrac: 0.74,
            clearance: 0.015 * S, flareTop: 0.008 * S, flareBot: 0.018 * S
        });
        arm.upperAttachFrame.add(makeMesh(`sleeve_${side}`, sleeveGeo, matRobe));
        sleeveGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.16, yEndFrac: 0.78,
            clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`bracer_${side}`, bracerGeo, matBark));
        bracerGeo.dispose();

        const cuffRingGeo = new THREE.TorusGeometry(0.049 * S, 0.007 * S, 8, 16);
        cuffRingGeo.rotateX(Math.PI * 0.5);
        const cuffRing = makeMesh(`wrist_ring_${side}`, cuffRingGeo, matBronze);
        cuffRing.position.set(0, -L.lowerArmLen * 0.76, 0);
        arm.lowerAttachFrame.add(cuffRing);
        cuffRingGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matBone, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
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
                    role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                    limitsDeg: side === 'l' ? { z: [-10, 40] } : { z: [-40, 10] }
                }
            );
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(
                makeCurvedPatch(pW, 0.135 * S, 0.022 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.74 }),
                0.12
            );
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matBark));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pMossGeo = makeSmoothBlob(0.034 * S, {
                wSeg: 10, hSeg: 8, amp: 0.18, scaleX: 1.3, scaleY: 0.65, scaleZ: 1.1, seed: side === 'l' ? 71 : 73
            });
            const pMoss = makeMesh(`pauldron_moss_${side}`, pMossGeo, matMoss);
            pMoss.position.set(sgn * (pW * 0.36), 0.044 * S, (rand() - 0.5) * 0.012 * S);
            pPivot.add(pMoss);
            pMossGeo.dispose();

            if (pauldronsTier >= 3) {
                const spurPts = [
                    [sgn * (pW * 0.34), 0.032 * S, 0],
                    [sgn * (pW * 0.62), 0.088 * S, -0.014 * S],
                    [sgn * (pW * 0.78), 0.138 * S, 0.012 * S]
                ];
                const spurGeo = makeTaperedTube(spurPts, [0.015 * S, 0.010 * S, 0.004 * S], 10, 7);
                pPivot.add(makeMesh(`pauldron_spur_${side}`, spurGeo, matBark));
                spurGeo.dispose();

                const trimStudGeo = makeRoundedBox(0.026 * S, 0.026 * S, 0.016 * S, 0.006 * S, 2, 2.4);
                const trimStud = makeMesh(`pauldron_bronze_stud_${side}`, trimStudGeo, matBronze);
                trimStud.position.set(sgn * (pW * 0.44), 0.028 * S, 0.046 * S);
                pPivot.add(trimStud);
                trimStudGeo.dispose();

                if (side === 'l') {
                    addSporeMushroom('pauldron_spore_l', pPivot, [pW * 0.28, 0.048 * S, 0.018 * S], [0.1, 0, -0.22], 0.88);
                }
            }
        }
    }

    // Legs, ragged thigh wraps & stylized druid boots
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matBone, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.060 * S, rJoint: 0.050 * S, rEnd: 0.044 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        const legUpperSpec = { ...leg.jointSpecs.upper };
        if (legUpperSpec.limitsDeg && legUpperSpec.limitsDeg.x) {
            const lim = roleProfile.limitsScale || 1.0;
            legUpperSpec.limitsDeg = {
                ...legUpperSpec.limitsDeg,
                x: [Math.round(legUpperSpec.limitsDeg.x[0] * lim), Math.round(legUpperSpec.limitsDeg.x[1] * lim)]
            };
        }
        registerJoint(leg.upperBone, legUpperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const thighWrapGeo = makeConformedLimbCuff(leg, {
            segment: 'upper', yStartFrac: 0.04, yEndFrac: 0.66,
            clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.016 * S
        });
        leg.upperAttachFrame.add(makeMesh(`thigh_wrap_${side}`, thighWrapGeo, matRobe));
        thighWrapGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matBark, hardware: matBronze
        }, { leg, soleH: L.soleH, scale: S });
    }

    // Standard & role-driven hardware sockets
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pouchPos[0] + 0.032 * S, 0.02 * S, pouchPos[2]], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [L.shoulderHalfW + 0.03 * S, trunk.toUpperTorsoY(L.shoulderLocalY + 0.095 * S), 0], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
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