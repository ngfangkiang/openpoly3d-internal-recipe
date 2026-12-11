// Asset: cleric | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Sanctuary Cleric (vinyl_chibi humanoid, mage_chibi track, biped_humanoid hybrid rig)
// Features: 3 headgear silhouettes (circlet/hood/mitre), rotating back halo, skinned robe hem, asymmetric rosary & satchel

export const meta = {
    id: 'cleric',
    name: 'Sanctuary Cleric',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'cleric', 'healer', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ivory_sanctuary', options: ['ivory_sanctuary', 'azure_chaplain', 'twilight_oracle'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.04, min: 0.9, max: 1.18, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'circlet', options: ['circlet', 'hood', 'mitre'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Ivory Sanctuary',
            values: { colorway: 'ivory_sanctuary', accentColor: '', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'circlet', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Acolyte',
            values: { colorway: 'ivory_sanctuary', accentColor: '', buildWidth: 0.9, pauldronsTier: 1, headgearStyle: 'circlet', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'High Chaplain',
            values: { colorway: 'azure_chaplain', accentColor: '', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'mitre', nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Twilight Oracle',
            values: { colorway: 'twilight_oracle', accentColor: '#00E5FF', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'hood', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Pilgrim Cleric',
            values: { colorway: 'azure_chaplain', accentColor: '#FF9E2C', buildWidth: 0.96, pauldronsTier: 1, headgearStyle: 'hood', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['cleric_sun_staff', 'sanctuary_prayer_tome', 'healing_potion_vial', 'cathedral_altar_shrine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeLatheProfile, makeCurvedPatch,
        makeTaperedTube, makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight,
        makeVinylHead, evalVinylHeadPoint, makeHoodShell,
        mountPivotAtLocal, makeBonePivot,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        bindAutoSkinByAxis, makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ivory_sanctuary', 'azure_chaplain', 'twilight_oracle'], 'ivory_sanctuary');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.9, 1.18, 1.04);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['circlet', 'hood', 'mitre'], 'circlet');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        ivory_sanctuary: {
            cloth: '#F4EFE4', stole: '#2F6FD6', leather: '#6B442A', metal: '#D4A24C',
            skin: '#F4C6A8', hair: '#5A3E2E', sole: '#2F2624', gem: '#FFB833'
        },
        azure_chaplain: {
            cloth: '#325D9C', stole: '#EFE9DC', leather: '#4A3326', metal: '#B8C4D0',
            skin: '#F2C1A0', hair: '#2A3042', sole: '#242934', gem: '#38BDF8'
        },
        twilight_oracle: {
            cloth: '#382B52', stole: '#C8BFE0', leather: '#3B2822', metal: '#D9A74A',
            skin: '#EBC2AA', hair: '#262A34', sole: '#201D28', gem: '#FF3B6B'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.ivory_sanctuary;
    const gemHex = resolveHex(accentColor, pal.gem);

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
        soleH: 0.044 * S,
        rHalo: 0.17 * S
    });

    const matSkin = makeMat('mat_cleric_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_cleric_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.48, metalness: 0.0 });
    const matCloth = makeMat('mat_cleric_cloth', 'primary_surface', { color: pal.cloth, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matStole = makeMat('mat_cleric_stole', 'cloth_accent', { color: pal.stole, roughness: 0.80, metalness: 0.03, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_cleric_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matMetal = makeMat('mat_cleric_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35
    });
    const matHair = makeMat('mat_cleric_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matSole = makeMat('mat_cleric_sole', 'secondary_trim', { color: pal.sole, roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matGem = makeMat('mat_cleric_gem', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.12,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.35 : 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.35, nightUseAccent: true
    });

    const decalTabardMat = makeCanvasDecal('decal_cleric_tabard', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = Math.max(4, w * 0.035);
        ctx.strokeRect(w * 0.12, h * 0.08, w * 0.76, h * 0.84);
        const cx = w * 0.5;
        const cy = h * 0.46;
        const rOut = w * 0.28;
        ctx.fillStyle = pal.metal;
        for (let i = 0; i < 8; i++) {
            const a = (i * Math.PI) / 4;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * rOut, cy + Math.sin(a) * rOut);
            ctx.lineTo(cx + Math.cos(a + 0.24) * (rOut * 0.42), cy + Math.sin(a + 0.24) * (rOut * 0.42));
            ctx.lineTo(cx + Math.cos(a - 0.24) * (rOut * 0.42), cy + Math.sin(a - 0.24) * (rOut * 0.42));
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.09, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, roughness: 0.42, metalness: 0.35 });

    const decalReliquaryMat = makeCanvasDecal('decal_cleric_reliquary', (ctx, w, h) => {
        ctx.fillStyle = pal.stole;
        ctx.fillRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = w * 0.035;
        for (let i = 0; i < 4; i++) {
            const a = (i * Math.PI) / 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * w * 0.14, cy + Math.sin(a) * w * 0.14);
            ctx.lineTo(cx + Math.cos(a) * w * 0.36, cy + Math.sin(a) * w * 0.36);
            ctx.stroke();
        }
        ctx.fillStyle = gemHex;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.11, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.32, metalness: 0.45 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ivory_sanctuary;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_cleric_cloth) matByName.mat_cleric_cloth.color.set(p.cloth);
        if (matByName.mat_cleric_stole) matByName.mat_cleric_stole.color.set(p.stole);
        if (matByName.mat_cleric_leather) matByName.mat_cleric_leather.color.set(p.leather);
        if (matByName.mat_cleric_metal) matByName.mat_cleric_metal.color.set(p.metal);
        if (matByName.mat_cleric_hair) matByName.mat_cleric_hair.color.set(p.hair);
        if (matByName.mat_cleric_skin) matByName.mat_cleric_skin.color.set(p.skin);
        if (matByName.mat_cleric_sole) matByName.mat_cleric_sole.color.set(p.sole);
        if (matByName.mat_cleric_gem) {
            matByName.mat_cleric_gem.color.set(g);
            setDayEmissive(matByName.mat_cleric_gem, g, 0.28);
            setNightEmissive(matByName.mat_cleric_gem, g, 1.35);
        }
    });

    // ---- Rig Trunk ----
    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    // ---- Torso, Pelvis & Layered Liturgical Vestments (<= 3 conformed shells) ----
    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5
    });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.20 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matCloth);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('cleric_torso', torsoSpec.makeTorsoGeo(), matStole));
    trunk.torsoPivot.add(torsoMesh);

    const vestmentGeo = makeConformedGarmentShell(torsoSpec, 0.01 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, hemFlare: 0.026 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('cleric_vestment', vestmentGeo, matCloth)));
    vestmentGeo.dispose();

    const mantleGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.56, L.torsoH * 0.95, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.015 * S
    });
    const mantleMesh = markNamedPart(makeMesh('cleric_mantle', mantleGeo, matStole));
    mantleMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(mantleMesh);
    mantleGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.065 * S, 0.145 * S, {
        overOuterGarment: true, thickness: 0.016 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('cleric_cincture_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    // Sculpted liturgical collar around neck
    const collarGeo = makeLatheProfile([
        [0.062 * S, 0], [0.088 * S, 0], [0.094 * S, 0.018 * S],
        [0.084 * S, 0.048 * S], [0.066 * S, 0.052 * S], [0.062 * S, 0]
    ], 18);
    const collarMesh = makeMesh('cleric_collar', collarGeo, matMetal);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.016 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    // Belt buckle + radiant brooch
    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.105 * S, 0, 0.004 * S);
    const buckleGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.062 * S, 0.054 * S, 0.022 * S, 0.008 * S, 2, 2.5), 0.12);
    const buckleMesh = makeMesh('cleric_belt_buckle', buckleGeo, matMetal);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const broochGemGeo = makeRoundedBox(0.026 * S, 0.026 * S, 0.016 * S, 0.008 * S, 2, 2.4);
    const broochGem = makeMesh('cleric_belt_gem', broochGemGeo, matGem, false);
    broochGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.010 * S);
    trunk.torsoPivot.add(broochGem);
    broochGemGeo.dispose();

    // Front liturgical tabard with sanctuary sunburst decal
    const tabardGeo = makeRoundedBox(0.135 * S, 0.29 * S, 0.018 * S, 0.007 * S, 2, 2.4, 0.88);
    const tabardMesh = markNamedPart(makeMesh('cleric_front_tabard', tabardGeo, matStole));
    tabardMesh.position.set(0, -0.055 * S, pelvisD * 0.5 + 0.024 * S);
    tabardMesh.rotation.x = -0.06;
    trunk.hipsPivot.add(tabardMesh);
    tabardGeo.dispose();

    const tabardTrimGeo = makeRoundedBox(0.142 * S, 0.024 * S, 0.022 * S, 0.005 * S, 2, 2.4);
    const tabardTrim = makeMesh('cleric_tabard_hem_trim', tabardTrimGeo, matMetal);
    tabardTrim.position.set(0, -0.19 * S, pelvisD * 0.5 + 0.032 * S);
    trunk.hipsPivot.add(tabardTrim);
    tabardTrimGeo.dispose();

    mountSurfaceDecal('cleric_tabard_emblem', tabardMesh, decalTabardMat, [0.105 * S, 0.165 * S], {
        face: '+z', surfaceOffset: 0.0045, conformToSurface: 'auto', offsetUV: [0, 0.015 * S]
    });

    // ---- Hero Asymmetry #1: Diagonal Rosary Strap & Prayer Beads ----
    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, Math.PI * 0.34, 0.006 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.10 * S, -Math.PI * 0.42, 0.006 * S);
    const strapGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.010 * S, strapWidth: 0.032 * S, strapThick: 0.010 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('cleric_rosary_strap', strapGeo, matLeather)));
    strapGeo.dispose();

    const rBead = 0.013 * S;
    const beadGeo = new THREE.SphereGeometry(rBead, 8, 6);
    for (let i = 0; i < 3; i++) {
        const u = 0.28 + i * 0.22;
        const yB = 0.10 * S + (L.torsoH * 0.90 - 0.10 * S) * (1 - u);
        const angB = Math.PI * (0.34 * (1 - u) - 0.42 * u);
        const bPos = torsoSpec.evalOuterSurfaceAt(yB, angB, 0.015 * S);
        const bead = makeMesh(`rosary_bead_${i + 1}`, beadGeo, i === 1 ? matGem : matMetal, false);
        bead.position.set(bPos[0], bPos[1], bPos[2]);
        trunk.torsoPivot.add(bead);
    }
    beadGeo.dispose();

    // ---- Hero Asymmetry #2: Left-Hip Leather Prayer Satchel & Relic Vial ----
    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, Math.PI * 0.48, 0.016 * S);
    const pouchGeo = makeRoundedBox(0.072 * S, 0.105 * S, 0.095 * S, 0.016 * S, 2, 2.4);
    const pouchMesh = markNamedPart(makeMesh('cleric_prayer_satchel', pouchGeo, matLeather));
    pouchMesh.position.set(pouchPos[0] + 0.014 * S, pouchPos[1] - 0.04 * S, pouchPos[2]);
    pouchMesh.rotation.z = 0.12;
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const flapGeo = makeRoundedBox(0.078 * S, 0.042 * S, 0.098 * S, 0.012 * S, 2, 2.4);
    const flapMesh = makeMesh('cleric_satchel_flap', flapGeo, matStole);
    flapMesh.position.set(pouchPos[0] + 0.018 * S, pouchPos[1] + 0.002 * S, pouchPos[2]);
    flapMesh.rotation.z = 0.12;
    trunk.torsoPivot.add(flapMesh);
    flapGeo.dispose();

    const claspGeo = makeRoundedBox(0.018 * S, 0.024 * S, 0.022 * S, 0.004 * S, 2, 2.4);
    const claspMesh = makeMesh('cleric_satchel_clasp', claspGeo, matMetal);
    claspMesh.position.set(pouchPos[0] + 0.056 * S, pouchPos[1] - 0.018 * S, pouchPos[2]);
    trunk.torsoPivot.add(claspMesh);
    claspGeo.dispose();

    // ---- Skinned Rear Vestment Robe Hem (mage_chibi autonomous cloth chain) ----
    const robePivot = makeBonePivot('robe_pivot', trunk.hipsPivot, [0, 0.045 * S, -(pelvisD * 0.5 + 0.014 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-12, 34], z: [-16, 16] }
    });
    const robeSheetGeo = makeSubdividedSheet(0.32 * S * buildWidth, 0.44 * S, 0.016 * S, {
        segX: 8, segY: 8, topWidthRatio: 0.78, bottomWidthRatio: 1.24,
        curveZ: -0.055 * S, wrapCurvX: 1.35, pleatAmp: 0.010 * S, pleatCount: 3, centered: false
    });
    const robeRig = bindAutoSkinByAxis('cleric_robe_hem', robeSheetGeo, matCloth, {
        boneCount: 2, bonePrefix: 'robe_hem', axis: 'y', invert: true, pinRoot: true, parent: robePivot
    });
    robeSheetGeo.dispose();
    if (robeRig.mesh) robeRig.mesh.receiveShadow = false;
    for (let i = 0; i < robeRig.bones.length; i++) {
        registerJoint(robeRig.bones[i], {
            role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
            limitsDeg: { x: [-10, 28], z: [-15, 15] }
        });
    }

    // ---- Back-View Focal Anchor: Reliquary Medallion + Rotating Sanctuary Halo ----
    const backZ = -(L.torsoD * 0.5 + 0.022 * S);
    const reliquaryBaseGeo = bakeConvexEdgeHighlight(makeLatheProfile([
        [0, 0], [0.072 * S, 0], [0.078 * S, 0.016 * S], [0.068 * S, 0.030 * S], [0, 0.030 * S]
    ], 18), 0.10);
    const reliquaryBase = markNamedPart(makeMesh('cleric_back_reliquary', reliquaryBaseGeo, matMetal));
    reliquaryBase.rotation.x = -Math.PI * 0.5;
    reliquaryBase.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.66), backZ + 0.014 * S);
    trunk.upperTorsoHost.add(reliquaryBase);
    reliquaryBaseGeo.dispose();

    const reliquaryDiskGeo = new THREE.CylinderGeometry(0.056 * S, 0.056 * S, 0.010 * S, 18);
    const reliquaryDisk = makeMesh('cleric_reliquary_plate', reliquaryDiskGeo, matStole);
    reliquaryDisk.rotation.x = -Math.PI * 0.5;
    reliquaryDisk.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.66), backZ - 0.015 * S);
    trunk.upperTorsoHost.add(reliquaryDisk);
    reliquaryDiskGeo.dispose();

    mountSurfaceDecal('cleric_reliquary_decal', reliquaryDisk, decalReliquaryMat, [0.102 * S, 0.102 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045
    });

    const haloCenterY = trunk.toUpperTorsoY(L.torsoH + 0.23 * S);
    const haloZ = backZ - 0.035 * S;
    makeStrutBetween('cleric_halo_stem', [0, trunk.toUpperTorsoY(L.torsoH * 0.68), backZ + 0.005 * S], [0, haloCenterY, haloZ], [0.015 * S, 0.011 * S], matMetal, {
        embedA: 0.018 * S, embedB: 0.016 * S, radialSeg: 10, parent: trunk.upperTorsoHost
    });

    const haloPivot = mountPivotAtLocal('halo_pivot', trunk.upperTorsoHost, [0, haloCenterY, haloZ], {
        role: 'vfx_spinner', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 8, spinAxis: 'z' }
    });

    const haloHubGeo = makeLatheProfile([
        [0, -0.016 * S], [0.024 * S, -0.016 * S], [0.028 * S, 0], [0.024 * S, 0.016 * S], [0, 0.016 * S]
    ], 14);
    const haloHub = makeMesh('cleric_halo_hub', haloHubGeo, matMetal);
    haloHub.rotation.x = Math.PI * 0.5;
    haloPivot.add(haloHub);
    haloHubGeo.dispose();

    const haloPts = [];
    for (let i = 0; i < 16; i++) {
        const a = (i / 16) * Math.PI * 2;
        haloPts.push([Math.cos(a) * L.rHalo, Math.sin(a) * L.rHalo, 0]);
    }
    const haloRingGeo = makeTaperedTube(haloPts, 0.012 * S, 32, 10, { closed: true, profile: 'd_trim', normalHint: [0, 0, 1] });
    haloPivot.add(markNamedPart(makeMesh('cleric_halo_ring', haloRingGeo, matMetal)));
    haloRingGeo.dispose();

    const rHaloGem = 0.015 * S;
    const haloGemGeo = new THREE.SphereGeometry(rHaloGem, 8, 6);
    const rayGeo = makeBeveledExtrude([[0, 0], [0.014 * S, 0.016 * S], [0, 0.055 * S], [-0.014 * S, 0.016 * S]], 0.010 * S, 0.002 * S);
    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 2;
        const cx = Math.cos(a);
        const sy = Math.sin(a);
        makeStrutBetween(`halo_spoke_${i + 1}`, [0, 0, 0], [cx * L.rHalo, sy * L.rHalo, 0], [0.007 * S, 0.006 * S], matMetal, {
            embedA: 0.010 * S, embedB: 0.010 * S, radialSeg: 8, parent: haloPivot
        });
        const ray = makeMesh(`halo_ray_${i + 1}`, rayGeo, matMetal);
        ray.position.set(cx * (L.rHalo - 0.008 * S), sy * (L.rHalo - 0.008 * S), 0);
        ray.rotation.z = a - Math.PI * 0.5;
        haloPivot.add(ray);

        const gem = makeMesh(`halo_gem_${i + 1}`, haloGemGeo, matGem, false);
        gem.position.set(Math.cos(a + Math.PI * 0.25) * L.rHalo, Math.sin(a + Math.PI * 0.25) * L.rHalo, 0);
        haloPivot.add(gem);
    }
    haloGemGeo.dispose();
    rayGeo.dispose();

    // ---- Neck, Vinyl Head, Eyes, Blush, Facial Morphs & Hair ----
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headMesh = markNamedPart(makeMesh('cleric_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.068 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'round', highlightStyle: 'anime_dual',
            showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });

        const blushGeo = makeRoundedBox(0.036 * S, 0.018 * S, 0.008 * S, 0.004 * S, 2, 2.4);
        const blush = makeMesh(`cheek_blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blush, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S
        });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle
    });

    const hair = buildStylizedHairstyle(L.headH, 'mage_waves', matHair, {
        hasAhoge: headgearStyle === 'circlet',
        underHelmet: headgearStyle !== 'circlet'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    // ---- Headgear Variants (Structure Knob) ----
    if (headgearStyle === 'circlet') {
        const bandPts = [];
        for (let i = 0; i <= 10; i++) {
            const az = -88 + i * 17.6;
            const el = 32 + Math.cos((az * Math.PI) / 180) * 8;
            bandPts.push(evalVinylHeadPoint(L.headH, az, el, 0.014 * S));
        }
        const bandGeo = makeTaperedTube(bandPts, [0.008 * S, 0.012 * S, 0.015 * S, 0.012 * S, 0.008 * S], 22, 8, {
            profile: 'd_trim', normalHint: [0, 1, 0]
        });
        const bandMesh = markNamedPart(makeMesh('cleric_circlet_band', bandGeo, matMetal));
        bandMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(bandMesh);
        bandGeo.dispose();

        const crestPt = evalVinylHeadPoint(L.headH, 0, 44, 0.018 * S);
        const crestGeo = bakeConvexEdgeHighlight(makeBeveledExtrude([
            [0, 0], [0.032 * S, 0.022 * S], [0, 0.072 * S], [-0.032 * S, 0.022 * S]
        ], 0.016 * S, 0.004 * S), 0.14);
        const crestMesh = makeMesh('cleric_circlet_crest', crestGeo, matMetal);
        crestMesh.position.set(crestPt[0], L.headH * 0.46 + crestPt[1] - 0.016 * S, crestPt[2] + 0.004 * S);
        crestMesh.rotation.x = -0.22;
        trunk.headPivot.add(crestMesh);
        crestGeo.dispose();

        const gemGeo = new THREE.SphereGeometry(0.016 * S, 10, 8);
        const circletGem = makeMesh('cleric_circlet_gem', gemGeo, matGem, false);
        circletGem.position.set(crestPt[0], L.headH * 0.46 + crestPt[1] + 0.012 * S, crestPt[2] + 0.014 * S);
        trunk.headPivot.add(circletGem);
        gemGeo.dispose();
    } else if (headgearStyle === 'hood') {
        const hoodGeo = makeHoodShell(L.headH, {
            style: 'mage_deep', faceOpenHalfWDeg: 56, browPeak: 0.018 * S, tailLength: 0.14 * S
        });
        const hoodMesh = markNamedPart(makeMesh('cleric_sanctuary_hood', hoodGeo, matCloth));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();

        const peakPt = evalVinylHeadPoint(L.headH, 0, 48, 0.038 * S);
        const hoodBroochGeo = makeRoundedBox(0.044 * S, 0.032 * S, 0.018 * S, 0.006 * S, 2, 2.4);
        const hoodBrooch = makeMesh('cleric_hood_clasp', hoodBroochGeo, matMetal);
        hoodBrooch.position.set(peakPt[0], L.headH * 0.46 + peakPt[1] + 0.012 * S, peakPt[2] + 0.012 * S);
        trunk.headPivot.add(hoodBrooch);
        hoodBroochGeo.dispose();

        const hoodGemGeo = new THREE.SphereGeometry(0.013 * S, 8, 6);
        const hoodGem = makeMesh('cleric_hood_gem', hoodGemGeo, matGem, false);
        hoodGem.position.set(peakPt[0], L.headH * 0.46 + peakPt[1] + 0.012 * S, peakPt[2] + 0.022 * S);
        trunk.headPivot.add(hoodGem);
        hoodGemGeo.dispose();
    } else {
        const mitreBaseGeo = makeLatheProfile([
            [0, 0], [L.headRx * 0.86, 0], [L.headRx * 0.92, 0.055 * S], [L.headRx * 0.78, 0.075 * S], [0, 0.075 * S]
        ], 20);
        const mitreBase = markNamedPart(makeMesh('cleric_mitre_band', mitreBaseGeo, matMetal));
        mitreBase.position.set(0, L.headH * 0.74, -0.008 * S);
        trunk.headPivot.add(mitreBase);
        mitreBaseGeo.dispose();

        const mitrePeakGeo = makeBeveledExtrude([
            [-0.145 * S, 0], [0.145 * S, 0], [0.125 * S, 0.14 * S], [0, 0.245 * S], [-0.125 * S, 0.14 * S]
        ], 0.075 * S, 0.012 * S, { cornerRadius: 0.018 * S });
        for (const [idx, zOff] of [[0, 0.042 * S], [1, -0.052 * S]]) {
            const peak = makeMesh(`cleric_mitre_peak_${idx === 0 ? 'front' : 'back'}`, mitrePeakGeo, matCloth);
            peak.position.set(0, L.headH * 0.79, zOff);
            peak.rotation.x = idx === 0 ? -0.10 : 0.10;
            trunk.headPivot.add(peak);
        }
        mitrePeakGeo.dispose();

        const mitreCrossGeo = makeRoundedBox(0.028 * S, 0.12 * S, 0.018 * S, 0.005 * S, 2, 2.4);
        const mitreCross = makeMesh('cleric_mitre_cross_v', mitreCrossGeo, matMetal);
        mitreCross.position.set(0, L.headH * 0.90, 0.088 * S);
        trunk.headPivot.add(mitreCross);
        mitreCrossGeo.dispose();

        const mitreBarGeo = makeRoundedBox(0.078 * S, 0.024 * S, 0.018 * S, 0.005 * S, 2, 2.4);
        const mitreBar = makeMesh('cleric_mitre_cross_h', mitreBarGeo, matMetal);
        mitreBar.position.set(0, L.headH * 0.92, 0.088 * S);
        trunk.headPivot.add(mitreBar);
        mitreBarGeo.dispose();

        const mitreGemGeo = new THREE.SphereGeometry(0.018 * S, 10, 8);
        const mitreGem = makeMesh('cleric_mitre_gem', mitreGemGeo, matGem, false);
        mitreGem.position.set(0, L.headH * 0.92, 0.098 * S);
        trunk.headPivot.add(mitreGem);
        mitreGemGeo.dispose();
    }

    // ---- Skinned Arms, Flared Clerical Sleeves, Mitten Hands & Tiered Pauldrons ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matCloth, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const sleeveCuffGeo = makeConformedLimbCuff(arm, {
            yStartFrac: 0.12, yEndFrac: 0.88, clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.022 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`sleeve_cuff_${side}`, sleeveCuffGeo, matStole));
        sleeveCuffGeo.dispose();

        const wristTrimGeo = makeConformedLimbCuff(arm, {
            yStartFrac: 0.76, yEndFrac: 0.94, clearance: 0.019 * S, flareTop: 0.004 * S, flareBot: 0.008 * S
        });
        arm.lowerAttachFrame.add(makeMesh(`wrist_trim_${side}`, wristTrimGeo, matMetal));
        wristTrimGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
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
            const pW = 0.12 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.020 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.75 }), 0.12);
            const pMesh = makeMesh(`pauldron_${side}`, pGeo, matMetal);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pGemGeo = new THREE.SphereGeometry(0.014 * S, 8, 6);
            const pGem = makeMesh(`pauldron_gem_${side}`, pGemGeo, matGem, false);
            pGem.position.set(sgn * (pW * 0.48), 0.024 * S, 0.018 * S);
            pPivot.add(pGem);
            pGemGeo.dispose();

            if (pauldronsTier >= 3) {
                const finGeo = makeBeveledExtrude([[0, 0], [0.055 * S, 0.012 * S], [0.072 * S, 0.048 * S], [0.012 * S, 0.032 * S]], 0.014 * S, 0.003 * S);
                const fin = makeMesh(`pauldron_wing_${side}`, finGeo, matStole);
                fin.position.set(sgn * (pW * 0.18), 0.042 * S, -0.012 * S);
                fin.rotation.y = side === 'l' ? 0 : Math.PI;
                pPivot.add(fin);
                finGeo.dispose();
            }
        }
    }

    // ---- Skinned Legs & Stylized Cleric Boots ----
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matStole, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [-30, 30], y: [-18, 18], z: [-18, 22] }
        });
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matSole, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    // ---- Mandatory & Role-Specific Sockets ----
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.52, 0.02 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [-L.shoulderHalfW * 0.92, trunk.toUpperTorsoY(L.torsoH * 0.96), 0.02 * S], [0, 0, 0], {
        accepts: ['prop_small', 'vfx_status']
    });

    // ---- Collider & Finalization ----
    addAutoCollider(animGroup, { name: 'col_cleric_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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