// Asset: armored_beetle_guard | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Armored Beetle Guard — Chitin Cuirass, Elytra Wing-Cases, Articulated Visor & Horned Helm

export const meta = {
    id: 'armored_beetle_guard',
    name: 'Armored Beetle Guard',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'articulated_visor'],
    sceneTags: ['character', 'knight', 'guard', 'paladin', 'beetle', 'armored', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'scarab_emerald', options: ['scarab_emerald', 'obsidian_stag', 'royal_goliath'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.12, min: 0.94, max: 1.24, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'rhino_horn', options: ['rhino_horn', 'stag_mandibles', 'open_sentinel'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Scarab Sentinel',
            values: { colorway: 'scarab_emerald', accentColor: '', buildWidth: 1.12, pauldronsTier: 2, headgearStyle: 'rhino_horn', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Scout Guard',
            values: { colorway: 'scarab_emerald', accentColor: '', buildWidth: 0.94, pauldronsTier: 1, headgearStyle: 'open_sentinel', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Goliath Warden',
            values: { colorway: 'royal_goliath', accentColor: '', buildWidth: 1.24, pauldronsTier: 3, headgearStyle: 'stag_mandibles', nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Obsidian Nightwatch',
            values: { colorway: 'obsidian_stag', accentColor: '#00E5FF', buildWidth: 1.12, pauldronsTier: 3, headgearStyle: 'rhino_horn', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Stag Champion',
            values: { colorway: 'royal_goliath', accentColor: '#FF9E2C', buildWidth: 1.06, pauldronsTier: 2, headgearStyle: 'stag_mandibles', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['chitin_tower_shield', 'beetle_horn_halberd', 'carapace_wing_pack', 'amber_citadel_gate'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeTaperedTube, makeSubdividedSheet,
        makeFaceted, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeHelmetShell, makeHelmetVisor, buildStylizedHairstyle,
        makeCanvasDecal, mountSurfaceDecal, mountPivotAtLocal, makeBonePivot,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        bindAutoSkinByAxis, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['scarab_emerald', 'obsidian_stag', 'royal_goliath'], 'scarab_emerald');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.94, 1.24, 1.12);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['rhino_horn', 'stag_mandibles', 'open_sentinel'], 'rhino_horn');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        scarab_emerald: {
            chitin: '#1F6B56', undercoat: '#2B333D', leather: '#5A3A22', metal: '#D4A24C',
            skin: '#94AB9E', cloth: '#C93B4B', horn: '#262C36', gem: '#FF9E2C'
        },
        obsidian_stag: {
            chitin: '#2A3347', undercoat: '#1E222B', leather: '#3E3127', metal: '#B8C4D0',
            skin: '#9AA4B6', cloth: '#2F6FD6', horn: '#1D212B', gem: '#00E5FF'
        },
        royal_goliath: {
            chitin: '#7C2D3A', undercoat: '#2D2832', leather: '#543722', metal: '#E2B454',
            skin: '#D4B59E', cloth: '#3B8C5A', horn: '#30252A', gem: '#FF3B6B'
        }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.scarab_emerald;
    const gemHex = resolveHex(accentColor, pal.gem);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.45 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.25 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.19 * S,
        neckLocalY: 0.465 * S,
        shoulderLocalY: 0.38 * S,
        shoulderHalfW: 0.20 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.098 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.046 * S,
        visorPivotY: 0.04 * S,
        visorPivotZ: 0.02 * S
    });

    const matChitin = makeMat('mat_beetle_chitin', 'primary_surface', {
        color: pal.chitin, roughness: 0.34, metalness: 0.28, hdrMetalness: 0.62, hdrClearcoat: 0.55,
        microKind: 'scales', aoBottom: 0.74
    });
    const matUndercoat = makeMat('mat_guard_undercoat', 'cloth_accent', {
        color: pal.undercoat, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matLeather = makeMat('mat_guard_leather', 'secondary_trim', {
        color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather'
    });
    const matMetal = makeMat('mat_guard_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35
    });
    const matSkin = makeMat('mat_guard_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.44, metalness: 0.02
    });
    const matCloth = makeMat('mat_guard_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matHorn = makeMat('mat_beetle_horn', 'secondary_trim', {
        color: pal.horn, roughness: 0.30, metalness: 0.14, hdrClearcoat: 0.35, microKind: 'horn_bone', aoBottom: 0.72
    });
    const matGem = makeMat('mat_amber_core', 'emissive_core', {
        color: gemHex, roughness: 0.12, metalness: 0.10,
        emissive: gemHex, emissiveIntensity: nightMode ? 1.4 : 0.28,
        dayEmissive: gemHex, dayEmissiveIntensity: 0.28,
        nightEmissive: gemHex, nightEmissiveIntensity: 1.4, nightUseAccent: true
    });

    const matCrestDecal = makeCanvasDecal('decal_scarab_crest', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = pal.horn;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.46, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.41, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = pal.metal;
        ctx.beginPath();
        ctx.ellipse(cx, cy + h * 0.04, w * 0.14, h * 0.20, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(cx, cy - h * 0.16, w * 0.09, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = gemHex;
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.moveTo(cx, cy - h * 0.12);
        ctx.lineTo(cx, cy + h * 0.23);
        ctx.stroke();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.03;
        for (const s of [-1, 1]) {
            ctx.beginPath();
            ctx.moveTo(cx + s * w * 0.06, cy - h * 0.20);
            ctx.quadraticCurveTo(cx + s * w * 0.18, cy - h * 0.34, cx + s * w * 0.05, cy - h * 0.36);
            ctx.stroke();
        }
    }, { size: 256, clipCircle: true, roughness: 0.26, metalness: 0.35 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.scarab_emerald;
        const g = rHex(applied.accentColor, p.gem);
        if (matByName.mat_beetle_chitin) matByName.mat_beetle_chitin.color.set(p.chitin);
        if (matByName.mat_guard_undercoat) matByName.mat_guard_undercoat.color.set(p.undercoat);
        if (matByName.mat_guard_leather) matByName.mat_guard_leather.color.set(p.leather);
        if (matByName.mat_guard_metal) matByName.mat_guard_metal.color.set(p.metal);
        if (matByName.mat_guard_skin) matByName.mat_guard_skin.color.set(p.skin);
        if (matByName.mat_guard_cloth) matByName.mat_guard_cloth.color.set(p.cloth);
        if (matByName.mat_beetle_horn) matByName.mat_beetle_horn.color.set(p.horn);
        if (matByName.mat_amber_core) {
            matByName.mat_amber_core.color.set(g);
            setDayEmissive(matByName.mat_amber_core, g, 0.28);
            setNightEmissive(matByName.mat_amber_core, g, 1.4);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5
    });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.070 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.21 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matUndercoat);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('guard_torso', torsoSpec.makeTorsoGeo(), matUndercoat));
    trunk.torsoPivot.add(torsoMesh);

    // Chitin chest cuirass (upper torso shell)
    const cuirassGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.44, L.torsoH * 0.94, {
        isArmorPlate: true, clearance: 0.010 * S, thickness: 0.020 * S
    });
    const cuirassMesh = markNamedPart(makeMesh('beetle_cuirass', cuirassGeo, matChitin));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    // Segmented chitin abdominal ribs (non-overlapping Y bands)
    for (const [idx, yMid] of [L.torsoH * 0.24, L.torsoH * 0.36].entries()) {
        const ribGeo = makeConformedGarmentShell(torsoSpec, yMid - 0.028 * S, yMid + 0.028 * S, {
            isTrimBand: true, clearance: 0.008 * S, thickness: 0.012 * S
        });
        trunk.torsoPivot.add(markNamedPart(makeMesh(`abdomen_plate_${idx + 1}`, ribGeo, matChitin)));
        ribGeo.dispose();
    }

    // Waist belt & brass medallion buckle
    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.145 * S, {
        overOuterGarment: true, thickness: 0.016 * S
    });
    trunk.torsoPivot.add(makeMesh('guard_belt', beltGeo, matLeather));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.10 * S, 0, 0.006 * S);
    const buckleGeo = makeRoundedBox(0.068 * S, 0.058 * S, 0.024 * S, 0.010 * S, 2, 2.5);
    const buckleMesh = makeMesh('guard_belt_buckle', buckleGeo, matMetal);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const buckleBadge = makeMesh('belt_scarab_badge', new THREE.CylinderGeometry(0.022 * S, 0.024 * S, 0.012 * S, 16), matMetal, false);
    buckleBadge.rotation.x = Math.PI * 0.5;
    buckleBadge.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.012 * S);
    trunk.torsoPivot.add(buckleBadge);
    mountSurfaceDecal('decal_belt_crest', buckleBadge, matCrestDecal, [0.038 * S, 0.038 * S], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    // Chest energy core pivot (core_pivot contract)
    const corePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.010 * S);
    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [corePos[0], trunk.toUpperTorsoY(corePos[1]), corePos[2]], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-180, 180] }
    });
    const bezelGeo = makeRoundedBox(0.088 * S, 0.088 * S, 0.026 * S, 0.014 * S, 2, 2.4);
    const bezelMesh = makeMesh('chest_core_bezel', bezelGeo, matMetal);
    bezelMesh.rotation.z = Math.PI * 0.25;
    corePivot.add(bezelMesh);
    bezelGeo.dispose();

    const rCore = 0.028 * S;
    const rawCoreGeo = makeFaceted(new THREE.OctahedronGeometry(rCore, 0));
    const coreGeo = bakeConvexEdgeHighlight(rawCoreGeo, 0.14);
    const coreGem = markNamedPart(makeMesh('chest_amber_core', coreGeo, matGem, false));
    coreGem.scale.set(0.86, 1.12, 0.58);
    coreGem.position.set(0, 0, 0.014 * S);
    corePivot.add(coreGem);
    coreGeo.dispose();

    // Hero Asymmetry 1: Diagonal leather bandolier strap with brass studs
    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, 0.58, 0.012 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -1.05, 0.012 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', inBackMountSpace: false, clearance: 0.016 * S, strapWidth: 0.042 * S, strapThick: 0.012 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('guard_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    for (const [idx, u] of [0.25, 0.55, 0.80].entries()) {
        const yS = L.torsoH * (0.90 * (1 - u) + 0.24 * u);
        const aS = 0.58 * (1 - u) + (-1.05) * u;
        const pS = torsoSpec.evalOuterSurfaceAt(yS, aS, 0.024 * S);
        const rStud = 0.009 * S;
        const stud = makeMesh(`bandolier_stud_${idx + 1}`, new THREE.CylinderGeometry(rStud, rStud, 0.010 * S, 8), matMetal, false);
        stud.rotation.x = Math.PI * 0.5;
        stud.position.set(pS[0], pS[1], pS[2]);
        trunk.torsoPivot.add(stud);
    }

    // Hero Asymmetry 2: Right-hip ration/scroll pouch + left-hip sheath ring
    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, -Math.PI * 0.52, 0.024 * S);
    const pouchGeo = makeRoundedBox(0.068 * S, 0.088 * S, 0.082 * S, 0.016 * S, 2, 2.4);
    const pouchMesh = makeMesh('hip_pouch_r', pouchGeo, matLeather);
    pouchMesh.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const claspGeo = makeRoundedBox(0.018 * S, 0.024 * S, 0.026 * S, 0.004 * S, 2, 2.4);
    const claspMesh = makeMesh('hip_pouch_clasp', claspGeo, matMetal, false);
    claspMesh.position.set(pouchPos[0] - 0.032 * S, pouchPos[1] + 0.008 * S, pouchPos[2]);
    trunk.torsoPivot.add(claspMesh);
    claspGeo.dispose();

    // Back-View Focal Anchor: Split Armored Beetle Elytra Wing-Cases + Spine Keel
    const backAnchorZ = -(L.torsoD * 0.5 + 0.026 * S);
    const keelGeo = makeRoundedBox(0.036 * S, 0.28 * S, 0.034 * S, 0.010 * S, 2, 2.4);
    const keelMesh = makeMesh('elytra_spine_keel', keelGeo, matMetal);
    keelMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.62), backAnchorZ - 0.010 * S);
    trunk.upperTorsoHost.add(keelMesh);
    keelGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const elyW = 0.145 * S * buildWidth;
        const elyH = 0.30 * S;
        const elyGeo = bakeConvexEdgeHighlight(
            makeCurvedPatch(elyW, elyH, 0.026 * S, 2.4 / Math.max(0.06, elyW), 1.6 / Math.max(0.08, elyH), { oval: 0.78 }),
            0.12
        );
        const elyMesh = markNamedPart(makeMesh(`elytra_wingcase_${side}`, elyGeo, matChitin));
        elyMesh.rotation.set(0.10, Math.PI + sgn * 0.22, sgn * 0.08);
        elyMesh.position.set(sgn * (elyW * 0.44), trunk.toUpperTorsoY(L.torsoH * 0.60), backAnchorZ - 0.020 * S);
        trunk.upperTorsoHost.add(elyMesh);
        elyGeo.dispose();

        const ventGeo = makeRoundedBox(0.016 * S, 0.065 * S, 0.012 * S, 0.004 * S, 2, 2.2);
        const ventMesh = makeMesh(`elytra_vent_${side}`, ventGeo, matGem, false);
        ventMesh.position.set(sgn * (elyW * 0.42), trunk.toUpperTorsoY(L.torsoH * 0.66), backAnchorZ - 0.036 * S);
        ventMesh.rotation.set(0.10, Math.PI + sgn * 0.22, sgn * 0.08);
        trunk.upperTorsoHost.add(ventMesh);
        ventGeo.dispose();
    }

    // Hip chitin tassets + skinned front crimson guard tabard
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tasW = 0.11 * S;
        const tasH = 0.13 * S;
        const tasGeo = makeCurvedPatch(tasW, tasH, 0.018 * S, 2.2 / Math.max(0.05, tasW), 0.8 / Math.max(0.05, tasH), { oval: 0.45 });
        const tasMesh = makeMesh(`hip_tasset_${side}`, tasGeo, matChitin);
        tasMesh.rotation.set(0, sgn * Math.PI * 0.48, -sgn * 0.18);
        tasMesh.position.set(sgn * (pelvisW * 0.5 + 0.014 * S), 0.01 * S, 0.01 * S);
        trunk.hipsPivot.add(tasMesh);
        tasGeo.dispose();
    }

    const tabardPivot = makeBonePivot('tabard_pivot', trunk.hipsPivot, [0, 0.045 * S, pelvisD * 0.5 + 0.014 * S], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'],
        limitsDeg: { x: [-25, 35], z: [-15, 15] }
    });
    const tabardGeo = makeSubdividedSheet(0.145 * S, 0.25 * S, 0.012 * S, {
        segX: 6, segY: 8, topWidthRatio: 0.92, bottomWidthRatio: 1.14, curveZ: 0.018 * S, wrapCurvX: 0.55, centered: false
    });
    bindAutoSkinByAxis('guard_front_tabard', tabardGeo, matCloth, {
        boneCount: 2, bonePrefix: 'tabard', axis: 'y', invert: true, pinRoot: true, parent: tabardPivot
    });
    tabardGeo.dispose();

    // Neck bridge & sculpted chitin gorget collar
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.115 * S, 12), matUndercoat);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const rCollar = 0.088 * S;
    const collarPts = [];
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        collarPts.push([Math.sin(a) * rCollar, 0, Math.cos(a) * rCollar * 0.92]);
    }
    const collarGeo = makeTaperedTube(collarPts, 0.022 * S, 18, 10, { closed: true, profile: 'd_trim' });
    const collarMesh = makeMesh('chitin_gorget_collar', collarGeo, matMetal);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.005 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    // Head, Eyes & Facial Features
    const headMesh = markNamedPart(makeMesh('guard_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: gemHex, pupilShape: 'round', highlightStyle: 'anime_dual',
            showLash: false, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });
    }
    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'chiseled_bridge', mouthStyle: 'stoic_line'
    });

    // Conformed Beetle Carapace Helmet Shell
    const helmCfg = {
        style: 'combat_helm', expand: 1.09, crownExpand: 1.13, sideExpand: 1.09, backExpand: 1.12,
        wallThick: 0.018 * S, faceOpenHalfWDeg: 52, faceTopElevDeg: 24, faceBotElevDeg: -34,
        browPeak: 0.022 * S, browOverhang: 0.018 * S, napeDropDeg: 18, chinGuard: false
    };
    const helmGeo = makeHelmetShell(L.headH, helmCfg);
    const helmMesh = markNamedPart(makeMesh('beetle_helmet_shell', helmGeo, matChitin));
    helmMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(helmMesh);
    helmGeo.dispose();

    // Headgear-specific Visor, Horns, Mandibles & Hair
    if (headgearStyle === 'open_sentinel') {
        const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHorn, { underHelmet: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const crestPts = [
            evalVinylHeadPoint(L.headH, 0, 52, 0.028 * S),
            evalVinylHeadPoint(L.headH, 0, 78, 0.044 * S),
            evalVinylHeadPoint(L.headH, 180, 62, 0.036 * S),
            evalVinylHeadPoint(L.headH, 180, 26, 0.024 * S)
        ];
        const crestGeo = makeTaperedTube(crestPts, [0.014 * S, 0.024 * S, 0.020 * S, 0.010 * S], 14, 8, {
            profile: 'blade_lock', widthHint: [1, 0, 0]
        });
        const crestMesh = makeMesh('sentinel_crown_crest', crestGeo, matMetal);
        crestMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(crestMesh);
        crestGeo.dispose();
    } else {
        const visorPivot = mountPivotAtLocal('visor_pivot', trunk.headPivot, [0, L.headH * 0.46 + L.visorPivotY, L.visorPivotZ], {
            role: 'visor_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-55, 0] }
        });
        const visorGeo = makeHelmetVisor(L.headH, {
            ...helmCfg, visorStyle: 'combat_goggle', pivotOrigin: [0, L.visorPivotY, L.visorPivotZ]
        });
        visorPivot.add(markNamedPart(makeMesh('beetle_armored_visor', visorGeo, matMetal)));
        visorGeo.dispose();

        for (const sgn of [-1, 1]) {
            const slitPt = evalVinylHeadPoint(L.headH, sgn * 22, 2, 0.036 * S);
            const slitGeo = makeRoundedBox(0.052 * S, 0.016 * S, 0.012 * S, 0.004 * S, 2, 2.2);
            const slitMesh = makeMesh(`visor_glow_slit_${sgn > 0 ? 'l' : 'r'}`, slitGeo, matGem, false);
            slitMesh.position.set(slitPt[0], slitPt[1] - L.visorPivotY, slitPt[2] - L.visorPivotZ);
            slitMesh.rotation.y = sgn * 0.34;
            visorPivot.add(slitMesh);
            slitGeo.dispose();
        }
    }

    if (headgearStyle === 'rhino_horn') {
        const hBase = evalVinylHeadPoint(L.headH, 0, 50, 0.016 * S);
        const hornPts = [
            hBase,
            [0, hBase[1] + 0.055 * S, hBase[2] + 0.075 * S],
            [0, hBase[1] + 0.135 * S, hBase[2] + 0.125 * S],
            [0, hBase[1] + 0.195 * S, hBase[2] + 0.105 * S]
        ];
        const hornGeo = makeTaperedTube(hornPts, [0.034 * S, 0.028 * S, 0.020 * S, 0.012 * S], 16, 10, {
            profile: 'd_trim', widthHint: [1, 0, 0]
        });
        const hornMesh = markNamedPart(makeMesh('rhino_main_horn', hornGeo, matHorn));
        hornMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hornMesh);
        hornGeo.dispose();

        // Bifurcated rhino horn tip prongs
        for (const sgn of [-1, 1]) {
            const tipOrigin = hornPts[3];
            const prongPts = [
                tipOrigin,
                [sgn * 0.024 * S, tipOrigin[1] + 0.028 * S, tipOrigin[2] + 0.016 * S],
                [sgn * 0.044 * S, tipOrigin[1] + 0.046 * S, tipOrigin[2] + 0.008 * S]
            ];
            const prongGeo = makeTaperedTube(prongPts, [0.012 * S, 0.009 * S, 0.003 * S], 8, 8);
            const prongMesh = makeMesh(`rhino_horn_prong_${sgn > 0 ? 'l' : 'r'}`, prongGeo, matMetal);
            prongMesh.position.set(0, L.headH * 0.46, 0);
            trunk.headPivot.add(prongMesh);
            prongGeo.dispose();
        }
    } else if (headgearStyle === 'stag_mandibles') {
        for (const sgn of [-1, 1]) {
            const mBase = evalVinylHeadPoint(L.headH, sgn * 34, 48, 0.016 * S);
            const mandPts = [
                mBase,
                [mBase[0] + sgn * 0.055 * S, mBase[1] + 0.055 * S, mBase[2] + 0.075 * S],
                [mBase[0] + sgn * 0.068 * S, mBase[1] + 0.105 * S, mBase[2] + 0.145 * S],
                [mBase[0] + sgn * 0.022 * S, mBase[1] + 0.125 * S, mBase[2] + 0.195 * S]
            ];
            const mandGeo = makeTaperedTube(mandPts, [0.026 * S, 0.022 * S, 0.016 * S, 0.006 * S], 14, 10);
            const mandMesh = markNamedPart(makeMesh(`stag_mandible_${sgn > 0 ? 'l' : 'r'}`, mandGeo, matHorn));
            mandMesh.position.set(0, L.headH * 0.46, 0);
            trunk.headPivot.add(mandMesh);
            mandGeo.dispose();

            const toothGeo = makeRoundedBox(0.024 * S, 0.014 * S, 0.014 * S, 0.004 * S, 2, 2.2);
            const toothMesh = makeMesh(`stag_tooth_${sgn > 0 ? 'l' : 'r'}`, toothGeo, matMetal, false);
            toothMesh.position.set(mandPts[2][0] - sgn * 0.016 * S, L.headH * 0.46 + mandPts[2][1], mandPts[2][2]);
            trunk.headPivot.add(toothMesh);
            toothGeo.dispose();
        }
    }

    // Swept Beetle Antennae (present across all headgear styles)
    for (const sgn of [-1, 1]) {
        const antBase = evalVinylHeadPoint(L.headH, sgn * 46, 54, 0.014 * S);
        const antPts = [
            antBase,
            [antBase[0] + sgn * 0.048 * S, antBase[1] + 0.058 * S, antBase[2] - 0.015 * S],
            [antBase[0] + sgn * 0.082 * S, antBase[1] + 0.088 * S, antBase[2] - 0.045 * S]
        ];
        const antGeo = makeTaperedTube(antPts, [0.010 * S, 0.007 * S, 0.011 * S], 10, 8);
        const antMesh = makeMesh(`beetle_antenna_${sgn > 0 ? 'l' : 'r'}`, antGeo, matMetal);
        antMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(antMesh);
        antGeo.dispose();
    }

    // Skinned Arms, Chitin Bracers, Pauldrons & Mitten Hands
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matUndercoat, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.060 * S, rJoint: 0.050 * S, rEnd: 0.044 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.88,
            clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.008 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`chitin_bracer_${side}`, bracerGeo, matChitin)));
        bracerGeo.dispose();

        const elbowCopGeo = makeCurvedPatch(0.068 * S, 0.072 * S, 0.014 * S, 18 / S, 14 / S, { oval: 0.78 });
        const elbowCop = makeMesh(`elbow_cop_${side}`, elbowCopGeo, matMetal);
        elbowCop.position.set(sgn * 0.048 * S, -0.015 * S, -0.018 * S);
        elbowCop.rotation.set(0, sgn * Math.PI * 0.55, 0);
        arm.lowerAttachFrame.add(elbowCop);
        elbowCopGeo.dispose();

        if (pauldronsTier >= 2) {
            const rereGeo = makeConformedLimbCuff(arm, {
                segment: 'upper', yStartFrac: 0.22, yEndFrac: 0.76,
                clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.008 * S
            });
            arm.upperAttachFrame.add(makeMesh(`upper_rerebrace_${side}`, rereGeo, matChitin));
            rereGeo.dispose();

            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.016 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 45] } : { z: [-45, 10] }
            });
            const pW = 0.135 * S * (0.86 + pauldronsTier * 0.11);
            const pH = 0.145 * S;
            const pGeo = bakeConvexEdgeHighlight(
                makeCurvedPatch(pW, pH, 0.024 * S, 2.8 / Math.max(0.05, pW), 1.5 / Math.max(0.05, pH), { oval: 0.76 }),
                0.14
            );
            const pMesh = markNamedPart(makeMesh(`beetle_pauldron_${side}`, pGeo, matChitin));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const rimGeo = makeRoundedBox(pW * 0.85, 0.016 * S, 0.024 * S, 0.005 * S, 2, 2.2);
            const rimMesh = makeMesh(`pauldron_trim_${side}`, rimGeo, matMetal, false);
            rimMesh.position.set(sgn * (pW * 0.48), -0.014 * S, 0);
            rimMesh.rotation.z = -sgn * 0.42;
            pPivot.add(rimMesh);
            rimGeo.dispose();

            if (pauldronsTier === 3) {
                const lameGeo = makeCurvedPatch(pW * 0.88, pH * 0.65, 0.018 * S, 2.5 / Math.max(0.05, pW), 1.2 / Math.max(0.05, pH), { oval: 0.68 });
                const lameMesh = makeMesh(`pauldron_lame_${side}`, lameGeo, matMetal);
                lameMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.62);
                lameMesh.position.set(sgn * (pW * 0.52), -0.036 * S, 0);
                pPivot.add(lameMesh);
                lameGeo.dispose();

                const spikePts = [
                    [sgn * (pW * 0.38), 0.042 * S, 0],
                    [sgn * (pW * 0.62), 0.095 * S, -0.012 * S],
                    [sgn * (pW * 0.82), 0.132 * S, -0.025 * S]
                ];
                const spikeGeo = makeTaperedTube(spikePts, [0.018 * S, 0.011 * S, 0.003 * S], 8, 8);
                pPivot.add(makeMesh(`pauldron_horn_${side}`, spikeGeo, matHorn));
                spikeGeo.dispose();
            }
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matLeather, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });
    }

    // Skinned Legs, Thigh Cuisses, Knee Poleyns & Armored Greave Boots
    const legLimitScale = roleProfile.limitsScale ? Math.min(0.72, roleProfile.limitsScale) : 0.70;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matUndercoat, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.070 * S, rJoint: 0.058 * S, rEnd: 0.050 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        const upperSpec = {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [Math.round(-40 * legLimitScale), Math.round(40 * legLimitScale)], z: side === 'l' ? [-10, 28] : [-28, 10] }
        };
        registerJoint(leg.upperBone, upperSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const cuisseGeo = makeConformedLimbCuff(leg, {
            segment: 'upper', yStartFrac: 0.16, yEndFrac: 0.78,
            clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.010 * S
        });
        leg.upperAttachFrame.add(makeMesh(`thigh_cuisse_${side}`, cuisseGeo, matChitin));
        cuisseGeo.dispose();

        const poleynGeo = makeCurvedPatch(0.088 * S, 0.092 * S, 0.018 * S, 16 / S, 12 / S, { oval: 0.75 });
        const poleynMesh = makeMesh(`knee_poleyn_${side}`, poleynGeo, matMetal);
        poleynMesh.position.set(0, -0.012 * S, 0.058 * S);
        leg.lowerAttachFrame.add(poleynMesh);
        poleynGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matChitin, sole: matHorn, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    // Standard & Role-Specific Sockets
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.96, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.13 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.64), backAnchorZ - 0.042 * S], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [pelvisW * 0.5 + 0.032 * S, 0.02 * S, -0.02 * S], [0.25, 0, 0], {
        accepts: ['weapon_melee']
    });

    addAutoCollider(animGroup, { name: 'col_beetle_guard_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

    return finalizeAsset({
        id: meta.id, pack: meta.pack, archetype: meta.archetype, rigClass: meta.rigClass,
        pivot: meta.pivot, shading: meta.shading, alignMode: 'bottom-only',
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