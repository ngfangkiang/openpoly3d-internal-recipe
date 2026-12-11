// Asset: cyborg_operative | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Role: Sci-Fi Cyborg Operative (vinyl_chibi 4.2x head ratio, asymmetric bionic right arm, dorsal micro-thrusters)
// Rig: biped_humanoid (lite_11 / standard_15 tiered) + core_pivot, pauldron_l/r_pivot, thruster_l/r_pivot

export const meta = {
    id: 'cyborg_operative',
    name: 'Cyborg Operative',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'energy_core'],
    sceneTags: ['character', 'cyborg', 'scifi', 'cyberpunk', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'titanium_cobalt', options: ['titanium_cobalt', 'stealth_obsidian', 'crimson_prototype'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.08, min: 0.90, max: 1.24, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'cyber_visor', options: ['cyber_visor', 'combat_helm', 'exposed_chrome'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Titanium Vanguard', values: { colorway: 'titanium_cobalt', accentColor: '', buildWidth: 1.08, pauldronsTier: 2, headgearStyle: 'cyber_visor', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Recon Frame', values: { colorway: 'stealth_obsidian', accentColor: '', buildWidth: 0.90, pauldronsTier: 1, headgearStyle: 'exposed_chrome', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Heavy Assault', values: { colorway: 'crimson_prototype', accentColor: '', buildWidth: 1.24, pauldronsTier: 3, headgearStyle: 'combat_helm', nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Night Ops', values: { colorway: 'stealth_obsidian', accentColor: '#00E5FF', buildWidth: 1.08, pauldronsTier: 2, headgearStyle: 'combat_helm', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Prototype MK-II', values: { colorway: 'crimson_prototype', accentColor: '#FF9E2C', buildWidth: 0.96, pauldronsTier: 3, headgearStyle: 'exposed_chrome', nightMode: false, scale: 1.0 } }
    },
    relatedAssets: ['plasma_pulse_rifle', 'cyber_hover_jetpack', 'neon_charging_dock', 'cyberpunk_street_kiosk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube, makeStrutBetween,
        bakeConvexEdgeHighlight, makeVinylHead, evalVinylHeadPoint, makeHelmetShell, makeHelmetVisor,
        mountPivotAtLocal, makeOffsetGroup, inferHumanoidRoleProfile, buildHumanoidRigTrunk,
        createHumanoidTorsoSpec, makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface, registerJoint, registerStyleUpdater,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['titanium_cobalt', 'stealth_obsidian', 'crimson_prototype'], 'titanium_cobalt');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.24, 1.08);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['cyber_visor', 'combat_helm', 'exposed_chrome'], 'cyber_visor');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        titanium_cobalt: {
            armor: '#365B96', suit: '#2C323E', chrome: '#B8C4D0', darkMetal: '#3A414A',
            skin: '#F4C6A8', hair: '#262A34', strap: '#434C5E', visor: '#1A3A5C', core: '#00E5FF'
        },
        stealth_obsidian: {
            armor: '#39404D', suit: '#222730', chrome: '#8F9AA8', darkMetal: '#2A3038',
            skin: '#EBC0A2', hair: '#222630', strap: '#353C48', visor: '#142638', core: '#00E5FF'
        },
        crimson_prototype: {
            armor: '#B63B48', suit: '#2E3038', chrome: '#C4CCD4', darkMetal: '#3C3F47',
            skin: '#F4C6A8', hair: '#2C282A', strap: '#4A3E3B', visor: '#2B1B24', core: '#FF9E2C'
        }
    };
    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.titanium_cobalt;
    const coreHex = resolveHex(accentColor, pal.core);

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
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.198 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.096 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        rCore: 0.044 * S,
        packW: 0.22 * S,
        packH: 0.23 * S,
        packD: 0.095 * S
    });

    const matSuit = makeMat('mat_cyborg_suit', 'primary_surface', {
        color: pal.suit, roughness: 0.82, metalness: 0.04, microKind: 'carbon_weave'
    });
    const matArmor = makeMat('mat_cyborg_armor', 'secondary_trim', {
        color: pal.armor, roughness: 0.34, metalness: 0.34, hdrMetalness: 0.68, hdrClearcoat: 0.38, microKind: 'panel_lines'
    });
    const matChrome = makeMat('mat_cyborg_chrome', 'metal_hardware', {
        color: pal.chrome, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35
    });
    const matDarkMetal = makeMat('mat_cyborg_dark_metal', 'metal_hardware', {
        color: pal.darkMetal, roughness: 0.32, metalness: 0.52, hdrMetalness: 0.84
    });
    const matSkin = makeMat('mat_cyborg_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.44, metalness: 0.02
    });
    const matHair = makeMat('mat_cyborg_hair', 'primary_surface', {
        color: pal.hair, roughness: 0.48, metalness: 0.04, aoBottom: 0.72
    });
    const matStrap = makeMat('mat_cyborg_strap', 'cloth_accent', {
        color: pal.strap, roughness: 0.86, metalness: 0.02, microKind: 'cloth_fold'
    });
    const matVisor = makeMat('mat_cyborg_visor', 'glass_clear', {
        color: pal.visor, roughness: 0.10, metalness: 0.42, hdrMetalness: 0.65,
        transparent: true, opacity: 0.78, depthWrite: false, side: THREE.FrontSide
    });
    const matCore = makeMat('mat_cyborg_core', 'emissive_core', {
        color: coreHex, roughness: 0.12, metalness: 0.10,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.40 : 0.32,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.32,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.40, nightUseAccent: true
    });

    const matDecalCore = makeCanvasDecal('mat_cyborg_core_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        ctx.fillStyle = '#0D1B2A';
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = coreHex;
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.34, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = w * 0.03;
        for (let i = 0; i < 6; i++) {
            const a = (i * Math.PI) / 3;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * w * 0.18, cy + Math.sin(a) * w * 0.18);
            ctx.lineTo(cx + Math.cos(a) * w * 0.42, cy + Math.sin(a) * w * 0.42);
            ctx.stroke();
        }
        ctx.fillStyle = coreHex;
        ctx.beginPath();
        ctx.arc(cx, cy, w * 0.16, 0, Math.PI * 2);
        ctx.fill();
    }, {
        size: 256, clipCircle: true, roughness: 0.16, metalness: 0.12,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.25 : 0.30,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.30,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.25, nightUseAccent: true
    });

    const matDecalBack = makeCanvasDecal('mat_cyborg_back_decal', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(20, 26, 36, 0.92)';
        ctx.fillRect(8, 8, w - 16, h - 16);
        ctx.strokeStyle = coreHex;
        ctx.lineWidth = 6;
        ctx.strokeRect(12, 12, w - 24, h - 24);
        ctx.fillStyle = '#E8EEF5';
        ctx.font = 'bold 42px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('CYB-09', w * 0.5, h * 0.38, w - 44);
        ctx.fillStyle = coreHex;
        ctx.fillRect(36, h * 0.64, (w - 72) * 0.72, 16);
        ctx.strokeStyle = '#8F9AA8';
        ctx.lineWidth = 3;
        ctx.strokeRect(36, h * 0.64, w - 72, 16);
    }, {
        width: 256, height: 160, roughness: 0.38, metalness: 0.20,
        emissive: coreHex, emissiveIntensity: nightMode ? 0.85 : 0.15,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.15,
        nightEmissive: coreHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.titanium_cobalt;
        const cHex = rHex(applied.accentColor, p.core);
        if (matByName.mat_cyborg_armor) matByName.mat_cyborg_armor.color.set(p.armor);
        if (matByName.mat_cyborg_suit) matByName.mat_cyborg_suit.color.set(p.suit);
        if (matByName.mat_cyborg_chrome) matByName.mat_cyborg_chrome.color.set(p.chrome);
        if (matByName.mat_cyborg_dark_metal) matByName.mat_cyborg_dark_metal.color.set(p.darkMetal);
        if (matByName.mat_cyborg_strap) matByName.mat_cyborg_strap.color.set(p.strap);
        if (matByName.mat_cyborg_visor) matByName.mat_cyborg_visor.color.set(p.visor);
        if (matByName.mat_cyborg_core) {
            matByName.mat_cyborg_core.color.set(cHex);
            setDayEmissive(matByName.mat_cyborg_core, cHex, 0.32);
            setNightEmissive(matByName.mat_cyborg_core, cHex, 1.40);
        }
        if (matByName.mat_cyborg_core_decal) {
            setDayEmissive(matByName.mat_cyborg_core_decal, cHex, 0.30);
            setNightEmissive(matByName.mat_cyborg_core_decal, cHex, 1.25);
        }
        if (matByName.mat_cyborg_back_decal) {
            setDayEmissive(matByName.mat_cyborg_back_decal, cHex, 0.15);
            setNightEmissive(matByName.mat_cyborg_back_decal, cHex, 0.85);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5
    });
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.3);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matDarkMetal);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('cyborg_torso', torsoSpec.makeTorsoGeo(), matSuit));
    trunk.torsoPivot.add(torsoMesh);

    const chestArmorGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.44, L.torsoH * 0.94, {
        isArmorPlate: true, clearance: 0.010 * S, thickness: 0.020 * S
    });
    const chestArmor = markNamedPart(makeMesh('cyborg_chest_cuirass', chestArmorGeo, matArmor));
    chestArmor.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(chestArmor);
    chestArmorGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, {
        overOuterGarment: true, thickness: 0.016 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('cyborg_utility_belt', beltGeo, matDarkMetal)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.002 * S);
    const buckleGeo = makeRoundedBox(0.064 * S, 0.052 * S, 0.024 * S, 0.009 * S, 2, 2.5);
    const buckleMesh = makeMesh('cyborg_belt_buckle', buckleGeo, matChrome);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const buckleGlowGeo = makeRoundedBox(0.030 * S, 0.018 * S, 0.012 * S, 0.004 * S, 2, 2.4);
    const buckleGlow = makeMesh('cyborg_belt_indicator', buckleGlowGeo, matCore, false);
    buckleGlow.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.010 * S);
    trunk.torsoPivot.add(buckleGlow);
    buckleGlowGeo.dispose();

    const pouchPosL = torsoSpec.evalOuterSurfaceAt(0.088 * S, Math.PI * 0.46, 0.006 * S);
    const pouchGeo = makeRoundedBox(0.052 * S, 0.082 * S, 0.072 * S, 0.012 * S, 2, 2.4);
    const pouchL = makeMesh('hip_battery_pouch_l', pouchGeo, matStrap);
    pouchL.position.set(pouchPosL[0], pouchPosL[1], pouchPosL[2]);
    trunk.torsoPivot.add(pouchL);
    pouchGeo.dispose();

    const canisterPosR = torsoSpec.evalOuterSurfaceAt(0.088 * S, -Math.PI * 0.46, 0.006 * S);
    const canisterGeo = makeLatheProfile([
        [0, -0.044 * S], [0.024 * S, -0.044 * S], [0.028 * S, -0.034 * S],
        [0.028 * S, 0.034 * S], [0.024 * S, 0.044 * S], [0, 0.044 * S]
    ], 12);
    const canisterR = makeMesh('hip_cell_canister_r', canisterGeo, matChrome);
    canisterR.position.set(canisterPosR[0], canisterPosR[1], canisterPosR[2]);
    trunk.torsoPivot.add(canisterR);
    canisterGeo.dispose();

    const strapGeo = makeTorsoConformedStrap(
        torsoSpec,
        [L.torsoW * 0.36, L.torsoH * 0.90, 0],
        [-L.torsoW * 0.44, 0.105 * S, 0],
        { mode: 'cross_chest', clearance: 0.012 * S, strapWidth: 0.042 * S, strapThick: 0.010 * S, inBackMountSpace: false }
    );
    trunk.torsoPivot.add(markNamedPart(makeMesh('cyborg_power_harness', strapGeo, matStrap)));
    strapGeo.dispose();

    const coreSurfacePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.68, 0, 0.005 * S);
    const corePivot = mountPivotAtLocal(
        'core_pivot',
        trunk.upperTorsoHost,
        [coreSurfacePos[0], trunk.toUpperTorsoY(coreSurfacePos[1]), coreSurfacePos[2]],
        {
            role: 'energy_core', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
            limitsDeg: { z: [-360, 360] }, idleMotion: { spinRpm: 14, spinAxis: 'z' }
        }
    );
    const coreBezelGeo = makeLatheProfile([
        [0, -0.014 * S], [L.rCore * 1.18, -0.014 * S], [L.rCore * 1.24, 0.008 * S],
        [L.rCore * 1.02, 0.016 * S], [L.rCore * 0.88, 0.012 * S], [0, 0.012 * S]
    ], 16);
    const coreBezel = markNamedPart(makeMesh('chest_reactor_bezel', coreBezelGeo, matChrome));
    coreBezel.rotation.x = Math.PI * 0.5;
    corePivot.add(coreBezel);
    coreBezelGeo.dispose();

    const coreCapGeo = makeLatheProfile([
        [0, 0], [L.rCore * 0.84, 0], [L.rCore * 0.84, 0.018 * S], [0, 0.018 * S]
    ], 16);
    const coreCap = makeMesh('chest_reactor_core', coreCapGeo, matCore, false);
    coreCap.rotation.x = Math.PI * 0.5;
    corePivot.add(coreCap);
    coreCapGeo.dispose();

    mountSurfaceDecal('decal_reactor_reticle', coreCap, matDecalCore, [L.rCore * 1.54, L.rCore * 1.54], {
        face: '+y', shape: 'circle', surfaceOffset: 0.003, parent: coreCap
    });

    const collarGeo = makeLatheProfile([
        [0, 0], [0.086 * S, 0], [0.092 * S, 0.022 * S], [0.078 * S, 0.046 * S],
        [0.068 * S, 0.048 * S], [0.064 * S, 0.010 * S], [0, 0.010 * S]
    ], 16);
    const collarMesh = makeMesh('cyborg_tech_collar', collarGeo, matDarkMetal);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.022 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const neckMesh = makeMesh('neck_column', new THREE.CylinderGeometry(0.056 * S, 0.064 * S, 0.115 * S, 12), matDarkMetal);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);

    const backPos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.64, Math.PI, 0.002 * S);
    const dorsalPackGeo = bakeConvexEdgeHighlight(makeRoundedBox(L.packW, L.packH, L.packD, 0.022 * S, 2, 2.4, 0.92), 0.10);
    const dorsalPack = markNamedPart(makeMesh('dorsal_power_pack', dorsalPackGeo, matArmor));
    dorsalPack.position.set(0, trunk.toUpperTorsoY(backPos[1]), backPos[2] - L.packD * 0.38);
    trunk.upperTorsoHost.add(dorsalPack);
    dorsalPackGeo.dispose();

    mountSurfaceDecal('decal_dorsal_status', dorsalPack, matDecalBack, [L.packW * 0.62, L.packH * 0.36], {
        face: '-z', surfaceOffset: 0.0045, offsetUV: [0, 0.02 * S], conformToSurface: 'auto', parent: trunk.upperTorsoHost
    });

    for (let i = 0; i < 4; i++) {
        const vY = L.torsoH * (0.20 + i * 0.105);
        const sp = torsoSpec.evalOuterSurfaceAt(vY, Math.PI, 0.002 * S);
        const vGeo = makeRoundedBox(0.066 * S, 0.026 * S, 0.036 * S, 0.007 * S, 2, 2.4);
        const vMesh = makeMesh(`spine_vertebra_${i + 1}`, vGeo, i % 2 === 0 ? matChrome : matDarkMetal);
        vMesh.position.set(0, trunk.toUpperTorsoY(sp[1]), sp[2] - 0.010 * S);
        trunk.upperTorsoHost.add(vMesh);
        vGeo.dispose();
    }

    for (const sgn of [-1, 1]) {
        const finGeo = makeRoundedBox(0.016 * S, 0.11 * S, 0.048 * S, 0.004 * S, 2, 2.5, 0.72);
        const fin = makeMesh(`dorsal_heatsink_${sgn > 0 ? 'l' : 'r'}`, finGeo, matChrome);
        fin.position.set(sgn * (L.packW * 0.36), trunk.toUpperTorsoY(backPos[1] + L.packH * 0.52), backPos[2] - L.packD * 0.42);
        fin.rotation.x = -0.22;
        trunk.upperTorsoHost.add(fin);
        finGeo.dispose();
    }

    let thrusterLPivot = null;
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const tPivot = mountPivotAtLocal(
            `thruster_${side}_pivot`,
            trunk.upperTorsoHost,
            [sgn * (L.packW * 0.56), trunk.toUpperTorsoY(backPos[1] - L.packH * 0.18), backPos[2] - L.packD * 0.45],
            { role: 'thruster_gimbal', kind: 'rigid_pivot', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-25, 35] } }
        );
        if (side === 'l') thrusterLPivot = tPivot;
        const tOffset = makeOffsetGroup(tPivot, `thruster_${side}_offset`, { rot: [0.34, 0, sgn * 0.14] });
        const podGeo = makeRoundedBox(0.068 * S, 0.115 * S, 0.068 * S, 0.016 * S, 2, 2.4, 0.88);
        tOffset.add(makeMesh(`thruster_pod_${side}`, podGeo, matDarkMetal));
        podGeo.dispose();

        const rNozzle = 0.028 * S;
        const nozzleGeo = makeLatheProfile([
            [0, -0.042 * S], [rNozzle * 1.12, -0.042 * S], [rNozzle * 0.84, 0.005 * S], [0, 0.005 * S]
        ], 12);
        const nozzleMesh = makeMesh(`thruster_nozzle_${side}`, nozzleGeo, matChrome);
        nozzleMesh.position.set(0, -0.056 * S, 0);
        tOffset.add(nozzleMesh);
        nozzleGeo.dispose();

        const glowGeo = makeLatheProfile([
            [0, -0.036 * S], [rNozzle * 0.78, -0.036 * S], [rNozzle * 0.58, -0.012 * S], [0, -0.012 * S]
        ], 10);
        const glowMesh = makeMesh(`thruster_glow_${side}`, glowGeo, matCore, false);
        glowMesh.position.set(0, -0.056 * S, 0);
        tOffset.add(glowMesh);
        glowGeo.dispose();
    }

    const headMesh = markNamedPart(makeMesh('cyborg_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.064 * L.headH;
    const eyeL = buildStylizedEye('eye_l', {
        radius: rEye, irisColor: '#2F6FD6', pupilShape: 'round', highlightStyle: 'anime_dual',
        showLash: true, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
    });
    snapToSurface(eyeL.group, headMesh, { parent: trunk.headPivot, azimuthDeg: 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });

    const eyeR = buildStylizedEye('eye_r', {
        radius: rEye, irisColor: coreHex, pupilShape: 'round', highlightStyle: 'single',
        showLash: false, showEyelid: true, eyelidColor: pal.darkMetal, skinMat: matDarkMetal
    });
    snapToSurface(eyeR.group, headMesh, { parent: trunk.headPivot, azimuthDeg: -22, elevationDeg: -4, normalOffset: -rEye * 0.20 });

    const rOpticRing = rEye * 1.24;
    const opticBezelPos = evalVinylHeadPoint(L.headH, -22, -4, 0.006 * S);
    const opticBezelGeo = makeLatheProfile([
        [rOpticRing * 0.80, -0.008 * S], [rOpticRing, -0.008 * S],
        [rOpticRing, 0.008 * S], [rOpticRing * 0.80, 0.008 * S]
    ], 16);
    const opticBezel = makeMesh('cyber_ocular_bezel_r', opticBezelGeo, matChrome);
    opticBezel.position.set(opticBezelPos[0], L.headH * 0.46 + opticBezelPos[1], opticBezelPos[2]);
    opticBezel.rotation.set(Math.PI * 0.5, 0, 0.36);
    trunk.headPivot.add(opticBezel);
    opticBezelGeo.dispose();

    const cheekPlatePos = evalVinylHeadPoint(L.headH, -48, -14, 0.004 * S);
    const cheekPlateGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.092 * S, 0.088 * S, 0.014 * S, 3.2, 2.2, { oval: 0.75 }), 0.10);
    const cheekPlate = makeMesh('bionic_cheek_plate_r', cheekPlateGeo, matChrome);
    cheekPlate.position.set(cheekPlatePos[0], L.headH * 0.46 + cheekPlatePos[1], cheekPlatePos[2]);
    cheekPlate.rotation.set(0.10, -0.82, -0.08);
    trunk.headPivot.add(cheekPlate);
    cheekPlateGeo.dispose();

    buildHumanoidFacialFeatures(
        headMesh,
        trunk.headPivot,
        { skin: matSkin, vocoderFrame: matDarkMetal, vocoderGlow: matCore },
        {
            headH: L.headH,
            noseStyle: headgearStyle === 'combat_helm' ? 'none' : 'chiseled_bridge',
            mouthStyle: headgearStyle === 'combat_helm' ? 'visor_vocoder' : 'stoic_line',
            accentColor: coreHex
        }
    );

    if (headgearStyle === 'combat_helm') {
        const hairUnder = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        hairUnder.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hairUnder.group);

        const helmCfg = {
            style: 'combat_helm', expand: 1.07, crownExpand: 1.09, sideExpand: 1.06, backExpand: 1.08,
            wallThick: 0.016 * S, faceOpenHalfWDeg: 56, faceTopElevDeg: 28, faceBotElevDeg: -34, chinGuard: false
        };
        const helmGeo = makeHelmetShell(L.headH, helmCfg);
        const helmMesh = markNamedPart(makeMesh('cyborg_combat_helmet', helmGeo, matArmor));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const visorGeo = makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'tactical_armored' });
        const visorMesh = markNamedPart(makeMesh('cyborg_armored_visor', visorGeo, matVisor));
        visorMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(visorMesh);
        visorGeo.dispose();

        const crestPts = [
            evalVinylHeadPoint(L.headH, 0, 56, 0.036 * S),
            evalVinylHeadPoint(L.headH, 0, 82, 0.044 * S),
            evalVinylHeadPoint(L.headH, 180, 68, 0.040 * S),
            evalVinylHeadPoint(L.headH, 180, 32, 0.032 * S)
        ].map((p) => [p[0], L.headH * 0.46 + p[1], p[2]]);
        const crestGeo = makeTaperedTube(crestPts, [0.012 * S, 0.018 * S, 0.016 * S, 0.010 * S], 12, 8, {
            profile: 'd_trim', aspect: 1.4, widthHint: [1, 0, 0]
        });
        trunk.headPivot.add(makeMesh('cyborg_helm_crest', crestGeo, matChrome));
        crestGeo.dispose();
    } else if (headgearStyle === 'cyber_visor') {
        const hairMain = buildStylizedHairstyle(L.headH, 'spiky_hero', matHair, { hasAhoge: false });
        hairMain.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hairMain.group);

        const goggleCfg = {
            style: 'combat_helm', expand: 1.04, crownExpand: 1.04, sideExpand: 1.04, backExpand: 1.04,
            wallThick: 0.012 * S, faceOpenHalfWDeg: 58, faceTopElevDeg: 18, faceBotElevDeg: -16
        };
        const visorGeo = makeHelmetVisor(L.headH, { ...goggleCfg, visorStyle: 'combat_goggle' });
        const visorMesh = markNamedPart(makeMesh('cyborg_tactical_visor', visorGeo, matVisor));
        visorMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(visorMesh);
        visorGeo.dispose();

        for (const sgn of [-1, 1]) {
            const podPos = evalVinylHeadPoint(L.headH, sgn * 84, 0, 0.008 * S);
            const podGeo = makeRoundedBox(0.032 * S, 0.064 * S, 0.072 * S, 0.010 * S, 2, 2.4);
            const pod = makeMesh(`visor_temple_pod_${sgn > 0 ? 'l' : 'r'}`, podGeo, matArmor);
            pod.position.set(podPos[0], L.headH * 0.46 + podPos[1], podPos[2]);
            trunk.headPivot.add(pod);
            podGeo.dispose();
        }
    } else {
        const hairMohawk = buildStylizedHairstyle(L.headH, 'mohawk', matHair, { claspMat: matChrome });
        hairMohawk.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hairMohawk.group);

        const bridgePts = [
            evalVinylHeadPoint(L.headH, -76, 12, 0.006 * S),
            evalVinylHeadPoint(L.headH, -38, 22, 0.008 * S),
            evalVinylHeadPoint(L.headH, -6, 26, 0.008 * S)
        ].map((p) => [p[0], L.headH * 0.46 + p[1], p[2]]);
        const bridgeGeo = makeTaperedTube(bridgePts, [0.014 * S, 0.016 * S, 0.012 * S], 10, 8, { profile: 'strap', aspect: 1.8 });
        trunk.headPivot.add(markNamedPart(makeMesh('neural_brow_implant', bridgeGeo, matChrome)));
        bridgeGeo.dispose();
    }

    const earPosR = evalVinylHeadPoint(L.headH, -90, 2, 0.012 * S);
    const commBaseGeo = makeRoundedBox(0.026 * S, 0.056 * S, 0.052 * S, 0.008 * S, 2, 2.4);
    const commBase = makeMesh('comm_earpiece_r', commBaseGeo, matDarkMetal);
    commBase.position.set(earPosR[0], L.headH * 0.46 + earPosR[1], earPosR[2]);
    trunk.headPivot.add(commBase);
    commBaseGeo.dispose();

    const antStart = [earPosR[0] - 0.008 * S, L.headH * 0.46 + earPosR[1] + 0.020 * S, earPosR[2] - 0.008 * S];
    const antEnd = [earPosR[0] - 0.022 * S, L.headH * 0.46 + earPosR[1] + 0.165 * S, earPosR[2] - 0.032 * S];
    makeStrutBetween('comm_antenna_r', antStart, antEnd, [0.006 * S, 0.003 * S], matChrome, { embed: 0.008 * S, parent: trunk.headPivot });

    const antTipGeo = makeRoundedBox(0.014 * S, 0.014 * S, 0.014 * S, 0.005 * S, 2, 2.4);
    const antTip = makeMesh('comm_antenna_tip_r', antTipGeo, matCore, false);
    antTip.position.set(antEnd[0], antEnd[1], antEnd[2]);
    trunk.headPivot.add(antTip);
    antTipGeo.dispose();

    const limitScale = roleProfile.limitsScale || 1.0;

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const isBionicArm = side === 'r';
        const arm = makeSkinnedLimb(`arm_${side}`, isBionicArm ? matChrome : matSuit, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const cuffGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.12, yEndFrac: 0.86,
            clearance: 0.013 * S, flareTop: 0.010 * S, flareBot: 0.006 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`gauntlet_${side}`, cuffGeo, isBionicArm ? matArmor : matDarkMetal)));
        cuffGeo.dispose();

        if (isBionicArm) {
            const bicepCuffGeo = makeConformedLimbCuff(arm, {
                segment: 'upper', yStartFrac: 0.20, yEndFrac: 0.78,
                clearance: 0.012 * S, flareTop: 0.008 * S, flareBot: 0.006 * S
            });
            arm.upperAttachFrame.add(makeMesh('bionic_bicep_housing_r', bicepCuffGeo, matDarkMetal));
            bicepCuffGeo.dispose();

            const conduitGeo = makeRoundedBox(0.014 * S, L.lowerArmLen * 0.56, 0.016 * S, 0.004 * S, 2, 2.4);
            const conduit = makeMesh('bionic_forearm_conduit_r', conduitGeo, matCore, false);
            conduit.position.set(-0.048 * S, -L.lowerArmLen * 0.48, 0.012 * S);
            arm.lowerAttachFrame.add(conduit);
            conduitGeo.dispose();
        }

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, isBionicArm ? matChrome : matDarkMetal, {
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
                    role: 'pauldron_hinge', kind: 'rigid_pivot', order: 'XYZ', axes: ['z'],
                    limitsDeg: side === 'l' ? { z: [-8, 40] } : { z: [-40, 8] }
                }
            );
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.12);
            const pGeo = bakeConvexEdgeHighlight(
                makeCurvedPatch(pW, 0.135 * S, 0.022 * S, 2.7 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.135 * S), { oval: 0.76 }),
                0.12
            );
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matArmor));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const trimGeo = makeRoundedBox(pW * 0.72, 0.016 * S, 0.028 * S, 0.005 * S, 2, 2.4);
            const trimMesh = makeMesh(`pauldron_trim_${side}`, trimGeo, matChrome);
            trimMesh.position.set(sgn * (pW * 0.36), 0.044 * S, 0);
            trimMesh.rotation.z = -sgn * 0.42;
            pPivot.add(trimMesh);
            trimGeo.dispose();

            if (pauldronsTier >= 3) {
                const finGeo = makeRoundedBox(0.022 * S, 0.068 * S, 0.088 * S, 0.006 * S, 2, 2.4, 0.78);
                const finMesh = makeMesh(`pauldron_fin_${side}`, finGeo, matDarkMetal);
                finMesh.position.set(sgn * (pW * 0.54), 0.058 * S, -0.006 * S);
                finMesh.rotation.z = -sgn * 0.28;
                pPivot.add(finMesh);
                finGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matSuit, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        const upperLegSpec = {
            ...leg.jointSpecs.upper,
            limitsDeg: { x: [Math.round(-42 * limitScale), Math.round(36 * limitScale)], z: [-24, 24] }
        };
        registerJoint(leg.upperBone, upperLegSpec);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const kneeGeo = bakeConvexEdgeHighlight(makeCurvedPatch(0.092 * S, 0.082 * S, 0.018 * S, 3.0, 2.2, { oval: 0.78 }), 0.10);
        const kneeCap = makeMesh(`knee_armor_${side}`, kneeGeo, matArmor);
        kneeCap.position.set(0, -0.012 * S, 0.056 * S);
        leg.lowerAttachFrame.add(kneeCap);
        kneeGeo.dispose();

        const greaveGeo = makeConformedLimbCuff(leg, {
            segment: 'lower', yStartFrac: 0.16, yEndFrac: 0.68,
            clearance: 0.013 * S, flareTop: 0.009 * S, flareBot: 0.006 * S
        });
        leg.lowerAttachFrame.add(makeMesh(`shin_greave_${side}`, greaveGeo, matDarkMetal));
        greaveGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matArmor, sole: matDarkMetal, hardware: matChrome
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(backPos[1]), backPos[2] - L.packD * 0.90], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('shoulder_mount_r', trunk.upperTorsoHost, [-(L.shoulderHalfW * 0.86), trunk.toUpperTorsoY(L.torsoH * 0.96), -0.02 * S], [0, 0, 0], {
        accepts: ['weapon_ranged']
    });
    if (thrusterLPivot) {
        addSocket('thruster_fx', thrusterLPivot, [0, -0.098 * S, -0.024 * S], [Math.PI, 0, 0], {
            accepts: ['vfx_thruster']
        });
    }
    addSocket('hip_holster_r', trunk.hipsPivot, [-(L.hipSpreadX + 0.078 * S), 0.01 * S, 0], [0, -Math.PI * 0.5, 0], {
        accepts: ['weapon_ranged', 'weapon_melee']
    });

    addAutoCollider(animGroup, { name: 'col_cyborg_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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