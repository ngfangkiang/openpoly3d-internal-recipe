// Asset: artificer | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-chibi Arcane Artificer with brass goggles/helm, chest gauge, bandolier vials & dorsal aether pack.
export const meta = {
    id: 'artificer',
    name: 'Arcane Artificer',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.5, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'artificer', 'steampunk', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'brass_guild', options: ['brass_guild', 'cobalt_aether', 'crimson_forge'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.04, min: 0.9, max: 1.2, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'goggles_brow', options: ['goggles_brow', 'visor_helm', 'workshop_cap'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Guild Artificer', values: { colorway: 'brass_guild', accentColor: '', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'goggles_brow', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Apprentice Tinker', values: { colorway: 'brass_guild', accentColor: '', buildWidth: 0.9, pauldronsTier: 1, headgearStyle: 'workshop_cap', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Master Forgesmith', values: { colorway: 'cobalt_aether', accentColor: '', buildWidth: 1.2, pauldronsTier: 3, headgearStyle: 'visor_helm', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Aether Overcharge', values: { colorway: 'cobalt_aether', accentColor: '#00E5FF', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'visor_helm', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Crimson Alchemist', values: { colorway: 'crimson_forge', accentColor: '#FF9E2C', buildWidth: 0.96, pauldronsTier: 3, headgearStyle: 'goggles_brow', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['aether_wrench_hammer', 'clockwork_familiar_owl', 'alchemist_workbench', 'brass_aether_lantern'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeLatheProfile, makeTaperedTube, makeCurvedPatch,
        makeFaceted, bakeConvexEdgeHighlight, makeVinylHead, makeHelmetShell, makeHelmetVisor,
        evalVinylHeadPoint, mountPivotAtLocal, makeCanvasDecal, mountSurfaceDecal,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap, buildStylizedEye,
        buildHumanoidFacialFeatures, buildStylizedHairstyle, makeSkinnedLimb,
        makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        snapToSurface, registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['brass_guild', 'cobalt_aether', 'crimson_forge'], 'brass_guild');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.9, 1.2, 1.04);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['goggles_brow', 'visor_helm', 'workshop_cap'], 'goggles_brow');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        brass_guild: { coat: '#3E5C76', leather: '#5E3B24', brass: '#D4A24C', iron: '#3A414A', skin: '#F4C6A8', hair: '#3B2820', aether: '#00E5FF' },
        cobalt_aether: { coat: '#2B4C8C', leather: '#3F2D22', brass: '#C8B078', iron: '#2F3640', skin: '#F2C1A0', hair: '#262A34', aether: '#4DF3FF' },
        crimson_forge: { coat: '#8E353E', leather: '#4D2E1E', brass: '#E2AD48', iron: '#35383E', skin: '#F0BE9C', hair: '#3D241C', aether: '#FF9E2C' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.brass_guild;
    const aetherHex = resolveHex(accentColor, pal.aether);

    const L = strictLayout({
        S,
        headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.34 * S * buildWidth, torsoD: 0.24 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.455 * S,
        shoulderLocalY: 0.37 * S, shoulderHalfW: 0.198 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.044 * S,
        packW: 0.24 * S * Math.min(1.12, buildWidth), packH: 0.26 * S, packD: 0.12 * S
    });

    const matSkin = makeMat('mat_art_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matCoat = makeMat('mat_art_coat', 'cloth_accent', { color: pal.coat, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_art_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matBrass = makeMat('mat_art_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.35 });
    const matIron = makeMat('mat_art_iron', 'primary_surface', { color: pal.iron, roughness: 0.36, metalness: 0.52, hdrMetalness: 0.84 });
    const matHair = makeMat('mat_art_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matBlush = makeMat('mat_art_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.52, metalness: 0.0 });
    const matGlass = makeMat('mat_art_glass', 'glass_clear', {
        color: '#9BE3FF', roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.42, depthWrite: false, side: THREE.FrontSide
    });
    const matAether = makeMat('mat_art_aether', 'emissive_core', {
        color: aetherHex, roughness: 0.12, metalness: 0.10,
        emissive: aetherHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: aetherHex, dayEmissiveIntensity: 0.30,
        nightEmissive: aetherHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matGaugeDecal = makeCanvasDecal('mat_art_gauge', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#3A414A';
        ctx.lineWidth = w * 0.03;
        for (let i = 0; i < 9; i++) {
            const a = (-Math.PI * 0.75) + (i / 8) * (Math.PI * 1.5);
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * rad * 0.72, cy + Math.sin(a) * rad * 0.72);
            ctx.lineTo(cx + Math.cos(a) * rad * 0.90, cy + Math.sin(a) * rad * 0.90);
            ctx.stroke();
        }
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = w * 0.04;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + rad * 0.58, cy - rad * 0.42);
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.16, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#3A414A';
        ctx.font = `bold ${Math.round(w * 0.13)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('BAR', cx, cy + rad * 0.52, w * 0.48);
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.25, metalness: 0.05,
        dayEmissive: aetherHex, dayEmissiveIntensity: 0.06,
        nightEmissive: aetherHex, nightEmissiveIntensity: 0.45, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.brass_guild;
        const ae = rHex(applied.accentColor, p.aether);
        if (matByName.mat_art_coat) matByName.mat_art_coat.color.set(p.coat);
        if (matByName.mat_art_leather) matByName.mat_art_leather.color.set(p.leather);
        if (matByName.mat_art_brass) matByName.mat_art_brass.color.set(p.brass);
        if (matByName.mat_art_iron) matByName.mat_art_iron.color.set(p.iron);
        if (matByName.mat_art_hair) matByName.mat_art_hair.color.set(p.hair);
        if (matByName.mat_art_aether) {
            matByName.mat_art_aether.color.set(ae);
            setDayEmissive(matByName.mat_art_aether, ae, 0.30);
            setNightEmissive(matByName.mat_art_aether, ae, 1.45);
        }
        if (matByName.mat_art_gauge) {
            setDayEmissive(matByName.mat_art_gauge, ae, 0.06);
            setNightEmissive(matByName.mat_art_gauge, ae, 0.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('artificer_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    const coatGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 28, lapelFlare: 0.014 * S, hemFlare: 0.024 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('artificer_coat', coatGeo, matCoat)));
    coatGeo.dispose();

    const harnessGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.50, L.torsoH * 0.90, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.015 * S
    });
    const harnessMesh = markNamedPart(makeMesh('artificer_chest_harness', harnessGeo, matLeather));
    harnessMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(harnessMesh);
    harnessGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(makeMesh('artificer_belt', beltGeo, matLeather));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const buckleGeo = makeRoundedBox(0.062 * S, 0.052 * S, 0.024 * S, 0.008 * S, 2, 2.5);
    const buckleMesh = makeMesh('belt_buckle', buckleGeo, matBrass, false);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const buckleCoreGeo = makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0));
    const buckleCore = makeMesh('belt_buckle_core', buckleCoreGeo, matAether, false);
    buckleCore.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.011 * S);
    trunk.torsoPivot.add(buckleCore);
    buckleCoreGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, Math.PI * 0.44, 0.018 * S);
    const pouchGeo = makeRoundedBox(0.072 * S, 0.088 * S, 0.056 * S, 0.014 * S, 2, 2.3);
    const pouchMesh = markNamedPart(makeMesh('hip_tool_pouch_l', pouchGeo, matLeather));
    pouchMesh.position.set(pouchPos[0], pouchPos[1] - 0.01 * S, pouchPos[2]);
    pouchMesh.rotation.set(0, Math.PI * 0.42, 0.08);
    trunk.torsoPivot.add(pouchMesh);
    pouchGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.026 * S, 0.022 * S, 0.018 * S, 0.005 * S, 2, 2.4);
    const pouchClasp = makeMesh('hip_tool_pouch_clasp', pouchClaspGeo, matBrass, false);
    pouchClasp.position.set(pouchPos[0] + 0.028 * S, pouchPos[1] + 0.008 * S, pouchPos[2] + 0.004 * S);
    trunk.torsoPivot.add(pouchClasp);
    pouchClaspGeo.dispose();

    const gaugePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0.0, 0.008 * S);
    const rGauge = 0.036 * S;
    const gaugeBezelGeo = makeLatheProfile([
        [0, -0.010 * S], [rGauge * 1.06, -0.010 * S], [rGauge * 1.12, 0.004 * S],
        [rGauge * 1.0, 0.014 * S], [rGauge * 0.86, 0.012 * S], [0, 0.012 * S]
    ], 16);
    gaugeBezelGeo.rotateX(Math.PI * 0.5);
    const gaugeBezel = markNamedPart(makeMesh('chest_aether_gauge', gaugeBezelGeo, matBrass));
    gaugeBezel.position.set(gaugePos[0], trunk.toUpperTorsoY(gaugePos[1]), gaugePos[2]);
    trunk.upperTorsoHost.add(gaugeBezel);
    gaugeBezelGeo.dispose();
    mountSurfaceDecal('chest_gauge_dial', gaugeBezel, matGaugeDecal, [rGauge * 1.62, rGauge * 1.62], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045
    });

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, 0.56, 0.010 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -0.78, 0.010 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.014 * S, strapWidth: 0.036 * S, strapThick: 0.010 * S, inBackMountSpace: false
    });
    const bandolierMesh = markNamedPart(makeMesh('artificer_bandolier', bandolierGeo, matLeather));
    trunk.torsoPivot.add(bandolierMesh);
    bandolierGeo.dispose();

    const rVial = 0.013 * S;
    for (const [idx, u] of [0.34, 0.58].entries()) {
        const vY = L.torsoH * (0.86 - u * 0.62);
        const vAng = 0.52 - u * 1.18;
        const vPos = torsoSpec.evalOuterSurfaceAt(vY, vAng, 0.024 * S);
        const vGroup = new THREE.Group();
        vGroup.name = `aether_vial_${idx + 1}`;
        vGroup.position.set(vPos[0], vPos[1], vPos[2]);
        vGroup.rotation.set(0.12, vAng * 0.6, -0.52);
        const vialCoreGeo = new THREE.CylinderGeometry(rVial * 0.72, rVial * 0.72, 0.044 * S, 10);
        vGroup.add(makeMesh(`vial_liquid_${idx + 1}`, vialCoreGeo, matAether, false));
        vialCoreGeo.dispose();
        const vialCapGeo = makeLatheProfile([[0, -0.008 * S], [rVial, -0.008 * S], [rVial, 0.008 * S], [0, 0.008 * S]], 10);
        const capTop = makeMesh(`vial_cap_top_${idx + 1}`, vialCapGeo, matBrass, false);
        capTop.position.y = 0.025 * S;
        vGroup.add(capTop);
        const capBot = makeMesh(`vial_cap_bot_${idx + 1}`, vialCapGeo, matBrass, false);
        capBot.position.y = -0.025 * S;
        vGroup.add(capBot);
        vialCapGeo.dispose();
        trunk.torsoPivot.add(vGroup);
    }

    const collarGeo = makeLatheProfile([
        [0, 0], [0.068 * S, 0], [0.088 * S, 0.015 * S], [0.082 * S, 0.048 * S], [0.064 * S, 0.052 * S], [0, 0.052 * S]
    ], 16);
    const collarMesh = makeMesh('artificer_collar', collarGeo, matCoat);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.022 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const neckGeo = new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.115 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.018 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const headMesh = markNamedPart(makeMesh('artificer_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: aetherHex, highlightStyle: 'anime_dual', showLash: true, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });
        const blushGeo = new THREE.SphereGeometry(0.020 * S, 10, 8);
        blushGeo.scale(1.3, 0.72, 0.45);
        const blush = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blush, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.005 * S
        });
        blushGeo.dispose();
    }
    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle
    });

    if (headgearStyle === 'goggles_brow') {
        const hair = buildStylizedHairstyle(L.headH, 'spiky_hero', matHair, { hasAhoge: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const gogglePts = [];
        for (let i = 0; i <= 16; i++) {
            const az = -180 + (i / 16) * 360;
            const pt = evalVinylHeadPoint(L.headH, az, 26, 0.018 * S);
            gogglePts.push([pt[0], pt[1] + L.headH * 0.46, pt[2]]);
        }
        const strapGeo = makeTaperedTube(gogglePts, 0.014 * S, 24, 8, { profile: 'strap', aspect: 0.45, closed: true });
        trunk.headPivot.add(makeMesh('goggle_strap', strapGeo, matLeather));
        strapGeo.dispose();

        const rLens = 0.044 * S;
        for (const sgn of [-1, 1]) {
            const gPos = evalVinylHeadPoint(L.headH, sgn * 21, 27, 0.022 * S);
            const lensRimGeo = makeLatheProfile([
                [0, -0.014 * S], [rLens * 1.12, -0.014 * S], [rLens * 1.18, 0.008 * S],
                [rLens * 1.02, 0.024 * S], [rLens * 0.84, 0.022 * S], [0, 0.014 * S]
            ], 16);
            lensRimGeo.rotateX(Math.PI * 0.5);
            const lensRim = markNamedPart(makeMesh(`goggle_rim_${sgn > 0 ? 'l' : 'r'}`, lensRimGeo, matBrass));
            lensRim.position.set(gPos[0], gPos[1] + L.headH * 0.46, gPos[2]);
            lensRim.rotation.set(-0.36, sgn * 0.32, 0);
            trunk.headPivot.add(lensRim);
            lensRimGeo.dispose();

            const glassGeo = new THREE.SphereGeometry(rLens * 0.86, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.52);
            glassGeo.rotateX(Math.PI * 0.5);
            const glassMesh = makeMesh(`goggle_glass_${sgn > 0 ? 'l' : 'r'}`, glassGeo, matGlass, false);
            glassMesh.position.set(0, 0, 0.010 * S);
            lensRim.add(glassMesh);
            glassGeo.dispose();

            if (sgn > 0) {
                const dialGeo = new THREE.CylinderGeometry(0.014 * S, 0.016 * S, 0.022 * S, 10);
                dialGeo.rotateZ(Math.PI * 0.5);
                const dial = makeMesh('goggle_focus_dial', dialGeo, matBrass, false);
                dial.position.set(rLens * 1.12, 0.004 * S, 0.004 * S);
                lensRim.add(dial);
                dialGeo.dispose();
            }
        }
        const bridgePos = evalVinylHeadPoint(L.headH, 0, 27, 0.024 * S);
        const bridgeGeo = makeRoundedBox(0.054 * S, 0.020 * S, 0.022 * S, 0.006 * S, 2, 2.3);
        const bridge = makeMesh('goggle_bridge', bridgeGeo, matLeather, false);
        bridge.position.set(bridgePos[0], bridgePos[1] + L.headH * 0.46, bridgePos[2]);
        bridge.rotation.x = -0.36;
        trunk.headPivot.add(bridge);
        bridgeGeo.dispose();
    } else if (headgearStyle === 'visor_helm') {
        const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const helmCfg = {
            style: 'combat_helm', expand: 1.09, wallThick: 0.018 * S,
            faceOpenHalfWDeg: 56, faceTopElevDeg: 24, faceBotElevDeg: -26, crownRidge: 0.016 * S
        };
        const helmGeo = makeHelmetShell(L.headH, helmCfg);
        const helmMesh = markNamedPart(makeMesh('artificer_helm', helmGeo, matBrass));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const visorGeo = makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'combat_goggle' });
        const visorMesh = markNamedPart(makeMesh('artificer_helm_visor', visorGeo, matGlass, false));
        visorMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(visorMesh);
        visorGeo.dispose();
    } else {
        const hair = buildStylizedHairstyle(L.headH, 'knight_parted', matHair, { underHelmet: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const capGeo = makeHelmetShell(L.headH, {
            style: 'hard_hat', expand: 1.08, wallThick: 0.016 * S, brimWidth: 0.048 * S, crownRidge: 0.012 * S
        });
        const capMesh = markNamedPart(makeMesh('artificer_workshop_cap', capGeo, matLeather));
        capMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(capMesh);
        capGeo.dispose();

        const badgePos = evalVinylHeadPoint(L.headH, 0, 44, 0.030 * S);
        const badgeGeo = makeRoundedBox(0.046 * S, 0.046 * S, 0.016 * S, 0.008 * S, 2, 2.4);
        const badge = makeMesh('cap_guild_badge', badgeGeo, matBrass, false);
        badge.position.set(badgePos[0], badgePos[1] + L.headH * 0.46, badgePos[2]);
        badge.rotation.x = -0.58;
        trunk.headPivot.add(badge);
        badgeGeo.dispose();
    }

    const packBackZ = -(L.torsoD * 0.5 + L.packD * 0.44);
    const packY = trunk.toUpperTorsoY(L.torsoH * 0.56);
    const packHousingGeo = makeRoundedBox(L.packW, L.packH, L.packD, 0.024 * S, 2, 2.3);
    const packHousing = markNamedPart(makeMesh('aether_pack_housing', packHousingGeo, matIron));
    packHousing.position.set(0, packY, packBackZ);
    trunk.upperTorsoHost.add(packHousing);
    packHousingGeo.dispose();

    const packTrimGeo = makeRoundedBox(L.packW + 0.016 * S, 0.032 * S, L.packD + 0.014 * S, 0.008 * S, 2, 2.4);
    const packTrimTop = makeMesh('aether_pack_trim_top', packTrimGeo, matBrass);
    packTrimTop.position.set(0, packY + L.packH * 0.34, packBackZ);
    trunk.upperTorsoHost.add(packTrimTop);
    const packTrimBot = makeMesh('aether_pack_trim_bot', packTrimGeo, matBrass);
    packTrimBot.position.set(0, packY - L.packH * 0.34, packBackZ);
    trunk.upperTorsoHost.add(packTrimBot);
    packTrimGeo.dispose();

    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [0, packY, packBackZ - L.packD * 0.52], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { spinRpm: 18, spinAxis: 'y' }
    });
    const rCore = 0.036 * S;
    const coreGeo = makeFaceted(new THREE.OctahedronGeometry(rCore, 0));
    coreGeo.scale(0.85, 1.45, 0.85);
    corePivot.add(markNamedPart(makeMesh('aether_core_crystal', coreGeo, matAether, false)));
    coreGeo.dispose();

    const coreRingGeo = new THREE.TorusGeometry(rCore * 1.15, 0.008 * S, 8, 18);
    coreRingGeo.rotateX(Math.PI * 0.5);
    for (const dy of [-0.045 * S, 0.045 * S]) {
        const ring = makeMesh(`core_ring_${dy > 0 ? 'top' : 'bot'}`, coreRingGeo, matBrass, false);
        ring.position.set(0, packY + dy, packBackZ - L.packD * 0.52);
        trunk.upperTorsoHost.add(ring);
    }
    coreRingGeo.dispose();

    const rCan = 0.034 * S;
    const canGeo = makeLatheProfile([
        [0, -0.095 * S], [rCan, -0.095 * S], [rCan * 1.06, -0.065 * S],
        [rCan * 1.06, 0.065 * S], [rCan * 0.88, 0.095 * S], [0, 0.105 * S]
    ], 14);
    for (const sgn of [-1, 1]) {
        const can = makeMesh(`aether_canister_${sgn > 0 ? 'l' : 'r'}`, canGeo, matBrass);
        can.position.set(sgn * (L.packW * 0.44), packY, packBackZ - L.packD * 0.18);
        trunk.upperTorsoHost.add(can);

        const pipePts = [
            [sgn * (L.packW * 0.44), packY + 0.095 * S, packBackZ - L.packD * 0.18],
            [sgn * (L.packW * 0.34), packY + 0.145 * S, packBackZ - L.packD * 0.08],
            [sgn * (L.packW * 0.14), packY + 0.115 * S, packBackZ + 0.01 * S]
        ];
        const pipeGeo = makeTaperedTube(pipePts, 0.011 * S, 10, 8);
        trunk.upperTorsoHost.add(makeMesh(`aether_conduit_${sgn > 0 ? 'l' : 'r'}`, pipeGeo, matBrass));
        pipeGeo.dispose();

        if (pauldronsTier === 3) {
            const stackGeo = makeLatheProfile([
                [0, 0], [0.022 * S, 0], [0.020 * S, 0.12 * S], [0.028 * S, 0.14 * S], [0.022 * S, 0.155 * S], [0, 0.155 * S]
            ], 12);
            const stack = makeMesh(`aether_exhaust_${sgn > 0 ? 'l' : 'r'}`, stackGeo, matIron);
            stack.position.set(sgn * (L.packW * 0.38), packY + L.packH * 0.42, packBackZ + 0.008 * S);
            stack.rotation.set(-0.18, 0, -sgn * 0.16);
            trunk.upperTorsoHost.add(stack);
            stackGeo.dispose();
        }
    }
    canGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matCoat, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S });
        const cuffMat = side === 'r' ? matBrass : matLeather;
        const cuffMesh = markNamedPart(makeMesh(`gauntlet_${side}`, cuffGeo, cuffMat));
        arm.lowerAttachFrame.add(cuffMesh);
        cuffGeo.dispose();

        if (side === 'r') {
            const nodeGeo = new THREE.SphereGeometry(0.018 * S, 10, 8);
            const nodeMesh = makeMesh('gauntlet_aether_node_r', nodeGeo, matAether, false);
            nodeMesh.position.set(-0.048 * S, -L.lowerArmLen * 0.45, 0.012 * S);
            arm.lowerAttachFrame.add(nodeMesh);
            nodeGeo.dispose();
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, side === 'r' ? matLeather : matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.015 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.11);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.132 * S, 0.022 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.132 * S), { oval: 0.74 }), 0.12);
            const pMesh = makeMesh(`pauldron_${side}`, pGeo, matBrass);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const rivetGeo = new THREE.CylinderGeometry(0.014 * S, 0.014 * S, 0.016 * S, 8);
            const rivet = makeMesh(`pauldron_rivet_${side}`, rivetGeo, matIron, false);
            rivet.position.set(sgn * (pW * 0.44), 0.038 * S, 0);
            rivet.rotation.z = -sgn * 0.42;
            pPivot.add(rivet);
            rivetGeo.dispose();

            if (pauldronsTier === 3) {
                const lameGeo = makeCurvedPatch(pW * 0.92, 0.088 * S, 0.018 * S, 2.5 / Math.max(0.05, pW), 1.2 / Math.max(0.05, 0.088 * S), { oval: 0.65 });
                const lameMesh = makeMesh(`pauldron_lame_${side}`, lameGeo, matIron);
                lameMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.56);
                lameMesh.position.set(sgn * (pW * 0.48), -0.022 * S, 0);
                pPivot.add(lameMesh);
                lameGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = makeRoundedBox(0.072 * S, 0.068 * S, 0.034 * S, 0.014 * S, 2, 2.4);
        const kneePad = makeMesh(`knee_guard_${side}`, kneeGeo, matBrass);
        kneePad.position.set(0, 0.012 * S, 0.050 * S);
        leg.lowerAttachFrame.add(kneePad);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matIron, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, packY, packBackZ - L.packD * 0.56], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD + L.packD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pouchPos[0] + 0.02 * S, 0.08 * S, pouchPos[2]], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome', 'tool']
    });
    addSocket('shoulder_mount_r', trunk.upperTorsoHost, [-L.shoulderHalfW * 0.92, trunk.toUpperTorsoY(L.torsoH + 0.02 * S), -0.02 * S], [0, 0, 0], {
        accepts: ['tool', 'vfx_status']
    });

    addAutoCollider(animGroup, { name: 'col_artificer_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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