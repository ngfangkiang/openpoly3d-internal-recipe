// Asset: subterranean_crystal_miner | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Blueprint: Vinyl-chibi subterranean crystal miner with articulated headlamp rig, hard hat, and glowing crystal ore pack.
// Rig: biped_humanoid (11-joint / standard_15 tiered) + headlamp_pivot + visor_pivot + pauldron_l/r_pivot.

export const meta = {
    id: 'subterranean_crystal_miner',
    name: 'Subterranean Crystal Miner with Headlamp Rig',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'articulated_headlamp'],
    sceneTags: ['character', 'miner', 'cave', 'crystal', 'headlamp', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'amethyst_delver', options: ['amethyst_delver', 'cobalt_prospector', 'amber_deepcore'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.12, min: 0.94, max: 1.24, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'headlamp_rig', options: ['headlamp_rig', 'dual_beacon_helm', 'goggle_visor'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.2, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Amethyst Delver',
            values: { colorway: 'amethyst_delver', accentColor: '', buildWidth: 1.12, pauldronsTier: 2, headgearStyle: 'headlamp_rig', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Tunnel Scout',
            values: { colorway: 'cobalt_prospector', accentColor: '', buildWidth: 0.94, pauldronsTier: 1, headgearStyle: 'goggle_visor', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Deepcore Foreman',
            values: { colorway: 'amber_deepcore', accentColor: '', buildWidth: 1.24, pauldronsTier: 3, headgearStyle: 'dual_beacon_helm', nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Cavern Glow',
            values: { colorway: 'amethyst_delver', accentColor: '#00E5FF', buildWidth: 1.12, pauldronsTier: 2, headgearStyle: 'dual_beacon_helm', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Goggle Prospector',
            values: { colorway: 'cobalt_prospector', accentColor: '#FF9E2C', buildWidth: 1.06, pauldronsTier: 3, headgearStyle: 'goggle_visor', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['crystal_mining_pickaxe', 'subterranean_ore_cart', 'glowing_amethyst_cluster', 'cave_timber_support_arch'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        rand, clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeGroup, makeRoundedBox, makeLatheProfile, makeTaperedTube,
        makeCurvedPatch, makeFaceted, bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint,
        makeHelmetShell, makeHelmetVisor, makeStrutBetween, mountPivotAtLocal, makeOffsetGroup,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap, buildStylizedEye,
        buildHumanoidFacialFeatures, buildStylizedHairstyle, makeSkinnedLimb,
        makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface, registerJoint,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['amethyst_delver', 'cobalt_prospector', 'amber_deepcore'], 'amethyst_delver');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.94, 1.24, 1.12);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['headlamp_rig', 'dual_beacon_helm', 'goggle_visor'], 'headlamp_rig');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.2, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        amethyst_delver: {
            suit: '#3B5B78', leather: '#5A3A22', helmet: '#D99B26', brass: '#D4A24C',
            iron: '#3A414A', skin: '#F4C6A8', hair: '#3B2820', crystal: '#B55CFF', lamp: '#FFE29A'
        },
        cobalt_prospector: {
            suit: '#4A5D52', leather: '#4B3222', helmet: '#2F6FD6', brass: '#B8C4D0',
            iron: '#343B44', skin: '#F2C1A0', hair: '#262A34', crystal: '#00E5FF', lamp: '#FFF0B8'
        },
        amber_deepcore: {
            suit: '#6B4236', leather: '#3F2A1D', helmet: '#C94B3B', brass: '#E0A948',
            iron: '#333840', skin: '#EBC0A2', hair: '#2E231D', crystal: '#FF9E2C', lamp: '#FFE6A0'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.amethyst_delver;
    const crystalHex = resolveHex(accentColor, pal.crystal);
    const lampHex = pal.lamp;

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.34 * S * buildWidth,
        torsoD: 0.245 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.455 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.195 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.096 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.048 * S,
        packW: 0.24 * S * (0.92 + pauldronsTier * 0.06),
        packH: 0.27 * S,
        packD: 0.135 * S
    });

    const matSkin = makeMat('mat_miner_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matSuit = makeMat('mat_miner_suit', 'cloth_accent', { color: pal.suit, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_miner_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matHelmet = makeMat('mat_miner_helmet', 'primary_surface', { color: pal.helmet, roughness: 0.44, metalness: 0.06 });
    const matBrass = makeMat('mat_miner_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35 });
    const matIron = makeMat('mat_miner_iron', 'metal_hardware', { color: pal.iron, roughness: 0.32, metalness: 0.54, hdrMetalness: 0.84 });
    const matHair = makeMat('mat_miner_hair', 'primary_surface', { color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72 });
    const matBlush = makeMat('mat_miner_blush', 'organic_skin', { color: '#FF8A80', roughness: 0.50, metalness: 0.0 });
    const matGlass = makeMat('mat_miner_glass', 'glass_clear', {
        color: '#8FD3F4', roughness: 0.10, metalness: 0.12, transparent: true, opacity: 0.50, depthWrite: false, side: THREE.FrontSide
    });
    const matCrystal = makeMat('mat_miner_crystal', 'emissive_core', {
        color: crystalHex, roughness: 0.14, metalness: 0.14,
        emissive: crystalHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: crystalHex, dayEmissiveIntensity: 0.30,
        nightEmissive: crystalHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    const matLamp = makeMat('mat_miner_lamp', 'emissive_core', {
        color: lampHex, roughness: 0.12, metalness: 0.08,
        emissive: lampHex, emissiveIntensity: nightMode ? 1.65 : 0.45,
        dayEmissive: lampHex, dayEmissiveIntensity: 0.45,
        nightEmissive: lampHex, nightEmissiveIntensity: 1.65, nightUseAccent: false
    });

    const decalGaugeMat = makeCanvasDecal('decal_miner_gauge', (ctx, w, h) => {
        ctx.fillStyle = '#FFF6E5';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#3A414A';
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 8; i++) {
            const a = -Math.PI * 0.8 + (i / 7) * Math.PI * 1.6;
            ctx.strokeStyle = i >= 6 ? '#C93B4B' : '#3A414A';
            ctx.lineWidth = w * 0.03;
            ctx.beginPath();
            ctx.moveTo(w * 0.5 + Math.cos(a) * w * 0.28, h * 0.5 + Math.sin(a) * h * 0.28);
            ctx.lineTo(w * 0.5 + Math.cos(a) * w * 0.38, h * 0.5 + Math.sin(a) * h * 0.38);
            ctx.stroke();
        }
        ctx.strokeStyle = '#C93B4B';
        ctx.lineWidth = w * 0.045;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.5);
        ctx.lineTo(w * 0.72, h * 0.32);
        ctx.stroke();
        ctx.fillStyle = '#3A414A';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.07, 0, Math.PI * 2);
        ctx.fill();
        ctx.font = `bold ${Math.round(w * 0.13)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('BAR', w * 0.5, h * 0.76, w * 0.5);
    }, { size: 256, clipCircle: true, roughness: 0.25, metalness: 0.05 });

    const decalBatteryMat = makeCanvasDecal('decal_miner_battery', (ctx, w, h) => {
        ctx.fillStyle = '#252B33';
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.05;
        ctx.strokeRect(w * 0.06, h * 0.08, w * 0.88, h * 0.84);
        const bars = 4;
        for (let i = 0; i < bars; i++) {
            ctx.fillStyle = i < 3 ? '#3FB950' : '#FF9E2C';
            const bx = w * 0.14 + i * (w * 0.19);
            ctx.fillRect(bx, h * 0.22, w * 0.14, h * 0.34);
        }
        ctx.fillStyle = '#FFF6E5';
        ctx.font = `bold ${Math.round(h * 0.18)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('CELL 12V', w * 0.5, h * 0.80, w * 0.78);
    }, { width: 256, height: 128, transparent: false, roughness: 0.32, metalness: 0.08, nightEmissive: '#3FB950', nightEmissiveIntensity: 0.7 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.amethyst_delver;
        const cHex = rHex(applied.accentColor, p.crystal);
        if (matByName.mat_miner_suit) matByName.mat_miner_suit.color.set(p.suit);
        if (matByName.mat_miner_leather) matByName.mat_miner_leather.color.set(p.leather);
        if (matByName.mat_miner_helmet) matByName.mat_miner_helmet.color.set(p.helmet);
        if (matByName.mat_miner_brass) matByName.mat_miner_brass.color.set(p.brass);
        if (matByName.mat_miner_iron) matByName.mat_miner_iron.color.set(p.iron);
        if (matByName.mat_miner_skin) matByName.mat_miner_skin.color.set(p.skin);
        if (matByName.mat_miner_hair) matByName.mat_miner_hair.color.set(p.hair);
        if (matByName.mat_miner_crystal) {
            matByName.mat_miner_crystal.color.set(cHex);
            setDayEmissive(matByName.mat_miner_crystal, cHex, 0.30);
            setNightEmissive(matByName.mat_miner_crystal, cHex, 1.45);
        }
        if (matByName.mat_miner_lamp) {
            matByName.mat_miner_lamp.color.set(p.lamp);
            setDayEmissive(matByName.mat_miner_lamp, p.lamp, 0.45);
            setNightEmissive(matByName.mat_miner_lamp, p.lamp, 1.65);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.070 * S * 1.32);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.044 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matSuit);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('miner_torso', torsoSpec.makeTorsoGeo(), matSuit));
    trunk.torsoPivot.add(torsoMesh);

    const vestGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.92, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 20, lapelFlare: 0.012 * S, hemFlare: 0.018 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('miner_canvas_vest', vestGeo, matLeather)));
    vestGeo.dispose();

    const chestGuardGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.54, L.torsoH * 0.88, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.015 * S
    });
    const chestGuard = markNamedPart(makeMesh('miner_chest_guard', chestGuardGeo, matIron));
    chestGuard.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(chestGuard);
    chestGuardGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.05 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('miner_utility_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.092 * S, 0, 0.004 * S);
    const buckleGeo = makeRoundedBox(0.062 * S, 0.052 * S, 0.022 * S, 0.008 * S, 2, 2.5);
    const buckle = makeMesh('miner_belt_buckle', buckleGeo, matBrass, false);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);
    buckleGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.082 * S, -1.18, 0.018 * S);
    const pouchGeo = makeRoundedBox(0.072 * S, 0.088 * S, 0.052 * S, 0.014 * S, 2, 2.3);
    const samplePouch = markNamedPart(makeMesh('belt_sample_pouch', pouchGeo, matLeather));
    samplePouch.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    samplePouch.rotation.y = -1.18;
    trunk.torsoPivot.add(samplePouch);
    pouchGeo.dispose();

    const pouchCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(0.004 * S, 0.014 * S, 0.048 * S, 6)), 0.18);
    const pouchCrystal = makeMesh('pouch_sample_crystal', pouchCrystalGeo, matCrystal, false);
    pouchCrystal.position.set(0, 0.048 * S, 0);
    pouchCrystal.rotation.z = -0.18;
    samplePouch.add(pouchCrystal);
    pouchCrystalGeo.dispose();

    const ropePos = torsoSpec.evalOuterSurfaceAt(0.078 * S, 1.24, 0.018 * S);
    const ropePts = [];
    for (let i = 0; i <= 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        ropePts.push([Math.cos(a) * 0.008 * S, Math.sin(a) * 0.044 * S, Math.cos(a) * 0.036 * S]);
    }
    const ropeGeo = makeTaperedTube(ropePts, 0.010 * S, 16, 8, { closed: true });
    const ropeCoil = makeMesh('hip_rope_coil', ropeGeo, matHelmet);
    ropeCoil.position.set(ropePos[0], ropePos[1] - 0.025 * S, ropePos[2]);
    trunk.torsoPivot.add(ropeCoil);
    ropeGeo.dispose();

    const bandolierStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, 0.56, 0.008 * S);
    const bandolierEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -0.92, 0.008 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, bandolierStart, bandolierEnd, {
        mode: 'cross_chest', clearance: 0.012 * S, strapWidth: 0.042 * S, strapThick: 0.012 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('miner_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const rGauge = 0.028 * S;
    const gaugePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0.34, 0.010 * S);
    const gaugeBezelGeo = makeLatheProfile([
        [0, 0], [rGauge * 1.12, 0], [rGauge * 1.16, 0.012 * S],
        [rGauge * 1.04, 0.022 * S], [rGauge * 0.86, 0.022 * S], [0, 0.018 * S]
    ], 16);
    const gaugeBezel = makeMesh('chest_pressure_gauge', gaugeBezelGeo, matBrass, false);
    gaugeBezel.rotation.set(Math.PI * 0.5, 0, -0.34);
    gaugeBezel.position.set(gaugePos[0], trunk.toUpperTorsoY(gaugePos[1]), gaugePos[2]);
    trunk.upperTorsoHost.add(gaugeBezel);
    gaugeBezelGeo.dispose();
    mountSurfaceDecal('chest_gauge_dial', gaugeBezel, decalGaugeMat, [rGauge * 1.62, rGauge * 1.62], {
        face: '+y', shape: 'circle', surfaceOffset: 0.003 * S, parent: gaugeBezel
    });

    const collarGeo = makeLatheProfile([
        [0, 0], [0.072 * S, 0], [0.088 * S, 0.016 * S], [0.082 * S, 0.042 * S], [0.068 * S, 0.046 * S], [0, 0.046 * S]
    ], 16);
    const neckCollar = makeMesh('miner_neck_collar', collarGeo, matLeather);
    neckCollar.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.018 * S), 0);
    trunk.upperTorsoHost.add(neckCollar);
    collarGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.016 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headCenterY = L.headH * 0.46;
    const headMesh = markNamedPart(makeMesh('miner_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, headCenterY, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.066 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: crystalHex, showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = makeRoundedBox(0.032 * S, 0.016 * S, 0.008 * S, 0.006 * S, 2, 2.2);
        const blushMesh = makeMesh(`blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.002 * S });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'broad_veteran', mouthStyle: 'stoic_line'
    });

    const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
    hair.group.position.set(0, headCenterY, 0);
    trunk.headPivot.add(hair.group);

    const helmCfg = {
        style: 'hard_hat',
        expand: 1.07,
        crownExpand: 1.12,
        sideExpand: 1.08,
        backExpand: 1.09,
        wallThick: 0.018 * S,
        brimWidth: 0.038 * S,
        crownRidge: 0.022 * S,
        frontCutRatio: 0.24,
        sideCutRatio: 0.06,
        backCutRatio: -0.14
    };
    const helmetGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.10);
    const helmetMesh = markNamedPart(makeMesh('miner_hard_hat', helmetGeo, matHelmet));
    helmetMesh.position.set(0, headCenterY, 0);
    trunk.headPivot.add(helmetMesh);
    helmetGeo.dispose();

    const crestPts = [];
    for (let i = 0; i <= 8; i++) {
        const el = 38 + (i / 8) * 102;
        const az = el <= 90 ? 0 : 180;
        const elAdj = el <= 90 ? el : 180 - el;
        const pt = evalVinylHeadPoint(L.headH, az, elAdj, 0.036 * S);
        crestPts.push([pt[0], pt[1] + headCenterY, pt[2]]);
    }
    const crestGeo = makeTaperedTube(crestPts, 0.014 * S, 16, 8, { profile: 'd_trim', aspect: 1.35, widthHint: [1, 0, 0] });
    trunk.headPivot.add(makeMesh('helmet_brass_crest', crestGeo, matBrass));
    crestGeo.dispose();

    const browPt = evalVinylHeadPoint(L.headH, 0, 34, 0.042 * S);
    const headlampPivot = mountPivotAtLocal('headlamp_pivot', trunk.headPivot, [0, headCenterY + browPt[1], browPt[2]], {
        role: 'headlamp_tilt', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-35, 25] }
    });
    const headlampOffset = makeOffsetGroup(headlampPivot, 'headlamp_offset', { rot: [0.08, 0, 0] });

    const bracketGeo = makeRoundedBox(0.076 * S, 0.046 * S, 0.034 * S, 0.008 * S, 2, 2.4);
    const lampBracket = makeMesh('headlamp_bracket', bracketGeo, matIron);
    lampBracket.position.set(0, 0, -0.010 * S);
    headlampOffset.add(lampBracket);
    bracketGeo.dispose();

    const rLamp = headgearStyle === 'goggle_visor' ? 0.034 * S : 0.044 * S;
    const lampBodyGeo = makeLatheProfile([
        [0, 0], [rLamp * 0.72, 0], [rLamp * 0.86, 0.022 * S],
        [rLamp * 1.12, 0.056 * S], [rLamp * 1.05, 0.068 * S], [rLamp * 0.86, 0.068 * S],
        [rLamp * 0.80, 0.052 * S], [0, 0.048 * S]
    ], 18);
    const lampBody = markNamedPart(makeMesh('headlamp_housing', lampBodyGeo, matBrass));
    lampBody.rotation.x = Math.PI * 0.5;
    lampBody.position.set(0, 0.004 * S, 0.002 * S);
    headlampOffset.add(lampBody);
    lampBodyGeo.dispose();

    const lampCoreGeo = new THREE.SphereGeometry(rLamp * 0.72, 14, 10);
    const lampCore = markNamedPart(makeMesh('headlamp_emitter_core', lampCoreGeo, matLamp, false));
    lampCore.scale.set(1, 1, 0.45);
    lampCore.position.set(0, 0.004 * S, 0.050 * S);
    headlampOffset.add(lampCore);
    lampCoreGeo.dispose();

    const lampLensGeo = new THREE.SphereGeometry(rLamp * 0.88, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.5);
    const lampLens = makeMesh('headlamp_glass_lens', lampLensGeo, matGlass, false);
    lampLens.rotation.x = Math.PI * 0.5;
    lampLens.position.set(0, 0.004 * S, 0.058 * S);
    headlampOffset.add(lampLens);
    lampLensGeo.dispose();

    for (const sgn of [-1, 1]) {
        const knobGeo = new THREE.CylinderGeometry(0.011 * S, 0.011 * S, 0.018 * S, 8);
        const knob = makeMesh(`headlamp_thumbscrew_${sgn > 0 ? 'l' : 'r'}`, knobGeo, matBrass, false);
        knob.rotation.z = Math.PI * 0.5;
        knob.position.set(sgn * 0.044 * S, 0, 0.004 * S);
        headlampOffset.add(knob);
        knobGeo.dispose();
    }

    const cablePts = [
        evalVinylHeadPoint(L.headH, -18, 32, 0.042 * S),
        evalVinylHeadPoint(L.headH, -62, 26, 0.036 * S),
        evalVinylHeadPoint(L.headH, -118, 18, 0.034 * S),
        evalVinylHeadPoint(L.headH, -166, 12, 0.032 * S)
    ].map((p) => [p[0], p[1] + headCenterY, p[2]]);
    const helmCableGeo = makeTaperedTube(cablePts, 0.008 * S, 16, 8);
    trunk.headPivot.add(makeMesh('headlamp_power_cable', helmCableGeo, matIron));
    helmCableGeo.dispose();

    const rearClipPt = evalVinylHeadPoint(L.headH, 180, 14, 0.026 * S);
    const rearClipGeo = makeRoundedBox(0.068 * S, 0.044 * S, 0.026 * S, 0.008 * S, 2, 2.3);
    const rearClip = makeMesh('helmet_rear_battery_clip', rearClipGeo, matIron);
    rearClip.position.set(rearClipPt[0], rearClipPt[1] + headCenterY, rearClipPt[2]);
    trunk.headPivot.add(rearClip);
    rearClipGeo.dispose();

    if (headgearStyle === 'headlamp_rig') {
        const sidePodPt = evalVinylHeadPoint(L.headH, -48, 22, 0.036 * S);
        const sidePodGeo = makeLatheProfile([
            [0, 0], [0.018 * S, 0], [0.022 * S, 0.042 * S], [0.017 * S, 0.052 * S], [0, 0.052 * S]
        ], 12);
        const sidePod = markNamedPart(makeMesh('helmet_crystal_scanner', sidePodGeo, matIron));
        sidePod.rotation.set(Math.PI * 0.5, 0, 0.35);
        sidePod.position.set(sidePodPt[0], sidePodPt[1] + headCenterY, sidePodPt[2]);
        trunk.headPivot.add(sidePod);
        sidePodGeo.dispose();

        const scanLens = makeMesh('scanner_lens_glow', new THREE.SphereGeometry(0.013 * S, 10, 8), matCrystal, false);
        scanLens.position.set(0, 0.050 * S, 0);
        sidePod.add(scanLens);
    } else if (headgearStyle === 'dual_beacon_helm') {
        for (const sgn of [-1, 1]) {
            const auxPt = evalVinylHeadPoint(L.headH, sgn * 48, 28, 0.038 * S);
            const auxGeo = makeLatheProfile([
                [0, 0], [0.020 * S, 0], [0.028 * S, 0.046 * S], [0.024 * S, 0.054 * S], [0, 0.050 * S]
            ], 12);
            const auxLamp = markNamedPart(makeMesh(`helmet_aux_lamp_${sgn > 0 ? 'l' : 'r'}`, auxGeo, matBrass));
            auxLamp.rotation.set(Math.PI * 0.5, 0, -sgn * 0.25);
            auxLamp.position.set(auxPt[0], auxPt[1] + headCenterY, auxPt[2]);
            trunk.headPivot.add(auxLamp);
            auxGeo.dispose();

            const auxCore = makeMesh(`aux_lamp_core_${sgn > 0 ? 'l' : 'r'}`, new THREE.SphereGeometry(0.018 * S, 10, 8), matLamp, false);
            auxCore.scale.set(1, 0.45, 1);
            auxCore.position.set(0, 0.050 * S, 0);
            auxLamp.add(auxCore);
        }
        const sonarPt = evalVinylHeadPoint(L.headH, 0, 82, 0.040 * S);
        const sonarGeo = makeRoundedBox(0.024 * S, 0.068 * S, 0.052 * S, 0.008 * S, 2, 2.3);
        const sonarFin = markNamedPart(makeMesh('helmet_sonar_fin', sonarGeo, matIron));
        sonarFin.position.set(sonarPt[0], sonarPt[1] + headCenterY, sonarPt[2]);
        trunk.headPivot.add(sonarFin);
        sonarGeo.dispose();
    } else if (headgearStyle === 'goggle_visor') {
        const visorPivotRel = [0, 0.042 * S, 0.018 * S];
        const visorPivot = mountPivotAtLocal('visor_pivot', trunk.headPivot, [0, headCenterY + visorPivotRel[1], visorPivotRel[2]], {
            role: 'visor_hinge', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-55, 0] }
        });
        const visorOffset = makeOffsetGroup(visorPivot, 'visor_offset', { rot: [-0.08, 0, 0] });
        const visorGeo = makeHelmetVisor(L.headH, {
            ...helmCfg,
            visorStyle: 'combat_goggle',
            faceOpenHalfWDeg: 56,
            faceTopElevDeg: 22,
            faceBotElevDeg: -14,
            pivotOrigin: visorPivotRel
        });
        const visorMesh = markNamedPart(makeMesh('miner_goggle_visor', visorGeo, matGlass, false));
        visorOffset.add(visorMesh);
        visorGeo.dispose();
    }

    const packGroup = makeGroup('ore_backpack_assembly');
    const packZ = -(L.torsoD * 0.5 + L.packD * 0.44);
    packGroup.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.56), packZ);
    trunk.upperTorsoHost.add(packGroup);

    const crateGeo = makeRoundedBox(L.packW, L.packH, L.packD, 0.020 * S, 2, 2.3);
    const crateMesh = markNamedPart(makeMesh('ore_pack_frame', crateGeo, matIron));
    packGroup.add(crateMesh);
    crateGeo.dispose();

    const rimGeo = makeRoundedBox(L.packW + 0.018 * S, 0.030 * S, L.packD + 0.018 * S, 0.010 * S, 2, 2.4);
    const rimMesh = makeMesh('ore_pack_top_rim', rimGeo, matBrass);
    rimMesh.position.set(0, L.packH * 0.46, 0);
    packGroup.add(rimMesh);
    rimGeo.dispose();

    const rBattery = 0.036 * S;
    const batteryGeo = makeLatheProfile([
        [0, 0], [rBattery, 0], [rBattery * 1.04, 0.012 * S],
        [rBattery, L.packW * 0.78], [rBattery * 0.90, L.packW * 0.84], [0, L.packW * 0.84]
    ], 14);
    const batteryCell = markNamedPart(makeMesh('ore_pack_battery_cell', batteryGeo, matBrass));
    batteryCell.rotation.z = Math.PI * 0.5;
    batteryCell.position.set(L.packW * 0.42, -L.packH * 0.42, -L.packD * 0.24);
    packGroup.add(batteryCell);
    batteryGeo.dispose();

    mountSurfaceDecal('ore_pack_battery_meter', crateMesh, decalBatteryMat, [L.packW * 0.66, L.packH * 0.34], {
        face: '-z', surfaceOffset: 0.005 * S, offsetUV: [0, -0.02 * S], parent: packGroup
    });

    for (const sgn of [-1, 1]) {
        makeStrutBetween(
            `pack_harness_strut_${sgn > 0 ? 'l' : 'r'}`,
            [sgn * L.packW * 0.36, L.packH * 0.34, L.packD * 0.36],
            [sgn * L.packW * 0.38, L.packH * 0.32, L.packD * 0.88],
            0.014 * S, matLeather, { embed: 0.015 * S, parent: packGroup }
        );
    }

    const crystalCount = pauldronsTier + 2;
    for (let i = 0; i < crystalCount; i++) {
        const t = crystalCount > 1 ? (i / (crystalCount - 1)) - 0.5 : 0;
        const cH = (0.12 + (i % 2 === 0 ? 0.05 : 0.015) + rand() * 0.025) * S;
        const rCrystal = (0.024 + rand() * 0.008) * S;
        const cGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.CylinderGeometry(rCrystal * 0.18, rCrystal, cH, 6)), 0.22);
        const cMesh = makeMesh(`pack_crystal_spire_${i + 1}`, cGeo, matCrystal, false);
        cMesh.position.set(t * L.packW * 0.58, L.packH * 0.44 + cH * 0.34, (i % 2 === 0 ? -0.012 : 0.014) * S);
        cMesh.rotation.set(-0.14 - rand() * 0.16, rand() * 0.8, -t * 0.55 + (rand() - 0.5) * 0.12);
        packGroup.add(cMesh);
        cGeo.dispose();
    }

    const legLimitsScale = pauldronsTier >= 3 ? 0.78 : roleProfile.limitsScale;

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSuit, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.060 * S, rJoint: 0.050 * S, rEnd: 0.044 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 22, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(makeMesh(`gauntlet_cuff_${side}`, cuffGeo, matLeather));
        cuffGeo.dispose();

        const bandGeo = new THREE.CylinderGeometry(0.055 * S, 0.055 * S, 0.018 * S, 12);
        const wristBand = makeMesh(`wrist_brass_band_${side}`, bandGeo, matBrass, false);
        wristBand.position.set(0, -L.lowerArmLen * 0.68, 0);
        arm.lowerAttachFrame.add(wristBand);
        bandGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matLeather, {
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
                    limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
                }
            );
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.10);
            const pH = 0.135 * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.022 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.74 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matIron));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const rivetGeo = new THREE.SphereGeometry(0.010 * S, 8, 6);
            const rivet = makeMesh(`pauldron_rivet_${side}`, rivetGeo, matBrass, false);
            rivet.position.set(sgn * (pW * 0.42), 0.042 * S, 0.022 * S);
            pPivot.add(rivet);
            rivetGeo.dispose();

            if (pauldronsTier >= 3) {
                const trimGeo = makeRoundedBox(pW * 0.92, 0.024 * S, 0.095 * S, 0.008 * S, 2, 2.3);
                const trimBar = makeMesh(`pauldron_guard_bar_${side}`, trimGeo, matBrass);
                trimBar.rotation.z = -sgn * 0.42;
                trimBar.position.set(sgn * (pW * 0.48), -0.012 * S, 0);
                pPivot.add(trimBar);
                trimGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matSuit, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.070 * S, rJoint: 0.058 * S, rEnd: 0.050 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        const upperLegSpec = {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [Math.round(-42 * legLimitsScale), Math.round(32 * legLimitsScale)], z: side === 'l' ? [-10, 28] : [-28, 10] }
        };
        registerJoint(leg.upperBone, upperLegSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = makeRoundedBox(0.068 * S, 0.062 * S, 0.028 * S, 0.012 * S, 2, 2.4);
        const kneePad = makeMesh(`knee_pad_${side}`, kneeGeo, matIron);
        kneePad.position.set(0, -0.018 * S, 0.052 * S);
        leg.lowerAttachFrame.add(kneePad);
        kneeGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matLeather, sole: matIron, hardware: matBrass
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.98, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.62), -(L.torsoD * 0.5 + L.packD + 0.015 * S)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [L.hipSpreadX + 0.088 * S, 0.02 * S, -0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['weapon_melee', 'tool']
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [-(L.hipSpreadX + 0.088 * S), 0.02 * S, 0.02 * S], [0, -Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider(animGroup, { name: 'col_miner_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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