// Asset: android | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Role: Sci-Fi Cyber Android (vinyl_chibi 4.2x head-to-body, hybrid skinned biped_humanoid)
// Features: Modular helmet/visor/synthetic head, chest energy core, articulated pauldrons & dorsal thrusters

export const meta = {
    id: 'android',
    name: 'Cyber Android',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.48, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'energy_core'],
    sceneTags: ['character', 'android', 'scifi', 'cyber', 'trooper', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'ceramic_white', options: ['ceramic_white', 'stealth_obsidian', 'cobalt_sentinel'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.04, min: 0.90, max: 1.18, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'tactical_visor', options: ['tactical_visor', 'open_synthetic', 'eva_dome'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.85, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Ceramic Vanguard', values: { colorway: 'ceramic_white', accentColor: '', buildWidth: 1.04, pauldronsTier: 2, headgearStyle: 'tactical_visor', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Synthetic Scout', values: { colorway: 'ceramic_white', accentColor: '#3FB950', buildWidth: 0.90, pauldronsTier: 1, headgearStyle: 'open_synthetic', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Orbital Heavy', values: { colorway: 'cobalt_sentinel', accentColor: '#FF9E2C', buildWidth: 1.18, pauldronsTier: 3, headgearStyle: 'eva_dome', nightMode: false, scale: 1.2 } },
        night_or_state: { label: 'Stealth Recon', values: { colorway: 'stealth_obsidian', accentColor: '#00E5FF', buildWidth: 0.98, pauldronsTier: 2, headgearStyle: 'eva_dome', nightMode: true, scale: 1.0 } },
        alt_silhouette: { label: 'Civic Synthetic', values: { colorway: 'cobalt_sentinel', accentColor: '#FF3B6B', buildWidth: 0.96, pauldronsTier: 1, headgearStyle: 'open_synthetic', nightMode: false, scale: 1.05 } }
    },
    relatedAssets: ['plasma_pulse_carbine', 'cyber_drone_companion', 'sci_fi_charging_pod', 'hologram_terminal_desk'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube, makeRecessedPanel, bakeConvexEdgeHighlight,
        makeVinylHead, evalVinylHeadPoint, makeHelmetShell, makeHelmetVisor, buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec, makeConformedGarmentShell, makeTorsoConformedStrap,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        mountPivotAtLocal, registerJoint, registerStyleUpdater, registerMaterialEffect,
        markNamedPart, addSocket, addAutoCollider, animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['ceramic_white', 'stealth_obsidian', 'cobalt_sentinel'], 'ceramic_white');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.18, 1.04);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['tactical_visor', 'open_synthetic', 'eva_dome'], 'tactical_visor');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.85, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        ceramic_white: { armor: '#EEF5FB', chassis: '#3A414A', metal: '#B8C4D0', skin: '#F4C6A8', hair: '#262A34', cloth: '#525964', visor: '#1E2A3A', core: '#00E5FF' },
        stealth_obsidian: { armor: '#2E333B', chassis: '#1E222A', metal: '#7A828E', skin: '#E5BCA2', hair: '#232732', cloth: '#3B424E', visor: '#141B26', core: '#00E5FF' },
        cobalt_sentinel: { armor: '#2F6FD6', chassis: '#2B313B', metal: '#D4A24C', skin: '#F2C1A0', hair: '#2A2E38', cloth: '#424A57', visor: '#182538', core: '#FF9E2C' }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.ceramic_white;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.45 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.24 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.46 * S,
        shoulderLocalY: 0.38 * S,
        shoulderHalfW: 0.20 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.096 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S
    });

    const matArmor = makeMat('mat_android_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.42, metalness: 0.14, hdrMetalness: 0.35, hdrClearcoat: 0.45, microKind: 'panel_lines'
    });
    const matChassis = makeMat('mat_android_chassis', 'secondary_trim', {
        color: pal.chassis, roughness: 0.78, metalness: 0.08, microKind: 'carbon_weave'
    });
    const matMetal = makeMat('mat_android_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.26, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35
    });
    const matSkin = makeMat('mat_android_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.44, metalness: 0.02
    });
    const matCloth = makeMat('mat_android_cloth', 'cloth_accent', {
        color: pal.cloth, roughness: 0.84, metalness: 0.02, microKind: 'rubber'
    });
    const matHair = makeMat('mat_android_hair', 'primary_surface', {
        color: pal.hair, roughness: 0.46, metalness: 0.04, aoBottom: 0.72
    });
    const matVisor = makeMat('mat_android_visor', 'glass_clear', {
        color: pal.visor, roughness: 0.10, metalness: 0.32, hdrMetalness: 0.75, hdrClearcoat: 0.85,
        transparent: headgearStyle === 'eva_dome', opacity: headgearStyle === 'eva_dome' ? 0.58 : 1.0,
        depthWrite: headgearStyle !== 'eva_dome',
        dayEmissive: coreHex, dayEmissiveIntensity: 0.08, nightEmissive: coreHex, nightEmissiveIntensity: 0.35, nightUseAccent: true
    });
    const matCore = makeMat('mat_android_core', 'emissive_core', {
        color: coreHex, roughness: 0.14, metalness: 0.10,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.32,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.32, nightEmissive: coreHex, nightEmissiveIntensity: 1.45, nightUseAccent: true
    });
    registerMaterialEffect(matCore, { pulseHz: 0.85, pulseAmpRange: [0.75, 1.25] });

    const decalChestMat = makeCanvasDecal('decal_android_core_ring', (ctx, w, h) => {
        ctx.clearRect(0, 0, w, h);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const r = w * 0.46;
        ctx.fillStyle = '#18202C';
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = coreHex;
        ctx.lineWidth = w * 0.055;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.78, 0, Math.PI * 2);
        ctx.stroke();
        ctx.strokeStyle = '#EEF5FB';
        ctx.lineWidth = w * 0.025;
        for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2;
            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * r * 0.42, cy + Math.sin(a) * r * 0.42);
            ctx.lineTo(cx + Math.cos(a) * r * 0.68, cy + Math.sin(a) * r * 0.68);
            ctx.stroke();
        }
        ctx.fillStyle = coreHex;
        ctx.font = `bold ${Math.round(w * 0.16)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('A-09', cx, cy, w * 0.56);
    }, {
        size: 256, clipCircle: true, roughness: 0.22, metalness: 0.12,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.20, nightEmissive: coreHex, nightEmissiveIntensity: 0.95, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.ceramic_white;
        const c = rHex(applied.accentColor, p.core);
        if (matByName.mat_android_armor) matByName.mat_android_armor.color.set(p.armor);
        if (matByName.mat_android_chassis) matByName.mat_android_chassis.color.set(p.chassis);
        if (matByName.mat_android_metal) matByName.mat_android_metal.color.set(p.metal);
        if (matByName.mat_android_cloth) matByName.mat_android_cloth.color.set(p.cloth);
        if (matByName.mat_android_visor) {
            matByName.mat_android_visor.color.set(p.visor);
            setDayEmissive(matByName.mat_android_visor, c, 0.08);
            setNightEmissive(matByName.mat_android_visor, c, 0.35);
        }
        if (matByName.mat_android_core) {
            matByName.mat_android_core.color.set(c);
            setDayEmissive(matByName.mat_android_core, c, 0.32);
            setNightEmissive(matByName.mat_android_core, c, 1.45);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });
    const torsoSpec = createHumanoidTorsoSpec({ torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5 });

    // Pelvis & hip chassis
    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.070 * S * 1.3);
    const pelvisD = Math.max(hipSlice.rz * 2, 0.205 * S);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, pelvisD, 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = markNamedPart(makeMesh('pelvis_wrap', pelvisGeo, matChassis));
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const codGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.115 * S, 0.115 * S, 0.046 * S, 0.016 * S, 2, 2.3, 0.78), 0.10);
    const codPlate = makeMesh('pelvis_front_plate', codGeo, matArmor);
    codPlate.position.set(0, 0.025 * S, pelvisD * 0.5 + 0.008 * S);
    trunk.hipsPivot.add(codPlate);
    codGeo.dispose();

    // Inner undersuit torso + layered armor cuirass + lamellar ribs + waist belt
    const torsoMesh = markNamedPart(makeMesh('android_torso_chassis', torsoSpec.makeTorsoGeo(), matChassis));
    trunk.torsoPivot.add(torsoMesh);

    const cuirassGeo = bakeConvexEdgeHighlight(
        makeConformedGarmentShell(torsoSpec, L.torsoH * 0.44, L.torsoH * 0.94, { isArmorPlate: true, clearance: 0.010 * S, thickness: 0.020 * S }),
        0.12
    );
    const cuirassMesh = markNamedPart(makeMesh('android_chest_cuirass', cuirassGeo, matArmor));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    for (const [idx, yFrac] of [0.28, 0.39].entries()) {
        const ribY = L.torsoH * yFrac;
        const ribGeo = makeConformedGarmentShell(torsoSpec, ribY - 0.018 * S, ribY + 0.018 * S, { isTrimBand: true, thickness: 0.012 * S });
        trunk.torsoPivot.add(markNamedPart(makeMesh(`android_ab_rib_${idx}`, ribGeo, matMetal)));
        ribGeo.dispose();
    }

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.055 * S, 0.135 * S, { overOuterGarment: true, thickness: 0.016 * S });
    trunk.torsoPivot.add(makeMesh('android_waist_belt', beltGeo, matCloth));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.095 * S, 0, 0.004 * S);
    const buckleGeo = makeRoundedBox(0.064 * S, 0.052 * S, 0.024 * S, 0.008 * S, 2, 2.4);
    const buckleMesh = makeMesh('android_belt_buckle', buckleGeo, matMetal);
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2]);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();

    const buckleLed = makeMesh('android_belt_led', makeRoundedBox(0.032 * S, 0.014 * S, 0.012 * S, 0.004 * S, 2, 2.2), matCore, false);
    buckleLed.position.set(bucklePos[0], bucklePos[1], bucklePos[2] + 0.011 * S);
    trunk.torsoPivot.add(buckleLed);

    // Asymmetric hip data pouch (left side) + diagonal tactical harness strap
    const hipPouchPos = torsoSpec.evalOuterSurfaceAt(0.085 * S, Math.PI * 0.48, 0.016 * S);
    const hipPouch = markNamedPart(makeMesh('android_hip_pouch_l', makeRoundedBox(0.048 * S, 0.082 * S, 0.072 * S, 0.012 * S, 2, 2.3), matCloth));
    hipPouch.position.set(hipPouchPos[0], hipPouchPos[1], hipPouchPos[2]);
    trunk.torsoPivot.add(hipPouch);

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.90, Math.PI * 0.38, 0.006 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -Math.PI * 0.42, 0.006 * S);
    const strapGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.024 * S, strapWidth: 0.034 * S, strapThick: 0.010 * S, inBackMountSpace: false
    });
    const harnessStrap = markNamedPart(makeMesh('android_diag_harness', strapGeo, matCloth));
    harnessStrap.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(harnessStrap);
    strapGeo.dispose();

    // Recessed chest energy core (standard core_pivot + circular telemetry decal)
    const corePos = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.008 * S);
    const rCore = 0.048 * S;
    const coreBezelGeo = makeLatheProfile([
        [0, -0.014 * S], [rCore * 1.15, -0.014 * S], [rCore * 1.22, 0.002 * S], [rCore * 1.05, 0.014 * S], [0, 0.014 * S]
    ], 18);
    coreBezelGeo.rotateX(Math.PI * 0.5);
    const coreHousing = markNamedPart(makeMesh('chest_core_housing', coreBezelGeo, matMetal));
    coreHousing.position.set(corePos[0], trunk.toUpperTorsoY(corePos[1]), corePos[2]);
    trunk.upperTorsoHost.add(coreHousing);
    coreBezelGeo.dispose();

    mountSurfaceDecal('chest_core_decal', coreHousing, decalChestMat, [rCore * 1.75, rCore * 1.75], {
        face: '+z', shape: 'circle', surfaceOffset: 0.0045, conformToSurface: 'auto', parent: trunk.upperTorsoHost
    });

    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [corePos[0], trunk.toUpperTorsoY(corePos[1]), corePos[2] + 0.008 * S], {
        role: 'energy_core', order: 'XYZ', axes: ['z'], limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 14, spinAxis: 'z' }
    });
    const coreCrystal = makeMesh('chest_core_crystal', makeRoundedBox(rCore * 0.82, rCore * 0.82, 0.020 * S, 0.008 * S, 2, 2.2), matCore, false);
    coreCrystal.rotation.z = Math.PI * 0.25;
    corePivot.add(coreCrystal);

    // Sculpted neck column + circular collar ring + twin synthetic neck cables
    const rNeck = 0.058 * S;
    const neckGeo = new THREE.CylinderGeometry(rNeck * 0.94, rNeck * 1.06, 0.115 * S, 14);
    const neckMesh = makeMesh('neck_column', neckGeo, matChassis);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.012 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, 0], [rNeck * 1.38, 0], [rNeck * 1.44, 0.018 * S], [rNeck * 1.24, 0.042 * S], [0, 0.042 * S]
    ], 18);
    const collarMesh = makeMesh('neck_collar_ring', collarGeo, matArmor);
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.022 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const cableGeo = makeTaperedTube([
            [sgn * 0.046 * S, trunk.toUpperTorsoY(L.torsoH - 0.015 * S), 0.025 * S],
            [sgn * 0.056 * S, trunk.toUpperTorsoY(L.torsoH + 0.024 * S), 0.018 * S],
            [sgn * 0.044 * S, trunk.toUpperTorsoY(L.torsoH + 0.058 * S), 0.008 * S]
        ], 0.008 * S, 10, 8);
        trunk.upperTorsoHost.add(makeMesh(`neck_cable_${side}`, cableGeo, matMetal));
        cableGeo.dispose();
    }

    // Dorsal spine & articulated jetpack/thruster focal back anchor
    const backZ = -L.torsoD * 0.50;
    const spineHousingGeo = makeRecessedPanel(0.15 * S, 0.28 * S, 0.068 * S, 0.018 * S, 0.016 * S, 0.008 * S, { upAxis: '-z' });
    const spineHousing = markNamedPart(makeMesh('dorsal_spine_housing', spineHousingGeo, matArmor));
    spineHousing.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.62), backZ - 0.018 * S);
    trunk.upperTorsoHost.add(spineHousing);
    spineHousingGeo.dispose();

    for (let i = 0; i < 3; i++) {
        const vY = trunk.toUpperTorsoY(L.torsoH * (0.48 + i * 0.14));
        const vertLed = makeMesh(`dorsal_spine_led_${i}`, makeRoundedBox(0.052 * S, 0.018 * S, 0.018 * S, 0.004 * S, 2, 2.2), matCore, false);
        vertLed.position.set(0, vY, backZ - 0.044 * S);
        trunk.upperTorsoHost.add(vertLed);
    }

    let thrusterFxHost = trunk.upperTorsoHost;
    let thrusterFxPos = [0, trunk.toUpperTorsoY(L.torsoH * 0.44), backZ - 0.058 * S];

    if (pauldronsTier >= 2) {
        const rNozzle = (pauldronsTier >= 3 ? 0.042 : 0.034) * S;
        const podH = (pauldronsTier >= 3 ? 0.24 : 0.18) * S;
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const tPivot = mountPivotAtLocal(`thruster_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * 0.105 * S, trunk.toUpperTorsoY(L.torsoH * 0.66), backZ - 0.042 * S
            ], { role: 'thruster_gimbal', order: 'XYZ', axes: ['x'], limitsDeg: { x: [-25, 25] } });

            const podGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, podH, 0.082 * S, 0.016 * S, 2, 2.4, 0.92), 0.10);
            const podMesh = markNamedPart(makeMesh(`jetpack_pod_${side}`, podGeo, matArmor));
            podMesh.position.set(0, -0.02 * S, -0.02 * S);
            tPivot.add(podMesh);
            podGeo.dispose();

            const nozzleGeo = makeLatheProfile([
                [0, 0], [rNozzle * 0.72, 0], [rNozzle, -0.048 * S], [rNozzle * 0.84, -0.054 * S], [0, -0.046 * S]
            ], 14);
            const nozzleMesh = makeMesh(`thruster_nozzle_${side}`, nozzleGeo, matMetal);
            nozzleMesh.position.set(0, -podH * 0.5 - 0.012 * S, -0.02 * S);
            tPivot.add(nozzleMesh);
            nozzleGeo.dispose();

            const glowMesh = makeMesh(`thruster_glow_${side}`, new THREE.CylinderGeometry(rNozzle * 0.56, rNozzle * 0.42, 0.018 * S, 12), matCore, false);
            glowMesh.position.set(0, -podH * 0.5 - 0.052 * S, -0.02 * S);
            tPivot.add(glowMesh);

            if (pauldronsTier >= 3) {
                const finGeo = makeRoundedBox(0.088 * S, 0.018 * S, 0.062 * S, 0.005 * S, 2, 2.2);
                const finMesh = makeMesh(`jetpack_winglet_${side}`, finGeo, matMetal);
                finMesh.position.set(sgn * 0.068 * S, 0.045 * S, -0.032 * S);
                finMesh.rotation.z = sgn * 0.35;
                tPivot.add(finMesh);
                finGeo.dispose();
            }

            if (side === 'l') {
                thrusterFxHost = tPivot;
                thrusterFxPos = [0, -podH * 0.5 - 0.068 * S, -0.02 * S];
            }
        }
    }

    // Head, cyber eyes, facial features & modular headgear
    const headMesh = markNamedPart(makeMesh('android_head', makeVinylHead(L.headH, 20), headgearStyle === 'open_synthetic' ? matSkin : matChassis));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.065 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: coreHex, pupilShape: 'round', highlightStyle: 'anime_dual',
            showLash: headgearStyle === 'open_synthetic', showEyelid: headgearStyle === 'open_synthetic',
            eyelidColor: pal.skin, skinMat: headgearStyle === 'open_synthetic' ? matSkin : matChassis
        });
        snapToSurface(eyeObj.group, headMesh, { parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22 });
    }

    const useVocoder = headgearStyle !== 'open_synthetic';
    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, {
        skin: headgearStyle === 'open_synthetic' ? matSkin : matChassis,
        vocoderFrame: matMetal,
        vocoderGlow: matCore
    }, {
        headH: L.headH,
        noseStyle: useVocoder ? 'none' : 'chiseled_bridge',
        mouthStyle: useVocoder ? 'visor_vocoder' : 'stoic_line',
        accentColor: coreHex
    });

    // Ear audio pods on both temples
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const earPt = evalVinylHeadPoint(L.headH, sgn * 90, -2, 0.012 * S);
        const earGeo = makeLatheProfile([
            [0, -0.014 * S], [0.036 * S, -0.014 * S], [0.042 * S, 0.004 * S], [0.032 * S, 0.022 * S], [0, 0.022 * S]
        ], 14);
        earGeo.rotateZ(-sgn * Math.PI * 0.5);
        const earPod = makeMesh(`head_audio_pod_${side}`, earGeo, matMetal);
        earPod.position.set(earPt[0], L.headH * 0.46 + earPt[1], earPt[2]);
        trunk.headPivot.add(earPod);
        earGeo.dispose();

        const earLed = makeMesh(`head_audio_led_${side}`, new THREE.CylinderGeometry(0.016 * S, 0.016 * S, 0.008 * S, 12), matCore, false);
        earLed.rotation.z = Math.PI * 0.5;
        earLed.position.set(earPt[0] + sgn * 0.022 * S, L.headH * 0.46 + earPt[1], earPt[2]);
        trunk.headPivot.add(earLed);
    }

    // Asymmetric left-temple comm antenna
    const antBasePt = evalVinylHeadPoint(L.headH, 90, 14, 0.020 * S);
    const antShaft = makeMesh('head_comm_antenna_l', makeTaperedTube([
        [antBasePt[0], L.headH * 0.46 + antBasePt[1], antBasePt[2]],
        [antBasePt[0] + 0.022 * S, L.headH * 0.46 + antBasePt[1] + 0.09 * S, antBasePt[2] - 0.025 * S],
        [antBasePt[0] + 0.018 * S, L.headH * 0.46 + antBasePt[1] + 0.18 * S, antBasePt[2] - 0.055 * S]
    ], [0.009 * S, 0.006 * S, 0.004 * S], 10, 8), matMetal);
    trunk.headPivot.add(antShaft);

    const antTip = makeMesh('head_comm_tip_l', new THREE.SphereGeometry(0.009 * S, 10, 8), matCore, false);
    antTip.position.set(antBasePt[0] + 0.018 * S, L.headH * 0.46 + antBasePt[1] + 0.185 * S, antBasePt[2] - 0.055 * S);
    trunk.headPivot.add(antTip);

    if (headgearStyle === 'tactical_visor') {
        const helmCfg = { style: 'combat_helm', expand: 1.07, wallThick: 0.020 * S, faceOpenHalfWDeg: 56, chinGuard: false };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.10);
        const helmMesh = markNamedPart(makeMesh('android_helmet_shell', helmGeo, matArmor));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const visorGeo = makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'combat_goggle' });
        const visorMesh = markNamedPart(makeMesh('android_helmet_visor', visorGeo, matVisor));
        visorMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(visorMesh);
        visorGeo.dispose();
    } else if (headgearStyle === 'eva_dome') {
        const helmCfg = { style: 'eva_helmet', expand: 1.10, wallThick: 0.022 * S, faceOpenHalfWDeg: 60 };
        const helmGeo = bakeConvexEdgeHighlight(makeHelmetShell(L.headH, helmCfg), 0.10);
        const helmMesh = markNamedPart(makeMesh('android_eva_shell', helmGeo, matArmor));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const visorGeo = makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'eva_dome' });
        const visorMesh = markNamedPart(makeMesh('android_eva_visor', visorGeo, matVisor));
        visorMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(visorMesh);
        visorGeo.dispose();
    } else {
        const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { hasAhoge: true, underHelmet: false });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const templePt = evalVinylHeadPoint(L.headH, 42, 18, 0.005 * S);
        const templeLed = makeMesh('synthetic_temple_led', makeRoundedBox(0.022 * S, 0.008 * S, 0.010 * S, 0.002 * S, 2, 2.2), matCore, false);
        templeLed.position.set(templePt[0], L.headH * 0.46 + templePt[1], templePt[2]);
        templeLed.rotation.y = 0.65;
        trunk.headPivot.add(templeLed);
    }

    // Skinned arms, segmented cyber cuffs, mitten hands, sockets & articulated pauldrons
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matChassis, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen, rTop: 0.058 * S, rJoint: 0.048 * S, rEnd: 0.042 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 20, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`, parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const upperShellGeo = makeConformedLimbCuff(arm, { segment: 'upper', yStartFrac: 0.16, yEndFrac: 0.84, clearance: 0.012 * S, flareTop: 0.008 * S, flareBot: 0.004 * S });
        arm.upperAttachFrame.add(makeMesh(`upper_arm_armor_${side}`, upperShellGeo, matArmor));
        upperShellGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, { segment: 'lower', yStartFrac: 0.12, yEndFrac: 0.88, clearance: 0.014 * S, flareTop: 0.010 * S, flareBot: 0.006 * S });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`forearm_bracer_${side}`, bracerGeo, matArmor)));
        bracerGeo.dispose();

        const wristLed = makeMesh(`forearm_led_${side}`, makeRoundedBox(0.016 * S, 0.052 * S, 0.014 * S, 0.004 * S, 2, 2.2), matCore, false);
        wristLed.position.set(sgn * 0.056 * S, -L.lowerArmLen * 0.50, 0);
        arm.lowerAttachFrame.add(wristLed);

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matMetal, { lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.014 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-8, 40] } : { z: [-40, 8] }
            });
            const pW = 0.125 * S * (0.86 + pauldronsTier * 0.12);
            const pH = 0.135 * S;
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(pW, pH, 0.022 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, pH), { oval: 0.72 }), 0.12);
            const pMesh = markNamedPart(makeMesh(`pauldron_${side}`, pGeo, matArmor));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.42);
            pMesh.position.set(sgn * (pW * 0.34), 0.022 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pTrim = makeMesh(`pauldron_trim_${side}`, makeRoundedBox(0.016 * S, 0.024 * S, 0.082 * S, 0.004 * S, 2, 2.2), matMetal);
            pTrim.position.set(sgn * (pW * 0.42), 0.036 * S, 0);
            pPivot.add(pTrim);

            if (pauldronsTier >= 3) {
                const subGeo = makeCurvedPatch(pW * 0.85, pH * 0.65, 0.016 * S, 2.4 / Math.max(0.05, pW), 1.2 / Math.max(0.05, pH), { oval: 0.68 });
                const subMesh = makeMesh(`pauldron_sub_${side}`, subGeo, matMetal);
                subMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.58);
                subMesh.position.set(sgn * (pW * 0.54), -0.024 * S, 0);
                pPivot.add(subMesh);
                subGeo.dispose();
            }
        }
    }

    // Skinned legs, armored thigh/shin greaves, knee guards & stylized cyber boots
    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matChassis, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen, rTop: 0.068 * S, rJoint: 0.056 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`, parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const thighGeo = makeConformedLimbCuff(leg, { segment: 'upper', yStartFrac: 0.14, yEndFrac: 0.82, clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.004 * S });
        leg.upperAttachFrame.add(makeMesh(`thigh_armor_${side}`, thighGeo, matArmor));
        thighGeo.dispose();

        const kneeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.072 * S, 0.078 * S, 0.036 * S, 0.014 * S, 2, 2.3, 0.86), 0.10);
        const kneeMesh = makeMesh(`knee_guard_${side}`, kneeGeo, matMetal);
        kneeMesh.position.set(0, -0.012 * S, 0.058 * S);
        leg.lowerAttachFrame.add(kneeMesh);
        kneeGeo.dispose();

        const shinGeo = makeConformedLimbCuff(leg, { segment: 'lower', yStartFrac: 0.16, yEndFrac: 0.72, clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.006 * S });
        leg.lowerAttachFrame.add(makeMesh(`shin_greave_${side}`, shinGeo, matArmor));
        shinGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, { leather: matArmor, sole: matCloth, hardware: matMetal }, { leg, soleH: L.soleH, scale: S });
    }

    // Mandatory humanoid sockets + sci-fi role extensions
    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.54], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('shoulder_mount_r', trunk.upperTorsoHost, [-(L.shoulderHalfW * 0.85), trunk.toUpperTorsoY(L.shoulderLocalY + 0.068 * S), -0.02 * S], [0, 0, 0], {
        accepts: ['weapon_ranged']
    });
    addSocket('thruster_fx', thrusterFxHost, thrusterFxPos, [Math.PI, 0, 0], {
        accepts: ['vfx_thruster']
    });

    addAutoCollider(animGroup, { name: 'col_android_body', type: 'capsule', parentNode: animGroup, layer: 'character' });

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