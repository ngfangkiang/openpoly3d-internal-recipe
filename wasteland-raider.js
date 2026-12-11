// Asset: wasteland_raider | Pack: character_pack | OpenPoly3D V1.0 Recipe
export const meta = {
    id: 'wasteland_raider',
    name: 'Wasteland Raider',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.50, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs'],
    sceneTags: ['character', 'raider', 'post_apocalyptic', 'wasteland', 'scavenger', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'rust_nomad', options: ['rust_nomad', 'chrome_warboy', 'toxic_scavenger'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.08, min: 0.90, max: 1.24, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'goggle_mohawk', options: ['goggle_mohawk', 'scrap_helmet', 'rebreather_only'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.20, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Rust Nomad', values: { colorway: 'rust_nomad', accentColor: '', buildWidth: 1.08, pauldronsTier: 2, headgearStyle: 'goggle_mohawk', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Lean Scavenger', values: { colorway: 'rust_nomad', accentColor: '', buildWidth: 0.90, pauldronsTier: 1, headgearStyle: 'rebreather_only', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Road Bruiser', values: { colorway: 'chrome_warboy', accentColor: '', buildWidth: 1.24, pauldronsTier: 3, headgearStyle: 'scrap_helmet', nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Toxic Night Raider', values: { colorway: 'toxic_scavenger', accentColor: '#39FF14', buildWidth: 1.08, pauldronsTier: 2, headgearStyle: 'scrap_helmet', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Chrome Outrider', values: { colorway: 'chrome_warboy', accentColor: '#FF9E2C', buildWidth: 1.02, pauldronsTier: 3, headgearStyle: 'goggle_mohawk', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['scrap_sawblade_axe', 'wasteland_buggy_interceptor', 'salvage_fuel_pack', 'rusted_barricade_wall'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeGroup, makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHelmetShell, makeHelmetVisor,
        mountPivotAtLocal, inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap, buildStylizedEye, buildHumanoidFacialFeatures,
        buildStylizedHairstyle, makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand,
        buildStylizedBoot, buildHumanoidScarf, makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        registerJoint, registerStyleUpdater, markNamedPart, addSocket, addAutoCollider, animGroup,
        setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['rust_nomad', 'chrome_warboy', 'toxic_scavenger'], 'rust_nomad');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.24, 1.08);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['goggle_mohawk', 'scrap_helmet', 'rebreather_only'], 'goggle_mohawk');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.20, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        rust_nomad: {
            cloth: '#B85432', leather: '#4E3424', rubber: '#2C3038', metal: '#6E665E',
            brass: '#D4A24C', skin: '#EBC0A2', hair: '#2B2422', glass: '#E8A44C', glow: '#FF9E2C'
        },
        chrome_warboy: {
            cloth: '#8E3538', leather: '#2E2B2A', rubber: '#22262E', metal: '#A8B2BC',
            brass: '#D9A752', skin: '#F0CEB6', hair: '#262A34', glass: '#7FC4E8', glow: '#FF6B35'
        },
        toxic_scavenger: {
            cloth: '#4D6B4A', leather: '#3B3028', rubber: '#23282D', metal: '#58625C',
            brass: '#C9A24B', skin: '#E4BA9C', hair: '#292F2B', glass: '#7CE868', glow: '#39FF14'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.rust_nomad;
    const glowHex = resolveHex(accentColor, pal.glow);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.25 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.20 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.096 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.046 * S,
        packW: 0.21 * S,
        packH: 0.24 * S,
        packD: 0.105 * S
    });

    const matSkin = makeMat('mat_raider_skin', 'organic_skin', { color: pal.skin, roughness: 0.44, metalness: 0.02 });
    const matCloth = makeMat('mat_raider_cloth', 'cloth_accent', { color: pal.cloth, roughness: 0.88, metalness: 0.02, microKind: 'cloth_fold' });
    const matLeather = makeMat('mat_raider_leather', 'secondary_trim', { color: pal.leather, roughness: 0.72, metalness: 0.04, microKind: 'leather' });
    const matRubber = makeMat('mat_raider_rubber', 'primary_surface', { color: pal.rubber, roughness: 0.84, metalness: 0.03, microKind: 'rubber' });
    const matMetal = makeMat('mat_raider_metal', 'metal_hardware', { color: pal.metal, roughness: 0.30, metalness: 0.56, hdrMetalness: 0.88, microKind: 'metal' });
    const matBrass = makeMat('mat_raider_brass', 'metal_hardware', { color: pal.brass, roughness: 0.24, metalness: 0.58, hdrMetalness: 0.92, hdrClearcoat: 0.30 });
    const matHair = makeMat('mat_raider_hair', 'primary_surface', { color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72 });
    const matGlass = makeMat('mat_raider_glass', 'glass_clear', { color: pal.glass, roughness: 0.10, metalness: 0.16, transparent: true, opacity: 0.74, depthWrite: false });
    const matGlow = makeMat('mat_raider_glow', 'emissive_core', {
        color: glowHex, roughness: 0.12, metalness: 0.10,
        emissive: glowHex, emissiveIntensity: nightMode ? 1.45 : 0.30,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.30, nightEmissive: glowHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });

    const gaugeDecalMat = makeCanvasDecal('decal_pack_gauge', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#1E2228';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#D4A24C';
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.43, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#E85D3F';
        ctx.lineWidth = w * 0.08;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.31, -Math.PI * 0.3, Math.PI * 0.25);
        ctx.stroke();
        ctx.strokeStyle = '#F2EFE9';
        ctx.lineWidth = w * 0.04;
        for (let i = 0; i < 7; i++) {
            const a = -Math.PI * 1.15 + (i / 6) * Math.PI * 1.3;
            ctx.beginPath();
            ctx.moveTo(w * 0.5 + Math.cos(a) * w * 0.26, h * 0.5 + Math.sin(a) * w * 0.26);
            ctx.lineTo(w * 0.5 + Math.cos(a) * w * 0.35, h * 0.5 + Math.sin(a) * w * 0.35);
            ctx.stroke();
        }
        ctx.strokeStyle = glowHex;
        ctx.lineWidth = w * 0.05;
        ctx.beginPath();
        ctx.moveTo(w * 0.5, h * 0.5);
        ctx.lineTo(w * 0.72, h * 0.34);
        ctx.stroke();
        ctx.fillStyle = '#D4A24C';
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.08, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.25, metalness: 0.05,
        dayEmissive: glowHex, dayEmissiveIntensity: 0.12, nightEmissive: glowHex, nightEmissiveIntensity: 0.65, nightUseAccent: true
    });

    const hazardDecalMat = makeCanvasDecal('decal_pack_hazard', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = '#D4A24C';
        ctx.fillRect(0, h * 0.14, w, h * 0.72);
        ctx.fillStyle = '#23272E';
        for (let i = -2; i < 8; i++) {
            ctx.beginPath();
            ctx.moveTo(i * w * 0.22, h * 0.14);
            ctx.lineTo(i * w * 0.22 + w * 0.11, h * 0.14);
            ctx.lineTo(i * w * 0.22 - w * 0.04, h * 0.86);
            ctx.lineTo(i * w * 0.22 - w * 0.15, h * 0.86);
            ctx.closePath();
            ctx.fill();
        }
        ctx.fillStyle = '#23272E';
        ctx.fillRect(w * 0.18, h * 0.26, w * 0.64, h * 0.48);
        ctx.fillStyle = '#F5E8C8';
        ctx.font = `bold ${Math.round(h * 0.34)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('FUEL-07', w * 0.5, h * 0.52, w * 0.56);
    }, { width: 256, height: 128, roughness: 0.62, metalness: 0.05 });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.rust_nomad;
        const g = rHex(applied.accentColor, p.glow);
        if (matByName.mat_raider_cloth) matByName.mat_raider_cloth.color.set(p.cloth);
        if (matByName.mat_raider_leather) matByName.mat_raider_leather.color.set(p.leather);
        if (matByName.mat_raider_rubber) matByName.mat_raider_rubber.color.set(p.rubber);
        if (matByName.mat_raider_metal) matByName.mat_raider_metal.color.set(p.metal);
        if (matByName.mat_raider_brass) matByName.mat_raider_brass.color.set(p.brass);
        if (matByName.mat_raider_skin) matByName.mat_raider_skin.color.set(p.skin);
        if (matByName.mat_raider_hair) matByName.mat_raider_hair.color.set(p.hair);
        if (matByName.mat_raider_glass) matByName.mat_raider_glass.color.set(p.glass);
        if (matByName.mat_raider_glow) {
            matByName.mat_raider_glow.color.set(g);
            setDayEmissive(matByName.mat_raider_glow, g, 0.30);
            setNightEmissive(matByName.mat_raider_glow, g, 1.45);
        }
        if (matByName.decal_pack_gauge) {
            setDayEmissive(matByName.decal_pack_gauge, g, 0.12);
            setNightEmissive(matByName.decal_pack_gauge, g, 0.65);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matRubber);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('char_torso', torsoSpec.makeTorsoGeo(), matRubber));
    trunk.torsoPivot.add(torsoMesh);

    const vestGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.94, {
        clearance: 0.014 * S, thickness: 0.016 * S, openFrontDeg: 44, lapelFlare: 0.014 * S, hemFlare: 0.018 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_vest', vestGeo, matLeather)));
    vestGeo.dispose();

    const chestPlateGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.50, L.torsoH * 0.90, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.018 * S
    });
    const chestPlate = markNamedPart(makeMesh('char_chest_plate', chestPlateGeo, matMetal));
    chestPlate.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(chestPlate);
    chestPlateGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.045 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.018 * S });
    trunk.torsoPivot.add(markNamedPart(makeMesh('char_belt', beltGeo, matLeather)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.09 * S, 0, 0.004 * S);
    const buckle = makeMesh('char_belt_buckle', makeRoundedBox(0.068 * S, 0.056 * S, 0.024 * S, 0.009 * S, 2, 2.4), matBrass);
    buckle.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckle);

    const buckleStud = makeMesh('belt_buckle_pin', makeRoundedBox(0.022 * S, 0.022 * S, 0.014 * S, 0.005 * S, 2, 2.4), matMetal);
    buckleStud.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.010 * S);
    trunk.torsoPivot.add(buckleStud);

    const pouchPos = torsoSpec.evalOuterSurfaceAt(0.085 * S, 1.32, 0.016 * S);
    const pouchL = markNamedPart(makeMesh('waist_pouch_l', makeRoundedBox(0.054 * S, 0.088 * S, 0.072 * S, 0.014 * S, 2, 2.4), matLeather));
    pouchL.position.set(pouchPos[0], pouchPos[1], pouchPos[2]);
    pouchL.rotation.set(0, 0.18, -0.08);
    trunk.torsoPivot.add(pouchL);

    const pouchFlapL = makeMesh('waist_pouch_flap_l', makeRoundedBox(0.058 * S, 0.032 * S, 0.076 * S, 0.008 * S, 2, 2.4), matBrass);
    pouchFlapL.position.set(pouchPos[0] + 0.004 * S, pouchPos[1] + 0.030 * S, pouchPos[2]);
    pouchFlapL.rotation.set(0, 0.18, -0.08);
    trunk.torsoPivot.add(pouchFlapL);

    const canisterPos = torsoSpec.evalOuterSurfaceAt(0.09 * S, -1.35, 0.018 * S);
    const canisterGeo = makeLatheProfile([[0, -0.044 * S], [0.024 * S, -0.044 * S], [0.028 * S, -0.036 * S], [0.028 * S, 0.032 * S], [0.020 * S, 0.042 * S], [0, 0.042 * S]], 12);
    const canisterR = makeMesh('waist_canister_r', canisterGeo, matMetal);
    canisterR.position.set(canisterPos[0], canisterPos[1], canisterPos[2]);
    canisterR.rotation.set(0.12, 0, 0.14);
    trunk.torsoPivot.add(canisterR);
    canisterGeo.dispose();

    const canisterCapR = makeMesh('waist_canister_cap_r', makeRoundedBox(0.026 * S, 0.018 * S, 0.026 * S, 0.005 * S, 2, 2.4), matBrass);
    canisterCapR.position.set(canisterPos[0] - 0.006 * S, canisterPos[1] + 0.046 * S, canisterPos[2] + 0.004 * S);
    canisterCapR.rotation.set(0.12, 0, 0.14);
    trunk.torsoPivot.add(canisterCapR);

    const bandolierGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.36, L.torsoH * 0.88, 0.01 * S],
        [-L.torsoW * 0.42, 0.11 * S, 0.03 * S],
        { mode: 'cross_chest', inBackMountSpace: false, clearance: 0.028 * S, strapWidth: 0.048 * S, strapThick: 0.014 * S }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('bandolier_strap', bandolierGeo, matLeather)));
    bandolierGeo.dispose();

    const shellGeo = makeLatheProfile([[0, -0.018 * S], [0.008 * S, -0.018 * S], [0.009 * S, 0.012 * S], [0.006 * S, 0.018 * S], [0, 0.018 * S]], 8);
    for (let i = 0; i < 3; i++) {
        const frac = 0.28 + i * 0.22;
        const yShell = L.torsoH * (0.34 + frac * 0.46);
        const angShell = (frac - 0.5) * 0.72;
        const sp = torsoSpec.evalOuterSurfaceAt(yShell, angShell, 0.016 * S);
        const shellMesh = makeMesh(`bandolier_shell_${i}`, shellGeo, matBrass);
        shellMesh.position.set(sp[0], sp[1], sp[2]);
        shellMesh.rotation.set(0.15, angShell * 0.6, 0.72);
        trunk.torsoPivot.add(shellMesh);
    }
    shellGeo.dispose();

    const packGroup = makeGroup('dorsal_scrap_pack');
    const backAnchorZ = -(L.torsoD * 0.5 + 0.026 * S);
    packGroup.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.54), backAnchorZ);
    trunk.upperTorsoHost.add(packGroup);

    const packHousing = markNamedPart(makeMesh('pack_housing', makeRoundedBox(L.packW, L.packH, L.packD, 0.022 * S, 2, 2.3), matMetal));
    packHousing.position.set(0, 0, -L.packD * 0.42);
    packGroup.add(packHousing);

    mountSurfaceDecal('pack_hazard_decal', packHousing, hazardDecalMat, [L.packW * 0.74, L.packH * 0.28], {
        face: '-z', surfaceOffset: 0.0045, offsetUV: [0, -0.055 * S], conformToSurface: 'auto'
    });

    const gaugeHousing = makeMesh('pack_gauge_bezel', makeRoundedBox(0.068 * S, 0.068 * S, 0.022 * S, 0.012 * S, 2, 2.4), matBrass);
    gaugeHousing.position.set(0, 0.044 * S, -L.packD * 0.92);
    packGroup.add(gaugeHousing);

    mountSurfaceDecal('pack_gauge_decal', gaugeHousing, gaugeDecalMat, [0.054 * S, 0.054 * S], {
        face: '-z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto'
    });

    const fuelCanGeo = makeLatheProfile([
        [0, -0.10 * S], [0.036 * S, -0.10 * S], [0.044 * S, -0.088 * S],
        [0.044 * S, 0.082 * S], [0.034 * S, 0.098 * S], [0, 0.098 * S]
    ], 14);
    const fuelCapGeo = makeLatheProfile([[0, 0], [0.022 * S, 0], [0.022 * S, 0.022 * S], [0, 0.022 * S]], 10);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const can = makeMesh(`fuel_canister_${tag}`, fuelCanGeo, matCloth);
        can.position.set(sgn * (L.packW * 0.46), 0.005 * S, -L.packD * 0.48);
        packGroup.add(can);
        const cap = makeMesh(`fuel_cap_${tag}`, fuelCapGeo, matBrass);
        cap.position.set(sgn * (L.packW * 0.46), 0.098 * S, -L.packD * 0.48);
        packGroup.add(cap);
    }
    fuelCanGeo.dispose();
    fuelCapGeo.dispose();

    const exhaustPts = [
        [-L.packW * 0.34, 0.06 * S, -L.packD * 0.44],
        [-L.packW * 0.44, 0.14 * S, -L.packD * 0.56],
        [-L.packW * 0.50, 0.23 * S, -L.packD * 0.64]
    ];
    const exhaustGeo = makeTaperedTube(exhaustPts, [0.018 * S, 0.016 * S, 0.021 * S], 10, 10);
    packGroup.add(makeMesh('pack_exhaust', exhaustGeo, matMetal));
    exhaustGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.115 * S, 12), matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const collarGeo = makeLatheProfile([
        [0, 0], [0.088 * S, 0], [0.094 * S, 0.024 * S], [0.084 * S, 0.048 * S],
        [0.062 * S, 0.050 * S], [0.058 * S, 0.014 * S], [0, 0.014 * S]
    ], 16);
    const neckCollar = makeMesh('neck_collar', collarGeo, matLeather);
    neckCollar.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.018 * S), 0);
    trunk.upperTorsoHost.add(neckCollar);
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('char_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: glowHex, pupilShape: 'round', highlightStyle: 'single', showLash: true, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });
    }
    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: roleProfile.noseStyle, mouthStyle: 'stoic_line'
    });

    const headGearGroup = makeGroup('head_gear_group');
    headGearGroup.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headGearGroup);

    const rebPos = evalVinylHeadPoint(L.headH, 0, -24, 0.010 * S);
    const rebBody = markNamedPart(makeMesh('rebreather_body', makeRoundedBox(0.118 * S, 0.072 * S, 0.074 * S, 0.022 * S, 2, 2.3), matRubber));
    rebBody.position.set(rebPos[0], rebPos[1], rebPos[2]);
    headGearGroup.add(rebBody);

    const rebLed = makeMesh('rebreather_led', makeRoundedBox(0.026 * S, 0.014 * S, 0.012 * S, 0.004 * S, 2, 2.4), matGlow, false);
    rebLed.position.set(rebPos[0], rebPos[1] + 0.012 * S, rebPos[2] + 0.036 * S);
    headGearGroup.add(rebLed);

    const filterGeo = makeLatheProfile([
        [0, -0.024 * S], [0.024 * S, -0.024 * S], [0.028 * S, -0.014 * S],
        [0.028 * S, 0.018 * S], [0.022 * S, 0.024 * S], [0, 0.024 * S]
    ], 12);
    for (const sgn of [-1, 1]) {
        const tag = sgn > 0 ? 'l' : 'r';
        const fp = evalVinylHeadPoint(L.headH, sgn * 32, -26, 0.016 * S);
        const pod = makeMesh(`filter_pod_${tag}`, filterGeo, matMetal);
        pod.position.set(fp[0], fp[1], fp[2]);
        pod.rotation.set(Math.PI * 0.44, 0, -sgn * 0.56);
        headGearGroup.add(pod);
    }
    filterGeo.dispose();

    if (headgearStyle === 'goggle_mohawk') {
        const hair = buildStylizedHairstyle(L.headH, 'mohawk', matHair, { hasTail: true, claspMat: matBrass });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const strapPts = [];
        for (let i = 0; i < 16; i++) {
            const az = (i / 16) * 360 - 180;
            strapPts.push(evalVinylHeadPoint(L.headH, az, 26, 0.008 * S));
        }
        const goggleStrapGeo = makeTaperedTube(strapPts, 0.015 * S, 20, 8, { closed: true, profile: 'strap', aspect: 1.5 });
        headGearGroup.add(makeMesh('goggle_strap', goggleStrapGeo, matLeather));
        goggleStrapGeo.dispose();

        const rimGeo = makeLatheProfile([
            [0, -0.016 * S], [0.036 * S, -0.016 * S], [0.042 * S, -0.006 * S],
            [0.042 * S, 0.014 * S], [0.034 * S, 0.018 * S], [0, 0.018 * S]
        ], 14);
        const lensGeo = makeLatheProfile([[0, -0.008 * S], [0.031 * S, -0.008 * S], [0.031 * S, 0.008 * S], [0, 0.008 * S]], 14);
        for (const sgn of [-1, 1]) {
            const tag = sgn > 0 ? 'l' : 'r';
            const gp = evalVinylHeadPoint(L.headH, sgn * 19, 26, 0.018 * S);
            const rim = makeMesh(`goggle_rim_${tag}`, rimGeo, matBrass);
            rim.position.set(gp[0], gp[1], gp[2]);
            rim.rotation.set(Math.PI * 0.34, 0, -sgn * 0.28);
            headGearGroup.add(rim);

            const lens = makeMesh(`goggle_lens_${tag}`, lensGeo, matGlass, false);
            lens.position.set(gp[0], gp[1] + 0.004 * S, gp[2] + 0.010 * S);
            lens.rotation.set(Math.PI * 0.34, 0, -sgn * 0.28);
            headGearGroup.add(lens);
        }
        rimGeo.dispose();
        lensGeo.dispose();
    } else if (headgearStyle === 'scrap_helmet') {
        const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const helmCfg = {
            style: 'combat_helm', crownExpand: 1.13, sideExpand: 1.12, backExpand: 1.12,
            faceOpenHalfWDeg: 56, faceTopElevDeg: 28, faceBotElevDeg: -34, chinGuard: false, browOverhang: 0.022 * S
        };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.10);
        const helmMesh = markNamedPart(makeMesh('raider_helmet', helmGeo, matMetal));
        headGearGroup.add(helmMesh);
        helmGeo.dispose();

        const visorGeo = makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'combat_goggle' });
        const visorMesh = markNamedPart(makeMesh('raider_visor', visorGeo, matGlass, false));
        headGearGroup.add(visorMesh);
        visorGeo.dispose();

        const crestGeo = makeRoundedBox(0.024 * S, 0.072 * S, 0.21 * S, 0.006 * S, 2, 2.2);
        const crestMesh = makeMesh('helmet_scrap_crest', crestGeo, matBrass);
        crestMesh.position.set(0, L.headH * 0.56, -0.02 * S);
        crestMesh.rotation.set(-0.18, 0, 0);
        headGearGroup.add(crestMesh);
        crestGeo.dispose();
    } else {
        const hair = buildStylizedHairstyle(L.headH, 'spiky_hero', matHair, { hasAhoge: false });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const bandPts = [];
        for (let i = 0; i < 16; i++) {
            const az = (i / 16) * 360 - 180;
            bandPts.push(evalVinylHeadPoint(L.headH, az, 22, 0.007 * S));
        }
        const bandGeo = makeTaperedTube(bandPts, 0.018 * S, 20, 8, { closed: true, profile: 'strap', aspect: 1.6 });
        headGearGroup.add(makeMesh('head_bandana', bandGeo, matCloth));
        bandGeo.dispose();
    }

    const legRefs = {};
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.060 * S, rJoint: 0.049 * S, rEnd: 0.043 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const bracerGeo = makeConformedLimbCuff(arm, { clearance: 0.014 * S, flareTop: 0.012 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(makeMesh(`bracer_${side}`, bracerGeo, matLeather));
        bracerGeo.dispose();

        if (side === 'l') {
            const guardGeo = makeRoundedBox(0.026 * S, 0.105 * S, 0.064 * S, 0.008 * S, 2, 2.3);
            const guardMesh = makeMesh('bracer_plate_l', guardGeo, matMetal);
            guardMesh.position.set(0.056 * S, -L.lowerArmLen * 0.48, 0);
            arm.lowerAttachFrame.add(guardMesh);
            guardGeo.dispose();
        } else {
            const strapGeo = makeRoundedBox(0.098 * S, 0.036 * S, 0.098 * S, 0.010 * S, 2, 2.4);
            const strapMesh = makeMesh('wrist_strap_r', strapGeo, matBrass);
            strapMesh.position.set(0, -L.lowerArmLen * 0.72, 0);
            arm.lowerAttachFrame.add(strapMesh);
            strapGeo.dispose();
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matRubber, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.015 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.035 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });
            const pW = (side === 'l' ? 0.138 : 0.112) * S * (0.86 + pauldronsTier * 0.10);
            const pH = (side === 'l' ? 0.150 : 0.128) * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.024 * S, 2.8 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.70 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, side === 'l' ? matRubber : matMetal));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            if (side === 'l') {
                const spikeGeo = makeLatheProfile([[0, 0], [0.014 * S, 0], [0.008 * S, 0.032 * S], [0, 0.058 * S]], 8);
                for (let k = -1; k <= 1; k++) {
                    const spike = makeMesh(`pauldron_l_spike_${k + 1}`, spikeGeo, matBrass);
                    spike.position.set(pW * 0.42, 0.052 * S, k * 0.038 * S);
                    spike.rotation.set(k * 0.25, 0, -0.45);
                    pPivot.add(spike);
                }
                spikeGeo.dispose();
            }
            if (pauldronsTier >= 3) {
                const rimGeo = makeRoundedBox(pW * 0.68, 0.026 * S, pH * 0.86, 0.008 * S, 2, 2.4);
                const rimMesh = makeMesh(`pauldron_guard_${side}`, rimGeo, matBrass);
                rimMesh.position.set(sgn * (pW * 0.26), 0.048 * S, 0);
                rimMesh.rotation.set(0, 0, -sgn * 0.42);
                pPivot.add(rimMesh);
                rimGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matLeather, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.070 * S, rJoint: 0.058 * S, rEnd: 0.049 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        legRefs[side] = leg;
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = makeRoundedBox(0.086 * S, 0.084 * S, 0.034 * S, 0.014 * S, 2, 2.3);
        const kneePad = makeMesh(`knee_pad_${side}`, kneeGeo, side === 'l' ? matMetal : matRubber);
        kneePad.position.set(0, -0.022 * S, 0.054 * S);
        leg.lowerAttachFrame.add(kneePad);
        kneeGeo.dispose();

        if (side === 'r') {
            const holsterGeo = makeRoundedBox(0.044 * S, 0.115 * S, 0.068 * S, 0.012 * S, 2, 2.4);
            const holster = makeMesh('thigh_holster_mesh_r', holsterGeo, matRubber);
            holster.position.set(-0.072 * S, -L.upperLegLen * 0.45, 0.005 * S);
            leg.upperAttachFrame.add(holster);
            holsterGeo.dispose();
        }

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matLeather, sole: matRubber, hardware: matBrass }, {
            leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true
        });
    }

    buildHumanoidScarf(torsoSpec, trunk, matCloth, {
        scale: S, side: 'l', tailSweepX: 0.15 * S, backClearance: 0.04 * S, tasselMat: matBrass
    });

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.60), backAnchorZ - L.packD - 0.01 * S], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('hip_sheath_l', trunk.hipsPivot, [L.torsoW * 0.56, 0.06 * S, -0.04 * S], [0, 0, 0.2], {
        accepts: ['weapon_melee']
    });
    addSocket('thigh_holster_r', legRefs.r.upperBone, [-0.095 * S, -L.upperLegLen * 0.45, 0.01 * S], [0, -Math.PI * 0.5, 0], {
        accepts: ['weapon_ranged', 'weapon_melee']
    });
    addSocket('shoulder_mount_r', trunk.upperTorsoHost, [-L.shoulderHalfW * 0.85, trunk.toUpperTorsoY(L.shoulderLocalY + 0.08 * S), -0.02 * S], [0, 0, 0], {
        accepts: ['weapon_ranged', 'tool']
    });

    addAutoCollider(animGroup, { name: 'col_raider_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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