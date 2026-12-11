// Asset: lightning_elemental | Pack: character_pack | OpenPoly3D V1.0 Recipe
// Vinyl-Chibi Storm Conduit Humanoid with Tesla Pauldrons, Rotating Arc Halo & Facial Morphs
// Rig: biped_humanoid (lite_11 / standard_15) | Zeroed Rest Pose | PBR Studio Ready

export const meta = {
    id: 'lightning_elemental',
    name: 'Lightning Elemental',
    pack: 'character_pack',
    archetype: 'humanoid_character',
    rigClass: 'biped_humanoid',
    pivot: 'bottom-center',
    shading: 'hybrid',
    gridSnap: 0,
    placement: { surface: 'floor', clearanceRadius: 0.52, canStackOnTop: false, defaultForwardAxis: '+Z', upAxis: '+Y' },
    affordances: ['playable_character', 'equippable_sockets', 'facial_morphs', 'energy_core'],
    sceneTags: ['character', 'elemental', 'lightning', 'fantasy', 'vinyl_chibi'],
    region: [],
    cameraPreset: { fov: 35, azimuthDeg: 32, elevationDeg: 18, fillRatio: 0.74 },
    parameters: {
        colorway: { type: 'select', group: 'style', default: 'storm_azure', options: ['storm_azure', 'crimson_tempest', 'solar_fulgur'] },
        accentColor: { type: 'color', group: 'style', default: '' },
        buildWidth: { type: 'number', group: 'proportion', default: 1.08, min: 0.90, max: 1.26, step: 0.06 },
        pauldronsTier: { type: 'number', group: 'structure', default: 2, min: 1, max: 3, step: 1 },
        headgearStyle: { type: 'select', group: 'structure', default: 'storm_crown', options: ['storm_crown', 'tesla_helm', 'arc_horns'] },
        nightMode: { type: 'boolean', group: 'state', default: false },
        scale: { type: 'number', group: 'proportion', default: 1.0, min: 0.80, max: 1.25, step: 0.05 }
    },
    presets: {
        default_hero: { label: 'Storm Conduit', values: { colorway: 'storm_azure', accentColor: '', buildWidth: 1.08, pauldronsTier: 2, headgearStyle: 'storm_crown', nightMode: false, scale: 1.0 } },
        compact_min: { label: 'Spark Sprite', values: { colorway: 'storm_azure', accentColor: '', buildWidth: 0.90, pauldronsTier: 1, headgearStyle: 'arc_horns', nightMode: false, scale: 0.85 } },
        grand_max: { label: 'Thunder Lord', values: { colorway: 'solar_fulgur', accentColor: '', buildWidth: 1.26, pauldronsTier: 3, headgearStyle: 'tesla_helm', nightMode: false, scale: 1.20 } },
        night_or_state: { label: 'Overcharge Surge', values: { colorway: 'crimson_tempest', accentColor: '#FF3B6B', buildWidth: 1.14, pauldronsTier: 3, headgearStyle: 'storm_crown', nightMode: true, scale: 1.05 } },
        alt_silhouette: { label: 'Volt Vanguard', values: { colorway: 'solar_fulgur', accentColor: '#00E5FF', buildWidth: 1.02, pauldronsTier: 2, headgearStyle: 'tesla_helm', nightMode: false, scale: 0.95 } }
    },
    relatedAssets: ['storm_caller_staff', 'thunder_rune_shield', 'arcane_lightning_orb', 'tempest_spire_shrine'],
    trademarkNotice: ''
};

export function buildAsset(K, THREE, options = {}) {
    const {
        clamp, clampInt, pick, resolveHex, strictLayout,
        makeMat, makeMesh, makeRoundedBox, makeCurvedPatch, makeLatheProfile, makeTaperedTube,
        makeSubdividedSheet, makeFaceted, bakeConvexEdgeHighlight, makeLightningBoltGeo,
        makeVinylHead, evalVinylHeadPoint, makeHelmetShell, makeHelmetVisor,
        mountPivotAtLocal, makeBonePivot, registerJoint, registerStyleUpdater,
        makeCanvasDecal, mountSurfaceDecal, snapToSurface,
        inferHumanoidRoleProfile, buildHumanoidRigTrunk, createHumanoidTorsoSpec,
        makeConformedGarmentShell, makeTorsoConformedStrap,
        buildStylizedEye, buildHumanoidFacialFeatures, buildStylizedHairstyle,
        makeSkinnedLimb, makeConformedLimbCuff, buildVinylMittenHand, buildStylizedBoot,
        bindAutoSkinByAxis, markNamedPart, addSocket, addAutoCollider,
        animGroup, setAppliedOptions, finalizeAsset
    } = K;

    const colorway = pick(options.colorway, ['storm_azure', 'crimson_tempest', 'solar_fulgur'], 'storm_azure');
    const accentColor = typeof options.accentColor === 'string' ? options.accentColor.trim() : '';
    const buildWidth = clamp(options.buildWidth, 0.90, 1.26, 1.08);
    const pauldronsTier = clampInt(options.pauldronsTier, 1, 3, 2);
    const headgearStyle = pick(options.headgearStyle, ['storm_crown', 'tesla_helm', 'arc_horns'], 'storm_crown');
    const nightMode = Boolean(options.nightMode);
    const S = clamp(options.scale, 0.80, 1.25, 1.0);

    setAppliedOptions({ colorway, accentColor, buildWidth, pauldronsTier, headgearStyle, nightMode, scale: S });

    const PALETTES = {
        storm_azure: {
            armor: '#2C364D', stone: '#434E68', trim: '#2A2F3D', metal: '#D4A24C',
            skin: '#78B8E8', hair: '#263859', dark: '#1F2636', core: '#00E5FF', glass: '#8FD3F4'
        },
        crimson_tempest: {
            armor: '#362B38', stone: '#4D3D4F', trim: '#2E232F', metal: '#C98A42',
            skin: '#A088C8', hair: '#2B2233', dark: '#221C24', core: '#FF3B6B', glass: '#F49AC2'
        },
        solar_fulgur: {
            armor: '#24424E', stone: '#3D5A66', trim: '#24353D', metal: '#E6B84C',
            skin: '#B8D4E6', hair: '#21343D', dark: '#1E2B33', core: '#FF9E2C', glass: '#B5E6F5'
        }
    };

    const roleProfile = inferHumanoidRoleProfile({ id: meta.id, name: meta.name, sceneTags: meta.sceneTags });
    const pal = PALETTES[colorway] || PALETTES.storm_azure;
    const coreHex = resolveHex(accentColor, pal.core);

    const L = strictLayout({
        S,
        headH: 0.42 * S,
        headRx: 0.22 * S,
        headRz: 0.204 * S,
        torsoH: 0.44 * S,
        torsoW: 0.35 * S * buildWidth,
        torsoD: 0.245 * S,
        hipY: 0.68 * S,
        torsoLocalY: 0.08 * S,
        chestLocalY: 0.18 * S,
        neckLocalY: 0.45 * S,
        shoulderLocalY: 0.37 * S,
        shoulderHalfW: 0.20 * S * buildWidth,
        upperArmLen: 0.22 * S,
        lowerArmLen: 0.21 * S,
        hipSpreadX: 0.098 * S * buildWidth,
        upperLegLen: 0.32 * S,
        lowerLegLen: 0.32 * S,
        soleH: 0.044 * S,
        rHalo: 0.27 * S
    });

    const matArmor = makeMat('mat_elem_armor', 'primary_surface', {
        color: pal.armor, roughness: 0.38, metalness: 0.44, hdrMetalness: 0.78, microKind: 'panel_lines'
    });
    const matStone = makeMat('mat_elem_stone', 'stone_mineral', {
        color: pal.stone, roughness: 0.88, metalness: 0.04, microKind: 'stone'
    });
    const matTrim = makeMat('mat_elem_trim', 'secondary_trim', {
        color: pal.trim, roughness: 0.72, metalness: 0.04, microKind: 'leather'
    });
    const matMetal = makeMat('mat_elem_metal', 'metal_hardware', {
        color: pal.metal, roughness: 0.24, metalness: 0.56, hdrMetalness: 0.90, hdrClearcoat: 0.35
    });
    const matSkin = makeMat('mat_elem_skin', 'organic_skin', {
        color: pal.skin, roughness: 0.42, metalness: 0.06
    });
    const matHair = makeMat('mat_elem_hair', 'cloth_accent', {
        color: pal.hair, roughness: 0.46, metalness: 0.08, aoBottom: 0.72
    });
    const matDark = makeMat('mat_elem_dark', 'secondary_trim', {
        color: pal.dark, roughness: 0.82, metalness: 0.06
    });
    const matGlass = makeMat('mat_elem_glass', 'glass_clear', {
        color: pal.glass, roughness: 0.10, metalness: 0.14, transparent: true, opacity: 0.48, depthWrite: false
    });
    const matCore = makeMat('mat_elem_core', 'emissive_core', {
        color: coreHex, roughness: 0.10, metalness: 0.12,
        emissive: coreHex, emissiveIntensity: nightMode ? 1.45 : 0.42,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.42,
        nightEmissive: coreHex, nightEmissiveIntensity: 1.45,
        nightUseAccent: true
    });

    const matSigilDecal = makeCanvasDecal('mat_elem_sigil_decal', (ctx, w, h) => {
        ctx.fillStyle = pal.dark;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.48, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = pal.metal;
        ctx.lineWidth = w * 0.06;
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.5, w * 0.42, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = coreHex;
        ctx.beginPath();
        ctx.moveTo(w * 0.54, h * 0.16);
        ctx.lineTo(w * 0.32, h * 0.52);
        ctx.lineTo(w * 0.49, h * 0.52);
        ctx.lineTo(w * 0.44, h * 0.84);
        ctx.lineTo(w * 0.68, h * 0.46);
        ctx.lineTo(w * 0.51, h * 0.46);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#FFFFFF';
        ctx.font = `bold ${Math.round(w * 0.11)}px sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('VOLT', w * 0.5, h * 0.92, w * 0.46);
    }, {
        size: 256, clipCircle: true, roughness: 0.26, metalness: 0.18,
        emissive: coreHex, emissiveIntensity: nightMode ? 0.85 : 0.18,
        dayEmissive: coreHex, dayEmissiveIntensity: 0.18,
        nightEmissive: coreHex, nightEmissiveIntensity: 0.85, nightUseAccent: true
    });

    registerStyleUpdater((applied, { matByName, resolveHex: rHex, setDayEmissive, setNightEmissive }) => {
        const p = PALETTES[applied.colorway] || PALETTES.storm_azure;
        const c = rHex(applied.accentColor, p.core);
        if (matByName.mat_elem_armor) matByName.mat_elem_armor.color.set(p.armor);
        if (matByName.mat_elem_stone) matByName.mat_elem_stone.color.set(p.stone);
        if (matByName.mat_elem_trim) matByName.mat_elem_trim.color.set(p.trim);
        if (matByName.mat_elem_metal) matByName.mat_elem_metal.color.set(p.metal);
        if (matByName.mat_elem_skin) matByName.mat_elem_skin.color.set(p.skin);
        if (matByName.mat_elem_hair) matByName.mat_elem_hair.color.set(p.hair);
        if (matByName.mat_elem_dark) matByName.mat_elem_dark.color.set(p.dark);
        if (matByName.mat_elem_glass) matByName.mat_elem_glass.color.set(p.glass);
        if (matByName.mat_elem_core) {
            matByName.mat_elem_core.color.set(c);
            setDayEmissive(matByName.mat_elem_core, c, 0.42);
            setNightEmissive(matByName.mat_elem_core, c, 1.45);
        }
        if (matByName.mat_elem_sigil_decal) {
            setDayEmissive(matByName.mat_elem_sigil_decal, c, 0.18);
            setNightEmissive(matByName.mat_elem_sigil_decal, c, 0.85);
        }
    });

    const trunk = buildHumanoidRigTrunk(animGroup, L, { rigTier: options.rigTier ?? 'lite_11', useBones: true });

    const torsoSpec = createHumanoidTorsoSpec({
        torsoH: L.torsoH, buildWidth, chestRx: L.torsoW * 0.5, chestRz: L.torsoD * 0.5
    });

    const hipSlice = torsoSpec.evalAtY(0);
    const pelvisW = Math.max(hipSlice.rx * 2, L.hipSpreadX * 2 + 0.068 * S * 1.32);
    const pelvisGeo = makeRoundedBox(pelvisW, 0.145 * S, Math.max(hipSlice.rz * 2, 0.21 * S), 0.042 * S, 2, 2.4, 1.0);
    const pelvisWrap = makeMesh('pelvis_wrap', pelvisGeo, matTrim);
    pelvisWrap.position.set(0, 0.03 * S, 0);
    trunk.hipsPivot.add(pelvisWrap);
    pelvisGeo.dispose();

    const torsoMesh = markNamedPart(makeMesh('elem_torso', torsoSpec.makeTorsoGeo(), matSkin));
    trunk.torsoPivot.add(torsoMesh);

    const tunicGeo = makeConformedGarmentShell(torsoSpec, 0.02 * S, L.torsoH * 0.93, {
        clearance: 0.013 * S, thickness: 0.015 * S, hemFlare: 0.020 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('elem_tunic', tunicGeo, matStone)));
    tunicGeo.dispose();

    const cuirassGeo = makeConformedGarmentShell(torsoSpec, L.torsoH * 0.48, L.torsoH * 0.93, {
        isArmorPlate: true, clearance: 0.008 * S, thickness: 0.018 * S
    });
    const cuirassMesh = markNamedPart(makeMesh('elem_chest_cuirass', cuirassGeo, matArmor));
    cuirassMesh.position.set(0, trunk.toUpperTorsoY(0), 0);
    trunk.upperTorsoHost.add(cuirassMesh);
    cuirassGeo.dispose();

    const beltGeo = makeConformedGarmentShell(torsoSpec, 0.06 * S, 0.145 * S, {
        overOuterGarment: true, thickness: 0.016 * S
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('elem_waist_belt', beltGeo, matTrim)));
    beltGeo.dispose();

    const bucklePos = torsoSpec.evalOuterSurfaceAt(0.102 * S, 0, 0.004 * S);
    const rBuckle = 0.036 * S;
    const buckleGeo = makeLatheProfile([
        [0, 0], [rBuckle, 0], [rBuckle * 1.05, 0.008 * S], [rBuckle * 0.92, 0.020 * S], [0, 0.020 * S]
    ], 16);
    const buckleMesh = makeMesh('elem_belt_medallion', buckleGeo, matMetal);
    buckleMesh.rotation.x = Math.PI * 0.5;
    buckleMesh.position.set(bucklePos[0], bucklePos[1], bucklePos[2] - 0.006 * S);
    trunk.torsoPivot.add(buckleMesh);
    buckleGeo.dispose();
    mountSurfaceDecal('elem_belt_sigil', buckleMesh, matSigilDecal, [rBuckle * 1.65, rBuckle * 1.65], {
        face: '+y', shape: 'circle', surfaceOffset: 0.0045
    });

    const coreAnchor = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.72, 0, 0.004 * S);
    const corePivot = mountPivotAtLocal('core_pivot', trunk.upperTorsoHost, [
        coreAnchor[0], trunk.toUpperTorsoY(coreAnchor[1]), coreAnchor[2] + 0.008 * S
    ], {
        role: 'energy_core', order: 'XYZ', axes: ['z'],
        limitsDeg: { z: [-360, 360] },
        idleMotion: { spinRpm: 24, spinAxis: 'z' }
    });

    const rBezel = 0.064 * S;
    const bezelGeo = makeLatheProfile([
        [0, -0.016 * S], [rBezel, -0.016 * S], [rBezel * 1.06, 0.004 * S],
        [rBezel * 0.88, 0.022 * S], [rBezel * 0.72, 0.014 * S], [0, 0.014 * S]
    ], 16);
    const bezelMesh = makeMesh('elem_core_bezel', bezelGeo, matMetal);
    bezelMesh.rotation.x = Math.PI * 0.5;
    bezelMesh.position.set(coreAnchor[0], trunk.toUpperTorsoY(coreAnchor[1]), coreAnchor[2] - 0.002 * S);
    trunk.upperTorsoHost.add(bezelMesh);
    bezelGeo.dispose();

    const rCore = 0.040 * S;
    const coreCrystalGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rCore, 1)), 0.14);
    const coreCrystal = markNamedPart(makeMesh('elem_chest_core', coreCrystalGeo, matCore, false));
    coreCrystal.scale.set(1.0, 1.12, 0.78);
    corePivot.add(coreCrystal);
    coreCrystalGeo.dispose();

    const domeGeo = new THREE.SphereGeometry(rCore * 1.24, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.55);
    const domeMesh = makeMesh('elem_core_dome', domeGeo, matGlass, false);
    domeMesh.rotation.x = Math.PI * 0.5;
    domeMesh.position.set(coreAnchor[0], trunk.toUpperTorsoY(coreAnchor[1]), coreAnchor[2] + 0.006 * S);
    trunk.upperTorsoHost.add(domeMesh);
    domeGeo.dispose();

    for (let i = 0; i < 4; i++) {
        const ang = (i * Math.PI * 0.5) + Math.PI * 0.25;
        const prongGeo = makeRoundedBox(0.014 * S, 0.028 * S, 0.022 * S, 0.004 * S, 2, 2.4);
        const prong = makeMesh(`elem_core_prong_${i}`, prongGeo, matMetal);
        prong.position.set(
            coreAnchor[0] + Math.cos(ang) * (rBezel * 0.86),
            trunk.toUpperTorsoY(coreAnchor[1]) + Math.sin(ang) * (rBezel * 0.86),
            coreAnchor[2] + 0.014 * S
        );
        prong.rotation.z = ang - Math.PI * 0.5;
        trunk.upperTorsoHost.add(prong);
        prongGeo.dispose();
    }

    const strapStart = torsoSpec.evalOuterSurfaceAt(L.torsoH * 0.88, 0.42, 0.006 * S);
    const strapEnd = torsoSpec.evalOuterSurfaceAt(0.11 * S, -0.78, 0.006 * S);
    const bandolierGeo = makeTorsoConformedStrap(torsoSpec, strapStart, strapEnd, {
        mode: 'cross_chest', clearance: 0.015 * S, strapWidth: 0.042 * S, strapThick: 0.014 * S, inBackMountSpace: false
    });
    trunk.torsoPivot.add(markNamedPart(makeMesh('elem_conduit_bandolier', bandolierGeo, matMetal)));
    bandolierGeo.dispose();

    const rCap = 0.036 * S;
    const capBodyGeo = makeLatheProfile([
        [0, 0], [rCap * 0.9, 0], [rCap, 0.018 * S], [rCap * 0.86, 0.040 * S],
        [rCap, 0.068 * S], [rCap * 0.86, 0.095 * S], [rCap * 0.65, 0.118 * S], [0, 0.118 * S]
    ], 14);
    const capBody = markNamedPart(makeMesh('elem_hip_capacitor', capBodyGeo, matMetal));
    capBody.position.set(pelvisW * 0.52 + 0.016 * S, -0.025 * S, 0.02 * S);
    capBody.rotation.z = -0.18;
    trunk.hipsPivot.add(capBody);
    capBodyGeo.dispose();

    const capCoreGeo = new THREE.CylinderGeometry(rCap * 0.96, rCap * 0.96, 0.026 * S, 12);
    const capCore = makeMesh('elem_hip_cap_glow', capCoreGeo, matCore, false);
    capCore.position.set(pelvisW * 0.52 + 0.024 * S, 0.028 * S, 0.02 * S);
    capCore.rotation.z = -0.18;
    trunk.hipsPivot.add(capCore);
    capCoreGeo.dispose();

    const tabardPivot = makeBonePivot('tabard_pivot', trunk.hipsPivot, [0, 0.045 * S, -(L.torsoD * 0.5 + 0.026 * S)], {
        role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'],
        limitsDeg: { x: [-15, 42], y: [-18, 18], z: [-18, 18] }
    });
    const tabardGeo = makeSubdividedSheet(0.24 * S * buildWidth, 0.36 * S, 0.012 * S, {
        segX: 8, segY: 8, topWidthRatio: 0.78, bottomWidthRatio: 1.18,
        curveZ: -0.04 * S, wrapCurvX: 1.0, pleatAmp: 0.008 * S, pleatCount: 3, centered: false
    });
    const tabardRig = bindAutoSkinByAxis('elem_storm_tabard', tabardGeo, matStone, {
        boneCount: 3, bonePrefix: 'tabard', axis: 'y', invert: true, pinRoot: true, parent: tabardPivot
    });
    tabardGeo.dispose();
    for (const b of tabardRig.bones) {
        registerJoint(b, { role: 'cloth_chain', kind: 'skinned_bone', order: 'XYZ', axes: ['x', 'y', 'z'], limitsDeg: { x: [-15, 35], y: [-15, 15], z: [-15, 15] } });
    }

    const backPackZ = -(L.torsoD * 0.5 + 0.032 * S);
    const backPackGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.22 * S * buildWidth, 0.24 * S, 0.095 * S, 0.024 * S, 2, 2.4, 0.92), 0.10);
    const backPack = markNamedPart(makeMesh('elem_back_generator', backPackGeo, matArmor));
    backPack.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.64), backPackZ);
    trunk.upperTorsoHost.add(backPack);
    backPackGeo.dispose();

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const rCoil = 0.028 * S;
        const coilGeo = makeLatheProfile([
            [0, 0], [rCoil, 0], [rCoil * 1.12, 0.024 * S], [rCoil * 0.80, 0.044 * S],
            [rCoil * 1.12, 0.068 * S], [rCoil * 0.80, 0.088 * S], [rCoil * 1.12, 0.112 * S],
            [rCoil * 0.62, 0.145 * S], [0, 0.145 * S]
        ], 12);
        const coilMesh = makeMesh(`elem_back_coil_${side}`, coilGeo, matMetal);
        coilMesh.position.set(sgn * 0.072 * S * buildWidth, trunk.toUpperTorsoY(L.torsoH * 0.66), backPackZ - 0.026 * S);
        coilMesh.rotation.set(-0.22, 0, -sgn * 0.20);
        trunk.upperTorsoHost.add(coilMesh);
        coilGeo.dispose();
    }

    const backCellGeo = makeRoundedBox(0.056 * S, 0.14 * S, 0.032 * S, 0.010 * S, 2, 2.4);
    const backCell = makeMesh('elem_back_cell_glow', backCellGeo, matCore, false);
    backCell.position.set(0, trunk.toUpperTorsoY(L.torsoH * 0.64), backPackZ - 0.042 * S);
    trunk.upperTorsoHost.add(backCell);
    backCellGeo.dispose();

    if (pauldronsTier >= 2) {
        const haloPivot = mountPivotAtLocal('halo_pivot', trunk.upperTorsoHost, [
            0, trunk.toUpperTorsoY(L.torsoH * 0.72), backPackZ - 0.068 * S
        ], {
            role: 'vfx_spinner', order: 'XYZ', axes: ['z'],
            limitsDeg: { z: [-360, 360] },
            idleMotion: { spinRpm: 16, spinAxis: 'z' }
        });

        const haloRingGeo = new THREE.TorusGeometry(L.rHalo, 0.014 * S, 8, 28);
        const haloRing = markNamedPart(makeMesh('elem_arc_halo_ring', haloRingGeo, matMetal));
        haloPivot.add(haloRing);
        haloRingGeo.dispose();

        const shardCount = 6;
        const shardPts = [];
        for (let i = 0; i < shardCount; i++) {
            const ang = (i / shardCount) * Math.PI * 2 + Math.PI / 6;
            const px = Math.cos(ang) * L.rHalo;
            const py = Math.sin(ang) * L.rHalo;
            shardPts.push([px, py, 0]);
            const rShard = (i % 2 === 0 ? 0.034 : 0.026) * S;
            const shardGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.OctahedronGeometry(rShard, 0)), 0.14);
            const shard = makeMesh(`elem_halo_shard_${i}`, shardGeo, i % 2 === 0 ? matCore : matArmor, i % 2 !== 0);
            shard.scale.set(0.72, 1.55, 0.62);
            shard.position.set(px, py, 0);
            shard.rotation.z = ang - Math.PI * 0.5;
            haloPivot.add(shard);
            shardGeo.dispose();
        }

        for (let i = 0; i < shardCount; i += 2) {
            const pA = shardPts[i];
            const pB = shardPts[(i + 1) % shardCount];
            const arcGeo = makeLightningBoltGeo(pA, pB, {
                segments: 7, jaggedness: 0.024 * S, radius: 0.0055 * S, branches: 0, seed: 101 + i * 17
            });
            const arcMesh = makeMesh(`elem_halo_arc_${i}`, arcGeo, matCore, false);
            arcMesh.userData.allowFloat = true;
            haloPivot.add(arcMesh);
            arcGeo.dispose();
        }
    }

    const neckGeo = new THREE.CylinderGeometry(0.056 * S, 0.062 * S, 0.115 * S, 12);
    const neckMesh = makeMesh('neck_column', neckGeo, matSkin);
    neckMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH + 0.015 * S), 0);
    trunk.upperTorsoHost.add(neckMesh);
    neckGeo.dispose();

    const collarGeo = makeLatheProfile([
        [0, 0], [0.088 * S, 0], [0.098 * S, 0.018 * S], [0.084 * S, 0.044 * S], [0.068 * S, 0.048 * S], [0, 0.048 * S]
    ], 16);
    const collarMesh = markNamedPart(makeMesh('elem_neck_collar', collarGeo, matMetal));
    collarMesh.position.set(0, trunk.toUpperTorsoY(L.torsoH - 0.012 * S), 0);
    trunk.upperTorsoHost.add(collarMesh);
    collarGeo.dispose();

    const headMesh = markNamedPart(makeMesh('elem_head', makeVinylHead(L.headH, 20), matSkin));
    headMesh.position.set(0, L.headH * 0.46, 0);
    trunk.headPivot.add(headMesh);

    const rEye = 0.068 * L.headH;
    for (const sgn of [-1, 1]) {
        const eyeObj = buildStylizedEye(`eye_${sgn > 0 ? 'l' : 'r'}`, {
            radius: rEye, irisColor: coreHex, pupilShape: 'slit', highlightStyle: 'star',
            showLash: false, showEyelid: true, eyelidColor: pal.skin, skinMat: matSkin
        });
        snapToSurface(eyeObj.group, headMesh, {
            parent: trunk.headPivot, azimuthDeg: sgn * 22, elevationDeg: -4, normalOffset: -rEye * 0.22
        });
    }

    buildHumanoidFacialFeatures(headMesh, trunk.headPivot, { skin: matSkin }, {
        headH: L.headH, noseStyle: 'chiseled_bridge', mouthStyle: 'stoic_line'
    });

    if (headgearStyle === 'storm_crown') {
        const hair = buildStylizedHairstyle(L.headH, 'spiky_hero', matHair, { hasAhoge: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const crownBandGeo = new THREE.TorusGeometry(L.headRx * 0.92, 0.015 * S, 8, 22);
        const crownBand = markNamedPart(makeMesh('elem_crown_band', crownBandGeo, matMetal));
        crownBand.rotation.x = Math.PI * 0.5 - 0.14;
        crownBand.position.set(0, L.headH * 0.78, 0.008 * S);
        trunk.headPivot.add(crownBand);
        crownBandGeo.dispose();

        const spireSpecs = [
            { az: 0, el: 54, h: 0.145 * S, r: 0.022 * S, tilt: 0.12 },
            { az: 44, el: 50, h: 0.115 * S, r: 0.018 * S, tilt: 0.24 },
            { az: -44, el: 50, h: 0.115 * S, r: 0.018 * S, tilt: 0.24 },
            { az: 92, el: 48, h: 0.092 * S, r: 0.016 * S, tilt: 0.30 },
            { az: -92, el: 48, h: 0.092 * S, r: 0.016 * S, tilt: 0.30 }
        ];
        const tipPts = [];
        for (let i = 0; i < spireSpecs.length; i++) {
            const sp = spireSpecs[i];
            const basePt = evalVinylHeadPoint(L.headH, sp.az, sp.el, -0.008 * S);
            const spGeo = bakeConvexEdgeHighlight(makeFaceted(new THREE.ConeGeometry(sp.r, sp.h, 5)), 0.14);
            const spMesh = makeMesh(`elem_crown_spire_${i}`, spGeo, i === 0 ? matCore : matMetal, i !== 0);
            spMesh.position.set(basePt[0], L.headH * 0.46 + basePt[1] + sp.h * 0.42, basePt[2]);
            spMesh.rotation.z = -Math.sin(sp.az * Math.PI / 180) * sp.tilt;
            spMesh.rotation.x = Math.cos(sp.az * Math.PI / 180) * sp.tilt * 0.6;
            trunk.headPivot.add(spMesh);
            spGeo.dispose();
            tipPts.push([spMesh.position.x, spMesh.position.y + sp.h * 0.44, spMesh.position.z]);
        }
        const crownArcGeo = makeLightningBoltGeo(tipPts[1], tipPts[2], {
            segments: 6, jaggedness: 0.018 * S, radius: 0.0045 * S, branches: 0, seed: 77
        });
        const crownArc = makeMesh('elem_crown_arc', crownArcGeo, matCore, false);
        crownArc.userData.allowFloat = true;
        trunk.headPivot.add(crownArc);
        crownArcGeo.dispose();
    } else if (headgearStyle === 'tesla_helm') {
        const hair = buildStylizedHairstyle(L.headH, 'short_crop', matHair, { underHelmet: true });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const helmCfg = {
            style: 'combat_helm', crownExpand: 1.12, sideExpand: 1.10, backExpand: 1.12,
            wallThick: 0.018 * S, faceOpenHalfWDeg: 52, faceTopElevDeg: 26, faceBotElevDeg: -34, browPeak: 0.018 * S
        };
        const helmGeo = makeHelmetShell(L.headH, helmCfg);
        const helmMesh = markNamedPart(makeMesh('elem_tesla_helm', helmGeo, matArmor));
        helmMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(helmMesh);
        helmGeo.dispose();

        const visorGeo = makeHelmetVisor(L.headH, { ...helmCfg, visorStyle: 'combat_goggle' });
        const visorMesh = markNamedPart(makeMesh('elem_tesla_visor', visorGeo, matCore, false));
        visorMesh.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(visorMesh);
        visorGeo.dispose();

        const crestGeo = makeRoundedBox(0.026 * S, 0.075 * S, 0.24 * S, 0.008 * S, 2, 2.4, 0.72);
        const crestMesh = makeMesh('elem_helm_crest', crestGeo, matMetal);
        crestMesh.position.set(0, L.headH * 0.99, -0.015 * S);
        trunk.headPivot.add(crestMesh);
        crestGeo.dispose();

        for (const sgn of [-1, 1]) {
            const earPt = evalVinylHeadPoint(L.headH, sgn * 90, 8, 0.018 * S);
            const earCoilGeo = makeLatheProfile([
                [0, 0], [0.024 * S, 0], [0.028 * S, 0.022 * S], [0.016 * S, 0.056 * S], [0.022 * S, 0.072 * S], [0, 0.078 * S]
            ], 10);
            const earCoil = makeMesh(`elem_helm_antenna_${sgn > 0 ? 'l' : 'r'}`, earCoilGeo, matMetal);
            earCoil.position.set(earPt[0], L.headH * 0.46 + earPt[1], earPt[2]);
            earCoil.rotation.z = -sgn * 0.22;
            trunk.headPivot.add(earCoil);
            earCoilGeo.dispose();
        }
    } else {
        const hair = buildStylizedHairstyle(L.headH, 'mohawk', matHair, { hasTail: true, claspMat: matMetal });
        hair.group.position.set(0, L.headH * 0.46, 0);
        trunk.headPivot.add(hair.group);

        const hornTips = [];
        for (const side of ['l', 'r']) {
            const sgn = side === 'l' ? 1 : -1;
            const lenMul = side === 'r' ? 1.18 : 0.96;
            const rootPt = evalVinylHeadPoint(L.headH, sgn * 56, 46, -0.012 * S);
            const p0 = [rootPt[0], L.headH * 0.46 + rootPt[1], rootPt[2]];
            const p1 = [p0[0] + sgn * 0.072 * S * lenMul, p0[1] + 0.068 * S * lenMul, p0[2] - 0.016 * S];
            const p2 = [p0[0] + sgn * 0.044 * S * lenMul, p0[1] + 0.145 * S * lenMul, p0[2] + 0.012 * S];
            const p3 = [p0[0] + sgn * 0.098 * S * lenMul, p0[1] + 0.205 * S * lenMul, p0[2] - 0.024 * S];
            const hornGeo = makeTaperedTube([p0, p1, p2, p3], [0.028 * S, 0.022 * S, 0.014 * S, 0.004 * S], 14, 8);
            trunk.headPivot.add(markNamedPart(makeMesh(`elem_arc_horn_${side}`, hornGeo, matArmor)));
            hornGeo.dispose();
            hornTips.push(p3);

            if (side === 'r') {
                const bandGeo = new THREE.TorusGeometry(0.022 * S, 0.006 * S, 6, 12);
                const bandMesh = makeMesh('elem_horn_band_r', bandGeo, matMetal);
                bandMesh.position.set(p1[0], p1[1], p1[2]);
                bandMesh.rotation.set(0.4, 0.2, 0.6);
                trunk.headPivot.add(bandMesh);
                bandGeo.dispose();
            }
        }
        const hornArcGeo = makeLightningBoltGeo(hornTips[0], hornTips[1], {
            segments: 7, jaggedness: 0.022 * S, radius: 0.0048 * S, branches: 0, seed: 303
        });
        const hornArc = makeMesh('elem_horn_arc', hornArcGeo, matCore, false);
        hornArc.userData.allowFloat = true;
        trunk.headPivot.add(hornArc);
        hornArcGeo.dispose();
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const arm = makeSkinnedLimb(`arm_${side}`, matSkin, {
            upperLen: L.upperArmLen, lowerLen: L.lowerArmLen,
            rTop: 0.060 * S, rJoint: 0.050 * S, rEnd: 0.044 * S,
            origin: [sgn * L.shoulderHalfW, trunk.toUpperTorsoY(L.shoulderLocalY), 0],
            restAngleZDeg: sgn * 21, lowerBendXDeg: -12,
            upperBoneName: `arm_${side}_pivot`, lowerBoneName: `forearm_${side}_pivot`,
            parent: trunk.upperTorsoHost
        });
        registerJoint(arm.upperBone, arm.jointSpecs.upper);
        registerJoint(arm.lowerBone, arm.jointSpecs.lower);

        const sleeveGeo = makeConformedLimbCuff(arm, {
            segment: 'upper', yStartFrac: 0.22, yEndFrac: 0.62,
            clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.005 * S
        });
        arm.upperAttachFrame.add(makeMesh(`elem_armband_${side}`, sleeveGeo, matArmor));
        sleeveGeo.dispose();

        const bracerGeo = makeConformedLimbCuff(arm, {
            segment: 'lower', yStartFrac: 0.14, yEndFrac: 0.84,
            clearance: 0.015 * S, flareTop: 0.012 * S, flareBot: 0.008 * S
        });
        arm.lowerAttachFrame.add(markNamedPart(makeMesh(`elem_bracer_${side}`, bracerGeo, matArmor)));
        bracerGeo.dispose();

        const coilRingGeo = new THREE.TorusGeometry(0.058 * S, 0.009 * S, 8, 16);
        const coilRing = makeMesh(`elem_bracer_coil_${side}`, coilRingGeo, matMetal);
        coilRing.rotation.x = Math.PI * 0.5;
        coilRing.position.set(0, -L.lowerArmLen * 0.44, 0);
        arm.lowerAttachFrame.add(coilRing);
        coilRingGeo.dispose();

        const stripGeo = makeRoundedBox(0.016 * S, 0.075 * S, 0.016 * S, 0.004 * S, 2, 2.4);
        const stripMesh = makeMesh(`elem_bracer_glow_${side}`, stripGeo, matCore, false);
        stripMesh.position.set(sgn * 0.054 * S, -L.lowerArmLen * 0.50, 0);
        arm.lowerAttachFrame.add(stripMesh);
        stripGeo.dispose();

        const handPivot = trunk.attachHandPivot(side, arm.lowerBone, arm.endLocalPos);
        const mitten = buildVinylMittenHand(side, handPivot ?? arm.lowerAttachFrame, matSkin, {
            lowerArmLen: L.lowerArmLen, endRestRot: arm.endRestRot, scale: S
        });
        addSocket(`hand_${side}`, mitten.host, mitten.gripLocalPos, arm.handSocketForwardRot, {
            accepts: side === 'r' ? ['weapon_melee', 'weapon_ranged', 'tool'] : ['shield', 'weapon_melee', 'tool'],
            tagRotOffsets: side === 'r' ? { weapon_ranged: [-Math.PI / 2, 0, 0] } : { shield: [-Math.PI / 2, 0, 0] }
        });

        if (pauldronsTier >= 2) {
            const pPivot = mountPivotAtLocal(`pauldron_${side}_pivot`, trunk.upperTorsoHost, [
                sgn * (L.shoulderHalfW - 0.012 * S), trunk.toUpperTorsoY(L.shoulderLocalY + 0.036 * S), 0
            ], {
                role: 'pauldron_hinge', order: 'XYZ', axes: ['z'],
                limitsDeg: side === 'l' ? { z: [-10, 42] } : { z: [-42, 10] }
            });

            const pW = 0.135 * S * (0.86 + pauldronsTier * 0.10);
            const pGeo = bakeConvexEdgeHighlight(makeCurvedPatch(
                pW, 0.145 * S, 0.024 * S, 2.6 / Math.max(0.05, pW), 1.4 / Math.max(0.05, 0.145 * S), { oval: 0.72 }
            ), 0.12);
            const pMesh = markNamedPart(makeMesh(`elem_pauldron_${side}`, pGeo, matArmor));
            pMesh.rotation.set(-Math.PI * 0.5, 0, -sgn * 0.40);
            pMesh.position.set(sgn * (pW * 0.34), 0.024 * S, 0);
            pPivot.add(pMesh);
            pGeo.dispose();

            const pRimGeo = makeRoundedBox(0.028 * S, 0.026 * S, 0.12 * S, 0.008 * S, 2, 2.4);
            const pRim = makeMesh(`elem_pauldron_trim_${side}`, pRimGeo, matMetal);
            pRim.position.set(sgn * (pW * 0.42), 0.046 * S, 0);
            pRim.rotation.z = -sgn * 0.38;
            pPivot.add(pRim);
            pRimGeo.dispose();

            if (pauldronsTier >= 3) {
                const rodGeo = makeLatheProfile([
                    [0, 0], [0.022 * S, 0], [0.026 * S, 0.022 * S], [0.016 * S, 0.044 * S],
                    [0.024 * S, 0.068 * S], [0.014 * S, 0.095 * S], [0.020 * S, 0.125 * S], [0, 0.138 * S]
                ], 10);
                const rodMesh = makeMesh(`elem_pauldron_rod_${side}`, rodGeo, matMetal);
                rodMesh.position.set(sgn * (pW * 0.36), 0.042 * S, -0.012 * S);
                rodMesh.rotation.z = -sgn * 0.32;
                pPivot.add(rodMesh);
                rodGeo.dispose();

                const orbGeo = new THREE.SphereGeometry(0.020 * S, 10, 8);
                const orbMesh = makeMesh(`elem_pauldron_orb_${side}`, orbGeo, matCore, false);
                orbMesh.position.set(sgn * (pW * 0.36 + 0.042 * S), 0.172 * S, -0.012 * S);
                pPivot.add(orbMesh);
                orbGeo.dispose();
            }
        }
    }

    for (const side of ['l', 'r']) {
        const sgn = side === 'l' ? 1 : -1;
        const leg = makeSkinnedLimb(`leg_${side}`, matStone, {
            upperLen: L.upperLegLen, lowerLen: L.lowerLegLen,
            rTop: 0.070 * S, rJoint: 0.058 * S, rEnd: 0.048 * S,
            origin: [sgn * L.hipSpreadX, 0, 0], isLeg: true, profile: 'anatomical_leg',
            upperBoneName: `leg_${side}_pivot`, lowerBoneName: `shin_${side}_pivot`,
            parent: trunk.hipsPivot
        });
        registerJoint(leg.upperBone, leg.jointSpecs.upper);
        registerJoint(leg.lowerBone, leg.jointSpecs.lower);

        const thighGeo = makeConformedLimbCuff(leg, {
            segment: 'upper', yStartFrac: 0.24, yEndFrac: 0.72,
            clearance: 0.013 * S, flareTop: 0.008 * S, flareBot: 0.006 * S
        });
        leg.upperAttachFrame.add(makeMesh(`elem_thigh_guard_${side}`, thighGeo, matArmor));
        thighGeo.dispose();

        const kneeGeo = bakeConvexEdgeHighlight(makeRoundedBox(0.068 * S, 0.072 * S, 0.036 * S, 0.014 * S, 2, 2.4, 0.85), 0.10);
        const kneeMesh = makeMesh(`elem_knee_guard_${side}`, kneeGeo, matMetal);
        kneeMesh.position.set(0, -0.022 * S, 0.054 * S);
        leg.lowerAttachFrame.add(kneeMesh);
        kneeGeo.dispose();

        const kneeGemGeo = makeFaceted(new THREE.OctahedronGeometry(0.014 * S, 0));
        const kneeGem = makeMesh(`elem_knee_core_${side}`, kneeGemGeo, matCore, false);
        kneeGem.position.set(0, -0.022 * S, 0.072 * S);
        leg.lowerAttachFrame.add(kneeGem);
        kneeGemGeo.dispose();

        const footPivot = trunk.attachFootPivot(side, leg.lowerBone, leg.endLocalPos);
        buildStylizedBoot(side, footPivot ?? leg.lowerAttachFrame, {
            leather: matArmor, sole: matDark, hardware: matMetal
        }, { leg, soleH: L.soleH, scale: S, hasToeCap: true, hasBuckle: true });
    }

    addSocket('head_top', trunk.headPivot, [0, L.headH * 0.94, 0], [0, 0, 0], {
        accepts: ['hat', 'helmet', 'vfx_status'],
        envelope: { headH: L.headH, headRx: L.headRx, headRz: L.headRz, hairCrownExpand: 1.12 }
    });
    addSocket('back_mount', trunk.upperTorsoHost, [0, trunk.toUpperTorsoY(L.torsoH * 0.65), -L.torsoD * 0.52], [0, Math.PI, 0], {
        accepts: ['wings', 'backpack', 'cape_gear'],
        envelope: { buildWidth, pauldronsTier, shoulderHalfW: L.shoulderHalfW, chestDepth: L.torsoD }
    });
    addSocket('belt_pouch_l', trunk.hipsPivot, [pelvisW * 0.54, 0.02 * S, 0.02 * S], [0, Math.PI * 0.5, 0], {
        accepts: ['pickup', 'tome']
    });
    addSocket('familiar_perch', trunk.upperTorsoHost, [-L.shoulderHalfW * 0.85, trunk.toUpperTorsoY(L.shoulderLocalY + 0.085 * S), 0], [0, 0, 0], {
        accepts: ['vfx_status', 'prop_small']
    });

    addAutoCollider(animGroup, { name: 'col_elem_body', type: 'capsule', parentNode: animGroup, layer: 'character' });
    addAutoCollider(trunk.headPivot, { name: 'col_elem_head', type: 'sphere', parentNode: trunk.headPivot, layer: 'character' });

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