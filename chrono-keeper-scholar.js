// Asset: chrono_keeper_scholar | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi Chrono-Keeper Scholar with layered coat, brass astrolabe headgear, and twin-thruster Hourglass Jetpack.
// Rig: biped_humanoid (11-joint / standard_15 tiered) + core_pivot, astrolabe_ring_pivot, thruster_l/r_pivot, pauldron_l/r_pivot, robe_hem bones.

export const meta = {
    id: 'chrono_keeper_scholar',
    name: 'Chrono-Keeper Scholar with Hourglass Jetpack',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'jetpack_thrusters'],
    sceneTags: ['character', 'scholar', 'chrono', 'steampunk', 'mage', 'jetpack', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'brass_archive', options: ['brass_archive', 'obsidian_aether', 'ivory_observatory'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.04, min: 0.90, max: 1.18, step: 0.07 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'astrolabe_beret', options: ['astrolabe_beret', 'chrono_goggles', 'bare_scholar'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Brass Archive', values: { colorway: 'brass_archive', accentColor: '', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'astrolabe_beret', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Novice Scribe', values: { colorway: 'ivory_observatory', accentColor: '', buildWidth: 0.90, pauldronsTier: 1, headgearStyle: 'bare_scholar', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Grand Archivist', values: { colorway: 'brass_archive', accentColor: '#FF9E2C', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'astrolabe_beret', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Aether Night', values: { colorway: 'obsidian_aether', accentColor: '#00E5FF', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'chrono_goggles', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Observatory Ace', values: { colorway: 'ivory_observatory', accentColor: '#FF3B6B', buildWidth: 0.97, pauldronsTier: 3, headgearStyle: 'chrono_goggles', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['chrono_astrolabe_staff', 'brass_pocket_chronometer', 'clockwork_owl_familiar', 'observatory_orrery_desk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeRoundedBox, makeLatheProfile, makeBeveledExtrude,
        makeCurvedPatch, makeTaperedTube, makeSubdividedSheet, makeStrutBetween, bakeConvexEdgeHighlight,
        makeVinylHead, evalVinylHeadPoint, mountPivotAtLocal, makeBonePivot, makeOffsetGroup,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell,
        makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot, bindAutoSkinByAxis,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface, registerJoint, registerStyleUpdater,
        registerMaterialEffect, markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['brass_archive', 'obsidian_aether', 'ivory_observatory'], 'brass_archive');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.18, 1.04);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['astrolabe_beret', 'chrono_goggles', 'bare_scholar'], 'astrolabe_beret');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        brass_archive: {
            coat: '#273A5C', vest: '#EDE4D3', leather: '#5A3A22', brass: '#D4A24C',
            iron: '#3A414A', skin: '#F4C6A8', hair: '#2D2420', glass: '#8FD3F4', accent: '#00E5FF', blush: '#FF8A80'
        },
        obsidian_aether: {
            coat: '#252A36', vest: '#DDD5C7', leather: '#3C2E26', brass: '#B8C4D0',
            iron: '#2E333B', skin: '#ECC0A3', hair: '#222630', glass: '#9CE5F5', accent: '#FF9E2C', blush: '#FF8A80'
        },
        ivory_observatory: {
            coat: '#E6DCCB', vest: '#33415C', leather: '#6B2D38', brass: '#D4A24C',
            iron: '#3F4754', skin: '#F4C8AC', hair: '#3B2820', glass: '#A2D8F2', accent: '#FF3B6B', blush: '#FF8A80'
        }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.brass_archive;
    const accentHex = resolveHex(accentColor, pal.accent);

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
        packZ: -(0.12 * S + 0.095 * S),
        packY: 0.25 * S,
        hgH: 0.34 * S,
        rHgCap: 0.092 * S,
        rHgBulb: 0.072 * S,
        rHgWaist: 0.018 * S,
        podOffsetX: 0.142 * S,
        podY: 0.21 * S,
        rPod: 0.046 * S
    });

    const matSkin = makeMat('mat_scholar_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_scholar_blush', 'organic_skin', { color: pal.blush, roughness: 0.55, metalness: 0.0, transparent: true, opacity: 0.42, depthWrite: false });
    const matCoat = makeMat('mat_scholar_coat', 'cloth_accent', { color: pal.coat, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matVest = makeMat('mat_scholar_vest', 'primary_surface', { color: pal.vest, roughness: 0.82, metalness: 0.02, microKind: 'cloth' });
    const matLeather = makeMat('mat_scholar_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matHair = makeMat('mat_scholar_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matBrass = makeMat('mat_chrono_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matIron = makeMat('mat_chrono_iron', 'metal_hardware', { color: pal.iron, roughness: 0.32, metalness: 0.52, hdrMetalness: 0.86 });
    const matGlass = makeMat('mat_chrono_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.12,
        transparent: true, opacity: 0.38, depthWrite: false, side: THREE.FrontSide, renderOrder: 2
    });
    const matChronoCore = makeMat('mat_chrono_sand', 'emissive_core', {
        color: accentHex, roughness: 0.14, metalness: 0.10,
        emissive: accentHex, emissiveIntensity: nightMode ? 1.55 : 0.45,
        dayEmissive: accentHex, dayEmissiveIntensity: 0.45,
        nightEmissive: accentHex, nightEmissiveIntensity: 1.55, nightUseAccent: true
    });
    registerMaterialEffect(matChronoCore, { pulseHz: 0.85, pulseAmpRange: [0.85, 1.18] });

    const matDialDecal = makeCanvasDecal('decal_chrono_dial', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.45;
        ctx.fillStyle = '#F6EFE0';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#6E4B1F';
        ctx.lineWidth = w * 0.04;
        ctx.stroke();
        ctx.strokeStyle = '#2A3342';
        ctx.lineWidth = w * 0.02;
        for (let i = 0; i < 12; i++) {
            const a = (i / 12) * Math.PI * 2;
            const r0 = i % 3 === 0 ? r * 0.66 : r * 0.76;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0);
            ctx.lineTo(cx + Math.cos(a) * (r * 0.88), cy + Math.sin(a) * (r * 0.88));
            ctx.stroke();
        }
        ctx.strokeStyle = '#B87A24';
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.48, cy - r * 0.34);
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx - r * 0.22, cy - r * 0.52);
        ctx.stroke();
        ctx.fillStyle = '#2A3342';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.045, 0, Math.PI * 2);
        ctx.fill();
    }, { size: 256, clipCircle: true, roughness: 0.30, metalness: 0.12 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.brass_archive;
        const aHex = rHex(applied.accentColor, p.accent);
        if (matByName.mat_scholar_coat) matByName.mat_scholar_coat.color.set(p.coat);
        if (matByName.mat_scholar_vest) matByName.mat_scholar_vest.color.set(p.vest);
        if (matByName.mat_scholar_leather) matByName.mat_scholar_leather.color.set(p.leather);
        if (matByName.mat_chrono_brass) matByName.mat_chrono_brass.color.set(p.brass);
        if (matByName.mat_chrono_iron) matByName.mat_chrono_iron.color.set(p.iron);
        if (matByName.mat_scholar_skin) matByName.mat_scholar_skin.color.set(p.skin);
        if (matByName.mat_scholar_hair) matByName.mat_scholar_hair.color.set(p.hair);
        if (matByName.mat_chrono_sand) {
            matByName.mat_chrono_sand.color.set(aHex);
            setDayEmissive(matByName.mat_chrono_sand, aHex, 0.45);
            setNightEmissive(matByName.mat_chrono_sand, aHex, 1.55);
        }
    });

    // 1. Humanoid Trunk & Torso Layering
    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });

    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.14 * S, Math.max(hipSlice.rz * 2, 0.20 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('scholar_waistcoat', torsoSpec.makeTorsoGeo(), matVest));
    trunk.torsoPivot.add(torsoMesh);

    const coatGeo = makeConformedGarmentShell(torsoSpec, 0.01 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 44, lapelFlare: 0.014 * S, hemFlare: 0.024 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('scholar_coat', coatGeo, matCoat)));
    coatGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.015 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('chrono_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const buckleGeo = makeLatheProfile([[0, -0.010 * S], [0.034 * S, -0.010 * S], [0.036 * S, 0.008 * S], [0.030 * S, 0.012 * S], [0, 0.012 * S]], 16);
    const buckleMesh = makeMesh('belt_chrono_buckle', buckleGeo, matBrass, false);
    buckleMesh.rotation.x = Math.PI * 0.5;
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();
    mountSurfaceDecal('buckle_dial_decal', buckleMesh, matDialDecal, [0.052 * S, 0.052 * S], { face: '+y', shape: 'circle', surfaceOffset: 0.0045 });

    // Waistcoat brass buttons along front centerline
    for (let i = 0; i < 3; i++) {
        const bY = (0.19 + i * 0.072) * S;
        const bPt = torsoSpec.evalSurfaceAt(bY, 0, 0.005 * S);
        const btn = makeMesh(`vest_button_${i}`, new THREE.CylinderGeometry(0.010 * S, 0.010 * S, 0.009 * S, 8), matBrass, false);
        btn.rotation.x = Math.PI * 0.5;
        btn.position.set(bPt[0], bPt[1], bPt[2]);
        trunk.torsoPivot.add(btn);
    }

    // Asymmetric diagonal scholar bandolier + chest chronometer brooch
    const bandolierGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.shoulderHalfW * 0.52, L.torsoH * 0.92, -0.02 * S],
        [-L.torsoW * 0.44, 0.09 * S, 0.02 * S],
        { mode: 'cross_chest', inBackMountSpace: false, clearance: 0.022 * S, strapWidth: 0.036 * S, strapThick: 0.010 * S }
    );
    trunk.torsoPivot.add(makeMesh('scholar_bandolier', bandolierGeo, matLeather));
    bandolierGeo.dispose();

    const broochPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0.48, 0.008 * S);
    const broochGeo = makeLatheProfile([[0, -0.008 * S], [0.028 * S, -0.008 * S], [0.030 * S, 0.006 * S], [0.024 * S, 0.010 * S], [0, 0.010 * S]], 14);
    const broochMesh = makeMesh('chest_chronometer', broochGeo, matBrass, false);
    broochMesh.rotation.set(Math.PI * 0.5, 0, -0.45);
    broochMesh.position.set(broochPos[0], broochPos[1], broochPos[2]);
    trunk.torsoPivot.add(broochMesh);
    broochGeo.dispose();
    mountSurfaceDecal('chest_dial_decal', broochMesh, matDialDecal, [0.042 * S, 0.042 * S], { face: '+y', shape: 'circle', surfaceOffset: 0.0045 });

    // Asymmetric left-hip scroll satchel + right-hip brass chrono-vials
    const satchelHost = makeGroup('hip_satchel_group');
    satchelHost.position.set(pelvisW * 0.5 + 0.022 * S, 0.02 * S, -0.01 * S);
    satchelHost.rotation.z = 0.14;
    const satchelBodyGeo = makeRoundedBox(0.062 * S, 0.125 * S, 0.115 * S, 0.016 * S, 2, 2.3);
    satchelHost.add(markNamedPart(makeMesh('scroll_satchel', satchelBodyGeo, matLeather)));
    satchelBodyGeo.dispose();
    const satchelFlapGeo = makeRoundedBox(0.068 * S, 0.056 * S, 0.122 * S, 0.012 * S, 2, 2.3);
    const satchelFlap = makeMesh('satchel_flap', satchelFlapGeo, matCoat);
    satchelFlap.position.set(0.006 * S, 0.040 * S, 0);
    satchelHost.add(satchelFlap);
    satchelFlapGeo.dispose();
    const scrollGeo = makeLatheProfile([[0, -0.072 * S], [0.018 * S, -0.072 * S], [0.018 * S, 0.072 * S], [0, 0.072 * S]], 12);
    const scrollMesh = makeMesh('satchel_scroll', scrollGeo, matVest, false);
    scrollMesh.rotation.x = Math.PI * 0.5;
    scrollMesh.position.set(0.014 * S, 0.072 * S, 0);
    satchelHost.add(scrollMesh);
    scrollGeo.dispose();
    trunk.hipsPivot.add(satchelHost);

    for (const [idx, zOff] of [-0.028 * S, 0.028 * S].entries()) {
        const vialGeo = makeLatheProfile([[0, -0.042 * S], [0.014 * S, -0.042 * S], [0.016 * S, 0.022 * S], [0.011 * S, 0.036 * S], [0, 0.036 * S]], 10);
        const vial = makeMesh(`chrono_vial_${idx}`, vialGeo, matChronoCore, false);
        vial.position.set(-(pelvisW * 0.5 + 0.016 * S), 0.035 * S, zOff);
        trunk.hipsPivot.add(vial);
        vialGeo.dispose();
        const capGeo = makeLatheProfile([[0, 0], [0.015 * S, 0], [0.015 * S, 0.016 * S], [0, 0.016 * S]], 10);
        const cap = makeMesh(`chrono_vial_cap_${idx}`, capGeo, matBrass, false);
        cap.position.set(-(pelvisW * 0.5 + 0.016 * S), 0.066 * S, zOff);
        trunk.hipsPivot.add(cap);
        capGeo.dispose();
    }

    // Skinned rear scholar coattail (pure Bone->Bone under hipsPivot)
    const robeHemPivot = makeBonePivot('robe_hem_pivot', trunk.hipsPivot, [0, 0.045 * S, -(Math.max(hipSlice.rz, 0.10 * S) + 0.012 * S)], {
        role: 'cloth_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-12, 38], y: [-18, 18], z: [-18, 18] }
    });
    const coattailGeo = makeSubdividedSheet(0.28 * S * buildWidth, 0.34 * S, 0.012 * S, {
        segX: 6, segY: 8, topWidthRatio: 0.90, bottomWidthRatio: 1.24, curveZ: -0.045 * S, wrapCurvX: 1.05, pleatAmp: 0.008 * S, pleatCount: 3, centered: false
    });
    const coattailRig = bindAutoSkinByAxis('scholar_coattail', coattailGeo, matCoat, {
        boneCount: 2, bonePrefix: 'robe_hem', axis: 'y', invert: true, pinRoot: true, parent: robeHemPivot
    });
    if (coattailRig && coattailRig.mesh) coattailRig.mesh.receiveShadow = false;
    coattailGeo.dispose();

    // 2. Neck, Sculpted Collar, Vinyl Head, Face, Hair & Headgear
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.11 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0, 0], [0.064 * S, 0], [0.094 * S, 0.012 * S], [0.088 * S, 0.048 * S],
        [0.074 * S, 0.056 * S], [0.062 * S, 0.046 * S], [0, 0.046 * S]
    ], 18);
    const collarMesh = markNamedPart(makeMesh('scholar_collar', collarGeo, matCoat));
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.012 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('scholar_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.065 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: accentHex, pupilShape: roleProfile.pupilShape,
            highlightStyle: 'anime_dual', showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });
        const blushGeo = makeLatheProfile([[0, -0.002 * S], [0.022 * S, -0.002 * S], [0.022 * S, 0.002 * S], [0, 0.002 * S]], 10);
        const blushMesh = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        blushMesh.rotation.x = Math.PI * 0.5;
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: 0.0015 * S });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: roleProfile.mouthStyle
    });

    const hair = buildStylizedHairstyle(L.headH, 'mage_waves', matHair, {
        hasAhoge: headgearStyle !== 'astrolabe_beret',
        underHelmet: headgearStyle === 'astrolabe_beret'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    // Hero Asymmetry: Brass scholar monocle over right eye (-X) when not wearing chrono_goggles
    if (headgearStyle !== 'chrono_goggles') {
        const monoclePt = evalVinylHeadPoint(L.headH, -22, -4, 0.016 * S);
        const rMonocle = 0.042 * S;
        const monocleFrame = makeMesh('scholar_monocle_frame', new THREE.TorusGeometry(rMonocle, 0.006 * S, 8, 18), matBrass, false);
        monocleFrame.position.set(monoclePt[0], L.headH * 0.46 + monoclePt[1], monoclePt[2]);
        monocleFrame.rotation.y = -0.34;
        trunk.headPivot.add(monocleFrame);
        const monocleLensGeo = makeLatheProfile([[0, -0.002 * S], [rMonocle * 0.92, -0.002 * S], [rMonocle * 0.92, 0.002 * S], [0, 0.002 * S]], 14);
        const monocleLens = makeMesh('scholar_monocle_lens', monocleLensGeo, matGlass, false);
        monocleLens.rotation.set(Math.PI * 0.5, 0, 0);
        monocleFrame.add(monocleLens);
        monocleLensGeo.dispose();
    }

    if (headgearStyle === 'astrolabe_beret') {
        const beretGroup = makeGroup('astrolabe_beret_group');
        beretGroup.position.set(0.018 * S, L.headH * 0.87, -0.012 * S);
        beretGroup.rotation.set(-0.08, 0.05, -0.18);
        const beretGeo = makeLatheProfile([
            [0, -0.025 * S], [0.165 * S, -0.025 * S], [0.225 * S, 0.015 * S],
            [0.242 * S, 0.068 * S], [0.195 * S, 0.112 * S], [0.085 * S, 0.125 * S], [0, 0.128 * S]
        ], 22);
        beretGroup.add(markNamedPart(makeMesh('scholar_beret', beretGeo, matCoat)));
        beretGeo.dispose();
        const beretBandGeo = makeLatheProfile([
            [0, -0.032 * S], [0.178 * S, -0.032 * S], [0.184 * S, 0.002 * S], [0, 0.002 * S]
        ], 20);
        beretGroup.add(makeMesh('beret_brass_band', beretBandGeo, matBrass));
        beretBandGeo.dispose();
        const crestRing = makeMesh('beret_astrolabe_pin', new THREE.TorusGeometry(0.044 * S, 0.007 * S, 8, 16), matBrass, false);
        crestRing.position.set(0.165 * S, 0.058 * S, 0.125 * S);
        crestRing.rotation.set(0.15, 0.72, 0.25);
        beretGroup.add(crestRing);
        const crestGemGeo = makeLatheProfile([[0, -0.014 * S], [0.016 * S, 0], [0, 0.014 * S]], 8);
        const crestGem = makeMesh('beret_astrolabe_gem', crestGemGeo, matChronoCore, false);
        crestRing.add(crestGem);
        crestGemGeo.dispose();
        trunk.headPivot.add(beretGroup);
    } else if (headgearStyle === 'chrono_goggles') {
        const goggleHost = makeGroup('chrono_goggles_group');
        const browPt = evalVinylHeadPoint(L.headH, 0, 28, 0.018 * S);
        goggleHost.position.set(0, L.headH * 0.46 + browPt[1], browPt[2]);
        goggleHost.rotation.x = -0.34;
        const strapPts = [];
        for (let i = 0; i <= 12; i++) {
            const az = -175 + (i / 12) * 350;
            const pt = evalVinylHeadPoint(L.headH, az, 26, 0.010 * S);
            strapPts.push([pt[0], L.headH * 0.46 + pt[1], pt[2]]);
        }
        const goggleStrapGeo = makeTaperedTube(strapPts, 0.018 * S, 24, 8, { profile: 'strap', aspect: 0.42, closed: true });
        trunk.headPivot.add(makeMesh('goggle_strap', goggleStrapGeo, matLeather));
        goggleStrapGeo.dispose();
        for (const sgn of [-1, 1]) {
            const cupGeo = makeLatheProfile([
                [0, -0.018 * S], [0.044 * S, -0.018 * S], [0.048 * S, 0.016 * S],
                [0.040 * S, 0.022 * S], [0, 0.022 * S]
            ], 16);
            const cup = markNamedPart(makeMesh(`chrono_goggle_cup_${sgn > 0 ? 'l' : 'r'}`, cupGeo, matBrass));
            cup.rotation.set(Math.PI * 0.5, 0, -sgn * 0.22);
            cup.position.set(sgn * 0.056 * S, 0, -0.008 * S);
            goggleHost.add(cup);
            cupGeo.dispose();
            const lensGeo = makeLatheProfile([[0, 0], [0.036 * S, 0], [0.036 * S, 0.012 * S], [0, 0.015 * S]], 14);
            const lens = makeMesh(`chrono_goggle_lens_${sgn > 0 ? 'l' : 'r'}`, lensGeo, matChronoCore, false);
            lens.position.set(0, 0.014 * S, 0);
            cup.add(lens);
            lensGeo.dispose();
        }
        const bridge = makeMesh('goggle_bridge', makeRoundedBox(0.038 * S, 0.016 * S, 0.018 * S, 0.004 * S, 2, 2.2), matLeather, false);
        bridge.position.set(0, 0, 0.008 * S);
        goggleHost.add(bridge);
        trunk.headPivot.add(goggleHost);
    }

    // 3. Arms, Cuffs, Mitten Hands & Tiered Brass Mantle Pauldrons
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matCoat, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.008 * S, flareBot: 0.012 * S });
        arm.lowerAttachFrame.add(makeMesh(`sleeve_cuff_${side}`, cuffGeo, matLeather));
        cuffGeo.dispose();
        const cuffTrimGeo = makeConformedLimbCuff(arm, { yStartFrac: 0.72, yEndFrac: 0.90, clearance: 0.020 * S, flareTop: 0.005 * S, flareBot: 0.005 * S });
        arm.lowerAttachFrame.add(makeMesh(`cuff_brass_band_${side}`, cuffTrimGeo, matBrass, false));
        cuffTrimGeo.dispose();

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
                { role: 'pauldron_hinge', order: 'XYZ', axes: ['z'], limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] } }
            );
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.132 * S, 0.020 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.132 * S), { oval: 0.75 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matBrass));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.40);
            pMesh.position.set(sgn * (pW * 0.34), 0.020 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier >= 3) {
                const subGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW * 0.86, 0.092 * S, 0.016 * S, 2.4 / Math.max(0.05, pW * 0.86), 1.2 / Math.max(0.05, 0.092 * S), { oval: 0.70 }), 0.10);
                const subMesh = makeMesh(`pauldron_tier_${side}`, subGeo, matCoat);
                subMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.56);
                subMesh.position.set(sgn * (pW * 0.44), -0.024 * S, 0);
                pPivot.add(subMesh);
                subGeo.dispose();
            }
        }
    }

    // 4. Legs & Scholar Boots
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);
        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matLeather, sole: matIron, hardware: matBrass }, {
            leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true
        });
    }

    // 5. Hero Dorsal Hourglass Jetpack (Back-3/4 & Top-Down Focal Showpiece)
    const jetpackChassis = makeGroup('hourglass_jetpack_chassis');
    const backPlateZ = -(L.torsoD * 0.5 + 0.022 * S);
    const backPlateGeo = makeRoundedBox(0.24 * S * buildWidth, 0.28 * S, 0.052 * S, 0.016 * S, 2, 2.4);
    const backPlate = markNamedPart(makeMesh('jetpack_backplate', backPlateGeo, matLeather));
    backPlate.position.set(0, trunk.toUpperTorsoY(L.packY), backPlateZ);
    jetpackChassis.add(backPlate);
    backPlateGeo.dispose();

    const framePlateGeo = makeRoundedBox(0.21 * S * buildWidth, 0.25 * S, 0.036 * S, 0.012 * S, 2, 2.3);
    const framePlate = makeMesh('jetpack_brass_plate', framePlateGeo, matBrass);
    framePlate.position.set(0, trunk.toUpperTorsoY(L.packY), backPlateZ - 0.022 * S);
    jetpackChassis.add(framePlate);
    framePlateGeo.dispose();
    trunk.upperTorsoHost.add(jetpackChassis);

    // Twin over-shoulder leather harness straps anchoring the jetpack
    for (const sgn of [-1, 1]) {
        const strapGeo = makeTorsoConformedStrap(
            torsoSpec,
            [sgn * 0.088 * S * buildWidth, L.torsoH * 0.88, -0.05 * S],
            [sgn * 0.095 * S * buildWidth, 0.14 * S, 0.04 * S],
            { mode: 'over_shoulder', inBackMountSpace: false, clearance: 0.020 * S, strapWidth: 0.030 * S, strapThick: 0.010 * S }
        );
        trunk.torsoPivot.add(makeMesh(`jetpack_harness_${sgn > 0 ? 'l' : 'r'}`, strapGeo, matLeather));
        strapGeo.dispose();
    }

    // Central Hourglass Core (core_pivot: Standard Energy Core Contract)
    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.packY), L.packZ], {
        role: 'energy_core', order: 'XYZ', axes: ['y'],
        idleMotion: { bobAmpMeters: 0.008 * S, bobHz: 0.65 }
    });
    makeStrutBetween('jetpack_core_bridge', [0, trunk.toUpperTorsoY(L.packY), backPlateZ], [0, trunk.toUpperTorsoY(L.packY), L.packZ + 0.03 * S], 0.026 * S, matIron, {
        embed: 0.018 * S, parent: trunk.upperTorsoHost
    });

    const halfHg = L.hgH * 0.5;
    const capProfile = [
        [0, -0.016 * S], [L.rHgCap, -0.016 * S], [L.rHgCap * 1.04, 0.0],
        [L.rHgCap * 0.88, 0.016 * S], [L.rHgCap * 0.64, 0.022 * S], [0, 0.022 * S]
    ];
    const topCapGeo = makeLatheProfile(capProfile, 20);
    const topCap = markNamedPart(makeMesh('hourglass_cap_top', topCapGeo, matBrass));
    topCap.position.set(0, halfHg, 0);
    corePivot.add(topCap);
    topCapGeo.dispose();

    const botCapGeo = makeLatheProfile(capProfile, 20);
    const botCap = makeMesh('hourglass_cap_bot', botCapGeo, matBrass);
    botCap.rotation.x = Math.PI;
    botCap.position.set(0, -halfHg, 0);
    corePivot.add(botCap);
    botCapGeo.dispose();

    // Top-down focal pressure dial mounted cleanly on top cap
    mountSurfaceDecal('hourglass_top_dial', topCap, matDialDecal, [L.rHgCap * 1.15, L.rHgCap * 1.15], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    // 4 vertical brass pillars framing the hourglass
    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const px = Math.cos(ang) * (L.rHgCap * 0.82);
        const pz = Math.sin(ang) * (L.rHgCap * 0.82);
        makeStrutBetween(`hourglass_pillar_${i}`, [px, -halfHg, pz], [px, halfHg, pz], 0.0095 * S, matBrass, {
            embed: 0.012 * S, radialSeg: 8, parent: corePivot
        });
    }

    // Sculpted double-bulb hourglass glass vessel (closed FrontSide)
    const glassGeo = makeLatheProfile([
        [0, -halfHg + 0.012 * S],
        [L.rHgBulb * 0.82, -halfHg + 0.012 * S],
        [L.rHgBulb, -halfHg * 0.56],
        [L.rHgBulb * 0.78, -halfHg * 0.22],
        [L.rHgWaist, 0],
        [L.rHgBulb * 0.78, halfHg * 0.22],
        [L.rHgBulb, halfHg * 0.56],
        [L.rHgBulb * 0.82, halfHg - 0.012 * S],
        [0, halfHg - 0.012 * S]
    ], 22);
    corePivot.add(markNamedPart(makeMesh('hourglass_glass_vessel', glassGeo, matGlass, false)));
    glassGeo.dispose();

    // Inner glowing chrono-sand (upper reservoir + falling stream + lower mound)
    const sandGeo = makeLatheProfile([
        [0, -halfHg + 0.018 * S],
        [L.rHgBulb * 0.74, -halfHg + 0.018 * S],
        [L.rHgBulb * 0.62, -halfHg * 0.58],
        [L.rHgBulb * 0.24, -halfHg * 0.30],
        [0.007 * S, -halfHg * 0.16],
        [0.006 * S, halfHg * 0.14],
        [L.rHgBulb * 0.54, halfHg * 0.34],
        [L.rHgBulb * 0.70, halfHg * 0.56],
        [0, halfHg * 0.56]
    ], 18);
    corePivot.add(markNamedPart(makeMesh('hourglass_chrono_sand', sandGeo, matChronoCore, false)));
    sandGeo.dispose();

    // Rotating Brass Astrolabe Halo Ring around hourglass waist
    const astrolabePivot = mountPivotAtLocal('astrolabe_ring_pivot', corePivot, [0, 0, -0.022 * S], {
        role: 'rotary_astrolabe', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'z' }
    });
    const ringOffset = makeOffsetGroup(astrolabePivot, 'astrolabe_ring_offset', { rot: [0.22, 0, 0] });
    const outerRing = markNamedPart(makeMesh('astrolabe_outer_ring', new THREE.TorusGeometry(0.145 * S, 0.011 * S, 8, 28), matBrass));
    ringOffset.add(outerRing);
    for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) * 0.5;
        const node = makeMesh(`astrolabe_node_${i}`, makeRoundedBox(0.022 * S, 0.022 * S, 0.018 * S, 0.006 * S, 2, 2.2), matChronoCore, false);
        node.position.set(Math.cos(a) * 0.145 * S, Math.sin(a) * 0.145 * S, 0);
        ringOffset.add(node);
    }

    // Twin Articulated Chrono-Thruster Pods (thruster_l_pivot / thruster_r_pivot)
    const finPts = [
        [0, 0.055 * S], [0.072 * S, 0.018 * S], [0.064 * S, -0.052 * S], [0, -0.036 * S]
    ];
    for (const [idx, side] of ['l', 'r'].entries()) {
        const sgn = side === 'l' ? 1 : -1;
        const podPos = [sgn * L.podOffsetX, trunk.toUpperTorsoY(L.podY), L.packZ + 0.016 * S];
        const tPivot = mountPivotAtLocal(`thruster_${side}_pivot`, trunk.upperTorsoHost, podPos, {
            role: 'thruster_gimbal', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-25, 35] }
        });
        makeStrutBetween(`thruster_pipe_${side}`, [sgn * 0.068 * S, trunk.toUpperTorsoY(L.podY + 0.035 * S), backPlateZ - 0.015 * S], [podPos[0], podPos[1] + 0.025 * S, podPos[2]], 0.016 * S, matBrass, {
            embed: 0.018 * S, parent: trunk.upperTorsoHost
        });
        const tOffset = makeOffsetGroup(tPivot, `thruster_${side}_offset`, { rot: [0.14, 0, -sgn * 0.12] });

        const podBodyGeo = makeLatheProfile([
            [0, -0.078 * S], [L.rPod * 0.84, -0.078 * S], [L.rPod, -0.025 * S],
            [L.rPod, 0.055 * S], [L.rPod * 0.78, 0.088 * S], [0, 0.095 * S]
        ], 16);
        tOffset.add(markNamedPart(makeMesh(`thruster_pod_${side}`, podBodyGeo, matBrass)));
        podBodyGeo.dispose();

        const nozzleGeo = makeLatheProfile([
            [0, -0.135 * S], [L.rPod * 0.96, -0.135 * S], [L.rPod * 0.72, -0.076 * S], [0, -0.076 * S]
        ], 16);
        tOffset.add(makeMesh(`thruster_nozzle_${side}`, nozzleGeo, matIron));
        nozzleGeo.dispose();

        const glowGeo = makeLatheProfile([[0, -0.138 * S], [L.rPod * 0.68, -0.138 * S], [L.rPod * 0.56, -0.115 * S], [0, -0.115 * S]], 12);
        tOffset.add(makeMesh(`thruster_core_${side}`, glowGeo, matChronoCore, false));
        glowGeo.dispose();

        const finGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(finPts, 0.012 * S, 0.003 * S, { axis: 'z', bevelSegments: 2 }), 0.12);
        const finMesh = makeMesh(`thruster_fin_${side}`, finGeo, matCoat);
        if (side === 'r') finMesh.rotation.y = Math.PI;
        finMesh.position.set(sgn * (L.rPod * 0.85), -0.015 * S, 0);
        tOffset.add(finMesh);
        finGeo.dispose();

        addSocket(`thruster_fx_${idx + 1}`, tOffset, [0, -0.142 * S, 0], [Math.PI * 0.5, 0, 0], {
            accepts: ['vfx_thruster']
        });
    }

    // 6. Standard Sockets, Role Sockets & Analytical Collider
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.5 + 0.055 * S, 0.02 * S, -0.01 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });

    addAutoCollider(animGroup, { name: 'col_scholar_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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