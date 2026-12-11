// Asset: myconid_spore_sage | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi bipedal mushroom-folk humanoid with 3-silhouette fungal cap, bioluminescent spore pack, and unified hybrid skeleton.

export const meta = {
    id: 'myconid_spore_sage',
    name: 'Myconid Spore Sage',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'myconid', 'mushroom', 'fantasy', 'mage', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'crimson_amanita', options: ['crimson_amanita', 'biolum_azure', 'amber_chanterelle'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.18, step: 0.06 },
        capStyle: { type: 'select', group: 'structure', default: 'toadstool_dome', options: ['toadstool_dome', 'morel_spire', 'parasol_wide'] },
        pauldronsTier: { type: 'number', group: 'structure', default: 1, min: 1, max: 3, step: 1 },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Amanita Sage', values: { colorway: 'crimson_amanita', accentColor: '', buildWidth: 1.0, capStyle: 'toadstool_dome', pauldronsTier: 1, nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Young Sprout', values: { colorway: 'amber_chanterelle', accentColor: '', buildWidth: 0.88, capStyle: 'toadstool_dome', pauldronsTier: 1, nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Elder Sovereign', values: { colorway: 'crimson_amanita', accentColor: '', buildWidth: 1.18, capStyle: 'parasol_wide', pauldronsTier: 3, nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Abyssal Biolum', values: { colorway: 'biolum_azure', accentColor: '#00E5FF', buildWidth: 1.0, capStyle: 'morel_spire', pauldronsTier: 2, nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Canopy Wanderer', values: { colorway: 'amber_chanterelle', accentColor: '#FF9E2C', buildWidth: 0.94, capStyle: 'parasol_wide', pauldronsTier: 2, nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['mycelium_spore_staff', 'glowing_toadstool_cluster', 'fungal_grotto_lantern', 'ancient_myconid_shrine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeSmoothBlob,
        makeCurvedPatch, bakeConvexEdgeHighlight, makeVinylHead, mountPivotAtLocal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['crimson_amanita', 'biolum_azure', 'amber_chanterelle'], 'crimson_amanita');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.18, 1.0);
    const capStyle = pick(options.capStyle, ['toadstool_dome', 'morel_spire', 'parasol_wide'], 'toadstool_dome');
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 1);
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, capStyle, pauldronsTier, nightMode, scale: S });

    const PALETTES = {
        crimson_amanita: { cap: '#C93B4B', gills: '#F5E9D3', skin: '#EFE0C6', tunic: '#3B6E4C', bark: '#5A3A22', gourd: '#8C6239', metal: '#D4A24C', spore: '#FF9E2C' },
        biolum_azure: { cap: '#2B4C8C', gills: '#D8E8F5', skin: '#DCE6EE', tunic: '#2D4F5E', bark: '#353C4A', gourd: '#4A5D6E', metal: '#9EB0C2', spore: '#00E5FF' },
        amber_chanterelle: { cap: '#D4822A', gills: '#F7E7C4', skin: '#F2DFC0', tunic: '#4F6B3A', bark: '#634125', gourd: '#9C6B3F', metal: '#E0B24C', spore: '#7CFF6B' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.crimson_amanita;
    const sporeHex = resolveHex(accentColor, pal.spore);

    const capRadiusVal = capStyle === 'parasol_wide' ? 0.40 * S : (capStyle === 'morel_spire' ? 0.25 * S : 0.34 * S);
    const capHeightVal = capStyle === 'morel_spire' ? 0.34 * S : (capStyle === 'parasol_wide' ? 0.17 * S : 0.24 * S);

    const L = strictLayout({
        S, headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        capY: 0.30 * S, rCap: capRadiusVal, capH: capHeightVal,
        torsoH: 0.44 * S, torsoW: 0.34 * S * buildWidth, torsoD: 0.24 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.044 * S
    });

    const matSkin = makeMat('mat_myc_skin', 'organic_skin', { color: pal.skin, roughness: 0.46, metalness: 0.02 });
    const matCap = makeMat('mat_myc_cap', 'primary_surface', { color: pal.cap, roughness: 0.42, metalness: 0.04, aoBottom: 0.72 });
    const matGills = makeMat('mat_myc_gills', 'secondary_trim', { color: pal.gills, roughness: 0.76, metalness: 0.02, microKind: 'cloth_fold' });
    const matTunic = makeMat('mat_myc_tunic', 'cloth_accent', { color: pal.tunic, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold' });
    const matBark = makeMat('mat_myc_bark', 'wood_natural', { color: pal.bark, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matGourd = makeMat('mat_myc_gourd', 'wood_natural', { color: pal.gourd, roughness: 0.78, metalness: 0.02, microKind: 'woven_basket' });
    const matMetal = makeMat('mat_myc_metal', 'metal_hardware', { color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.88, hdrClearcoat: 0.3 });
    const matBlush = makeMat('mat_myc_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.48, metalness: 0.0 });
    const matSpore = makeMat('mat_myc_spore', 'emissive_core', {
        color: sporeHex, roughness: 0.14, metalness: 0.08,
        emissive: sporeHex, emissiveIntensity: nightMode ? 1.4 : 0.28,
        dayEmissive: sporeHex, dayEmissiveIntensity: 0.28,
        nightEmissive: sporeHex, nightEmissiveIntensity: 1.4, nightUseAccent: true
    });

    const matCrest = makeCanvasDecal('mat_myc_crest', (ctx, w, h) => {
        ctx.fillStyle = '#3A2818';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = sporeHex;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.44, w * 0.22, Math.PI, 0, false);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#F5E9D3';
        ctx.fillRect(w * 0.43, h * 0.45, w * 0.14, h * 0.26);
        for (const [cx, cy, rr] of [[0.42, 0.34, 0.035], [0.56, 0.32, 0.04], [0.50, 0.24, 0.028]]) {
            ctx.beginPath();
            ctx.arc(w * cx, h * cy, w * rr, 0, Math.PI * 2);
            ctx.fill();
        }
    }, { size: 256, clipCircle: true, roughness: 0.38, metalness: 0.25 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.crimson_amanita;
        const g = rHex(applied.accentColor, p.spore);
        if (matByName.mat_myc_cap) matByName.mat_myc_cap.color.set(p.cap);
        if (matByName.mat_myc_gills) matByName.mat_myc_gills.color.set(p.gills);
        if (matByName.mat_myc_skin) matByName.mat_myc_skin.color.set(p.skin);
        if (matByName.mat_myc_tunic) matByName.mat_myc_tunic.color.set(p.tunic);
        if (matByName.mat_myc_bark) matByName.mat_myc_bark.color.set(p.bark);
        if (matByName.mat_myc_gourd) matByName.mat_myc_gourd.color.set(p.gourd);
        if (matByName.mat_myc_metal) matByName.mat_myc_metal.color.set(p.metal);
        if (matByName.mat_myc_spore) {
            matByName.mat_myc_spore.color.set(g);
            setDayEmissive(matByName.mat_myc_spore, g, 0.28);
            setNightEmissive(matByName.mat_myc_spore, g, 1.4);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matBark);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('myconid_stalk_torso', torsoSpec.makeTorsoGeo(), matSkin));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.92, { clearance: 0.014 * S, thickness: 0.016 * S, hemFlare: 0.026 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('myconid_moss_tunic', tunicGeo, matTunic)));
    tunicGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.065 * S, 0.145 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(makeMesh('myconid_root_belt', beltGeo, matBark));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.105 * S, 0, 0.002 * S);
    const buckleFrame = makeMesh('belt_buckle_frame', makeRoundedBox(0.068 * S, 0.056 * S, 0.022 * S, 0.010 * S, 2, 2.5), matMetal);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    const buckleGem = makeMesh('belt_spore_gem', makeSmoothBlob(0.018 * S, { wSeg: 10, hSeg: 8, amp: 0.04, scaleZ: 0.65 }), matSpore, false);
    buckleGem.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.012 * S);
    trunk.torsoPivot.add(buckleGem);

    const bandolierGeo = makeTorsoConformedStrap(
        torsoSpec,
        [-L.shoulderHalfW * 0.58, L.torsoH * 0.91, 0.02 * S],
        [L.torsoW * 0.48, 0.11 * S, 0.03 * S],
        { mode: 'cross_chest', clearance: 0.024 * S, strapWidth: 0.036 * S, strapThick: 0.012 * S, inBackMountSpace: false }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('myconid_bandolier', bandolierGeo, matBark)));
    bandolierGeo.dispose();

    const chestBadgePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.005 * S);
    const badgeGeo = makeRoundedBox(0.088 * S, 0.088 * S, 0.020 * S, 0.014 * S, 2, 2.5);
    const chestBadge = makeMesh('chest_medallion_base', badgeGeo, matMetal);
    chestBadge.position.set(chestBadgePos[0], trunk.toUpperTorsoY(chestBadgePos[1]), chestBadgePos[2]);
    trunk.upperTorsoHost.add(chestBadge);
    badgeGeo.dispose();
    mountSurfaceDecal('myconid_crest_decal', chestBadge, matCrest, [0.072 * S, 0.072 * S], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: trunk.upperTorsoHost
    });

    const pouchAnchor = torsoSpec.evalOuterSurfaceAt(0.095 * S, Math.PI * 0.42, 0.012 * S);
    const pouchBody = markNamedPart(makeMesh('spore_pouch_l', makeRoundedBox(0.078 * S, 0.092 * S, 0.058 * S, 0.018 * S, 2, 2.4), matBark));
    pouchBody.position.set(pouchAnchor[0], pouchAnchor[1] - 0.02 * S, pouchAnchor[2]);
    pouchBody.rotation.y = Math.PI * 0.38;
    trunk.torsoPivot.add(pouchBody);
    const pouchFlap = makeMesh('spore_pouch_flap', makeRoundedBox(0.084 * S, 0.034 * S, 0.064 * S, 0.010 * S, 2, 2.4), matGourd);
    pouchFlap.position.set(pouchAnchor[0], pouchAnchor[1] + 0.022 * S, pouchAnchor[2]);
    pouchFlap.rotation.y = Math.PI * 0.38;
    trunk.torsoPivot.add(pouchFlap);
    const pouchClasp = makeMesh('spore_pouch_clasp', makeRoundedBox(0.022 * S, 0.026 * S, 0.016 * S, 0.005 * S, 2, 2.4), matMetal);
    pouchClasp.position.set(pouchAnchor[0] + 0.028 * S, pouchAnchor[1] + 0.004 * S, pouchAnchor[2] + 0.012 * S);
    pouchClasp.rotation.y = Math.PI * 0.38;
    trunk.torsoPivot.add(pouchClasp);

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0, 0], [0.064 * S, 0], [0.118 * S, 0.012 * S], [0.132 * S, 0.030 * S],
        [0.105 * S, 0.044 * S], [0.068 * S, 0.042 * S], [0, 0.042 * S]
    ], 18);
    const gillCollar = markNamedPart(makeMesh('myconid_gill_collar', collarGeo, matGills));
    gillCollar.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.025 * S), 0);
    trunk.upperTorsoHost.add(gillCollar);
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('myconid_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.068 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: sporeHex, highlightStyle: 'anime_dual', showLash: true, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });
        const blush = makeMesh(`cheek_blush_${sgn > 0 ? 'l' : 'r'}`, makeSmoothBlob(0.024 * S, { wSeg: 8, hSeg: 6, amp: 0.03, scaleX: 1.35, scaleY: 0.72, scaleZ: 0.35 }), matBlush, false);
        snapToSurface(blush, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.004 * S });
    }
    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle
    });

    const capGroup = makeGroup('myconid_cap_assembly');
    capGroup.position.set(0, L.capY, -0.012 * S);
    capGroup.rotation.set(-0.08, 0, 0.055);
    trunk.headPivot.add(capGroup);

    let capProfile = [];
    if (capStyle === 'morel_spire') {
        capProfile = [
            [0, -0.02 * S], [L.rCap * 0.72, -0.01 * S], [L.rCap * 1.0, 0.03 * S],
            [L.rCap * 0.88, 0.11 * S], [L.rCap * 0.68, 0.20 * S],
            [L.rCap * 0.38, 0.28 * S], [L.rCap * 0.12, L.capH], [0, L.capH]
        ];
    } else if (capStyle === 'parasol_wide') {
        capProfile = [
            [0, -0.02 * S], [L.rCap * 0.86, 0.0], [L.rCap * 1.02, 0.025 * S],
            [L.rCap * 0.94, 0.075 * S], [L.rCap * 0.64, 0.13 * S],
            [L.rCap * 0.28, L.capH * 0.95], [0, L.capH]
        ];
    } else {
        capProfile = [
            [0, -0.02 * S], [L.rCap * 0.80, -0.005 * S], [L.rCap * 1.0, 0.035 * S],
            [L.rCap * 0.95, 0.11 * S], [L.rCap * 0.74, 0.18 * S],
            [L.rCap * 0.40, L.capH * 0.94], [0, L.capH]
        ];
    }
    const capGeo = makeLatheProfile(capProfile, 24);
    const capMesh = markNamedPart(makeMesh('myconid_cap_crown', capGeo, matCap));
    capGroup.add(capMesh);
    capGeo.dispose();

    const gillDiscGeo = makeLatheProfile([
        [0, -0.025 * S], [L.rCap * 0.78, -0.015 * S], [L.rCap * 0.92, 0.012 * S],
        [L.rCap * 0.75, 0.022 * S], [0, 0.018 * S]
    ], 20);
    capGroup.add(makeMesh('myconid_cap_gills', gillDiscGeo, matGills));
    gillDiscGeo.dispose();

    if (capStyle === 'morel_spire') {
        for (let i = 0; i < 3; i++) {
            const frac = 0.26 + i * 0.24;
            const rBand = L.rCap * (0.90 - i * 0.22);
            const bandGeo = makeLatheProfile([
                [0, 0], [rBand, 0], [rBand + 0.018 * S, 0.016 * S], [rBand, 0.032 * S], [0, 0.032 * S]
            ], 18);
            const band = makeMesh(`morel_ridge_${i + 1}`, bandGeo, i === 2 ? matSpore : matGills, i !== 2);
            band.position.y = L.capH * frac;
            capGroup.add(band);
            bandGeo.dispose();
        }
    } else if (capStyle === 'parasol_wide') {
        for (let i = 0; i < 8; i++) {
            const ang = (i / 8) * Math.PI * 2 + 0.2;
            const rDrop = L.rCap * 0.92;
            const droplet = makeMesh(`parasol_spore_bead_${i + 1}`, makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0.04, scaleY: 1.45 }), matSpore, false);
            droplet.position.set(Math.sin(ang) * rDrop, -0.014 * S, Math.cos(ang) * rDrop);
            capGroup.add(droplet);
        }
    }

    const spotCoords = [
        [0.0, 0.92, 0.08, 0.042], [0.58, 0.66, 0.42, 0.038], [-0.62, 0.58, 0.36, 0.034],
        [0.32, 0.70, -0.58, 0.036], [-0.46, 0.62, -0.52, 0.040], [0.78, 0.36, -0.10, 0.030],
        [-0.76, 0.40, -0.14, 0.028]
    ];
    for (let i = 0; i < spotCoords.length; i++) {
        const [nx, ny, nz, rSpotFrac] = spotCoords[i];
        const spot = makeMesh(`cap_spot_${i + 1}`, makeSmoothBlob(rSpotFrac * S, { wSeg: 10, hSeg: 8, amp: 0.05, scaleY: 0.48 }), matGills, false);
        const radialScale = capStyle === 'morel_spire' ? 0.72 : 0.86;
        spot.position.set(nx * L.rCap * radialScale, ny * L.capH * 0.96, nz * L.rCap * radialScale);
        spot.lookAt(spot.position.x * 2, spot.position.y + L.capH * 0.9, spot.position.z * 2);
        capGroup.add(spot);
    }

    const sproutGroup = makeGroup('cap_baby_sprout');
    sproutGroup.position.set(L.rCap * 0.66, L.capH * 0.46, 0.14 * S);
    sproutGroup.rotation.set(0.18, 0.12, -0.48);
    const sproutStalk = makeMesh('baby_sprout_stalk', new THREE.CylinderGeometry(0.016 * S, 0.022 * S, 0.068 * S, 8), matSkin);
    sproutStalk.position.y = 0.025 * S;
    sproutGroup.add(sproutStalk);
    const sproutCapGeo = makeLatheProfile([[0, 0], [0.056 * S, 0.008 * S], [0.048 * S, 0.038 * S], [0, 0.058 * S]], 14);
    const sproutCap = makeMesh('baby_sprout_cap', sproutCapGeo, matCap);
    sproutCap.position.y = 0.050 * S;
    sproutGroup.add(sproutCap);
    sproutCapGeo.dispose();
    capGroup.add(sproutGroup);

    const packGroup = makeGroup('myconid_spore_pack');
    packGroup.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.56), -(L.torsoD * 0.5 + 0.065 * S));
    trunk.upperTorsoHost.add(packGroup);

    const gourdGeo = makeLatheProfile([
        [0, -0.11 * S], [0.072 * S, -0.10 * S], [0.108 * S, -0.04 * S],
        [0.098 * S, 0.05 * S], [0.068 * S, 0.11 * S], [0.078 * S, 0.135 * S], [0, 0.14 * S]
    ], 18);
    packGroup.add(markNamedPart(makeMesh('spore_gourd_body', gourdGeo, matGourd)));
    gourdGeo.dispose();

    const packCapGeo = makeLatheProfile([[0, 0], [0.092 * S, 0.012 * S], [0.074 * S, 0.048 * S], [0, 0.065 * S]], 16);
    const packCap = makeMesh('spore_gourd_lid', packCapGeo, matCap);
    packCap.position.set(0, 0.128 * S, 0);
    packGroup.add(packCap);
    packCapGeo.dispose();

    for (const sgn of [-1, 1]) {
        const vialGeo = makeLatheProfile([[0, 0], [0.024 * S, 0.006 * S], [0.026 * S, 0.072 * S], [0.016 * S, 0.088 * S], [0, 0.090 * S]], 12);
        const vial = makeMesh(`spore_vial_${sgn > 0 ? 'l' : 'r'}`, vialGeo, matSpore, false);
        vial.position.set(sgn * 0.098 * S, -0.035 * S, -0.012 * S);
        vial.rotation.z = -sgn * 0.14;
        packGroup.add(vial);
        vialGeo.dispose();
        const strap = makeMesh(`pack_band_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.215 * S, 0.024 * S, 0.195 * S, 0.006 * S, 2, 2.4), matBark);
        strap.position.set(0, sgn * 0.052 * S, 0.005 * S);
        packGroup.add(strap);
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);
        const cuffGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(makeMesh(`bark_bracer_${side}`, cuffGeo, matBark));
        cuffGeo.dispose();
        const rivet = makeMesh(`bracer_stud_${side}`, makeSmoothBlob(0.011 * S, { wSeg: 8, hSeg: 6, amp: 0.02 }), matMetal, false);
        rivet.position.set(sgn * 0.054 * S, -L.lowerArmLen * 0.55, 0.018 * S);
        arm.lowerAttachFrame.add(rivet);

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [sgn * (L.shoulderHalfW - 0.015 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 40] } : { z: [-40, 10] }
            });
            const pW = 0.13 * S * (0.88 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.14 * S, 0.024 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.14 * S), { oval: 0.78 }), 0.10);
            const pMesh = markNamedPart(makeMesh(`shelf_pauldron_${side}`, pGeo, matCap));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.38);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier >= 3) {
                const subGeo = makeCurvedPatch(pW * 0.76, 0.10 * S, 0.018 * S, 2.4 / Math.max(0.05, pW), 1.3 / Math.max(0.05, 0.10 * S), { oval: 0.80 });
                const subMesh = makeMesh(`shelf_pauldron_tier_${side}`, subGeo, matGills);
                subMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.46);
                subMesh.position.set(sgn * (pW * 0.44), -0.012 * S, 0.008 * S);
                pPivot.add(subMesh);
                subGeo.dispose();
                const node = makeMesh(`pauldron_spore_${side}`, makeSmoothBlob(0.016 * S, { wSeg: 8, hSeg: 6, amp: 0.04 }), matSpore, false);
                node.position.set(sgn * (pW * 0.52), 0.034 * S, 0.012 * S);
                pPivot.add(node);
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matSkin, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);
        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matBark, sole: matTunic, hardware: matMetal }, { leg, soleH: L.soleH, scale: S });
    }

    addSocket('head_top', trunk.headPivot, [0, L.capY + L.capH, -0.012 * S], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.18 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -(L.torsoD * 0.52 + 0.14 * S)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.torsoW * 0.54, 0.08 * S, 0.04 * S], [0, Math.PI * 0.4, 0], {
        accepts: ['pickup', 'tome']
    });
    addAutoCollider(animGroup, { name: 'col_myconid_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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