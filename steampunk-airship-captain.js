// Asset: steampunk_airship_captain | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Direction: vinyl_chibi

export const meta = {
    id: 'steampunk_airship_captain',
    name: 'Steampunk Airship Captain',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'steampunk', 'airship', 'captain', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'brass_admiral', options: ['brass_admiral', 'crimson_privateer', 'aether_navigator'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.0, min: 0.88, max: 1.18, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'captain_hat', options: ['captain_hat', 'goggles_only', 'aviator_cap'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Brass Admiral', values: { colorway: 'brass_admiral', accentColor: '', buildWidth: 1.0, pauldronsTier: 2, headgearStyle: 'captain_hat', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Deck Cadet', values: { colorway: 'brass_admiral', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'goggles_only', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Dreadnought Commodore', values: { colorway: 'crimson_privateer', accentColor: '', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'captain_hat', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Night Aether Watch', values: { colorway: 'aether_navigator', accentColor: '#00E5FF', buildWidth: 1.06, pauldronsTier: 2, headgearStyle: 'aviator_cap', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Sky Aviator', values: { colorway: 'crimson_privateer', accentColor: '#FF9E2C', buildWidth: 0.94, pauldronsTier: 1, headgearStyle: 'aviator_cap', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['steampunk_aether_pistol', 'brass_clockwork_jetpack', 'steampunk_sky_frigate', 'brass_navigation_helm'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeBeveledExtrude, makeCogPoints,
        makeCurvedPatch, makeLatheProfile, makeTaperedTube, makeSubdividedSheet,
        makeHelmetShell, makeVinylHead, bakeConvexEdgeHighlight,
        makeBonePivot, mountPivotAtLocal, makeOffsetGroup, attachCenteredSpinMesh,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle, evalVinylHeadPoint,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        bindAutoSkinByAxis, makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart,
        addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['brass_admiral', 'crimson_privateer', 'aether_navigator'], 'brass_admiral');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.18, 1.0);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['captain_hat', 'goggles_only', 'aviator_cap'], 'captain_hat');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        brass_admiral: { coat: '#2C3A52', vest: '#EDE3D0', leather: '#5A3620', brass: '#D4A24C', copper: '#B86B43', skin: '#F4C6A8', hair: '#3B2820', core: '#FF9E2C', lens: '#8FD3F4' },
        crimson_privateer: { coat: '#8C2D3B', vest: '#F2E8D5', leather: '#3F2A1E', brass: '#E0B45A', copper: '#A85C3A', skin: '#F2C1A0', hair: '#282C36', core: '#00E5FF', lens: '#9EE4FF' },
        aether_navigator: { coat: '#2E565E', vest: '#E8E2D4', leather: '#4B3626', brass: '#B8C4D0', copper: '#C27D4E', skin: '#EBC0A3', hair: '#4A3224', core: '#3FB950', lens: '#A8F0D8' }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.brass_admiral;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        headH: 0.42 * S, headRx: 0.22 * S, headRz: 0.204 * S,
        torsoH: 0.44 * S, torsoW: 0.345 * S * buildWidth, torsoD: 0.245 * S,
        hipY: 0.68 * S, torsoLocalY: 0.08 * S, chestLocalY: 0.18 * S, neckLocalY: 0.455 * S,
        shoulderLocalY: 0.372 * S, shoulderHalfW: 0.198 * S * buildWidth,
        upperArmLen: 0.22 * S, lowerArmLen: 0.21 * S,
        hipSpreadX: 0.095 * S * buildWidth, upperLegLen: 0.32 * S, lowerLegLen: 0.32 * S, soleH: 0.046 * S,
        rEye: 0.064 * 0.42 * S,
        rLens: 0.044 * S,
        rBoiler: 0.048 * S,
        rGauge: 0.042 * S,
        rGear: 0.056 * S,
        packDepth: 0.115 * S
    });

    const matSkin = makeMat('mat_cap_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matCoat = makeMat('mat_cap_coat', 'cloth_accent', { color: pal.coat, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matCoatTail = makeMat('mat_cap_coattail', 'cloth_accent', { color: pal.coat, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold', side: THREE.DoubleSide });
    const matVest = makeMat('mat_cap_vest', 'primary_surface', { color: pal.vest, roughness: 0.80, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_cap_leather', 'secondary_trim', { color: pal.leather, roughness: 0.70, metalness: 0.04, microKind: 'leather' });
    const matSole = makeMat('mat_cap_sole', 'secondary_trim', { color: '#282422', roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matBrass = makeMat('mat_cap_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.30 });
    const matCopper = makeMat('mat_cap_copper', 'metal_hardware', { color: pal.copper, roughness: 0.28, metalness: 0.54, hdrMetalness: 0.88, hdrClearcoat: 0.25 });
    const matHair = makeMat('mat_cap_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matBlush = makeMat('mat_cap_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.48, metalness: 0.0 });
    const matLens = makeMat('mat_cap_lens', 'glass_clear', { color: pal.lens, roughness: 0.10, metalness: 0.15, transparent: true, opacity: 0.68, depthWrite: false });
    const matCore = makeMat('mat_cap_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.10,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.28,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.28,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matGaugeDecal = makeCanvasDecal('decal_pressure_gauge', (ctx, w, h) => {
        const cx = w * 0.5, cy = h * 0.5, r = w * 0.46;
        ctx.fillStyle = '#FFF6E5';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#3A414A';
        ctx.lineWidth = w * 0.04;
        ctx.stroke();
        for (let i = 0; i < 9; i++) {
            const a = (-210 + i * 30) * Math.PI / 180;
            ctx.strokeStyle = i >= 7 ? '#C93B4B' : '#2E333B';
            ctx.lineWidth = w * 0.025;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r * 0.68, cy + Math.sin(a) * r * 0.68);
            ctx.lineTo(cx + Math.cos(a) * r * 0.88, cy + Math.sin(a) * r * 0.88);
            ctx.stroke();
        }
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = w * 0.032;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + r * 0.52, cy - r * 0.34);
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.08, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#2E333B';
        ctx.font = `bold ${Math.round(w * 0.12)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('BAR', cx, cy + r * 0.56, w * 0.46);
    }, { width: 256, height: 256, clipCircle: true, roughness: 0.22, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.brass_admiral;
        const cHex = rHex(applied.accentColor, p.core);
        if (matByName.mat_cap_coat) matByName.mat_cap_coat.color.set(p.coat);
        if (matByName.mat_cap_coattail) matByName.mat_cap_coattail.color.set(p.coat);
        if (matByName.mat_cap_vest) matByName.mat_cap_vest.color.set(p.vest);
        if (matByName.mat_cap_leather) matByName.mat_cap_leather.color.set(p.leather);
        if (matByName.mat_cap_brass) matByName.mat_cap_brass.color.set(p.brass);
        if (matByName.mat_cap_copper) matByName.mat_cap_copper.color.set(p.copper);
        if (matByName.mat_cap_lens) matByName.mat_cap_lens.color.set(p.lens);
        if (matByName.mat_cap_core) {
            matByName.mat_cap_core.color.set(cHex);
            setDayEmissive(matByName.mat_cap_core, cHex, 0.28);
            setNightEmissive(matByName.mat_cap_core, cHex, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.072 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.21 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, pelvisD, 0.044 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('captain_torso', torsoSpec.makeTorsoGeo(), matVest));
    trunk.torsoPivot.add(torsoMesh);

    const vestGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, { clearance: 0.008 * S, thickness: 0.010 * S });
    trunk.torsoPivot.add(makeMesh('captain_waistcoat', vestGeo, matVest));
    vestGeo.dispose();

    const coatGeo = makeConformedGarmentShell(torsoSpec, 0.01 * S, L.torsoH * 0.96, {
        clearance: 0.016 * S, thickness: 0.016 * S, openFrontDeg: 46, lapelFlare: 0.018 * S, hemFlare: 0.026 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('captain_longcoat', coatGeo, matCoat)));
    coatGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.017 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('captain_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.003 * S);
    const buckleFrame = makeMesh('belt_buckle_frame', makeRoundedBox(0.068 * S, 0.056 * S, 0.022 * S, 0.009 * S, 2, 2.5), matBrass);
    buckleFrame.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleFrame);
    const buckleCore = makeMesh('belt_buckle_gem', makeRoundedBox(0.034 * S, 0.028 * S, 0.016 * S, 0.006 * S, 2, 2.4), matCore, false);
    buckleCore.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.008 * S);
    trunk.torsoPivot.add(buckleCore);

    for (let i = 0; i < 3; i++) {
        const by = (0.18 + i * 0.082) * S;
        for (const sgn of [-1, 1]) {
            const bPos = torsoSpec.evalOuterSurfaceAt(by, sgn * 0.56, 0.003 * S);
            const btn = makeMesh(`coat_button_${sgn > 0 ? 'l' : 'r'}_${i + 1}`, new THREE.CylinderGeometry(0.012 * S, 0.012 * S, 0.009 * S, 8), matBrass, false);
            btn.rotation.x = Math.PI * 0.5;
            btn.position.set(bPos[0], bPos[1], bPos[2]);
            trunk.torsoPivot.add(btn);
        }
    }

    const strapGeo = makeTorsoConformedStrap(torsoSpec, [0.115 * S * buildWidth, L.torsoH * 0.90, 0.01 * S], [-(0.135 * S * buildWidth), 0.10 * S, 0.01 * S], {
        mode: 'cross_chest', clearance: 0.028 * S, strapWidth: 0.038 * S, strapThick: 0.012 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('captain_bandolier', strapGeo, matLeather)));
    strapGeo.dispose();

    const broochPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0.42, 0.016 * S);
    const compassBrooch = makeMesh('bandolier_compass', new THREE.CylinderGeometry(0.024 * S, 0.024 * S, 0.014 * S, 12), matBrass);
    compassBrooch.rotation.x = Math.PI * 0.5;
    compassBrooch.position.set(broochPos[0], broochPos[1], broochPos[2]);
    trunk.torsoPivot.add(compassBrooch);

    const hipPouch = makeMesh('hip_spyglass_case', makeRoundedBox(0.056 * S, 0.11 * S, 0.064 * S, 0.014 * S, 2, 2.4), matLeather);
    hipPouch.position.set(-(pelvisW * 0.5 + 0.018 * S), 0.01 * S, 0.015 * S);
    trunk.hipsPivot.add(hipPouch);
    const spyglassCap = makeMesh('hip_spyglass_cap', new THREE.CylinderGeometry(0.020 * S, 0.022 * S, 0.035 * S, 10), matBrass);
    spyglassCap.position.set(-(pelvisW * 0.5 + 0.018 * S), 0.072 * S, 0.015 * S);
    trunk.hipsPivot.add(spyglassCap);

    const coattailPivot = makeBonePivot('coattail_pivot', trunk.hipsPivot, [0, 0.048 * S, -(pelvisD * 0.5 + 0.016 * S)], {
        role: 'cloth_root', kind: 'skinned_bone', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-15, 40] }
    });
    const coattailGeo = makeSubdividedSheet(pelvisW * 0.96, 0.42 * S, 0.015 * S, {
        segX: 8, segY: 8, topWidthRatio: 0.92, bottomWidthRatio: 1.24, curveZ: -0.055 * S, wrapCurvX: 1.15, pleatAmp: 0.008 * S, pleatCount: 3, centered: false
    });
    const coattailRig = bindAutoSkinByAxis('captain_coattail', coattailGeo, matCoatTail, {
        boneCount: 3, bonePrefix: 'coattail', axis: 'y', invert: true, parent: coattailPivot, ignoreGroundAlign: true
    });
    coattailRig.mesh.receiveShadow = false;
    coattailRig.bones.forEach((b) => registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'z'], limitsDeg: { x: [-15, 38], z: [-18, 18] } }));
    coattailGeo.dispose();

    const packBackZ = -(L.torsoD * 0.5 + 0.036 * S);
    const packCenterY = trunk.toUpperTorsoY(L.torsoH * 0.54);
    const packHousing = markNamedPart(makeMesh('aether_pack_housing', makeRoundedBox(0.18 * S, 0.21 * S, L.packDepth, 0.024 * S, 2, 2.3), matBrass));
    packHousing.position.set(0, packCenterY, packBackZ - L.packDepth * 0.36);
    trunk.upperTorsoHost.add(packHousing);

    const cylProfile = [
        [0, -0.105 * S], [L.rBoiler * 0.85, -0.105 * S], [L.rBoiler, -0.088 * S],
        [L.rBoiler, 0.088 * S], [L.rBoiler * 0.82, 0.108 * S], [L.rBoiler * 0.45, 0.125 * S], [0, 0.128 * S]
    ];
    for (const sgn of [-1, 1]) {
        const cylMesh = makeMesh(`steam_tank_${sgn > 0 ? 'l' : 'r'}`, makeLatheProfile(cylProfile, 14), matCopper);
        cylMesh.position.set(sgn * 0.095 * S, packCenterY + 0.01 * S, packBackZ - L.packDepth * 0.48);
        trunk.upperTorsoHost.add(cylMesh);

        const pipePts = [
            [sgn * 0.095 * S, packCenterY + 0.12 * S, packBackZ - L.packDepth * 0.48],
            [sgn * 0.118 * S, packCenterY + 0.19 * S, packBackZ - L.packDepth * 0.52],
            [sgn * 0.132 * S, packCenterY + 0.24 * S, packBackZ - L.packDepth * 0.62]
        ];
        trunk.upperTorsoHost.add(makeMesh(`exhaust_pipe_${sgn > 0 ? 'l' : 'r'}`, makeTaperedTube(pipePts, [0.014 * S, 0.013 * S, 0.017 * S], 10, 8), matBrass));
    }

    const coreTube = makeMesh('aether_boiler_core', new THREE.CylinderGeometry(0.024 * S, 0.024 * S, 0.13 * S, 10), matCore, false);
    coreTube.position.set(0, packCenterY + 0.03 * S, packBackZ - L.packDepth * 0.84);
    trunk.upperTorsoHost.add(coreTube);

    const octPts = [];
    for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        octPts.push([Math.cos(a) * L.rGauge, Math.sin(a) * L.rGauge]);
    }
    const gaugeHousing = makeMesh('pack_pressure_gauge', makeBeveledExtrude(octPts, 0.026 * S, 0.005 * S, { axis: 'z', bevelSegments: 2 }), matBrass);
    gaugeHousing.position.set(0, packCenterY - 0.055 * S, packBackZ - L.packDepth * 0.86);
    trunk.upperTorsoHost.add(gaugeHousing);
    mountSurfaceDecal('pack_gauge_dial', gaugeHousing, matGaugeDecal, [L.rGauge * 1.72, L.rGauge * 1.72], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const flywheelPivot = mountPivotAtLocal('flywheel_pivot', trunk.upperTorsoHost, [0, packCenterY + 0.04 * S, packBackZ - L.packDepth * 0.96], {
        role: 'clockwork_flywheel', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 24, spinAxis: 'z' }
    });
    const gearGeo = bakeConvexEdgeHighlight(makeBeveledExtrude(makeCogPoints(10, L.rGear, L.rGear * 0.76, 0.45), 0.016 * S, 0.003 * S, { axis: 'z', bevelSegments: 1 }), 0.12);
    const gearMesh = markNamedPart(makeMesh('clockwork_flywheel', gearGeo, matBrass));
    attachCenteredSpinMesh(flywheelPivot, gearMesh, 'z');
    gearGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarProfile = [[0.064 * S, 0], [0.088 * S, 0.008 * S], [0.094 * S, 0.042 * S], [0.072 * S, 0.048 * S], [0.062 * S, 0.036 * S], [0.064 * S, 0]];
    const collarMesh = makeMesh('captain_collar', makeLatheProfile(collarProfile, 16), matCoat);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.012 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);

    const cravatPin = makeMesh('cravat_brass_pin', makeRoundedBox(0.036 * S, 0.054 * S, 0.022 * S, 0.008 * S, 2, 2.5), matVest);
    cravatPin.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.028 * S), L.torsoD * 0.44);
    trunk.upperTorsoHost.add(cravatPin);

    const headMesh = markNamedPart(makeMesh('captain_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: L.rEye, irisColor: coreHex, highlightStyle: 'anime_dual', showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -L.rEye * 0.22 });

        const blush = makeMesh(`cheek_blush_${sgn > 0 ? 'l' : 'r'}`, makeRoundedBox(0.036 * S, 0.018 * S, 0.008 * S, 0.006 * S, 1, 2.2), matBlush, false);
        snapToSurface(blush, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S });
    }

    const stachePts = [
        [-0.088 * S, -0.010 * S, -0.016 * S], [-0.048 * S, -0.018 * S, 0.008 * S],
        [0, 0, 0.014 * S], [0.048 * S, -0.018 * S, 0.008 * S], [0.088 * S, -0.010 * S, -0.016 * S]
    ];
    const stacheGeo = makeTaperedTube(stachePts, [0.007 * S, 0.018 * S, 0.016 * S, 0.018 * S, 0.007 * S], 14, 8, { profile: 'round' });
    const stacheAnchor = evalVinylHeadPoint(L.headH, 0, -24, 0.006 * S);
    const mustacheMesh = makeMesh('captain_mustache', stacheGeo, matHair);
    mustacheMesh.position.set(stacheAnchor[0], L.headH * 0.46 + stacheAnchor[1], stacheAnchor[2]);
    trunk.headPivot.add(mustacheMesh);

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'chiseled_bridge', mouthStyle: 'stoic_line',
        extraFeatureMeshes: [{ mesh: mustacheMesh, partRole: 'beard' }]
    });

    const hair = buildStylizedHairstyle(L.headH, 'knight_parted', matHair, {
        hasAhoge: headgearStyle === 'goggles_only', underHelmet: headgearStyle === 'aviator_cap'
    });
    hair.group.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(hair.group);

    const addForeheadGoggles = (parentGroup, yOff, zOff, tiltX) => {
        const gGroup = new THREE.Group();
        gGroup.name = 'aviator_goggles_group';
        gGroup.position.set(0, yOff, zOff);
        gGroup.rotation.x = tiltX;
        for (const sgn of [-1, 1]) {
            const frame = makeMesh(`goggle_frame_${sgn > 0 ? 'l' : 'r'}`, new THREE.CylinderGeometry(L.rLens * 1.12, L.rLens * 1.16, 0.036 * S, 14), matBrass);
            frame.rotation.x = Math.PI * 0.5;
            frame.position.set(sgn * 0.062 * S, 0, 0);
            gGroup.add(frame);

            const lens = makeMesh(`goggle_lens_${sgn > 0 ? 'l' : 'r'}`, new THREE.CylinderGeometry(L.rLens * 0.88, L.rLens * 0.88, 0.014 * S, 12), matLens, false);
            lens.rotation.x = Math.PI * 0.5;
            lens.position.set(sgn * 0.062 * S, 0, 0.014 * S);
            gGroup.add(lens);

            const coreRing = makeMesh(`goggle_glow_${sgn > 0 ? 'l' : 'r'}`, new THREE.TorusGeometry(L.rLens * 0.96, 0.004 * S, 6, 14), matCore, false);
            coreRing.position.set(sgn * 0.062 * S, 0, 0.019 * S);
            gGroup.add(coreRing);
        }
        const bridge = makeMesh('goggle_bridge', makeRoundedBox(0.052 * S, 0.016 * S, 0.018 * S, 0.004 * S, 1, 2.2), matLeather);
        gGroup.add(bridge);
        parentGroup.add(gGroup);
    };

    if (headgearStyle === 'captain_hat') {
        const hatGroup = makeOffsetGroup(trunk.headPivot, 'captain_hat_offset', { rot: [-0.08, 0, -0.07], pos: [0, L.headH * 0.86, 0.008 * S] });
        const crownProfile = [
            [0, 0], [0.195 * S, 0], [0.205 * S, 0.038 * S], [0.238 * S, 0.115 * S],
            [0.215 * S, 0.148 * S], [0.12 * S, 0.162 * S], [0, 0.166 * S]
        ];
        hatGroup.add(markNamedPart(makeMesh('captain_hat_crown', makeLatheProfile(crownProfile, 18), matCoat)));
        const bandProfile = [[0.198 * S, 0.004 * S], [0.214 * S, 0.008 * S], [0.218 * S, 0.044 * S], [0.202 * S, 0.044 * S], [0.198 * S, 0.004 * S]];
        hatGroup.add(makeMesh('captain_hat_band', makeLatheProfile(bandProfile, 18), matBrass));

        const brimPts = [[-0.175 * S, 0], [-0.14 * S, 0.105 * S], [0, 0.145 * S], [0.14 * S, 0.105 * S], [0.175 * S, 0], [0.12 * S, -0.03 * S], [-0.12 * S, -0.03 * S]];
        const brimMesh = makeMesh('captain_hat_brim', makeBeveledExtrude(brimPts, 0.016 * S, 0.005 * S, { axis: 'y', bevelSegments: 2 }), matLeather);
        brimMesh.position.set(0, 0.008 * S, 0.14 * S);
        brimMesh.rotation.x = 0.22;
        hatGroup.add(brimMesh);

        const badge = makeMesh('hat_brass_emblem', makeRoundedBox(0.068 * S, 0.052 * S, 0.018 * S, 0.008 * S, 2, 2.4), matBrass);
        badge.position.set(0, 0.092 * S, 0.218 * S);
        hatGroup.add(badge);
        addForeheadGoggles(hatGroup, 0.042 * S, 0.212 * S, -0.14);
    } else if (headgearStyle === 'aviator_cap') {
        const capGeo = makeHelmetShell(L.headH, { style: 'open_face', expand: 1.07, wallThick: 0.018 * S, faceOpenHalfWDeg: 62, faceTopElevDeg: 34 });
        const capMesh = markNamedPart(makeMesh('aviator_flight_cap', capGeo, matLeather));
        capMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(capMesh);
        for (const sgn of [-1, 1]) {
            const earCup = makeMesh(`aviator_earcup_${sgn > 0 ? 'l' : 'r'}`, new THREE.CylinderGeometry(0.046 * S, 0.042 * S, 0.032 * S, 12), matBrass);
            earCup.rotation.z = Math.PI * 0.5;
            earCup.position.set(sgn * (L.headRx * 1.08), L.headH * 0.44, -0.01 * S);
            trunk.headPivot.add(earCup);
        }
        addForeheadGoggles(trunk.headPivot, L.headH * 0.72, L.headRz * 1.04, -0.26);
    } else {
        const strapBand = makeMesh('goggle_head_strap', new THREE.TorusGeometry(L.headRx * 1.02, 0.014 * S, 8, 20), matLeather);
        strapBand.rotation.x = Math.PI * 0.5 - 0.16;
        strapBand.position.set(0, L.headH * 0.70, -0.008 * S);
        trunk.headPivot.add(strapBand);
        addForeheadGoggles(trunk.headPivot, L.headH * 0.72, L.headRz * 1.03, -0.24);
    }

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

        const cuffGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.008 * S });
        arm.lowerAttachFrame.add(makeMesh(`gauntlet_cuff_${side}`, cuffGeo, matLeather));
        const cuffTrim = makeMesh(`cuff_brass_band_${side}`, new THREE.TorusGeometry(0.052 * S, 0.007 * S, 8, 14), matBrass);
        cuffTrim.rotation.x = Math.PI * 0.5;
        cuffTrim.position.set(0, -L.lowerArmLen * 0.42, 0);
        arm.lowerAttachFrame.add(cuffTrim);

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matLeather, { lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier === 1) {
            const ep = makeMesh(`epaulette_${side}`, makeRoundedBox(0.095 * S, 0.022 * S, 0.058 * S, 0.008 * S, 2, 2.4), matBrass);
            ep.position.set(sgn * (L.shoulderHalfW - 0.01 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.048 * S), 0);
            ep.rotation.z = -sgn * 0.22;
            trunk.upperTorsoHost.add(ep);
        } else {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = 0.125 * S * (0.88 + pauldronsTier * 0.10);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, 0.135 * S, 0.022 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.72 }), 0.12);
            const pMesh = makeMesh(`pauldron_${side}`, pGeo, matBrass);
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (pauldronsTier >= 3) {
                const subPlate = makeMesh(`pauldron_tier2_${side}`, makeRoundedBox(pW * 0.78, 0.024 * S, 0.105 * S, 0.009 * S, 2, 2.3), matCopper);
                subPlate.position.set(sgn * (pW * 0.42), 0.042 * S, 0);
                subPlate.rotation.z = -sgn * 0.36;
                pPivot.add(subPlate);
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

        const kneePad = makeMesh(`knee_guard_${side}`, makeCurvedPatch(0.072 * S, 0.068 * S, 0.016 * S, 10, 6, { oval: 0.8 }), matBrass);
        kneePad.position.set(0, -0.01 * S, 0.056 * S);
        leg.lowerAttachFrame.add(kneePad);

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matLeather, sole: matSole, hardware: matBrass }, { leg, soleH: L.soleH, scale: S });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), packBackZ - L.packDepth * 0.92], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_holster_r', trunk.hipsPivot, [-(pelvisW * 0.54), 0.01 * S, 0.02 * S], [0, -Math.PI * 0.5, 0], {
        accepts: ['weapon_ranged', 'tool']
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.54, 0.02 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });

    addAutoCollider(animGroup, { name: 'col_captain_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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