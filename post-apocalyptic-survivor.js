// Asset: post_apocalyptic_survivor | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Archetype: humanoid_character | Rig: biped_humanoid | Pivot: bottom-center

export const meta = {
    id: 'post_apocalyptic_survivor',
    name: 'Post-Apocalyptic Survivor',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'post_apocalyptic', 'survivor', 'wasteland', 'scavenger', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'wasteland_rust', options: ['wasteland_rust', 'toxic_stalker', 'desert_nomad'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.04, min: 0.88, max: 1.18, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'hood_goggles', options: ['hood_goggles', 'combat_visor', 'bare_mohawk'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.8, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: {
            label: 'Wasteland Scavenger',
            values: { colorway: 'wasteland_rust', accentColor: '', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'hood_goggles', nightMode: false, scale: 1.0 }
        },
        compact_min: {
            label: 'Agile Runner',
            values: { colorway: 'desert_nomad', accentColor: '', buildWidth: 0.88, pauldronsTier: 1, headgearStyle: 'bare_mohawk', nightMode: false, scale: 0.85 }
        },
        grand_max: {
            label: 'Heavy Juggernaut',
            values: { colorway: 'wasteland_rust', accentColor: '#FF9E2C', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'combat_visor', nightMode: false, scale: 1.2 }
        },
        night_or_state: {
            label: 'Rad Zone Stalker',
            values: { colorway: 'toxic_stalker', accentColor: '#39FF14', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'combat_visor', nightMode: true, scale: 1.0 }
        },
        alt_silhouette: {
            label: 'Dust Raider',
            values: { colorway: 'desert_nomad', accentColor: '#00E5FF', buildWidth: 0.94, pauldronsTier: 3, headgearStyle: 'bare_mohawk', nightMode: false, scale: 1.0 }
        }
    },
    relatedAssets: ['scrap_sawblade_machete', 'wasteland_scavenger_pack', 'rusted_fuel_drum_barricade', 'makeshift_watchtower'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHelmetShell, makeHelmetVisor, makeHoodShell,
        mountPivotAtLocal, inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures,
        buildStylizedHairstyle, makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        buildHumanoidScarf, makeCanvasDecal, mountSurfaceDecal, snapToSurface, registerJoint,
        registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['wasteland_rust', 'toxic_stalker', 'desert_nomad'], 'wasteland_rust');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.88, 1.18, 1.04);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['hood_goggles', 'combat_visor', 'bare_mohawk'], 'hood_goggles');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.8, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        wasteland_rust: {
            jacket: '#7A4E36', leather: '#4A3326', steel: '#6E7680', brass: '#C99545',
            scarf: '#A84A32', rubber: '#2C3036', skin: '#E8BC9E', hair: '#2E2622',
            tarp: '#586A54', fuel: '#B53B2E', glow: '#FF9E2C', iris: '#6A8B5E'
        },
        toxic_stalker: {
            jacket: '#3F4F44', leather: '#2C312D', steel: '#5B6570', brass: '#BFA054',
            scarf: '#4B6B52', rubber: '#22262A', skin: '#E4BCA2', hair: '#252932',
            tarp: '#48524A', fuel: '#C48B28', glow: '#39FF14', iris: '#3FB950'
        },
        desert_nomad: {
            jacket: '#B8986E', leather: '#5E402B', steel: '#7E8387', brass: '#D4A24C',
            scarf: '#C46D3B', rubber: '#33363B', skin: '#E6B594', hair: '#382A22',
            tarp: '#8E7A5B', fuel: '#9E3E2F', glow: '#00E5FF', iris: '#3C7FA6'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.wasteland_rust;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.345 * S * buildWidth,
        torsoD: 0.245 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.198 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.096 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.046 * S,
        packW: 0.25 * S * Math.min(1.12, buildWidth),
        packH: 0.27 * S,
        packD: 0.135 * S
    });

    const matSkin = makeMat('mat_surv_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matBlush = makeMat('mat_surv_blush', 'organic_skin', { color: '#E07A68', roughness: 0.48, metalness: 0.01 });
    const matJacket = makeMat('mat_surv_jacket', 'cloth_accent', { color: pal.jacket, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold' });
    const matScarf = makeMat('mat_surv_scarf', 'cloth_accent', { color: pal.scarf, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold' });
    const matTarp = makeMat('mat_surv_tarp', 'cloth_accent', { color: pal.tarp, roughness: 0.84, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_surv_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matRubber = makeMat('mat_surv_rubber', 'secondary_trim', { color: pal.rubber, roughness: 0.88, metalness: 0.02, microKind: 'rubber' });
    const matSteel = makeMat('mat_surv_steel', 'metal_hardware', { color: pal.steel, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microKind: 'panel_lines' });
    const matBrass = makeMat('mat_surv_brass', 'metal_hardware', { color: pal.brass, roughness: 0.26, metalness: 0.58, hdrMetalness: 0.90, hdrClearcoat: 0.3 });
    const matFuel = makeMat('mat_surv_fuel', 'primary_surface', { color: pal.fuel, roughness: 0.52, metalness: 0.14 });
    const matHair = makeMat('mat_surv_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matGlass = makeMat('mat_surv_glass', 'glass_clear', {
        color: '#88C8D8', roughness: 0.10, metalness: 0.28, transparent: true, opacity: 0.74, depthWrite: false, side: THREE.FrontSide
    });
    const matGlow = makeMat('mat_surv_glow', 'emissive_core', {
        color: glowHex, roughness: 0.14, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.25,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.25, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const matDecalHazard = makeCanvasDecal('decal_surv_hazard', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#2B2F36';
        ctx.fillRect(16, 16, w - 32, h - 32);
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = 10;
        ctx.strokeRect(22, 22, w - 44, h - 44);
        ctx.fillStyle = '#D4A24C';
        for (let i = -2; i < 6; i++) {
            ctx.beginPath();
            ctx.moveTo(i * 64, h - 24);
            ctx.lineTo(i * 64 + 34, h - 24);
            ctx.lineTo(i * 64 + 84, h - 88);
            ctx.lineTo(i * 64 + 50, h - 88);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#F2E8D5';
        ctx.font = 'bold 54px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('SEC-07', w * 0.5, h * 0.36, w - 64);
    }, { width: 256, height: 256, roughness: 0.78 });

    const matDecalRadDial = makeCanvasDecal('decal_surv_rad_dial', (ctx, w, h) => {
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rad = w * 0.44;
        ctx.fillStyle = '#1E242B';
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = 8;
        ctx.beginPath();
        ctx.arc(cx, cy, rad * 0.82, Math.PI * 0.8, Math.PI * 2.2);
        ctx.stroke();
        ctx.strokeStyle = '#F2E8D5';
        ctx.lineWidth = 6;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + rad * 0.55, cy - rad * 0.38);
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(cx, cy, 12, 0, Math.PI * 2);
        ctx.fill();
    }, {
        width: 256, height: 256, clipCircle: true, roughness: 0.22,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.18, nightEmissive: glowHex, nightEmissiveIntensity: 1.1, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.wasteland_rust;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_surv_jacket) matByName.mat_surv_jacket.color.set(p.jacket);
        if (matByName.mat_surv_scarf) matByName.mat_surv_scarf.color.set(p.scarf);
        if (matByName.mat_surv_tarp) matByName.mat_surv_tarp.color.set(p.tarp);
        if (matByName.mat_surv_leather) matByName.mat_surv_leather.color.set(p.leather);
        if (matByName.mat_surv_steel) matByName.mat_surv_steel.color.set(p.steel);
        if (matByName.mat_surv_brass) matByName.mat_surv_brass.color.set(p.brass);
        if (matByName.mat_surv_fuel) matByName.mat_surv_fuel.color.set(p.fuel);
        if (matByName.mat_surv_glow) {
            matByName.mat_surv_glow.color.set(g);
            setDayEmissive(matByName.mat_surv_glow, g, 0.25);
            setNightEmissive(matByName.mat_surv_glow, g, 1.45);
        }
        if (matByName.decal_surv_rad_dial) {
            setDayEmissive(matByName.decal_surv_rad_dial, g, 0.18);
            setNightEmissive(matByName.decal_surv_rad_dial, g, 1.1);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });

    // Pelvis & Torso Core
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.32);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.205 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matLeather);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('survivor_torso', torsoSpec.makeTorsoGeo(), matLeather));
    trunk.torsoPivot.add(torsoMesh);

    // Conformed Garment Shells (3 stacked shells max)
    const jacketGeo = makeConformedGarmentShell(torsoSpec, 0.015 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 22, lapelFlare: 0.014 * S, hemFlare: 0.024 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('survivor_jacket', jacketGeo, matJacket)));
    jacketGeo.dispose();

    const chestRigGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.52, L.torsoH * 0.90, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.016 * S
    });
    const chestRig = markNamedPart(makeMesh('scrap_chest_rig', chestRigGeo, matSteel));
    chestRig.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(chestRig);
    chestRigGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('utility_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    // Belt Buckle & Asymmetric Hip Gear (Pouch Left, Canteen Right)
    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const buckleGeo = makeRoundedBox(0.062 * S, 0.052 * S, 0.022 * S, 0.008 * S, 2, 2.4);
    const buckleMesh = makeMesh('belt_buckle', buckleGeo, matBrass);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.08 * S, Math.PI * 0.48, 0.022 * S);
    const pouchGeo = makeRoundedBox(0.065 * S, 0.092 * S, 0.098 * S, 0.016 * S, 2, 2.3);
    const hipPouch = markNamedPart(makeMesh('hip_scavenger_pouch_l', pouchGeo, matLeather));
    hipPouch.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    hipPouch.rotation.z = -0.08;
    trunk.torsoPivot.add(hipPouch);
    pouchGeo.dispose();

    const pouchFlapGeo = makeRoundedBox(0.068 * S, 0.036 * S, 0.102 * S, 0.01 * S, 2, 2.4);
    const pouchFlap = makeMesh('hip_pouch_flap_l', pouchFlapGeo, matJacket);
    pouchFlap.position.set(0.006 * S, 0.032 * S, 0);
    hipPouch.add(pouchFlap);
    pouchFlapGeo.dispose();

    const pouchClaspGeo = makeRoundedBox(0.018 * S, 0.024 * S, 0.022 * S, 0.005 * S, 2, 2.4);
    const pouchClasp = makeMesh('hip_pouch_clasp_l', pouchClaspGeo, matBrass);
    pouchClasp.position.set(0.036 * S, 0.012 * S, 0);
    hipPouch.add(pouchClasp);
    pouchClaspGeo.dispose();

    const canteenPos = torsoSpec.evalOuterSurfaceAt(0.075 * S, -Math.PI * 0.48, 0.024 * S);
    const canteenGeo = makeLatheProfile([
        [0, -0.052 * S], [0.036 * S, -0.052 * S], [0.044 * S, -0.036 * S],
        [0.044 * S, 0.032 * S], [0.022 * S, 0.048 * S], [0.016 * S, 0.052 * S],
        [0.016 * S, 0.064 * S], [0, 0.064 * S]
    ], 14);
    const canteenMesh = markNamedPart(makeMesh('hip_canteen_r', canteenGeo, matSteel));
    canteenMesh.position.set(canteenPos[0], canteenPos[1], canteenPos[2]);
    canteenMesh.rotation.z = 0.14;
    trunk.torsoPivot.add(canteenMesh);
    canteenGeo.dispose();

    const canteenCapGeo = makeLatheProfile([
        [0, 0.058 * S], [0.02 * S, 0.058 * S], [0.02 * S, 0.074 * S], [0, 0.074 * S]
    ], 10);
    canteenMesh.add(makeMesh('hip_canteen_cap_r', canteenCapGeo, matBrass));
    canteenCapGeo.dispose();

    // Hero Asymmetry: Diagonal Bandolier Strap + Shells + Mini Geiger Unit
    const bandolierGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.34, L.torsoH * 0.90, 0.02 * S],
        [-L.torsoW * 0.44, 0.10 * S, 0.02 * S],
        { mode: 'cross_chest', clearance: 0.028 * S, strapWidth: 0.046 * S, strapThick: 0.012 * S, inBackMountSpace: false }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('diagonal_bandolier', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const u = 0.28 + i * 0.14;
        const yShell = L.torsoH * (0.78 - u * 0.42);
        const angShell = (0.34 - u * 0.56);
        const sPos = torsoSpec.evalOuterSurfaceAt(yShell, angShell, 0.016 * S);
        const shellGeo = makeLatheProfile([
            [0, -0.022 * S], [0.009 * S, -0.022 * S], [0.009 * S, 0.016 * S], [0.005 * S, 0.024 * S], [0, 0.024 * S]
        ], 8);
        const shellMesh = makeMesh(`bandolier_shell_${i + 1}`, shellGeo, matBrass);
        shellMesh.position.set(sPos[0], sPos[1], sPos[2]);
        shellMesh.rotation.set(0.12, angShell, -0.58);
        trunk.torsoPivot.add(shellMesh);
        shellGeo.dispose();
    }

    const geigerPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0.32, 0.018 * S);
    const geigerBoxGeo = makeRoundedBox(0.056 * S, 0.068 * S, 0.028 * S, 0.008 * S, 2, 2.4);
    const geigerBox = makeMesh('chest_geiger_unit', geigerBoxGeo, matRubber);
    geigerBox.position.set(geigerPos[0], geigerPos[1], geigerPos[2]);
    geigerBox.rotation.y = 0.28;
    trunk.torsoPivot.add(geigerBox);
    geigerBoxGeo.dispose();

    const geigerLedGeo = makeRoundedBox(0.024 * S, 0.016 * S, 0.008 * S, 0.003 * S, 2, 2.4);
    const geigerLed = makeMesh('chest_geiger_led', geigerLedGeo, matGlow, false);
    geigerLed.position.set(0, 0.014 * S, 0.014 * S);
    geigerBox.add(geigerLed);
    geigerLedGeo.dispose();

    // Back-View Focal Anchor: Scavenged Survival Backpack + Bedroll + Fuel Can + Radio
    const packZ = -(L.torsoD * 0.5 + L.packD * 0.44);
    const packY = trunk.toUpperTorsoY(L.torsoH * 0.56);
    const packGeo = makeRoundedBox(L.packW, L.packH, L.packD, 0.032 * S, 2, 2.3);
    const packMesh = markNamedPart(makeMesh('survival_backpack', packGeo, matJacket));
    packMesh.position.set(0, packY, packZ);
    trunk.upperTorsoHost.add(packMesh);
    packGeo.dispose();

    const packFlapGeo = makeRoundedBox(L.packW * 1.04, 0.095 * S, L.packD * 0.94, 0.024 * S, 2, 2.3);
    const packFlap = makeMesh('backpack_top_flap', packFlapGeo, matLeather);
    packFlap.position.set(0, L.packH * 0.38, -0.008 * S);
    packMesh.add(packFlap);
    packFlapGeo.dispose();

    mountSurfaceDecal('decal_pack_hazard', packMesh, matDecalHazard, [L.packW * 0.62, L.packH * 0.44], {
        face: '-z', surfaceOffset: 0.0045, offsetUV: [0, -0.032 * S], conformToSurface: 'auto'
    });

    for (const sgn of [-1, 1]) {
        const strapGeo = makeRoundedBox(0.024 * S, L.packH * 0.82, 0.016 * S, 0.005 * S, 2, 2.4);
        const strapMesh = makeMesh(`backpack_strap_${sgn > 0 ? 'l' : 'r'}`, strapGeo, matLeather);
        strapMesh.position.set(sgn * L.packW * 0.28, 0.01 * S, -L.packD * 0.48);
        packMesh.add(strapMesh);
        strapGeo.dispose();

        const claspGeo = makeRoundedBox(0.030 * S, 0.026 * S, 0.018 * S, 0.005 * S, 2, 2.4);
        const claspMesh = makeMesh(`backpack_buckle_${sgn > 0 ? 'l' : 'r'}`, claspGeo, matBrass);
        claspMesh.position.set(sgn * L.packW * 0.28, L.packH * 0.14, -L.packD * 0.50);
        packMesh.add(claspMesh);
        claspGeo.dispose();
    }

    // Rolled Tarp Bedroll across top of backpack
    const rRoll = 0.044 * S;
    const rollHalfLen = L.packW * 0.58;
    const rollGeo = makeLatheProfile([
        [0, -rollHalfLen], [rRoll * 0.88, -rollHalfLen], [rRoll, -rollHalfLen * 0.85],
        [rRoll, rollHalfLen * 0.85], [rRoll * 0.88, rollHalfLen], [0, rollHalfLen]
    ], 14);
    const bedrollMesh = markNamedPart(makeMesh('backpack_bedroll', rollGeo, matTarp));
    bedrollMesh.rotation.z = Math.PI * 0.5;
    bedrollMesh.position.set(0, L.packH * 0.54, 0.006 * S);
    packMesh.add(bedrollMesh);
    rollGeo.dispose();

    for (const sgn of [-1, 1]) {
        const cinchGeo = makeLatheProfile([
            [0, -0.012 * S], [rRoll + 0.006 * S, -0.012 * S], [rRoll + 0.006 * S, 0.012 * S], [0, 0.012 * S]
        ], 12);
        const cinchMesh = makeMesh(`bedroll_cinch_${sgn > 0 ? 'l' : 'r'}`, cinchGeo, matLeather);
        cinchMesh.position.set(0, sgn * L.packW * 0.30, 0);
        bedrollMesh.add(cinchMesh);
        cinchGeo.dispose();
    }

    // Left Side Fuel Canister (+X) & Right Side Radio Comms (-X)
    const fuelGeo = makeRoundedBox(0.068 * S, 0.135 * S, 0.088 * S, 0.016 * S, 2, 2.4);
    const fuelCan = markNamedPart(makeMesh('backpack_fuel_can', fuelGeo, matFuel));
    fuelCan.position.set(L.packW * 0.56, -0.02 * S, 0);
    packMesh.add(fuelCan);
    fuelGeo.dispose();

    const fuelCapGeo = makeLatheProfile([
        [0, 0], [0.016 * S, 0], [0.016 * S, 0.024 * S], [0, 0.024 * S]
    ], 10);
    const fuelCap = makeMesh('backpack_fuel_cap', fuelCapGeo, matBrass);
    fuelCap.position.set(0, 0.066 * S, 0.012 * S);
    fuelCan.add(fuelCap);
    fuelCapGeo.dispose();

    const radioGeo = makeRoundedBox(0.062 * S, 0.115 * S, 0.082 * S, 0.014 * S, 2, 2.4);
    const radioBox = markNamedPart(makeMesh('backpack_radio', radioGeo, matSteel));
    radioBox.position.set(-L.packW * 0.55, 0.02 * S, 0);
    packMesh.add(radioBox);
    radioGeo.dispose();

    const antGeo = makeTaperedTube([[0, 0.05 * S, 0], [-0.012 * S, 0.18 * S, -0.015 * S], [-0.022 * S, 0.30 * S, -0.03 * S]], [0.007 * S, 0.005 * S, 0.003 * S], 8, 8);
    radioBox.add(makeMesh('radio_antenna', antGeo, matRubber));
    antGeo.dispose();

    const beaconGeo = makeLatheProfile([
        [0, 0], [0.015 * S, 0], [0.015 * S, 0.022 * S], [0.008 * S, 0.030 * S], [0, 0.030 * S]
    ], 10);
    const beaconMesh = makeMesh('radio_beacon_light', beaconGeo, matGlow, false);
    beaconMesh.position.set(0, 0.055 * S, -0.016 * S);
    radioBox.add(beaconMesh);
    beaconGeo.dispose();

    // Neck & Vinyl Head
    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.058 * S, 0.064 * S, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const headMesh = markNamedPart(makeMesh('survivor_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: pal.iris, pupilShape: 'round', highlightStyle: 'anime_dual', showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

        const blushGeo = makeRoundedBox(0.036 * S, 0.018 * S, 0.012 * S, 0.007 * S, 2, 2.5);
        const blushMesh = makeMesh(`cheek_blush_${sgn > 0 ? 'l' : 'r'}`, blushGeo, matBlush, false);
        snapToSurface(blushMesh, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 30, elevationDeg: -14, normalOffset: -0.004 * S });
        blushGeo.dispose();
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'chiseled_bridge', mouthStyle: 'stoic_line'
    });

    // Headgear Variants
    if (headgearStyle === 'hood_goggles') {
        const hairUnder = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        hairUnder.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hairUnder.group);

        const hoodGeo = makeHoodShell(L.headH, {
            style: 'nomad_drape', expand: 0.036 * S, wallThick: 0.018 * S, faceOpenHalfWDeg: 62, browOverhang: 0.022 * S
        });
        const hoodMesh = markNamedPart(makeMesh('survivor_hood', hoodGeo, matJacket));
        hoodMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hoodMesh);
        hoodGeo.dispose();
    } else if (headgearStyle === 'combat_visor') {
        const hairUnder = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        hairUnder.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hairUnder.group);

        const helmCfg = {
            style: 'combat_helm', expand: 0.034 * S, wallThick: 0.018 * S,
            faceOpenHalfWDeg: 56, faceTopElevDeg: 28, faceBotElevDeg: -16, chinGuard: false
        };
        const helmGeo = makeHelmetShell(L.headH, helmCfg);
        const helmMesh = markNamedPart(makeMesh('scrap_combat_helmet', helmGeo, matSteel));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const visorGeo = makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'combat_goggle', visorThick: 0.012 * S });
        const visorMesh = markNamedPart(makeMesh('combat_goggle_visor', visorGeo, matGlass));
        visorMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(visorMesh);
        visorGeo.dispose();

        // Respirator half-mask + twin side filter canisters
        const maskPt = evalVinylHeadPoint(L.headH, 0, -24, 0.022 * S);
        const maskGeo = makeRoundedBox(0.115 * S, 0.088 * S, 0.072 * S, 0.026 * S, 2, 2.3);
        const maskMesh = markNamedPart(makeMesh('respirator_mask', maskGeo, matRubber));
        maskMesh.position.set(maskPt[0], L.headH * 0.46 + maskPt[1], maskPt[2]);
        trunk.headPivot.add(maskMesh);
        maskGeo.dispose();

        for (const sgn of [-1, 1]) {
            const rCan = 0.032 * S;
            const canGeo = makeLatheProfile([
                [0, -0.026 * S], [rCan, -0.026 * S], [rCan, 0.024 * S], [rCan * 0.84, 0.032 * S], [0, 0.032 * S]
            ], 12);
            const canMesh = makeMesh(`respirator_filter_${sgn > 0 ? 'l' : 'r'}`, canGeo, matBrass);
            canMesh.rotation.set(Math.PI * 0.5, 0, -sgn * 0.48);
            canMesh.position.set(sgn * 0.062 * S, -0.008 * S, 0.016 * S);
            maskMesh.add(canMesh);
            canGeo.dispose();
        }
    } else {
        const mohawk = buildStylizedHairstyle(L.headH, 'mohawk', matHair, { hasTail: true, claspMat: matBrass });
        mohawk.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(mohawk.group);
    }

    // Forehead Scavenger Goggles (for hood_goggles & bare_mohawk)
    if (headgearStyle !== 'combat_visor') {
        const rLens = 0.040 * S;
        for (const sgn of [-1, 1]) {
            const gPt = evalVinylHeadPoint(L.headH, sgn * 22, 26, 0.018 * S);
            const rimGeo = makeLatheProfile([
                [0, -0.018 * S], [rLens, -0.018 * S], [rLens * 1.08, 0], [rLens, 0.020 * S], [0, 0.020 * S]
            ], 14);
            const rimMesh = makeMesh(`goggle_bezel_${sgn > 0 ? 'l' : 'r'}`, rimGeo, matBrass);
            rimMesh.rotation.set(Math.PI * 0.5 - 0.36, 0, -sgn * 0.34);
            rimMesh.position.set(gPt[0], L.headH * 0.46 + gPt[1], gPt[2]);
            trunk.headPivot.add(rimMesh);
            rimGeo.dispose();

            const lensGeo = makeLatheProfile([
                [0, 0.014 * S], [rLens * 0.82, 0.014 * S], [rLens * 0.72, 0.025 * S], [0, 0.026 * S]
            ], 12);
            rimMesh.add(makeMesh(`goggle_lens_${sgn > 0 ? 'l' : 'r'}`, lensGeo, matGlass));
            lensGeo.dispose();
        }
        const bridgePt = evalVinylHeadPoint(L.headH, 0, 26, 0.020 * S);
        const bridgeGeo = makeRoundedBox(0.056 * S, 0.018 * S, 0.018 * S, 0.005 * S, 2, 2.4);
        const bridgeMesh = makeMesh('goggle_bridge', bridgeGeo, matLeather);
        bridgeMesh.position.set(bridgePt[0], L.headH * 0.46 + bridgePt[1], bridgePt[2]);
        trunk.headPivot.add(bridgeMesh);
        bridgeGeo.dispose();
    }

    // Skinned Arms, Wrist Rad-Tracker (L), Scrap Bracer (R), Pauldrons & Mitten Hands
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matJacket, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S });
        const cuffMesh = makeMesh(`bracer_${side}`, cuffGeo, side === 'l' ? matRubber : matLeather);
        arm.lowerAttachFrame.add(cuffMesh);
        cuffGeo.dispose();

        if (side === 'l') {
            const trackerGeo = makeRoundedBox(0.064 * S, 0.072 * S, 0.036 * S, 0.010 * S, 2, 2.4);
            const trackerMesh = markNamedPart(makeMesh('wrist_rad_tracker', trackerGeo, matSteel));
            trackerMesh.position.set(0.046 * S, -L.lowerArmLen * 0.56, 0.012 * S);
            trackerMesh.rotation.y = Math.PI * 0.5;
            arm.lowerAttachFrame.add(trackerMesh);
            trackerGeo.dispose();

            const rDial = 0.022 * S;
            const dialHostGeo = makeLatheProfile([
                [0, -0.006 * S], [rDial, -0.006 * S], [rDial, 0.008 * S], [0, 0.008 * S]
            ], 12);
            const dialHost = makeMesh('wrist_rad_bezel', dialHostGeo, matBrass);
            dialHost.rotation.x = Math.PI * 0.5;
            dialHost.position.set(0, 0.006 * S, 0.018 * S);
            trackerMesh.add(dialHost);
            dialHostGeo.dispose();

            mountSurfaceDecal('decal_wrist_rad', dialHost, matDecalRadDial, [rDial * 1.72, rDial * 1.72], {
                face: '+y', shape: 'circle', surfaceOffset: 0.0045
            });
        } else {
            const splintGeo = makeRoundedBox(0.022 * S, 0.088 * S, 0.052 * S, 0.006 * S, 2, 2.4);
            const splintMesh = makeMesh('bracer_steel_splint_r', splintGeo, matSteel);
            splintMesh.position.set(-0.048 * S, -L.lowerArmLen * 0.54, 0);
            arm.lowerAttachFrame.add(splintMesh);
            splintGeo.dispose();
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matLeather, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        // Asymmetric Scrap Pauldrons (Tire Tread Left, Hammered Steel Plate Right)
        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(
                `pauldron_${side}_pivot`,
                trunk.upperTorsoHost,
                [sgn * (L.shoulderHalfW - 0.015 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0],
                {
                    role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                    limitsDeg: side === 'l' ? { z: [-10, 40] } : { z: [-40, 10] }
                }
            );
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(
                makeCurvedPatch(pW, 0.135 * S, 0.024 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.72 }),
                0.12
            );
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, side === 'l' ? matRubber : matSteel));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (side === 'l') {
                for (let t = -1; t <= 1; t++) {
                    const treadGeo = makeRoundedBox(pW * 0.82, 0.016 * S, 0.020 * S, 0.004 * S, 2, 2.4);
                    const tread = makeMesh(`pauldron_tread_l_${t + 2}`, treadGeo, matBrass);
                    tread.position.set(0, t * 0.034 * S, 0.014 * S);
                    pMesh.add(tread);
                    treadGeo.dispose();
                }
            } else {
                const trimGeo = makeRoundedBox(pW * 0.65, 0.024 * S, 0.018 * S, 0.005 * S, 2, 2.4);
                const trim = makeMesh('pauldron_rivet_bar_r', trimGeo, matBrass);
                trim.position.set(0, 0, 0.015 * S);
                pMesh.add(trim);
                trimGeo.dispose();
            }

            if (pauldronsTier === 3) {
                const crestGeo = makeRoundedBox(0.024 * S, 0.095 * S, 0.036 * S, 0.007 * S, 2, 2.4);
                const crest = makeMesh(`pauldron_flange_${side}`, crestGeo, matSteel);
                crest.position.set(sgn * 0.022 * S, 0.055 * S, 0);
                crest.rotation.z = -sgn * 0.25;
                pPivot.add(crest);
                crestGeo.dispose();
            }
        }
    }

    // Skinned Legs, Asymmetric Knee Guards & Heavy Wasteland Boots
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        if (side === 'l') {
            const kneeGeo = makeCurvedPatch(0.088 * S, 0.088 * S, 0.018 * S, 4.2 / S, 2.8 / S, { oval: 0.8 });
            const kneeGuard = makeMesh('knee_guard_steel_l', kneeGeo, matSteel);
            kneeGuard.position.set(0, -0.025 * S, 0.064 * S);
            leg.lowerAttachFrame.add(kneeGuard);
            kneeGeo.dispose();
        } else {
            const wrapGeo = makeConformedLimbCuff(leg, { segment: 'lower', yStartFrac: 0.04, yEndFrac: 0.34, clearance: 0.012 * S, flareTop: 0.006 * S, flareBot: 0.004 * S });
            leg.lowerAttachFrame.add(makeMesh('knee_wrap_r', wrapGeo, matTarp));
            wrapGeo.dispose();
        }

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matLeather, sole: matRubber, hardware: matBrass }, {
            leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true
        });
    }

    // Skinned Wasteland Scarf (called AFTER all torso garment shells)
    buildHumanoidScarf(torsoSpec, trunk, matScarf, { scale: S, side: 'l', tasselMat: matBrass });

    // Mandatory + Role-Specific Hardware Sockets
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -(L.torsoD * 0.5 + L.packD + 0.02 * S)], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_holster_r', trunk.hipsPivot, [-(L.hipSpreadX + 0.095 * S), -0.02 * S, 0.02 * S], [0, -Math.PI * 0.5, 0], {
        accepts: ['weapon_ranged', 'tool']
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [L.hipSpreadX + 0.095 * S, 0.02 * S, 0.01 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'prop_small']
    });

    addAutoCollider(animGroup, { name: 'col_survivor_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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